import type { JSX } from "@solidjs/web";
import { createMemo, For, omit, Show } from "solid-js";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const fieldOrientationClasses = {
  vertical: "flex-col *:not-[:where([popover])]:w-full [&>.sr-only]:w-auto",
  horizontal:
    "flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
  responsive:
    "flex-col *:not-[:where([popover])]:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:not-[:where([popover])]:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
};

export function Field(
  props: JSX.HTMLAttributes<HTMLDivElement> & {
    orientation?: keyof typeof fieldOrientationClasses;
  },
) {
  const rest = omit(props, "orientation");
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={props.orientation ?? "vertical"}
      {...rest}
      class={cn(
        "group/field flex w-full gap-2",
        fieldOrientationClasses[props.orientation ?? "vertical"],
        props.class,
      )}
    />
  );
}

export function FieldSet(props: JSX.FieldsetHTMLAttributes<HTMLFieldSetElement>) {
  return (
    <fieldset
      data-slot="field-set"
      {...props}
      class={cn(
        "flex flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        props.class,
      )}
    />
  );
}

export function FieldLegend(
  props: JSX.HTMLAttributes<HTMLLegendElement> & { variant?: "legend" | "label" },
) {
  const rest = omit(props, "variant");
  return (
    <legend
      data-slot="field-legend"
      data-variant={props.variant ?? "legend"}
      {...rest}
      class={cn(
        "mb-2 font-medium data-[variant=label]:text-xs/relaxed data-[variant=legend]:text-sm",
        props.class,
      )}
    />
  );
}

export function FieldGroup(props: JSX.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="field-group"
      {...props}
      class={cn(
        "group/field-group @container/field-group flex w-full flex-col gap-4 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
        props.class,
      )}
    />
  );
}

export function FieldContent(props: JSX.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="field-content"
      {...props}
      class={cn("group/field-content flex flex-1 flex-col gap-0.5 leading-snug", props.class)}
    />
  );
}

export function FieldLabel(props: JSX.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      data-slot="field-label"
      {...props}
      class={cn(
        "group/field-label peer/field-label flex w-fit items-center gap-2 text-xs/relaxed leading-snug font-medium select-none group-data-[disabled=true]/field:opacity-50 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-input/40 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-2 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/30 *:data-[slot=field]:p-2 dark:has-data-checked:bg-primary/10",
        props.class,
      )}
    />
  );
}

export function FieldTitle(props: JSX.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="field-label"
      {...props}
      class={cn(
        "flex w-fit items-center gap-2 text-xs/relaxed font-medium group-data-[disabled=true]/field:opacity-50",
        props.class,
      )}
    />
  );
}

export function FieldDescription(props: JSX.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="field-description"
      {...props}
      class={cn(
        "text-left text-xs/relaxed leading-normal font-normal text-muted-foreground group-data-[orientation=horizontal]/field:text-balance [[data-variant=legend]+&]:-mt-1.5",
        "last:mt-0 nth-last-2:-mt-1",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        props.class,
      )}
    />
  );
}

/** A line between fields, with optional text in the middle. */
export function FieldSeparator(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, "children");
  const content = createMemo(() => props.children);
  return (
    <div
      data-slot="field-separator"
      data-content={content() ? "true" : "false"}
      {...rest}
      class={cn(
        "relative -my-2 h-5 text-xs/relaxed group-data-[variant=outline]/field-group:-mb-2",
        props.class,
      )}
    >
      <Separator class="absolute inset-0 top-1/2" />
      <Show when={content()}>
        <span
          data-slot="field-separator-content"
          class="relative mx-auto block w-fit bg-background px-2 text-muted-foreground"
        >
          {content()}
        </span>
      </Show>
    </div>
  );
}

/** Messages from any validator: plain strings, or issues with a `message`. */
export type FieldErrors = readonly (string | { message?: string } | undefined)[] | null;

/** The texts in `errors`, without empty ones and duplicates. */
export function getFieldMessages(errors: FieldErrors | undefined): string[] {
  const messages = (errors ?? []).map((error) =>
    typeof error === "string" ? error : error?.message,
  );
  return [...new Set(messages.filter((message) => !!message))] as string[];
}

/** Shows its children, or the messages in `errors`: one as text, several as a list. Renders nothing without either. */
export function FieldError(props: JSX.HTMLAttributes<HTMLDivElement> & { errors?: FieldErrors }) {
  const rest = omit(props, "errors", "children");
  const children = createMemo(() => props.children);
  const messages = createMemo(() => getFieldMessages(props.errors));
  return (
    <Show when={children() || messages().length > 0}>
      <div
        role="alert"
        data-slot="field-error"
        {...rest}
        class={cn("text-xs/relaxed font-normal text-destructive", props.class)}
      >
        <Show
          when={children()}
          fallback={
            <Show when={messages().length > 1} fallback={messages()[0]}>
              <ul class="ml-4 flex list-disc flex-col gap-1">
                <For each={messages()}>{(message) => <li>{message}</li>}</For>
              </ul>
            </Show>
          }
        >
          {children()}
        </Show>
      </div>
    </Show>
  );
}
