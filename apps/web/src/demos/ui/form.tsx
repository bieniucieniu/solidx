import { createForm, Field, Form, reset } from "@formisch/solid/v2";
import {
  CheckboxField,
  RadioGroupField,
  SelectField,
  SwitchField,
  TextareaField,
  TextField,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { createSignal, Show } from "solid-js";
import * as v from "valibot";

const ProfileSchema = v.object({
  email: v.pipe(v.string(), v.email("Enter a valid email.")),
  bio: v.pipe(v.string(), v.maxLength(80, "Use 80 characters or fewer.")),
  role: v.picklist(["dev", "design"], "Pick a role."),
  plan: v.picklist(["free", "pro"], "Pick a plan."),
  news: v.boolean(),
  terms: v.literal(true, "Accept the terms to go on."),
});

export function FormDemo() {
  const form = createForm({
    schema: ProfileSchema,
    initialInput: { bio: "", news: false },
  });
  const [saved, setSaved] = createSignal<string>();

  return (
    <Form
      of={form}
      onSubmit={(output) => {
        setSaved(JSON.stringify(output, null, 2));
      }}
      class="max-w-md w-full"
    >
      <FieldGroup>
        <Field of={form} path={["email"]}>
          {(field) => (
            <TextField field={field} type="email" label="Email" placeholder="ada@example.com" />
          )}
        </Field>
        <Field of={form} path={["bio"]}>
          {(field) => (
            <TextareaField
              field={field}
              label="Bio"
              description={`${field.input?.length ?? 0} / 80`}
            />
          )}
        </Field>
        <Field of={form} path={["role"]}>
          {(field) => (
            <SelectField
              field={field}
              label="Role"
              placeholder="Pick a role"
              options={[
                { value: "dev", label: "Developer" },
                { value: "design", label: "Designer" },
              ]}
            />
          )}
        </Field>
        <Field of={form} path={["plan"]}>
          {(field) => (
            <RadioGroupField
              field={field}
              label="Plan"
              options={[
                { value: "free", label: "Free" },
                { value: "pro", label: "Pro" },
              ]}
            />
          )}
        </Field>
        <Field of={form} path={["news"]}>
          {(field) => (
            <SwitchField field={field} label="Newsletter" description="One email a month." />
          )}
        </Field>
        <Field of={form} path={["terms"]}>
          {(field) => <CheckboxField field={field} label="Accept the terms" />}
        </Field>
        <div class="flex gap-2">
          <Button type="submit">Save</Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              reset(form);
              setSaved(undefined);
            }}
          >
            Reset
          </Button>
        </div>
        <Show when={saved()}>
          <pre class="rounded-md bg-muted p-3 text-xs/relaxed">{saved()}</pre>
        </Show>
      </FieldGroup>
    </Form>
  );
}
