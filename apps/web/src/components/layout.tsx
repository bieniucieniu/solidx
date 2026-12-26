import { Separator } from "@solidx/kit/ui";
import type { JSX } from "@solidjs/web";
import { For } from "solid-js";
import { inlineLink, quietLink } from "~/components/links";
import { ThemeToggle } from "~/components/theme-toggle";
import { packages } from "~/nav";

/** The site shell: a text header with the packages, one narrow column, and a footer. */
export function Layout(props: { children: JSX.Element }) {
  return (
    <div class="mx-auto flex min-h-screen max-w-3xl flex-col gap-10 px-4 py-10 sm:px-6 sm:py-16">
      <header class="flex flex-col gap-4">
        <div class="flex items-start justify-between gap-4">
          <div>
            <a href="/" class="text-3xl font-black sm:text-4xl">
              solidx
            </a>
            <p>Solid 2.0 components</p>
          </div>
          <ThemeToggle />
        </div>
        <nav aria-label="Packages" class="flex flex-wrap gap-x-5 gap-y-1 text-sm">
          <For each={packages}>
            {(item) => (
              // `data-active` (set by the router) also marks the package on its child pages.
              <a
                href={item.href}
                class={[quietLink, "data-active:underline data-active:decoration-solid"]}
              >
                {item.title}
              </a>
            )}
          </For>
        </nav>
      </header>

      <div class="min-w-0 flex-1">{props.children}</div>

      <footer class="flex flex-col gap-4 text-sm">
        <Separator />
        <a
          href="https://github.com/bieniucieniu/solidx"
          target="_blank"
          rel="noreferrer"
          class={[inlineLink, "w-fit"]}
        >
          GitHub
        </a>
      </footer>
    </div>
  );
}

/** Small bold uppercase heading, the portfolio's section title. */
export const sectionTitle = "text-sm font-bold tracking-wide uppercase";

/** The short fade-in of a page body. CSS, so prerendered pages are never stuck hidden. */
export const pageEnter = "animate-in fade-in slide-in-from-bottom-2 duration-250";

export function Section(props: { title: string; children: JSX.Element }) {
  return (
    <section class="flex flex-col gap-4">
      <h2 class={sectionTitle}>{props.title}</h2>
      {props.children}
    </section>
  );
}
