export const useGymApi = () => {
  const config = useRuntimeConfig()

  const request = async <T>(path: string, options: Record<string, unknown> = {}) => {
    return await $fetch<T>(path, {
      baseURL: config.public.gymApiBaseUrl,
      ...options
    })
  }

  return {
    get: <T>(path: string, options: Record<string, unknown> = {}) =>
      request<T>(path, { method: 'GET', ...options }),
    post: <T>(path: string, body: unknown, options: Record<string, unknown> = {}) =>
      request<T>(path, { method: 'POST', body, ...options }),
    put: <T>(path: string, body: unknown, options: Record<string, unknown> = {}) =>
      request<T>(path, { method: 'PUT', body, ...options }),
    remove: <T>(path: string, options: Record<string, unknown> = {}) =>
      request<T>(path, { method: 'DELETE', ...options })
  }
}
