// Sonidos simples con WebAudio (sin assets)
const ctx = new (window.AudioContext || window.webkitAudioContext)()

function beep(freq=440, dur=0.1, type='sine', gain=0.03) {
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = type
  osc.frequency.value = freq
  g.gain.value = gain
  osc.connect(g).connect(ctx.destination)
  const t = ctx.currentTime
  osc.start(t)
  osc.stop(t + dur)
}

export const pickup = () => beep(880, 0.06, 'triangle', 0.05)
export const hit    = () => beep(200, 0.12, 'square', 0.06)
export const chord  = () => { beep(523, 0.2, 'sine', 0.05); beep(659, 0.2, 'sine', 0.05); beep(784, 0.2, 'sine', 0.05) }
