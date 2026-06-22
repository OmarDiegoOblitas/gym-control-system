type GymUser = {
  name?: string | null
  email?: string | null
  image?: string | null
}

type AuthSessionLike = {
  user?: GymUser | null
} | null

const STORAGE_KEY = 'gym:user'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null as GymUser | null
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.user?.email)
  },
  actions: {
    setUser(user: GymUser | null) {
      this.user = user

      if (import.meta.client) {
        if (user) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
        } else {
          localStorage.removeItem(STORAGE_KEY)
        }
      }
    },
    setFromSession(session: AuthSessionLike) {
      this.setUser(session?.user || null)
    },
    loadFromStorage() {
      if (!import.meta.client) {
        return
      }

      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) {
        return
      }

      try {
        this.user = JSON.parse(raw) as GymUser
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    },
    clear() {
      this.setUser(null)
    }
  }
})
