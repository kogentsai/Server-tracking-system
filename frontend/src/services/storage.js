// The monitor can share an origin with another app, so its keys are namespaced
// and it never clears storage that belongs to someone else.
export const TOKEN_KEY = 'serverMonitor.token'
export const USER_KEY = 'serverMonitor.user'

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}
