import { createForm, Field, Form } from "@formisch/solid/v2";
import { SelectField } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import * as v from "valibot";

export function FormSelectFieldDemo() {
  const form = createForm({
    schema: v.object({
      role: v.picklist(["dev", "design", "sales"], "Pick a role."),
    }),
  });

  return (
    <Form of={form} onSubmit={() => {}} class="w-full max-w-md">
      <FieldGroup>
        <Field of={form} path={["role"]}>
          {(field) => (
            <SelectField
              field={field}
              label="Role"
              description="You can change it later."
              placeholder="Pick a role"
              options={[
                { value: "dev", label: "Developer" },
                { value: "design", label: "Designer" },
                { value: "sales", label: "Sales", disabled: true },
              ]}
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
