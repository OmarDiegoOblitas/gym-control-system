export default defineEventHandler(async (event) => {
  const body = await readBody<{ checkedInAt?: string }>(event)

  // Ready for future persistence with MongoDB/PostgreSQL in Node 22 backend.
  return {
    ok: true,
    checkedInAt: body.checkedInAt || new Date().toISOString(),
    message: 'Check-in successfully registered.'
  }
})
