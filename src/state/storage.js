const KEY = 'piximan_state'

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : { bestScore: 0, lastScore: 0, maxLevelReached: 1, easterEgg: false }
  } catch {
    return { bestScore: 0, lastScore: 0, maxLevelReached: 1, easterEgg: false }
  }
}

export function saveState(patch) {
  const current = loadState()
  const merged = { ...current, ...patch }
  localStorage.setItem(KEY, JSON.stringify(merged))
  return merged
}
