import type { JSX } from "@solidjs/web";
import { For, onSettled } from "solid-js";
import { Footer } from "~/components/footer";
import { navLink } from "~/components/links";
import { type NavItem, type PackageId, packages, sidebars } from "~/nav";

const itemClass = [
  navLink,
  "flex h-8 w-fit items-center px-2 text-sm lg:h-[1.875rem] lg:text-[0.8rem]",
];

function NavGroup(props: {
  title: string;
  items: NavItem[];
  /** Mark an item on the pages below it too, not only on its own page. */
  section?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <div class="flex flex-col gap-0.5">
      <h2 class="px-2 pb-1 text-xs font-bold">{props.title}</h2>
      <ul class="flex flex-col gap-0.5">
        <For each={props.items}>
          {(item) => (
            <li>
              {/* The router sets both attributes. */}
              <a
                href={item.href}
                onClick={() => props.onNavigate?.()}
                class={[
                  itemClass,
                  props.section
                    ? "data-active:bg-muted data-active:font-bold"
                    : "aria-[current=page]:bg-muted aria-[current=page]:font-bold",
                ]}
              >
                {item.title}
              </a>
            </li>
          )}
        </For>
      </ul>
    </div>
  );
}

/**
 * The packages, then the pages of one package. Used by the sidebar and the mobile menu.
 * The fill is `muted`: `data-m3` pages switch `secondary` to the M3 scheme, chrome included.
 */
export function DocsNav(props: { pkg?: PackageId; onNavigate?: () => void }) {
  return (
    <div class="flex flex-col gap-6">
      <NavGroup title="Packages" items={packages} section onNavigate={props.onNavigate} />
      {props.pkg && (
        <NavGroup
          title={packages.find((item) => item.id === props.pkg)?.title ?? "Pages"}
          items={sidebars[props.pkg]}
          onNavigate={props.onNavigate}
        />
      )}
    </div>
  );
}

/**
 * The docs grid: sidebar, page, table of contents. The sidebar spans both rows down to the bottom
 * of the window, and the footer sits beside it under the other two columns. The contents column
 * starts at `xl`. Below `lg` there is one column, and the header's menu replaces the sidebar.
 */
export function DocsLayout(props: { pkg: PackageId; children: JSX.Element }) {
  let sidebar!: HTMLElement;

  onSettled(() => {
    // A page opened by its address can sit far down the list. Only the sidebar scrolls.
    const current = sidebar.querySelector<HTMLElement>("[aria-current=page]");
    if (!current) return;
    const box = sidebar.getBoundingClientRect();
    const item = current.getBoundingClientRect();
    if (item.bottom > box.bottom) sidebar.scrollTop += item.top - box.top - box.height / 2;
  });

  return (
    <div class="grid flex-1 grid-cols-[minmax(0,1fr)] grid-rows-[1fr_auto] lg:grid-cols-[14rem_minmax(0,1fr)] xl:grid-cols-[14rem_minmax(0,1fr)_14rem]">
      <nav
        ref={(el) => (sidebar = el)}
        aria-label="Docs"
        class="sticky top-14 row-span-2 hidden h-[calc(100svh-3.5rem)] self-start overflow-y-auto overscroll-contain py-8 pr-4 scrollbar-none lg:block"
      >
        <DocsNav pkg={props.pkg} />
      </nav>
      {/* A subgrid, so the page and its contents take a column each. */}
      <main class="grid grid-cols-subgrid lg:col-start-2 lg:-col-end-1">{props.children}</main>
      <Footer class="lg:col-start-2 lg:-col-end-1" />
    </div>
  );
}
