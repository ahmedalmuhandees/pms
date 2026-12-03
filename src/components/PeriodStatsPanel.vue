<script setup lang="ts">
import { computed } from 'vue'
import PeriodBoxFilter from '@/components/PeriodBoxFilter.vue'
import { monthOptions } from '@/utils/enums'

export type PeriodStatVariant = 'default' | 'warn' | 'paid'

export interface PeriodStatCard {
  label: string
  value: string
  meta?: string
  variant?: PeriodStatVariant
}

const month = defineModel<number | null>('month', { default: null })
const year = defineModel<number | null>('year', { default: null })

const props = withDefaults(
  defineProps<{
    cards?: PeriodStatCard[]
    yearCount?: number
    showPeriodFilter?: boolean
  }>(),
  {
    cards: () => [],
    yearCount: 6,
    showPeriodFilter: true,
  },
)

const emit = defineEmits<{
  change: []
}>()

const periodLabel = computed(() => {
  const monthName = month.value
    ? monthOptions.find((m) => m.value === month.value)?.label
    : null
  if (monthName && year.value) return `${monthName} ${year.value}`
  if (year.value) return `سنة ${year.value}`
  if (monthName) return monthName
  return 'كل الفترات'
})

function onPeriodChange() {
  emit('change')
}

defineExpose({ periodLabel })
</script>

<template>
  <div class="period-stats-panel">
    <div v-if="cards.length" class="stats-grid" :style="{ '--cols': Math.min(cards.length, 4) }">
      <div
        v-for="(card, idx) in cards"
        :key="`${card.label}-${idx}`"
        class="stat-card"
        :class="{
          'is-warn': card.variant === 'warn',
          'is-paid': card.variant === 'paid',
        }"
      >
        <span class="stat-label">{{ card.label }}</span>
        <strong>{{ card.value }}</strong>
        <small v-if="card.meta" class="stat-meta">{{ card.meta }}</small>
      </div>
    </div>

    <PeriodBoxFilter
      v-if="showPeriodFilter"
      v-model:month="month"
      v-model:year="year"
      :year-count="yearCount"
      @change="onPeriodChange"
    />
  </div>
</template>

<style scoped>
.period-stats-panel {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr));
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.stat-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 0.85rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.stat-card.is-warn {
  background: #fff7ed;
  border-color: #fed7aa;
}

.stat-card.is-paid {
  background: #ecfdf5;
  border-color: #a7f3d0;
}

.stat-label {
  color: var(--muted);
  font-size: 0.82rem;
}

.stat-meta {
  color: var(--muted);
  font-size: 0.75rem;
}

.stat-card strong {
  font-size: 1.15rem;
  font-weight: 800;
}

@media (max-width: 960px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
