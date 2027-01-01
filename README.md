# solidx

> **Work in progress.** APIs change without notice.

SolidJS ports of popular React libraries, plus shadcn-style component registries, in one pnpm workspace. Libraries live in `packages/`, apps in `apps/`. The workspace root is private and exports nothing.

Each area is its own package, on Solid 2.0. `ui` and `m3` are built on [ui-sdk](https://github.com/vercel-labs/ui). The packages are the source of a shadcn registry and are not published to npm ([install](packages/README.md#install)).

## Packages

| Package         | Path                     | What it is                                 |
| --------------- | ------------------------ | ------------------------------------------ |
| `ui`            | `packages/ui`            | shadcn-style components on `@ui-sdk/solid` |
| `m3`            | `packages/m3`            | Material 3 Expressive on `@ui-sdk/solid`   |
| `form-formisch` | `packages/form-formisch` | Formisch form fields built on `ui`         |
| `motion`        | `packages/motion`        | Bindings over the vanilla `motion` API     |
| `xyflow`        | `packages/xyflow`        | Node graph editor on `@xyflow/system`      |
| `tiptap`        | `packages/tiptap`        | Bindings for Tiptap                        |
| `lib`           | `packages/lib`           | Shared `cn` helpers and Shiki highlighting |

Per area: `tiptap` follows the public API of `@tiptap/react`; `xyflow` is a node graph editor on `@xyflow/system` with the graph in a Solid store; `motion` is Solid lifecycle around the vanilla `motion` API with props that match Motion for React; `m3` is Material 3 Expressive on the same API as `ui`.

## Apps

| App              | Path                  | What it is                                                                                   |
| ---------------- | --------------------- | -------------------------------------------------------------------------------------------- |
| `web`            | `apps/web`            | Docs and demo site for the `@solidx` packages (Solid 2.0 start mode, m3 chrome, prerendered) |
| `kit-playground` | `apps/kit-playground` | Client-only Solid 2.0 playground for the `@solidx` packages                                  |

## Development

pnpm workspace with [Vite+](https://viteplus.dev/guide/) as the toolchain. [devenv](https://devenv.sh) provides Node.js and pnpm.

## License

[MIT](LICENSE)
