/* Course data and question keys are the source of truth for saved progress. */
window.mathRules = (() => {
  'use strict';
  function check(ok) {
    if (!ok) throw new Error('进度内容不完整，或与当前课程不匹配。');
  }
  const course = document.documentElement.dataset.course;
  check(course === 'calc' || course === 'la');
  const calc = course === 'calc';
  const object = x => x != null && typeof x === 'object' && !Array.isArray(x);
  const string = x => typeof x === 'string';
  const integer = (x, n, min = 0) => Number.isSafeInteger(x) && x >= min && x < n;
  const timestamp = x => integer(x, 1e14, 1);
  const text = x => { check(string(x)); return x; };
  const bool = x => { check(typeof x === 'boolean'); return x; };
  const array = x => { check(Array.isArray(x)); return x; };
  const topic = id => ids.includes(id);
  function map(x, accept, convert) {
    check(object(x));
    const result = {};
    for (const [k, v] of Object.entries(x)) {
      check(accept(k));
      result[k] = convert(v, k);
    }
    return result;
  }
  function list(x, accept) {
    const items = [...new Set(array(x))];
    check(items.every(accept));
    return items;
  }
  const questions = calc ? new Map(Object.entries(pool)) :
    new Map(ids.flatMap(id => quiz[id].map((q, i) => [id + i, q])));
  const types = new Set([...ids, 'wrong', 'all', ...(calc ? ['diag', 'mix'] : ['check', 'day0', 'day1', 'day2'])]);
  const known = k => questions.has(k);
  const task = k => string(k) && Object.hasOwn(hand, k);
  const seeds = n => integer(n, Number.MAX_SAFE_INTEGER);
  const drill = k => {
    const parts = /^([a-z]+)_(0|[1-9]\d*)$/.exec(k);
    return parts && topic(parts[1]) && seeds(+parts[2]);
  };
  const papers = new Map(calc ? [] : pastData.map(p => [p.key, p.short]));
  const past = new Map(calc ? [] : Past.all.map(q => [q.uid, q]));
  function option(k, value) {
    if (!string(value)) return false;
    switch (k) {
      case 'q': return past.has(value);
      case 'set': return /^(0|[1-9]\d*)$/.test(value) && integer(+value, Past.sets.length);
      case 'paper': return papers.has(value);
      case 't': return topic(value) || value === 'extra';
      case 'type': return ['单选', '填空', '大题', '附加'].includes(value);
      case 'base': return value === '1';
      case 'sample': return ['core', 'all', 'two'].includes(value);
      case 'group': return /^[0-8]$/.test(value);
      case 'status': return ['new', 'redo', 'ok', 'notes'].includes(value);
      case 'search': return true;
      default: return false;
    }
  }
  const paths = new Map([
    ['home', '复习路线'], ['learn', '专题精讲'], ['exam', calc ? '限时模考' : '闭卷模考'],
    ['miss', '错题本'], ['sheet', '公式速查'], ['guide', '复习说明']
  ]);
  for (const id of ids) paths.set('learn/' + id, (calc ? nameOf(id) : label(id)) + '精讲');
  if (calc) {
    paths.set('hand', '大题训练');
    for (const [k, q] of Object.entries(hand)) {
      const title = k.startsWith('ex') ? '模考重练 · 第 ' + (+k.slice(2) + 1) + ' 题'
        : nameOf(q.id) + ' · 大题 ' + (+k.split('_')[1] + 1);
      paths.set('hand/' + k, title);
    }
    for (const type of types) paths.set('quiz/' + type, qTitle(type));
    exam.forEach((_, i) => {
      paths.set('test/' + i, '模考 · 第 ' + (i + 1) + ' 题');
      paths.set('review/' + i, '讲评 · 第 ' + (i + 1) + ' 题');
    });
  } else {
    for (const [k, v] of Object.entries({
      q:'自测答题', lab:'推演实验室', review:'纸质卷核对', example:'大题拆解',
      practice:'计算练习', past:'历年真题', 'past/library':'按卷练习', 'past/train':'真题专项刷题'
    })) paths.set(k, v);
    for (const id of ids) {
      paths.set('example/' + id, label(id) + ' · 大题拆解');
      paths.set('practice/' + id, label(id) + ' · 计算练习');
    }
    labKeys.forEach((key, i) => paths.set('lab/' + key, labNames[i] + '推演'));
  }
  function describe(path) {
    if (paths.has(path)) return paths.get(path);
    if (calc || !string(path) || !/^past\/train\?[A-Za-z0-9_.*%&=+\u4e00-\u9fff-]*$/.test(path)) return '';
    const params = new URLSearchParams(path.slice(path.indexOf('?') + 1));
    for (const [key, value] of params) if (!option(key, value)) return '';
    const q = past.get(params.get('q'));
    return q ? '真题 · ' + papers.get(q.paper) + ' ' + q.no : '真题专项刷题';
  }
  const valid = path => !!describe(path);
  function answer(x, key) {
    const q = questions.get(key);
    if (q.type === 'num') return text(x);
    const index = i => integer(i, q.opts.length);
    if (q.type === 'multi') return list(x, index);
    check(index(x));
    return x;
  }
  function session(s, type) {
    check(object(s) && types.has(type) && s.type === type);
    const keys = list(s.keys, known);
    check(keys.length === s.keys.length && integer(s.pos, keys.length));
    const values = array(s.answers);
    check(values.length === s.pos || values.length === s.pos + 1);
    check(!s.done || values.length === keys.length);
    const answers = Array.from(values, (v, i) => answer(v, keys[i]));
    return {type, keys, answers, pos:s.pos, done:bool(s.done)};
  }
  function mock(e) {
    if (e == null) return null;
    check(object(e) && timestamp(e.start) && (!e.end || timestamp(e.end)));
    check(integer(e.pos, exam.length, !calc && e.end ? -1 : 0));
    const out = {start:e.start, pos:e.pos};
    if (e.end) Object.assign(out, {end:e.end, timeout:bool(e.timeout ?? false)});
    if (calc) {
      const index = k => String(+k) === k && integer(+k, exam.length);
      out.timed = bool(e.timed);
      out.ans = map(e.ans, index, (v, k) => +k < 10 ? answer(v, 'ex' + k) : text(v));
      out.grades = map(e.grades, k => index(k) && +k >= 10,
        (v, k) => list(v, i => integer(i, exam[k].rubric.length)));
    } else {
      const exact = (items, n, convert) => {
        check(array(items).length === n);
        return Array.from(items, convert);
      };
      out.end = e.end || 0;
      out.answers = exact(e.answers, exam.length, (v, i) => exact(v, exam[i].fields.length, text));
      out.texts = exact(e.texts, exam.length, text);
      out.marks = exact(e.marks, exam.length, (v, i) => exact(v, exam[i].rubric.length, bool));
      check(array(e.flag).length <= exam.length);
      out.flag = Array.from(e.flag, v => v == null ? false : bool(v));
    }
    return out;
  }
  function calculus(s, x) {
    s.last = topic(x.last) ? x.last : null;
    s.read = list(x.read ?? [], topic);
    s.ok = list(x.ok ?? [], task);
    s.flags = list(x.flags ?? [], task).filter(k => !s.ok.includes(k));
    s.drafts = map(x.drafts ?? {}, task, text);
    s.sessions = map(x.sessions ?? {}, k => types.has(k), session);
  }
  function algebra(s, x) {
    s.latest = topic(x.latest) ? x.latest : null;
    s.read = map(x.read ?? {}, topic, bool);
    s.notes = map(x.notes ?? {}, topic, text);
    s.seeds = map(x.seeds ?? {}, topic, n => { check(seeds(n)); return n; });
    s.drill = map(x.drill ?? {}, drill, v => {
      check(object(v));
      const result = {raw:Array.from(array(v.raw), text)};
      if (v.pass != null) result.pass = bool(v.pass);
      return result;
    });
    s.fail = map(x.fail ?? {}, drill, v => { check(v === true); return true; });
    s.session = x.session == null ? null : session(x.session, x.session.type);
    s.check = s.session?.type === 'check' ? s.session : x.check == null ? null : session(x.check, 'check');
    const p = x.past ?? {};
    check(object(p));
    s.past = {
      marks:map(p.marks ?? {}, k => past.has(k), v => { check(['ok', 'redo'].includes(v)); return v; }),
      notes:map(p.notes ?? {}, k => past.has(k), text)
    };
    if (past.has(p.last)) {
      s.past.last = p.last;
      s.past.lastOpts = Object.fromEntries(Object.entries(p.lastOpts ?? {})
        .filter(([k, v]) => k !== 'q' && k !== 'status' && option(k, v)));
    }
  }
  function clean(x) {
    check(object(x));
    const s = {day:integer(x.day, days.length) ? x.day : 0};
    s.answers = map(x.answers ?? {}, known, (v, k) =>
      calc && k.startsWith('ex') && v == null ? null : answer(v, k));
    const order = new Set([...list(x.wrong ?? [], known), ...Object.keys(s.answers)]);
    s.wrong = [...order].filter(k => Object.hasOwn(s.answers, k) &&
      !(calc ? isRight(questions.get(k), s.answers[k]) : questions.get(k).a === s.answers[k]));
    s.exam = mock(x.exam);
    if (calc) calculus(s, x); else algebra(s, x);
    s.resume = valid(x.resume) ? x.resume : '';
    s.savedAt = timestamp(x.savedAt) ? x.savedAt : 0;
    s.alternates = array(x.alternates ?? []).slice(0, 20).map(v => {
      check(object(v));
      return {id:text(v.id), code:text(v.code)};
    });
    return s;
  }
  return Object.freeze({clean, valid, describe});
})();
