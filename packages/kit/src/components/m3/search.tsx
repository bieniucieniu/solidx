import {
  Combobox as SearchRootPrimitive,
  ComboboxContent as ComboboxContentPrimitive,
  ComboboxInput as ComboboxInputPrimitive,
  ComboboxItem as ComboboxItemPrimitive,
  ComboboxItemText as ComboboxItemTextPrimitive,
  ComboboxLabel as ComboboxLabelPrimitive,
  ComboboxList as ComboboxListPrimitive,
  ComboboxEmpty as ComboboxEmptyPrimitive,
  ComboboxGroupLabel as ComboboxGroupLabelPrimitive,
} from "@ui-sdk/solid/combobox";
import { type JSX } from "@solidjs/web";
import { type ComponentProps } from "solid-js";
import { cn, partClass, popupMotion } from "@/lib/utils";

type SearchLabelProps = ComponentProps<typeof ComboboxLabelPrimitive>;
type SearchControlProps = JSX.HTMLAttributes<HTMLDivElement>;
type SearchInputProps = ComponentProps<typeof ComboboxInputPrimitive>;
type SearchIndicatorProps = JSX.HTMLAttributes<HTMLSpanElement>;
type SearchContentProps = ComponentProps<typeof ComboboxContentPrimitive>;
type SearchListboxProps = ComponentProps<typeof ComboboxListPrimitive>;
type SearchItemProps = ComponentProps<typeof ComboboxItemPrimitive>;
type SearchItemLabelProps = ComponentProps<typeof ComboboxItemTextPrimitive>;
type SearchItemDescriptionProps = JSX.HTMLAttributes<HTMLSpanElement>;
type SearchSectionProps = ComponentProps<typeof ComboboxGroupLabelPrimitive>;
type SearchNoResultProps = ComponentProps<typeof ComboboxEmptyPrimitive>;
type SearchDescriptionProps = JSX.HTMLAttributes<HTMLSpanElement>;

/**
 * Search bar with a docked results view, on ui-sdk's Combobox. It renders no element: put
 * SearchLabel, SearchControl and SearchContent inside, in a layout element of your own. Items are
 * `SearchItem` children or `items` data; `query` / `onQueryChange` follow the typed text.
 */
export const Search = SearchRootPrimitive;

export function SearchLabel(props: SearchLabelProps) {
  return (
    <ComboboxLabelPrimitive
      {...props}
      class={partClass("px-4 typescale-title-small text-on-surface", props.class)}
    />
  );
}

/** The 56px pill. Holds SearchLeading, SearchInput, SearchIndicator, and SearchTrailing. */
export function SearchControl(props: SearchControlProps) {
  return (
    <div
      data-slot="search-control"
      {...props}
      class={cn(
        "relative flex h-14 w-full items-center gap-1 rounded-full bg-surface-container-high px-1 state-layer motion-fast [--state-layer-color:var(--md-sys-color-on-surface)] focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-secondary data-disabled:opacity-38 has-[>[data-slot=search-leading]]:pl-0 has-[>[data-slot=search-trailing]]:pr-0",
        props.class,
      )}
    />
  );
}

/** Leading icon or icon button, such as a menu or back arrow. */
export function SearchLeading(props: JSX.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      data-slot="search-leading"
      {...props}
      class={cn(
        "flex shrink-0 items-center justify-center pl-1 text-on-surface [&>svg]:mx-3 [&_svg:not([class*='size-'])]:size-6",
        props.class,
      )}
    />
  );
}

/** Trailing icon buttons or an avatar. */
export function SearchTrailing(props: JSX.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      data-slot="search-trailing"
      {...props}
      class={cn(
        "flex shrink-0 items-center gap-1 pr-1 text-on-surface-variant [&>svg]:mx-3 [&_svg:not([class*='size-'])]:size-6 [&>img]:mx-1 [&>img]:size-8 [&>img]:rounded-full",
        props.class,
      )}
    />
  );
}

export function SearchInput(props: SearchInputProps) {
  return (
    <ComboboxInputPrimitive
      {...props}
      class={partClass(
        "h-full min-w-0 flex-1 bg-transparent px-3 typescale-body-large text-on-surface caret-primary outline-none placeholder:text-on-surface-variant [&::-webkit-search-cancel-button]:hidden",
        props.class,
      )}
    />
  );
}

/** A slot in the bar for an icon, such as a spinner while results load. */
export function SearchIndicator(props: SearchIndicatorProps) {
  return (
    <span
      data-slot="search-indicator"
      {...props}
      class={cn(
        "flex shrink-0 items-center justify-center text-on-surface-variant [&_svg:not([class*='size-'])]:size-6",
        props.class,
      )}
    />
  );
}

/** The docked results view, as wide as the bar. */
export function SearchContent(props: SearchContentProps) {
  return (
    <ComboboxContentPrimitive
      {...props}
      class={partClass(
        [
          "relative z-50 max-h-(--available-height) min-w-(--anchor-width) overflow-hidden rounded-extra-large bg-surface-container-high py-2 text-on-surface shadow-level-3 outline-none",
          popupMotion,
          "duration-150",
        ],
        props.class,
      )}
    />
  );
}

export function SearchListbox(props: SearchListboxProps) {
  return (
    <ComboboxListPrimitive
      {...props}
      class={partClass("max-h-96 overflow-y-auto outline-none", props.class)}
    />
  );
}

export function SearchItem(props: SearchItemProps) {
  return (
    <ComboboxItemPrimitive
      {...props}
      class={partClass(
        "relative flex min-h-14 cursor-pointer items-center gap-4 px-4 py-2 text-on-surface outline-none select-none state-layer data-disabled:pointer-events-none data-disabled:text-on-surface/38 [&_svg]:shrink-0 [&_svg]:text-on-surface-variant [&_svg:not([class*='size-'])]:size-6",
        props.class,
      )}
    />
  );
}

export function SearchItemLabel(props: SearchItemLabelProps) {
  return (
    <ComboboxItemTextPrimitive
      {...props}
      class={partClass("block typescale-body-large", props.class)}
    />
  );
}

export function SearchItemDescription(props: SearchItemDescriptionProps) {
  return (
    <span
      data-slot="search-item-description"
      {...props}
      class={cn("block typescale-body-medium text-on-surface-variant", props.class)}
    />
  );
}

export function SearchSection(props: SearchSectionProps) {
  return (
    <ComboboxGroupLabelPrimitive
      {...props}
      class={partClass("px-4 pt-3 pb-1 typescale-title-small text-on-surface-variant", props.class)}
    />
  );
}

export function SearchNoResult(props: SearchNoResultProps) {
  return (
    <ComboboxEmptyPrimitive
      {...props}
      class={partClass(
        "block px-4 py-3 typescale-body-medium text-on-surface-variant",
        props.class,
      )}
    />
  );
}

export function SearchDescription(props: SearchDescriptionProps) {
  return (
    <span
      data-slot="search-description"
      {...props}
      class={cn("px-4 typescale-body-small text-on-surface-variant", props.class)}
    />
  );
}
