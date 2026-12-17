// 5·6학년 단계 독립 검산: 분수는 유리수로, 소수는 100분의 1 단위 정수로 다시 계산
const E = require('./engine.js');
const g = E.gcd; let bad = 0;
const val = f => [ (f.w || 0) * (f.d || 1) + (f.n || 0), f.d || 1 ];
function evalExpr(e) { return Function('return ' + e.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'))(); }
for (const st of E.STAGES.filter(s => s.g >= 5)) {
  const seen = new Set();
  for (let i = 0; i < 3000; i++) {
    const p = E.generate(st.id); let ok = true, r;
    if (p.expr && /[×÷+−(]/.test(p.expr)) ok = evalExpr(p.expr) === p.ans && Number.isInteger(p.ans) && p.ans > 0;
    if (p.expr && /최대공약수/.test(p.expr)) ok = g(p.a, p.b) === p.ans;
    if (p.expr && /최소공배수/.test(p.expr)) ok = p.a * p.b / g(p.a, p.b) === p.ans;
    if (p.kind === 'frac') {
      const [an, ad] = val(p.a); let n, d;
      if (!p.b) { n = an; d = ad; } else { const [bn, bd] = val(p.b);
        if (p.op === '+') { n = an * bd + bn * ad; d = ad * bd; } else if (p.op === '-') { n = an * bd - bn * ad; d = ad * bd; }
        else if (p.op === '×') { n = an * bn; d = ad * bd; } else { n = an * bd; d = ad * bn; } }
      const A = p.ans; ok = n > 0 && (A.w * A.d + A.n) * d === n * A.d && (A.n === 0 || (g(A.n, A.d) === 1 && A.n < A.d));
      r = { w: A.w, n: A.n, d: A.d };
      // 약분 안 한 답은 틀림 + simplify 분류
      if (A.n > 0) { const r2 = { w: A.w, n: A.n * 2, d: A.d * 2 }; if (E.isCorrect(p, r2) || E.classify(p, r2) !== 'simplify') ok = false; }
    }
    if (p.kind === 'dec') { const a = parseFloat(E.decStr(p.a)), b = parseFloat(E.decStr(p.b)); const v = p.op === '×' ? a * b : a / b; ok = Math.round(v * 100) === p.ans && Math.abs(v * 100 - p.ans) < 1e-6; r = { s: E.hundredthsStr(p.ans) }; }
    if (p.kind === 'int') r = { v: p.ans };
    if (!E.isCorrect(p, r) || E.classify(p, r) !== null) ok = false;
    if (!ok) { bad++; if (bad < 10) console.log('BAD', st.id, JSON.stringify(p)); }
    seen.add(E.questionText(p));
  }
  const ex = E.generate(st.id); console.log(st.id.padEnd(9), String(seen.size).padEnd(6), E.questionText(ex), '=', E.answerText(ex));
}
console.log('bad', bad);
