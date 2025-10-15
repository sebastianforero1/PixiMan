export class SceneManager {
constructor(app, root) {
this.app = app
this.root = root
this.current = null
}


async start(SceneKlass, data = {}) {
if (this.current?.destroy) {
this.current.destroy()
this.root.removeChild(this.current)
}
this.current = new SceneKlass(this.app, this)
this.root.addChild(this.current)
if (this.current?.enter) await this.current.enter(data)
}
}