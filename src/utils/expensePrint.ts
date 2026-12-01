import type { Expense } from '@/api/expenses'
import { formatDate, formatMoney } from '@/utils/enums'
import { openReceiptPrintWindow } from '@/utils/receiptPrintLayout'
import { resolveMediaUrl } from '@/utils/media'

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

export interface ExpensePrintOptions {
  expense: Expense
  complexName?: string | null
  logoUrl?: string | null
}

export function buildExpenseReceiptHtml(options: ExpensePrintOptions): string {
  const e = options.expense
  const complexName = escapeHtml(options.complexName || 'المجمع')
  const logo = options.logoUrl
    ? escapeHtml(
        options.logoUrl.startsWith('http') || options.logoUrl.startsWith('data:')
          ? options.logoUrl
          : resolveMediaUrl(options.logoUrl) || options.logoUrl,
      )
    : ''

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8"/>
<title>مصروف — ${escapeHtml(e.categoryName)}</title>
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
    ${logo ? `<img class="logo" src="${logo}" alt="شعار"/>` : '<div></div>'}
    <div class="title">
      <h1>${escapeHtml(e.categoryName)}</h1>
      <p>${complexName} — سند مصروف</p>
    </div>
    <div></div>
  </header>
  <div class="grid">
    <div class="field"><span>رقم المستند</span><strong>${escapeHtml(e.documentNumber || '—')}</strong></div>
    <div class="field"><span>تاريخ الصرف</span><strong>${escapeHtml(formatDate(e.expenseDate))}</strong></div>
    <div class="field"><span>جهة الصرف</span><strong>${escapeHtml(e.payee || '—')}</strong></div>
    <div class="field"><span>اسم المصروف</span><strong>${escapeHtml(e.categoryName)}</strong></div>
  </div>
  <div class="amount">
    <span>المبلغ</span>
    <div><strong>${escapeHtml(formatMoney(e.amount))}</strong></div>
  </div>
  ${e.notes ? `<div class="notes"><strong>ملاحظات:</strong> ${escapeHtml(e.notes)}</div>` : ''}
  <footer class="foot">
    <span>تاريخ الإنشاء: ${escapeHtml(formatDate(e.createdAt))}</span>
    <span>التوقيع / الختم</span>
  </footer>
</body>
</html>`
}

export function printExpenseReceipt(options: ExpensePrintOptions): boolean {
  return Boolean(openReceiptPrintWindow(buildExpenseReceiptHtml(options)))
}
