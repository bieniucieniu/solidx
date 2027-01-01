import { For } from "solid-js";
import { FieldLayout } from "@/components/ui/field-layout";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FieldOption, FormFieldProps } from "./types";

export type SelectFieldProps<Value extends string> = FormFieldProps<Value, HTMLButtonElement> & {
  options: readonly FieldOption<NoInfer<Value>>[];
  placeholder?: string;
};

export function SelectField<Value extends string>(props: SelectFieldProps<Value>) {
  return (
    <FieldLayout
      {...props}
      errors={props.field.errors}
      input={(a11y) => (
        <Select
          name={props.field.props.name}
          // An empty string is Formisch's "nothing chosen yet", which shows the placeholder.
          value={props.field.input || null}
          onValueChange={(value) => {
            if (value != null) props.field.onInput(value as Value);
          }}
          placeholder={props.placeholder}
          disabled={a11y.disabled}
        >
          <SelectTrigger
            {...a11y}
            ref={(element: HTMLButtonElement) => {
              props.field.props.ref(element);
              props.ref?.(element);
            }}
            onFocus={() => props.field.props.onFocus()}
            onBlur={() => props.field.props.onBlur()}
            class={props.inputClass}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <For each={props.options}>
              {(option) => (
                <SelectItem value={option.value} disabled={option.disabled}>
                  {option.label}
                </SelectItem>
              )}
            </For>
          </SelectContent>
        </Select>
      )}
    />
  );
}
