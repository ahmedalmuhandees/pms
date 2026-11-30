import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { getPortal } from '@/api/auth'
import {
  applyComplexBrand,
  resolveComplexFromLocation,
  type ComplexBrandConfig,
} from '@/config/complexes'
import { resolveMediaUrl } from '@/utils/media'

const resolved = resolveComplexFromLocation()

const NEUTRAL_BRAND: ComplexBrandConfig = {
  slug: '',
  name: 'إدارة المجمعات السكنية',
  complexId: '',
  primaryColor: '#0b3d4a',
  logo: '/contract-assets/logo.png',
  loginBackground: '',
}

export const useComplexBrandStore = defineStore('complexBrand', () => {
  const slug = ref<string | null>(resolved.slug)
  const base = ref(resolved.base)
  const config = ref<ComplexBrandConfig | null>(resolved.config)
  const portalLoaded = ref(false)
  const portalMissing = ref(false)
  /** جلسة مجمع آخر تحاول فتح بوابة مختلفة — نعرض 404 بدون هوية المجمع الأجنبي */
  const portalAccessDenied = ref(false)

  const name = computed(() => config.value?.name ?? 'إدارة المجمعات السكنية')
  const logo = computed(() => config.value?.logo ?? '/contract-assets/logo.png')
  const loginBackground = computed(() => config.value?.loginBackground ?? '')
  const primaryColor = computed(() => config.value?.primaryColor ?? '#0b3d4a')
  const complexId = computed(() => config.value?.complexId ?? '')
  const isKnownComplex = computed(() => Boolean(slug.value))

  function apply() {
    applyComplexBrand(config.value)
  }

  function markAccessDenied() {
    portalAccessDenied.value = true
    config.value = { ...NEUTRAL_BRAND }
    apply()
  }

  function loginScope() {
    // سوبر أدمن يتجاهل الباكند هذه القيم؛ مدير/ساكن يحتاجها للعزل
    const id = complexId.value?.trim()
    return {
      complexSlug: slug.value || undefined,
      complexId: id || undefined,
    }
  }

  /**
   * يحمّل بوابة المسار ثم يمنع تطبيق هوية مجمع أجنبي إذا كانت الجلسة لمجمع آخر.
   * يعيد true إن وُجدت مخالفة وصول (يجب توجيه المستخدم لـ 404).
   */
  async function bootstrapForSession(session: {
    isAuthenticated: boolean
    isSuperAdmin: boolean
    userComplexId?: string | null
  }): Promise<boolean> {
    if (!slug.value) {
      portalLoaded.value = true
      return false
    }

    try {
      const portal = await getPortal(slug.value)
      const next: ComplexBrandConfig = {
        slug: portal.slug || slug.value,
        name: portal.nameAr || portal.name || config.value?.name || 'إدارة المجمعات السكنية',
        complexId: portal.complexId || '',
        primaryColor: portal.primaryColor || config.value?.primaryColor || '#0b3d4a',
        logo: resolveMediaUrl(portal.logoUrl) || config.value?.logo || '/contract-assets/logo.png',
        loginBackground:
          resolveMediaUrl(portal.loginBackgroundUrl) || config.value?.loginBackground || '',
      }
      config.value = next
      portalMissing.value = false
    } catch {
      // ابقِ الاحتياطي المحلي؛ السوبر أدمن يدخل بدون مجمع موجود
      portalMissing.value = !complexId.value
    } finally {
      portalLoaded.value = true
    }

    if (session.isAuthenticated && !session.isSuperAdmin) {
      const userCid = (session.userComplexId || '').trim().toLowerCase()
      const portalCid = (complexId.value || '').trim().toLowerCase()

      // بوابة غير معروفة أو مجمع الجلسة لا يطابق مسار الرابط
      if (portalMissing.value || !portalCid || (userCid && userCid !== portalCid)) {
        markAccessDenied()
        return true
      }
    }

    if (!portalAccessDenied.value) {
      apply()
    }
    return false
  }

  async function loadPortal() {
    await bootstrapForSession({
      isAuthenticated: false,
      isSuperAdmin: false,
    })
  }

  return {
    slug,
    base,
    config,
    portalLoaded,
    portalMissing,
    portalAccessDenied,
    name,
    logo,
    loginBackground,
    primaryColor,
    complexId,
    isKnownComplex,
    apply,
    markAccessDenied,
    loginScope,
    loadPortal,
    bootstrapForSession,
  }
})
