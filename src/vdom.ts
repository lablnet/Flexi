export type VNode = {
  tag: string // The tag of the node
  props?: Record<string, any> // The properties of the node
  children?: Array<VNode | string> // The children of the node
}

/**
 * h is a function that will return a new VNode
 * 
 * @param tag - The tag of the node
 * @param props - The properties of the node
 * @param children - The children of the node
 *
 * @returns The new VNode
 *
 * @since 0.0.1
 * @author Muhammad Umer Farooq <umer@lablnet.com>
 */
export function h(tag: string, props: Record<string, any>, children: Array<VNode | string>) {
  return {
    tag,
    props,
    children
  }
}

/**
 * createElement is a function that will create a new element
 * 
 * @param vnode - The vnode to create an element for
 * 
 * @returns The new element
 * 
 * @since 0.0.1
 * @author Muhammad Umer Farooq <umer@lablnet.com>
 */
export function createElement(vnode: VNode | string): Node {
    // If the vnode is a string, create a text node
    if (typeof vnode === 'string') {
        // A text node is a node that contains only text
        return document.createTextNode(vnode)
    }

    // Create a new element.
    const el = document.createElement(vnode.tag);

    // For each property of the vnode, add it to the element
    for (const [key, value] of Object.entries(vnode.props ?? {})) {
        // If the property starts with 'on' and is a function, add an event listener
        if (key.startsWith('on') && typeof value === 'function') {
            // Add an event listener
            // The event listener is the function that will be called when the event is triggered
            // We slice the key to remove the 'on' prefix and convert it to lowercase
            el.addEventListener(key.slice(2).toLowerCase(), value);
        } else {
            // If the property is not a function, set the attribute
            el.setAttribute(key, value);
        }
    }

    // For each child of the vnode, append it to the element
    for (const child of vnode.children ?? []) {
        // Create a new element for the child
        // The child can be a string or a VNode
        // Recursively create the child element
        el.appendChild(createElement(child));
    }

    return el;
}
