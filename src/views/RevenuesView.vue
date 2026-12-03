<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import DatePicker from 'primevue/datepicker'
import InputNumber from 'primevue/inputnumber'
import Dialog from 'primevue/dialog'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import type { Complex } from '@/types'
import {
  createRevenue,
  deleteRevenue,
  getRevenues,
  getRevenueStats,
  updateRevenue,
  type Revenue,
  type RevenueParams,
  type RevenueStats,
} from '@/api/revenues'
import { getComplexes } from '@/api/complexes'
import { getErrorMessage } from '@/api/client'
import { usePagedList } from '@/composables/usePagedList'
import { useNotify, useConfirmAction } from '@/composables/useNotify'
import { asSelectOptions, formatDate, formatMoney, monthOptions } from '@/utils/enums'
import PageHeader from '@/components/PageHeader.vue'
import FilterBar from '@/components/FilterBar.vue'
import PeriodStatsPanel, { type PeriodStatCard } from '@/components/PeriodStatsPanel.vue'
import TableSortCaption from '@/components/TableSortCaption.vue'
import RowActions from '@/components/RowActions.vue'
import TableSkeleton from '@/components/skeletons/TableSkeleton.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const notify = useNotify()
const { ask } = useConfirmAction()

const complexes = ref<Complex[]>([])
const complexFilter = ref<string | null>(auth.scopedComplexId)
const monthFilter = ref<number | null>(new Date().getMonth() + 1)
const yearFilter = ref<number | null>(new Date().getFullYear())
const stats = ref<RevenueStats>({ totalAmount: 0, count: 0, averageAmount: 0 })
const totalManual = ref(false)

const {
  items, loading, page, pageSize, total, search, load, onSearch, setFilter, setFilters, setSortMode,
  onTableSort, sortField, sortOrder, sortMode, onLazyPage,
} = usePagedList<Revenue, RevenueParams>(getRevenues)

const dialogVisible = ref(false)
const saving = ref(false)
const editingId = ref<string | null>(null)
const revenueDateModel = ref<Date | null>(new Date())

const form = reactive({
  complexId: '' as string,
  name: '',
  unitOfMeasure: '',
  quantity: 1,
  unitAmount: 0,
  totalAmount: 0,
  notes: '',
})

const complexOptions = computed(() =>
  asSelectOptions(complexes.value, (c) => c.nameAr || c.name || c.id),
)

const periodLabel = computed(() => {
  const monthName = monthFilter.value
    ? monthOptions.find((m) => m.value === monthFilter.value)?.label
    : null
  if (monthName && yearFilter.value) return `${monthName} ${yearFilter.value}`
  if (yearFilter.value) return `سنة ${yearFilter.value}`
  if (monthName) return monthName
  return 'كل الفترات'
})

const statsCards = computed<PeriodStatCard[]>(() => [
  {
    label: `مجموع الإيرادات — ${periodLabel.value}`,
    value: formatMoney(stats.value.totalAmount),
    meta: `${stats.value.count} سجل`,
  },
  {
    label: `متوسط الإيراد — ${periodLabel.value}`,
    value: formatMoney(stats.value.averageAmount),
    meta: periodLabel.value,
  },
  {
    label: `عدد السجلات — ${periodLabel.value}`,
    value: String(stats.value.count ?? 0),
    meta: 'إيرادات الفترة',
    variant: 'paid',
  },
])

const computedTotal = computed(() =>
  Math.round(Number(form.quantity || 0) * Number(form.unitAmount || 0) * 100) / 100,
)

watch([() => form.quantity, () => form.unitAmount], () => {
  if (!totalManual.value) {
    form.totalAmount = computedTotal.value
  }
})

async function loadComplexes() {
  const result = await getComplexes({ Page: 1, PageSize: 200 })
  complexes.value = result.items ?? []
}

async function refreshStats() {
  try {
    stats.value = await getRevenueStats(
      complexFilter.value || auth.scopedComplexId,
      monthFilter.value,
      yearFilter.value,
    )
  } catch {
    // ignore
  }
}

function applyPeriodFilters() {
  setFilters({
    Month: monthFilter.value ?? undefined,
    Year: yearFilter.value ?? undefined,
  } as Partial<RevenueParams>)
  void refreshStats()
}

function openCreate() {
  editingId.value = null
  totalManual.value = false
  revenueDateModel.value = new Date()
  Object.assign(form, {
    complexId: complexFilter.value || auth.scopedComplexId || complexes.value[0]?.id || '',
    name: '',
    unitOfMeasure: '',
    quantity: 1,
    unitAmount: 0,
    totalAmount: 0,
    notes: '',
  })
  dialogVisible.value = true
}

function openEdit(row: Revenue) {
  editingId.value = row.id
  totalManual.value = true
  revenueDateModel.value = row.revenueDate ? new Date(row.revenueDate) : new Date()
  Object.assign(form, {
    complexId: row.complexId,
    name: row.name,
    unitOfMeasure: row.unitOfMeasure,
    quantity: Number(row.quantity),
    unitAmount: Number(row.unitAmount),
    totalAmount: Number(row.totalAmount),
    notes: row.notes || '',
  })
  dialogVisible.value = true
}

function onTotalEdited() {
  totalManual.value = true
}

function resetAutoTotal() {
  totalManual.value = false
  form.totalAmount = computedTotal.value
}

async function save() {
  if (!form.complexId) {
    notify.warning('اختر المجمع')
    return
  }
  if (!form.name.trim()) {
    notify.warning('أدخل اسم الإيراد')
    return
  }
  if (!form.unitOfMeasure.trim()) {
    notify.warning('أدخل وحدة القياس')
    return
  }

  const payload = {
    name: form.name.trim(),
    unitOfMeasure: form.unitOfMeasure.trim(),
    quantity: Number(form.quantity || 0),
    unitAmount: Number(form.unitAmount || 0),
    totalAmount: Number(form.totalAmount || 0),
    revenueDate: revenueDateModel.value ? revenueDateModel.value.toISOString() : null,
    notes: form.notes.trim() || null,
    complexId: form.complexId,
  }

  saving.value = true
  try {
    if (editingId.value) {
      await updateRevenue(editingId.value, payload)
      notify.success('تم تحديث الإيراد')
    } else {
      await createRevenue(payload)
      notify.success('تم إضافة الإيراد')
    }
    dialogVisible.value = false
    await Promise.all([load(), refreshStats()])
  } catch (error) {
    notify.error(getErrorMessage(error))
  } finally {
    saving.value = false
  }
}

async function remove(row: Revenue) {
  if (!(await ask('حذف هذا الإيراد؟'))) return
  try {
    await deleteRevenue(row.id)
    notify.success('تم الحذف')
    await Promise.all([load(), refreshStats()])
  } catch (error) {
    notify.error(getErrorMessage(error))
  }
}

onMounted(async () => {
  try {
    await loadComplexes()
  } catch (error) {
    notify.error(getErrorMessage(error))
  }
  if (complexFilter.value) setFilter('ComplexId', complexFilter.value)
  applyPeriodFilters()
  await Promise.all([load(), refreshStats()])
})
</script>

<template>
  <div class="page">
    <PageHeader title="الإيرادات" subtitle="تسجيل ومتابعة إيرادات المجمع حسب الفترة">
      <template #actions>
        <Button label="إضافة إيراد" icon="pi pi-plus" @click="openCreate" />
      </template>
    </PageHeader>

    <PeriodStatsPanel
      v-model:month="monthFilter"
      v-model:year="yearFilter"
      :cards="statsCards"
      @change="applyPeriodFilters"
    />

    <div class="data-panel">
      <FilterBar
        v-model:search="search"
        placeholder="ابحث باسم الإيراد أو وحدة القياس أو الملاحظات..."
        @search="onSearch"
        v-model:sort-mode="sortMode"
        @sort-change="setSortMode"
      >
        <template #filters>
          <Select
            v-if="auth.canSelectComplex"
            v-model="complexFilter"
            :options="complexOptions"
            option-label="label"
            option-value="id"
            placeholder="كل المجمعات"
            show-clear
            @update:model-value="(v: string | null) => {
              setFilter('ComplexId', v || undefined)
              void refreshStats()
            }"
          />
        </template>
      </FilterBar>

      <TableSkeleton v-if="loading && items.length === 0" :rows="8" :columns="8" />
      <template v-else>
        <TableSortCaption :sort-mode="sortMode" />
        <DataTable
          :value="items"
          :loading="loading"
          lazy
          paginator
          :rows="pageSize"
          :total-records="total"
          :first="(page - 1) * pageSize"
          :rows-per-page-options="[10, 20, 50]"
          striped-rows
          size="small"
          @page="onLazyPage"
          sort-mode="single"
          :sort-field="sortField"
          :sort-order="sortOrder"
          removable-sort
          @sort="onTableSort"
        >
          <Column header="اسم الإيراد" sortable>
            <template #body="{ data }">{{ data.name }}</template>
          </Column>
          <Column header="وحدة القياس" style="width: 120px" sortable>
            <template #body="{ data }">{{ data.unitOfMeasure }}</template>
          </Column>
          <Column header="العدد" style="width: 100px" sortable>
            <template #body="{ data }">{{ data.quantity }}</template>
          </Column>
          <Column header="مبلغ الوحدة" style="width: 120px" sortable>
            <template #body="{ data }">{{ formatMoney(data.unitAmount) }}</template>
          </Column>
          <Column header="المبلغ الكلي" style="width: 130px" sortable>
            <template #body="{ data }">{{ formatMoney(data.totalAmount) }}</template>
          </Column>
          <Column header="تاريخ الإيراد" style="width: 130px" sortable>
            <template #body="{ data }">{{ formatDate(data.revenueDate) }}</template>
          </Column>
          <Column header="ملاحظات">
            <template #body="{ data }">{{ data.notes || '—' }}</template>
          </Column>
          <Column header="إجراءات" style="width: 130px">
            <template #body="{ data }">
              <RowActions @edit="openEdit(data)" @remove="remove(data)" />
            </template>
          </Column>
          <template #empty><div class="empty-box">لا توجد إيرادات</div></template>
        </DataTable>
      </template>
    </div>

    <Dialog
      v-model:visible="dialogVisible"
      modal
      :header="editingId ? 'تعديل إيراد' : 'إضافة إيراد'"
      :style="{ width: '640px' }"
    >
      <div class="form-grid">
        <div v-if="auth.canSelectComplex" class="field">
          <label>المجمع</label>
          <Select
            v-model="form.complexId"
            :options="complexOptions"
            option-label="label"
            option-value="id"
            placeholder="اختر المجمع"
          />
        </div>
        <div class="field">
          <label>اسم الإيراد</label>
          <InputText v-model="form.name" placeholder="مثال: إيجار محل" />
        </div>
        <div class="field">
          <label>وحدة القياس</label>
          <InputText v-model="form.unitOfMeasure" placeholder="مثال: متر / يوم / قطعة" />
        </div>
        <div class="field">
          <label>العدد</label>
          <InputNumber v-model="form.quantity" :min="0" :max-fraction-digits="3" class="w-full" />
        </div>
        <div class="field">
          <label>المبلغ لوحدة القياس</label>
          <InputNumber v-model="form.unitAmount" :min="0" :max-fraction-digits="3" class="w-full" />
        </div>
        <div class="field">
          <label>المبلغ الكلي</label>
          <InputNumber
            v-model="form.totalAmount"
            :min="0"
            :max-fraction-digits="3"
            class="w-full"
            @update:model-value="onTotalEdited"
          />
          <small class="field-hint">
            يُحسب تلقائياً (العدد × مبلغ الوحدة)
            <button type="button" class="link-btn" @click="resetAutoTotal">إعادة الحساب</button>
          </small>
        </div>
        <div class="field">
          <label>تاريخ الإيراد</label>
          <DatePicker v-model="revenueDateModel" date-format="yy/mm/dd" show-icon class="w-full" />
        </div>
        <div class="field full">
          <label>ملاحظات</label>
          <Textarea v-model="form.notes" rows="3" auto-resize />
        </div>
      </div>
      <template #footer>
        <div class="dialog-actions">
          <Button label="إلغاء" severity="secondary" outlined @click="dialogVisible = false" />
          <Button label="حفظ" :loading="saving" @click="save" />
        </div>
      </template>
    </Dialog>
  </div>
</template>

<style scoped>
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}
.form-grid .field.full {
  grid-column: 1 / -1;
}
.form-grid .field label {
  display: block;
  margin-bottom: 0.35rem;
  font-size: 0.85rem;
  color: var(--muted);
}
.field-hint {
  display: block;
  margin-top: 0.35rem;
  color: var(--muted);
  font-size: 0.78rem;
}
.link-btn {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--brand-mid);
  cursor: pointer;
  font: inherit;
  font-weight: 700;
  padding: 0 0.25rem;
}
@media (max-width: 640px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
