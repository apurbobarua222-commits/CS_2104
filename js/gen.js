/* CS 2104 Prep: question generators. Every call with a new seed gives a new question in the course's format.
   Each generator: {id, topic, concept, level, mis:[], make(r) -> question}. Answers are computed, so they are exact. */
(function (CS) {
  'use strict';
  const G = [];
  const def = (o) => G.push(o);

  // 4 options: correct first, then distractors (deduplicated), shuffled.
  function opts(r, correct, wrongs, code) {
    const ct = String(typeof correct === 'object' ? correct.t : correct);
    const seen = new Set([ct]);
    const list = [{ t: ct, ok: true, code: !!code }];
    for (const w of wrongs) {
      const t = String(w && typeof w === 'object' ? w.t : w);
      if (seen.has(t)) continue;
      seen.add(t);
      list.push({ t, ok: false, why: (w && w.why) || '', mis: (w && w.mis) || '', code: !!code });
      if (list.length >= 4) break;
    }
    return r.shuffle(list);
  }
  // Python slicing, exactly as CPython does it.
  function pyIdx(i, n) { return i < 0 ? i + n : i; }
  function pySlice(s, start, stop, step) {
    const n = s.length; step = step == null ? 1 : step;
    let a, b;
    if (step > 0) {
      a = start == null ? 0 : Math.min(Math.max(pyIdx(start, n), 0), n);
      b = stop == null ? n : Math.min(Math.max(pyIdx(stop, n), 0), n);
      let out = ''; for (let i = a; i < b; i += step) out += s[i]; return out;
    }
    a = start == null ? n - 1 : Math.min(Math.max(pyIdx(start, n), -1), n - 1);
    b = stop == null ? -1 : Math.min(Math.max(pyIdx(stop, n), -1), n - 1);
    let out = ''; for (let i = a; i > b; i += step) out += s[i]; return out;
  }
  const sliceStr = (a, b, c) => '[' + (a == null ? '' : a) + ':' + (b == null ? '' : b) + (c == null ? '' : ':' + c) + ']';
  const pyList = (a) => '[' + a.map((x) => typeof x === 'string' ? "'" + x + "'" : x).join(', ') + ']';
  const fmt = (x, d) => { const v = Math.round(x * Math.pow(10, d)) / Math.pow(10, d); return String(v); };
  const WORDS = ['algorithm', 'blacksburg', 'hokiebird', 'dataframe', 'container', 'recursion', 'palindrome', 'tokenizer', 'embedding', 'pythonic', 'notebook', 'database', 'register', 'framework'];

  // ================= p2 strings =================
  def({ id: 'slice', topic: 'p2', concept: 'p2.index', level: 1, mis: ['slice-stop'], make(r) {
    const w = r.pick(WORDS), n = w.length;
    const forms = [
      () => [r.int(1, 3), r.int(-4, -1), null], () => [r.int(0, 3), r.int(4, n - 2), null], () => [null, r.int(2, 5), null],
      () => [r.int(-5, -2), null, null], () => [null, r.int(-4, -2), null], () => [null, null, 2], () => [1, null, 2], () => [null, null, -1], () => [r.int(1, 2), r.int(-3, -1), 2]
    ];
    const [a, b, c] = r.pick(forms)();
    const ans = pySlice(w, a, b, c);
    return { type: 'text', q: `What does this print? Type the characters only, without quotes.\n~~~python\ntext = "${w}"\nprint(text${sliceStr(a, b, c)})\n~~~`, accept: [ans, "'" + ans + "'", '"' + ans + '"'], norm: 'tight', answerText: ans,
      explain: `«text${sliceStr(a, b, c)}» on «"${w}"» (length ${n}) gives «${ans}».`,
      steps: [`Write the indexes: ${w.split('').map((ch, i) => ch + '=' + i).join(' ')}.`, b != null && b < 0 ? `A negative stop ${b} means index ${n} + (${b}) = ${n + b}.` : a != null && a < 0 ? `A negative start ${a} means index ${n} + (${a}) = ${n + a}.` : 'The stop index is never included.', c ? `Step ${c}: take every ${c === -1 ? 'character in reverse' : c + 'nd character'}.` : 'Step 1: take every character from start up to (not including) stop.', `Result: «${ans}».`],
      hints: ['Write each letter with its index under it.', 'Slices stop BEFORE the stop index.'], strategy: 'indextable' };
  } });

  def({ id: 'strIndex', topic: 'p2', concept: 'p2.index', level: 1, mis: ['index-one'], make(r) {
    const w = r.pick(WORDS), n = w.length;
    const k = r.pick([0, 1, 2, 3, -1, -2, -3, n - 1]);
    const ch = w[pyIdx(k, n)];
    const wrong = [{ t: "'" + w[Math.min(n - 1, pyIdx(k, n) + 1)] + "'", why: 'Indexes start at 0, so text[1] is the SECOND character.', mis: 'index-one' }, { t: "'" + w[Math.max(0, pyIdx(k, n) - 1)] + "'", why: 'Count again from 0 (or from -1 at the end).', mis: 'index-one' }, { t: 'IndexError', why: `Valid indexes run from 0 to ${n - 1} and from -${n} to -1.`, mis: 'index-one' }, "'" + w[0] + "'"];
    return { type: 'mcq', q: `What does «print(text[${k}])» show when «text = "${w}"»?`, options: opts(r, "'" + ch + "'", wrong), explain: `Index ${k} ${k < 0 ? `counts from the end: ${n} + (${k}) = ${n + k}` : 'counts from 0'}, which is «${ch}».`, strategy: 'indextable' };
  } });

  // ================= p1 loops and lists =================
  def({ id: 'whileSum', topic: 'p1', concept: 'p1.loops', level: 1, mis: ['loop-off-one'], make(r) {
    const n = r.int(3, 7), step = r.pick([1, 1, 2]);
    let t = 0, x = n; const rows = [];
    while (x > 0) { t += x; rows.push(`n=${x}: total=${t}`); x -= step; }
    return { type: 'num', base: 10, value: t, q: `What is printed by this code?\n~~~python\nn = ${n}\ntotal = 0\nwhile n > 0:\n    total += n\n    n -= ${step}\nprint(total)\n~~~`, explain: `The loop adds ${rows.map((s) => s.split(':')[0].slice(2)).join(' + ')} = ${t}, then n is no longer > 0.`, steps: rows.concat([`n becomes ${x}, the condition n > 0 is false, print ${t}.`]), hints: ['Make a table with columns n and total.', 'Check the condition before each pass.'], strategy: 'tracetable' };
  } });

  def({ id: 'forRange', topic: 'p1', concept: 'p1.loops', level: 2, mis: ['range-stop'], make(r) {
    const a = r.int(0, 3), b = r.int(6, 11), s = r.pick([1, 2, 3]);
    const vals = []; for (let i = a; i < b; i += s) vals.push(i);
    const sum = vals.reduce((x, y) => x + y, 0);
    const incl = []; for (let i = a; i <= b; i += s) incl.push(i);
    return { type: 'mcq', q: `What is printed?\n~~~python\ntotal = 0\nfor i in range(${a}, ${b}${s !== 1 ? ', ' + s : ''}):\n    total += i\nprint(total)\n~~~`, options: opts(r, sum, [{ t: incl.reduce((x, y) => x + y, 0), why: `range stops BEFORE ${b}; ${b} itself is never used.`, mis: 'range-stop' }, { t: sum - a, why: `The first value of i is ${a}; it is included.`, mis: 'range-stop' }, { t: vals.length, why: 'That counts the passes; the loop adds the values of i.' }, sum + s]), explain: `i takes ${vals.join(', ')} (stopping before ${b}). Their sum is ${sum}.`, strategy: 'tracetable' };
  } });

  def({ id: 'listMutate', topic: 'p1', concept: 'p1.lists', level: 2, mis: ['alias-copy'], make(r) {
    const v = [r.int(1, 5), r.int(1, 5), r.int(1, 5)];
    const i = r.int(0, 2), j = (i + r.int(1, 2)) % 3, k = r.int(0, 2), add = r.int(1, 3);
    const out = v.slice(); out[i] = out[j]; out[k] = out[k] + add;
    const wrong1 = v.slice(); wrong1[j] = wrong1[i]; wrong1[k] += add;
    const wrong2 = v.slice(); wrong2[i] = v[j]; wrong2[k] = v[k] + add;
    return { type: 'mcq', q: `What would the following code print?\n~~~python\nvalues = ${pyList(v)}\nvalues[${i}] = values[${j}]\nvalues[${k}] = values[${k}] + ${add}\nprint(values)\n~~~`, options: opts(r, pyList(out), [{ t: pyList(wrong1), why: 'Assignment copies from the RIGHT side into the LEFT side.', mis: 'assign-direction' }, { t: pyList(wrong2), why: 'Each line runs after the one before it: use the list as it is after line 2.', mis: 'alias-copy' }, { t: pyList(v), why: 'Assigning to values[i] changes the list in place.' }, pyList(v.map((x) => x + add))]), explain: `After line 2: ${pyList((() => { const t = v.slice(); t[i] = t[j]; return t; })())}. Line 3 adds ${add} to index ${k}: ${pyList(out)}.`, strategy: 'tracetable' };
  } });

  def({ id: 'boundary', topic: 'p1', concept: 'p1.cond', level: 2, mis: ['boundary-off'], make(r) {
    const lo = r.int(8, 14), mid = lo + r.int(7, 10), hi = mid + r.int(7, 10);
    const names = r.pick([['At Risk', 'Moderate', 'Healthy'], ['Low', 'Medium', 'High'], ['Beginner', 'Intermediate', 'Advanced']]);
    const cat = (x) => x <= lo ? names[0] : x <= mid ? names[1] : names[2];
    const pts = [lo, lo + 1, mid, mid + 1];
    const right = pts.map((x) => x + ' → ' + cat(x)).join(', ');
    const w1 = pts.map((x) => x + ' → ' + (x < lo ? names[0] : x < mid ? names[1] : names[2])).join(', ');
    const w2 = pts.map((x) => x + ' → ' + (x <= lo + 1 ? names[0] : x <= mid + 1 ? names[1] : names[2])).join(', ');
    const w3 = pts.map((x) => x + ' → ' + (x < lo ? names[0] : x <= mid ? names[1] : names[2])).join(', ');
    return { type: 'mcq', q: `A scoring system uses these categories:\n- 0–${lo}: ${names[0]}\n- ${lo + 1}–${mid}: ${names[1]}\n- ${mid + 1}–${hi}: ${names[2]}\n\nWhich set of boundary classifications is correct?`, options: opts(r, right, [{ t: w1, why: `${lo} is the LAST value of "${names[0]}" (0–${lo} includes ${lo}).`, mis: 'boundary-off' }, { t: w2, why: 'Each range ends exactly at its printed upper value.', mis: 'boundary-off' }, { t: w3, why: `${lo} belongs to 0–${lo}.`, mis: 'boundary-off' }]), explain: `Ranges include both ends: ${lo} is ${names[0]}, ${lo + 1} starts ${names[1]}, ${mid} is still ${names[1]}, ${mid + 1} is ${names[2]}. In code: «if score <= ${lo}» then «elif score <= ${mid}» then «else».`, strategy: 'boundary' };
  } });

  // ================= p3 dictionaries and functions =================
  def({ id: 'letterCount', topic: 'p3', concept: 'p3.dict', level: 2, mis: ['dict-get-default'], make(r) {
    const w = r.pick(['brontosaurus', 'mississippi', 'bookkeeper', 'committee', 'balloon', 'tennessee', 'hokiehokie', 'programming', 'assessment']);
    const letters = [...new Set(w.split(''))];
    const useMissing = r.chance(0.25);
    const L = useMissing ? r.pick(['z', 'q', 'x']) : r.pick(letters.filter((c) => w.split(c).length - 1 >= 2).concat(letters).slice(0, 4));
    const k = r.int(1, 5);
    const cnt = w.split(L).length - 1;
    return { type: 'num', base: 10, value: cnt + k, q: `What value is printed when this code runs?\n~~~python\nword = '${w}'\ndiction = {}\nfor letter in word:\n    if letter not in diction.keys():\n        diction[letter] = 0\n    diction[letter] += 1\nprint(diction.get('${L}', 0) + ${k})\n~~~`, explain: `«diction» counts each letter. '${L}' appears ${cnt} time${cnt === 1 ? '' : 's'} in '${w}'${cnt === 0 ? ', so get returns the default 0' : ''}. ${cnt} + ${k} = ${cnt + k}.`, hints: ['The loop builds a letter → count table.', '.get(key, 0) gives 0 if the key is missing.'], strategy: 'tracetable' };
  } });

  def({ id: 'mostCommon', topic: 'p3', concept: 'p3.dict', level: 2, mis: ['max-key'], make(r) {
    const pool = ['red', 'blue', 'green', 'gold'];
    const items = []; const n = r.int(5, 8);
    for (let i = 0; i < n; i++) items.push(r.pick(pool));
    const c = {}; items.forEach((x) => { c[x] = (c[x] || 0) + 1; });
    const best = Math.max(...Object.values(c));
    // ensure a unique winner
    const winners = Object.keys(c).filter((k) => c[k] === best);
    if (winners.length > 1) { items.push(winners[0]); c[winners[0]]++; }
    const win = Object.keys(c).sort((a, b) => c[b] - c[a])[0];
    const keysAlpha = Object.keys(c).sort();
    return { type: 'mcq', q: `What does this print?\n~~~python\ndef most_common(items):\n    counts = {}\n    for item in items:\n        counts[item] = counts.get(item, 0) + 1\n    return max(counts, key=counts.get)\n\nprint(most_common(${pyList(items)}))\n~~~`, options: opts(r, win, [{ t: c[win], why: 'max(counts, key=counts.get) returns the KEY with the largest count, not the count.', mis: 'max-key' }, { t: keysAlpha[keysAlpha.length - 1], why: 'Without key=, max compares the strings alphabetically. With key=counts.get it compares counts.', mis: 'max-key' }, { t: items[0], why: 'Being first does not matter; the count does.' }, 'None']), explain: `Counts: ${Object.keys(c).map((k) => k + '=' + c[k]).join(', ')}. The key with the largest count is '${win}'.`, strategy: 'tracetable' };
  } });

  def({ id: 'composeFn', topic: 'p3', concept: 'p3.func', level: 1, mis: ['return-early'], make(r) {
    const a = r.pick([4, 6, 8, 10, 12]), b = r.pick([3, 5, 7, 9, 11]);
    const f = r.pick([['square', 'n * n', (n) => n * n], ['double', 'n * 2', (n) => n * 2], ['cube', 'n * n * n', (n) => n * n * n]]);
    return { type: 'mcq', q: `Consider the following functions:\n~~~python\ndef ${f[0]}(n):\n    return ${f[1]}\n\ndef is_even(n):\n    return n % 2 == 0\n\ndef ${f[0]}_if_even(n):\n    if is_even(n):\n        return ${f[0]}(n)\n    return n\n~~~\nWhat are the results of «${f[0]}_if_even(${a})» and «${f[0]}_if_even(${b})»?`, options: opts(r, `${f[2](a)} and ${b}`, [{ t: `${f[2](a)} and ${f[2](b)}`, why: `${b} is odd, so is_even is False and the function returns n unchanged.`, mis: 'cond-skip' }, { t: `${a} and ${b}`, why: `${a} is even, so the function returns ${f[0]}(${a}).` }, { t: `${f[2](a)}`, why: 'Each call returns its own value; there are two answers.' }, `True and False`]), explain: `${a} % 2 == 0 is True → ${f[0]}(${a}) = ${f[2](a)}. ${b} % 2 == 0 is False → return ${b}.`, strategy: 'tracetable' };
  } });

  def({ id: 'earlyReturn', topic: 'p3', concept: 'p3.func', level: 2, mis: ['return-early'], make(r) {
    const names = r.shuffle(['Aria', 'Bo', 'Cal', 'Dee', 'Eli', 'Fay']).slice(0, r.int(2, 4));
    const pos = r.int(0, names.length - 1);
    const target = r.chance(0.2) ? 'Zed' : names[pos];
    const result = names[0] === target ? 'True' : 'False';
    return { type: 'mcq', q: `The following function is intended to search the entire list:\n~~~python\ndef check_name(votes, candidate):\n    for vote in votes:\n        if vote == candidate:\n            return True\n        return False\n~~~\nWhat does «check_name(${pyList(names)}, "${target}")» return?`, options: opts(r, result, [{ t: result === 'True' ? 'False' : 'True', why: result === 'True' ? 'The first name matches, so it returns True right away.' : '«return False» is INSIDE the loop: the function stops after the first non-matching name.', mis: 'return-early' }, { t: 'None', why: 'Every path through the first pass hits a return.' }, { t: 'An IndexError', why: 'A for loop over a list never goes out of range.' }]), explain: `The «return False» is indented inside the loop, so only the FIRST name ('${names[0]}') is ever checked. ${names[0] === target ? 'It matches: True.' : 'It does not match, so the function returns False immediately' + (names.includes(target) ? `, even though '${target}' is in the list.` : '.')} Fix: move «return False» after the loop.`, strategy: 'tracetable' };
  } });

  // ================= p5 algorithms =================
  def({ id: 'movingAvg', topic: 'p5', concept: 'p5.freq', level: 1, mis: ['window-count'], make(r) {
    const start = r.int(2, 20), d = r.pick([2, 3, 4, 5]), n = r.int(5, 6), k = r.pick([2, 3]);
    const data = Array.from({ length: n }, (_, i) => start + d * i);
    const avg = []; for (let i = 0; i + k <= n; i++) avg.push(data.slice(i, i + k).reduce((a, b) => a + b, 0) / k);
    const f = (a) => a.map((x) => fmt(x, 2)).join(', ');
    const overl = []; for (let i = 0; i + k <= n; i += k) overl.push(data.slice(i, i + k).reduce((a, b) => a + b, 0) / k);
    return { type: 'mcq', q: `A ${k === 3 ? 'three' : 'two'}-value moving average is calculated for every consecutive group of ${k} values in this dataset:\n\n«${data.join(', ')}»\n\nWhat sequence of moving averages is produced?`, options: opts(r, f(avg), [{ t: f(overl), why: 'The windows overlap: they slide by ONE value each time.', mis: 'window-count' }, { t: fmt(data.reduce((a, b) => a + b, 0) / n, 2), why: 'That is the average of everything, not a moving average.' }, { t: f(data.slice(0, avg.length)), why: 'Those are the original values, not averages.' }, f(avg.map((x) => x + d))]), explain: `There are ${n} − ${k} + 1 = ${avg.length} windows: ${avg.map((x, i) => '(' + data.slice(i, i + k).join(' + ') + ') / ' + k + ' = ' + fmt(x, 2)).join('; ')}.`, strategy: 'window' };
  } });

  def({ id: 'stairs', topic: 'p5', concept: 'p5.dp', level: 2, mis: ['dp-base'], make(r) {
    const n = r.int(4, 9);
    const dp = [1, 1]; for (let i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
    return { type: 'num', base: 10, value: dp[n], q: `Consider this bottom-up implementation:\n~~~python\ndef climb_stairs(n):\n    if n <= 1:\n        return 1\n    dp = [0] * (n + 1)\n    dp[0], dp[1] = 1, 1\n    for i in range(2, n + 1):\n        dp[i] = dp[i - 1] + dp[i - 2]\n    return dp[n]\n~~~\nWhat does «climb_stairs(${n})» return?`, explain: `Fill the table: ${dp.map((v, i) => 'dp[' + i + ']=' + v).join(', ')}. The answer is dp[${n}] = ${dp[n]}.`, steps: dp.slice(2).map((v, i) => `dp[${i + 2}] = dp[${i + 1}] + dp[${i}] = ${dp[i + 1]} + ${dp[i]} = ${v}`), hints: ['Start from dp[0] = 1 and dp[1] = 1.', 'Each new entry is the sum of the two before it.'], strategy: 'dptable' };
  } });

  def({ id: 'stairs3', topic: 'p5', concept: 'p5.dp', level: 3, mis: ['dp-base'], make(r) {
    const N = r.int(6, 8), stop = r.int(4, N - 1);
    const full = [1, 1, 2]; for (let i = 3; i < N; i++) full[i] = full[i - 1] + full[i - 2] + full[i - 3];
    const snap = (k) => full.map((v, i) => (i <= k ? v : 0));
    const fib = [1, 1, 2]; for (let i = 3; i < N; i++) fib[i] = fib[i - 1] + fib[i - 2];
    return { type: 'mcq', q: `A person may climb a staircase by taking 1, 2, or 3 steps at a time. Consider this bottom-up implementation:\n~~~python\ndp = [0] * ${N}\ndp[0], dp[1], dp[2] = 1, 1, 2\nfor i in range(3, ${N}):\n    dp[i] = dp[i - 1] + dp[i - 2] + dp[i - 3]\n~~~\nWhat is the complete value of «dp» immediately after the iteration where «i == ${stop}»?`, options: opts(r, pyList(snap(stop)), [{ t: pyList(snap(stop - 1)), why: `The iteration where i == ${stop} has already FILLED dp[${stop}].`, mis: 'dp-base' }, { t: pyList(fib.map((v, i) => (i <= stop ? v : 0))), why: 'That adds only two previous entries (1 or 2 steps). Here you can also take 3 steps.', mis: 'dp-recurrence' }, { t: pyList(full), why: `The loop has not reached the later indexes yet; they are still 0.` }]), explain: `dp[3] = 2+1+1 = 4, then each entry adds the three before it: ${full.slice(3, stop + 1).join(', ')}. Entries after index ${stop} are still 0.`, strategy: 'dptable' };
  } });

  def({ id: 'recCalls', topic: 'p5', concept: 'p5.rec', level: 2, mis: ['rec-base'], make(r) {
    const n = r.int(3, 7);
    const f = [1, 1]; for (let i = 2; i <= n + 1; i++) f[i] = f[i - 1] + f[i - 2];
    const g = [0, 1]; for (let i = 2; i <= n; i++) g[i] = g[i - 1] + g[i - 2];
    return { type: 'mcq', q: `What does the following code print?\n~~~python\ndef count_paths(n):\n    if n <= 1:\n        return 1\n    return count_paths(n - 1) + count_paths(n - 2)\n\nprint(count_paths(${n}))\n~~~`, options: opts(r, f[n], [{ t: g[n], why: 'The base case returns 1 for BOTH n = 0 and n = 1.', mis: 'rec-base' }, { t: n, why: 'Each call makes two more calls; the values add like Fibonacci numbers.' }, { t: f[n + 1], why: `That is count_paths(${n + 1}).` }, 1]), explain: `count_paths(0) = count_paths(1) = 1, then each value is the sum of the two before: ${f.slice(0, n + 1).join(', ')}. So count_paths(${n}) = ${f[n]}.`, strategy: 'dptable' };
  } });

  // BPE: count pairs over a small corpus with frequencies.
  function bpePairs(corpus) {
    const c = {};
    corpus.forEach(([syms, f]) => { for (let i = 0; i + 1 < syms.length; i++) { const k = syms[i] + ' ' + syms[i + 1]; c[k] = (c[k] || 0) + f; } });
    return c;
  }
  def({ id: 'bpeWinner', topic: 'p5', concept: 'p5.bpe', level: 2, mis: ['bpe-freq'], make(r) {
    const sets = [
      [['low', 5], ['lower', 2], ['lowest', 2], ['newer', 6], ['newest', 3]],
      [['hug', 10], ['pug', 5], ['pun', 12], ['bun', 4], ['hugs', 5]],
      [['cat', 4], ['cats', 3], ['hat', 6], ['that', 2], ['chat', 3]],
      [['play', 3], ['plays', 2], ['day', 5], ['days', 4], ['say', 2]],
      [['tree', 3], ['free', 5], ['freer', 2], ['tree', 0], ['three', 4]]
    ];
    let corpus, counts, best, tie;
    for (let tries = 0; tries < 10; tries++) {
      const s = r.pick(sets).filter((x) => x[1] > 0).map(([w, f]) => [w, Math.max(1, f + r.int(-1, 2))]);
      corpus = s.map(([w, f]) => [w.split('').concat('*'), f]);
      counts = bpePairs(corpus);
      const vals = Object.values(counts); best = Math.max(...vals);
      tie = vals.filter((v) => v === best).length > 1;
      if (!tie) break;
    }
    const sorted = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    const win = sorted[0];
    const unweighted = {}; corpus.forEach(([syms]) => { for (let i = 0; i + 1 < syms.length; i++) { const k = syms[i] + ' ' + syms[i + 1]; unweighted[k] = (unweighted[k] || 0) + 1; } });
    const uw = Object.keys(unweighted).sort((a, b) => unweighted[b] - unweighted[a]).find((k) => k !== win);
    const fmtP = (k) => '(' + k.split(' ').join(', ') + ')';
    return { type: 'mcq', q: `Round 1 of byte-pair encoding on this corpus. Each word starts as single characters and «*» marks the end of the word.\n~~~text\n${corpus.map(([s, f]) => (s.join('').replace('*', '').padEnd(8) + ' x' + f + '   ' + s.join(' · '))).join('\n')}\n~~~\nWhich pair wins round 1${tie ? ' (if there is a tie, any tied pair is a correct choice; this option list contains just one of them)' : ''}?`, options: opts(r, fmtP(win) + ' with ' + counts[win], [{ t: fmtP(uw) + ' with ' + counts[uw], why: 'Multiply each pair by the WORD FREQUENCY before adding.', mis: 'bpe-freq' }, { t: fmtP(sorted[1]) + ' with ' + counts[win], why: `Recount ${fmtP(sorted[1])}: it appears ${counts[sorted[1]]} times.` }, { t: fmtP(sorted[2] || sorted[1]) + ' with ' + (counts[sorted[2] || sorted[1]] + 1), why: 'Count every word that contains the pair, times its frequency.' }]), explain: `Top counts: ${sorted.slice(0, 4).map((k) => fmtP(k) + ' = ' + counts[k]).join(', ')}. The winner is ${fmtP(win)} with ${counts[win]}.`, steps: ['For each word, list its adjacent pairs.', 'Add the word frequency to each pair it contains.', `Highest total: ${fmtP(win)} = ${counts[win]}.`], strategy: 'bpe' };
  } });

  def({ id: 'bpeMerge', topic: 'p5', concept: 'p5.bpe', level: 1, mis: ['bpe-merge'], make(r) {
    const w = r.pick(['low', 'lower', 'newest', 'lowest', 'newer', 'hugs', 'there']);
    const syms = w.split('').concat('*');
    const i = r.int(0, syms.length - 3);
    const a = syms[i], b = syms[i + 1];
    const merged = []; for (let k = 0; k < syms.length; k++) { if (k + 1 < syms.length && syms[k] === a && syms[k + 1] === b) { merged.push(a + b); k++; } else merged.push(syms[k]); }
    const keep = syms.slice(); keep.splice(i + 1, 0, a + b);
    const keepB = syms.slice(0, i).concat([a + b]).concat(syms.slice(i + 1));
    const dot = (x) => x.join(' · ');
    return { type: 'mcq', q: `A tokenizer begins with this symbol sequence:\n«${dot(syms)}»\nThe pair («${a}», «${b}») is merged into the new symbol «${a + b}». Which sequence correctly represents the word after the merge?`, options: opts(r, dot(merged), [{ t: dot(keep), why: `Once merged, «${a}» and «${b}» no longer exist separately here.`, mis: 'bpe-merge' }, { t: dot(keepB), why: `The «${b}» is part of «${a + b}» now; it does not stay as its own symbol.`, mis: 'bpe-merge' }, { t: dot(syms.filter((x, k) => k !== i)), why: 'Merging joins two symbols; it does not delete one.' }]), explain: `Merging fuses every adjacent («${a}», «${b}») into ONE symbol «${a + b}»: ${dot(merged)}.`, strategy: 'bpe' };
  } });

  // ================= s3 / s4 =================
  def({ id: 'portCalc', topic: 's3', concept: 's3.ports', level: 1, mis: ['port-formula'], make(r) {
    const d = r.int(1000, 9999);
    const p = 6 * d + 1024;
    return { type: 'num', base: 10, value: p, q: `Your student ID ends in «${d}». Using the course formula for your personal rlogin port, (6 × last 4 digits of your student ID) + 1024, which port do you use in «docker run -p <YOUR_PORT>:80»?`, explain: `6 × ${d} = ${6 * d}; + 1024 = ${p}.`, hints: ['Multiply first, then add 1024.'], strategy: 'portmap' };
  } });

  const STUDENTS = [['Ava', 'Lee', 2], ['Ben', 'Ortiz', 3], ['Chloe', 'Kim', 1], ['Dev', 'Patel', 4], ['Eli', 'Ng', 2], ['Fay', 'Diaz', 3]];
  def({ id: 'sqlWhere', topic: 's4', concept: 's4.sql', level: 2, mis: ['sql-order'], make(r) {
    const rows = r.sample(STUDENTS, 5).map(([f, l, y]) => [f, l, y]);
    const op = r.pick(['>=', '>', '=', '<=']), y = r.int(2, 3);
    const test = { '>=': (a) => a >= y, '>': (a) => a > y, '=': (a) => a === y, '<=': (a) => a <= y }[op];
    let sel = rows.filter((x) => test(x[2]));
    if (!sel.length) sel = [rows[0]];
    const desc = r.chance(0.5);
    const ordered = sel.slice().sort((a, b) => a[0] < b[0] ? (desc ? 1 : -1) : (desc ? -1 : 1));
    const q = `SELECT first_name FROM students WHERE academic_year ${op} ${y} ORDER BY first_name${desc ? ' DESC' : ''};`;
    const right = ordered.map((x) => x[0]).join(', ');
    const wrongOrder = ordered.slice().reverse().map((x) => x[0]).join(', ');
    const allRows = rows.map((x) => x[0]).join(', ');
    const offOp = rows.filter((x) => (op.includes('>') ? x[2] > y + (op === '>' ? 0 : -1) + (op === '>=' ? 1 : 0) : x[2] < y)).map((x) => x[0]).sort().join(', ');
    return { type: 'mcq', q: `The «students» table:\n~~~text\nfirst_name  last_name  academic_year\n${rows.map((x) => x[0].padEnd(12) + x[1].padEnd(11) + x[2]).join('\n')}\n~~~\nWhat does this query return?\n~~~sql\n${q}\n~~~`, options: opts(r, right, [{ t: wrongOrder === right ? allRows : wrongOrder, why: desc ? 'DESC sorts Z to A.' : 'ORDER BY without DESC sorts A to Z (ascending).', mis: 'sql-order' }, { t: allRows, why: 'WHERE keeps only the rows that match the condition.' }, { t: offOp || 'No rows', why: `Check the operator ${op} at the boundary value ${y}.`, mis: 'boundary-off' }, 'No rows']), explain: `WHERE academic_year ${op} ${y} keeps ${sel.map((x) => x[0] + ' (' + x[2] + ')').join(', ')}. ORDER BY first_name${desc ? ' DESC' : ''} gives ${right}.`, strategy: 'sqlclauses' };
  } });

  def({ id: 'gitCommitA', topic: 's2', concept: 's2.track', level: 2, mis: ['commit-a-new'], make(r) {
    const tracked = r.sample(['index.html', 'style.css', 'app.py', 'README.md'], 2);
    const newF = r.pick(['about.html', 'notes.txt', 'setup_db.py', 'contact.html']);
    const mode = r.pick(['a', 'add']);
    const cmds = mode === 'a' ? `git commit -a -m "Update site"` : `git add ${tracked[0]}\ngit commit -m "Update site"`;
    const committed = mode === 'a' ? tracked : [tracked[0]];
    const options = [tracked[0], tracked[1], newF].map((f) => ({ t: '«' + f + '»', ok: committed.includes(f) }));
    options.forEach((o) => { if (!o.ok) { o.why = o.t.includes(newF) ? 'A brand-new file is untracked. Only «git add» stages it; «-a» never does.' : 'Only files you staged with git add go into this commit.'; o.mis = o.t.includes(newF) ? 'commit-a-new' : 'stage-commit'; } });
    return { type: 'multi', q: `«${tracked.join('» and «')}» are already tracked by Git. You edit both, and you also create a new file «${newF}». Then you run:\n~~~bash\n${cmds}\n~~~\nWhich files are included in the new commit? Choose all that apply.`, options: r.shuffle(options), explain: mode === 'a' ? `«-a» stages every TRACKED file that was modified (${tracked.join(', ')}), but not the new untracked «${newF}».` : `Only «${tracked[0]}» was staged with git add. «${tracked[1]}» stays modified and «${newF}» stays untracked.`, strategy: 'gitareas' };
  } });

  // ================= d1 statistics =================
  def({ id: 'meanMedian', topic: 'd1', concept: 'd1.stats', level: 2, mis: ['mean-median'], make(r) {
    const base = r.int(200, 400), n = r.pick([5, 7]);
    const vals = Array.from({ length: n - 1 }, () => base + r.int(-30, 30) * 1);
    const out = base * r.int(8, 15);
    vals.push(out);
    const s = vals.slice().sort((a, b) => a - b);
    const mean = vals.reduce((a, b) => a + b, 0) / n, med = s[(n - 1) / 2];
    const ask = r.pick(['median', 'typical']);
    const q = ask === 'median'
      ? `Monthly costs (in dollars): «${vals.join(', ')}». What is the median?`
      : `Monthly costs (in dollars): «${vals.join(', ')}». The mean is ${fmt(mean, 1)}. Which number better describes a TYPICAL month, and why?`;
    if (ask === 'median') return { type: 'num', base: 10, value: med, q, explain: `Sorted: ${s.join(', ')}. The middle (${(n + 1) / 2}th) value is ${med}. The mean (${fmt(mean, 1)}) is pulled up by the outlier ${out}.`, strategy: 'stats' };
    return { type: 'mcq', q, options: opts(r, `The median, ${med}: the one huge value (${out}) pulls the mean up`, [{ t: `The mean, ${fmt(mean, 1)}: it uses every value`, why: 'Using every value is exactly why one outlier drags the mean away from typical.', mis: 'mean-median' }, { t: `The maximum, ${out}`, why: 'The maximum is the outlier itself.' }, { t: `The standard deviation`, why: 'Standard deviation measures spread, not a typical value.', mis: 'std-meaning' }]), explain: `Sorted: ${s.join(', ')}. Median ${med}; mean ${fmt(mean, 1)}. Like the street with one mansion in the slides, the median describes the typical value.`, strategy: 'stats' };
  } });

  // ================= d3 models =================
  def({ id: 'gini', topic: 'd3', concept: 'd3.tree', level: 2, mis: ['gini-pure'], make(r) {
    const a = r.int(0, 40), b = r.int(0, 40), c = r.pick([0, 0, r.int(1, 10)]);
    const n = a + b + c || 1;
    const g = 1 - (a / n) ** 2 - (b / n) ** 2 - (c / n) ** 2;
    const wrongSq = 1 - (a / n) - (b / n) - (c / n) + 0.25;
    return { type: 'mcq', q: `A decision-tree node holds ${a} setosa, ${b} versicolor and ${c} virginica samples. Using\n«Gini = 1 − Σ pᵢ²» (pᵢ = fraction of the node's samples in class i),\nwhat is the node's Gini impurity (rounded to 3 places)?`, options: opts(r, fmt(g, 3), [{ t: fmt(Math.max(0, 1 - g), 3), why: 'Gini is ONE MINUS the sum of squares.', mis: 'gini-pure' }, { t: fmt(Math.abs(wrongSq), 3), why: 'Square each fraction before adding.' }, { t: g < 0.001 ? '1' : '0', why: g < 0.001 ? 'A pure node (one class) has Gini 0, not 1.' : 'Gini is 0 only when every sample is the same class.', mis: 'gini-pure' }, fmt(g / 2, 3)]), explain: `n = ${n}. 1 − (${a}/${n})² − (${b}/${n})² − (${c}/${n})² = ${fmt(g, 3)}.${g < 0.001 ? ' 0 means the node is pure.' : ''}`, steps: [`Fractions: ${fmt(a / n, 3)}, ${fmt(b / n, 3)}, ${fmt(c / n, 3)}.`, `Squares: ${fmt((a / n) ** 2, 3)}, ${fmt((b / n) ** 2, 3)}, ${fmt((c / n) ** 2, 3)}.`, `1 − sum = ${fmt(g, 3)}.`], strategy: 'gini' };
  } });

  def({ id: 'knnVote', topic: 'd3', concept: 'd3.models', level: 2, mis: ['knn-k'], make(r) {
    const k = r.pick([3, 5]);
    const labels = ['Adelie', 'Gentoo', 'Chinstrap'];
    const pts = []; for (let i = 0; i < 7; i++) pts.push({ d: r.int(1, 30) + i * 0.1, lab: r.pick(labels) });
    pts.sort((a, b) => a.d - b.d);
    const top = pts.slice(0, k); const vote = {}; top.forEach((p) => { vote[p.lab] = (vote[p.lab] || 0) + 1; });
    const best = Math.max(...Object.values(vote));
    if (Object.values(vote).filter((v) => v === best).length > 1) { top[0].lab = top[1].lab; }
    const v2 = {}; top.forEach((p) => { v2[p.lab] = (v2[p.lab] || 0) + 1; });
    const win = Object.keys(v2).sort((a, b) => v2[b] - v2[a])[0];
    const all = {}; pts.forEach((p) => { all[p.lab] = (all[p.lab] || 0) + 1; });
    const allWin = Object.keys(all).sort((a, b) => all[b] - all[a])[0];
    const shuffled = r.shuffle(pts);
    return { type: 'mcq', q: `You use k-nearest neighbors with k = ${k} to classify a new penguin. Here are the training penguins with their distance from the new one:\n~~~text\n${shuffled.map((p) => ('distance ' + fmt(p.d, 1)).padEnd(16) + p.lab).join('\n')}\n~~~\nWhat does k-NN predict?`, options: opts(r, win, [{ t: pts[0].lab === win ? (allWin === win ? labels.find((x) => x !== win) : allWin) : pts[0].lab, why: `k-NN takes a vote of the ${k} closest, not just the single closest, and not the whole data set.`, mis: 'knn-k' }, { t: allWin === win ? labels.find((x) => x !== win && x !== pts[0].lab) || labels[2] : allWin, why: 'Only the k nearest penguins vote.', mis: 'knn-k' }, 'It cannot decide without labels']), explain: `The ${k} closest are ${top.map((p) => p.lab + ' (' + fmt(p.d, 1) + ')').join(', ')}. Majority: ${win}.`, strategy: 'knn' };
  } });

  def({ id: 'kmeansStep', topic: 'd3', concept: 'd3.models', level: 3, mis: ['kmeans-labels'], make(r) {
    const c1 = r.int(1, 5), c2 = r.int(12, 18);
    const pts = []; for (let i = 0; i < 6; i++) pts.push(r.int(0, 20));
    const g1 = pts.filter((p) => Math.abs(p - c1) <= Math.abs(p - c2)), g2 = pts.filter((p) => Math.abs(p - c1) > Math.abs(p - c2));
    if (!g1.length) g1.push(c1); if (!g2.length) g2.push(c2);
    const m1 = g1.reduce((a, b) => a + b, 0) / g1.length, m2 = g2.reduce((a, b) => a + b, 0) / g2.length;
    return { type: 'mcq', q: `k-means with k = 2 on one feature. Points: «${pts.join(', ')}». The current centers are «${c1}» and «${c2}». After ONE round (assign each point to the nearest center, then move each center to the average of its points), where are the centers?`, options: opts(r, `${fmt(m1, 2)} and ${fmt(m2, 2)}`, [{ t: `${c1} and ${c2}`, why: 'Step 2 moves every center to the mean of its assigned points.', mis: 'kmeans-step' }, { t: `${fmt((Math.min(...pts) + c1) / 2, 2)} and ${fmt((Math.max(...pts) + c2) / 2, 2)}`, why: 'Average ALL points assigned to the center.' }, { t: `${fmt(pts.reduce((a, b) => a + b, 0) / pts.length, 2)} for both`, why: 'Each center averages only its own cluster.' }]), explain: `Nearest to ${c1}: ${g1.join(', ')} → mean ${fmt(m1, 2)}. Nearest to ${c2}: ${g2.join(', ')} → mean ${fmt(m2, 2)}.`, strategy: 'kmeans' };
  } });

  def({ id: 'bayes', topic: 'd3', concept: 'd3.bayes', level: 2, mis: ['bayes-flip'], make(r) {
    const spam = r.int(3, 6), ham = r.int(2, 6);
    const ws = r.int(0, spam), wh = r.int(0, ham);
    const word = r.pick(['free', 'iPhone', 'your', 'review', 'prize', 'password']);
    const ask = r.pick(['given', 'prior']);
    if (ask === 'prior') return { type: 'mcq', q: `A training set has ${spam} spam and ${ham} ham messages. What is the prior P(spam)?`, options: opts(r, `${spam}/${spam + ham}`, [{ t: `${spam}/${ham}`, why: 'The prior divides by ALL messages, not by the other class.', mis: 'bayes-prior' }, { t: `${ham}/${spam + ham}`, why: 'That is P(ham).' }, '1/2', { t: `${spam + ham}/${spam}`, why: 'Upside down: a probability is at most 1.', mis: 'bayes-prior' }, { t: `1/${spam + ham}`, why: 'That is the share of ONE message.', mis: 'bayes-prior' }]), explain: `P(spam) = spam messages / all messages = ${spam}/${spam + ham}. Priors describe how common each class is before looking at any words.`, strategy: 'bayes' };
    return { type: 'mcq', q: `In a tiny training set, ${ws} of the ${spam} spam messages and ${wh} of the ${ham} ham messages contain the word "${word}". What is P("${word}" | spam)?`, options: opts(r, `${ws}/${spam}`, [{ t: `${ws}/${ws + wh || 1}`, why: 'That is P(spam | word): the bar flips which group you divide by.', mis: 'bayes-flip' }, { t: `${wh}/${ham}`, why: 'That is P(word | ham).' }, { t: `${ws}/${spam + ham}`, why: 'Given spam means: divide by the number of SPAM messages only.', mis: 'bayes-flip' }, { t: `${spam - ws}/${spam}`, why: 'That counts spam messages WITHOUT the word.' }, { t: `${ws + wh}/${spam + ham}`, why: 'That is P(word) over all messages.', mis: 'bayes-flip' }, { t: `${spam}/${ws + 1}`, why: 'Upside down.', mis: 'bayes-flip' }]), explain: `P(word | spam) = (spam messages with the word) / (spam messages) = ${ws}/${spam}. Read the bar as "given": we only look inside the spam group.`, strategy: 'bayes' };
  } });

  // ================= d4 evaluation =================
  def({ id: 'confusion', topic: 'd4', concept: 'd4.metrics', level: 2, mis: ['prec-recall'], make(r) {
    const TP = r.int(20, 60), FN = r.int(2, 20), FP = r.int(2, 20), TN = r.int(40, 120);
    const ask = r.pick(['precision', 'recall', 'accuracy', 'fp']);
    const tot = TP + FN + FP + TN;
    const P = TP / (TP + FP), R = TP / (TP + FN), A = (TP + TN) / tot;
    const table = `~~~text\n                 predicted spam   predicted ham\nactual spam          ${String(TP).padEnd(16)} ${FN}\nactual ham           ${String(FP).padEnd(16)} ${TN}\n~~~`;
    if (ask === 'fp') return { type: 'mcq', q: `Your spam filter treats spam as the positive class. Its confusion matrix on the test set:\n${table}\nWhat are the ${FP} emails in the "actual ham, predicted spam" cell?`, options: opts(r, 'False positives: real emails sent to the spam folder', [{ t: 'False negatives: spam left in the inbox', why: 'A false negative is a real positive (spam) the model missed.', mis: 'fp-fn' }, { t: 'True positives: spam caught correctly', why: 'These emails are actually ham.' }, { t: 'True negatives: real emails kept correctly', why: 'They were predicted spam, so the prediction was wrong.' }]), explain: 'Predicted positive (spam) but actually negative (ham): a false positive.', strategy: 'confusion' };
    const val = { precision: P, recall: R, accuracy: A }[ask];
    const formula = { precision: `TP / (TP + FP) = ${TP} / ${TP + FP}`, recall: `TP / (TP + FN) = ${TP} / ${TP + FN}`, accuracy: `(TP + TN) / total = ${TP + TN} / ${tot}` }[ask];
    return { type: 'mcq', q: `Spam is the positive class. Confusion matrix on the test set:\n${table}\nWhat is the ${ask}?`, options: opts(r, fmt(val, 2), [{ t: fmt(ask === 'precision' ? R : P, 2), why: ask === 'precision' ? 'That is recall. Precision: when it SAYS spam, how often is it right?' : 'That is precision. Recall: of all REAL spam, how much was found?', mis: 'prec-recall' }, { t: fmt(ask === 'accuracy' ? TP / tot : A, 2), why: ask === 'accuracy' ? 'Accuracy counts BOTH kinds of correct predictions (TP and TN).' : 'That is accuracy, the share of all predictions that are right.' }, { t: fmt(TN / (TN + FP), 2), why: 'That measures the ham class, not spam.' }, { t: fmt(1 - val, 2), why: 'That is the complement (the error share), not the metric.' }, { t: fmt(TP / (TP + FN + FP), 2), why: 'Divide by the right total for this metric.' }, { t: fmt(TN / (TN + FN), 2), why: 'That measures ham predictions.' }]), explain: `${ask[0].toUpperCase() + ask.slice(1)} = ${formula} = ${fmt(val, 2)}.`, strategy: 'confusion' };
  } });

  def({ id: 'proba', topic: 'd4', concept: 'd4.fit', level: 2, mis: ['proba-cols'], make(r) {
    const p = r.int(51, 97) / 100;
    const hamFirst = r.pick([p, 1 - p]);
    const msg = r.pick(['Send us your password', 'Review password', 'Free pizza in the CS lounge', 'Claim your prize now', 'Meeting moved to 3pm']);
    const pred = hamFirst > 0.5 ? 'ham' : 'spam';
    const conf = Math.max(hamFirst, 1 - hamFirst) >= 0.85 ? 'confident' : 'unsure';
    return { type: 'mcq', q: `«classifier.classes_» is «['ham' 'spam']». For the message "${msg}", «predict_proba» returns «[[${fmt(hamFirst, 2)} ${fmt(1 - hamFirst, 2)}]]». What does the model predict, and how sure is it?`, options: opts(r, `${pred}, ${conf === 'confident' ? 'fairly confident' : 'but it is unsure (close to 50/50)'}`, [{ t: `${pred === 'ham' ? 'spam' : 'ham'}, ${conf === 'confident' ? 'fairly confident' : 'but it is unsure (close to 50/50)'}`, why: 'Columns follow classifier.classes_: the first number is P(ham).', mis: 'proba-cols' }, { t: `${pred}, and it is 100% certain`, why: 'The probabilities are not 1 and 0.' }, { t: 'It cannot predict until the rows add up to 2', why: 'Each row already adds up to 1.' }]), explain: `The columns are ham, spam. P(ham) = ${fmt(hamFirst, 2)}, P(spam) = ${fmt(1 - hamFirst, 2)}. The bigger one wins: ${pred}. ${conf === 'unsure' ? 'A split near 50/50 means the model picks one class but is unsure.' : ''}`, strategy: 'confusion' };
  } });

  // ================= d5 embeddings =================
  def({ id: 'cosine', topic: 'd5', concept: 'd5.embed', level: 3, mis: ['cosine-length'], make(r) {
    const q = [r.int(1, 4), r.int(1, 4)];
    const k = r.int(2, 3);
    const same = [q[0] * k, q[1] * k];
    const near = [q[0] + 1, q[1]];
    const far = [q[1], -q[0]];
    const cos = (a, b) => (a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b));
    return { type: 'mcq', q: `Cosine similarity compares the DIRECTION of two vectors (1 = same direction, 0 = unrelated). A query embeds to «[${q}]». Which stored vector has the highest cosine similarity with it?`, options: opts(r, `[${same}]`, [{ t: `[${near}]`, why: `Close in position, but [${same}] points in exactly the same direction (cosine ${fmt(cos(q, same), 2)} vs ${fmt(cos(q, near), 2)}).`, mis: 'cosine-length' }, { t: `[${far}]`, why: 'This one is at a right angle: cosine 0.' }, { t: 'They all score the same', why: 'Different directions give different cosines.' }]), explain: `[${same}] is [${q}] times ${k}: same direction, cosine 1. Cosine ignores length, so a longer vector can still match perfectly.`, strategy: 'cosine' };
  } });

  // ---------- registry ----------
  const byId = {}; G.forEach((g) => (byId[g.id] = g));
  function make(genId, seed) {
    const g = byId[genId]; if (!g) return null;
    const s = seed == null ? CS.newSeed() : seed;
    const q = g.make(CS.rng(s));
    return Object.assign({ id: 'gen:' + genId + ':' + s, gen: genId, seed: s, topic: g.topic, concept: g.concept, level: g.level, src: 'generated' }, q);
  }
  CS.GEN = { list: G, byId, make, pySlice };
})(window.CS);
