import { buttonVariants } from "@solidx/kit/ui";
import { For } from "solid-js";
import { Footer } from "~/components/footer";
import { pageEnter } from "~/components/layout";
import { packages } from "~/nav";

export default function Home() {
  return (
    <>
      <main class={["flex flex-1 flex-col", pageEnter]}>
        <section class="flex flex-col items-center gap-4 py-16 text-center lg:py-24">
          <h1 class="max-w-3xl text-4xl font-black tracking-tight text-balance sm:text-5xl">
            Solid 2.0 components
          </h1>
          <p class="max-w-2xl leading-relaxed text-balance sm:text-lg">
            Built on ui-sdk, with Material 3, motion, node graphs, and a Tiptap editor.
          </p>
          <div class="flex gap-2 pt-2">
            <a href="/ui" class={buttonVariants({ size: "lg" })}>
              View Components
            </a>
            <a
              href="/m3"
              class={buttonVariants({ variant: "outline", size: "lg", class: "bg-background" })}
            >
              Material 3
            </a>
          </div>
        </section>
        <section aria-labelledby="packages" class="pb-16">
          <h2 id="packages" class="sr-only">
            Packages
          </h2>
          <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <For each={packages}>
              {(item) => (
                <li>
                  {/* A card that acts as a link. */}
                  <a
                    href={item.href}
                    class="group flex h-full flex-col gap-1 border border-border bg-background p-6 outline-none focus-visible:ring-2"
                  >
                    <h3 class="font-bold underline-offset-4 decoration-dotted group-hover:underline">
                      {item.title}
                    </h3>
                    <p class="text-sm">{item.description}</p>
                  </a>
                </li>
              )}
            </For>
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
