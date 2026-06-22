<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" temporary location="left">
      <v-list density="comfortable" nav>
        <v-list-item
          v-for="link in navLinks"
          :key="link.label"
          :to="link.to"
          :title="link.label"
          @click="drawer = false"
        />
      </v-list>
      <template #append>
        <div class="pa-4">
          <v-btn
            v-if="!isAuthenticated"
            block
            color="primary"
            size="large"
            @click="openLoginModal"
          >
            Login
          </v-btn>
          <v-btn
            v-else
            block
            color="primary"
            size="large"
            to="/dashboard"
          >
            Dashboard
          </v-btn>
        </div>
      </template>
    </v-navigation-drawer>

    <v-app-bar class="gym-app-bar" elevation="1">
      <template #prepend>
        <v-app-bar-nav-icon class="d-md-none" @click="drawer = !drawer" />
      </template>

      <v-toolbar-title class="brand-title">Titan Forge</v-toolbar-title>

      <div class="d-none d-md-flex align-center ga-2">
        <v-btn
          v-for="link in navLinks"
          :key="link.label"
          :to="link.to"
          variant="text"
          class="nav-link"
        >
          {{ link.label }}
        </v-btn>
      </div>

      <v-spacer />

      <v-btn
        v-if="!isAuthenticated"
        color="primary"
        variant="flat"
        class="text-none"
        @click="openLoginModal"
      >
        Login
      </v-btn>

      <v-btn
        v-else
        class="text-none"
        color="primary"
        variant="outlined"
        to="/dashboard"
      >
        {{ userStore.user?.name || 'Dashboard' }}
      </v-btn>
    </v-app-bar>

    <v-main>
      <slot />
    </v-main>

    <LoginModal v-model="showLoginModal" gym-name="Titan Forge Gym" />
  </v-app>
</template>

<script setup lang="ts">
import LoginModal from '~/components/auth/LoginModal.vue'

const route = useRoute()
const drawer = ref(false)
const showLoginModal = ref(false)

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Classes', to: '/#classes' },
  { label: 'Pricing', to: '/#pricing' },
  { label: 'Contact', to: '/#contact' }
]

const { status, data } = useAuth()
const userStore = useUserStore()

const isAuthenticated = computed(() => status.value === 'authenticated')

const openLoginModal = () => {
  showLoginModal.value = true
}

const closeLoginQueryFlag = async () => {
  if (!('login' in route.query)) {
    return
  }

  const query = { ...route.query }
  delete query.login

  await navigateTo({ path: route.path, query }, { replace: true })
}

watch(
  () => data.value,
  (session) => {
    userStore.setFromSession(session)
  },
  { immediate: true }
)

watch(
  () => route.query.login,
  (loginQuery) => {
    if (loginQuery === '1') {
      showLoginModal.value = true
    }
  },
  { immediate: true }
)

watch(showLoginModal, (opened) => {
  if (!opened) {
    closeLoginQueryFlag()
  }
})

onMounted(() => {
  userStore.loadFromStorage()
})
</script>

<style scoped>
.gym-app-bar {
  border-bottom: 1px solid color-mix(in srgb, var(--gym-primary) 25%, transparent);
  backdrop-filter: blur(6px);
  background: color-mix(in srgb, #0a0a0a 92%, #121212);
}

.brand-title {
  font-family: 'Bebas Neue', sans-serif;
  letter-spacing: 0.08em;
  font-size: 1.7rem;
}

.nav-link {
  letter-spacing: 0.04em;
}
</style>
