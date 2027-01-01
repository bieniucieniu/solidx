import { type ComponentProps, omit } from "solid-js";
import { Switch } from "@/components/ui/switch";
import { FieldHorizontalLayout, layoutKeys } from "@/components/ui/field-layout";
import type { ControlProps, FormFieldProps } from "./types";

export type SwitchFieldProps = FormFieldProps<boolean, HTMLButtonElement> &
  ControlProps<ComponentProps<typeof Switch>>;

export function SwitchField(props: SwitchFieldProps) {
  const rest = omit(props, "field", "ref", "inputClass", ...layoutKeys);
  return (
    <FieldHorizontalLayout
      {...props}
      errors={props.field.errors}
      input={(a11y) => (
        <Switch
          {...rest}
          {...a11y}
          ref={(element: HTMLButtonElement) => {
            props.field.props.ref(element);
            props.ref?.(element);
          }}
          name={props.field.props.name}
          checked={props.field.input ?? false}
          onCheckedChange={(checked) => props.field.onInput(checked)}
          onFocus={() => props.field.props.onFocus()}
          onBlur={() => props.field.props.onBlur()}
          class={props.inputClass}
        />
      )}
    />
  );
}
