import { Code, DocsTable, Text } from "~/components/docs-text";
import { DocsPage } from "~/components/preview";
import { FormTextFieldDemo } from "~/demos/ui/form-text-field";
import source from "~/demos/ui/form-text-field.tsx?raw";

const snippet = `import { Field } from "@formisch/solid/v2";
import { TextField } from "@/components/ui/form";

<Field of={form} path={["email"]}>
  {(field) => (
    <TextField field={field} type="email" label="Email" placeholder="ada@example.com" />
  )}
</Field>`;

export default function TextFieldPage() {
  return (
    <DocsPage
      title="Text field"
      description="A one-line text input for a Formisch form."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/form-text-field.tsx"
      sections={[
        {
          id: "props",
          title: "Props",
          content: () => (
            <>
              <Text>
                The value is <Code>string</Code>. It uses <Code>FieldLayout</Code> and the{" "}
                <a class="underline underline-offset-4" href="/ui/input">
                  Input
                </a>{" "}
                control.
              </Text>
              <DocsTable
                head={["Prop", "Type", "What it does"]}
                rows={[
                  [
                    "type",
                    () => <Code>"text" | "email" | "password" | "search" | "tel" | "url"</Code>,
                    () => "Text types only. A number or a date needs its value converted",
                  ],
                ]}
              />
              <Text>
                Other props go to <Code>InputControl</Code>. See{" "}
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
      <FormTextFieldDemo />
    </DocsPage>
  );
}
