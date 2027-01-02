import { Code, DocsTable, Text } from "~/components/docs-text";
import { DocsPage } from "~/components/preview";
import { FormSelectFieldDemo } from "~/demos/ui/form-select-field";
import source from "~/demos/ui/form-select-field.tsx?raw";

const snippet = `import { Field } from "@formisch/solid/v2";
import { SelectField } from "@/components/ui/form";

<Field of={form} path={["role"]}>
  {(field) => (
    <SelectField
      field={field}
      label="Role"
      placeholder="Pick a role"
      options={[
        { value: "dev", label: "Developer" },
        { value: "sales", label: "Sales", disabled: true },
      ]}
    />
  )}
</Field>`;

export default function SelectFieldPage() {
  return (
    <DocsPage
      title="Select field"
      description="A select for a Formisch form, with one value from a list."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/form-select-field.tsx"
      sections={[
        {
          id: "props",
          title: "Props",
          content: () => (
            <>
              <Text>
                The value is one of the options. It uses <Code>FieldLayout</Code> and the{" "}
                <a class="underline underline-offset-4" href="/ui/select">
                  Select
                </a>{" "}
                control.
              </Text>
              <DocsTable
                head={["Prop", "Type", "What it does"]}
                rows={[
                  [
                    "options",
                    () => <Code>{"{ value, label, disabled? }[]"}</Code>,
                    () => "The items. Their values are checked against the schema. Required",
                  ],
                  [
                    "placeholder",
                    () => <Code>string</Code>,
                    () => "Shown until an option is picked",
                  ],
                ]}
              />
              <Text>
                See{" "}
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
      <FormSelectFieldDemo />
    </DocsPage>
  );
}
