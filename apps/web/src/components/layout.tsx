import MenuIcon from "@lucide/solid/icons/menu";
import {
  buttonVariants,
  Sheet,
  SheetContent,
  SheetOverlay,
  SheetTitle,
  SheetTrigger,
} from "@solidx/kit/ui";
import { useLocation } from "@solidjs/router";
import type { JSX } from "@solidjs/web";
import { createSignal, For } from "solid-js";
import { DocsNav } from "~/components/docs-layout";
import { repository } from "~/components/footer";
import { navLink } from "~/components/links";
import { SiteSearch } from "~/components/search";
import { ThemeToggle } from "~/components/theme-toggle";
import { packageAt, packages } from "~/nav";

const container = "mx-auto w-full max-w-[90rem] px-4 sm:px-6";

/** The header's links and the page's sidebar, for screens too narrow for either. */
function MobileNav() {
  const location = useLocation();
  const [open, setOpen] = createSignal(false);
  return (
    <Sheet side="left" open={open()} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open menu"
        class={buttonVariants({ variant: "ghost", size: "icon-lg", class: "-ml-2 lg:hidden" })}
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetOverlay />
      <SheetContent class="overflow-y-auto">
        <SheetTitle class="px-2 text-lg font-black">solidx</SheetTitle>
        <nav aria-label="Menu">
          <DocsNav pkg={packageAt(location.pathname)} onNavigate={() => setOpen(false)} />
        </nav>
      </SheetContent>
    </Sheet>
  );
}

function Header() {
  return (
    <header class="sticky top-0 z-40 h-14 border-b border-border bg-background">
      <div class={[container, "flex h-full items-center gap-2"]}>
        <MobileNav />
        <a href="/" class="mr-4 text-xl font-black">
          solidx
        </a>
        <nav aria-label="Packages" class="hidden items-center gap-5 text-sm lg:flex">
          <For each={packages}>
            {(item) => (
              // `data-active` (set by the router) also marks the package on its child pages.
              <a href={item.href} class={[navLink, "data-active:font-bold"]}>
                {item.title}
              </a>
            )}
          </For>
        </nav>
        <div class="ml-auto flex items-center gap-2">
          <SiteSearch />
          <a
            href={repository}
            target="_blank"
            rel="noreferrer"
            class={buttonVariants({
              variant: "ghost",
              size: "lg",
              class: "hidden sm:inline-flex",
            })}
          >
            GitHub
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

/** The site shell: a sticky header above the page. Pages render their own footer. */
export function Layout(props: { children: JSX.Element }) {
  return (
    <div class="flex min-h-svh flex-col">
      <Header />
      <div class={[container, "flex flex-1 flex-col"]}>{props.children}</div>
    </div>
  );
}

/** A page's main heading. */
export const pageTitle = "text-3xl font-black tracking-tight";

/** The short fade-in of a page body. CSS, so prerendered pages are never stuck hidden. */
export const pageEnter = "animate-in fade-in slide-in-from-bottom-2 duration-250";
