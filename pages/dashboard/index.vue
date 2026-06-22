<template>
  <v-container class="dashboard-wrap py-10">
    <v-row class="mb-4" align="center" justify="space-between">
      <v-col cols="12" md="8">
        <h1 class="dashboard-title">Welcome back, {{ profile?.name || 'Athlete' }}</h1>
        <p class="text-medium-emphasis">Your performance hub for check-ins and memberships.</p>
      </v-col>
      <v-col cols="12" md="4" class="d-flex justify-md-end">
        <v-btn color="primary" variant="outlined" class="text-none" @click="logout">
          Logout
        </v-btn>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="5">
        <v-card rounded="xl" class="panel-card h-100">
          <v-card-title class="text-h6">My Profile</v-card-title>
          <v-card-text class="d-flex align-center ga-4">
            <v-avatar size="78">
              <v-img :src="profile?.image || fallbackAvatar" alt="User avatar" />
            </v-avatar>
            <div>
              <p class="text-h6 mb-1">{{ profile?.name || 'No name' }}</p>
              <p class="text-medium-emphasis mb-0">{{ profile?.email || 'No email' }}</p>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="7">
        <v-card rounded="xl" class="panel-card h-100">
          <v-card-title class="text-h6">My Membership</v-card-title>
          <v-card-text>
            <p class="text-body-1 mb-2">Active Plan: <strong>Monthly</strong></p>
            <p class="text-medium-emphasis mb-0">Renewal date: 30 days from your latest billing cycle.</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-2">
      <v-col cols="12">
        <v-card rounded="xl" class="panel-card">
          <v-card-title class="text-h6">Daily Check-in</v-card-title>
          <v-card-text class="d-flex flex-column flex-sm-row ga-4 align-sm-center">
            <v-btn
              color="primary"
              size="large"
              class="text-none"
              :loading="checkingIn"
              @click="checkInToday"
            >
              Check-in Today
            </v-btn>
            <p v-if="checkInMessage" class="mb-0 text-body-2">{{ checkInMessage }}</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

type SessionProfile = {
  name?: string | null
  email?: string | null
  image?: string | null
}

const fallbackAvatar =
  'https://images.unsplash.com/photo-1615109398623-88346a601842?auto=format&fit=crop&w=200&q=80'

const { data, signOut } = useAuth()
const userStore = useUserStore()
const { post } = useGymApi()

const checkingIn = ref(false)
const checkInMessage = ref('')

const profile = computed<SessionProfile | null>(() => {
  if (data.value?.user) {
    return data.value.user as SessionProfile
  }

  return userStore.user
})

watch(
  () => data.value,
  (session) => {
    userStore.setFromSession(session)
  },
  { immediate: true }
)

const checkInToday = async () => {
  try {
    checkingIn.value = true
    await post('/api/check-in', {
      checkedInAt: new Date().toISOString()
    })
    checkInMessage.value = 'Check-in complete. See you at the next workout.'
  } catch {
    checkInMessage.value = 'Could not complete check-in. Please try again.'
  } finally {
    checkingIn.value = false
  }
}

const logout = async () => {
  userStore.clear()
  await signOut({ callbackUrl: '/' })
}
</script>

<style scoped>
.dashboard-wrap {
  min-height: calc(100vh - 64px);
}

.dashboard-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2.1rem, 4vw, 3.2rem);
  letter-spacing: 0.03em;
}

.panel-card {
  background: linear-gradient(145deg, #151515 8%, #0f0f0f 90%);
  border: 1px solid rgb(255 107 0 / 0.2);
}
</style>
