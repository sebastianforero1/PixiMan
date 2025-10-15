import { Container, Graphics } from 'pixi.js'
import { label, title } from '../styles/ui.js'
import { Home } from './Home.js'

export class Splash extends Container {
  constructor(app, sm) {
    super()
    this.app = app
    this.sm = sm
  }

  async enter() {
    const w = this.app.renderer.width
    const h = this.app.renderer.height

    const panel = new Graphics()
    panel.roundRect(w*0.2, h*0.25, w*0.6, h*0.3, 18)
    panel.fill(0x101a36).stroke({ color: 0x2e3b61, width: 4 })
    this.addChild(panel)

    const t = title('PIXIMAN: RUN & DODGE')
    t.anchor.set(0.5)
    t.position.set(w/2, h/2 - 20)
    this.addChild(t)

    const l = label('Cargando… (no hay assets externos)')
    l.anchor.set(0.5)
    l.position.set(w/2, h/2 + 20)
    this.addChild(l)

    await new Promise(r => setTimeout(r, 800))
    this.sm.start(Home)
  }

  onResize() {}
  destroy() { super.destroy({ children: true }) }
}
