import { Code, DocsTable, List, Text } from "~/components/docs-text";
import { CodeExample, DocsPage, Preview } from "~/components/preview";
import { FormDemo } from "~/demos/ui/form";
import source from "~/demos/ui/form.tsx?raw";
import { FormCardFieldDemo } from "~/demos/ui/form-card-field";
import cardSource from "~/demos/ui/form-card-field.tsx?raw";

const snippet = `import { createForm, Field, Form } from "@formisch/solid/v2";
import { TextField } from "@/components/ui/form";
import * as v from "valibot";

const form = createForm({
  schema: v.object({ email: v.pipe(v.string(), v.email("Enter a valid email.")) }),
});

<Form of={form} onSubmit={(output) => save(output)}>
  <Field of={form} path={["email"]}>
    {(field) => <TextField field={field} label="Email" />}
  </Field>
</Form>`;

const options = `<Field of={form} path={["role"]}>
  {(field) => (
    <SelectField
      field={field}
      label="Role"
      placeholder="Pick a role"
      options={[
        { value: "dev", label: "Developer" },
        { value: "design", label: "Designer", disabled: true },
      ]}
    />
  )}
</Field>`;

const warnings = `<TextField
  field={field}
  label="Email"
  warnings={field.input?.endsWith("@example.com") ? ["This looks like a test address."] : null}
/>`;

export default function FormPage() {
  return (
    <DocsPage
      title="Form"
      description="Ready-made fields for Formisch, a form library with Valibot schemas. Errors, focus, and accessibility are wired up."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/form.tsx"
      sections={[
        {
          id: "installation",
          title: "Installation",
          content: () => (
            <>
              <CodeExample
                title="Terminal"
                language="bash"
                code="pnpm dlx shadcn@latest add bieniucieniu/solidx/form-formisch"
              />
              <Text>
                This adds the fields to <Code>components/ui/form</Code>, and installs Formisch and
                Valibot. In your app, import them from <Code>@/components/ui/form</Code>. For Solid
                2.0, import Formisch from <Code>@formisch/solid/v2</Code>.
              </Text>
            </>
          ),
        },
        {
          id: "fields",
          title: "Fields",
          content: () => (
            <>
              <DocsTable
                head={["Component", "Value", "Layout", "Page"]}
                rows={[
                  [
                    "TextField",
                    () => <Code>string</Code>,
                    () => <Code>FieldLayout</Code>,
                    () => (
                      <a class="underline underline-offset-4" href="/ui/form/text-field">
                        Text field
                      </a>
                    ),
                  ],
                  [
                    "TextareaField",
                    () => <Code>string</Code>,
                    () => <Code>FieldLayout</Code>,
                    () => (
                      <a class="underline underline-offset-4" href="/ui/form/textarea-field">
                        Textarea field
                      </a>
                    ),
                  ],
                  [
                    "SelectField",
                    () => "One of the options",
                    () => <Code>FieldLayout</Code>,
                    () => (
                      <a class="underline underline-offset-4" href="/ui/form/select-field">
                        Select field
                      </a>
                    ),
                  ],
                  [
                    "RadioGroupField",
                    () => "One of the options",
                    () => <Code>FieldSetLayout</Code>,
                    () => (
                      <a class="underline underline-offset-4" href="/ui/form/radio-group-field">
                        Radio group field
                      </a>
                    ),
                  ],
                  [
                    "CheckboxField",
                    () => <Code>boolean</Code>,
                    () => <Code>FieldChoiceLayout</Code>,
                    () => (
                      <a class="underline underline-offset-4" href="/ui/form/checkbox-field">
                        Checkbox field
                      </a>
                    ),
                  ],
                  [
                    "SwitchField",
                    () => <Code>boolean</Code>,
                    () => <Code>FieldHorizontalLayout</Code>,
                    () => (
                      <a class="underline underline-offset-4" href="/ui/form/switch-field">
                        Switch field
                      </a>
                    ),
                  ],
                ]}
              />
              <Text>
                <Code>SelectField</Code> and <Code>RadioGroupField</Code> take <Code>options</Code>.
                Their values are checked against the schema.
              </Text>
              <CodeExample title="Options" code={options} />
              <Text>
                <Code>TextField</Code> is for text only. A number or a date needs its value
                converted, so write your own field for those.
              </Text>
            </>
          ),
        },
        {
          id: "errors",
          title: "Errors and warnings",
          content: () => (
            <>
              <List
                items={[
                  () => "Errors come from the form. You do not pass them.",
                  () => "A failed submit moves focus to the first invalid field.",
                  () => (
                    <>
                      Formisch first validates on submit, then on input. Change that with{" "}
                      <Code>validate</Code> and <Code>revalidate</Code> in <Code>createForm</Code>.
                    </>
                  ),
                  () => (
                    <>
                      The <Code>"change"</Code> mode works for <Code>TextField</Code> and{" "}
                      <Code>TextareaField</Code> only. Use <Code>"input"</Code> or{" "}
                      <Code>"blur"</Code> for the others.
                    </>
                  ),
                ]}
              />
              <Text>Formisch has no warnings, so pass your own. They do not block the submit.</Text>
              <CodeExample title="Warnings" code={warnings} />
              <Text>
                See{" "}
                <a class="underline underline-offset-4" href="/ui/field-layout#messages">
                  Field layout
                </a>{" "}
                for where messages show.
              </Text>
            </>
          ),
        },
        {
          id: "custom",
          title: "Your own field",
          content: () => (
            <>
              <Text>
                Each field is a small file: a layout, a control, and the wiring between them. Copy
                one to use another layout or control.
              </Text>
              <Preview source={cardSource} sourceTitle="demos/ui/form-card-field.tsx">
                <FormCardFieldDemo />
              </Preview>
              <Text>
                Only this wiring knows Formisch. For another form library, keep the layouts and
                write these small files again.
              </Text>
            </>
          ),
        },
        {
          id: "props",
          title: "Props",
          content: () => (
            <>
              <Text>
                Every field takes these, and the{" "}
                <a class="underline underline-offset-4" href="/ui/field-layout#props">
                  layout props
                </a>{" "}
                except <Code>input</Code> and <Code>errors</Code>.
              </Text>
              <DocsTable
                head={["Prop", "Type", "What it does"]}
                rows={[
                  [
                    "field",
                    () => <Code>FormischField&lt;Value&gt;</Code>,
                    () => (
                      <>
                        What <Code>Field</Code> passes you. Required
                      </>
                    ),
                  ],
                  [
                    "ref",
                    () => <Code>(element) =&gt; void</Code>,
                    () => "Gets the control. It must be a function",
                  ],
                  [
                    "inputClass",
                    () => <Code>string</Code>,
                    () => (
                      <>
                        Classes for the control. <Code>class</Code> goes on the whole field
                      </>
                    ),
                  ],
                ]}
              />
              <Text>
                Text, textarea, checkbox, and switch fields also pass other props on to their
                control, such as <Code>placeholder</Code> or <Code>autocomplete</Code>.
              </Text>
            </>
          ),
        },
      ]}
    >
      <FormDemo />
    </DocsPage>
  );
}
