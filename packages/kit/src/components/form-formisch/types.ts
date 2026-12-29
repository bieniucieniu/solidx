import type { FieldLayoutProps } from "@/components/ui/field-layout";

/** The part of a Formisch field the wrappers use. `<Field>` from `@formisch/solid/v2` passes one. */
export interface FormischField<Value> {
  readonly input: Value | null | undefined;
  readonly errors: readonly string[] | null;
  /** `undefined` is in Formisch's own type. The wrappers never send it. */
  onInput(value: Value | undefined): void;
  readonly props: {
    readonly name: string;
    /** Formisch only focuses the element, so a custom control may register its button. */
    ref(element: HTMLElement): void;
    onFocus(): void;
    onBlur(): void;
    onChange(event: Event): void;
  };
}

/** Props every wrapper takes, next to the ones of its own control. */
export type FormFieldProps<Value, Element extends HTMLElement> = Omit<
  FieldLayoutProps,
  "input" | "errors"
> & {
  field: FormischField<Value>;
  /** The wrapper sets both. */
  errors?: never;
  input?: never;
  /** Callback only. */
  ref?: (element: Element) => void;
  /** Classes for the control. `class` goes on the field around it. */
  inputClass?: string;
};

/** The control's own props, without the ones the wrapper or the layout sets. */
export type ControlProps<Props> = Omit<
  Props,
  | keyof FieldLayoutProps
  | "field"
  | "ref"
  | "name"
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "checked"
  | "defaultChecked"
  | "onCheckedChange"
  | "onInput"
  | "onChange"
  | "onFocus"
  | "onBlur"
  | "children"
  | "aria-labelledby"
  | "aria-describedby"
  | "aria-invalid"
>;

export type FieldOption<Value extends string> = {
  value: Value;
  label: string;
  disabled?: boolean;
};
