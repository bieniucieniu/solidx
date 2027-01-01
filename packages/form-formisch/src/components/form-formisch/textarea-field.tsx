import { type ComponentProps, omit } from "solid-js";
import { FieldLayout, layoutKeys } from "@/components/ui/field-layout";
import { TextareaControl } from "@/components/ui/textarea";
import type { ControlProps, FormFieldProps } from "./types";

export type TextareaFieldProps = FormFieldProps<string, HTMLTextAreaElement> &
  ControlProps<ComponentProps<typeof TextareaControl>>;

export function TextareaField(props: TextareaFieldProps) {
  const rest = omit(props, "field", "ref", "inputClass", ...layoutKeys);
  return (
    <FieldLayout
      {...props}
      errors={props.field.errors}
      input={(a11y) => (
        <TextareaControl
          {...rest}
          {...a11y}
          ref={(element: HTMLTextAreaElement) => {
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
