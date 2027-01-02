import { Code, Text } from "~/components/docs-text";
import { DocsPage } from "~/components/preview";
import { FormCheckboxFieldDemo } from "~/demos/ui/form-checkbox-field";
import source from "~/demos/ui/form-checkbox-field.tsx?raw";

const snippet = `import { Field } from "@formisch/solid/v2";
import { CheckboxField } from "@/components/ui/form";

<Field of={form} path={["terms"]}>
  {(field) => (
    <CheckboxField field={field} label="Accept the terms" />
  )}
</Field>`;

export default function CheckboxFieldPage() {
  return (
    <DocsPage
      title="Checkbox field"
      description="A checkbox for a Formisch form, with its label beside it."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/form-checkbox-field.tsx"
      sections={[
        {
          id: "props",
          title: "Props",
          content: () => (
            <>
              <Text>
                The value is <Code>boolean</Code>. It uses <Code>FieldChoiceLayout</Code> and the{" "}
                <a class="underline underline-offset-4" href="/ui/checkbox">
                  Checkbox
                </a>{" "}
                control.
              </Text>
              <Text>
                For a box that must be checked, use <Code>v.literal(true, "…")</Code> in the schema.
              </Text>
              <Text>
                Other props go to <Code>Checkbox</Code>. See{" "}
                <a class="underline underline-offset-4" href="/ui/form#props">
                  Form
                </a>{" "}
                for the props every field takes.
              </Text>
            </>
          ),
        },
      ]}
    >
      <FormCheckboxFieldDemo />
    </DocsPage>
  );
}
