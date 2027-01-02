import type { JSX } from "@solidjs/web";
import {
  Radio as RadioPrimitive,
  RadioGroup as RadioGroupPrimitive,
  RadioIndicator as RadioIndicatorPrimitive,
} from "@ui-sdk/solid/radio";
import { type ComponentProps } from "solid-js";
import { cn, pcn } from "@/lib/utils";

/** `aria-invalid` on the group marks every radio in it. */
export function RadioGroup(props: ComponentProps<typeof RadioGroupPrimitive>) {
  return (
    <RadioGroupPrimitive
      {...props}
      class={pcn(
        "group/radio-group grid w-full gap-3 text-xs text-foreground data-disabled:opacity-50",
        props.class,
      )}
    />
  );
}

/** One radio. Give it a `value`, and wrap it with its text in `RadioGroupItemLabel`. */
export function RadioGroupItem(props: ComponentProps<typeof RadioPrimitive>) {
  return (
    <RadioPrimitive
      {...props}
      class={pcn(
        "relative flex aspect-square size-4 shrink-0 items-center justify-center rounded-[calc(var(--radius)*999)] border border-input outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 group-aria-invalid/radio-group:border-destructive group-aria-invalid/radio-group:ring-3 group-aria-invalid/radio-group:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 dark:group-aria-invalid/radio-group:border-destructive/50 dark:group-aria-invalid/radio-group:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground dark:data-checked:bg-primary",
        props.class,
      )}
    >
      {(props.children as JSX.Element) ?? <RadioGroupItemIndicator />}
    </RadioPrimitive>
  );
}

export function RadioGroupItemIndicator(props: ComponentProps<typeof RadioIndicatorPrimitive>) {
  return (
    <RadioIndicatorPrimitive
      {...props}
      class={pcn(
        "absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-[calc(var(--radius)*999)] bg-primary-foreground",
        props.class,
      )}
    />
  );
}

/** A `<label>` that lays out a radio and its text. */
export function RadioGroupItemLabel(props: JSX.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      data-slot="radio-group-item-label"
      {...props}
      class={cn(
        "inline-flex items-center gap-2 text-xs/relaxed font-medium text-foreground has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50",
        props.class,
      )}
    />
  );
}
