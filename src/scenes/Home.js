import { Container } from 'pixi.js'
import { makeButton, title, label } from '../styles/ui.js'
import { listenKonami } from '../utils/konami.js'
import { saveState, loadState } from '../state/storage.js'
import { Game } from './Game.js'
import { Score } from './Score.js'
import { Credits } from './Credits.js'

export class Home extends Container {
  constructor(app, sm) {
    super()
    this.app = app
    this.sm = sm
    this.offKonami = null
  }

  async enter() {
    const w = this.app.renderer.width
    const h = this.app.renderer.height

    const ttl = title('MENÚ PRINCIPAL')
    ttl.anchor.set(0.5)
    ttl.position.set(w/2, 120)
    this.addChild(ttl)

    const s = loadState()
    const stats = label(`Mejor puntaje: ${s.bestScore}  |  Nivel máx: ${s.maxLevelReached}`)
    stats.anchor.set(0.5)
    stats.position.set(w/2, 170)
    this.addChild(stats)

    const b1 = makeButton('JUGAR', () => this.sm.start(Game))
    b1.position.set(w/2 - 130, h/2 - 20)
    const b2 = makeButton('PUNTAJE', () => this.sm.start(Score, { fromHome: true }))
    b2.position.set(w/2 - 130, h/2 + 50)
    const b3 = makeButton('CRÉDITOS', () => this.sm.start(Credits))
    b3.position.set(w/2 - 130, h/2 + 120)

    this.addChild(b1, b2, b3)

    const hint = label('Easter egg: ↑ ↑ ↓ ↓ ← → ← → B A')
    hint.anchor.set(0.5)
    hint.position.set(w/2, h - 60)
    this.addChild(hint)

    this.offKonami = listenKonami(() => {
      saveState({ easterEgg: true })
      alert('Easter egg activado: Skin secreta disponible!')
    })
  }

  destroy() {
    this.offKonami?.()
    super.destroy({ children: true })
  }
}
