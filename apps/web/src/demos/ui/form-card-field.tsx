import { createForm, Field, Form } from "@formisch/solid/v2";
import type { FormFieldProps } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FieldGroup } from "@/components/ui/field";
import { FieldCardLayout } from "@/components/ui/field-layout";
import * as v from "valibot";

/** Your own field: pick a layout, then wire the control to `props.field`. */
function CheckboxCardField(props: Omit<FormFieldProps<boolean, HTMLButtonElement>, "action">) {
  return (
    <FieldCardLayout
      {...props}
      errors={props.field.errors}
      input={(a11y) => (
        <Checkbox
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

export function FormCardFieldDemo() {
  const form = createForm({
    schema: v.object({ backups: v.literal(true, "Turn on backups to go on.") }),
  });

  return (
    <Form of={form} onSubmit={() => { }} class="max-w-md w-full">
      <FieldGroup>
        <Field of={form} path={["backups"]}>
          {(field) => (
            <CheckboxCardField
              field={field}
              label="Nightly backups"
              description="Click anywhere on the card."
            />
          )}
        </Field>
        <Button type="submit" class="w-fit">
          Save
        </Button>
      </FieldGroup>
    </Form>
  );
}
