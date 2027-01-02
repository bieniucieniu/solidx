import Search from "@lucide/solid/icons/search";
import { Dialog, DialogContent, DialogOverlay, DialogTitle } from "@/components/ui/dialog";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { useNavigate } from "@solidjs/router";
import { createMemo, createSignal, createUniqueId, For, onSettled, Show } from "solid-js";
import { flattenNav, packages, sidebars } from "~/nav";
import { Label } from "@/components/ui/label";

const pages = packages.flatMap((pkg) =>
  flattenNav(sidebars[pkg.id]).map((item) => ({ ...item, group: pkg.title })),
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
  const id = createUniqueId();

  return (
    <>
      <InputGroup onClick={() => changeOpen(true)}>
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <Label class="px-1" for={id}>
          Search docs...
        </Label>
        <InputGroupInput
          id={id}
          type="button"
          role="button"
          aria-label="Search the docs"
          children="Search docs..."
          value={query()}
          class="text-base md:text-sm w-full"
        />
        <InputGroupAddon align="inline-end">
          <Kbd>⌘K</Kbd>
        </InputGroupAddon>
      </InputGroup>
      <Dialog open={open()} onOpenChange={changeOpen}>
        <DialogOverlay />
        <DialogContent
          showCloseButton={false}
          class="top-[15%] translate-y-0 gap-0 p-0 sm:max-w-lg"
        >
          <DialogTitle class="sr-only">Search the docs</DialogTitle>
          <div class="p-1 pb-0">
            <InputGroup class="h-9">
              <InputGroupAddon>
                <Search />
              </InputGroupAddon>
              <InputGroupInput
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
                class="text-base md:text-sm"
              />
            </InputGroup>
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
