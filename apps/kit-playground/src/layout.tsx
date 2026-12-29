import type { JSX } from "@solidjs/web";
import { For, createSignal } from "solid-js";

const pages = ["ui", "m3", "motion", "xyflow", "tiptap", "excalidraw"] as const;

export function Layout(props: { children: JSX.Element }) {
  const [dark, setDark] = createSignal(matchMedia("(prefers-color-scheme: dark)").matches);

  return (
    <div class={{ dark: dark() }}>
      <div class="min-h-screen bg-background text-foreground">
        <header class="sticky top-0 z-40 flex items-center gap-1 border-b bg-background/90 px-4 py-2 backdrop-blur">
          <strong class="mr-4 text-sm">solidx · Solid 2.0</strong>
          <nav class="flex gap-1" aria-label="Areas">
            <For each={pages}>
              {(name) => (
                // The router sets aria-current="page" on the link to the open page.
                <a
                  href={`/${name}`}
                  class="rounded-md px-2 py-1 text-xs hover:bg-muted aria-[current=page]:bg-muted aria-[current=page]:font-medium"
                >
                  {name}
                </a>
              )}
            </For>
          </nav>
          <button
            type="button"
            class="ml-auto rounded-md border px-2 py-1 text-xs hover:bg-muted"
            onClick={() => setDark((value) => !value)}
          >
            {dark() ? "Light" : "Dark"}
          </button>
        </header>
        <main class="mx-auto max-w-6xl p-6">{props.children}</main>
      </div>
    </div>
  );
}
