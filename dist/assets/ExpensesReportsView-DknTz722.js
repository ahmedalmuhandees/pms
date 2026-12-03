import{A as e,_ as t,c as n,n as r,v as i}from"./client-CT6S7UNI.js";import{A as a,D as o,F as ee,J as s,M as te,Mt as c,Y as ne,c as l,dt as u,g as re,h as d,it as f,l as p,m,nt as h,o as g,r as _,s as v,u as y}from"./runtime-core.esm-bundler-Dhk7EoYY.js";import{t as ie}from"./auth-B7-khZsE.js";import{t as b}from"./button-Ik5BKO1o.js";import{n as x}from"./media-7Pr6NmV1.js";import{d as ae,r as oe}from"./index-CKybJ8uI.js";import{t as S}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{t as C}from"./select-DSRg9eRX.js";import{t as w}from"./datepicker-mWPoNU8Y.js";import{n as se,t as T}from"./column-BGI5OvoZ.js";import{i as ce}from"./complexes-Dq7JX2y2.js";import{n as le}from"./useNotify-DjjKApg-.js";import{i as ue,t as de}from"./FilterBar-BqoVUBgm.js";import{t as fe}from"./PageHeader-BJdmWiHI.js";import{t as E}from"./receiptPrintLayout-BPwdI1CP.js";import{i as pe,r as me}from"./expenses-BYqSPra8.js";import{t as he}from"./PeriodStatsPanel-CZGNTXe3.js";function D(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function O(e){let n=e.expense,r=D(e.complexName||`المجمع`),a=e.logoUrl?D(e.logoUrl.startsWith(`http`)||e.logoUrl.startsWith(`data:`)?e.logoUrl:x(e.logoUrl)||e.logoUrl):``;return`<!DOCTYPE html>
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
</html>`}function ge(e){return!!E(O(e))}var _e={class:`page`},ve={class:`data-panel`,style:{"margin-bottom":`1rem`}},k={key:0,class:`category-cards`},A=[`onClick`],j={class:`category-meta`},M={class:`category-meta`},N={key:0,class:`empty-box`},P={class:`stats-grid detail-kpis`},F={class:`stat-card`},ye={class:`stat-card`},be={class:`stat-card`},xe={class:`data-panel`},Se=[`href`],Ce={key:1},we={class:`form-grid single`},Te={key:0,class:`field`},Ee={class:`field`},De={class:`field`},Oe={class:`field`},ke={class:`field`},I={class:`dialog-actions`},L=S(re({__name:`ExpensesReportsView`,setup(re){let S=ie(),E=le(),D=f([]),O=f([]),L=f(!1),R=f(!1),z=f(null),B=f(``),V=f(`latest`),H=new Date,U=h({complexId:S.scopedComplexId||null,categoryId:null,payee:``,fromDate:null,toDate:null,month:H.getMonth()+1,year:H.getFullYear()}),W=h({...U}),Ae=g(()=>n(D.value,e=>e.nameAr||e.name||e.id)),je=g(()=>O.value.map(e=>({label:e.name,value:e.id}))),G=g(()=>z.value?.kpis),K=g(()=>z.value?.categorySummaries??[]),Me=g(()=>ue(z.value?.rows??[],V.value,[`createdAt`,`expenseDate`,`date`])),q=g(()=>{let t=U.month?e.find(e=>e.value===U.month)?.label:null;return t&&U.year?`${t} ${U.year}`:U.year?`سنة ${U.year}`:t||(U.fromDate||U.toDate?`نطاق تاريخ مخصص`:`كل الفترات`)}),Ne=g(()=>[{label:`إجمالي المصاريف — ${q.value}`,value:i(G.value?.totalAmount??0),meta:q.value},{label:`أعلى بند صرف — ${q.value}`,value:G.value?.topCategoryName||`—`,meta:i(G.value?.topCategoryAmount??0)},{label:`عدد العمليات — ${q.value}`,value:String(G.value?.operationsCount??0),meta:`مستندات الفترة`,variant:`warn`}]),J=f(null),Y=g(()=>{let e=Me.value;return J.value?e.filter(e=>e.categoryId===J.value.id):e}),X=g(()=>J.value&&K.value.find(e=>e.categoryId===J.value.id)||null),Pe=g(()=>{let e=U.complexId;if(!e)return null;let t=D.value.find(t=>t.id===e);return t?.nameAr||t?.name||null}),Fe=g(()=>{let e=U.complexId;return e&&D.value.find(t=>t.id===e)?.logoUrl||null}),Z=g(()=>{let e=0;return U.categoryId&&e++,U.payee.trim()&&e++,(U.fromDate||U.toDate)&&e++,e});async function Q(e){if(!e){O.value=[];return}O.value=await me({complexId:e})}async function $(){L.value=!0;try{let e=!!(U.fromDate||U.toDate);z.value=await pe({complexId:U.complexId||void 0,categoryId:U.categoryId||void 0,payee:U.payee.trim()||void 0,fromDate:e&&U.fromDate?U.fromDate.toISOString():void 0,toDate:e&&U.toDate?U.toDate.toISOString():void 0,month:e?void 0:U.month??void 0,year:e?void 0:U.year??void 0,search:B.value.trim()||void 0})}catch(e){E.error(r(e))}finally{L.value=!1}}function Ie(){U.fromDate=null,U.toDate=null,W.fromDate=null,W.toDate=null,W.month=U.month,W.year=U.year,$()}function Le(){Object.assign(W,U),R.value=!0}async function Re(){let e=W.complexId!==U.complexId;Object.assign(U,{...W,payee:W.payee}),R.value=!1,e&&await Q(U.complexId),await $()}function ze(e){J.value={id:e.categoryId,name:e.categoryName}}function Be(){J.value=null}function Ve(e){ge({expense:e,complexName:Pe.value,logoUrl:Fe.value})||E.warning(`اسمح بالنوافذ المنبثقة للطباعة`)}function He(){if(!Y.value.length){E.warning(`لا توجد بيانات للتصدير`);return}let e=[`رقم المستند`,`اسم المصروف`,`المبلغ`,`جهة الصرف`,`تاريخ الصرف`,`المرفقات`,`ملاحظات`],n=Y.value.map(e=>[e.documentNumber||``,e.categoryName,e.amount,e.payee,t(e.expenseDate),e.attachmentPath||``,(e.notes||``).replaceAll(`,`,` `)].join(`,`)),r=`﻿`+[e.join(`,`),...n].join(`
`),i=new Blob([r],{type:`text/csv;charset=utf-8;`}),a=URL.createObjectURL(i),o=document.createElement(`a`);o.href=a,o.download=`expenses-report-${U.month||`all`}-${U.year||`all`}.csv`,o.click(),URL.revokeObjectURL(a)}function Ue(){let e=G.value,n=K.value.map(e=>`<div class="card"><strong>${e.categoryName}</strong><div>إجمالي: ${i(e.totalAmount)}</div><div>عدد الفواتير: ${e.billsCount}</div></div>`).join(``),r=Y.value.map(e=>`<tr>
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
  </body></html>`,o=window.open(``,`_blank`);if(!o){E.warning(`اسمح بالنوافذ المنبثقة للطباعة`);return}o.document.write(a),o.document.close(),o.focus(),setTimeout(()=>o.print(),250)}return o(async()=>{try{let e=await ce({Page:1,PageSize:200});D.value=e.items??[],U.complexId||=D.value[0]?.id||null,Object.assign(W,U),await Q(U.complexId),await $()}catch(e){E.error(r(e))}}),(e,n)=>{let r=ee(`tooltip`);return a(),y(`div`,_e,[d(fe,{title:J.value?`مصاريف: ${J.value.name}`:`تقارير المصاريف والإحصائيات`,subtitle:J.value?`تفاصيل سجلات هذا المصروف مع طباعة لكل سند`:`اضغط على كارد المصروف لعرض جدوله التفصيلي`},{actions:s(()=>[J.value?(a(),l(u(b),{key:0,label:`رجوع للكروت`,icon:`pi pi-arrow-right`,severity:`secondary`,outlined:``,onClick:Be})):p(``,!0),d(u(b),{label:Z.value?`فلترة (${Z.value})`:`فلترة`,icon:`pi pi-filter`,severity:`secondary`,outlined:``,onClick:Le},null,8,[`label`]),d(u(b),{label:`تصدير Excel`,icon:`pi pi-file-excel`,severity:`help`,outlined:``,onClick:He}),J.value?p(``,!0):(a(),l(u(b),{key:1,label:`طباعة التقرير`,icon:`pi pi-print`,severity:`secondary`,outlined:``,onClick:Ue}))]),_:1},8,[`title`,`subtitle`]),d(he,{month:U.month,"onUpdate:month":n[0]||=e=>U.month=e,year:U.year,"onUpdate:year":n[1]||=e=>U.year=e,cards:Ne.value,onChange:Ie},null,8,[`month`,`year`,`cards`]),v(`div`,ve,[d(de,{search:B.value,"onUpdate:search":n[2]||=e=>B.value=e,"sort-mode":V.value,"onUpdate:sortMode":n[3]||=e=>V.value=e,placeholder:`ابحث برقم المستند أو الجهة أو الاسم...`,onSearch:$},null,8,[`search`,`sort-mode`])]),J.value?(a(),y(_,{key:1},[v(`div`,P,[v(`div`,F,[n[15]||=v(`span`,{class:`stat-label`},`اسم المصروف`,-1),v(`strong`,null,c(J.value.name),1)]),v(`div`,ye,[n[16]||=v(`span`,{class:`stat-label`},`إجمالي هذا المصروف`,-1),v(`strong`,null,c(u(i)(X.value?.totalAmount??0)),1)]),v(`div`,be,[n[17]||=v(`span`,{class:`stat-label`},`عدد السجلات`,-1),v(`strong`,null,c(X.value?.billsCount??Y.value.length),1)])]),v(`div`,xe,[d(u(se),{value:Y.value,loading:L.value,"data-key":`id`,paginator:``,rows:20,"rows-per-page-options":[10,20,50],"striped-rows":``,size:`small`},{empty:s(()=>[...n[18]||=[v(`div`,{class:`empty-box`},`لا توجد سجلات لهذا المصروف في الفترة المحددة`,-1)]]),default:s(()=>[d(u(T),{header:`رقم المستند`,style:{width:`120px`}},{body:s(({data:e})=>[m(c(e.documentNumber||`—`),1)]),_:1}),d(u(T),{header:`المبلغ`,style:{width:`120px`}},{body:s(({data:e})=>[m(c(u(i)(e.amount)),1)]),_:1}),d(u(T),{header:`جهة الصرف`},{body:s(({data:e})=>[m(c(e.payee),1)]),_:1}),d(u(T),{header:`تاريخ الصرف`,style:{width:`120px`}},{body:s(({data:e})=>[m(c(u(t)(e.expenseDate)),1)]),_:1}),d(u(T),{header:`المرفقات`,style:{width:`110px`}},{body:s(({data:e})=>[e.attachmentPath?(a(),y(`a`,{key:0,href:u(x)(e.attachmentPath),target:`_blank`,rel:`noopener`,class:`link`},`معاينة`,8,Se)):(a(),y(`span`,Ce,`—`))]),_:1}),d(u(T),{header:`ملاحظات`},{body:s(({data:e})=>[m(c(e.notes||`—`),1)]),_:1}),d(u(T),{header:`طباعة`,style:{width:`100px`}},{body:s(({data:e})=>[ne(d(u(b),{icon:`pi pi-print`,rounded:``,text:``,severity:`secondary`,onClick:t=>Ve(e)},null,8,[`onClick`]),[[r,`طباعة السند`,void 0,{top:!0}]])]),_:1})]),_:1},8,[`value`,`loading`])])],64)):(a(),y(`section`,k,[(a(!0),y(_,null,te(K.value,e=>(a(),y(`button`,{key:e.categoryId,type:`button`,class:`category-card`,onClick:t=>ze(e)},[v(`h3`,null,c(e.categoryName),1),v(`div`,j,[n[12]||=v(`span`,null,`إجمالي المصروف`,-1),v(`strong`,null,c(u(i)(e.totalAmount)),1)]),v(`div`,M,[n[13]||=v(`span`,null,`عدد الفواتير`,-1),v(`strong`,null,c(e.billsCount),1)]),n[14]||=v(`small`,{class:`card-hint`},`عرض التفاصيل ←`,-1)],8,A))),128)),K.value.length?p(``,!0):(a(),y(`div`,N,`لا توجد تصنيفات للفترة المحددة`))])),d(u(oe),{visible:R.value,"onUpdate:visible":n[11]||=e=>R.value=e,modal:``,header:`فلترة تقرير المصاريف`,style:{width:`440px`}},{footer:s(()=>[v(`div`,I,[d(u(b),{label:`إلغاء`,severity:`secondary`,outlined:``,onClick:n[10]||=e=>R.value=!1}),d(u(b),{label:`تطبيق`,onClick:Re})])]),default:s(()=>[v(`div`,we,[u(S).canSelectComplex?(a(),y(`div`,Te,[n[19]||=v(`label`,null,`المجمع`,-1),d(u(C),{modelValue:W.complexId,"onUpdate:modelValue":[n[4]||=e=>W.complexId=e,n[5]||=e=>Q(e)],options:Ae.value,"option-label":`label`,"option-value":`id`,"show-clear":``,"append-to":`body`},null,8,[`modelValue`,`options`])])):p(``,!0),v(`div`,Ee,[n[20]||=v(`label`,null,`اسم المصروف`,-1),d(u(C),{modelValue:W.categoryId,"onUpdate:modelValue":n[6]||=e=>W.categoryId=e,options:je.value,"option-label":`label`,"option-value":`value`,"show-clear":``,filter:``,"append-to":`body`},null,8,[`modelValue`,`options`])]),v(`div`,De,[n[21]||=v(`label`,null,`جهة الصرف`,-1),d(u(ae),{modelValue:W.payee,"onUpdate:modelValue":n[7]||=e=>W.payee=e,placeholder:`مورد / شركة`},null,8,[`modelValue`])]),v(`div`,Oe,[n[22]||=v(`label`,null,`من تاريخ`,-1),d(u(w),{modelValue:W.fromDate,"onUpdate:modelValue":n[8]||=e=>W.fromDate=e,"date-format":`yy-mm-dd`,"show-icon":``,"show-clear":``,"append-to":`body`,class:`w-full`},null,8,[`modelValue`])]),v(`div`,ke,[n[23]||=v(`label`,null,`إلى تاريخ`,-1),d(u(w),{modelValue:W.toDate,"onUpdate:modelValue":n[9]||=e=>W.toDate=e,"date-format":`yy-mm-dd`,"show-icon":``,"show-clear":``,"append-to":`body`,class:`w-full`},null,8,[`modelValue`])]),n[24]||=v(`small`,{class:`dialog-hint`},`الشهر والسنة يُختاران من مربعات الفترة أعلى الصفحة. تحديد نطاق تاريخ هنا يتجاوزهما.`,-1)])]),_:1},8,[`visible`])])}}}),[[`__scopeId`,`data-v-d28f696a`]]);export{L as default};