import { createForm, Field, Form } from "@formisch/solid/v2";
import { RadioGroupField } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import * as v from "valibot";

export function FormRadioGroupFieldDemo() {
  const form = createForm({
    schema: v.object({
      plan: v.picklist(["free", "pro", "team"], "Pick a plan."),
    }),
  });

  return (
    <Form of={form} onSubmit={() => {}} class="w-full max-w-md">
      <FieldGroup>
        <Field of={form} path={["plan"]}>
          {(field) => (
            <RadioGroupField
              field={field}
              label="Plan"
              description="You can change it later."
              options={[
                { value: "free", label: "Free" },
                { value: "pro", label: "Pro" },
                { value: "team", label: "Team", disabled: true },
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
