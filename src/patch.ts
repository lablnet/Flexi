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

  // // Only update props if el is an HTMLElement
  // if (el && el.nodeType === Node.ELEMENT_NODE) {
  //   const htmlEl = el as HTMLElement;
  //   // update props.
  //   for (const [key, value] of Object.entries(newNode.props ?? {})) {
  //     // If the property is not a function, set the attribute
  //     htmlEl.setAttribute(key, value);
  //   }
  // }

  // Children (basic: re-render all)
  el.innerHTML = "";

  for (const child of newNode.children ?? []) {
    el.appendChild(createElement(child));
  }

  return newNode;
  // // Patch the children - only if el is an HTMLElement
  // if (el && el.nodeType === Node.ELEMENT_NODE) {
  //   patchChildren(el as HTMLElement, oldNode.children, newNode.children)
  // }

}

function patchChildren(parentEl: HTMLElement, oldChildren: Array<VNode | string> = [], newChildren: Array<VNode | string> = []) {

  // Get the length of the old children and new children
  const maxLen = Math.max(oldChildren.length, newChildren.length);

  // Loop through the old children and new children
  for (let i = 0; i < maxLen; i++) {
    // Get the old child and new child
    const oldChild = oldChildren[i];
    const newChild = newChildren[i];

    // If the old child is not present, mount the new child
    if (!oldChild) {
      // Mount new
      parentEl.appendChild(createElement(newChild!));
    } else if (!newChild) {
      // Remove old
      const childNode = parentEl.childNodes[i];
      if (childNode) {
        parentEl.removeChild(childNode);
      }
    } else if (typeof oldChild === "string" && typeof newChild === "string") {
      // If the old child is a string and the new child is a string, update the text content
      // Text diff
      if (oldChild !== newChild) {
        // Update the text content
        const childNode = parentEl.childNodes[i];
        if (childNode) {
          childNode.textContent = newChild;
        }
      }
    } else if (typeof oldChild !== "string" && typeof newChild !== "string" && oldChild.tag === newChild.tag) {
      // If the old child is not a string and the new child is not a string and the old child tag is equal to the new child tag, recurse
      const childNode = parentEl.childNodes[i];
      if (childNode) {
        // Recurse
        patch(childNode, oldChild, newChild);
      }
    } else {
      // If the old child is not a string and the new child is not a string and the old child tag is not equal to the new child tag, replace the node
      const childNode = parentEl.childNodes[i];
      if (childNode) {
        parentEl.replaceChild(createElement(newChild), childNode);
      }
    }
  }
}
