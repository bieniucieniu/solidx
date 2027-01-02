import { Code, Text } from "~/components/docs-text";
import { DocsPage } from "~/components/preview";
import { FormSwitchFieldDemo } from "~/demos/ui/form-switch-field";
import source from "~/demos/ui/form-switch-field.tsx?raw";

const snippet = `import { Field } from "@formisch/solid/v2";
import { SwitchField } from "@/components/ui/form";

<Field of={form} path={["news"]}>
  {(field) => (
    <SwitchField field={field} label="Newsletter" description="One email a month." />
  )}
</Field>`;

export default function SwitchFieldPage() {
  return (
    <DocsPage
      title="Switch field"
      description="A switch for a Formisch form, at the end of its row."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/form-switch-field.tsx"
      sections={[
        {
          id: "props",
          title: "Props",
          content: () => (
            <>
              <Text>
                The value is <Code>boolean</Code>. It uses <Code>FieldHorizontalLayout</Code> and
                the{" "}
                <a class="underline underline-offset-4" href="/ui/switch">
                  Switch
                </a>{" "}
                control.
              </Text>
              <Text>
                Other props go to <Code>Switch</Code>. See{" "}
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
      <FormSwitchFieldDemo />
    </DocsPage>
  );
}
