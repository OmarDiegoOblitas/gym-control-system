<template>
  <v-dialog v-model="dialogModel" max-width="460">
    <v-card class="login-card" rounded="xl">
      <v-card-item>
        <template #append>
          <v-btn icon="mdi-close" variant="text" @click="dialogModel = false" />
        </template>
        <v-card-title class="text-h5 font-weight-bold">
          Welcome to {{ gymName }}
        </v-card-title>
        <v-card-subtitle class="pt-2">
          Sign in with Google to access check-ins, membership status, and your dashboard.
        </v-card-subtitle>
      </v-card-item>

      <v-card-text>
        <v-btn
          block
          color="primary"
          size="large"
          prepend-icon="mdi-google"
          class="text-none"
          :loading="isLoading"
          :disabled="isLoading || status === 'loading'"
          @click="continueWithGoogle"
        >
          Continue with Google
        </v-btn>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue: boolean
    gymName?: string
  }>(),
  {
    gymName: 'Titan Forge Gym'
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const isLoading = ref(false)
const { signIn, status } = useAuth()

const dialogModel = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:modelValue', value)
})

const continueWithGoogle = async () => {
  try {
    isLoading.value = true
    await signIn('google', { callbackUrl: '/dashboard' })
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.login-card {
  background: linear-gradient(160deg, #151515 10%, #0d0d0d 100%);
  border: 1px solid color-mix(in srgb, var(--gym-primary) 35%, transparent);
}
</style>
