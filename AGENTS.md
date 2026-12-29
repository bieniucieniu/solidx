# Project Basics

- Act only on request; minimize unnecessary builds/checks.
- No arbitrary fix scripts; never downgrade package versions.
- If in doubt, ask for clarification.

# Git

Every commit uses [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/). A branch an agent creates uses [Conventional Branch](https://conventionalbranch.org/).

## Commits

`<type>[optional scope][!]: <description>`

- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`
- Scope is the package or area (`ui`, `web`, `tiptap`)
- Description is imperative, lowercase, and has no trailing period
- A breaking change adds `!` after the type or scope and a `BREAKING CHANGE:` footer
- One subject line. Add a body only when the why is not obvious

```
feat(ui): add a shiki code block
fix(toast): slide siblings when the stack reflows
```

## Branches

`<type>/<description>`

The agent that creates the branch is the type:

| Agent           | Type     |
| --------------- | -------- |
| Cursor          | `cursor` |
| Claude          | `claude` |
| Any other agent | `ai`     |

Description is lowercase `a-z`, digits, and hyphens. Dots are for versions. No underscores, spaces, doubled hyphens, or a hyphen at either end.

```
cursor/shiki-code-block
claude/toast-reflow
ai/drawer-bottom-sheet
```

`main`, `master`, and `develop` stay as they are. Create a branch only when the user asks. A commit on the current branch still uses Conventional Commits.

# Repository layout

pnpm workspace. Root `solidx` is private and exports nothing. Do not re-export a package from the root. Apps live in `apps/` and are never published; libraries live in `packages/`.

`packages/kit` (`@solidx/kit`) is the main package (`src/components/<area>`, `src/lib/<area>`, one subpath per area: `./ui`, `./m3`, `./motion`, `./xyflow`, `./tiptap`). It feeds the shadcn registry. Its ui-sdk, subpath, and registry rules are in [packages/kit/AGENTS.md](packages/kit/AGENTS.md).

`packages/excalidraw` (`@solidx/excalidraw`) is the Excalidraw editor ported to Solid 2.0, headless. `src/core` is vendored upstream code in upstream's style, excluded from `vp fmt` and `vp lint`; change it only as [packages/excalidraw/UPSTREAM.md](packages/excalidraw/UPSTREAM.md) describes. Its Solid layer (`src/solid`, `src/components`) follows the rules below.

Apps:

- `apps/web` (`web`) is the docs site, on Solid 2.0 and `@solidx/kit`.
- `apps/kit-playground` (`kit-playground`) is a client-only Solid 2.0 app that renders the kit.

# Package Development: Solid 2.0

All code is Solid 2.0. Do not add Solid 1.9 code or 1.9-only libraries (Kobalte, corvu). `solid-js` and `@solidjs/web` are `^2.0.3`. `jsxImportSource` is `@solidjs/web`. Guides: [docs.solidjs.com](https://docs.solidjs.com), [migration](https://github.com/solidjs/solid/blob/next/documentation/solid-2.0/MIGRATION.md).

A component function runs once. Updates come from signals read in JSX, `createMemo`, or an effect's compute function. There is no re-render and no dependency array. Never import `react`, `react-dom`, or `react/jsx-runtime`, and never write React hooks, `className`, `htmlFor`, `key=`, camelCase `style` keys, or unitless style numbers.

| Do not write (1.9 or React)                   | Write (2.0)                                                                   |
| --------------------------------------------- | ----------------------------------------------------------------------------- |
| `useState` / `useMemo` / `useRef`             | `createSignal` / inline reads or `createMemo` / `let el` + `ref={el}`         |
| `splitProps(props, [...])`                    | `<X {...props} class={…} />`; `omit` only keys that must not reach the DOM    |
| `mergeProps(a, b)`                            | `merge(a, b)` (`undefined` overrides)                                         |
| `createEffect(() => { … onCleanup(…) })`      | `createEffect(() => read(), (value) => { …; return cleanup })`                |
| `on(deps, fn)`                                | read the deps in the compute function; `{ defer: true }` to skip the first    |
| `onMount`                                     | `onSettled(() => { …; return cleanup })`                                      |
| `<Ctx.Provider value={v}>`                    | `<Ctx value={v}>`; an optional context needs a `null` default                 |
| `classList={{ a: on() }}`                     | `class={{ a: on() }}` or `class={["base", { a: on() }]}`                      |
| `<Index each>`                                | `<For each keyed={false}>` (item is an accessor, index a number)              |
| `<Dynamic component={c}>`                     | `const C = dynamic(() => c)` from `@solidjs/web`, then `<C />`                |
| `solid-js/web`, `solid-js/store`              | `@solidjs/web`; stores from `solid-js`                                        |
| store path setters, `produce`, `unwrap`       | draft setters `setState((d) => { d.a = 1 })`, `snapshot`                      |
| `Suspense`, `ErrorBoundary`, `createResource` | `Loading`, `Errored`, async `createMemo`                                      |
| `batch`, `createMutable`                      | nothing; writes batch on the microtask. `flush()` in tests                    |
| `use:`, `on:`, `attr:`, `bool:`, `/*@once*/`  | ref callbacks or factories, camelCase `onX`, plain attributes                 |
| `tabIndex`, `aria-pressed={on()}`             | `tabindex`, ARIA values as strings (`aria-pressed={on() ? "true" : "false"}`) |

- Never destructure `props`. Read `props.x` inside JSX, a memo, or an effect's compute function. Reads at the top of a component body warn (`STRICT_READ_UNTRACKED`).
- Do not write signals inside a memo or a component body. Writes go in event handlers, actions, or an effect's apply function. Writes apply on the next microtask; do not call `flush()` inside `onSettled`.
- A ref callback cannot create effects or call `onCleanup`. Do that work in the component body and keep the element in a variable.
- `JSX`, `ComponentProps`, `Portal`, `dynamic`, `isServer`, `render`, `clientOnly`, `HydrationScript`, `httpStatus` come from `@solidjs/web`. `Show`, `For`, `Switch`, `Match`, `Loading`, `createSignal`, `createMemo`, `createEffect`, `createStore`, `omit`, `merge` come from `solid-js`.
- Components come from `@solidx/kit/<subpath>`.

## `apps/web`

- Solid 2 start mode: `@solidjs/vite-plugin` with `start` + `ssr`, `src/Document.tsx` (the HTML shell) and `src/App.tsx` (the router). There is no `@solidjs/start` or `entry-*.tsx`.
- File routes under `src/routes` (`filesystem-routing`); `file-routes.d.ts` is generated by the build and committed. A route exports `route = { preload } satisfies RouteDefinition` for data and `httpStatus`.
- `@solidjs/router` 2: links are plain `<a href>`; there is no `<A>`. The router sets `data-active` on every link the path is under and `aria-current="page"` on the exact one. Use `useLinkState(href, { end })` for active state in JS.
- `prerender-crawler` writes every page reachable from `/` to static HTML in `dist/client`. `dist/server/node.js` serves those and renders the rest; it bundles its dependencies (`ssr.noExternal`), so it runs without `node_modules`.
- Browser-only code (tiptap, xyflow, motion demos) goes through `clientOnly(() => import(...))`.
- The layout follows ui.shadcn.com: a sticky header with search (`layout.tsx`), a sidebar (`docs-layout.tsx`), and a page column with a table of contents (`docs-article.tsx`). `src/nav.ts` drives all of them. The `/m3` section wraps its pages in `data-m3` so `--primary` and friends switch to the M3 scheme.

## Tiptap

Match the public behavior of [Tiptap React](https://github.com/ueberdosis/tiptap/tree/main/packages/react). Implement it with the patterns already in `packages/kit/src/components/tiptap` and `src/lib/tiptap`. Copying React component bodies, hooks, or JSX is a bug.

<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->
