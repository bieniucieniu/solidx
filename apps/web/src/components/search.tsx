import Search from "@lucide/solid/icons/search";
import { buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogOverlay, DialogTitle } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import { useNavigate } from "@solidjs/router";
import { createMemo, createSignal, For, onSettled, Show } from "solid-js";
import { packages, sidebars } from "~/nav";

const pages = packages.flatMap((pkg) =>
  sidebars[pkg.id].map((item) => ({ ...item, group: pkg.title })),
);

/** The header's search: a button, or Cmd/Ctrl+K, opens a filtered list of every page. */
export function SiteSearch() {
  const navigate = useNavigate();
  const [open, setOpen] = createSignal(false);
  const [query, setQuery] = createSignal("");
  const [active, setActive] = createSignal(0);
  let list: HTMLUListElement | undefined;

  const results = createMemo(() => {
    const words = query().toLowerCase().split(/\s+/).filter(Boolean);
    return pages.filter((page) => {
      const text = `${page.group} ${page.title}`.toLowerCase();
      return words.every((word) => text.includes(word));
    });
  });

  const changeOpen = (next: boolean) => {
    if (next) {
      setQuery("");
      setActive(0);
    }
    setOpen(next);
  };

  onSettled(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      // Editors use the same keys for links.
      if (event.defaultPrevented || (event.target as HTMLElement).isContentEditable) return;
      event.preventDefault();
      changeOpen(true);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  });

  const move = (index: number) => {
    const count = results().length;
    if (!count) return;
    const next = (index + count) % count;
    setActive(next);
    list?.children[next]?.scrollIntoView({ block: "nearest" });
  };

  const onInputKeyDown = (event: KeyboardEvent) => {
    if (event.isComposing) return;
    if (event.key === "ArrowDown") move(active() + 1);
    else if (event.key === "ArrowUp") move(active() - 1);
    else if (event.key === "Enter") {
      const page = results()[active()];
      if (!page) return;
      changeOpen(false);
      navigate(page.href);
    } else return;
    event.preventDefault();
  };

  return (
    <>
      <button
        type="button"
        aria-label="Search the docs"
        aria-haspopup="dialog"
        onClick={() => changeOpen(true)}
        class={buttonVariants({
          variant: "outline",
          size: "lg",
          class: "w-8 px-0 md:w-56 md:justify-start md:px-2.5",
        })}
      >
        <Search />
        <span class="hidden md:inline">Search docs...</span>
        <Kbd class="ml-auto hidden md:inline-flex">⌘K</Kbd>
      </button>
      <Dialog open={open()} onOpenChange={changeOpen}>
        <DialogOverlay />
        <DialogContent
          showCloseButton={false}
          class="top-[15%] translate-y-0 gap-0 p-0 sm:max-w-lg"
        >
          <DialogTitle class="sr-only">Search the docs</DialogTitle>
          <div class="flex items-center gap-2 border-b border-border px-3">
            <Search class="size-4 shrink-0" />
            <input
              type="text"
              role="combobox"
              aria-label="Search the docs"
              aria-expanded="true"
              aria-controls="search-results"
              aria-activedescendant={results().length ? `search-result-${active()}` : undefined}
              autocomplete="off"
              spellcheck={false}
              placeholder="Search docs..."
              value={query()}
              onInput={(event) => {
                setQuery(event.currentTarget.value);
                setActive(0);
                list?.scrollTo(0, 0);
              }}
              onKeyDown={onInputKeyDown}
              class="h-11 min-w-0 flex-1 bg-transparent text-base outline-none md:text-sm"
            />
          </div>
          <ul
            ref={(el) => (list = el)}
            id="search-results"
            role="listbox"
            aria-label="Pages"
            class="max-h-80 overflow-y-auto p-1"
          >
            <For each={results()}>
              {(page, index) => (
                <li
                  id={`search-result-${index()}`}
                  role="option"
                  aria-selected={active() === index() ? "true" : "false"}
                  onPointerMove={() => setActive(index())}
                  class="aria-selected:bg-muted"
                >
                  <a
                    href={page.href}
                    tabindex={-1}
                    onClick={() => changeOpen(false)}
                    class="flex items-center justify-between gap-4 px-2 py-2 text-sm"
                  >
                    {page.title}
                    <span class="text-xs">{page.group}</span>
                  </a>
                </li>
              )}
            </For>
          </ul>
          <Show when={!results().length}>
            <p role="status" class="pt-4 pb-6 text-center text-sm">
              No pages found.
            </p>
          </Show>
        </DialogContent>
      </Dialog>
    </>
  );
}
