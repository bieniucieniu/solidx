import { createForm, Field, Form } from "@formisch/solid/v2";
import { SwitchField } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import * as v from "valibot";

export function FormSwitchFieldDemo() {
  const form = createForm({
    schema: v.object({
      backups: v.literal(true, "Turn on backups to go on."),
      news: v.boolean(),
    }),
    initialInput: { news: true },
  });

  return (
    <Form of={form} onSubmit={() => {}} class="w-full max-w-md">
      <FieldGroup>
        <Field of={form} path={["backups"]}>
          {(field) => (
            <SwitchField
              field={field}
              label="Nightly backups"
              description="Needed for this plan."
            />
          )}
        </Field>
        <Field of={form} path={["news"]}>
          {(field) => (
            <SwitchField field={field} label="Newsletter" description="One email a month." />
          )}
        </Field>
        <Button type="submit" class="w-fit">
          Save
        </Button>
      </FieldGroup>
    </Form>
  );
}
