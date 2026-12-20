/* Topic: Long Division (Numbers & Operations)
   Grade 4 standards 4.NBT.6 (up to 4-digit ÷ 1-digit, with remainders) and 4.OA.3
   (what a remainder means). Levels 7 to 10 stretch into Grade 5 (5.NBT.6: dividing by
   tens and by a 2-digit number).
   Levels 1 to 3 used to be levels 6 to 8 of Big Multiplication (Dec 2026). Stars earned there
   moved here with them, so coins stay the same: see the move in js/app.js and VQSync.remap. */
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

  const levels = [
    /* 1 */ {
      title: 'Divide It',
      skill: '3- and 4-digit ÷ 1-digit, no remainder',
      variants: [
        () => { const d = R(3, 9), q = R(24, 199); return { prompt: `${f(d * q)} ÷ ${d} = ?`, answer: q, hint: `How many ${d}s fit into the hundreds? Then the tens, then the ones.`, explain: `${d} × ${q} = ${f(d * q)}, so ${f(d * q)} ÷ ${d} = ${q}.` }; },
        () => { const d = R(4, 9), q = R(120, 899); return { prompt: `${f(d * q)} ÷ ${d} = ?`, answer: q, hint: 'Divide one place at a time, starting on the left.', explain: `${d} × ${q} = ${f(d * q)}.` }; },
        () => { const d = R(3, 8), q = R(32, 145); return { prompt: `<b>${f(d * q)}</b> stickers are shared equally among <b>${d}</b> friends. How many does each get?`, answer: q, unit: 'stickers', hint: 'Sharing equally means divide.', explain: `${f(d * q)} ÷ ${d} = ${q} stickers each.` }; },
        () => { const d = R(3, 9), q = R(40, 300); return { prompt: `? × ${d} = ${f(d * q)}`, answer: q, hint: 'A missing factor is found by dividing.', explain: `${f(d * q)} ÷ ${d} = ${q}.` }; }
      ]
    },
    /* 2 */ {
      title: 'Remainders',
      skill: 'Division that does not come out even',
      variants: [
        () => { const d = R(3, 9), q = R(21, 189), r = R(1, d - 1), n = d * q + r; return { prompt: `${f(n)} ÷ ${d} = ? R ?<br>What is the <b>remainder</b>?`, answer: r, hint: `Find the biggest multiple of ${d} that is not more than ${f(n)}.`, explain: `${d} × ${q} = ${f(d * q)}. ${f(n)} − ${f(d * q)} = ${r}. So ${q} R ${r}.` }; },
        () => { const d = R(3, 9), q = R(105, 899), r = R(1, d - 1), n = d * q + r; return { prompt: `${f(n)} ÷ ${d} = ? R ${r}<br>What is the <b>quotient</b> (the whole-number part)?`, answer: q, hint: 'Divide one place at a time. The remainder is what is left at the end.', explain: `${d} × ${q} = ${f(d * q)}, and ${f(d * q)} + ${r} = ${f(n)}. Quotient is ${q}.` }; },
        () => { const d = R(4, 9), q = R(12, 60), r = R(1, d - 1); return mc({ prompt: `Which division has a remainder of <b>${r}</b>?`, hint: 'Check each one: divide and see what is left over.', explain: `${d * q + r} ÷ ${d} = ${q} R ${r}.` }, `${d * q + r} ÷ ${d}`, [`${d * q} ÷ ${d}`, `${d * q + r + 1 === d * (q + 1) ? d * q + r - 1 || d * q + 1 : d * q + r + 1} ÷ ${d}`, `${d * (q + 1)} ÷ ${d}`]); }
      ]
    },
    /* 3 */ {
      title: 'Leftovers',
      skill: 'Decide what the remainder means',
      variants: [
        () => { const seats = pick([24, 36, 40, 48]), buses = R(3, 8), extra = R(1, seats - 1), kids = seats * buses + extra; return { prompt: `<b>${f(kids)}</b> students go on a trip. Each bus holds <b>${seats}</b>. How many buses are needed so everyone goes?`, answer: buses + 1, unit: 'buses', hint: 'The leftover students still need a bus.', explain: `${f(kids)} ÷ ${seats} = ${buses} R ${extra}. The ${extra} extra students need one more bus: ${buses + 1}.` }; },
        () => { const box = R(6, 9), full = R(25, 120), extra = R(1, box - 1), n = box * full + extra; return { prompt: `A bakery makes <b>${f(n)}</b> muffins. A box holds <b>${box}</b>. How many boxes can be <b>completely filled</b>?`, answer: full, unit: 'boxes', hint: 'Only full boxes count. Ignore the leftovers.', explain: `${f(n)} ÷ ${box} = ${full} R ${extra}. ${full} full boxes.` }; },
        () => { const k = R(4, 8), each = R(15, 60), extra = R(1, k - 1), n = k * each + extra; return { prompt: `<b>${f(n)}</b> cards are shared equally among <b>${k}</b> players. How many cards are <b>left over</b>?`, answer: extra, unit: 'cards', hint: 'The answer is the remainder.', explain: `${f(n)} ÷ ${k} = ${each} R ${extra}. ${extra} left over.` }; },
        () => { const len = pick([6, 7, 8, 9]), pieces = R(12, 40), extra = R(1, len - 1), rope = len * pieces + extra; return mc({ prompt: `A rope is <b>${rope} ft</b> long. Viraj cuts it into <b>${len} ft</b> pieces. What should he do with the remainder?`, hint: 'Can a piece shorter than the rest still count as a full piece?', explain: `${rope} ÷ ${len} = ${pieces} R ${extra}. He gets ${pieces} full pieces and ${extra} ft is left over.` }, `${pieces} pieces, ${extra} ft left over`, [`${pieces + 1} pieces`, `${pieces} pieces, ${len - extra} ft left over`, `${extra} piece${extra === 1 ? '' : 's'}`]); }
      ]
    },
    /* 4 */ {
      title: 'Zeros Inside',
      skill: 'Quotients with a 0 in the middle, like 4,236 ÷ 6 = 706',
      variants: [
        () => { const d = R(3, 9), q = R(1, 9) * 100 + R(1, 9); return { prompt: `${f(d * q)} ÷ ${d} = ?`, answer: q, hint: `When ${d} does not fit into a place, write 0 in that place and keep going.`, explain: `${d} × ${q} = ${f(d * q)}, so the answer is ${q}. The 0 in the tens place matters.` }; },
        () => { const d = R(2, 4), q = 1000 + R(1, 9) * 100 + R(1, 9); return { prompt: `${f(d * q)} ÷ ${d} = ?`, answer: q, hint: 'Divide thousands, hundreds, tens, then ones. Write 0 for any place that gets nothing.', explain: `${d} × ${f(q)} = ${f(d * q)}.` }; },
        () => { const d = R(4, 9), q = R(1, 9) * 100 + R(1, 9), r = R(1, d - 1), n = d * q + r; return { prompt: `${f(n)} ÷ ${d} = ? R ${r}<br>What is the <b>quotient</b>?`, answer: q, hint: 'Do not skip a place. If a place gets nothing, it gets a 0.', explain: `${d} × ${q} = ${f(d * q)}, plus ${r} is ${f(n)}. Quotient ${q}.` }; },
        () => { const d = R(3, 9), h = R(1, 9), o = R(1, 9), q = h * 100 + o; return mc({ prompt: `What is <b>${f(d * q)} ÷ ${d}</b>?`, hint: 'Check by multiplying your answer by ' + d + '.', explain: `${d} × ${q} = ${f(d * q)}, so the answer is ${q}.` }, String(q), [String(h * 10 + o), String(h * 1000 + o), String(h * 100 + o * 10)]); }
      ]
    },
    /* 5 */ {
      title: 'Estimate It',
      skill: 'Use friendly numbers to guess a quotient',
      variants: [
        () => { const d = R(3, 9), m = R(2, 9), c = d * m * 100, n = c + (Math.random() < 0.5 ? -1 : 1) * R(3, 40); return mc({ prompt: `Which is the <b>best estimate</b> for ${f(n)} ÷ ${d}?`, hint: `Find a number close to ${f(n)} that ${d} divides easily.`, explain: `${f(n)} is close to ${f(c)}. ${f(c)} ÷ ${d} = ${m * 100}.` }, String(m * 100), [f(m * 1000), String(m * 10), String((m + 2) * 100)]); },
        () => { const d = R(4, 9), q = R(310, 790), n = d * q; const ref = Math.round(q / 100) * 100; const ans = q > ref ? 'More than ' + ref : q < ref ? 'Less than ' + ref : 'Exactly ' + ref; return mc({ prompt: `Is ${f(n)} ÷ ${d} more or less than <b>${ref}</b>?`, hint: `Work out ${ref} × ${d} and compare it with ${f(n)}.`, explain: `${ref} × ${d} = ${f(ref * d)}. ${f(n)} is ${n > ref * d ? 'more' : n < ref * d ? 'less' : 'the same'}, so the answer is ${ans.toLowerCase()}. (It is ${q}.)` }, ans, ['More than ' + ref, 'Less than ' + ref, 'Exactly ' + ref]); },
        () => { const d = R(4, 8), m = R(3, 9), c = d * m * 10, n = c + R(1, d - 1); return mc({ prompt: `<b>${n}</b> crayons go into <b>${d}</b> boxes equally. <b>About</b> how many go in each box?`, hint: `${c} is close to ${n} and easy to split into ${d}.`, explain: `${c} ÷ ${d} = ${m * 10}, so about ${m * 10} in each box.` }, `about ${m * 10}`, [`about ${m * 100}`, `about ${m}`, `about ${m * 10 + 30}`]); }
      ]
    },
    /* 6 */ {
      title: 'Check It',
      skill: 'Check a division with multiplication',
      variants: [
        () => { const d = R(3, 9), q = R(105, 499), r = R(1, d - 1), n = d * q + r; return mc({ prompt: `Viraj works out <b>${f(n)} ÷ ${d} = ${q} R ${r}</b>. Which shows he is right?`, hint: 'Multiply the quotient by the number you divided by, then add the remainder.', explain: `${q} × ${d} = ${f(q * d)}, and ${f(q * d)} + ${r} = ${f(n)}. It checks out.` }, `${q} × ${d} + ${r} = ${f(n)}`, [`${q} × ${r} + ${d} = ${f(n)}`, `${f(n)} × ${d} + ${r} = ${q}`, `${q} + ${d} + ${r} = ${f(n)}`]); },
        () => { const d = R(3, 9), q = R(46, 380), r = R(1, d - 1); return { prompt: `? ÷ ${d} = ${q} R ${r}<br>What number was divided?`, answer: d * q + r, hint: `Work backwards: ${q} × ${d}, then add ${r}.`, explain: `${q} × ${d} = ${f(d * q)}. ${f(d * q)} + ${r} = ${f(d * q + r)}.` }; },
        () => { const d = R(3, 9), q = R(120, 899), n = d * q; const wrongQ = q + pick([-10, 10, -1, 1]); const shown = Math.random() < 0.5 ? q : wrongQ; return mc({ prompt: `Dev says <b>${f(n)} ÷ ${d} = ${shown}</b>. Is he right?`, hint: `Multiply ${shown} × ${d} and see if you get ${f(n)}.`, explain: `${shown} × ${d} = ${f(shown * d)}. ${shown === q ? 'That matches, so Dev is right.' : `That is not ${f(n)}, so Dev is wrong. The answer is ${q}.`}` }, shown === q ? 'Yes' : 'No', ['Yes', 'No']); }
      ]
    },
    /* 7 */ {
      title: 'Divide by Tens',
      skill: 'Grade 5 start: 240 ÷ 60, 3,600 ÷ 40',
      variants: [
        () => { const t = R(2, 9) * 10, q = R(3, 9); return { prompt: `${f(t * q)} ÷ ${t} = ?`, answer: q, hint: `Cross one zero off each number: ${f(t * q / 10)} ÷ ${t / 10}.`, explain: `${f(t * q / 10)} ÷ ${t / 10} = ${q}.` }; },
        () => { const t = R(2, 9) * 10, q = R(2, 9) * 10; return { prompt: `${f(t * q)} ÷ ${t} = ?`, answer: q, hint: `Cross one zero off each: ${f(t * q / 10)} ÷ ${t / 10}.`, explain: `${f(t * q / 10)} ÷ ${t / 10} = ${q}.` }; },
        () => { const t = pick([20, 30, 40, 50]), q = R(12, 24); return { prompt: `A farm packs <b>${f(t * q)}</b> eggs into trays of <b>${t}</b>. How many trays?`, answer: q, unit: 'trays', hint: `Cross one zero off each: ${f(t * q / 10)} ÷ ${t / 10}.`, explain: `${f(t * q)} ÷ ${t} = ${q} trays.` }; }
      ]
    },
    /* 8 */ {
      title: 'Divide by 2-Digit',
      skill: 'Grade 5: divide by a number like 12, 24 or 36',
      variants: [
        () => { const d = pick([12, 15, 20, 24, 25]), q = R(13, 48); return { prompt: `${f(d * q)} ÷ ${d} = ?`, answer: q, hint: `Try multiples of ${d}: ${d} × 10 = ${d * 10}, ${d} × 20 = ${d * 20}…`, explain: `${d} × ${q} = ${f(d * q)}.` }; },
        () => { const d = two(11, 29), q = R(12, 39); return { prompt: `${f(d * q)} ÷ ${d} = ?`, answer: q, hint: `Round ${d} to ${Math.round(d / 10) * 10} to guess, then check by multiplying.`, explain: `${d} × ${q} = ${f(d * q)}.` }; },
        () => { const d = pick([16, 18, 21, 24, 32]), q = R(14, 38); return { prompt: `<b>${f(d * q)}</b> chairs are set out in rows of <b>${d}</b>. How many rows?`, answer: q, unit: 'rows', hint: `How many ${d}s make ${f(d * q)}? Start with ${d} × 10.`, explain: `${f(d * q)} ÷ ${d} = ${q} rows.` }; }
      ]
    },
    /* 9 */ {
      title: 'Two Steps',
      skill: 'Word problems that need division and one more step',
      variants: [
        () => { const packs = R(6, 9), per = R(24, 48), kids = R(4, 8); const tot = packs * per, each = Math.floor(tot / kids), left = tot % kids; return { prompt: `There are <b>${packs}</b> packs with <b>${per}</b> stickers in each. They are shared equally among <b>${kids}</b> kids. How many does each kid get?`, answer: each, unit: 'stickers', hint: 'Find the total first, then divide.', explain: `${packs} × ${per} = ${tot}. ${tot} ÷ ${kids} = ${each}${left ? ` R ${left}` : ''}. Each kid gets ${each}.` }; },
        () => { const p = R(3, 9), a = R(3, 8); let b = R(4, 12); if (b === a) b++; return { prompt: `<b>${a}</b> notebooks cost <b>$${a * p}</b>. How much do <b>${b}</b> notebooks cost?`, answer: b * p, unit: 'dollars', hint: 'Find the cost of one notebook first.', explain: `$${a * p} ÷ ${a} = $${p} each. ${b} × $${p} = $${b * p}.` }; },
        () => { const w = R(3, 6), per = R(120, 380), k = R(2, w - 1); return { prompt: `A class collects <b>${f(w * per)}</b> cans in <b>${w}</b> weeks, the same number each week. How many cans do they collect in <b>${k}</b> weeks?`, answer: per * k, unit: 'cans', hint: 'Find one week first, then multiply.', explain: `${f(w * per)} ÷ ${w} = ${per} a week. ${per} × ${k} = ${f(per * k)}.` }; },
        () => { const cap = R(6, 9), kids = R(120, 240), adults = R(5, 12), tot = kids + adults, vans = Math.ceil(tot / cap), left = tot % cap; return { prompt: `<b>${kids}</b> kids and <b>${adults}</b> adults go on a trip. Each van holds <b>${cap}</b> people. How many vans are needed?`, answer: vans, unit: 'vans', hint: 'Add everyone up, divide, then think about the leftovers.', explain: `${kids} + ${adults} = ${tot}. ${tot} ÷ ${cap} = ${Math.floor(tot / cap)}${left ? ` R ${left}, so one more van for the rest: ${vans}` : ` exactly: ${vans}`}.` }; }
      ]
    },
    /* 10 */ {
      title: 'Boss Level',
      skill: 'Grade 5 stretch: 4-digit ÷ 2-digit, remainders, multi-step',
      variants: [
        () => { const d = pick([12, 15, 16, 24, 25, 32]), q = R(52, 180); return { prompt: `${f(d * q)} ÷ ${d} = ?`, answer: q, hint: `Start with ${d} × 100 = ${f(d * 100)}. How much is left after that?`, explain: `${d} × ${q} = ${f(d * q)}.` }; },
        () => { const d = two(13, 29), q = R(12, 40), r = R(1, d - 1), n = d * q + r; return { prompt: `${f(n)} ÷ ${d} = ? R ?<br>What is the <b>remainder</b>?`, answer: r, hint: `Find how many ${d}s fit, multiply back, and subtract.`, explain: `${d} × ${q} = ${f(d * q)}. ${f(n)} − ${f(d * q)} = ${r}. So ${q} R ${r}.` }; },
        () => { const d = pick([12, 14, 15, 18]), full = R(30, 90), extra = R(1, d - 1), n = d * full + extra; return { prompt: `<b>${f(n)}</b> fans need seats. Each row holds <b>${d}</b>. How many rows are needed so everyone sits?`, answer: full + 1, unit: 'rows', hint: 'The fans left over still need a row.', explain: `${f(n)} ÷ ${d} = ${full} R ${extra}. One more row for the ${extra} left: ${full + 1}.` }; },
        () => { const k = R(4, 8), per = R(125, 450), have = R(2, 9) * 100; const tot = k * per + have; return { prompt: `A shop has <b>${f(tot)}</b> pencils. It keeps <b>${have}</b> and packs the rest equally into <b>${k}</b> boxes. How many pencils go in each box?`, answer: per, unit: 'pencils', hint: 'Take away the ones it keeps, then divide.', explain: `${f(tot)} − ${have} = ${f(k * per)}. ${f(k * per)} ÷ ${k} = ${per}.` }; }
      ]
    }
  ];

  (window.VQ_TOPICS = window.VQ_TOPICS || []).push({
    id: 'divide',
    area: 'nbt',
    name: 'Long Division',
    blurb: 'Divide big numbers, remainders and what they mean.',
    grade: 'Grade 4 → 5',
    icon: 'divide',
    live: true,
    levels
  });
})();
