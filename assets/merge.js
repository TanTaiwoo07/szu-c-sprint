(() => {
  'use strict';

  // Inputs have passed safeProgress. Null means "no snapshot", whereas a
  // missing field in a known descendant can be an intentional deletion.
  const equal = (a, b) => a === b || (a && b && typeof a === 'object' &&
    typeof b === 'object' && JSON.stringify(a) === JSON.stringify(b));
  const keys = (...maps) => [...new Set(maps.flatMap(m => Object.keys(m || {})))].sort();
  const choose = (known, b, l, r) => {
    if (!known) return r ?? l;
    return equal(l, b) ? r : l;
  };
  const status = (s, id) => s?.solved[id] || s?.failed[id];
  const endOf = a => a?.end ? {end:a.end, timeout:!!a.timeout} : undefined;
  const sameTest = (a, b) => a && b && a.type === b.type && equal(a.keys, b.keys);
  const reset = (b, s) => b && (s.pos < b.pos || s.answers.length < b.answers.length ||
    (b.done && !s.done));

  function mergeTest(known, b, l, r) {
    if (!sameTest(l, r) || equal(l,r) || (known && (equal(l,b) || equal(r,b)))) {
      return choose(known, b, l, r) ?? null;
    }
    // Only two continuations of the same ordered test can share a cursor.
    // A retake can legitimately have fewer answers than its parent.
    const ancestor = sameTest(b,l) ? b : null;
    if (reset(ancestor,l) || reset(ancestor,r)) return choose(known,b,l,r);
    const answers = Array.from({length:Math.max(l.answers.length,r.answers.length)},
      (_,i) => choose(known, ancestor?.answers[i], l.answers[i], r.answers[i]));
    return {type:l.type, keys:l.keys, pos:Math.max(l.pos,r.pos), answers, done:l.done || r.done};
  }

  function mergeExam(known, b, l, r) {
    if (l?.start !== r?.start) {
      const start = choose(known,b?.start,l?.start,r?.start);
      return start === l?.start ? l : r;
    }
    if (!l) return null;
    const ancestor = b?.start === l.start ? b : null;
    // The end time and the scored results are a single frozen submission.
    // A second device can still be editing its stale running copy.
    if (l.end || r.end) {
      if (!l.end || !r.end) return l.end ? l : r;
      if (!equal(endOf(l),endOf(r))) return choose(known,ancestor,l,r);
    }
    const results = {};
    for (const id of keys(l.results,r.results)) {
      const v = choose(known,ancestor?.results[id],l.results[id],r.results[id]);
      if (v !== undefined) results[id] = v;
    }
    return {start:l.start,results,...endOf(l)};
  }

  const empty = () => ({
    day:0, answers:{}, wrong:[], read:{}, solved:{}, failed:{}, drafts:{}, inputs:{},
    diag:null, practice:null, attempt:null, currentQuiz:'diag', alternates:[]
  });
  const fresh = s => !s.day && !s.last && !s.resume && !s.attempt && !s.diag && !s.practice &&
    !s.alternates?.length && !keys(s.answers,s.read,s.solved,s.failed,s.drafts,s.inputs).length;
  const nav = s => s?.resume === 'q' ? 'q/' + s.currentQuiz : s?.resume;

  window.mergeStudy = function mergeStudy(base, local, remote) {
    const out = empty();
    const known = !!base;
    const l = local ?? base ?? empty();
    const r = remote ?? base ?? empty();
    const pick = (b,x,y) => choose(known,b,x,y);
    out.diag = mergeTest(known,base?.diag,l.diag,r.diag);
    out.practice = mergeTest(known,base?.practice,l.practice,r.practice);
    out.attempt = mergeExam(known,base?.attempt,l.attempt,r.attempt);

    for (const key of keys(l.answers,r.answers)) {
      const answer = pick(base?.answers[key],l.answers[key],r.answers[key]);
      if (answer === undefined) continue;
      out.answers[key] = answer;
      // Each input's wrong list has already been derived from the quiz key.
      const source = answer === l.answers[key] ? l : r;
      if (source.wrong.includes(key)) out.wrong.push(key);
    }
    for (const id of keys(l.read,r.read)) {
      if (pick(base?.read[id],l.read[id],r.read[id])) out.read[id] = true;
    }

    const backup = (id,code) => {
      if (typeof code !== 'string' || out.drafts[id] === code || out.alternates.length >= 20) return;
      if (!out.alternates.some(a => a.id === id && a.code === code)) out.alternates.push({id,code});
    };
    const ids = keys(l.drafts,r.drafts,l.inputs,r.inputs,l.solved,r.solved,l.failed,r.failed);
    for (const id of ids) {
      // Starting a new exam clears all four tasks at once. Don't stitch old
      // submissions, inputs or verdicts into another timed attempt.
      const timed = id.startsWith('exam');
      const applies = s => !timed || s?.attempt?.start === out.attempt?.start;
      const field = get => {
        if (!applies(l)) return get(r);
        if (!applies(r)) return get(l);
        return pick(applies(base) ? get(base) : undefined,get(l),get(r));
      };
      const verdict = field(s => status(s,id));
      if (verdict === true) out.solved[id] = true;
      else if (verdict) out.failed[id] = verdict;
      for (const name of ['drafts','inputs']) {
        const value = field(s => s?.[name][id]);
        if (value !== undefined) out[name][id] = value;
      }
      for (const s of [l,r]) {
        const code = s.drafts[id];
        if (!known || code !== base.drafts[id]) backup(id,code);
      }
    }
    // New conflicts take priority. A removed historical backup stays removed
    // if it existed in the common base and only one side still holds it.
    const has = (s,a) => s?.alternates?.some(v=>v.id===a.id && v.code===a.code);
    const ordered = known ? [l,r] : [r,l];
    for (const s of ordered) for (const a of s.alternates || []) {
      if (!has(base,a) || (has(l,a) && has(r,a))) backup(a.id,a.code);
    }

    const blankRemote = !known && fresh(r);
    out.day = blankRemote ? l.day : pick(base?.day,l.day,r.day);
    const last = pick(base?.last,l.last,r.last);
    if (last) out.last = last;
    const resume = pick(nav(base),nav(l),nav(r));
    out.currentQuiz = blankRemote ? l.currentQuiz : pick(base?.currentQuiz,l.currentQuiz,r.currentQuiz);
    if (resume?.startsWith('q/')) {
      out.currentQuiz = resume.slice(2);
      if (out[out.currentQuiz]) out.resume = 'q';
    } else if (resume) out.resume = resume;
    const savedAt = Math.max(l.savedAt || 0,r.savedAt || 0);
    if (savedAt) out.savedAt = savedAt;
    // Callers mutate resumed tests and attempt.results after merging.
    return JSON.parse(JSON.stringify(out));
  };
})();
