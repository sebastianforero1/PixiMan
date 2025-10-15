import { Container } from 'pixi.js'
import { makeButton, title, label } from '../styles/ui.js'
import { loadState } from '../state/storage.js'
import { Home } from './Home.js'
import { Game } from './Game.js'

export class Score extends Container {
  constructor(app, sm) {
    super()
    this.app = app
    this.sm = sm
  }

  async enter(data = {}) {
    const w = this.app.renderer.width
    const h = this.app.renderer.height
    const s = loadState()

    const ttl = title('PUNTAJE')
    ttl.anchor.set(0.5)
    ttl.position.set(w/2, 140)
    this.addChild(ttl)

    const last = label(`Último puntaje: ${data.score ?? s.lastScore}`)
    last.anchor.set(0.5)
    last.position.set(w/2, 200)
    const best = label(`Mejor puntaje: ${s.bestScore}`)
    best.anchor.set(0.5)
    best.position.set(w/2, 240)
    const lvl = label(`Nivel alcanzado: ${data.level ?? s.maxLevelReached}`)
    lvl.anchor.set(0.5)
    lvl.position.set(w/2, 280)
    this.addChild(last, best, lvl)

    const b1 = makeButton('Volver al Menú', () => this.sm.start(Home))
    b1.position.set(w/2 - 130, h - 120)
    const b2 = makeButton('Jugar de nuevo', () => this.sm.start(Game))
    b2.position.set(w/2 - 130, h - 60)
    this.addChild(b1, b2)
  }
}
