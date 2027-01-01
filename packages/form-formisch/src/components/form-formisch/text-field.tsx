import { type ComponentProps, omit } from "solid-js";
import { FieldLayout, layoutKeys } from "@/components/ui/field-layout";
import { InputControl } from "@/components/ui/input";
import type { ControlProps, FormFieldProps } from "./types";

export type TextFieldProps = FormFieldProps<string, HTMLInputElement> &
  Omit<ControlProps<ComponentProps<typeof InputControl>>, "type"> & {
    /** Text types only: a number or date needs its value converted. */
    type?: "text" | "email" | "password" | "search" | "tel" | "url";
  };

export function TextField(props: TextFieldProps) {
  const rest = omit(props, "field", "ref", "inputClass", ...layoutKeys);
  return (
    <FieldLayout
      {...props}
      errors={props.field.errors}
      input={(a11y) => (
        <InputControl
          {...rest}
          {...a11y}
          ref={(element: HTMLInputElement) => {
            props.field.props.ref(element);
            props.ref?.(element);
          }}
          name={props.field.props.name}
          value={props.field.input ?? ""}
          onValueChange={(value) => props.field.onInput(value)}
          onChange={(event) => props.field.props.onChange(event)}
          onFocus={() => props.field.props.onFocus()}
          onBlur={() => props.field.props.onBlur()}
          class={props.inputClass}
        />
      )}
    />
  );
}
