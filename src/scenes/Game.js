import { Container, Graphics, Text, TextStyle } from 'pixi.js'
import { loadState, saveState } from '../state/storage.js'
import { hit, pickup, chord } from '../utils/sound.js'
import { makeButton, label } from '../styles/ui.js'
import { Home } from './Home.js'
import { Score } from './Score.js'

export class Game extends Container {
  constructor(app, sm) {
    super()
    this.app = app
    this.sm = sm

    // Estado
    this.entities = []
    this.level = 1
    this.lives = 3
    this.score = 0
    this.speed = 2.2
    this.dir = 0

    // Timers (ms)
    this.enemyTimer = 0
    this.orbTimer = 0
  }

  // ---------- Spawners ----------
  spawnEnemy() {
    const g = new Graphics()
    g.circle(0, 0, 14).fill({ color: 0xe45757 })
    g.x = Math.random() * this.app.renderer.width
    g.y = -20
    g.vy = this.speed + Math.random() * 2 + this.level * 0.4
    g.type = 'enemy'
    this.addChild(g)
    this.entities.push(g)
  }

  spawnOrb() {
    const g = new Graphics()
    g.circle(0, 0, 10).fill({ color: 0x85e6c5 })
    g.x = Math.random() * this.app.renderer.width
    g.y = -20
    g.vy = this.speed + 1
    g.type = 'orb'
    this.addChild(g)
    this.entities.push(g)
  }

  // ---------- Ciclo de vida ----------
  async enter() {
    const w = this.app.renderer.width
    const h = this.app.renderer.height

    // Botón volver
    const back = makeButton('Volver', () => this.sm.start(Home))
    back.position.set(20, 20)
    this.addChild(back)

    // Jugador
    const color = loadState().easterEgg ? 0xffd166 : 0x3fa9f5
    this.player = new Graphics()
    this.player.circle(0, 0, 16).fill({ color })
    this.player.position.set(w / 2, h - 80)
    this.addChild(this.player)

    // HUD
    this.hud = new Text({
      text: `Vidas: ${this.lives}  |  Puntos: ${this.score}  |  Nivel: ${this.level}`,
      style: new TextStyle({ fill: 0xd3e6ff, fontFamily: 'Arial', fontSize: 16 })
    })
    this.hud.position.set(w - 280, 24)
    this.addChild(this.hud)

    const help = label('← → para moverte. Evita rojos, recoge verdes.', 14, 0xd3e6ff)
    help.anchor.set(0.5); help.position.set(w / 2, h - 32)
    this.addChild(help)

    // Controles
    this.onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') this.dir = -1
      if (e.key === 'ArrowRight') this.dir = 1
    }
    this.onKeyUp = (e) => {
      if ((e.key === 'ArrowLeft' && this.dir === -1) ||
          (e.key === 'ArrowRight' && this.dir === 1)) this.dir = 0
    }
    window.addEventListener('keydown', this.onKeyDown)
    window.addEventListener('keyup', this.onKeyUp)

    // Ticker (binding con scope)
    this.app.ticker.add(this.update, this)
  }

  // ---------- Update ----------
  update() {
    const w = this.app.renderer.width
    const h = this.app.renderer.height

    // Normalizamos a ~"frames" (1 ≈ 16.67ms)
    const dtMS = this.app.ticker.deltaMS
    const dtNorm = dtMS / 16.6667

    // Mover jugador
    this.player.x = Math.max(16, Math.min(w - 16, this.player.x + this.dir * 6 * dtNorm))

    // Spawns con timers (ms)
    this.enemyTimer += dtMS
    this.orbTimer += dtMS
    if (this.enemyTimer >= 500) {  // cada 0.5s (ajusta al gusto)
      this.spawnEnemy()
      this.enemyTimer = 0
    }
    if (this.orbTimer >= 750) {    // cada 0.75s
      this.spawnOrb()
      this.orbTimer = 0
    }

    // Mover entidades
    for (const e of this.entities) e.y += e.vy * dtNorm

    // Limpiar offscreen
    this.entities = this.entities.filter(e => {
      if (e.y > h + 30) { e.destroy(); return false }
      return true
    })

    // Colisiones
    for (const e of [...this.entities]) {
      const dx = e.x - this.player.x
      const dy = e.y - this.player.y
      const r2 = e.type === 'enemy' ? 30 * 30 : 26 * 26
      if (dx * dx + dy * dy < r2) {
        if (e.type === 'enemy') {
          hit()
          e.destroy()
          this.entities = this.entities.filter(x => x !== e)
          this.lives--
          if (this.lives <= 0) return this.gameOver()
        } else {
          pickup()
          e.destroy()
          this.entities = this.entities.filter(x => x !== e)
          this.score += 10
          if (this.score % 50 === 0) { this.level++; this.speed += 0.6; chord() }
        }
      }
    }

    // HUD
    if (this.hud) {
      this.hud.text = `Vidas: ${this.lives}  |  Puntos: ${this.score}  |  Nivel: ${this.level}`
    }
  }

  // ---------- Fin de juego ----------
  gameOver() {
    this.app.ticker.remove(this.update, this)
    const s = loadState()
    const best = Math.max(s.bestScore, this.score)
    const maxLevelReached = Math.max(s.maxLevelReached, this.level)
    saveState({ bestScore: best, lastScore: this.score, maxLevelReached })
    this.sm.start(Score, { score: this.score, level: this.level })
  }

  // ---------- Limpieza ----------
  destroy() {
    window.removeEventListener('keydown', this.onKeyDown)
    window.removeEventListener('keyup', this.onKeyUp)
    this.app.ticker.remove(this.update, this)
    super.destroy({ children: true })
  }
}
