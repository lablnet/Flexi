import { reactive, autorun } from './reactivity'
import { VNode } from './vdom'
import { patch } from './patch'

export class Flexi {
  private root: HTMLElement
  private state: any
  private renderFn: (state: any) => VNode
  private oldTree: VNode | string | null = null

  constructor(options: { el: string; state: any; render: (state: any) => VNode }) {
    this.root = document.querySelector(options.el)!;
    this.state = reactive(options.state);
    this.renderFn = options.render;

    autorun(() => this.update());
  }

  update() {
    // Render the new tree
    const newTree = this.renderFn(this.state)
    // Patch the old tree with the new tree
    this.oldTree = patch(this.root, this.oldTree, newTree)
  }
  getState() {
    return this.state;
  }
}
