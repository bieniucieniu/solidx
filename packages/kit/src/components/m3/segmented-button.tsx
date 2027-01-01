import Check from "@lucide/solid/icons/check";
import {
  Toggle as ToggleGroupItemPrimitive,
  ToggleGroup as ToggleGroupPrimitive,
} from "@ui-sdk/solid/toggle";
import { type JSX } from "@solidjs/web";
import { type ComponentProps } from "solid-js";
import { cn, pcn } from "@/lib/utils";

type SegmentedButtonProps = ComponentProps<typeof ToggleGroupPrimitive>;
type SegmentedButtonItemProps = ComponentProps<typeof ToggleGroupItemPrimitive>;

/**
 * Two to five options in one outlined row. Single select by default; pass `multiple` to allow
 * several. Uses ui-sdk's toggle group: `value` is the array of pressed values, with `onValueChange`.
 */
export function SegmentedButton(props: SegmentedButtonProps) {
  return (
    <ToggleGroupPrimitive {...props} class={pcn("inline-flex h-10 items-stretch", props.class)} />
  );
}

/** A selected segment shows a check mark in place of its SegmentedButtonIcon. */
export function SegmentedButtonItem(props: SegmentedButtonItemProps) {
  return (
    <ToggleGroupItemPrimitive
      {...props}
      class={pcn(
        "group/segment relative -ml-px flex min-w-12 flex-1 cursor-pointer items-center justify-center gap-2 border border-outline px-3 typescale-label-large text-on-surface select-none state-layer focus-ring motion-fast first:ml-0 first:rounded-s-full last:rounded-e-full focus-visible:z-10 data-pressed:bg-secondary-container data-pressed:text-on-secondary-container disabled:border-on-surface/12 disabled:text-on-surface/38 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5",
        props.class,
      )}
    >
      <>
        <Check class="hidden size-4.5 group-data-pressed/segment:block" />
        {/* Plain children only; the check mark is prepended, so a render function is not supported. */}
        {props.children as JSX.Element}
      </>
    </ToggleGroupItemPrimitive>
  );
}

/** Optional leading icon. Hidden while the segment is selected (the check mark shows instead). */
export function SegmentedButtonIcon(props: JSX.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      data-slot="segmented-button-icon"
      {...props}
      class={cn("contents group-data-pressed/segment:hidden", props.class)}
    />
  );
}
