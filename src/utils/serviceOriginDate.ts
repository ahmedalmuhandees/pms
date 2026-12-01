import { ServiceTypeName } from '@/types'
import { labelOf, monthOptions } from '@/utils/enums'

export type ServiceOriginInput = {
  month?: number | null
  year?: number | null
  serviceOriginDate?: string | null
  serviceTypeName?: number | null
  serviceDisplayName?: string | null
}

export type BillPeriodRange = {
  startMonth: number
  startYear: number
  endMonth: number
  endYear: number
}

const ARABIC_MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
]

export function isElectricityService(input: {
  serviceTypeName?: number | null
  serviceDisplayName?: string | null
}): boolean {
  if (input.serviceTypeName === ServiceTypeName.Electricity) return true
  const label = (input.serviceDisplayName || '').toLowerCase()
  return label.includes('كهرب')
}

function monthName(month: number): string {
  return labelOf(monthOptions, month) || ARABIC_MONTHS[month - 1] || String(month)
}

/**
 * نطاق الفترة المعروض: من (شهر البداية) الى (شهر النهاية).
 * النهاية = شهر/سنة الفاتورة.
 * البداية = شهر قبل النهاية، أو serviceOriginDate إن كان قبل النهاية فعلاً
 * (يتجاهل أصل مخزّن يساوي شهر الفاتورة — حالة عداد الكهرباء).
 */
export function resolveBillPeriodRange(bill: ServiceOriginInput): BillPeriodRange {
  const endMonth = Number(bill.month) || 1
  const endYear = Number(bill.year) || new Date().getFullYear()

  const fallbackStart = new Date(endYear, endMonth - 1, 1)
  fallbackStart.setMonth(fallbackStart.getMonth() - 1)
  let startMonth = fallbackStart.getMonth() + 1
  let startYear = fallbackStart.getFullYear()

  if (bill.serviceOriginDate) {
    const d = new Date(bill.serviceOriginDate)
    if (!Number.isNaN(d.getTime())) {
      const oMonth = d.getMonth() + 1
      const oYear = d.getFullYear()
      const isBeforeEnd = oYear < endYear || (oYear === endYear && oMonth < endMonth)
      if (isBeforeEnd) {
        startMonth = oMonth
        startYear = oYear
      }
    }
  }

  return { startMonth, startYear, endMonth, endYear }
}

/**
 * أصل تاريخ الخدمة:
 * - كهرباء → شهر البداية في نطاق الفترة + سنته
 * - غير الكهرباء → شهر النهاية في نطاق الفترة + سنته
 */
export function formatServiceOriginLabel(bill: ServiceOriginInput): string {
  const range = resolveBillPeriodRange(bill)
  if (isElectricityService(bill)) {
    return `${monthName(range.startMonth)} ${range.startYear}`
  }
  return `${monthName(range.endMonth)} ${range.endYear}`
}

/** تسمية الفترة: من نوفمبر الى ديسمبر */
export function formatBillPeriodLabel(bill: ServiceOriginInput): string {
  const { startMonth, startYear, endMonth, endYear } = resolveBillPeriodRange(bill)
  const fromName = monthName(startMonth)
  const toName = monthName(endMonth)
  if (startYear === endYear) {
    return `من ${fromName} الى ${toName}`
  }
  return `من ${fromName} ${startYear} الى ${toName} ${endYear}`
}
