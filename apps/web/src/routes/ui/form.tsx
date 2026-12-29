import { DocsPage } from "~/components/preview";
import { FormDemo } from "~/demos/ui/form";
import source from "~/demos/ui/form.tsx?raw";

const snippet = `import { createForm, Field, Form } from "@formisch/solid/v2";
import { TextField } from "@solidx/kit/form/formisch";
import * as v from "valibot";

const form = createForm({
  schema: v.object({ email: v.pipe(v.string(), v.email("Enter a valid email.")) }),
});

<Form of={form} onSubmit={(output) => save(output)}>
  <Field of={form} path={["email"]}>
    {(field) => <TextField field={field} label="Email" />}
  </Field>
</Form>`;

export default function FormPage() {
  return (
    <DocsPage
      title="Form"
      description="Ready-made fields for Formisch, with errors and accessibility wired up."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/form.tsx"
    >
      <FormDemo />
    </DocsPage>
  );
}
