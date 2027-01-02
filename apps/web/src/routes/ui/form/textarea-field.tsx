import { Code, Text } from "~/components/docs-text";
import { DocsPage } from "~/components/preview";
import { FormTextareaFieldDemo } from "~/demos/ui/form-textarea-field";
import source from "~/demos/ui/form-textarea-field.tsx?raw";

const snippet = `import { Field } from "@formisch/solid/v2";
import { TextareaField } from "@/components/ui/form";

<Field of={form} path={["bio"]}>
  {(field) => (
    <TextareaField field={field} label="Bio" description={\`\${field.input?.length ?? 0} / 80\`} />
  )}
</Field>`;

export default function TextareaFieldPage() {
  return (
    <DocsPage
      title="Textarea field"
      description="A text input with several lines for a Formisch form."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/form-textarea-field.tsx"
      sections={[
        {
          id: "props",
          title: "Props",
          content: () => (
            <>
              <Text>
                The value is <Code>string</Code>. It uses <Code>FieldLayout</Code> and the{" "}
                <a class="underline underline-offset-4" href="/ui/textarea">
                  Textarea
                </a>{" "}
                control.
              </Text>
              <Text>
                Other props go to <Code>TextareaControl</Code>. See{" "}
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
      <FormTextareaFieldDemo />
    </DocsPage>
  );
}
