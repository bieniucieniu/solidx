import { type ComponentProps, omit } from "solid-js";
import { Checkbox } from "@/components/ui/checkbox";
import { FieldChoiceLayout, layoutKeys } from "@/components/ui/field-layout";
import type { ControlProps, FormFieldProps } from "./types";

export type CheckboxFieldProps = FormFieldProps<boolean, HTMLButtonElement> &
  ControlProps<ComponentProps<typeof Checkbox>>;

export function CheckboxField(props: CheckboxFieldProps) {
  const rest = omit(props, "field", "ref", "inputClass", ...layoutKeys);
  return (
    <FieldChoiceLayout
      {...props}
      errors={props.field.errors}
      input={(a11y) => (
        <Checkbox
          {...rest}
          {...a11y}
          ref={(element: HTMLButtonElement) => {
            props.field.props.ref(element);
            props.ref?.(element);
          }}
          name={props.field.props.name}
          checked={props.field.input ?? false}
          onCheckedChange={(checked) => props.field.onInput(checked === true)}
          onFocus={() => props.field.props.onFocus()}
          onBlur={() => props.field.props.onBlur()}
          class={props.inputClass}
        />
      )}
    />
  );
}
