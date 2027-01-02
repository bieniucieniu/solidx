import { createForm, Field, Form } from "@formisch/solid/v2";
import { CheckboxField } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import * as v from "valibot";

export function FormCheckboxFieldDemo() {
  const form = createForm({
    schema: v.object({
      terms: v.literal(true, "Accept the terms to go on."),
      news: v.boolean(),
    }),
    initialInput: { news: false },
  });

  return (
    <Form of={form} onSubmit={() => {}} class="w-full max-w-md">
      <FieldGroup>
        <Field of={form} path={["terms"]}>
          {(field) => <CheckboxField field={field} label="Accept the terms" />}
        </Field>
        <Field of={form} path={["news"]}>
          {(field) => (
            <CheckboxField field={field} label="Newsletter" description="One email a month." />
          )}
        </Field>
        <Button type="submit" class="w-fit">
          Save
        </Button>
      </FieldGroup>
    </Form>
  );
}
