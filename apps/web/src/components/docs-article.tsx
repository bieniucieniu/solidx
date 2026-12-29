import ArrowLeft from "@lucide/solid/icons/arrow-left";
import ArrowRight from "@lucide/solid/icons/arrow-right";
import { buttonVariants } from "@solidx/kit/ui";
import { useLocation } from "@solidjs/router";
import type { JSX } from "@solidjs/web";
import { createSignal, For, onSettled, Show } from "solid-js";
import { pageEnter, pageTitle } from "~/components/layout";
import { navLink } from "~/components/links";
import { neighbours } from "~/nav";

export type DocsSection = { id: string; title: string; content: () => JSX.Element };

/** Solid, so the page background does not show through the buttons. */
const pagerClass = "bg-background hover:bg-muted dark:bg-background dark:hover:bg-muted";

/** The links to a page's sections. The one at the top of the window is marked. */
function TableOfContents(props: { sections: DocsSection[] }) {
  const [active, setActive] = createSignal<string>();

  onSettled(() => {
    const ids = props.sections.map((section) => section.id);
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const first = ids.find((id) => visible.has(id));
        if (first) setActive(first);
      },
      // From under the header to 40% of the way down.
      { rootMargin: "-80px 0px -60% 0px" },
    );
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  });

  return (
    <nav
      aria-label="On this page"
      class="sticky top-14 hidden flex-col gap-2 self-start py-8 pl-8 text-[0.8rem] xl:flex"
    >
      <p class="text-xs font-bold">On This Page</p>
      <For each={props.sections}>
        {(section) => (
          <a
            href={`#${section.id}`}
            aria-current={active() === section.id ? "location" : undefined}
            class={[navLink, "w-fit aria-[current=location]:font-bold"]}
          >
            {section.title}
          </a>
        )}
      </For>
    </nav>
  );
}

/**
 * A docs page: title, description, titled sections, links to its neighbours, and contents. The
 * article and the contents are separate cells of the docs grid.
 */
export function DocsArticle(props: {
  title: string;
  description: string;
  sections: DocsSection[];
}) {
  const location = useLocation();
  const previous = () => neighbours(location.pathname).previous;
  const next = () => neighbours(location.pathname).next;
  return (
    <>
      <article
        class={["mx-auto flex w-full max-w-3xl min-w-0 flex-col gap-10 py-6 lg:py-8", pageEnter]}
      >
        <header class="flex flex-col gap-2">
          <div class="flex items-start justify-between gap-4">
            <h1 class={pageTitle}>{props.title}</h1>
            <div class="flex gap-2 pt-1">
              <Show when={previous()}>
                {(item) => (
                  <a
                    href={item().href}
                    aria-label={`Previous: ${item().title}`}
                    class={buttonVariants({
                      variant: "outline",
                      size: "icon-lg",
                      class: pagerClass,
                    })}
                  >
                    <ArrowLeft />
                  </a>
                )}
              </Show>
              <Show when={next()}>
                {(item) => (
                  <a
                    href={item().href}
                    aria-label={`Next: ${item().title}`}
                    class={buttonVariants({
                      variant: "outline",
                      size: "icon-lg",
                      class: pagerClass,
                    })}
                  >
                    <ArrowRight />
                  </a>
                )}
              </Show>
            </div>
          </div>
          <p class="leading-relaxed text-balance md:max-w-[80%]">{props.description}</p>
        </header>
        <For each={props.sections}>
          {(section) => (
            <section
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              class="flex scroll-mt-20 flex-col gap-4"
            >
              <h2 id={`${section.id}-title`} class="text-xl font-bold tracking-tight">
                {section.title}
              </h2>
              {section.content()}
            </section>
          )}
        </For>
        <nav aria-label="Previous and next page" class="flex items-center justify-between gap-2">
          <Show when={previous()}>
            {(item) => (
              <a
                href={item().href}
                class={buttonVariants({ variant: "outline", size: "lg", class: pagerClass })}
              >
                <ArrowLeft /> {item().title}
              </a>
            )}
          </Show>
          <Show when={next()}>
            {(item) => (
              <a
                href={item().href}
                class={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  class: [pagerClass, "ml-auto"],
                })}
              >
                {item().title} <ArrowRight />
              </a>
            )}
          </Show>
        </nav>
      </article>
      <TableOfContents sections={props.sections} />
    </>
  );
}
