/** @jsx h */

// <div className="potato" id="hakuna"> Hakuna Matata </div>
const exampleJSX = h(
  "div",
  { className: "potato", id: "hakuna" },
  "Hakuna Matata"
);

/**
 * Simple h() function (JSX pragma) - creates virtual DOM elements
 * @param {string} tag - HTML tag name
 * @param {object} props - Element properties/attributes
 * @param {...any} args - Child elements
 */
function h(tag, props, ...args) {
  const children = args.length ? [].concat(...args) : null;
  return {
    tag,
    props: props || {},
    children,
  };
}

/**
 * a "partial" that does a filtered loop - no template BS, just functional programming:
 * @param {*} items items to loop through
 * @returns a list of items
 */
function renderListOfItems(items) {
  return items.map((p) => h("li", null, p));
}

/**
 * renders the jsx
 * @param {*} jsx jsx to render
 * @returns the rendered jsx
 */
function render(jsx) {
  if (typeof jsx === "string") {
    return document.createTextNode(jsx);
  }

  const element = document.createElement(jsx.tag);

  Object.entries(jsx.props).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });

  jsx.children.forEach((child) => {
    element.appendChild(render(child));
  });

  return element;
}

const ITEMS = "hello there people".split(" ");

let vDOM = h(
  "div",
  { id: "foo" },
  h("p", null, "simple JSX DOM renderer for a list of items"),
  h("ul", null, renderListOfItems(ITEMS))
);

// render() converts our "virtual DOM" (see below) to a real DOM tree:
let dom = render(vDOM);

// append the new nodes somewhere:
document.body.appendChild(dom);

// Remember that "virtual DOM"? It's just JSON - each "VNode" is an object with 3 properties.
let json = JSON.stringify(vDOM, null, "  ");

// The whole process (JSX -> VDOM -> DOM) in one step:
document.body.appendChild(
  render(
    h("pre", null, JSON.stringify(vDOM, null, "  "))
  )
);
