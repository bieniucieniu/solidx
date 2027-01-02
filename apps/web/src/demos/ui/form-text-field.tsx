import { createForm, Field, Form } from "@formisch/solid/v2";
import { TextField } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import * as v from "valibot";

export function FormTextFieldDemo() {
  const form = createForm({
    schema: v.object({
      email: v.pipe(v.string(), v.email("Enter a valid email.")),
      password: v.pipe(v.string(), v.minLength(8, "Use 8 characters or more.")),
    }),
  });

  return (
    <Form of={form} onSubmit={() => {}} class="w-full max-w-md">
      <FieldGroup>
        <Field of={form} path={["email"]}>
          {(field) => (
            <TextField
              field={field}
              type="email"
              label="Email"
              placeholder="ada@example.com"
              autocomplete="email"
              warnings={
                field.input?.endsWith("@example.com") ? ["This looks like a test address."] : null
              }
            />
          )}
        </Field>
        <Field of={form} path={["password"]}>
          {(field) => (
            <TextField
              field={field}
              type="password"
              label="Password"
              description="At least 8 characters."
              autocomplete="new-password"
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
