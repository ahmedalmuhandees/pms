<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterView, useRouter } from 'vue-router'
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'
import { useAuthStore } from '@/stores/auth'
import { useComplexBrandStore } from '@/stores/complexBrand'

const brand = useComplexBrandStore()
const auth = useAuthStore()
const router = useRouter()
const bootstrapped = ref(false)

onMounted(async () => {
  const denied = await brand.bootstrapForSession({
    isAuthenticated: auth.isAuthenticated,
    isSuperAdmin: auth.isSuperAdmin,
    userComplexId: auth.user?.complexId,
  })

  if (denied) {
    await router.replace({ name: 'complex-not-found' })
  }

  bootstrapped.value = true
})
</script>

<template>
  <Toast position="top-left" />
  <ConfirmDialog />
  <RouterView v-if="bootstrapped" />
</template>
