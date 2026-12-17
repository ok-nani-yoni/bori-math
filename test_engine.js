const E=require('./engine.js');
let bad=0;
const frac=(f,d)=>f.w*d+f.n;
for(const st of E.STAGES.filter(s=>s.g<=4)){
  const seen=new Set();
  for(let i=0;i<3000;i++){
    const p=E.generate(st.id);
    // 독립 재계산
    let ok=true;
    if(p.kind==='int'){const v={'+':p.a+p.b,'-':p.a-p.b,'×':p.a*p.b,'÷':p.a/p.b}[p.op]; ok=v===p.ans&&Number.isInteger(v)&&v>=0;}
    if(p.kind==='qr'){ok=p.ans.q*p.b+p.ans.r===p.a&&p.ans.r<p.b&&p.ans.r>=0&&p.ans.q>0;}
    if(p.kind==='frac'){const A=frac(p.a,p.den),B=frac(p.b,p.den);const v=p.op==='+'?A+B:A-B;ok=v===p.ans.w*p.den+p.ans.n&&v>0&&p.ans.n<p.den&&p.a.n<p.den&&p.b.n<p.den;}
    if(p.kind==='dec'){const A=Math.round(parseFloat(E.decStr(p.a))*100),B=Math.round(parseFloat(E.decStr(p.b))*100);const v=p.op==='+'?A+B:A-B;ok=v===p.ans&&v>0;}
    // 정답 입력은 맞다고 채점되는가
    let r; if(p.kind==='int')r={v:p.ans}; if(p.kind==='qr')r={q:p.ans.q,r:p.ans.r}; if(p.kind==='frac')r={w:p.ans.w,n:p.ans.n,d:p.ans.d}; if(p.kind==='dec')r={s:E.hundredthsStr(p.ans)};
    if(!E.isCorrect(p,r)||E.classify(p,r)!==null)ok=false;
    if(!ok){bad++; if(bad<10)console.log('BAD',st.id,JSON.stringify(p));}
    seen.add(E.questionText(p));
  }
  const ex=E.generate(st.id);
  console.log(st.id.padEnd(6),('서로다른 '+seen.size).padEnd(10), E.questionText(ex),'=',E.answerText(ex));
}
console.log('bad',bad);
// 오답 분류 샘플
const T=(p,r)=>console.log(E.questionText(p),JSON.stringify(r),'→',E.classify(p,r));
T({op:'+',a:47,b:38,kind:'int',ans:85},{v:75});
T({op:'-',a:52,b:27,kind:'int',ans:25},{v:35});
T({op:'×',a:7,b:8,kind:'int',ans:56},{v:54});
T({op:'×',a:234,b:56,kind:'int',ans:13104},{v:234*6+234*5});
T({op:'÷',a:47,b:5,kind:'qr',ans:{q:9,r:2}},{q:8,r:7});
T({op:'+',a:{w:0,n:2},b:{w:0,n:3},den:7,kind:'frac',ans:{w:0,n:5,d:7}},{w:0,n:5,d:14});
T({op:'-',a:{w:4,n:1},b:{w:1,n:3},den:5,kind:'frac',ans:{w:2,n:3,d:5}},{w:3,n:2,d:5});
T({op:'+',a:{v:15,p:1},b:{v:27,p:2},kind:'dec',ans:177},{s:'0.42'});
T({op:'+',a:{w:0,n:5},b:{w:0,n:4},den:7,kind:'frac',ans:{w:1,n:2,d:7}},{w:0,n:9,d:7});
