import ChevronDown from "@lucide/solid/icons/chevron-down";
import type { JSX } from "@solidjs/web";
import {
  Collapsible as CollapsiblePrimitive,
  CollapsiblePanel as CollapsiblePanelPrimitive,
  CollapsibleTrigger as CollapsibleTriggerPrimitive,
} from "@ui-sdk/solid/collapsible";
import { type ComponentProps } from "solid-js";
import { cn, pcn } from "@/lib/utils";

export function Collapsible(props: ComponentProps<typeof CollapsiblePrimitive>) {
  return <CollapsiblePrimitive {...props} />;
}

export function CollapsibleTrigger(props: ComponentProps<typeof CollapsibleTriggerPrimitive>) {
  return (
    <CollapsibleTriggerPrimitive
      {...props}
      class={pcn(
        "group/collapsible-trigger inline-flex items-center gap-2 rounded-md text-xs/relaxed font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50",
        props.class,
      )}
    >
      {props.children as JSX.Element}
      <ChevronDown class="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-open/collapsible-trigger:rotate-180" />
    </CollapsibleTriggerPrimitive>
  );
}

/** Animates its height from `--collapsible-panel-height`, which ui-sdk measures. */
export function CollapsibleContent(props: ComponentProps<typeof CollapsiblePanelPrimitive>) {
  return (
    <CollapsiblePanelPrimitive
      {...props}
      class="h-(--collapsible-panel-height) overflow-hidden text-xs/relaxed transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0"
    >
      <div class={cn("pt-2", props.class as string)}>{props.children as JSX.Element}</div>
    </CollapsiblePanelPrimitive>
  );
}

/** Alias for the ui-sdk part name. */
export const CollapsiblePanel = CollapsibleContent;
