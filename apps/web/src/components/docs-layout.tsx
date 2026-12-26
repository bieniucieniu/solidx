import type { JSX } from "@solidjs/web";
import { For } from "solid-js";
import { quietLink } from "~/components/links";
import { type PackageId, packages, sidebars } from "~/nav";

/**
 * A package's pages as a row of links above the page. It wraps from the small breakpoint and
 * scrolls sideways below it.
 */
export function DocsLayout(props: { pkg: PackageId; children: JSX.Element }) {
  return (
    <div class="flex flex-col gap-8">
      <nav
        aria-label={`${packages.find((item) => item.id === props.pkg)?.title ?? props.pkg} pages`}
        class="flex gap-x-4 gap-y-1 overflow-x-auto py-1 text-xs whitespace-nowrap sm:flex-wrap"
      >
        <For each={sidebars[props.pkg]}>
          {(item) => (
            <a href={item.href} class={quietLink}>
              {item.title}
            </a>
          )}
        </For>
      </nav>
      <main class="min-w-0">{props.children}</main>
    </div>
  );
}
