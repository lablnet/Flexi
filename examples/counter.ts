import { Flexi } from "../src/index";
import { h } from "../src/vdom";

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
