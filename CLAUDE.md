# After 6

## UI skills

Use these global skills when designing, building or refactoring UI. Each has one job, so load the one that fits the step instead of all of them at once:

- **UI/UX Pro Max** (`ui-ux-pro-max:ui-ux-pro-max`): look up styles, palettes, type pairings and UX guidelines while planning.
- **Hallmark** (`hallmark`): set the direction and build new pages.
- **Impeccable** (`impeccable:impeccable`): critique, refine and polish what exists.
- **Ponytail** (`ponytail:ponytail`): keep the code to the smallest change that fully solves the task.
- **unslop** (`unslop:audit`): final audit before UI work is called done.

When their advice conflicts, the user's request wins, then this project's own design docs, then the skill whose step it is.

## Animation and 3D

Use motion on purpose. Prefer CSS for simple hover and state changes, then:

- `motion`: the default for React and UI transitions and scroll effects. Import from `motion/react`.
- `animejs`: timelines and SVG sequences.
- `lottie-web`: After Effects animations exported as JSON.
- `lume`: 3D DOM and WebGL scenes. Not installed, because it is an alpha release with open security warnings. Ask before adding it, and load it client-side only.
- `@createjs/tweenjs`, `shifty`, `ola`: only when asked for by name or clearly the best fit for the effect.
- affectui: only when asked for or clearly suited. It is not an npm dependency: the npm package named `affectui` is unrelated, so never install it. Add single components with `npx shadcn@latest add https://www.affectui.com/r/<name>.json`. Requires React 19.

Use one animation library per component, import only what the page uses, and respect `prefers-reduced-motion`.

Do not add `framer-motion` as a dependency or import from it. Never mix `framer-motion` and `motion` imports in the same component.
