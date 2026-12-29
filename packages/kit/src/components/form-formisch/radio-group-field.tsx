import { For } from "solid-js";
import { FieldSetLayout } from "@/components/ui/field-layout";
import { RadioGroup, RadioGroupItem, RadioGroupItemLabel } from "@/components/ui/radio-group";
import type { FieldOption, FormFieldProps } from "./types";

export type RadioGroupFieldProps<Value extends string> = FormFieldProps<Value, HTMLDivElement> & {
  options: readonly FieldOption<NoInfer<Value>>[];
};

/** `ref` gets the group. Formisch gets the radios, as only they can take focus. */
export function RadioGroupField<Value extends string>(props: RadioGroupFieldProps<Value>) {
  return (
    <FieldSetLayout
      {...props}
      errors={props.field.errors}
      input={(a11y) => (
        <RadioGroup
          {...a11y}
          ref={(element: HTMLDivElement) => props.ref?.(element)}
          name={props.field.props.name}
          value={props.field.input || null}
          onValueChange={(value) => {
            if (value != null) props.field.onInput(value as Value);
          }}
          onFocusIn={() => props.field.props.onFocus()}
          onFocusOut={(event) => {
            // Moving between the radios is not leaving the field.
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              props.field.props.onBlur();
            }
          }}
          class={props.inputClass}
        >
          <For each={props.options}>
            {(option) => (
              <RadioGroupItemLabel>
                <RadioGroupItem
                  ref={(element: HTMLButtonElement) => props.field.props.ref(element)}
                  value={option.value}
                  disabled={option.disabled}
                  aria-invalid={a11y["aria-invalid"]}
                />
                {option.label}
              </RadioGroupItemLabel>
            )}
          </For>
        </RadioGroup>
      )}
    />
  );
}
