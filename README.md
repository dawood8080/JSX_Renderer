# JSX Renderer

A lightweight JSX renderer built from scratch that demonstrates how JSX transformation and virtual DOM rendering work under the hood.

## 🚀 Features

- **Custom JSX Pragma**: Implements a custom `h()` function for JSX transformation
- **Virtual DOM**: Creates virtual DOM objects from JSX
- **DOM Rendering**: Converts virtual DOM to actual DOM elements
- **Live Demo**: Interactive form to test JSX rendering
- **No Dependencies**: Pure JavaScript implementation with Babel Standalone for JSX parsing

## 🛠️ How It Works

1. **JSX Input**: Enter JSX syntax in the input field
2. **Transformation**: Babel transforms JSX into `h()` function calls
3. **Virtual DOM**: The `h()` function creates virtual DOM objects
4. **Rendering**: The `render()` function converts virtual DOM to real DOM elements

## 📝 Example

```jsx
// Input JSX
<div className="greeting" id="hello">
  <h1>Hello World!</h1>
  <p>This is rendered with our custom JSX renderer!</p>
</div>

// Transforms to
h("div", {className: "greeting", id: "hello"},
  h("h1", null, "Hello World!"),
  h("p", null, "This is rendered with our custom JSX renderer!")
)

// Creates Virtual DOM
{
  tag: "div",
  props: {className: "greeting", id: "hello"},
  children: [
    {tag: "h1", props: {}, children: ["Hello World!"]},
    {tag: "p", props: {}, children: ["This is rendered with our custom JSX renderer!"]}
  ]
}
```

## 🏃‍♂️ Getting Started

1. Clone or download this repository
2. Open `index.html` in your browser
3. Enter JSX in the input field and click Submit
4. See the rendered result and virtual DOM structure

## 📁 Project Structure

```
JSX_Renderer/
├── index.html          # Main HTML file with Babel Standalone
├── index.js            # Core JSX renderer logic
├── index.css           # Styling
└── README.md           # This file
```

## 🔧 Core Functions

- **`h(tag, props, ...children)`**: JSX pragma function that creates virtual DOM objects
- **`render(vdom)`**: Converts virtual DOM to actual DOM elements
- **`renderListOfItems(items)`**: Helper function for rendering lists

## 🎯 Learning Objectives

This project demonstrates:
- How JSX transformation works
- Virtual DOM concepts
- Custom JSX pragma functions
- DOM manipulation and rendering
- Functional programming patterns

## 🌐 Technologies Used

- **Vanilla JavaScript**: Core implementation
- **Babel Standalone**: JSX transformation
- **HTML5 & CSS3**: User interface

## 📚 Educational Value

Perfect for understanding:
- React's JSX transformation process
- Virtual DOM implementation
- How modern frameworks work under the hood
- Custom JSX renderers and pragma functions

---

*Built as a learning project to understand JSX and virtual DOM concepts*