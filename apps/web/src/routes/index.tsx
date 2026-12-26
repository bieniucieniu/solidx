import { For } from "solid-js";
import { pageEnter, Section } from "~/components/layout";
import { packages } from "~/nav";

export default function Home() {
  return (
    <main class={["flex flex-col gap-12", pageEnter]}>
      <Section title="About">
        <p class="leading-relaxed">
          Solid 2.0 components on ui-sdk, Material 3, motion, node graphs, and a Tiptap editor.
        </p>
      </Section>
      <Section title="Packages">
        <ul class="flex flex-col gap-4">
          <For each={packages}>
            {(item) => (
              <li>
                {/* A card that acts as a link. */}
                <a
                  href={item.href}
                  class="group flex flex-col gap-1 bg-background p-4 ring-1 ring-foreground focus-visible:ring-2"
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
      </Section>
    </main>
  );
}
