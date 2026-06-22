export default defineNuxtRouteMiddleware(async (to) => {
  const { status, getSession } = useAuth()

  if (status.value === 'loading') {
    await getSession()
  }

  if (status.value !== 'authenticated') {
    return navigateTo(
      {
        path: '/',
        query: {
          login: '1',
          redirect: to.fullPath
        }
      },
      { replace: true }
    )
  }
})
