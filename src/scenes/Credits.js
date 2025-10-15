import { Container } from 'pixi.js'
import { makeButton, title, label } from '../styles/ui.js'
import { Home } from './Home.js'

export class Credits extends Container {
  constructor(app, sm) {
    super()
    this.app = app
    this.sm = sm
  }

  async enter() {
    const w = this.app.renderer.width
    const h = this.app.renderer.height

    const ttl = title('CRÉDITOS')
    ttl.anchor.set(0.5)
    ttl.position.set(w/2, 120)
    this.addChild(ttl)

    const l1 = label('Proyecto académico – PixiJS + Vite', 20)
    l1.anchor.set(0.5); l1.position.set(w/2, 200)
    const l2 = label('UI personalizada · Animaciones · Sonidos · Persistencia', 16)
    l2.anchor.set(0.5); l2.position.set(w/2, 240)
    const l3 = label('Bonus: Easter egg (Konami)', 16)
    l3.anchor.set(0.5); l3.position.set(w/2, 270)
    this.addChild(l1, l2, l3)

    const b = makeButton('Volver', () => this.sm.start(Home))
    b.position.set(w/2 - 130, h - 80)
    this.addChild(b)
  }
}
