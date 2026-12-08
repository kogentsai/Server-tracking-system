// Vite's base ('/' locally, '/monitor/' when hosted under a sub-path)
export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '')

// '/login' -> '/monitor/login'
export const appUrl = (path) => `${BASE_PATH}${path}`

// '/monitor/dashboard' -> '/dashboard'
export function currentAppPath() {
  const { pathname } = window.location
  if (BASE_PATH && pathname.startsWith(BASE_PATH)) {
    return pathname.slice(BASE_PATH.length) || '/'
  }
  return pathname
}
