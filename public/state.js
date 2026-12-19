'use strict'

// The page picks its theme before first paint. All later storage access lives here.
const preferences = {
  savedModels(isModel) {
    try {
      const ids = JSON.parse(localStorage.getItem('frontier.saved'))
      if (Array.isArray(ids)) return new Set(ids.filter((id) => typeof id === 'string' && isModel(id)))
    } catch {
      // Storage can be disabled or contain an invalid legacy value.
    }
    return new Set()
  },
  save(key, value) {
    try {
      localStorage.setItem('frontier.' + key, JSON.stringify(value))
      return true
    } catch {
      return false
    }
  },
}
