# solidx packages

Solid 2.0 components on [ui-sdk](https://github.com/vercel-labs/ui) (`ui`, `m3`, `form-formisch`), plus `motion`, `xyflow`, and `tiptap`. They are a shadcn registry, not npm packages: the [shadcn CLI](https://ui.shadcn.com/docs/registry) copies the source into your app. The app needs `solid-js` and `@solidjs/web` `^2.0.3`, Tailwind CSS 4, and an `@/*` path alias to `src`.

## Install

Your Tailwind CSS file (`src/index.css`) must start with:

```css
@layer ui-sdk;
@import "tailwindcss";
```

The CLI cannot add the `@layer` line. Without it, ui-sdk's base CSS can override the utilities.

### ui

Do not run a plain `shadcn init`: it installs the React style. Write `components.json` by hand:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "base",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/index.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
```

```bash
pnpm dlx shadcn@latest add bieniucieniu/solidx/theme
pnpm dlx shadcn@latest add bieniucieniu/solidx/button
pnpm dlx shadcn@latest add bieniucieniu/solidx/dialog
```

Add `theme` once. It merges the variables and the `.dark` variant into your CSS file.

### m3

```bash
pnpm dlx shadcn@latest init bieniucieniu/solidx/m3
pnpm dlx shadcn@latest add bieniucieniu/solidx/m3-button
```

`init` with `m3` writes `components.json` and adds `utils` and `m3-theme`. If `components.json` already exists, run `shadcn add bieniucieniu/solidx/m3-theme` instead.

Items are named `m3-<component>` and install into `components/m3/`, so they can sit next to `ui` components. Each one pulls in `utils`. The theme installs once, at init. Later component installs do not touch the tokens, so tuned values in `m3-tokens.css` and `src/index.css` stay.

`m3-theme` copies `m3-tokens.css` next to your Tailwind CSS file (`src/index.css`), imports it, and points `--primary` / `--secondary` at the M3 scheme. Adding it again resets `--primary`, `--secondary`, and the `body` classes in `src/index.css`, and with `--overwrite` replaces `m3-tokens.css`.

### motion, xyflow, tiptap

Items: `motion`, `xyflow`, `xyflow-panels`, `tiptap`, `tiptap-menus`, `tiptap-node-view`. `xyflow` also needs its stylesheet, `@/components/xyflow/style.css`.

The full list, with the ui-sdk part behind each item, is in the root [`registry.json`](../registry.json) and in the `registry.json` of [motion](motion/registry.json), [xyflow](xyflow/registry.json), and [tiptap](tiptap/registry.json).

## Usage

```tsx
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

<Dialog>
  <DialogTrigger render={(props) => <Button {...props} />}>Open</DialogTrigger>
  <DialogContent>
    <DialogTitle>Title</DialogTitle>
    <DialogDescription>Details</DialogDescription>
  </DialogContent>
</Dialog>;
```

Change the element with `render`. There is no `as` or `asChild`.

## ui

### Theming

Edit CSS variables only. Controls use `h-7`, `rounded-md`, and `text-xs/relaxed`. Surfaces use `rounded-lg` or `rounded-xl`, `bg-popover` / `bg-card`, and `ring-foreground/10`. Colors come from `bg-background`, `text-foreground`, `border-input`, `bg-primary`, and `text-primary-foreground`.

```css
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
}
```

Put `.dark` on an ancestor. Components follow shadcn's Mira style. `button`, `badge`, `toggle`, `alert`, `item` and a few others take shadcn's `variant` / `size` props; `buttonVariants`, `badgeVariants` and `toggleVariants` return the same class strings for other elements.

Popups animate with transitions on `data-starting-style` and `data-ending-style`; ui-sdk waits for them before it unmounts.

## m3

Material 3 Expressive on the same API as `ui`. The look follows [m3.material.io](https://m3.material.io).

### Tokens

Raw values use the M3 names on `:root` (light) and `.dark` (dark): `--md-sys-color-*`, `--md-sys-typescale-*`, `--md-sys-shape-corner-*`, `--md-sys-elevation-*`, `--md-sys-motion-*`. Tailwind utilities use the bare role names:

| Group      | Utilities                                                                                                                                      |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Color      | `bg-primary`, `text-on-primary-container`, `bg-surface-container-high`, `border-outline-variant`, `bg-inverse-surface`, ...                    |
| Type       | `typescale-display-large` ... `typescale-label-small`, plus `typescale-emphasized-*`. One class sets font, size, line height, tracking, weight |
| Shape      | `rounded-extra-small` (4) ... `rounded-extra-extra-large` (48), `rounded-full`                                                                 |
| Elevation  | `shadow-level-0` ... `shadow-level-5`                                                                                                          |
| Motion     | `motion-fast`, `motion-default`, `motion-slow` (spring curves: spatial overshoots, effects don't); `ease-fast-spatial` and friends             |
| States     | `state-layer` (8% hover, 10% focus and press, on `currentColor`), `focus-ring` (3px secondary outline)                                         |
| Breakpoint | `medium:` (600), `expanded:` (840), `large:` (1200), `extra-large:` (1600)                                                                     |

Type styles are `typescale-*` rather than `text-*`: `tailwind-merge` reads an unknown `text-body-medium` as a color and drops it next to `text-on-surface`. With the `typescale-` prefix the shared `cn` needs no configuration. A `class` override of `typescale-*`, `rounded-<m3 name>`, or `shadow-level-*` is resolved by stylesheet order, not argument order.

### Next to a shadcn theme

`bg-primary` and `bg-secondary` read `--primary` / `--secondary`, the same variables shadcn uses. When an app also loads the `ui` theme (like this repo's web app), add the `m3-theme` item, delete the `--primary` / `--secondary` lines it adds to `src/index.css`, and put `data-m3` on the M3 part of the page. Inside it, `[data-m3]` points the two variables at M3. Dialogs, menus, and tooltips render in place, so they follow too. Content you move out with `container` needs its own `data-m3`.

### Dynamic color

`m3-scheme` generates a scheme from a seed color with [material-color-utilities](https://github.com/material-foundation/material-color-utilities). The library loads on first use, so it stays out of the main bundle and out of SSR (0.4.0 has an import that Node's ESM loader rejects).

```ts
import { applyScheme, schemeCss } from "@/lib/m3-scheme";

const remove = await applyScheme(document.documentElement, { seed: "#006A6A", dark: false });
console.log(await schemeCss({ seed: "#006A6A", variant: "vibrant" })); // paste over the baseline
```

To generate the scheme at build time instead, add the Vite plugin:

```bash
pnpm dlx shadcn@latest add bieniucieniu/solidx/m3-scheme-vite
```

```ts
// vite.config.ts. The `@/` alias does not resolve here, so use a relative path.
import { m3Scheme } from "./src/lib/m3-scheme-vite";

export default defineConfig({
  plugins: [m3Scheme({ seed: "#006A6A", variant: "vibrant", types: true }), tailwindcss()],
});
```

Then `import "virtual:m3-scheme.css"` in the app entry, or set `outFile` and `@import` that file from your CSS. `virtual:m3-scheme` exports the `light` and `dark` vars for `applyScheme`.

`types: true` writes `m3-scheme.d.ts`, the types for both virtual modules, next to `vite.config.ts` (or pass a path, or `{ enabled, path }`). Add it to `include` in `tsconfig.json` and commit it. The plugin rewrites it only when it changes.
