<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import Button from 'primevue/button'
import Select from 'primevue/select'
import Checkbox from 'primevue/checkbox'
import type { Complex, Resident, ServiceType, ServiceTypeName as ServiceTypeNameT } from '@/types'
import { ResidentStatus, ServiceBillingMode, ServiceTypeName } from '@/types'
import { getServiceTypes, transferResidentPackage } from '@/api/serviceTypes'
import { getComplexes } from '@/api/complexes'
import { getResidents } from '@/api/residents'
import { getErrorMessage } from '@/api/client'
import { useNotify } from '@/composables/useNotify'
import { asSelectOptions, formatMoney, monthOptions } from '@/utils/enums'
import PageHeader from '@/components/PageHeader.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
const notify = useNotify()

const lockedServiceTypeName = computed(
  () => (route.meta.serviceTypeName as ServiceTypeNameT | undefined) ?? ServiceTypeName.Electricity,
)
const pageTitle = computed(
  () => (route.meta.pageTitle as string | undefined) || 'نقل باقات الساكنين',
)
const pageSubtitle = computed(
  () =>
    (route.meta.pageSubtitle as string | undefined) ||
    'نقل ساكن من باقة ثابتة إلى أخرى اعتباراً من شهر محدد',
)

const complexes = ref<Complex[]>([])
const residents = ref<Resident[]>([])
const packages = ref<ServiceType[]>([])
const loadingResidents = ref(false)
const loadingPackages = ref(false)
const saving = ref(false)
const lastResult = ref<string | null>(null)

const now = new Date()
const form = reactive({
  complexId: (auth.scopedComplexId || '') as string,
  residentId: '' as string,
  newServiceTypeId: '' as string,
  month: now.getMonth() + 1,
  year: now.getFullYear(),
  asFree: false,
})

const complexOptions = computed(() =>
  asSelectOptions(complexes.value, (c) => c.nameAr || c.name || c.id),
)

const residentOptions = computed(() =>
  asSelectOptions(
    residents.value,
    (r) =>
      [r.customerName, r.unitNumber ? `وحدة ${r.unitNumber}` : null].filter(Boolean).join(' — ') ||
      r.id,
  ),
)

const packageOptions = computed(() =>
  asSelectOptions(
    packages.value.filter(
      (p) =>
        p.isActive &&
        p.billingMode === ServiceBillingMode.Fixed &&
        p.name === lockedServiceTypeName.value,
    ),
    (p) => `${p.displayName} — ${formatMoney(p.fixedAmount)}`,
  ),
)

const selectedPackage = computed(() =>
  packages.value.find((p) => p.id === form.newServiceTypeId) ?? null,
)

const yearOptions = computed(() => {
  const y = now.getFullYear()
  return [y - 1, y, y + 1].map((v) => ({ value: v, label: String(v) }))
})

async function loadComplexes() {
  const result = await getComplexes({ Page: 1, PageSize: 200 })
  complexes.value = result.items ?? []
  if (!form.complexId) {
    form.complexId = auth.scopedComplexId || complexes.value[0]?.id || ''
  }
}

async function loadResidents(complexId: string) {
  if (!complexId) {
    residents.value = []
    return
  }
  loadingResidents.value = true
  try {
    const result = await getResidents({
      ComplexId: complexId,
      Page: 1,
      PageSize: 500,
      Status: ResidentStatus.Active,
    })
    residents.value = result.items ?? []
  } catch (error) {
    residents.value = []
    notify.error(getErrorMessage(error))
  } finally {
    loadingResidents.value = false
  }
}

async function loadPackages(complexId: string) {
  if (!complexId) {
    packages.value = []
    return
  }
  loadingPackages.value = true
  try {
    const result = await getServiceTypes({
      ComplexId: complexId,
      Name: lockedServiceTypeName.value,
      BillingMode: ServiceBillingMode.Fixed,
      IsActive: true,
      Page: 1,
      PageSize: 200,
    })
    packages.value = result.items ?? []
  } catch (error) {
    packages.value = []
    notify.error(getErrorMessage(error))
  } finally {
    loadingPackages.value = false
  }
}

watch(
  () => form.complexId,
  async (id) => {
    form.residentId = ''
    form.newServiceTypeId = ''
    lastResult.value = null
    await Promise.all([loadResidents(id), loadPackages(id)])
  },
)

async function submit() {
  if (!form.complexId) {
    notify.warning('اختر المجمع')
    return
  }
  if (!form.residentId) {
    notify.warning('اختر الساكن')
    return
  }
  if (!form.newServiceTypeId) {
    notify.warning('اختر الباقة الجديدة')
    return
  }
  saving.value = true
  lastResult.value = null
  try {
    const result = await transferResidentPackage({
      complexId: form.complexId,
      residentId: form.residentId,
      newServiceTypeId: form.newServiceTypeId,
      month: form.month,
      year: form.year,
      asFree: form.asFree,
    })
    const removed =
      result.removedFromPackages?.length > 0
        ? `أُزيل من: ${result.removedFromPackages.join('، ')}`
        : 'لم يكن ضمن باقة أخرى صريحة'
    const billMsg = result.billCreated
      ? `تم إنشاء فاتورة ${form.month}/${form.year} بمبلغ ${formatMoney(result.packageAmount)}${result.isFree ? ' (مجاني)' : ''}`
      : result.billAlreadyExists
        ? `فاتورة ${form.month}/${form.year} موجودة مسبقاً على الباقة الجديدة`
        : 'لم تُنشأ فاتورة'
    lastResult.value = `تم نقل «${result.residentName || 'الساكن'}» إلى «${result.newServiceDisplayName}». ${removed}. ${billMsg}.`
    notify.success('تم نقل الباقة بنجاح')
  } catch (error) {
    notify.error(getErrorMessage(error))
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  try {
    await loadComplexes()
  } catch (error) {
    notify.error(getErrorMessage(error))
  }
  if (form.complexId) {
    await Promise.all([loadResidents(form.complexId), loadPackages(form.complexId)])
  }
})
</script>

<template>
  <div class="page">
    <PageHeader :title="pageTitle" :subtitle="pageSubtitle" />

    <div class="data-panel transfer-panel">
      <div class="form-grid">
        <div v-if="auth.canSelectComplex" class="field">
          <label>المجمع</label>
          <Select
            v-model="form.complexId"
            :options="complexOptions"
            option-label="label"
            option-value="id"
            placeholder="اختر المجمع"
            filter
            append-to="body"
          />
        </div>
        <div class="field full">
          <label>الساكن</label>
          <Select
            v-model="form.residentId"
            :options="residentOptions"
            option-label="label"
            option-value="id"
            placeholder="اختر الساكن"
            filter
            :loading="loadingResidents"
            append-to="body"
          />
        </div>
        <div class="field full">
          <label>الباقة الجديدة</label>
          <Select
            v-model="form.newServiceTypeId"
            :options="packageOptions"
            option-label="label"
            option-value="id"
            placeholder="اختر الباقة"
            filter
            :loading="loadingPackages"
            append-to="body"
          />
          <small v-if="selectedPackage" class="field-hint">
            مبلغ الباقة: {{ formatMoney(selectedPackage.fixedAmount) }}
          </small>
        </div>
        <div class="field">
          <label>من شهر</label>
          <Select
            v-model="form.month"
            :options="monthOptions"
            option-label="label"
            option-value="value"
            append-to="body"
          />
        </div>
        <div class="field">
          <label>السنة</label>
          <Select
            v-model="form.year"
            :options="yearOptions"
            option-label="label"
            option-value="value"
            append-to="body"
          />
        </div>
        <div class="field checkbox-field full">
          <Checkbox v-model="form.asFree" :binary="true" input-id="as-free" />
          <label for="as-free">نقله كمجاني على الباقة الجديدة</label>
        </div>
      </div>

      <div class="actions">
        <Button
          label="تنفيذ النقل"
          icon="pi pi-sync"
          :loading="saving"
          :disabled="!form.residentId || !form.newServiceTypeId"
          @click="submit"
        />
      </div>

      <div v-if="lastResult" class="result-box">{{ lastResult }}</div>

      <ul class="notes">
        <li>يُزال الساكن من باقات نفس النوع الأخرى (كهرباء/غاز/…) ويُضاف للباقة الجديدة.</li>
        <li>تُنشأ فاتورة للشهر المحدد بمبلغ الباقة الجديدة (إن لم تكن موجودة).</li>
        <li>فواتير الأشهر السابقة تبقى على الباقة القديمة كما هي.</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.transfer-panel {
  max-width: 720px;
  padding: 1.25rem 1.35rem 1.5rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 14px;
}

.field.full {
  grid-column: 1 / -1;
}

.field label {
  display: block;
  margin-bottom: 0.35rem;
  font-size: 0.88rem;
  color: var(--muted, #64748b);
}

.checkbox-field {
  display: flex;
  align-items: center;
  gap: 8px;
}

.checkbox-field label {
  margin: 0;
  color: var(--text-strong, #0f172a);
}

.field-hint {
  display: block;
  margin-top: 0.35rem;
  color: var(--muted, #64748b);
  font-size: 0.82rem;
}

.actions {
  margin-top: 1.1rem;
}

.result-box {
  margin-top: 1rem;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #065f46;
  line-height: 1.6;
  font-size: 0.92rem;
}

.notes {
  margin: 1.15rem 0 0;
  padding-right: 1.2rem;
  color: var(--muted, #64748b);
  font-size: 0.86rem;
  line-height: 1.7;
}

@media (max-width: 640px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
