const SEQ = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']

export function listenKonami(cb) {
  let idx = 0
  const onKey = (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
    if (key === SEQ[idx] || key === SEQ[idx]?.toLowerCase()) {
      idx++
      if (idx === SEQ.length) { cb(); idx = 0 }
    } else {
      idx = 0
    }
  }
  window.addEventListener('keydown', onKey)
  return () => window.removeEventListener('keydown', onKey)
}
