import { dynamic, type JSX } from "@solidjs/web";
import { type Component, createMemo, createUniqueId, omit, Show } from "solid-js";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  type FieldErrors,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
  getFieldMessages,
} from "@/components/ui/field";
import { cn } from "@/lib/utils";

/** What a layout gives its input. Spread it on the control: `(a11y) => <InputControl {...a11y} />`. */
export type FieldInputProps = {
  id: string;
  "aria-labelledby": string | undefined;
  "aria-describedby": string | undefined;
  "aria-invalid": "true" | undefined;
  disabled: boolean | undefined;
};

export type FieldLayoutProps = {
  /** The input's id. Generated when left out. */
  id?: string;
  label?: JSX.Element;
  description?: JSX.Element;
  /** Sits at the end of the label's row, such as a "Forgot password?" link. Messages then get their own line. */
  action?: JSX.Element;
  /** Beside the label when they fit. Several show as a list. */
  errors?: FieldErrors;
  /** After the errors. Several show as a list. Warnings never make the field invalid. */
  warnings?: FieldErrors;
  /** Defaults to whether there are errors. */
  invalid?: boolean;
  disabled?: boolean;
  class?: string;
  input: Component<FieldInputProps>;
};

/** The props a layout consumes. Omit them before spreading the rest on the input. */
export const layoutKeys = [
  "id",
  "label",
  "description",
  "action",
  "errors",
  "warnings",
  "invalid",
  "disabled",
  "class",
  "input",
] as const satisfies readonly (keyof FieldLayoutProps)[];

/** The ids, state and slots every layout shares. Slots are memos, so each element is made once. */
function createFieldLayout(props: FieldLayoutProps | (() => FieldLayoutProps)) {
  const p = createMemo(() => (typeof props === "function" ? props() : props));
  const errors = createMemo(() => getFieldMessages(p().errors));
  const warnings = createMemo(() => getFieldMessages(p().warnings));

  const baseId = createUniqueId();

  const ids = {
    label: `${baseId}-label`,
    description: `${baseId}-description`,
    errors: `${baseId}-errors`,
    warnings: `${baseId}-warnings`,
  };

  const invalid = () => p().invalid ?? errors().length > 0;
  const inputId = () => p().id ?? `${baseId}-input`;

  const inputProps: FieldInputProps = {
    get id() {
      return inputId();
    },
    get "aria-labelledby"() {
      return p().label ? ids.label : undefined;
    },
    get "aria-describedby"() {
      const it = p();
      const shown = [
        it.description && ids.description,
        errors().length > 0 && ids.errors,
        warnings().length > 0 && ids.warnings,
      ].filter(Boolean);
      return shown.length > 0 ? shown.join(" ") : undefined;
    },
    get "aria-invalid"() {
      return invalid() ? "true" : undefined;
    },
    get disabled() {
      return p().disabled;
    },
  };

  return {
    ids,
    get label() {
      return p().label;
    },
    get description() {
      return p().description;
    },
    get action() {
      return p().action;
    },
    get errors() {
      return errors();
    },
    get warnings() {
      return warnings();
    },
    /** `data-invalid` and `data-disabled` for the element around the field. */
    state: {
      get "data-invalid"() {
        return invalid() ? "true" : undefined;
      },
      get "data-disabled"() {
        return p().disabled ? "true" : undefined;
      },
    },
    Input: dynamic(() => p().input),
    inputProps,
  };
}

type Layout = ReturnType<typeof createFieldLayout>;

/**
 * The row above the input: label, action, messages. The messages share the row when they fit
 * whole. Otherwise they drop below the label together, and only then wrap their own text. With an
 * action, or with several errors or warnings, they always take the next line, and each list has a
 * line of its own. Everything has the label's line height, so messages that
 * fit do not move the input.
 */
function LayoutHeader(props: { layout: Layout; children: JSX.Element }) {
  const manyErrors = () => props.layout.errors.length > 1;
  const manyWarnings = () => props.layout.warnings.length > 1;
  const hasMessages = () => props.layout.errors.length > 0 || props.layout.warnings.length > 0;
  return (
    <Show when={props.layout.label || props.layout.action || hasMessages()}>
      <div
        data-slot="field-header"
        class="flex w-full flex-wrap items-baseline justify-between gap-x-2"
      >
        <Show when={props.layout.label}>{props.children}</Show>
        <Show when={props.layout.action}>
          <div data-slot="field-action" class="ml-auto text-xs/relaxed leading-snug font-normal">
            {props.layout.action}
          </div>
        </Show>
        <Show when={hasMessages()}>
          <div
            data-slot="field-messages"
            class={cn(
              "flex flex-wrap justify-start gap-x-1",
              (props.layout.action || manyErrors() || manyWarnings()) && "basis-full",
            )}
          >
            <FieldError
              id={props.layout.ids.errors}
              class={cn("leading-snug", manyErrors() && "basis-full")}
              errors={props.layout.errors}
            />
            <FieldError
              id={props.layout.ids.warnings}
              role="status"
              data-slot="field-warning"
              class={cn(
                "leading-snug text-amber-700 dark:text-amber-400",
                manyWarnings() && "basis-full",
              )}
              errors={props.layout.warnings}
            />
          </div>
        </Show>
      </div>
    </Show>
  );
}

function LayoutLabel(props: { layout: Layout }) {
  return (
    <LayoutHeader layout={props.layout}>
      <FieldLabel id={props.layout.ids.label} for={props.layout.inputProps.id}>
        {props.layout.label}
      </FieldLabel>
    </LayoutHeader>
  );
}

function LayoutDescription(props: { layout: Layout }) {
  return (
    <Show when={props.layout.description}>
      <FieldDescription id={props.layout.ids.description}>
        {props.layout.description}
      </FieldDescription>
    </Show>
  );
}

/** Stacked: label, action and message, then the input, then the description. */
export function FieldLayout(props: FieldLayoutProps) {
  const layout = createFieldLayout(() => props);
  return (
    <Field {...layout.state} class={props.class}>
      <LayoutLabel layout={layout} />
      <layout.Input {...layout.inputProps} />
      <LayoutDescription layout={layout} />
    </Field>
  );
}

/** The texts on the left, the input at the end of the row. For switches. */
export function FieldHorizontalLayout(props: FieldLayoutProps) {
  const layout = createFieldLayout(props);
  return (
    <Field orientation="horizontal" {...layout.state} class={props.class}>
      <FieldContent>
        <LayoutLabel layout={layout} />
        <LayoutDescription layout={layout} />
      </FieldContent>
      <layout.Input {...layout.inputProps} />
    </Field>
  );
}

/** The input first, the texts beside it. For checkboxes. */
export function FieldChoiceLayout(props: FieldLayoutProps) {
  const layout = createFieldLayout(props);
  return (
    <Field orientation="horizontal" {...layout.state} class={props.class}>
      <layout.Input {...layout.inputProps} />
      <FieldContent>
        <LayoutLabel layout={layout} />
        <LayoutDescription layout={layout} />
      </FieldContent>
    </Field>
  );
}

/** A bordered card that is one big label. It takes no `action`: a link inside a label is not accessible. */
export function FieldCardLayout(props: Omit<FieldLayoutProps, "action">) {
  const layout = createFieldLayout(omit(props, "action" as never));
  return (
    <FieldLabel for={layout.inputProps.id} class={props.class}>
      <Field orientation="horizontal" {...layout.state}>
        <FieldContent>
          <LayoutHeader layout={layout}>
            <FieldTitle id={layout.ids.label}>{layout.label}</FieldTitle>
          </LayoutHeader>
          <LayoutDescription layout={layout} />
        </FieldContent>
        <layout.Input {...layout.inputProps} />
      </Field>
    </FieldLabel>
  );
}

/** A fieldset named by its legend. For radio groups and other inputs made of several controls. */
export function FieldSetLayout(props: FieldLayoutProps) {
  const layout = createFieldLayout(props);
  return (
    <FieldSet
      {...layout.state}
      disabled={props.disabled}
      aria-labelledby={layout.inputProps["aria-labelledby"]}
      class={props.class}
    >
      <FieldLegend variant="label" class="w-full empty:hidden">
        <LayoutHeader layout={layout}>
          <span id={layout.ids.label} class="leading-snug in-data-[disabled=true]:opacity-50">
            {layout.label}
          </span>
        </LayoutHeader>
      </FieldLegend>
      <LayoutDescription layout={layout} />
      <layout.Input {...layout.inputProps} />
    </FieldSet>
  );
}
