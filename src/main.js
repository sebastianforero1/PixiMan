import { Application, Container } from 'pixi.js'
import { SceneManager } from './engine/SceneManager.js'
import { Splash } from './scenes/Splash.js'


const app = new Application()
await app.init({
background: '#0b1020',
resizeTo: window,
antialias: true
})


document.getElementById('app').appendChild(app.canvas)


// Contenedor raíz + SceneManager
const root = new Container()
app.stage.addChild(root)


const scenes = new SceneManager(app, root)
scenes.start(Splash)


// Resize helpers (UI responsiva)
window.addEventListener('resize', () => {
if (scenes.current?.onResize) scenes.current.onResize()
})