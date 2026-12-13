/* Token by QR code, for Parent > Settings.
   - "Scan QR" opens the camera and reads a QR code that holds the progress token,
     then hands it to the page, which saves and tests it as if it had been pasted.
   - "Show as QR" (only where a token is already saved) draws the saved token as a
     QR code on this screen, so another device can scan it.
   Everything happens on the device: the token is never put in an address, logged,
   or sent anywhere by this file. The QR readers are local copies (vendor/), loaded
   only when needed, so this also works offline.
   Uses the browser's own BarcodeDetector where it reads QR codes (Chrome on Android,
   some Macs), and jsQR everywhere else (iPhone and iPad Safari, desktop Chrome). */
(function () {
  'use strict';
  var me = document.currentScript && document.currentScript.src;
  var base = me ? me.replace(/[^\/]*$/, '') : '';
  var TOKEN_RE = /^(github_pat_[A-Za-z0-9_]{20,}|gh[pousr]_[A-Za-z0-9]{20,})$/;

  function load(file, globalName) {
    if (window[globalName]) return Promise.resolve(window[globalName]);
    return new Promise(function (ok, bad) {
      var s = document.createElement('script');
      s.src = base + 'vendor/' + file;
      s.onload = function () { window[globalName] ? ok(window[globalName]) : bad(new Error('not loaded')); };
      s.onerror = function () { bad(new Error('not loaded')); };
      document.head.appendChild(s);
    });
  }

  /* ---------- a small dialog, styled on its own so it looks the same on every site ---------- */
  function dialog(title) {
    var back = document.createElement('div');
    back.setAttribute('role', 'dialog'); back.setAttribute('aria-modal', 'true'); back.setAttribute('aria-label', title);
    back.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px;font:16px/1.4 system-ui,-apple-system,sans-serif';
    var card = document.createElement('div');
    card.style.cssText = 'background:#fff;color:#111;border-radius:16px;max-width:420px;width:100%;padding:18px;box-shadow:0 10px 40px rgba(0,0,0,.4);text-align:center';
    var h = document.createElement('h2'); h.textContent = title; h.style.cssText = 'margin:0 0 10px;font-size:20px';
    var body = document.createElement('div');
    var msg = document.createElement('p'); msg.style.cssText = 'margin:10px 0 0;font-size:14px;color:#444;min-height:1.4em'; msg.setAttribute('aria-live', 'polite');
    var row = document.createElement('div'); row.style.cssText = 'display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px';
    card.appendChild(h); card.appendChild(body); card.appendChild(msg); card.appendChild(row); back.appendChild(card);
    document.body.appendChild(back);
    var closers = [];
    function close() { closers.forEach(function (f) { try { f(); } catch (e) { /* ignore */ } }); closers = []; back.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    function button(label, primary, fn) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = label;
      b.style.cssText = 'font:inherit;font-weight:600;padding:10px 18px;border-radius:999px;cursor:pointer;border:2px solid #111;' + (primary ? 'background:#111;color:#fff' : 'background:#fff;color:#111');
      b.addEventListener('click', fn); row.appendChild(b); return b;
    }
    return { body: body, msg: msg, button: button, close: close, onClose: function (f) { closers.push(f); } };
  }

  /* ---------- reading a QR code ---------- */
  async function makeReader() {
    if ('BarcodeDetector' in window) {
      try {
        var formats = await window.BarcodeDetector.getSupportedFormats();
        if (formats.indexOf('qr_code') >= 0) {
          var det = new window.BarcodeDetector({ formats: ['qr_code'] });
          return async function (src) { var r = await det.detect(src); return r.length ? r[0].rawValue : null; };
        }
      } catch (e) { /* fall back to jsQR */ }
    }
    var jsQR = await load('jsQR.js', 'jsQR');
    var cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
    return async function (src) {
      var w = src.videoWidth || src.naturalWidth || src.width, h = src.videoHeight || src.naturalHeight || src.height;
      if (!w || !h) return null;
      var k = Math.min(1, 800 / Math.max(w, h)); cv.width = Math.round(w * k); cv.height = Math.round(h * k);
      cx.drawImage(src, 0, 0, cv.width, cv.height);
      var px = cx.getImageData(0, 0, cv.width, cv.height);
      var r = jsQR(px.data, px.width, px.height, { inversionAttempts: 'attemptBoth' });
      return r ? r.data : null;
    };
  }

  function scan(onToken) {
    var d = dialog('Scan the token QR code');
    var video = document.createElement('video');
    video.setAttribute('playsinline', ''); video.setAttribute('muted', ''); video.muted = true; video.autoplay = true;
    video.style.cssText = 'width:100%;max-height:60vh;border-radius:12px;background:#000;object-fit:cover';
    d.body.appendChild(video);
    d.msg.textContent = 'Starting the camera…';
    var stream = null, stopped = false, timer = 0;
    function stop() { stopped = true; clearTimeout(timer); if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; video.srcObject = null; }
    d.onClose(stop);
    d.button('Cancel', false, d.close);

    function accept(text) {
      var t = String(text || '').trim();
      if (!TOKEN_RE.test(t)) { d.msg.textContent = "That QR code isn't a GitHub token. Scan the one from Show as QR."; return false; }
      d.close(); onToken(t); return true;
    }

    /* a photo of the QR code, for when the camera can't be used here */
    function photoOption(read) {
      var pick = document.createElement('input'); pick.type = 'file'; pick.accept = 'image/*'; pick.style.display = 'none';
      d.body.appendChild(pick);
      d.button('Use a photo', true, function () { pick.click(); });
      pick.addEventListener('change', function () {
        var f = pick.files && pick.files[0]; if (!f) return;
        var url = URL.createObjectURL(f), img = new Image();
        img.onload = async function () {
          try { var t = await read(img); URL.revokeObjectURL(url); if (!t) d.msg.textContent = "No QR code found in that photo. Try a closer, sharper one."; else accept(t); }
          catch (e) { URL.revokeObjectURL(url); d.msg.textContent = "Couldn't read that photo."; }
        };
        img.onerror = function () { URL.revokeObjectURL(url); d.msg.textContent = "Couldn't open that photo."; };
        img.src = url;
      });
    }

    makeReader().then(async function (read) {
      if (stopped) return;
      if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) {
        video.remove(); d.msg.textContent = "This browser can't open the camera here. Take a photo of the QR code, or paste the token instead.";
        photoOption(read); return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' } } });
      } catch (e) {
        video.remove();
        d.msg.textContent = e && e.name === 'NotAllowedError'
          ? 'The camera is blocked for this site. Allow it in the browser settings, or take a photo of the QR code instead.'
          : "Couldn't start the camera. Take a photo of the QR code, or paste the token instead.";
        photoOption(read); return;
      }
      if (stopped) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
      video.srcObject = stream;
      try { await video.play(); } catch (e) { /* autoplay with muted usually works; frames still arrive */ }
      d.msg.textContent = 'Point the camera at the QR code.';
      var busy = false;
      (function tick() {
        if (stopped) return;
        timer = setTimeout(async function () {
          if (stopped || busy) return tick();
          if (video.readyState >= 2) {
            busy = true;
            try { var t = await read(video); if (t && accept(t)) return; } catch (e) { /* try the next frame */ }
            busy = false;
          }
          tick();
        }, 200);
      })();
    }).catch(function () {
      video.remove(); d.msg.textContent = "Couldn't load the QR reader. Paste the token instead.";
    });
  }

  /* ---------- showing the saved token as a QR code ---------- */
  function show(token) {
    var d = dialog('Scan this on the other device');
    var cv = document.createElement('canvas'); cv.style.cssText = 'width:min(300px,80vw);height:auto;image-rendering:pixelated;display:block;margin:0 auto';
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'QR code of the progress token');
    d.body.appendChild(cv);
    d.msg.textContent = "On the other device, open Parent, then Settings, and tap Scan QR. Anyone who scans this can save to the progress log, so close it when you're done.";
    d.onClose(function () { var c = cv.getContext('2d'); c.clearRect(0, 0, cv.width, cv.height); cv.width = 0; });
    d.button('Done', true, d.close);
    load('qrcode.js', 'qrcode').then(function (qrcode) {
      var q = qrcode(0, 'M'); q.addData(token, 'Byte'); q.make();
      var n = q.getModuleCount(), quiet = 4, cell = Math.max(4, Math.floor(600 / (n + quiet * 2)));
      cv.width = cv.height = (n + quiet * 2) * cell;
      var c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height); c.fillStyle = '#000';
      for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (q.isDark(r, k)) c.fillRect((k + quiet) * cell, (r + quiet) * cell, cell, cell);
    }).catch(function () { d.msg.textContent = "Couldn't draw the QR code here."; });
  }

  /* Adds "Scan QR" (and "Show as QR" when a token is saved) right under the token field.
     opts.onToken(token): called with a scanned token; the page fills the field and saves it.
     opts.savedToken: the token saved on this device, if any.
     opts.btnClass: the site's own button class. */
  function attach(input, opts) {
    if (!input || input.dataset.tokenqr) return;
    input.dataset.tokenqr = '1';
    var row = document.createElement('div');
    row.className = 'tokenqr-row';
    row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 4px';
    function add(label, fn) { var b = document.createElement('button'); b.type = 'button'; b.className = opts.btnClass || 'btn'; b.textContent = label; b.addEventListener('click', fn); row.appendChild(b); return b; }
    add('Scan QR', function () { scan(opts.onToken); });
    if (opts.savedToken) add('Show as QR', function () { show(opts.savedToken); });
    input.insertAdjacentElement('afterend', row);
  }

  window.TokenQR = { attach: attach, scan: scan, show: show, isToken: function (t) { return TOKEN_RE.test(String(t || '').trim()); } };
})();
