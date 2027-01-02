import { Code, DocsTable, Text } from "~/components/docs-text";
import { DocsPage } from "~/components/preview";
import { FormRadioGroupFieldDemo } from "~/demos/ui/form-radio-group-field";
import source from "~/demos/ui/form-radio-group-field.tsx?raw";

const snippet = `import { Field } from "@formisch/solid/v2";
import { RadioGroupField } from "@/components/ui/form";

<Field of={form} path={["plan"]}>
  {(field) => (
    <RadioGroupField
      field={field}
      label="Plan"
      options={[
        { value: "free", label: "Free" },
        { value: "team", label: "Team", disabled: true },
      ]}
    />
  )}
</Field>`;

export default function RadioGroupFieldPage() {
  return (
    <DocsPage
      title="Radio group field"
      description="A radio group for a Formisch form, with every option in view."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/form-radio-group-field.tsx"
      sections={[
        {
          id: "props",
          title: "Props",
          content: () => (
            <>
              <Text>
                The value is one of the options. It uses <Code>FieldSetLayout</Code> and the{" "}
                <a class="underline underline-offset-4" href="/ui/radio-group">
                  Radio group
                </a>{" "}
                control.
              </Text>
              <DocsTable
                head={["Prop", "Type", "What it does"]}
                rows={[
                  [
                    "options",
                    () => <Code>{"{ value, label, disabled? }[]"}</Code>,
                    () => "The radios. Their values are checked against the schema. Required",
                  ],
                  [
                    "ref",
                    () => <Code>(element) =&gt; void</Code>,
                    () => "Gets the group, not a radio",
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
      <FormRadioGroupFieldDemo />
    </DocsPage>
  );
}
