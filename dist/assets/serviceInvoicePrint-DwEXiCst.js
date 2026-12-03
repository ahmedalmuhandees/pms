import{A as e,st as t,vt as n,w as r,yt as i}from"./client-CT6S7UNI.js";import{t as a}from"./receiptPrintLayout-BPwdI1CP.js";var o=[`يناير`,`فبراير`,`مارس`,`أبريل`,`مايو`,`يونيو`,`يوليو`,`أغسطس`,`سبتمبر`,`أكتوبر`,`نوفمبر`,`ديسمبر`];function s(e){return e.serviceTypeName===i.Electricity||(e.serviceDisplayName||``).toLowerCase().includes(`كهرب`)}function c(t){return r(e,t)||o[t-1]||String(t)}function l(e){let t=Number(e.month)||1,n=Number(e.year)||new Date().getFullYear(),r=new Date(n,t-1,1);r.setMonth(r.getMonth()-1);let i=r.getMonth()+1,a=r.getFullYear();if(e.serviceOriginDate){let r=new Date(e.serviceOriginDate);if(!Number.isNaN(r.getTime())){let e=r.getMonth()+1,o=r.getFullYear();(o<n||o===n&&e<t)&&(i=e,a=o)}}return{startMonth:i,startYear:a,endMonth:t,endYear:n}}function u(e){let t=l(e);return s(e)?`${c(t.startMonth)} ${t.startYear}`:`${c(t.endMonth)} ${t.endYear}`}function d(e){let{startMonth:t,startYear:n,endMonth:r,endYear:i}=l(e),a=c(t),o=c(r);return n===i?`من ${a} الى ${o}`:`من ${a} ${n} الى ${o} ${i}`}var f={[t.Cash]:`كاش`,[t.Bank]:`بنك`,[t.Transfer]:`تحويل`,[t.Cheque]:`شيك`,[t.Card]:`ماستر`};function p(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function m(e){return Number(e||0).toLocaleString(`en-US`)}function h(e){return e.isFree?0:Math.max(0,Number(e.amount||0)-Number(e.discount||0))}function g(e){return e.isFree?`<div class="free-amt"><span class="strike">${m(e.amount)}</span><small>مجاني</small></div>`:m(e.amount)}function _(e){return e.isFree?`<div class="free-amt"><span class="strike">${m(e.amount)}</span><small>مجاني</small></div>`:m(h(e))}function v(e){return s(e)}function y(e){return v(e)?u(e):d(e)}function b(e){return!e.paid||e.paymentMethod==null?`—`:f[e.paymentMethod]||String(e.paymentMethod)}function x(e){let t=e.serviceTypeName;if(t===i.Electricity)return`t-electricity`;if(t===i.Water)return`t-water`;if(t===i.Gas)return`t-gas`;let n=(e.serviceDisplayName||``).toLowerCase();return n.includes(`كهرب`)?`t-electricity`:n.includes(`ماء`)||n.includes(`مياه`)?`t-water`:n.includes(`غاز`)?`t-gas`:`t-services`}function S(e){return Number(e.billingMode)===n.Metered}function C(e){if(!e)return`—`;let t=new Date(e);if(Number.isNaN(t.getTime()))return p(String(e).slice(0,10));let n=String(t.getDate()).padStart(2,`0`),r=String(t.getMonth()+1).padStart(2,`0`);return`${t.getFullYear()}-${r}-${n}`}function w(e){let t=e[0];return t?`INV-${t.year}-${String(t.month).padStart(2,`0`)}-${t.id.slice(0,8).toUpperCase()}`:`—`}function T(e){let t=e.rows,r=e.currency||`د.ع`,i=e.copyLabels?.length?e.copyLabels:[`نسخة الساكن`,`نسخة الإدارة`],a=e.logoUrl?p(e.logoUrl.startsWith(`http`)||e.logoUrl.startsWith(`data:`)?e.logoUrl:`${window.location.origin}${e.logoUrl.startsWith(`/`)?``:`/`}${e.logoUrl}`):``,o=t.reduce((e,t)=>e+h(t),0),s=t.length>0&&t.every(e=>e.paid),c=t[0]?.residentName||`—`,l=t[0]?.unitNumber||`—`,u=t[0]?.dueDate?C(t[0].dueDate):`—`,d=t.find(e=>e.paidAt)?.paidAt?C(t.find(e=>e.paidAt)?.paidAt):`—`,f=C(t[0]?.paidAt||t[0]?.createdAt||new Date().toISOString()),T=w(t),E=p(e.note||`نشكركم على التزامكم بسداد الخدمات في موعدها.`),D=t.filter(S),O=[...new Set(t.map(e=>(e.serviceDisplayName||``).trim()).filter(Boolean))],k=O.length===1?O[0]:O.length>1?O.join(` / `):`فاتورة خدمات`,A=t.length>0&&t.every(v),j=A?`شهر الفاتورة / أصل الفاتورة`:`الفترة`,M=[`يناير`,`فبراير`,`مارس`,`أبريل`,`مايو`,`يونيو`,`يوليو`,`أغسطس`,`سبتمبر`,`أكتوبر`,`نوفمبر`,`ديسمبر`];function N(e){if(!v(e))return y(e);let t=e.billingMonthLabel||`${String(e.month).padStart(2,`0`)}/${e.year}`,n=M[(e.month||1)-1]||``;return`${t}${n?` — ${n}`:``}`}function P(e){if(e.effectiveStartDate&&e.effectiveEndDate)return`${C(e.effectiveStartDate)} إلى ${C(e.effectiveEndDate)}`;let t=new Date(e.year,e.month-1,1),n=new Date(e.year,e.month,0);return`${C(t.toISOString())} إلى ${C(n.toISOString())}`}let F=A?C(t[0]?.uploadedAt||t[0]?.createdAt):f,I=t.map(e=>`<tr>
        <td class="service"><i class="dot ${x(e)}"></i>${p(e.serviceDisplayName||`—`)}</td>
        <td>${p(e.residentName||c)}</td>
        <td class="num">${p(e.unitNumber||l)}</td>
        <td>${p(N(e))}</td>
        <td class="num">${g(e)}</td>
        <td class="num">${m(e.discount)}</td>
        <td class="num strong">${_(e)}</td>
        <td><span class="badge ${e.isFree?`free`:e.paid?`paid`:`unpaid`}">${e.isFree?`مجاني`:e.paid?`مسدد`:`غير مسدد`}</span></td>
        <td>${p(b(e))}</td>
      </tr>`).join(``),L=t.length?``:`<tr><td colspan="9" class="empty">لا توجد بنود في هذه الفاتورة.</td></tr>`,R=D.length?`<section class="block">
        <h2>قراءات العدادات والاستهلاك</h2>
        <table class="readings">
          <thead>
            <tr>
              <th>الخدمة</th>
              ${A?`<th>فترة الاستهلاك المسوّاة</th><th>تاريخ قراءة الميزانية</th>`:`<th>وضع الفوترة</th>`}
              <th>القراءة السابقة</th><th>القراءة الحالية</th><th>الاستهلاك (ك.و.س)</th>
              ${A?`<th>سعر الوحدة</th><th>المبلغ</th>`:``}
            </tr>
          </thead>
          <tbody>
            ${D.map(e=>`<tr>
              <td class="service"><i class="dot ${x(e)}"></i>${p(e.serviceDisplayName||`—`)}</td>
              ${A?`<td>${p(P(e))}</td><td class="num">${C(e.meterReadingDate)}</td>`:`<td>${Number(e.billingMode)===n.Metered?`حسب الاستهلاك`:`ثابت`}</td>`}
              <td class="num">${m(e.oldReading??e.previousReading)}</td>
              <td class="num">${m(e.newReading??e.reading)}</td>
              <td class="num strong">${m(e.consumedKw??e.consumption)} <small>${p(e.unitOfMeasure||`ك.و.س`)}</small></td>
              ${A?`<td class="num">${m(e.unitPrice)}</td><td class="num strong">${m(h(e))}</td>`:``}
            </tr>`).join(``)}
          </tbody>
        </table>
      </section>`:``;return`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8"/>
<title>فاتورة الخدمات</title>
<style>
  :root {
    --blue: #1fa3dc;
    --orange: #f7941d;
    --lime: #c3d62c;
    --ink: #1f2a37;
    --muted: #6b7686;
    --line: #e3e8ee;
    --ok: #1f8a4c;
    --ok-bg: #e4f5ec;
    --bad: #c2410c;
    --bad-bg: #fdeadd;
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0; background: #fff; color: var(--ink);
    font-family: 'Segoe UI', Tahoma, 'Noto Naskh Arabic', 'Noto Sans Arabic', Arial, sans-serif;
    line-height: 1.45;
  }
  .no-print {
    display: flex; gap: 8px; justify-content: center;
    padding: 10px; background: #f3f6f8; border-bottom: 1px solid #ccd;
  }
  .no-print button {
    border: 0; background: var(--blue); color: #fff; font-weight: 700;
    padding: 8px 18px; border-radius: 6px; cursor: pointer; font: inherit;
  }
  .sheet {
    width: 8.5in; height: 11in; margin: 0 auto; padding: 0.25in;
    background: #fff; display: flex; flex-direction: column; overflow: hidden;
  }
  .invoice {
    flex: 1 1 0; min-height: 0; display: flex; flex-direction: column;
    border: 1px solid var(--line); border-radius: 4px; overflow: hidden; font-size: 10.5px;
  }
  .cut {
    flex: 0 0 0.2in; display: flex; align-items: center;
    border-top: 1px dashed #9aa5b1; margin-top: 0.1in; height: 0; position: relative;
  }
  .cut span {
    position: absolute; top: -9px; right: 12px; background: #fff;
    padding: 0 4px; color: #9aa5b1; font-size: 12px;
  }
  .strip { display: flex; height: 5px; flex: none; }
  .strip span { flex: 1; }
  .s-blue { background: var(--blue); }
  .s-orange { background: var(--orange); }
  .s-lime { background: var(--lime); }
  .head {
    display: grid; grid-template-columns: auto 1fr auto;
    align-items: center; gap: 14px; padding: 8px 16px 4px;
  }
  .logo { width: 0.95in; height: auto; display: block; }
  .logo-spacer { width: 0.95in; }
  .head-title { text-align: center; }
  .head-title h1.service-hero {
    margin: 0; font-size: 22px; font-weight: 900; letter-spacing: 0.02em;
  }
  .head-title .invoice-sub {
    margin: 2px 0 0; font-size: 12px; color: var(--muted); font-weight: 600;
  }
  .copy-tag {
    display: inline-block; margin-top: 4px; padding: 0 10px;
    border: 1px solid var(--ink); border-radius: 999px; font-size: 10px; font-weight: 700;
  }
  .head-meta { margin: 0; display: grid; gap: 0; }
  .head-meta div { display: flex; gap: 8px; }
  .head-meta dt { color: var(--muted); min-width: 78px; }
  .head-meta dd { margin: 0; font-weight: 600; }
  .num { direction: ltr; unicode-bidi: plaintext; text-align: right; font-variant-numeric: tabular-nums; }
  .resident {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
    margin: 4px 16px 0; padding: 5px 12px;
    background: linear-gradient(90deg, rgba(31,163,220,.08), rgba(247,148,29,.08), rgba(195,214,44,.12));
    border-radius: 4px;
  }
  .resident .lbl { display: block; font-size: 9.5px; color: var(--muted); }
  .resident strong { font-size: 12.5px; }
  .block { padding: 6px 16px 0; }
  .block h2 {
    margin: 0 0 3px; font-size: 11.5px; padding-right: 7px; border-right: 3px solid var(--orange);
  }
  table { width: 100%; border-collapse: collapse; font-size: 10.5px; }
  th {
    background: var(--ink); color: #fff; font-weight: 600;
    padding: 3px 6px; text-align: right; white-space: nowrap;
  }
  td { padding: 3px 6px; border-bottom: 1px solid var(--line); white-space: nowrap; }
  tbody tr:nth-child(even) { background: #fafbfc; }
  td.strong { font-weight: 700; }
  td.empty { text-align: center; color: var(--muted); padding: 12px; }
  td small { color: var(--muted); }
  .service { font-weight: 600; }
  .dot {
    display: inline-block; width: 8px; height: 8px; border-radius: 50%;
    margin-left: 5px; background: var(--muted);
  }
  .t-electricity { background: var(--orange); }
  .t-water { background: var(--blue); }
  .t-gas { background: var(--lime); }
  .badge {
    display: inline-block; padding: 0 8px; border-radius: 999px;
    font-size: 9.5px; font-weight: 700;
  }
  .badge.paid { background: var(--ok-bg); color: var(--ok); }
  .badge.unpaid { background: var(--bad-bg); color: var(--bad); }
  .badge.free { background: #ecfdf5; color: #0f766e; }
  .free-amt { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; line-height: 1.2; }
  .free-amt .strike { text-decoration: line-through; color: #64748b; }
  .free-amt small { color: #0f766e; font-weight: 700; }
  tfoot td {
    border-bottom: 0; border-top: 2px solid var(--ink);
    font-weight: 800; font-size: 12px; padding-top: 5px;
  }
  tfoot .total { font-size: 14px; color: var(--blue); }
  tfoot .cur { color: var(--muted); font-weight: 600; font-size: 10.5px; }
  .foot {
    margin-top: auto; display: flex; justify-content: space-between;
    align-items: flex-end; gap: 12px; padding: 6px 16px 8px;
    color: var(--muted); font-size: 10px;
  }
  .foot p { margin: 0; }
  .sign { width: 1.6in; border-top: 1px solid var(--muted); text-align: center; padding-top: 1px; }
  @page { size: 8.5in 11in; margin: 0; }
  @media print {
    .no-print { display: none !important; }
    body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    th, .strip span, .badge, .resident, .dot, .copy-tag {
      -webkit-print-color-adjust: exact; print-color-adjust: exact;
    }
  }
</style>
</head>
<body>
  <div class="no-print">
    <button type="button" onclick="window.print()">طباعة (نسختان في صفحة)</button>
    <button type="button" onclick="window.close()">إغلاق</button>
  </div>
  <div class="sheet">${i.map((e,t)=>`
      <article class="invoice">
        <div class="strip" aria-hidden="true">
          <span class="s-blue"></span><span class="s-orange"></span><span class="s-lime"></span>
        </div>
        <header class="head">
          ${a?`<img src="${a}" alt="شعار المجمع" class="logo" />`:`<div class="logo-spacer"></div>`}
          <div class="head-title">
            <h1 class="service-hero">${p(k)}</h1>
            <p class="invoice-sub">فاتورة الخدمات</p>
            <span class="copy-tag">${p(e)}</span>
          </div>
          <dl class="head-meta">
            <div><dt>رقم الفاتورة</dt><dd class="num">${p(T)}</dd></div>
            <div><dt>${A?`تاريخ إصدار الفاتورة`:`تاريخ الإصدار`}</dt><dd class="num">${F}</dd></div>
            <div><dt>تاريخ الاستحقاق</dt><dd class="num">${u}</dd></div>
            <div><dt>تاريخ الدفع</dt><dd class="num">${d}</dd></div>
          </dl>
        </header>
        <section class="resident">
          <div><span class="lbl">الساكن</span><strong>${p(c)}</strong></div>
          <div><span class="lbl">الوحدة</span><strong class="num">${p(l)}</strong></div>
          <div>
            <span class="lbl">حالة الفاتورة</span>
            <span class="badge ${s?`paid`:`unpaid`}">${s?`مسدد`:`غير مسدد`}</span>
          </div>
        </section>
        <section class="block">
          <table>
            <thead>
              <tr>
                <th>الخدمة</th><th>الساكن</th><th>الوحدة</th><th>${p(j)}</th>
                <th>المبلغ</th><th>الخصم</th><th>الصافي</th><th>الحالة</th><th>السداد</th>
              </tr>
            </thead>
            <tbody>${I||L}</tbody>
            <tfoot>
              <tr>
                <td colspan="6">الإجمالي</td>
                <td class="num total">${m(o)}</td>
                <td colspan="2" class="cur">${p(r)}</td>
              </tr>
            </tfoot>
          </table>
        </section>
        ${R}
        <footer class="foot">
          <p>${E}</p>
          <div class="sign"><span>التوقيع / الختم</span></div>
        </footer>
      </article>
      ${t<i.length-1?`<div class="cut" aria-hidden="true"><span>✂</span></div>`:``}`).join(``)}</div>
  <script>window.onload=function(){setTimeout(function(){window.print()},300)}<\\/script>
</body>
</html>`}function E(e){return e.rows.length?!!a(T(e)):!1}export{d as n,u as r,E as t};