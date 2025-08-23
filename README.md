# Flexi - A Lightweight Reactive Framework

A minimal reactive framework built for learning purposes to understand how modern frontend frameworks like Vue.js and React work under the hood. Flexi demonstrates the core concepts of reactivity and virtual DOM diffing.

## 🎯 Learning Objectives

This project is designed to help you understand:

- **Reactivity System**: How automatic dependency tracking and re-rendering works
- **Virtual DOM**: How VDOM diffing and patching algorithms function
- **Component Lifecycle**: How frameworks manage component updates
- **State Management**: How reactive state triggers UI updates

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd Flexi

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Basic Usage

```typescript
import { Flexi } from "./src/index";
import { h } from "./src/vdom";

const app = new Flexi({
  el: "#app",
  state: { count: 0 },
  render: (state) =>
    h("div", { class: "counter" }, [
      h("h1", {}, [`Count: ${state.count}`]),
      h("button", { onClick: () => state.count++ }, ["Increment"]),
      h("button", { onClick: () => state.count-- }, ["Decrement"]),
    ]),
});
```

## 📚 Core Concepts Explained

### 1. Reactivity System (`src/reactivity.ts`)

The reactivity system is the heart of modern frameworks. It automatically tracks dependencies and re-runs effects when data changes.

#### Key Concepts:
- **Reactive Objects**: Wrapped with `Proxy` to intercept property access
- **Dependency Tracking**: Uses `WeakMap` and `Set` to track which effects depend on which properties
- **Effect System**: `autorun` function that automatically re-executes when dependencies change

```typescript
// How it works internally:
const state = reactive({ count: 0 });

autorun(() => {
  console.log(`Count is: ${state.count}`); // Automatically tracks state.count
});

state.count++; // Automatically triggers the effect above
```

#### Learning Points:
- **Proxy API**: How JavaScript proxies enable reactive behavior
- **Dependency Collection**: How frameworks know what to re-run

### 2. Virtual DOM (`src/vdom.ts`)

Virtual DOM is an abstraction over the real DOM that enables efficient updates.

#### Key Concepts:
- **VNode Structure**: Lightweight representation of DOM elements
- **Hyperscript Function**: `h()` function for creating VNodes
- **Element Creation**: Converting VNodes to real DOM elements

```typescript
// VNode structure:
interface VNode {
  tag: string;
  props: Record<string, any>;
  children: Array<VNode | string>;
}

// Creating VNodes:
const vnode = h("div", { class: "container" }, [
  h("h1", {}, ["Hello World"]),
  h("button", { onClick: handleClick }, ["Click me"])
]);
```

#### Learning Points:
- **DOM Abstraction**: Why VDOM exists and its benefits
- **Element Creation**: How VNodes become real DOM elements
- **Props Handling**: How attributes and event handlers are applied

### 3. Diffing and Patching (`src/patch.ts`)

The diffing algorithm compares old and new VNodes to determine the minimal DOM updates needed.

#### Key Concepts:
- **Tree Diffing**: Comparing VNode trees efficiently
- **Keyed Updates**: Optimizing list updates
- **DOM Patching**: Applying changes to the real DOM

```typescript
// The patch function signature:
patch(parent: Node, oldNode: VNode | string | null, newNode: VNode | string)
```

#### Learning Points:
- **Diffing Strategies**: How to efficiently compare trees
- **Update Batching**: Minimizing DOM operations
- **Error Handling**: Dealing with DOM structure mismatches

## 🏗️ Architecture Overview

```
src/
├── index.ts          # Main framework class
├── reactivity.ts     # Reactive state management
├── vdom.ts          # Virtual DOM implementation
└── patch.ts         # Diffing and patching algorithm
```

### Framework Flow

1. **Initialization**: Create reactive state and render initial VDOM
2. **Dependency Tracking**: `autorun` tracks which state properties are accessed
3. **State Changes**: When state changes, effects are automatically triggered
4. **Re-rendering**: New VDOM tree is created from current state
5. **Diffing**: Old and new VDOM trees are compared
6. **Patching**: Minimal DOM updates are applied

## 📖 Examples

### Counter Example (`examples/counter.ts`)

A simple counter demonstrating basic reactivity:

```typescript
const app = new Flexi({
  el: "#app",
  state: { count: 0 },
  render: (state) =>
    h("div", { class: "counter" }, [
      h("h1", {}, [`Count: ${state.count}`]),
      h("button", { onClick: () => state.count++ }, ["Increment"]),
      h("button", { onClick: () => state.count-- }, ["Decrement"]),
    ]),
});
```

### Todo List Example

```typescript
const app = new Flexi({
  el: "#app",
  state: { 
    todos: [],
    newTodo: ""
  },
  render: (state) =>
    h("div", { class: "todo-app" }, [
      h("input", {
        value: state.newTodo,
        onInput: (e) => state.newTodo = e.target.value
      }, []),
      h("button", {
        onClick: () => {
          if (state.newTodo.trim()) {
            state.todos.push(state.newTodo);
            state.newTodo = "";
          }
        }
      }, ["Add Todo"]),
      h("ul", {}, 
        state.todos.map(todo => h("li", {}, [todo]))
      )
    ]),
});
```

## 🔧 Development

### Running Examples

```bash
# Start development server
pnpm dev

# Build for production
pnpm build
```

### Project Structure

```
Flexi/
├── src/              # Core framework code
├── examples/         # Example applications
├── dist/            # Built files
└── package.json     # Dependencies and scripts
```

## 🧠 Deep Dive: How It All Works Together

### 1. State Changes Trigger Updates

```typescript
// When you do this:
state.count++;

// Here's what happens internally:
// 1. Proxy intercepts the set operation
// 2. Notifies all effects that depend on 'count'
// 3. Triggers re-render
// 4. Creates new VDOM tree
// 5. Diffs with old tree
// 6. Patches DOM with minimal changes
```

### 2. Dependency Tracking in Action

```typescript
autorun(() => {
  // This effect depends on state.count
  console.log(state.count);
  
  // And this effect depends on state.name
  console.log(state.name);
});

// When state.count changes, only the first console.log re-runs
// When state.name changes, only the second console.log re-runs
```

### 3. VDOM Diffing Process

```typescript
// Old VDOM:
h("div", {}, [h("span", {}, ["Hello"])])

// New VDOM:
h("div", {}, [h("span", {}, ["World"])])

// Diffing result:
// - Same tag (div) ✓
// - Same tag (span) ✓
// - Different text content → Update textContent
```

## 🎓 Learning Resources

To better understand the concepts implemented here:

- **Reactivity**: Read about Vue 3's Composition API and React's useState
- **Virtual DOM**: Study React's reconciliation algorithm
- **Diffing**: Learn about the diffing strategies used in React and Vue
- **Proxy API**: MDN documentation on JavaScript Proxies

## 🤝 Contributing

This is a learning project! Feel free to:

- Add more examples
- Implement additional features (computed properties, watchers, etc.)
- Improve the diffing algorithm
- Add tests
- Document more learning concepts

## 📄 License

MIT License - feel free to use this for learning and experimentation!

---

**Happy Learning! 🚀**

This framework demonstrates the fundamental concepts that power modern frontend frameworks. Understanding these concepts will make you a better developer and help you appreciate the complexity and elegance of frameworks like React, Vue, and Svelte.
