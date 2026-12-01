import{A as e,_ as t,c as n,n as r,v as i}from"./client-CT6S7UNI.js";import{A as a,D as o,F as ee,J as s,M as te,Mt as c,Y as ne,c as l,dt as u,g as re,h as d,it as f,l as p,m,nt as h,o as g,r as _,s as v,u as y}from"./runtime-core.esm-bundler-Dhk7EoYY.js";import{t as ie}from"./auth-CdWREXl0.js";import{t as b}from"./button-Ik5BKO1o.js";import{n as x}from"./media-7Pr6NmV1.js";import{d as ae,r as oe}from"./index-CLPinPTl.js";import{t as S}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{t as C}from"./select-BPsG1Gcf.js";import{t as w}from"./datepicker-7DIdVA9v.js";import{n as se,t as T}from"./column-DDtB6afG.js";import{i as ce}from"./complexes-Dq7JX2y2.js";import{n as le}from"./useNotify-ClbE6f4L.js";import{i as ue,t as de}from"./FilterBar-BNjMOxWS.js";import{t as fe}from"./PageHeader-BJdmWiHI.js";import{t as E}from"./receiptPrintLayout-BPwdI1CP.js";import{i as pe,r as me}from"./expenses-BYqSPra8.js";function D(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function O(e){let n=e.expense,r=D(e.complexName||`المجمع`),a=e.logoUrl?D(e.logoUrl.startsWith(`http`)||e.logoUrl.startsWith(`data:`)?e.logoUrl:x(e.logoUrl)||e.logoUrl):``;return`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8"/>
<title>مصروف — ${D(n.categoryName)}</title>
<style>
  @page { size: A5 portrait; margin: 10mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 16px; color: #0f172a;
    font-family: Tahoma, 'Segoe UI', Arial, sans-serif; font-size: 13px;
  }
  .head {
    display: flex; align-items: center; justify-content: space-between;
    gap: 12px; border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 14px;
  }
  .logo { max-height: 54px; max-width: 120px; }
  .title { text-align: center; flex: 1; }
  .title h1 { margin: 0; font-size: 18px; }
  .title p { margin: 4px 0 0; color: #64748b; font-size: 12px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 16px; }
  .field span { display: block; color: #64748b; font-size: 11px; }
  .field strong { font-size: 14px; }
  .amount {
    margin-top: 16px; padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px;
    text-align: center; background: #f8fafc;
  }
  .amount strong { font-size: 22px; color: #0f766e; }
  .notes { margin-top: 14px; color: #334155; }
  .foot { margin-top: 28px; display: flex; justify-content: space-between; color: #64748b; font-size: 11px; }
  .no-print { display: flex; gap: 8px; justify-content: center; margin-bottom: 12px; }
  .no-print button {
    border: 0; background: #0f766e; color: #fff; font-weight: 700;
    padding: 8px 16px; border-radius: 6px; cursor: pointer; font: inherit;
  }
  @media print { .no-print { display: none; } }
</style>
</head>
<body>
  <div class="no-print"><button onclick="window.print()">طباعة</button></div>
  <header class="head">
    ${a?`<img class="logo" src="${a}" alt="شعار"/>`:`<div></div>`}
    <div class="title">
      <h1>${D(n.categoryName)}</h1>
      <p>${r} — سند مصروف</p>
    </div>
    <div></div>
  </header>
  <div class="grid">
    <div class="field"><span>رقم المستند</span><strong>${D(n.documentNumber||`—`)}</strong></div>
    <div class="field"><span>تاريخ الصرف</span><strong>${D(t(n.expenseDate))}</strong></div>
    <div class="field"><span>جهة الصرف</span><strong>${D(n.payee||`—`)}</strong></div>
    <div class="field"><span>اسم المصروف</span><strong>${D(n.categoryName)}</strong></div>
  </div>
  <div class="amount">
    <span>المبلغ</span>
    <div><strong>${D(i(n.amount))}</strong></div>
  </div>
  ${n.notes?`<div class="notes"><strong>ملاحظات:</strong> ${D(n.notes)}</div>`:``}
  <footer class="foot">
    <span>تاريخ الإنشاء: ${D(t(n.createdAt))}</span>
    <span>التوقيع / الختم</span>
  </footer>
</body>
</html>`}function he(e){return!!E(O(e))}var ge={class:`page`},_e={class:`data-panel`,style:{"margin-bottom":`1rem`}},k={class:`stats-grid`},A={class:`stat-card`},j={class:`stat-card`},M={class:`stat-card`},N={class:`category-cards`},P=[`onClick`],F={class:`category-meta`},I={class:`category-meta`},ve={key:0,class:`empty-box`},ye={class:`stats-grid detail-kpis`},be={class:`stat-card`},xe={class:`stat-card`},Se={class:`stat-card`},Ce={class:`data-panel`},we=[`href`],Te={key:1},Ee={class:`form-grid single`},De={key:0,class:`field`},Oe={class:`field`},ke={class:`field`},L={class:`field`},Ae={class:`field`},je={class:`field`},Me={class:`field`},Ne={class:`dialog-actions`},R=S(re({__name:`ExpensesReportsView`,setup(re){let S=ie(),E=le(),D=f([]),O=f([]),R=f(!1),z=f(!1),B=f(null),V=f(``),H=f(`latest`),U=new Date,W=h({complexId:S.scopedComplexId||null,categoryId:null,payee:``,fromDate:null,toDate:null,month:U.getMonth()+1,year:U.getFullYear()}),G=h({...W}),Pe=g(()=>n(D.value,e=>e.nameAr||e.name||e.id)),Fe=g(()=>O.value.map(e=>({label:e.name,value:e.id}))),Ie=g(()=>{let e=new Date().getFullYear();return Array.from({length:6},(t,n)=>({value:e-n,label:String(e-n)}))}),K=g(()=>B.value?.kpis),q=g(()=>B.value?.categorySummaries??[]),Le=g(()=>ue(B.value?.rows??[],H.value,[`createdAt`,`expenseDate`,`date`])),J=f(null),Y=g(()=>{let e=Le.value;return J.value?e.filter(e=>e.categoryId===J.value.id):e}),X=g(()=>J.value&&q.value.find(e=>e.categoryId===J.value.id)||null),Re=g(()=>{let e=W.complexId;if(!e)return null;let t=D.value.find(t=>t.id===e);return t?.nameAr||t?.name||null}),ze=g(()=>{let e=W.complexId;return e&&D.value.find(t=>t.id===e)?.logoUrl||null}),Z=g(()=>{let e=0;return W.categoryId&&e++,W.payee.trim()&&e++,(W.fromDate||W.toDate)&&e++,(W.month||W.year)&&e++,e});async function Q(e){if(!e){O.value=[];return}O.value=await me({complexId:e})}async function $(){R.value=!0;try{B.value=await pe({complexId:W.complexId||void 0,categoryId:W.categoryId||void 0,payee:W.payee.trim()||void 0,fromDate:W.fromDate?W.fromDate.toISOString():void 0,toDate:W.toDate?W.toDate.toISOString():void 0,month:W.fromDate||W.toDate?void 0:W.month,year:W.fromDate||W.toDate?void 0:W.year,search:V.value.trim()||void 0})}catch(e){E.error(r(e))}finally{R.value=!1}}function Be(){Object.assign(G,W),z.value=!0}async function Ve(){let e=G.complexId!==W.complexId;Object.assign(W,{...G,payee:G.payee}),z.value=!1,e&&await Q(W.complexId),await $()}function He(e){J.value={id:e.categoryId,name:e.categoryName}}function Ue(){J.value=null}function We(e){he({expense:e,complexName:Re.value,logoUrl:ze.value})||E.warning(`اسمح بالنوافذ المنبثقة للطباعة`)}function Ge(){if(!Y.value.length){E.warning(`لا توجد بيانات للتصدير`);return}let e=[`رقم المستند`,`اسم المصروف`,`المبلغ`,`جهة الصرف`,`تاريخ الصرف`,`المرفقات`,`ملاحظات`],n=Y.value.map(e=>[e.documentNumber||``,e.categoryName,e.amount,e.payee,t(e.expenseDate),e.attachmentPath||``,(e.notes||``).replaceAll(`,`,` `)].join(`,`)),r=`﻿`+[e.join(`,`),...n].join(`
`),i=new Blob([r],{type:`text/csv;charset=utf-8;`}),a=URL.createObjectURL(i),o=document.createElement(`a`);o.href=a,o.download=`expenses-report-${W.month||`all`}-${W.year||`all`}.csv`,o.click(),URL.revokeObjectURL(a)}function Ke(){let e=K.value,n=q.value.map(e=>`<div class="card"><strong>${e.categoryName}</strong><div>إجمالي: ${i(e.totalAmount)}</div><div>عدد الفواتير: ${e.billsCount}</div></div>`).join(``),r=Y.value.map(e=>`<tr>
      <td>${e.documentNumber||`—`}</td>
      <td>${e.categoryName}</td>
      <td>${i(e.amount)}</td>
      <td>${e.payee}</td>
      <td>${t(e.expenseDate)}</td>
      <td>${e.notes||`—`}</td>
    </tr>`).join(``),a=`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>تقرير المصاريف</title>
  <style>
    body{font-family:Tahoma,Arial,sans-serif;padding:24px;color:#0f172a}
    h1{margin:0 0 8px;font-size:20px}
    .meta{color:#64748b;margin-bottom:16px}
    .kpis,.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:18px}
    .kpi,.card{border:1px solid #e2e8f0;border-radius:10px;padding:10px}
    table{width:100%;border-collapse:collapse;font-size:12px}
    th,td{border:1px solid #e2e8f0;padding:6px 8px;text-align:right}
    th{background:#f8fafc}
  </style></head><body>
  <h1>تقارير المصاريف والإحصائيات</h1>
  <div class="meta">الفترة حسب الفلاتر المحددة</div>
  <div class="kpis">
    <div class="kpi"><span>إجمالي المصاريف</span><strong>${i(e?.totalAmount??0)}</strong></div>
    <div class="kpi"><span>أعلى بند صرف</span><strong>${e?.topCategoryName||`—`} (${i(e?.topCategoryAmount??0)})</strong></div>
    <div class="kpi"><span>عدد العمليات</span><strong>${e?.operationsCount??0}</strong></div>
  </div>
  <div class="cards">${n}</div>
  <table><thead><tr>
    <th>رقم المستند</th><th>اسم المصروف</th><th>المبلغ</th><th>جهة الصرف</th><th>تاريخ الصرف</th><th>ملاحظات</th>
  </tr></thead><tbody>${r}</tbody></table>
  </body></html>`,o=window.open(``,`_blank`);if(!o){E.warning(`اسمح بالنوافذ المنبثقة للطباعة`);return}o.document.write(a),o.document.close(),o.focus(),setTimeout(()=>o.print(),250)}return o(async()=>{try{let e=await ce({Page:1,PageSize:200});D.value=e.items??[],W.complexId||=D.value[0]?.id||null,Object.assign(G,W),await Q(W.complexId),await $()}catch(e){E.error(r(e))}}),(n,r)=>{let o=ee(`tooltip`);return a(),y(`div`,ge,[d(fe,{title:J.value?`مصاريف: ${J.value.name}`:`تقارير المصاريف والإحصائيات`,subtitle:J.value?`تفاصيل سجلات هذا المصروف مع طباعة لكل سند`:`اضغط على كارد المصروف لعرض جدوله التفصيلي`},{actions:s(()=>[J.value?(a(),l(u(b),{key:0,label:`رجوع للكروت`,icon:`pi pi-arrow-right`,severity:`secondary`,outlined:``,onClick:Ue})):p(``,!0),d(u(b),{label:Z.value?`فلترة (${Z.value})`:`فلترة`,icon:`pi pi-filter`,severity:`secondary`,outlined:``,onClick:Be},null,8,[`label`]),d(u(b),{label:`تصدير Excel`,icon:`pi pi-file-excel`,severity:`help`,outlined:``,onClick:Ge}),J.value?p(``,!0):(a(),l(u(b),{key:1,label:`طباعة التقرير`,icon:`pi pi-print`,severity:`secondary`,outlined:``,onClick:Ke}))]),_:1},8,[`title`,`subtitle`]),v(`div`,_e,[d(de,{search:V.value,"onUpdate:search":r[0]||=e=>V.value=e,"sort-mode":H.value,"onUpdate:sortMode":r[1]||=e=>H.value=e,placeholder:`ابحث برقم المستند أو الجهة أو الاسم...`,onSearch:$},null,8,[`search`,`sort-mode`])]),J.value?(a(),y(_,{key:1},[v(`div`,ye,[v(`div`,be,[r[18]||=v(`span`,{class:`stat-label`},`اسم المصروف`,-1),v(`strong`,null,c(J.value.name),1)]),v(`div`,xe,[r[19]||=v(`span`,{class:`stat-label`},`إجمالي هذا المصروف`,-1),v(`strong`,null,c(u(i)(X.value?.totalAmount??0)),1)]),v(`div`,Se,[r[20]||=v(`span`,{class:`stat-label`},`عدد السجلات`,-1),v(`strong`,null,c(X.value?.billsCount??Y.value.length),1)])]),v(`div`,Ce,[d(u(se),{value:Y.value,loading:R.value,"data-key":`id`,paginator:``,rows:20,"rows-per-page-options":[10,20,50],"striped-rows":``,size:`small`},{empty:s(()=>[...r[21]||=[v(`div`,{class:`empty-box`},`لا توجد سجلات لهذا المصروف في الفترة المحددة`,-1)]]),default:s(()=>[d(u(T),{header:`رقم المستند`,style:{width:`120px`}},{body:s(({data:e})=>[m(c(e.documentNumber||`—`),1)]),_:1}),d(u(T),{header:`المبلغ`,style:{width:`120px`}},{body:s(({data:e})=>[m(c(u(i)(e.amount)),1)]),_:1}),d(u(T),{header:`جهة الصرف`},{body:s(({data:e})=>[m(c(e.payee),1)]),_:1}),d(u(T),{header:`تاريخ الصرف`,style:{width:`120px`}},{body:s(({data:e})=>[m(c(u(t)(e.expenseDate)),1)]),_:1}),d(u(T),{header:`المرفقات`,style:{width:`110px`}},{body:s(({data:e})=>[e.attachmentPath?(a(),y(`a`,{key:0,href:u(x)(e.attachmentPath),target:`_blank`,rel:`noopener`,class:`link`},`معاينة`,8,we)):(a(),y(`span`,Te,`—`))]),_:1}),d(u(T),{header:`ملاحظات`},{body:s(({data:e})=>[m(c(e.notes||`—`),1)]),_:1}),d(u(T),{header:`طباعة`,style:{width:`100px`}},{body:s(({data:e})=>[ne(d(u(b),{icon:`pi pi-print`,rounded:``,text:``,severity:`secondary`,onClick:t=>We(e)},null,8,[`onClick`]),[[o,`طباعة السند`,void 0,{top:!0}]])]),_:1})]),_:1},8,[`value`,`loading`])])],64)):(a(),y(_,{key:0},[v(`div`,k,[v(`div`,A,[r[12]||=v(`span`,{class:`stat-label`},`إجمالي المصاريف الكلية`,-1),v(`strong`,null,c(u(i)(K.value?.totalAmount??0)),1)]),v(`div`,j,[r[13]||=v(`span`,{class:`stat-label`},`أعلى بنود الصرف`,-1),v(`strong`,null,c(K.value?.topCategoryName||`—`),1),v(`small`,null,c(u(i)(K.value?.topCategoryAmount??0)),1)]),v(`div`,M,[r[14]||=v(`span`,{class:`stat-label`},`عدد العمليات / المستندات`,-1),v(`strong`,null,c(K.value?.operationsCount??0),1)])]),v(`section`,N,[(a(!0),y(_,null,te(q.value,e=>(a(),y(`button`,{key:e.categoryId,type:`button`,class:`category-card`,onClick:t=>He(e)},[v(`h3`,null,c(e.categoryName),1),v(`div`,F,[r[15]||=v(`span`,null,`إجمالي المصروف`,-1),v(`strong`,null,c(u(i)(e.totalAmount)),1)]),v(`div`,I,[r[16]||=v(`span`,null,`عدد الفواتير`,-1),v(`strong`,null,c(e.billsCount),1)]),r[17]||=v(`small`,{class:`card-hint`},`عرض التفاصيل ←`,-1)],8,P))),128)),q.value.length?p(``,!0):(a(),y(`div`,ve,`لا توجد تصنيفات للفترة المحددة`))])],64)),d(u(oe),{visible:z.value,"onUpdate:visible":r[11]||=e=>z.value=e,modal:``,header:`فلترة تقرير المصاريف`,style:{width:`440px`}},{footer:s(()=>[v(`div`,Ne,[d(u(b),{label:`إلغاء`,severity:`secondary`,outlined:``,onClick:r[10]||=e=>z.value=!1}),d(u(b),{label:`تطبيق`,onClick:Ve})])]),default:s(()=>[v(`div`,Ee,[u(S).canSelectComplex?(a(),y(`div`,De,[r[22]||=v(`label`,null,`المجمع`,-1),d(u(C),{modelValue:G.complexId,"onUpdate:modelValue":[r[2]||=e=>G.complexId=e,r[3]||=e=>Q(e)],options:Pe.value,"option-label":`label`,"option-value":`id`,"show-clear":``,"append-to":`body`},null,8,[`modelValue`,`options`])])):p(``,!0),v(`div`,Oe,[r[23]||=v(`label`,null,`اسم المصروف`,-1),d(u(C),{modelValue:G.categoryId,"onUpdate:modelValue":r[4]||=e=>G.categoryId=e,options:Fe.value,"option-label":`label`,"option-value":`value`,"show-clear":``,filter:``,"append-to":`body`},null,8,[`modelValue`,`options`])]),v(`div`,ke,[r[24]||=v(`label`,null,`جهة الصرف`,-1),d(u(ae),{modelValue:G.payee,"onUpdate:modelValue":r[5]||=e=>G.payee=e,placeholder:`مورد / شركة`},null,8,[`modelValue`])]),v(`div`,L,[r[25]||=v(`label`,null,`من تاريخ`,-1),d(u(w),{modelValue:G.fromDate,"onUpdate:modelValue":r[6]||=e=>G.fromDate=e,"date-format":`yy-mm-dd`,"show-icon":``,"show-clear":``,"append-to":`body`,class:`w-full`},null,8,[`modelValue`])]),v(`div`,Ae,[r[26]||=v(`label`,null,`إلى تاريخ`,-1),d(u(w),{modelValue:G.toDate,"onUpdate:modelValue":r[7]||=e=>G.toDate=e,"date-format":`yy-mm-dd`,"show-icon":``,"show-clear":``,"append-to":`body`,class:`w-full`},null,8,[`modelValue`])]),v(`div`,je,[r[27]||=v(`label`,null,`الشهر (إن لم يُحدد نطاق تاريخ)`,-1),d(u(C),{modelValue:G.month,"onUpdate:modelValue":r[8]||=e=>G.month=e,options:u(e),"option-label":`label`,"option-value":`value`,"show-clear":``,"append-to":`body`},null,8,[`modelValue`,`options`])]),v(`div`,Me,[r[28]||=v(`label`,null,`السنة`,-1),d(u(C),{modelValue:G.year,"onUpdate:modelValue":r[9]||=e=>G.year=e,options:Ie.value,"option-label":`label`,"option-value":`value`,"show-clear":``,"append-to":`body`},null,8,[`modelValue`,`options`])])])]),_:1},8,[`visible`])])}}}),[[`__scopeId`,`data-v-c186a465`]]);export{R as default};