export type Watcher = () => void

let currentWatcher: Watcher | null = null

/**
 * autorun is a function that will run the watcher function and track the dependencies
 * 
 * @param watcher - The function to run and track the dependencies
 *
 * @returns void
 * 
 * @since 0.0.1
 * @author Muhammad Umer Farooq <umer@lablnet.com>
 */
export function autorun (watcher: Watcher) {
  currentWatcher = watcher
  watcher()
  currentWatcher = null
}

/**
 * reactive is a function that will return a new Proxy object
 *
 * @param obj - The object to make reactive
 *
 * @returns The reactive object
 *
 * @since 0.0.1
 * @author Muhammad Umer Farooq <umer@lablnet.com>
 */
export function reactive<T extends object> (obj: T): T {
  const deps = new Map<string | symbol, Set<Watcher>>()

  // Return a new Proxy object
  return new Proxy(obj, {
    // Get the value of the property
    get (target, prop, receiver) {
      // If there is a current watcher, add the dependency
      if (currentWatcher) {
        // If the dependency is not already set, set it
        if (!deps.has(prop)) deps.set(prop, new Set())
        // Add the current watcher to the dependency
        deps.get(prop)!.add(currentWatcher)
      }
      // Return the value
      // Reflect.get is used to get the value of the property
      return Reflect.get(target, prop, receiver)
    },
    // Set the value of the property
    set (target, prop, value, receiver) {
      // Set the value of the property,
      // Reflect.set is used to set the value of the property
      const result = Reflect.set(target, prop, value, receiver)
      // If the dependency is set, run the watcher
      if (deps.has(prop)) {
        // Run the watcher
        deps.get(prop)!.forEach(fn => fn())
      }
      // Return the result
      return result
    }
  })
}
