# AGENTS.md

## Comments

- Short (2–4 words) and fully uppercase, e.g. `// BUILDS TRIANGLES`.
- Always on the line above the code, never trailing at the end of a line.
- One comment above each function.

## Functions

- No functions inside functions: no nested declarations, arrow functions or inline callbacks.
- Declare every function at the top level and pass it by name, e.g. `onMounted(mountSketch)`, `watch(source, resize)`.
- Use `for` loops instead of `forEach` / `map` callbacks.
- Only exception: the getter in `watch(() => props.x, handler)`, which Vue requires.

## Section order in `<script setup>`

1. Imports
2. Props and globals (constants, plain `let` state)
3. Refs
4. Watchers and computed
5. Functions
6. Lifecycle hooks (`onMounted`, `onBeforeUnmount`, ...)

## Grouping

Related code is grouped under a header comment:

```js
//GROUP: GROUPNAME
```

## Naming

- CSS classes follow BEM: `block`, `block__element`, `block--modifier`, `block__element--modifier`. Give every styled element its own class; no tag selectors like `.block p`.
- Variables, functions, refs and props use camelCase, e.g. `isHovering`, `title1`.
- Constants (fixed values that never change, including constant imports like raw files) use UPPER_SNAKE_CASE, e.g. `const SPEED = 0.01`, `import SOURCE from './file?raw'`.
- Components stay PascalCase, e.g. `import Nav from './Nav.vue'`.

## CSS units

- No `px` and no plain `vh` / `vw` in CSS.
- Use `rem` for type and small sizes, `%` for parent-relative sizes, `dvh` / `dvw` for viewport-relative layout.
- Use `clamp()` / `min()` / `max()` with these units to keep sizes responsive.
- SVG `width` / `height` attributes are not CSS and stay as exported.

## Formatting

Prettier, run with `npm run format` or format on save.
