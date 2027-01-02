import { Button } from "@/components/ui/button";
import { useLocation } from "@solidjs/router";
import type { JSX } from "@solidjs/web";
import { For, onSettled, Show } from "solid-js";
import { Footer } from "~/components/footer";
import { isUnder, type NavItem, type PackageId, packages, sidebars } from "~/nav";

/** A list of links. An item's children show only while its page, or one below it, is open. */
function NavList(props: {
  items: NavItem[];
  section?: boolean;
  nested?: boolean;
  onNavigate?: () => void;
}) {
  const location = useLocation();
  return (
    <ul class="flex flex-col gap-0.5">
      <For each={props.items}>
        {(item) => (
          <li class="flex flex-col gap-0.5">
            {/* The router sets both attributes. */}
            <Button
              class={[
                "w-full justify-start",
                props.nested && "pl-6",
                props.section
                  ? "data-active:bg-muted data-active:font-bold"
                  : "data-active:aria-[current=page]:bg-muted data-active:aria-[current=page]:font-bold",
              ]}
              variant="link"
              onClick={() => props.onNavigate?.()}
              children={item.title}
              render={(props) => <a href={item.href} {...props} />}
            />
            <Show when={isUnder(location.pathname, item) && item.children}>
              {(children) => <NavList items={children()} nested onNavigate={props.onNavigate} />}
            </Show>
          </li>
        )}
      </For>
    </ul>
  );
}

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
      <NavList items={props.items} section={props.section} onNavigate={props.onNavigate} />
    </div>
  );
}

/**
 * The packages, then the pages of one package. Used by the sidebar and the mobile menu.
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
