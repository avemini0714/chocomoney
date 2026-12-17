"use strict";
function exampleRows(current,offset){
  var titles = ["달빛을 걷는 시간", "여름의 끝에서", "마지막 도서관", "오늘도 고양이와"];
  var sources = ["리디", "카카오페이지", "네이버 시리즈", "교보문고"];
  var sample = [135, 177, 154, 216, 193, 254].flatMap((a, i) => [102, 76, 48, 28].map((b, j) => ({ m: offset(current, i - 5), t: titles[j], platform:sources[j],s:["달빛출판사","구름스튜디오","달빛출판사","구름스튜디오"][j], n: Math.round(a * b / 254 * 100) * 100, f: "예시 정산서.xlsx" })));
  sample.push({ s: "봄날출판사", t: "숲의 편지", n: 18e3, m: offset(current, -1), f: "이월 예시.xlsx" }, { s: "봄날출판사", t: "파란 우체통", n: 12e3, m: current, f: "이월 예시.xlsx" });
  sample.forEach((r) => r.kind = [titles[1], titles[3], "파란 우체통"].includes(r.t) ? "웹툰" : "웹소설");
  return sample;
}
  function cover(i) {
    return `<svg class=book viewBox="0 0 34 45" style="background:${["var(--cover1)", "var(--cover2)", "var(--cover3)", "var(--cover4)"][i % 4]}"><circle cx="${i % 2 ? 11 : 23}" cy="14" r="6" fill="#ffe5ad"/><path d="M0 33Q14 ${i % 2 ? 12 : 23} 34 30V45H0" fill="#ffffff59"/><path d="M0 39Q18 37 34 24V45H0" fill="#132f42a6"/><path stroke="#fff9" d="M6 5H28M12 40H24"/></svg>`;
  }

// The public preview uses only fictional records and never opens the account store.
function showExample(target){
  const today=new Date();
  const month=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");
  const rows=exampleRows(month(today),(_,i)=>month(new Date(today.getFullYear(),today.getMonth()+i,1)));
  const months=[...new Set(rows.map(r=>r.m))];
  const paid=rows.filter(r=>r.platform);
  const sum=list=>list.reduce((n,r)=>n+r.n,0);
  const won=n=>n.toLocaleString("ko-KR")+"원";
  const totals=months.map(m=>sum(paid.filter(r=>r.m===m)));
  const max=Math.max(...totals);
  target.innerHTML=`<section class=exampleIncome>
    <div class=row><h3>월별 수입</h3><small>막대를 눌러 월별로 확인해 보세요</small></div>
    <div class=exampleChart>${months.map((m,i)=>`<button type=button aria-label="${m} 수입 ${won(totals[i])}" aria-pressed=false>
      <span>${(totals[i]/10000).toFixed(0)}만</span><i style="height:${totals[i]/max*90}px"></i>${Number(m.slice(5))}월</button>`).join("")}</div>
    </section><div id=exampleDetails aria-live=polite></div>`;
  const buttons=target.querySelectorAll("button");
  function select(i){
    buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
    const m=months[i],year=m.slice(0,4),list=paid.filter(r=>r.m===m);
    const held=sum(rows.filter(r=>!r.platform&&r.m<=m));
    target.querySelector("#exampleDetails").innerHTML=`
      <section class=exampleNumbers><div>${Number(m.slice(5))}월 수입<b>${won(totals[i])}</b></div>
      <div>${year}년 총수입<b>${won(sum(paid.filter(r=>r.m.startsWith(year))))}</b></div></section>
      <section><h3>작품별 수입</h3>${list.map((r,j)=>`<div class="item flex">${cover(j)}<div><b>${r.t}</b><br><small>${r.kind} · ${r.platform}</small></div><b class=right>${won(r.n)}</b></div>`).join("")}</section>
      <section><h3>출판사별 정산</h3>${[...new Set(list.map(r=>r.s))].map(s=>{
        const group=list.filter(r=>r.s===s);
        return `<div class=item><b>${s}</b>${group.map(r=>`<div class=row><small>${r.platform}</small><small>${won(r.n)}</small></div>`).join("")}<div class=row>입금액<b>${won(sum(group))}</b></div></div>`;
      }).join("")}${held?`<div class=item><b>이월된 출판사 보관액</b><div class=row>봄날출판사<b>${won(held)}</b></div></div>`:""}</section>`;
  }
  buttons.forEach((b,i)=>b.onclick=()=>select(i));
  select(months.length-1);
}
