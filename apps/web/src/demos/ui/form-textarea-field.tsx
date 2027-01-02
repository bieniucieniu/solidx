import { createForm, Field, Form } from "@formisch/solid/v2";
import { TextareaField } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import * as v from "valibot";

export function FormTextareaFieldDemo() {
  const form = createForm({
    schema: v.object({
      bio: v.pipe(
        v.string(),
        v.nonEmpty("Write a few words."),
        v.maxLength(80, "Use 80 characters or fewer."),
      ),
    }),
    initialInput: { bio: "" },
  });

  return (
    <Form of={form} onSubmit={() => {}} class="w-full max-w-md">
      <FieldGroup>
        <Field of={form} path={["bio"]}>
          {(field) => (
            <TextareaField
              field={field}
              label="Bio"
              placeholder="What do you work on?"
              description={`${field.input?.length ?? 0} / 80`}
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
