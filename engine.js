/* 연산 문제 엔진: 단계 정의, 문제 생성, 채점, 오답 유형 분류.
   문제와 정답은 모두 여기서 계산한다. 브라우저와 node 양쪽에서 쓴다. */
(function (root) {
  'use strict';

  // ---------- 난수 ----------
  function makeRng(seed) {
    let s = (seed >>> 0) || 1;
    return function () { // mulberry32
      s = (s + 0x6D2B79F5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const R = { rng: Math.random };
  const ri = (a, b) => a + Math.floor(R.rng() * (b - a + 1));
  const pick = arr => arr[Math.floor(R.rng() * arr.length)];
  const digits = n => String(n).split('').reverse().map(Number); // 일의 자리부터

  // ---------- 성취기준 (교육부 고시 제2022-33호) ----------
  const STD = {
    '2수01-06': '두 자리 수 범위에서 덧셈과 뺄셈의 계산 원리를 이해하고 계산할 수 있다.',
    '2수01-11': '곱셈구구를 이해하고, 한 자리 수의 곱셈을 할 수 있다.',
    '4수01-03': '세 자리 수의 덧셈과 뺄셈의 계산 원리를 이해하고 계산할 수 있다.',
    '4수01-04': '곱하는 수가 한 자리 또는 두 자리 수인 곱셈의 계산 원리를 이해하고 계산할 수 있다.',
    '4수01-05': '나눗셈이 이루어지는 실생활 상황을 통하여 나눗셈의 의미를 알고, 곱셈과 나눗셈의 관계를 이해한다.',
    '4수01-06': '나누는 수가 한 자리 수인 나눗셈의 계산 원리를 이해하고 계산할 수 있으며, 나눗셈에서 몫과 나머지의 의미를 안다.',
    '4수01-07': '나누는 수가 두 자리 수인 나눗셈의 계산 원리를 이해하고 계산할 수 있다.',
    '4수01-15': '분모가 같은 분수의 덧셈과 뺄셈의 계산 원리를 이해하고 계산할 수 있다.',
    '4수01-16': '소수 두 자리 수의 범위에서 소수의 덧셈과 뺄셈의 계산 원리를 이해하고 계산할 수 있다.'
  };

  // ---------- 문제 만들기 도우미 ----------
  function intP(op, a, b, ans, layout) { return { op, a, b, kind: 'int', ans, layout }; }

  function hasCarry(a, b) {
    const x = digits(a), y = digits(b); let c = 0;
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
      const s = (x[i] || 0) + (y[i] || 0) + c; if (s >= 10) return true; c = 0;
    }
    return false;
  }
  function hasBorrow(a, b) {
    const x = digits(a), y = digits(b);
    for (let i = 0; i < y.length; i++) if ((x[i] || 0) < y[i]) return true;
    return false;
  }

  // ---------- 단계 ----------
  // grade: 원래 배우는 학년, std: 성취기준 코드
  const STAGES = [
    { id: 'add2a', name: '두 자리 덧셈 (올림 없음)', grade: '2학년', std: '2수01-06', layout: 'v',
      gen() { let a, b; do { a = ri(11, 88); b = ri(10, 88); } while (hasCarry(a, b) || a + b > 99); return intP('+', a, b, a + b, 'v'); } },
    { id: 'add2b', name: '두 자리 덧셈 (받아올림)', grade: '2학년', std: '2수01-06', layout: 'v',
      gen() { let a, b; do { a = ri(13, 89); b = ri(13, 89); } while (a % 10 + b % 10 < 10 || a + b > 99 && R.rng() < .6); return intP('+', a, b, a + b, 'v'); } },
    { id: 'sub2a', name: '두 자리 뺄셈 (내림 없음)', grade: '2학년', std: '2수01-06', layout: 'v',
      gen() { let a, b; do { a = ri(25, 99); b = ri(11, a - 1); } while (hasBorrow(a, b)); return intP('-', a, b, a - b, 'v'); } },
    { id: 'sub2b', name: '두 자리 뺄셈 (받아내림)', grade: '2학년', std: '2수01-06', layout: 'v',
      gen() { let a, b; do { a = ri(30, 98); b = ri(12, a - 1); } while (a % 10 >= b % 10); return intP('-', a, b, a - b, 'v'); } },
    { id: 'mul1', name: '구구단 2·3·4·5단', grade: '2학년', std: '2수01-11', layout: 'h',
      gen() { const a = pick([2, 3, 4, 5]), b = ri(2, 9); return R.rng() < .5 ? intP('×', a, b, a * b, 'h') : intP('×', b, a, a * b, 'h'); } },
    { id: 'mul2', name: '구구단 6·7·8·9단', grade: '2학년', std: '2수01-11', layout: 'h',
      gen() { const a = pick([6, 7, 8, 9]), b = ri(3, 9); return R.rng() < .5 ? intP('×', a, b, a * b, 'h') : intP('×', b, a, a * b, 'h'); } },
    { id: 'add3', name: '세 자리 덧셈', grade: '3학년', std: '4수01-03', layout: 'v',
      gen() { let a, b; do { a = ri(105, 899); b = ri(105, 899); } while (!hasCarry(a, b) || a + b > 1998); return intP('+', a, b, a + b, 'v'); } },
    { id: 'sub3', name: '세 자리 뺄셈', grade: '3학년', std: '4수01-03', layout: 'v',
      gen() {
        let a, b;
        do {
          a = R.rng() < .35 ? ri(2, 9) * 100 + ri(1, 9) : ri(210, 999); // 가운데 0 (예: 503)
          b = ri(101, a - 11);
        } while (!hasBorrow(a, b));
        return intP('-', a, b, a - b, 'v');
      } },
    { id: 'mul3', name: '(두·세 자리) × (한 자리)', grade: '3학년', std: '4수01-04', layout: 'v',
      gen() { let a, b; do { a = R.rng() < .5 ? ri(12, 98) : ri(112, 899); b = ri(3, 9); } while ((a % 10) * b < 10); return intP('×', a, b, a * b, 'v'); } },
    { id: 'div1', name: '나눗셈과 구구단', grade: '3학년', std: '4수01-05', layout: 'h',
      gen() { const d = ri(2, 9), q = ri(2, 9); return { op: '÷', a: d * q, b: d, kind: 'int', ans: q, layout: 'h' }; } },
    { id: 'div2', name: '(두·세 자리) ÷ (한 자리)', grade: '3학년', std: '4수01-06', layout: 'v',
      gen() { const d = ri(3, 9); const q = R.rng() < .55 ? ri(11, 32) : ri(34, 160); const r = ri(0, d - 1); return { op: '÷', a: d * q + r, b: d, kind: 'qr', ans: { q, r }, layout: 'v' }; } },
    { id: 'mul4', name: '(두 자리) × (두 자리)', grade: '3학년', std: '4수01-04', layout: 'v',
      gen() { let a, b; do { a = ri(12, 98); b = ri(12, 98); } while (a % 10 === 0 || b % 10 === 0); return intP('×', a, b, a * b, 'v'); } },
    { id: 'mul5', name: '(세 자리) × (두 자리)', grade: '4학년', std: '4수01-04', layout: 'v',
      gen() { let a, b; do { a = ri(102, 899); b = ri(12, 89); } while (b % 10 === 0); return intP('×', a, b, a * b, 'v'); } },
    { id: 'div3', name: '÷ (두 자리), 몫이 한 자리', grade: '4학년', std: '4수01-07', layout: 'v',
      gen() { let d, q, r; do { d = ri(12, 89); q = ri(2, 9); r = ri(0, d - 1); } while (d * q + r > 999); return { op: '÷', a: d * q + r, b: d, kind: 'qr', ans: { q, r }, layout: 'v' }; } },
    { id: 'div4', name: '(세 자리) ÷ (두 자리), 몫이 두 자리', grade: '4학년', std: '4수01-07', layout: 'v',
      gen() { let d, q, r; do { d = ri(12, 45); q = ri(11, 60); r = ri(0, d - 1); } while (d * q + r > 999); return { op: '÷', a: d * q + r, b: d, kind: 'qr', ans: { q, r }, layout: 'v' }; } },
    { id: 'frac1', name: '분모가 같은 분수 덧셈·뺄셈', grade: '4학년', std: '4수01-15', layout: 'f',
      gen() {
        const d = ri(4, 12); let x = ri(1, d - 1), y = ri(1, d - 1);
        if (R.rng() < .5) { return { op: '+', a: { w: 0, n: x }, b: { w: 0, n: y }, den: d, kind: 'frac', ans: norm(x + y, d), layout: 'f' }; }
        if (x === y) x = Math.min(d - 1, x + 1), y = Math.max(1, y - 1);
        if (x < y) [x, y] = [y, x];
        if (x === y) { x = d - 1; y = 1; }
        return { op: '-', a: { w: 0, n: x }, b: { w: 0, n: y }, den: d, kind: 'frac', ans: norm(x - y, d), layout: 'f' };
      } },
    { id: 'frac2', name: '대분수 덧셈·뺄셈', grade: '4학년', std: '4수01-15', layout: 'f',
      gen() {
        const d = ri(3, 9);
        const t = R.rng();
        if (t < .4) { // 받아올림 있는 덧셈
          let x, y; do { x = ri(1, d - 1); y = ri(1, d - 1); } while (x + y < d && R.rng() < .7);
          const A = { w: ri(1, 4), n: x }, B = { w: ri(1, 3), n: y };
          return { op: '+', a: A, b: B, den: d, kind: 'frac', ans: norm(A.w * d + x + B.w * d + y, d), layout: 'f' };
        }
        if (t < .8) { // 받아내림 있는 뺄셈
          let x, y; do { x = ri(1, d - 1); y = ri(1, d - 1); } while (x >= y && d > 2 && R.rng() < .8);
          const A = { w: ri(3, 6), n: x }, B = { w: ri(1, 2), n: y };
          return { op: '-', a: A, b: B, den: d, kind: 'frac', ans: norm(A.w * d + x - (B.w * d + y), d), layout: 'f' };
        }
        // 자연수 - 분수
        const A = { w: ri(2, 5), n: 0 }, B = { w: ri(0, A.w - 1), n: ri(1, d - 1) };
        return { op: '-', a: A, b: B, den: d, kind: 'frac', ans: norm(A.w * d - (B.w * d + B.n), d), layout: 'f' };
      } },
    { id: 'dec1', name: '소수 한 자리 덧셈·뺄셈', grade: '4학년', std: '4수01-16', layout: 'v',
      gen() {
        let a, b; // 1/10 단위 정수
        do { a = ri(12, 89); b = ri(11, 79); } while (a % 10 === 0 || b % 10 === 0 || (R.rng() < .6 && a % 10 + b % 10 < 10));
        if (R.rng() < .5) return decP('+', a, 1, b, 1);
        if (a < b) [a, b] = [b, a]; if (a === b) a += 7;
        return decP('-', a, 1, b, 1);
      } },
    { id: 'dec2', name: '소수 두 자리 덧셈·뺄셈', grade: '4학년', std: '4수01-16', layout: 'v',
      gen() {
        // 자릿수가 다른 소수도 섞는다 (예: 1.5 + 0.27, 3 - 0.45)
        const pa = pick([2, 2, 1, 0]), pb = pa === 2 ? pick([2, 1]) : 2;
        let a = scaleRand(pa), b = scaleRand(pb);
        const A = a * 10 ** (2 - pa), B = b * 10 ** (2 - pb);
        if (R.rng() < .5) return decP('+', a, pa, b, pb);
        if (A <= B) return decP('-', b + (A === B ? 1 : 0), pb, a, pa);
        return decP('-', a, pa, b, pb);
      } }
  ];
  function scaleRand(p) { return p === 0 ? ri(2, 9) : p === 1 ? ri(11, 89) : ri(105, 899); }
  function norm(total, d) { return { w: Math.floor(total / d), n: total % d, d }; }
  // 소수: 값 = v / 10^p. 정답은 100분의 1 단위 정수
  function decP(op, va, pa, vb, pb) {
    const A = va * 10 ** (2 - pa), B = vb * 10 ** (2 - pb);
    return { op, a: { v: va, p: pa }, b: { v: vb, p: pb }, kind: 'dec', ans: op === '+' ? A + B : A - B, layout: 'v' };
  }
  const STAGE = Object.fromEntries(STAGES.map((s, i) => [s.id, Object.assign(s, { idx: i })]));

  function generate(stageId) {
    const p = STAGE[stageId].gen();
    p.stage = stageId;
    return p;
  }

  // ---------- 표시용 문자열 ----------
  function decStr(x) { // {v,p} -> "1.25"
    if (x.p === 0) return String(x.v);
    const s = String(x.v).padStart(x.p + 1, '0');
    return s.slice(0, -x.p) + '.' + s.slice(-x.p);
  }
  function hundredthsStr(h) { // 정수(1/100 단위) -> 가장 짧은 소수
    const neg = h < 0; h = Math.abs(h);
    let s = Math.floor(h / 100) + '.' + String(h % 100).padStart(2, '0');
    s = s.replace(/0+$/, '').replace(/\.$/, '');
    return (neg ? '-' : '') + s;
  }
  function fracStr(f, d) { return (f.w ? f.w + ' ' : '') + (f.n ? f.n + '/' + d : (f.w ? '' : '0')); }
  function questionText(p) {
    if (p.kind === 'frac') return fracStr(p.a, p.den) + ' ' + p.op + ' ' + fracStr(p.b, p.den);
    if (p.kind === 'dec') return decStr(p.a) + ' ' + p.op + ' ' + decStr(p.b);
    return p.a + ' ' + p.op + ' ' + p.b;
  }
  function answerText(p) {
    if (p.kind === 'qr') return '몫 ' + p.ans.q + ', 나머지 ' + p.ans.r;
    if (p.kind === 'frac') return fracStr(p.ans, p.ans.d);
    if (p.kind === 'dec') return hundredthsStr(p.ans);
    return String(p.ans);
  }

  // ---------- 채점 ----------
  // 응답 형식: int {v}, qr {q,r}, frac {w,n,d}, dec {s:"1.25"}
  function parseDec(s) {
    if (typeof s !== 'string' || !/^\d*\.?\d*$/.test(s) || s === '' || s === '.') return null;
    const [i, f = ''] = s.split('.');
    if (f.length > 2) return { over: true, raw: s };
    return Number(i || 0) * 100 + Number((f + '00').slice(0, 2));
  }
  function isCorrect(p, r) {
    if (!r) return false;
    if (p.kind === 'int') return r.v === p.ans;
    if (p.kind === 'qr') return r.q === p.ans.q && r.r === p.ans.r;
    if (p.kind === 'frac') {
      if (!r.d) return p.ans.n === 0 && (r.n || 0) === 0 && (r.w || 0) === p.ans.w;
      return ((r.w || 0) * r.d + (r.n || 0)) * p.ans.d === (p.ans.w * p.ans.d + p.ans.n) * r.d;
    }
    if (p.kind === 'dec') { const h = parseDec(r.s); return typeof h === 'number' && h === p.ans; }
    return false;
  }

  // ---------- 오답 유형 ----------
  const TAGS = {
    carry: { label: '받아올림을 빠뜨렸어요', tip: '같은 자리끼리 더해서 10이 넘으면, 윗자리에 1을 작게 적고 꼭 같이 더해요.' },
    borrow: { label: '받아내림 실수', tip: '위의 수가 더 작으면 바로 윗자리에서 10을 빌려 와요. 빌려준 자리는 1 작아져요.' },
    fact: { label: '구구단 실수', tip: '헷갈린 곱셈구구를 한 번 소리 내어 외워 봐요.' },
    place: { label: '자리 맞추기 실수', tip: '곱셈은 십의 자리를 곱한 값을 한 칸 왼쪽에, 소수는 소수점끼리 맞춰 써요.' },
    remainder: { label: '나머지가 나누는 수보다 커요', tip: '나머지는 항상 나누는 수보다 작아야 해요. 몫을 1 크게 해 봐요.' },
    quotient: { label: '몫 어림 실수', tip: '나누는 수 × 몫이 나누어지는 수를 넘지 않는지 곱해서 확인해요.' },
    denom: { label: '분모끼리 계산했어요', tip: '분모가 같으면 분모는 그대로! 분자끼리만 더하거나 빼요.' },
    mixed: { label: '대분수 받아내림 실수', tip: '분자끼리 뺄 수 없으면 자연수 1을 분수(예: 5/5)로 바꿔서 빌려 와요.' },
    slip: { label: '계산 실수', tip: '천천히 다시 한 번, 한 자리씩 확인해 봐요.' }
  };

  const pow10 = k => 10 ** k;
  function isDigitShift(diff) { // 10, 20, ..., 900, 1000 처럼 한 자리만 다른 차이
    diff = Math.abs(diff); if (!diff) return false;
    let k = 0; while (diff % 10 === 0) { diff /= 10; k++; }
    return k >= 1 && diff <= 9;
  }
  function addNoCarry(a, b) {
    const x = digits(a), y = digits(b); let out = 0;
    for (let i = 0; i < Math.max(x.length, y.length); i++) out += ((x[i] || 0) + (y[i] || 0)) % 10 * pow10(i);
    return out;
  }
  function subAbsDigits(a, b) {
    const x = digits(a), y = digits(b); let out = 0;
    for (let i = 0; i < x.length; i++) out += Math.abs((x[i] || 0) - (y[i] || 0)) * pow10(i);
    return out;
  }

  function classify(p, r) {
    if (isCorrect(p, r)) return null;
    if (p.kind === 'int') {
      const v = r.v, A = p.a, B = p.b;
      if (typeof v !== 'number') return 'slip';
      if (p.op === '+') {
        if (v === addNoCarry(A, B) || isDigitShift(v - p.ans)) return 'carry';
        return 'slip';
      }
      if (p.op === '-') {
        if (v === subAbsDigits(A, B) || isDigitShift(v - p.ans)) return 'borrow';
        return 'slip';
      }
      if (p.op === '×') {
        if (A < 10 && B < 10) return 'fact';
        const small = Math.min(A, B) < 10 ? Math.min(A, B) : null;
        if (B >= 10) {
          const b0 = B % 10, b1 = Math.floor(B / 10) % 10;
          if (v === A * b0 + A * b1 || v === A * b0 || v === A * b1 * 10 || v === A * b1) return 'place';
        }
        if (isDigitShift(v - p.ans)) return 'carry';
        const diff = Math.abs(v - p.ans);
        if (small && diff % pow10(String(diff).length - 1) === 0) return 'fact';
        // 부분곱 중 하나에서 구구단 한 칸 차이 (예: 7×8을 54로)
        const unit = small || A;
        for (let k = 0; k < 4; k++) { const s = pow10(k); if (diff % s === 0 && diff / s <= 9 && diff / s >= 1) return 'fact'; }
        if (diff % unit === 0 && diff / unit <= 9) return 'fact';
        return 'slip';
      }
      if (p.op === '÷') { return (v * B > A) ? 'quotient' : 'fact'; }
    }
    if (p.kind === 'qr') {
      const q = r.q, rr = r.r, A = p.a, B = p.b;
      if (typeof q !== 'number' || typeof rr !== 'number') return 'slip';
      if (q * B + rr === A && rr >= B) return 'remainder';
      if (rr >= B) return 'remainder';
      if (q !== p.ans.q) return 'quotient';
      return 'slip'; // 몫은 맞고 나머지 계산(뺄셈) 실수
    }
    if (p.kind === 'frac') {
      const d = p.den, rd = r.d || 0;
      if (rd && rd !== d && (rd === 2 * d || (p.op === '-' && rd === 0))) return 'denom';
      if (p.op === '-' && rd === 0 && (r.n || 0) > 0) return 'denom';
      if (rd === d) {
        const val = (r.w || 0) * d + (r.n || 0), want = p.ans.w * d + p.ans.n;
        if (p.op === '-' && p.a.n < p.b.n && (r.w || 0) === p.a.w - p.b.w && (r.n || 0) === Math.abs(p.a.n - p.b.n)) return 'mixed';
        if (p.op === '-' && p.a.n === 0) return 'mixed';
        if (Math.abs(val - want) === d) return p.op === '+' ? 'carry' : 'mixed';
      }
      return 'slip';
    }
    if (p.kind === 'dec') {
      const h = parseDec(r.s);
      const raw = String(r.s || '').replace('.', '').replace(/^0+/, '');
      const ia = String(p.a.v), ib = String(p.b.v);
      const naive = p.op === '+' ? Number(ia) + Number(ib) : Math.abs(Number(ia) - Number(ib));
      if (p.a.p !== p.b.p && raw === String(naive)) return 'place';
      if (typeof h !== 'number') return 'place';
      if (p.op === '+' && isDigitShift(h - p.ans)) return 'carry';
      if (p.op === '-' && isDigitShift(h - p.ans)) return 'borrow';
      if (h * 10 === p.ans || h === p.ans * 10) return 'place';
      return 'slip';
    }
    return 'slip';
  }

  const api = { STAGES, STAGE, STD, TAGS, generate, isCorrect, classify, questionText, answerText, decStr, hundredthsStr, parseDec, makeRng, R, digits };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Engine = api;
})(this);
