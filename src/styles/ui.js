import { Container, Graphics, Text, TextStyle } from 'pixi.js'

export function makeButton(label, onClick) {
  // raíz tipo Container (✅ recomendado en v8)
  const root = new Container()
  root.eventMode = 'static'
  root.cursor = 'pointer'
  root.on('pointertap', onClick)

  // fondo
  const bg = new Graphics()
  bg.roundRect(0, 0, 260, 56, 12)
  bg.fill({ color: 0x1f2a44 })
  bg.stroke({ color: 0x85e6c5, width: 2 })
  root.addChild(bg)

  // texto
  const txt = new Text({
    text: label,
    style: new TextStyle({
      fill: 0x85e6c5,
      fontFamily: 'Arial',
      fontSize: 20,
      fontWeight: '700'
    })
  })
  txt.anchor.set(0.5)
  txt.position.set(130, 28)
  root.addChild(txt)

  return root
}

export function title(text) {
  return new Text({
    text,
    style: new TextStyle({
      fill: 0xffffff,
      fontFamily: 'Arial',
      fontSize: 48,
      fontWeight: '900',
      dropShadow: true,
      dropShadowAlpha: 0.35,
      dropShadowDistance: 2
    })
  })
}

export function label(text, size = 18, color = 0xd3e6ff) {
  return new Text({
    text,
    style: new TextStyle({ fill: color, fontFamily: 'Arial', fontSize: size })
  })
}
