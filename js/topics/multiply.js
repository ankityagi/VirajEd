/* Topic: Big Multiplication (Numbers & Operations)
   Grade 4 standard 4.NBT.5 (up to 4-digit × 1-digit, 2-digit × 2-digit) and multiplication
   word problems (4.OA.2, 4.OA.3). Multiplication only: division has its own topic,
   Long Division (js/topics/divide.js). Levels 6 to 8 were division until Dec 2026.
   Starts with multiplying by tens (above Grade 3 facts); the Boss level reaches Grade 5
   (3- and 4-digit × 2-digit). */
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(p => p[1]);
  const f = n => n.toLocaleString('en-US');
  // a 2-digit number that is not a multiple of 10
  const two = (lo = 12, hi = 98) => { let n; do { n = R(lo, hi); } while (n % 10 === 0); return n; };

  function mc(q, correct, wrongs) {
    const uniq = [...new Set(wrongs.filter(w => w !== correct))].slice(0, 3);
    const choices = shuffle([correct, ...uniq]);
    return Object.assign(q, { choices, answer: choices.indexOf(correct) });
  }

  // area-model table: rows split a, columns split b. hide = [r, c] cell to show as "?"
  function areaModel(a, b, hide) {
    const ap = [Math.floor(a / 10) * 10, a % 10], bp = [Math.floor(b / 10) * 10, b % 10];
    let h = `<table class="dtable area"><tr><th>×</th>${bp.map(x => `<th>${x}</th>`).join('')}</tr>`;
    ap.forEach((x, r) => {
      h += `<tr><th>${x}</th>${bp.map((y, c) => `<td>${hide && hide[0] === r && hide[1] === c ? '<b class="qcell">?</b>' : f(x * y)}</td>`).join('')}</tr>`;
    });
    return { html: h + '</table>', ap, bp };
  }

  // 2-digit × 2-digit written in columns: line 1 = a × ones digit, line 2 = a × tens, then the total.
  // hide picks the cell shown as "?": 0 = line 1, 1 = line 2, 2 = the total.
  function colWork(a, b, hide) {
    const o = b % 10, t = b - o, q = '<b class="qcell">?</b>';
    const row = (cls, label, v) => `<tr${cls ? ` class="${cls}"` : ''}><th>${label}</th><td>${v}</td></tr>`;
    return `<table class="dtable cols">${row('', '', a)}${row('', '×', b)}` +
      row('rule', `<small>${a} × ${o}</small>`, hide === 0 ? q : f(a * o)) +
      row('', `<small>${a} × ${t}</small>`, hide === 1 ? q : f(a * t)) +
      row('rule', '', hide === 2 ? q : f(a * b)) + '</table>';
  }

  const levels = [
    /* 1 */ {
      title: 'Times Tens',
      skill: 'Multiply with zeros: 40 × 7, 30 × 60, 800 × 6',
      variants: [
        () => { const a = R(3, 9), b = R(3, 9) * 10; return { prompt: `${a} × ${b} = ?`, answer: a * b, hint: `Work out ${a} × ${b / 10}, then put one zero on the end.`, explain: `${a} × ${b / 10} = ${a * b / 10}, so ${a} × ${b} = ${f(a * b)}.` }; },
        () => { const a = R(2, 9) * 10, b = R(2, 9) * 10; return { prompt: `${a} × ${b} = ?`, answer: a * b, hint: 'Multiply the front digits, then count the zeros: there are two.', explain: `${a / 10} × ${b / 10} = ${a * b / 100}, add two zeros: ${f(a * b)}.` }; },
        () => { const a = R(2, 9) * 100, b = R(3, 9); return { prompt: `${a} × ${b} = ?`, answer: a * b, hint: `${a / 100} × ${b}, then two zeros.`, explain: `${a / 100} × ${b} = ${a * b / 100}, so ${f(a * b)}.` }; },
        () => { const k = R(3, 9) * 10, n = R(4, 9); return { prompt: `A box holds <b>${k}</b> crayons. How many crayons are in <b>${n}</b> boxes?`, answer: k * n, unit: 'crayons', hint: `${n} × ${k / 10} tens.`, explain: `${n} × ${k} = ${f(k * n)} crayons.` }; }
      ]
    },
    /* 2 */ {
      title: '2-Digit × 1-Digit',
      skill: 'Multiply tens and ones, then add',
      variants: [
        () => { const a = two(23, 98), b = R(3, 9); return { prompt: `${a} × ${b} = ?`, answer: a * b, hint: `Split ${a} into ${a - a % 10} + ${a % 10}. Multiply each by ${b}.`, explain: `${a - a % 10} × ${b} = ${(a - a % 10) * b}, ${a % 10} × ${b} = ${(a % 10) * b}. Total ${f(a * b)}.` }; },
        () => { const a = two(24, 75), b = R(4, 9); return { prompt: `A book has <b>${a}</b> pages. Viraj reads <b>${b}</b> books like it. How many pages is that?`, answer: a * b, unit: 'pages', hint: 'Multiply the tens, then the ones, then add.', explain: `${a} × ${b} = ${f(a * b)} pages.` }; },
        () => { const a = two(31, 89), b = R(6, 9); const c = a * b; return mc({ prompt: `Which is equal to ${a} × ${b}?`, hint: 'Break the bigger number into tens and ones.', explain: `${a} × ${b} = (${a - a % 10} × ${b}) + (${a % 10} × ${b}) = ${f(c)}.` }, `(${a - a % 10} × ${b}) + (${a % 10} × ${b})`, [`(${a - a % 10} × ${b}) + ${a % 10}`, `(${a - a % 10} + ${a % 10}) + ${b}`, `${a - a % 10} × ${a % 10} × ${b}`]); }
      ]
    },
    /* 3 */ {
      title: 'Area Model',
      skill: 'Break 2-digit × 2-digit into four parts',
      variants: [
        () => { const a = two(12, 49), b = two(12, 49); const r = R(0, 1), c = R(0, 1); const m = areaModel(a, b, [r, c]); return { prompt: `This area model shows <b>${a} × ${b}</b>. What number goes in the <b>?</b> box?${m.html}`, answer: m.ap[r] * m.bp[c], hint: `Multiply the number at the start of that row by the number at the top of that column.`, explain: `${m.ap[r]} × ${m.bp[c]} = ${f(m.ap[r] * m.bp[c])}.` }; },
        () => { const a = two(12, 49), b = two(12, 49); const m = areaModel(a, b); return { prompt: `Use the area model to find <b>${a} × ${b}</b>.${m.html}`, answer: a * b, hint: 'Add all four boxes.', explain: `${[m.ap[0] * m.bp[0], m.ap[0] * m.bp[1], m.ap[1] * m.bp[0], m.ap[1] * m.bp[1]].map(f).join(' + ')} = ${f(a * b)}.` }; },
        () => { const a = two(13, 39), b = two(13, 39); const m = areaModel(a, b); const parts = [m.ap[0] * m.bp[0], m.ap[0] * m.bp[1], m.ap[1] * m.bp[0], m.ap[1] * m.bp[1]]; return mc({ prompt: `Which list shows the <b>four parts</b> of ${a} × ${b}?`, hint: `Split: ${a} = ${m.ap[0]} + ${m.ap[1]} and ${b} = ${m.bp[0]} + ${m.bp[1]}.`, explain: `${m.ap[0]}×${m.bp[0]}, ${m.ap[0]}×${m.bp[1]}, ${m.ap[1]}×${m.bp[0]}, ${m.ap[1]}×${m.bp[1]} = ${parts.map(f).join(', ')}.` }, parts.map(f).join(', '), [[m.ap[0] * m.bp[0], m.ap[1] * m.bp[1]].map(f).join(', '), [m.ap[0] * m.bp[0], m.ap[0] + m.bp[1], m.ap[1] + m.bp[0], m.ap[1] * m.bp[1]].map(f).join(', '), [m.ap[0] * m.bp[0] / 10, m.ap[0] * m.bp[1], m.ap[1] * m.bp[0], m.ap[1] * m.bp[1]].map(f).join(', ')]); }
      ]
    },
    /* 4 */ {
      title: 'Big × Small',
      skill: '3- and 4-digit numbers × 1-digit',
      variants: [
        () => { const a = R(213, 989), b = R(3, 9); return { prompt: `${f(a)} × ${b} = ?`, answer: a * b, hint: 'Multiply hundreds, tens and ones separately, then add.', explain: `${a - a % 100} × ${b} = ${f((a - a % 100) * b)}, ${a % 100 - a % 10} × ${b} = ${(a % 100 - a % 10) * b}, ${a % 10} × ${b} = ${(a % 10) * b}. Total ${f(a * b)}.` }; },
        () => { const a = R(1203, 4876), b = R(3, 8); return { prompt: `${f(a)} × ${b} = ?`, answer: a * b, hint: 'Line it up and carry carefully, or split into thousands, hundreds, tens and ones.', explain: `${f(a)} × ${b} = ${f(a * b)}.` }; },
        () => { const p = R(125, 495), n = R(4, 9); return { prompt: `A plane flies <b>${p} miles</b> each trip. How far does it fly in <b>${n} trips</b>?`, answer: p * n, unit: 'miles', hint: 'Multiply hundreds, tens and ones.', explain: `${p} × ${n} = ${f(p * n)} miles.` }; }
      ]
    },
    /* 5 */ {
      title: '2-Digit × 2-Digit',
      skill: 'Multiply two 2-digit numbers',
      variants: [
        () => { const a = two(23, 89), b = two(13, 79); return { prompt: `${a} × ${b} = ?`, answer: a * b, hint: `Try ${a} × ${b - b % 10} plus ${a} × ${b % 10}.`, explain: `${a} × ${b - b % 10} = ${f(a * (b - b % 10))}, ${a} × ${b % 10} = ${a * (b % 10)}. Total ${f(a * b)}.` }; },
        () => { const r = two(14, 32), s = two(16, 45); return { prompt: `A theatre has <b>${r} rows</b> with <b>${s} seats</b> in each row. How many seats?`, answer: r * s, unit: 'seats', hint: 'Use an area model or split one number into tens and ones.', explain: `${r} × ${s} = ${f(r * s)} seats.` }; },
        () => { const w = two(21, 59), h = two(12, 39); return { prompt: `A rectangular field is <b>${w} m</b> long and <b>${h} m</b> wide. What is its area?`, answer: w * h, unit: 'sq m', hint: 'Area = length × width.', explain: `${w} × ${h} = ${f(w * h)} sq m.` }; }
      ]
    },
    /* 6 */ {
      title: 'Tricky Zeros',
      skill: 'Zeros in the middle and at the end: 3,005 × 7, 50 × 40',
      variants: [
        () => { const a = R(2, 9) * 100 + R(1, 9), b = R(3, 9); return { prompt: `${a} × ${b} = ?`, answer: a * b, hint: `There are 0 tens in ${a}, so the tens place only gets what you carry.`, explain: `${a - a % 100} × ${b} = ${f((a - a % 100) * b)} and ${a % 10} × ${b} = ${(a % 10) * b}. Total ${f(a * b)}.` }; },
        () => { const a = R(1, 9) * 1000 + R(1, 9), b = R(3, 9); return { prompt: `${f(a)} × ${b} = ?`, answer: a * b, hint: `Split ${f(a)} into ${f(a - a % 10)} + ${a % 10}.`, explain: `${f(a - a % 10)} × ${b} = ${f((a - a % 10) * b)}, ${a % 10} × ${b} = ${(a % 10) * b}. Total ${f(a * b)}.` }; },
        () => { const a = pick([50, 500]), t = pick([2, 4, 6, 8]), b = t * 10, z = String(a).length; return { prompt: `${a} × ${b} = ?`, answer: a * b, hint: `5 × ${t} = ${5 * t}, which already ends in a 0. Keep that 0, then add the ${z} zeros from ${a} and ${b}.`, explain: `5 × ${t} = ${5 * t}. Add ${z} more zeros: ${f(a * b)}.` }; },
        () => { const k = R(1, 9) * 1000 + R(1, 9) * 10, n = R(3, 8); return { prompt: `A truck carries <b>${f(k)}</b> apples. How many apples do <b>${n}</b> trucks carry?`, answer: k * n, unit: 'apples', hint: 'Be careful with the 0 in the hundreds place.', explain: `${f(k)} × ${n} = ${f(k * n)} apples.` }; }
      ]
    },
    /* 7 */ {
      title: 'Partial Products',
      skill: 'Write 2-digit × 2-digit in columns, one line at a time',
      variants: [
        () => { const a = two(23, 89), b = two(21, 79), o = b % 10; return { prompt: `Here is <b>${a} × ${b}</b> worked in columns. What goes in the <b>?</b>${colWork(a, b, 0)}`, answer: a * o, hint: `The first line is ${a} × ${o} (the ones digit of ${b}).`, explain: `${a} × ${o} = ${f(a * o)}.` }; },
        () => { const a = two(23, 89), b = two(21, 79), t = b - b % 10; return { prompt: `Here is <b>${a} × ${b}</b> worked in columns. What goes in the <b>?</b>${colWork(a, b, 1)}`, answer: a * t, hint: `The second line is ${a} × ${t} (the tens part of ${b}). It ends in 0.`, explain: `${a} × ${t} = ${f(a * t)}.` }; },
        () => { const a = two(23, 89), b = two(21, 79); return { prompt: `Here is <b>${a} × ${b}</b> worked in columns. What is the <b>answer</b>?${colWork(a, b, 2)}`, answer: a * b, hint: 'Add the two lines.', explain: `${f(a * (b % 10))} + ${f(a * (b - b % 10))} = ${f(a * b)}.` }; },
        () => { const a = two(23, 89), b = two(21, 79), o = b % 10, t = b - o; return mc({ prompt: `To work out <b>${a} × ${b}</b> in columns, which two lines do you add?`, hint: `Split ${b} into ${t} + ${o}.`, explain: `${a} × ${o} = ${f(a * o)} and ${a} × ${t} = ${f(a * t)}. Together ${f(a * b)}.` }, `${f(a * o)} and ${f(a * t)}`, [`${f(a * o)} and ${f(a * t / 10)}`, `${f(a * t)} and ${f(a * t)}`, `${f(a * o)} and ${f(a * (t + 10))}`]); }
      ]
    },
    /* 8 */ {
      title: 'Word Problems',
      skill: 'Multiply to solve: times as many, totals, two steps',
      variants: [
        () => { const a = R(125, 480), k = R(3, 8); return { prompt: `Viraj's school has <b>${a}</b> students. A big school nearby has <b>${k} times as many</b>. How many students does the big school have?`, answer: a * k, unit: 'students', hint: `"${k} times as many" means multiply by ${k}.`, explain: `${a} × ${k} = ${f(a * k)} students.` }; },
        () => { const ad = two(12, 28), ap = R(11, 18), kd = two(12, 34), kp = R(5, 9); return { prompt: `A class trip buys <b>${ad} adult tickets</b> at <b>$${ap}</b> and <b>${kd} kid tickets</b> at <b>$${kp}</b>. What is the total cost?`, answer: ad * ap + kd * kp, unit: 'dollars', hint: 'Multiply for each kind of ticket, then add.', explain: `${ad} × $${ap} = $${f(ad * ap)}. ${kd} × $${kp} = $${f(kd * kp)}. Total $${f(ad * ap + kd * kp)}.` }; },
        () => { const s = R(3, 6), r = two(12, 24), c = two(14, 28); return { prompt: `A cinema has <b>${s} screens</b>. Each screen room has <b>${r} rows</b> of <b>${c} seats</b>. How many seats in all?`, answer: s * r * c, unit: 'seats', hint: 'Find the seats in one room first.', explain: `${r} × ${c} = ${f(r * c)} in one room. ${f(r * c)} × ${s} = ${f(s * r * c)}.` }; },
        () => { const a = R(12, 24), b = R(14, 39), got = a * b, goal = Math.ceil(got / 500) * 500 + 500; return { prompt: `Viraj wants <b>${f(goal)} points</b>. He has <b>${a} cards</b> worth <b>${b} points</b> each. How many more points does he need?`, answer: goal - got, unit: 'points', hint: 'Multiply to find his points, then subtract.', explain: `${a} × ${b} = ${f(got)}. ${f(goal)} − ${f(got)} = ${f(goal - got)}.` }; }
      ]
    },
    /* 9 */ {
      title: 'Estimate & Check',
      skill: 'Round to check if an answer makes sense',
      variants: [
        () => { const a = R(312, 889), b = R(4, 9), est = Math.round(a / 100) * 100 * b; return mc({ prompt: `Which is the <b>best estimate</b> for ${a} × ${b}?`, hint: `Round ${a} to the nearest hundred first.`, explain: `${a} rounds to ${Math.round(a / 100) * 100}. ${Math.round(a / 100) * 100} × ${b} = ${f(est)}.` }, f(est), [f(est * 10), f(est / 10), f(Math.round(a / 100) * 100 + b)]); },
        () => { const a = two(21, 94), b = two(21, 94), ra = Math.round(a / 10) * 10, rb = Math.round(b / 10) * 10, est = ra * rb; return mc({ prompt: `Which is the <b>best estimate</b> for ${a} × ${b}?`, hint: `Round both numbers to the nearest ten: ${ra} × ${rb}.`, explain: `${a} rounds to ${ra} and ${b} rounds to ${rb}. ${ra} × ${rb} = ${f(est)}.` }, f(est), [f(est * 10), f(est / 10), f(ra + rb)]); },
        () => { const a = two(31, 89), b = two(21, 69), right = a * b; const wrong = pick([right + 10 * R(1, 9) * (Math.random() < 0.5 ? 1 : -1), a * (b - b % 10) + b % 10, right * 10]); const shown = Math.random() < 0.5 ? right : wrong; return mc({ prompt: `Dev says <b>${a} × ${b} = ${f(shown)}</b>. Is he right?`, hint: `Estimate: ${Math.round(a / 10) * 10} × ${Math.round(b / 10) * 10} = ${f(Math.round(a / 10) * 10 * Math.round(b / 10) * 10)}. Then check the ones digit too.`, explain: `${a} × ${b} = ${f(right)}. ${shown === right ? 'Dev is right.' : 'Dev is wrong.'}` }, shown === right ? 'Yes' : 'No', ['Yes', 'No']); }
      ]
    },
    /* 10 */ {
      title: 'Boss Level',
      skill: 'Grade 5 stretch: bigger numbers, multi-step',
      variants: [
        () => { const a = R(123, 489), b = two(12, 39); return { prompt: `${a} × ${b} = ?`, answer: a * b, hint: `Do ${a} × ${b - b % 10} and ${a} × ${b % 10}, then add.`, explain: `${a} × ${b - b % 10} = ${f(a * (b - b % 10))}, ${a} × ${b % 10} = ${f(a * (b % 10))}. Total ${f(a * b)}.` }; },
        () => { const a = R(1012, 2499), b = two(12, 29); return { prompt: `${f(a)} × ${b} = ?`, answer: a * b, hint: `Do ${f(a)} × ${b - b % 10} and ${f(a)} × ${b % 10}, then add.`, explain: `${f(a)} × ${b - b % 10} = ${f(a * (b - b % 10))}, ${f(a)} × ${b % 10} = ${f(a * (b % 10))}. Total ${f(a * b)}.` }; },
        () => { const n = two(14, 29), price = R(12, 19), pay = Math.ceil((n * price) / 100) * 100 + 100; return { prompt: `Viraj's class buys <b>${n} tickets</b> at <b>$${price}</b> each. They pay with <b>$${f(pay)}</b>. How much change do they get?`, answer: pay - n * price, unit: 'dollars', hint: 'Multiply first, then subtract.', explain: `${n} × $${price} = $${f(n * price)}. $${f(pay)} − $${f(n * price)} = $${f(pay - n * price)}.` }; },
        () => { const r = pick([12, 15, 16, 18]), c = pick([10, 12, 15, 20, 24]), b = two(12, 36); return { prompt: `A box of chocolates has <b>${r} rows</b> of <b>${c}</b>. How many chocolates are in <b>${b} boxes</b>?`, answer: r * c * b, unit: 'chocolates', hint: 'Find one box first, then multiply by the number of boxes.', explain: `${r} × ${c} = ${r * c} in one box. ${r * c} × ${b} = ${f(r * c * b)}.` }; }
      ]
    }
  ];

  (window.VQ_TOPICS = window.VQ_TOPICS || []).push({
    id: 'multiply',
    area: 'nbt',
    name: 'Big Multiplication',
    blurb: 'Multi-digit times: tens, area model, 2-digit × 2-digit and more.',
    grade: 'Grade 4 → 5',
    icon: 'times',
    live: true,
    levels
  });
})();
