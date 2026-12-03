<script setup lang="ts">
import { computed } from 'vue'
import { monthOptions } from '@/utils/enums'

const month = defineModel<number | null>('month', { default: null })
const year = defineModel<number | null>('year', { default: null })

const props = withDefaults(
  defineProps<{
    /** عدد السنوات المعروضة (من السنة الحالية للخلف) */
    yearCount?: number
    allowClearYear?: boolean
    allowClearMonth?: boolean
  }>(),
  {
    yearCount: 6,
    allowClearYear: true,
    allowClearMonth: true,
  },
)

const emit = defineEmits<{
  change: []
}>()

const years = computed(() => {
  const current = new Date().getFullYear()
  return Array.from({ length: props.yearCount }, (_, i) => current - i)
})

function pickYear(value: number | null) {
  year.value = value
  emit('change')
}

function pickMonth(value: number | null) {
  month.value = value
  emit('change')
}
</script>

<template>
  <div class="period-box-filter">
    <div class="period-row">
      <div class="period-row__label">السنة</div>
      <div class="period-boxes period-boxes--years">
        <button
          v-if="allowClearYear"
          type="button"
          class="period-box"
          :class="{ 'is-active': year == null }"
          @click="pickYear(null)"
        >
          الكل
        </button>
        <button
          v-for="y in years"
          :key="y"
          type="button"
          class="period-box"
          :class="{ 'is-active': year === y }"
          @click="pickYear(y)"
        >
          {{ y }}
        </button>
      </div>
    </div>

    <div class="period-row">
      <div class="period-row__label">الشهر</div>
      <div class="period-boxes period-boxes--months">
        <button
          v-if="allowClearMonth"
          type="button"
          class="period-box"
          :class="{ 'is-active': month == null }"
          @click="pickMonth(null)"
        >
          الكل
        </button>
        <button
          v-for="m in monthOptions"
          :key="m.value"
          type="button"
          class="period-box"
          :class="{ 'is-active': month === m.value }"
          :title="m.label"
          @click="pickMonth(m.value)"
        >
          <span class="period-box__num">{{ m.value }}</span>
          <span class="period-box__name">{{ m.label }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.period-box-filter {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  margin-bottom: 1rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
}

.period-row {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.period-row__label {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--muted);
}

.period-boxes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.period-boxes--months {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(4.6rem, 1fr));
  gap: 0.4rem;
}

.period-box {
  appearance: none;
  margin: 0;
  min-height: 2.65rem;
  padding: 0.4rem 0.55rem;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface-2);
  color: var(--text);
  font: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background var(--duration) var(--ease),
    border-color var(--duration) var(--ease),
    color var(--duration) var(--ease),
    box-shadow var(--duration) var(--ease),
    transform 0.15s var(--ease);
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.05rem;
  line-height: 1.15;
}

.period-boxes--years .period-box {
  min-width: 4.4rem;
  flex-direction: row;
}

.period-box:hover {
  border-color: color-mix(in srgb, var(--brand-mid) 45%, var(--border));
  background: var(--brand-soft);
}

.period-box.is-active {
  background: var(--brand);
  border-color: var(--brand);
  color: #fff;
  box-shadow: 0 4px 12px var(--brand-glow);
}

.period-box:active {
  transform: scale(0.97);
}

.period-box__num {
  font-size: 0.95rem;
  font-weight: 800;
}

.period-box__name {
  font-size: 0.68rem;
  font-weight: 600;
  opacity: 0.9;
}

.period-box.is-active .period-box__name {
  opacity: 0.92;
}

@media (max-width: 640px) {
  .period-boxes--months {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .period-box__name {
    font-size: 0.62rem;
  }
}
</style>
