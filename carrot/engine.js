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
    '2수01-04': '하나의 수를 두 수로 분해하고 두 수를 하나의 수로 합성하는 활동을 통하여 수 감각을 기른다.',
    '2수01-08': '두 자리 수의 범위에서 세 수의 덧셈과 뺄셈을 할 수 있다.',
    '2수01-09': '□가 사용된 덧셈식과 뺄셈식을 만들고, □의 값을 구할 수 있다.',
    '2수01-06': '두 자리 수 범위에서 덧셈과 뺄셈의 계산 원리를 이해하고 계산할 수 있다.',
    '2수01-11': '곱셈구구를 이해하고, 한 자리 수의 곱셈을 할 수 있다.',
    '4수01-03': '세 자리 수의 덧셈과 뺄셈의 계산 원리를 이해하고 계산할 수 있다.',
    '4수01-04': '곱하는 수가 한 자리 또는 두 자리 수인 곱셈의 계산 원리를 이해하고 계산할 수 있다.',
    '4수01-05': '나눗셈이 이루어지는 실생활 상황을 통하여 나눗셈의 의미를 알고, 곱셈과 나눗셈의 관계를 이해한다.',
    '4수01-06': '나누는 수가 한 자리 수인 나눗셈의 계산 원리를 이해하고 계산할 수 있으며, 나눗셈에서 몫과 나머지의 의미를 안다.',
    '4수01-07': '나누는 수가 두 자리 수인 나눗셈의 계산 원리를 이해하고 계산할 수 있다.',
    '4수01-15': '분모가 같은 분수의 덧셈과 뺄셈의 계산 원리를 이해하고 계산할 수 있다.',
    '4수01-16': '소수 두 자리 수의 범위에서 소수의 덧셈과 뺄셈의 계산 원리를 이해하고 계산할 수 있다.',
    // 5~6학년군 (요약, 원문 코드는 어른용 화면 참고용)
    '5-6 혼합': '덧셈·뺄셈·곱셈·나눗셈이 섞인 식과 괄호가 있는 식을 계산 순서에 맞게 계산한다.',
    '5-6 약배': '약수와 배수, 최대공약수와 최소공배수를 구한다.',
    '5-6 약통': '약분과 통분을 이해하고 기약분수로 나타낸다.',
    '5-6 분덧': '분모가 다른 분수의 덧셈과 뺄셈을 계산한다.',
    '5-6 분곱': '분수의 곱셈을 계산한다.',
    '5-6 소곱': '소수의 곱셈을 계산한다.',
    '5-6 분나': '분수의 나눗셈을 계산한다.',
    '5-6 소나': '소수의 나눗셈을 계산한다.'
  };
  // 숫자 뒤 조사: 받침 있으면 '과', 없으면 '와' (예: 6과, 4와, 10과)
  const wa = n => (n % 10 === 0 || [1, 3, 6, 7, 8].includes(n % 10)) ? '과' : '와';
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const lcm = (a, b) => a / gcd(a, b) * b;
  // 분수 값 {w,n,d} -> 가분수 분자 (분모 d)
  const imp = f => (f.w || 0) * (f.d || 1) + (f.n || 0);
  function fr(num, den) { const g = gcd(num, den) || 1; num /= g; den /= g; return { w: Math.floor(num / den), n: num % den, d: den }; }
  function properF(maxD) { const d = ri(2, maxD); let n; do { n = ri(1, d - 1); } while (gcd(n, d) !== 1); return { w: 0, n, d }; }
  function fracP(op, a, b, num, den) { return { op, a, b, kind: 'frac', ans: fr(num, den), simplest: true, layout: 'f' }; }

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


  // ---------- 1학년 문제 모양 ----------
  // e: 가로식. tok에 숫자·기호를 차례로 넣고, 답 칸은 '□'.  bond: 모으기·가르기 (whole 위, parts 아래, 비운 칸 blank)
  function eq(tok, ans, extra) { return Object.assign({ kind: 'int', layout: 'e', tok, ans }, extra || {}); }
  function addQ(a, b, pics) { return eq([a, '+', b, '=', '□'], a + b, { op: '+', a, b, pics }); }
  function subQ(a, b, pics) { return eq([a, '-', b, '=', '□'], a - b, { op: '-', a, b, pics }); }
  function bondQ(whole, x) { // 모으기(위 칸 비움) 또는 가르기(아래 한 칸 비움)
    const y = whole - x, gather = R.rng() < .35;
    if (gather) return { kind: 'int', layout: 'bond', whole, parts: [x, y], blank: 0, ans: whole, op: 'bond' };
    const side = R.rng() < .5 ? 1 : 2;
    return { kind: 'int', layout: 'bond', whole, parts: [x, y], blank: side, ans: side === 1 ? x : y, op: 'bond' };
  }
  // 1학년 단계: gr 학년, term 학기 (1: 3~8월, 2: 9~2월)
  const STAGES1 = [
    { id: 'bond9', name: '9까지 모으기와 가르기', grade: '1학년', g: 1, sem: 1, std: '2수01-04', layout: 'bond',
      gen() { const w = ri(2, 9); return bondQ(w, ri(1, w - 1)); } },
    { id: 'add9', name: '합이 9까지인 덧셈', grade: '1학년', g: 1, sem: 1, std: '2수01-06', layout: 'e',
      gen() { const a = ri(0, 8); let b = ri(a === 0 ? 1 : 0, 9 - a); if (a + b === 0) b = 1; return addQ(a, b, true); } },
    { id: 'sub9', name: '9까지 수에서 빼기', grade: '1학년', g: 1, sem: 1, std: '2수01-06', layout: 'e',
      gen() { const a = ri(2, 9), t = R.rng(), b = t < .08 ? 0 : t < .16 ? a : ri(1, a - 1); return subQ(a, b, true); } },
    { id: 'ten', name: '10 만들기 (10 모으기·가르기)', grade: '1학년', g: 1, sem: 2, std: '2수01-04', layout: 'e',
      gen() {
        const x = ri(1, 9), t = R.rng();
        if (t < .3) return bondQ(10, x);
        if (t < .65) return eq([x, '+', '□', '=', 10], 10 - x, { op: '+', a: x, b: 10 - x, blank: true, pics: true });
        return subQ(10, x, true);
      } },
    { id: 'three', name: '세 수의 덧셈과 뺄셈', grade: '1학년', g: 1, sem: 2, std: '2수01-08', layout: 'e',
      gen() {
        const t = R.rng();
        if (t < .35) { const a = ri(1, 9), b = 10 - a, c = ri(1, 9); return R.rng() < .5 ? eq([a, '+', b, '+', c, '=', '□'], 10 + c, { op: '+3', a, b, c, ten: true }) : eq([c, '+', a, '+', b, '=', '□'], 10 + c, { op: '+3', a: c, b: a, c: b, ten: true }); }
        if (t < .65) { let a, b, c; do { a = ri(1, 6); b = ri(1, 6); c = ri(1, 6); } while (a + b + c > 9); return eq([a, '+', b, '+', c, '=', '□'], a + b + c, { op: '+3', a, b, c }); }
        const a = ri(5, 9), b = ri(1, a - 2), c = ri(1, a - b); return eq([a, '-', b, '-', c, '=', '□'], a - b - c, { op: '-3', a, b, c });
      } },
    { id: 'teen', name: '10과 몇 (19까지 덧셈·뺄셈)', grade: '1학년', g: 1, sem: 2, std: '2수01-06', layout: 'e',
      gen() {
        const t = R.rng(), x = ri(1, 9);
        if (t < .3) return addQ(10, x);
        if (t < .55) return subQ(10 + x, x);
        if (t < .8) { const y = ri(1, 9 - Math.min(8, x)); return R.rng() < .5 ? addQ(10 + Math.min(8, x), y) : addQ(y, 10 + Math.min(8, x)); }
        const y = ri(0, x); return subQ(10 + x, y);
      } },
    { id: 'carry1', name: '받아올림 있는 (몇)+(몇)', grade: '1학년', g: 1, sem: 2, std: '2수01-06', layout: 'e',
      gen() { let a, b; do { a = ri(2, 9); b = ri(2, 9); } while (a + b < 11); return addQ(a, b); } },
    { id: 'borrow1', name: '받아내림 있는 (십몇)-(몇)', grade: '1학년', g: 1, sem: 2, std: '2수01-06', layout: 'e',
      gen() { let a, b; do { a = ri(11, 18); b = ri(2, 9); } while (a % 10 >= b || a - b > 9); return subQ(a, b); } },
    { id: 'add21', name: '두 자리 수 덧셈 (받아올림 없음)', grade: '1학년', g: 1, sem: 2, std: '2수01-06', layout: 'e',
      gen() {
        const t = R.rng();
        if (t < .25) { const a = ri(1, 8), b = ri(1, 9 - a); return addQ(a * 10, b * 10); }
        if (t < .6) { let a, b; do { a = ri(11, 89); b = ri(1, 8); } while (a % 10 + b > 9 || a % 10 === 0); return addQ(a, b); }
        let a, b; do { a = ri(11, 78); b = ri(11, 78); } while (a % 10 + b % 10 > 9 || a + b > 99); return Object.assign(intP('+', a, b, a + b, 'v'));
      } },
    { id: 'sub21', name: '두 자리 수 뺄셈 (받아내림 없음)', grade: '1학년', g: 1, sem: 2, std: '2수01-06', layout: 'e',
      gen() {
        const t = R.rng();
        if (t < .25) { const a = ri(2, 9), b = ri(1, a - 1); return subQ(a * 10, b * 10); }
        if (t < .6) { let a, b; do { a = ri(12, 99); b = ri(1, 8); } while (a % 10 < b); return subQ(a, b); }
        let a, b; do { a = ri(25, 99); b = ri(11, a - 1); } while (hasBorrow(a, b)); return intP('-', a, b, a - b, 'v');
      } },
    { id: 'blank', name: '□가 있는 덧셈식과 뺄셈식', grade: '1학년', g: 1, sem: 2, std: '2수01-09', layout: 'e',
      gen() {
        const t = R.rng();
        if (t < .25) { const a = ri(1, 9), b = ri(1, 9); return eq([a, '+', '□', '=', a + b], b, { op: '+', a, b, blank: true }); }
        if (t < .5) { const a = ri(1, 9), b = ri(1, 9); return eq(['□', '+', b, '=', a + b], a, { op: '+', a, b, blank: true }); }
        if (t < .75) { const b = ri(1, 9), c = ri(1, 9); return eq([b + c, '-', '□', '=', c], b, { op: '-', a: b + c, b, blank: true }); }
        const b = ri(1, 9), c = ri(1, 9); return eq(['□', '-', b, '=', c], b + c, { op: '-', a: b + c, b, blank: true, start: true });
      } }
  ];
  // ---------- 단계 ----------
  // grade: 원래 배우는 학년, std: 성취기준 코드
  const STAGES = [
    { id: 'add2a', g: 2, sem: 1, name: '두 자리 덧셈 (올림 없음)', grade: '2학년', std: '2수01-06', layout: 'v',
      gen() { let a, b; do { a = ri(11, 88); b = ri(10, 88); } while (hasCarry(a, b) || a + b > 99); return intP('+', a, b, a + b, 'v'); } },
    { id: 'add2b', g: 2, sem: 1, name: '두 자리 덧셈 (받아올림)', grade: '2학년', std: '2수01-06', layout: 'v',
      gen() { let a, b; do { a = ri(13, 89); b = ri(13, 89); } while (a % 10 + b % 10 < 10 || a + b > 99 && R.rng() < .6); return intP('+', a, b, a + b, 'v'); } },
    { id: 'sub2a', g: 2, sem: 1, name: '두 자리 뺄셈 (내림 없음)', grade: '2학년', std: '2수01-06', layout: 'v',
      gen() { let a, b; do { a = ri(25, 99); b = ri(11, a - 1); } while (hasBorrow(a, b)); return intP('-', a, b, a - b, 'v'); } },
    { id: 'sub2b', g: 2, sem: 1, name: '두 자리 뺄셈 (받아내림)', grade: '2학년', std: '2수01-06', layout: 'v',
      gen() { let a, b; do { a = ri(30, 98); b = ri(12, a - 1); } while (a % 10 >= b % 10); return intP('-', a, b, a - b, 'v'); } },
    { id: 'mul1', g: 2, sem: 2, name: '구구단 2·3·4·5단', grade: '2학년', std: '2수01-11', layout: 'h',
      gen() { const a = pick([2, 3, 4, 5]), b = ri(2, 9); return R.rng() < .5 ? intP('×', a, b, a * b, 'h') : intP('×', b, a, a * b, 'h'); } },
    { id: 'mul2', g: 2, sem: 2, name: '구구단 6·7·8·9단', grade: '2학년', std: '2수01-11', layout: 'h',
      gen() { const a = pick([6, 7, 8, 9]), b = ri(3, 9); return R.rng() < .5 ? intP('×', a, b, a * b, 'h') : intP('×', b, a, a * b, 'h'); } },
    { id: 'add3', g: 3, sem: 1, name: '세 자리 덧셈', grade: '3학년', std: '4수01-03', layout: 'v',
      gen() { let a, b; do { a = ri(105, 899); b = ri(105, 899); } while (!hasCarry(a, b) || a + b > 1998); return intP('+', a, b, a + b, 'v'); } },
    { id: 'sub3', g: 3, sem: 1, name: '세 자리 뺄셈', grade: '3학년', std: '4수01-03', layout: 'v',
      gen() {
        let a, b;
        do {
          a = R.rng() < .35 ? ri(2, 9) * 100 + ri(1, 9) : ri(210, 999); // 가운데 0 (예: 503)
          b = ri(101, a - 11);
        } while (!hasBorrow(a, b));
        return intP('-', a, b, a - b, 'v');
      } },
    { id: 'mul3', g: 3, sem: 1, name: '(두·세 자리) × (한 자리)', grade: '3학년', std: '4수01-04', layout: 'v',
      gen() { let a, b; do { a = R.rng() < .5 ? ri(12, 98) : ri(112, 899); b = ri(3, 9); } while ((a % 10) * b < 10); return intP('×', a, b, a * b, 'v'); } },
    { id: 'div1', g: 3, sem: 1, name: '나눗셈과 구구단', grade: '3학년', std: '4수01-05', layout: 'h',
      gen() { const d = ri(2, 9), q = ri(2, 9); return { op: '÷', a: d * q, b: d, kind: 'int', ans: q, layout: 'h' }; } },
    { id: 'div2', g: 3, sem: 2, name: '(두·세 자리) ÷ (한 자리)', grade: '3학년', std: '4수01-06', layout: 'v',
      gen() { const d = ri(3, 9); const q = R.rng() < .55 ? ri(11, 32) : ri(34, 160); const r = ri(0, d - 1); return { op: '÷', a: d * q + r, b: d, kind: 'qr', ans: { q, r }, layout: 'v' }; } },
    { id: 'mul4', g: 3, sem: 2, name: '(두 자리) × (두 자리)', grade: '3학년', std: '4수01-04', layout: 'v',
      gen() { let a, b; do { a = ri(12, 98); b = ri(12, 98); } while (a % 10 === 0 || b % 10 === 0); return intP('×', a, b, a * b, 'v'); } },
    { id: 'mul5', g: 4, sem: 1, name: '(세 자리) × (두 자리)', grade: '4학년', std: '4수01-04', layout: 'v',
      gen() { let a, b; do { a = ri(102, 899); b = ri(12, 89); } while (b % 10 === 0); return intP('×', a, b, a * b, 'v'); } },
    { id: 'div3', g: 4, sem: 1, name: '÷ (두 자리), 몫이 한 자리', grade: '4학년', std: '4수01-07', layout: 'v',
      gen() { let d, q, r; do { d = ri(12, 89); q = ri(2, 9); r = ri(0, d - 1); } while (d * q + r > 999); return { op: '÷', a: d * q + r, b: d, kind: 'qr', ans: { q, r }, layout: 'v' }; } },
    { id: 'div4', g: 4, sem: 1, name: '(세 자리) ÷ (두 자리), 몫이 두 자리', grade: '4학년', std: '4수01-07', layout: 'v',
      gen() { let d, q, r; do { d = ri(12, 45); q = ri(11, 60); r = ri(0, d - 1); } while (d * q + r > 999); return { op: '÷', a: d * q + r, b: d, kind: 'qr', ans: { q, r }, layout: 'v' }; } },
    { id: 'frac1', g: 4, sem: 2, name: '분모가 같은 분수 덧셈·뺄셈', grade: '4학년', std: '4수01-15', layout: 'f',
      gen() {
        const d = ri(4, 12); let x = ri(1, d - 1), y = ri(1, d - 1);
        if (R.rng() < .5) { return { op: '+', a: { w: 0, n: x }, b: { w: 0, n: y }, den: d, kind: 'frac', ans: norm(x + y, d), layout: 'f' }; }
        if (x === y) x = Math.min(d - 1, x + 1), y = Math.max(1, y - 1);
        if (x < y) [x, y] = [y, x];
        if (x === y) { x = d - 1; y = 1; }
        return { op: '-', a: { w: 0, n: x }, b: { w: 0, n: y }, den: d, kind: 'frac', ans: norm(x - y, d), layout: 'f' };
      } },
    { id: 'frac2', g: 4, sem: 2, name: '대분수 덧셈·뺄셈', grade: '4학년', std: '4수01-15', layout: 'f',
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
    { id: 'dec1', g: 4, sem: 2, name: '소수 한 자리 덧셈·뺄셈', grade: '4학년', std: '4수01-16', layout: 'v',
      gen() {
        let a, b; // 1/10 단위 정수
        do { a = ri(12, 89); b = ri(11, 79); } while (a % 10 === 0 || b % 10 === 0 || (R.rng() < .6 && a % 10 + b % 10 < 10));
        if (R.rng() < .5) return decP('+', a, 1, b, 1);
        if (a < b) [a, b] = [b, a]; if (a === b) a += 7;
        return decP('-', a, 1, b, 1);
      } },
    { id: 'dec2', g: 4, sem: 2, name: '소수 두 자리 덧셈·뺄셈', grade: '4학년', std: '4수01-16', layout: 'v',
      gen() {
        // 자릿수가 다른 소수도 섞는다 (예: 1.5 + 0.27, 3 - 0.45)
        const pa = pick([2, 2, 1, 0]), pb = pa === 2 ? pick([2, 1]) : 2;
        let a = scaleRand(pa), b = scaleRand(pb);
        const A = a * 10 ** (2 - pa), B = b * 10 ** (2 - pb);
        if (R.rng() < .5) return decP('+', a, pa, b, pb);
        if (A <= B) return decP('-', b + (A === B ? 1 : 0), pb, a, pa);
        return decP('-', a, pa, b, pb);
      } },
    // ---------- 5학년 ----------
    { id: 'mix', g: 5, sem: 1, name: '자연수의 혼합 계산', grade: '5학년', std: '5-6 혼합', layout: 'h',
      gen() {
        const t = ri(0, 4); let e, v;
        if (t === 0) { const a = ri(10, 60), b = ri(2, 9), c = ri(2, 9); e = a + ' + ' + b + ' × ' + c; v = a + b * c; }
        else if (t === 1) { const b = ri(2, 9), q = ri(2, 12), a = ri(b * q + 1, b * q + 50); e = a + ' − ' + b * q + ' ÷ ' + b; v = a - q; }
        else if (t === 2) { const a = ri(3, 15), b = ri(2, 12), c = ri(2, 9); e = '(' + a + ' + ' + b + ') × ' + c; v = (a + b) * c; }
        else if (t === 3) { const c = ri(2, 9), q = ri(2, 9), b = ri(2, 20), a = c * q + b; e = '(' + a + ' − ' + b + ') ÷ ' + c; v = q; }
        else { const a = ri(2, 9), b = ri(2, 9), d = ri(2, 6), q = ri(2, 9), c = d * q; e = a + ' × ' + b + ' + ' + c + ' ÷ ' + d; v = a * b + q; }
        return { op: '', a: 0, b: 0, expr: e, kind: 'int', ans: v, layout: 'h' };
      } },
    { id: 'gcdlcm', g: 5, sem: 1, name: '최대공약수와 최소공배수', grade: '5학년', std: '5-6 약배', layout: 'h',
      gen() {
        const k = ri(2, 9); let x, y; do { x = ri(2, 9); y = ri(2, 9); } while (x === y || gcd(x, y) !== 1);
        const a = k * x, b = k * y;
        return R.rng() < .5 ? { op: '', a, b, expr: a + wa(a) + ' ' + b + '의 최대공약수', kind: 'int', ans: gcd(a, b), layout: 'h' }
          : { op: '', a, b, expr: a + wa(a) + ' ' + b + '의 최소공배수', kind: 'int', ans: lcm(a, b), layout: 'h' };
      } },
    { id: 'reduce', g: 5, sem: 1, name: '약분해서 기약분수로', grade: '5학년', std: '5-6 약통', layout: 'f',
      gen() { const f = properF(9), k = ri(2, 6); const a = { w: 0, n: f.n * k, d: f.d * k }; return { op: '약분', a, b: null, kind: 'frac', ans: fr(f.n, f.d), simplest: true, layout: 'f' }; } },
    { id: 'fracad', g: 5, sem: 1, name: '분모가 다른 분수 덧셈·뺄셈', grade: '5학년', std: '5-6 분덧', layout: 'f',
      gen() {
        let a, b; do { a = properF(8); b = properF(8); } while (a.d === b.d || a.n * b.d === b.n * a.d);
        if (R.rng() < .25) { a.w = ri(1, 3); b.w = ri(0, a.w - 1); }
        const A = imp(a) * b.d, B = imp(b) * a.d, D = a.d * b.d;
        if (R.rng() < .5) return fracP('+', a, b, A + B, D);
        return A > B ? fracP('-', a, b, A - B, D) : fracP('-', b, a, B - A, D);
      } },
    { id: 'fracmul', g: 5, sem: 2, name: '분수의 곱셈', grade: '5학년', std: '5-6 분곱', layout: 'f',
      gen() {
        const t = ri(0, 2);
        if (t === 0) { const a = properF(9), k = ri(2, 9); const b = { w: k, n: 0, d: 1 }; return R.rng() < .5 ? fracP('×', a, b, a.n * k, a.d) : fracP('×', b, a, a.n * k, a.d); }
        const a = properF(9), b = properF(9);
        if (t === 2) a.w = ri(1, 2);
        return fracP('×', a, b, imp(a) * b.n, a.d * b.d);
      } },
    { id: 'decmul', g: 5, sem: 2, name: '소수의 곱셈', grade: '5학년', std: '5-6 소곱', layout: 'h',
      gen() {
        if (R.rng() < .5) { const a = ri(11, 99), k = ri(2, 9); return { op: '×', a: { v: a, p: 1 }, b: { v: k, p: 0 }, kind: 'dec', ans: a * k * 10, layout: 'h' }; }
        let a, b; do { a = ri(2, 39); b = ri(2, 39); } while (a % 10 === 0 || b % 10 === 0);
        return { op: '×', a: { v: a, p: 1 }, b: { v: b, p: 1 }, kind: 'dec', ans: a * b, layout: 'h' };
      } },
    // ---------- 6학년 ----------
    { id: 'fracdiv1', g: 6, sem: 1, name: '(분수) ÷ (자연수)', grade: '6학년', std: '5-6 분나', layout: 'f',
      gen() { const a = properF(9), k = ri(2, 6); if (R.rng() < .3) a.w = 1; return fracP('÷', a, { w: k, n: 0, d: 1 }, imp(a), a.d * k); } },
    { id: 'decdiv1', g: 6, sem: 1, name: '(소수) ÷ (자연수)', grade: '6학년', std: '5-6 소나', layout: 'h',
      gen() { let k, q; do { k = ri(2, 9); q = ri(11, 99); } while ((q * k) % 10 === 0); return { op: '÷', a: { v: q * k, p: 1 }, b: { v: k, p: 0 }, kind: 'dec', ans: q * 10, layout: 'h' }; } },
    { id: 'fracdiv2', g: 6, sem: 2, name: '(분수) ÷ (분수)', grade: '6학년', std: '5-6 분나', layout: 'f',
      gen() { const a = properF(9), b = properF(9); if (R.rng() < .25) a.w = ri(1, 2); return fracP('÷', a, b, imp(a) * b.d, a.d * b.n); } },
    { id: 'decdiv2', g: 6, sem: 2, name: '(소수) ÷ (소수)', grade: '6학년', std: '5-6 소나', layout: 'h',
      gen() { const b = ri(2, 9), q = ri(2, 30); const pb = 1; return { op: '÷', a: { v: b * q, p: 1 }, b: { v: b, p: pb }, kind: 'dec', ans: q * 100, layout: 'h' }; } }
  ];
  function scaleRand(p) { return p === 0 ? ri(2, 9) : p === 1 ? ri(11, 89) : ri(105, 899); }
  function norm(total, d) { return { w: Math.floor(total / d), n: total % d, d }; }
  // 소수: 값 = v / 10^p. 정답은 100분의 1 단위 정수
  function decP(op, va, pa, vb, pb) {
    const A = va * 10 ** (2 - pa), B = vb * 10 ** (2 - pb);
    return { op, a: { v: va, p: pa }, b: { v: vb, p: pb }, kind: 'dec', ans: op === '+' ? A + B : A - B, layout: 'v' };
  }
  STAGES.unshift(...STAGES1);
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
  function fracStr(f, d) { d = f.d || d; return ((f.w ? f.w + ' ' : '') + (f.n ? f.n + '/' + d : (f.w ? '' : '0'))).trim(); }
  function questionText(p) {
    if (p.layout === 'e') return p.tok.join(' ');
    if (p.layout === 'bond') return p.blank === 0 ? J(p.parts[0], '과') + ' ' + J(p.parts[1], '을') + ' 모으면 □' : J(p.whole, '은') + ' ' + (p.blank === 1 ? '□와 ' + J(p.parts[1], '로') : J(p.parts[0], '과') + ' □로') + ' 가를 수 있어요';
    if (p.expr) return p.expr;
    if (p.kind === 'frac') return p.b ? fracStr(p.a, p.den) + ' ' + p.op + ' ' + fracStr(p.b, p.den) : fracStr(p.a, p.den) + ' 약분';
    if (p.kind === 'dec') return decStr(p.a) + ' ' + p.op + ' ' + decStr(p.b);
    return p.a + ' ' + p.op + ' ' + p.b;
  }
  // 숫자 뒤 조사: 끝소리(영 일 이 삼 사 오 육 칠 팔 구, 십 백)에 맞춰 과/와, 을/를, 은/는, 으로/로
  function J(n, j) {
    const d = n % 10, last = d === 0 ? (n === 0 ? 'ㅇ' : n % 100 === 0 ? 'ㄱ' : 'ㅂ') : 'ㅇㄹㅣㅁㅏㅗㄱㄹㄹㅜ'[d];
    const vowel = 'ㅣㅏㅗㅜ'.includes(last), rieul = last === 'ㄹ';
    if (j === '과') return n + (vowel ? '와' : '과');
    if (j === '을') return n + (vowel ? '를' : '을');
    if (j === '은') return n + (vowel ? '는' : '은');
    return n + (vowel || rieul ? '로' : '으로');
  }
  function solvedText(p) { // 답을 채운 식
    if (p.layout === 'e') return p.tok.map(t => t === '□' ? p.ans : t).join(' ');
    if (p.layout === 'bond') return p.blank === 0 ? J(p.parts[0], '과') + ' ' + J(p.parts[1], '을') + ' 모으면 ' + p.whole : J(p.whole, '은') + ' ' + J(p.parts[0], '과') + ' ' + J(p.parts[1], '로') + ' 가를 수 있어요';
    return questionText(p) + ' = ' + answerText(p);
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
      if (p.simplest && (r.n || 0) > 0 && (gcd(r.n, r.d) !== 1 || r.n >= r.d)) return false; // 기약분수(대분수)로
      return ((r.w || 0) * r.d + (r.n || 0)) * p.ans.d === (p.ans.w * p.ans.d + p.ans.n) * r.d;
    }
    if (p.kind === 'dec') { const h = parseDec(r.s); return typeof h === 'number' && h === p.ans; }
    return false;
  }

  // ---------- 오답 유형 ----------
  const TAGS = {
    count: { label: '하나 차이로 셌어요', tip: '손가락이나 당근 그림으로 하나씩 천천히 세어 봐요.' },
    opmix: { label: '더하기와 빼기를 바꿨어요', tip: '기호를 먼저 봐요. +는 모으기, -는 덜어 내기예요.' },
    ten: { label: '10 만들기 실수', tip: '10은 1과 9, 2와 8, 3과 7, 4와 6, 5와 5로 가를 수 있어요.' },
    reverse: { label: '□ 자리를 헷갈렸어요', tip: '□에 넣은 수를 식에 넣어 보고 맞는지 확인해요.' },
    bond: { label: '모으기·가르기 실수', tip: '두 수를 모으면 큰 수가 되고, 큰 수에서 한쪽을 빼면 다른 쪽이 나와요.' },
    carry: { label: '받아올림을 빠뜨렸어요', tip: '같은 자리끼리 더해서 10이 넘으면, 윗자리에 1을 작게 적고 꼭 같이 더해요.' },
    borrow: { label: '받아내림 실수', tip: '위의 수가 더 작으면 바로 윗자리에서 10을 빌려 와요. 빌려준 자리는 1 작아져요.' },
    fact: { label: '구구단 실수', tip: '헷갈린 곱셈구구를 한 번 소리 내어 외워 봐요.' },
    place: { label: '자리 맞추기 실수', tip: '곱셈은 십의 자리를 곱한 값을 한 칸 왼쪽에, 소수는 소수점끼리 맞춰 써요.' },
    remainder: { label: '나머지가 나누는 수보다 커요', tip: '나머지는 항상 나누는 수보다 작아야 해요. 몫을 1 크게 해 봐요.' },
    quotient: { label: '몫 어림 실수', tip: '나누는 수 × 몫이 나누어지는 수를 넘지 않는지 곱해서 확인해요.' },
    denom: { label: '분모끼리 계산했어요', tip: '분모가 같으면 분모는 그대로! 분자끼리만 더하거나 빼요.' },
    mixed: { label: '대분수 받아내림 실수', tip: '분자끼리 뺄 수 없으면 자연수 1을 분수(예: 5/5)로 바꿔서 빌려 와요.' },
    simplify: { label: '약분을 덜 했어요', tip: '값은 맞아요! 분자와 분모를 같은 수로 더 나눌 수 없을 때까지 약분하고, 가분수는 대분수로 바꿔요.' },
    order: { label: '계산 순서 실수', tip: '괄호 안 먼저, 그다음 곱셈·나눗셈, 마지막에 덧셈·뺄셈이에요.' },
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
    if (p.layout === 'bond' || p.layout === 'e') {
      const v = r.v; if (typeof v !== 'number') return 'slip';
      const d = Math.abs(v - p.ans);
      if (p.layout === 'bond') {
        if (p.blank && v === p.whole + p.parts[p.blank === 1 ? 1 : 0]) return 'bond';
        if (p.whole === 10 && d) return 'ten';
        return d === 1 ? 'count' : 'bond';
      }
      if (p.blank) { // □ 문제: 보이는 수끼리 계산해 버린 경우
        const shown = p.tok.filter(t => typeof t === 'number');
        if (v === shown[0] + shown[1] || v === Math.abs(shown[0] - shown[1]) && v !== p.ans) return 'reverse';
        if (p.a + p.b === 10 || p.a === 10) return d === 1 ? 'count' : 'ten';
        return d === 1 ? 'count' : 'reverse';
      }
      if (p.op === '+3' || p.op === '-3') { if (p.ten && d) return 'ten'; return d === 1 ? 'count' : 'slip'; }
      if (p.op === '+' && p.a % 10 + p.b % 10 >= 10 && v === addNoCarry(p.a, p.b)) return 'carry';
      if (p.op === '+' && v === Math.abs(p.a - p.b) && v !== p.ans) return 'opmix';
      if (p.op === '-' && v === p.a + p.b && v !== p.ans) return 'opmix';
      if (d === 1) return 'count';
      if (d === 10 || (p.op === '+' && v === addNoCarry(p.a, p.b))) return p.op === '+' ? 'carry' : 'borrow';
      if (p.op === '-' && v === subAbsDigits(p.a, p.b)) return 'borrow';
      return 'slip';
    }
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
      if (p.expr && /[×÷]/.test(p.expr) && /[+−]/.test(p.expr)) return 'order';
      if (p.expr) return 'slip';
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
    if (p.kind === 'frac' && p.simplest) {
      if (r.d && (r.n || 0) > 0 && ((r.w || 0) * r.d + r.n) * p.ans.d === (p.ans.w * p.ans.d + p.ans.n) * r.d) return 'simplify';
      return 'slip';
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
    if (p.kind === 'dec' && (p.op === '×' || p.op === '÷')) { const h = parseDec(r.s); return typeof h === 'number' && (h * 10 === p.ans || h === p.ans * 10 || h * 100 === p.ans || h === p.ans * 100) ? 'place' : 'slip'; }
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

  const api = { gcd, solvedText, STAGES, STAGE, STD, TAGS, generate, isCorrect, classify, questionText, answerText, decStr, hundredthsStr, parseDec, makeRng, R, digits };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Engine = api;
})(this);
