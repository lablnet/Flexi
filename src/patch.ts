import { VNode, createElement } from './vdom'

export function patch (
  parent: Node,
  oldNode: VNode | string | null,
  newNode: VNode | string
) {
  // If the old node is null, append the new node to the parent
  if (!oldNode) {
    // Append the new node to the parent
    parent.appendChild(createElement(newNode))
    return newNode
  }

  // If the old node or new node is a string, replace the old node with the new node
  if (typeof oldNode === 'string' || typeof newNode === 'string') {
    // If the old node is not equal to the new node, replace the old node with the new node
    if (oldNode !== newNode) {
      // Create a new element for the new node
      const newEl = createElement(newNode)
      // Replace the old node with the new node
      parent.replaceChild(newEl, parent.firstChild!)
      // Return the new node
      return newNode
    }
    // If the old node is equal to the new node, return the old node
    return oldNode
  }

  // If the old node tag is not equal to the new node tag, replace the old node with the new node
  if (oldNode.tag !== newNode.tag) {
    // Create a new element for the new node
    const newEl = createElement(newNode)
    // Replace the old node with the new node
    parent.replaceChild(newEl, parent.firstChild!)
    // Return the new node
    return newNode
  }

  // Get the first child of the parent
  const el = parent.firstChild as HTMLElement;

  // update props.
  for (const [key, value] of Object.entries(newNode.props ?? {})) {
    // If the property is not a function, set the attribute
    el.setAttribute(key, value);
  }

  // Children (basic: re-render all)
  el.innerHTML = "";

  for (const child of newNode.children ?? []) {
    el.appendChild(createElement(child));
  }

  return newNode;
}
