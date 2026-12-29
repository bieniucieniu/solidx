# @solidx/kit — Solid 2.0

The main package, one subpath each:

| Subpath                                              | Source                                     |
| ---------------------------------------------------- | ------------------------------------------ |
| `@solidx/kit/ui`, `/ui/theme.css`                    | `src/components/ui/`                       |
| `@solidx/kit/form/formisch`                          | `src/components/form-formisch/`            |
| `@solidx/kit/m3`, `/m3/theme.css`, `/m3/tokens.css`  | `src/components/m3/`, `src/lib/m3/`        |
| `@solidx/kit/motion`                                 | `src/components/motion/`, `src/lib/motion` |
| `@solidx/kit/xyflow`, `/xyflow/panels`, `/style.css` | `src/components/xyflow/`, `src/lib/xyflow` |
| `@solidx/kit/tiptap`, `/tiptap/menus`, `/node-view`  | `src/components/tiptap/`, `src/lib/tiptap` |

Run tooling through devenv: `devenv shell -- vp check packages/kit`, `devenv shell -- vp test` (browser tests, Playwright chromium), and `devenv shell -- pnpm --filter @solidx/kit typecheck`.

Tests live in `tests/`, next to `src/` and with the same folders (`src/components/ui/field.tsx` → `tests/components/ui/field.browser.test.tsx`). They import the source through `@/…`.

## Stack

- `solid-js` and `@solidjs/web` `^2.0.3`. `jsxImportSource` is `@solidjs/web`. The Vite plugin is `@solidjs/vite-plugin`.
- `ui` and `m3` are built on [`@ui-sdk/solid`](https://github.com/vercel-labs/ui) and `@ui-sdk/core`, pinned to one beta. Never import Kobalte or corvu. The docs ship in `node_modules/@ui-sdk/solid/docs/` (`components/<name>.md`, `styling-and-animation.md`, `popups.md`). Read the component's doc before wrapping it.
- Internal imports use `@/…` (`src`, from tsconfig `paths`). An app that uses the kit maps `@/*` to `packages/kit/src/*` in its tsconfig and sets `resolve.tsconfigPaths`; its own alias is `~/`. Shared `cn` and `partClass` live in `src/lib/utils.ts`.

## Wrapping a ui-sdk part

```tsx
import { DialogContent as DialogContentPrimitive } from "@ui-sdk/solid/dialog";
import { type ComponentProps } from "solid-js";
import { partClass } from "@/lib/utils";

export function DialogContent(props: ComponentProps<typeof DialogContentPrimitive>) {
  return <DialogContentPrimitive {...props} class={partClass("…tailwind…", props.class)} />;
}
```

- Spread `{...props}` first and put the attributes you set again (`class`, `style`, handlers, JSX children) after it; later attributes win. Defaults a caller may override (`type="button"`, `role`) go before the spread.
- `omit` only the keys the wrapper consumes and must not reach the element (`variant`, `size`). Every `omit` / `merge` builds a props view, so do not add one for a key you set again anyway.
- Never write `ref={props.ref}`: the spread already applies the caller's ref, and an explicit one runs it a second time.

- ui-sdk sets `data-slot` on every part. Do not set it on a wrapped part. Set it on plain elements (`data-slot="dialog-header"`).
- A part's `class`, `style`, and `children` may be functions of its state. `partClass(base, props.class)` merges both forms.
- Change the element with `render={(props, state) => <a {...props} />}`. There is no `as` or `asChild`.
- Style state with the ui-sdk attributes: `data-open`, `data-closed`, `data-checked`, `data-unchecked`, `data-indeterminate`, `data-highlighted`, `data-selected`, `data-pressed`, `data-disabled`, `data-invalid`, `data-orientation`, `data-side`, `data-align`. There is no `data-state` or `data-expanded`.
- Animate popups with transitions on `data-starting-style` and `data-ending-style` (`transition-[opacity,scale] data-starting-style:opacity-0 data-ending-style:opacity-0`). ui-sdk waits for them before it unmounts. Size and origin with `--anchor-width`, `--available-height`, `--transform-origin`; panels with `--accordion-panel-height` and `--collapsible-panel-height`.
- Roots take `open`/`defaultOpen`/`onOpenChange(open, details)` or `value`/`defaultValue`/`onValueChange(value, details)`.
- The page must declare `@layer ui-sdk;` before `@import "tailwindcss"`, or ui-sdk's base CSS lands above the utilities.

## shadcn registry

The root [`registry.json`](../../registry.json) lists the ui and m3 items; [`registry.json`](registry.json) here lists motion, xyflow, and tiptap. Run `pnpm registry:build` after changing a listed file; it writes `public/r`.

In files the registry ships, import across folders with `@/…` (`@/lib/utils`), never `../../`. The CLI rewrites `@/` to the aliases in the user's `components.json`; a relative path breaks when the user renames `lib` or `components`. `./` between files in the same folder is fine.

## Solid 2.0 rules

The Solid 2.0 rules are the repo default and live in the root [AGENTS.md](../../AGENTS.md#package-development-solid-20).
