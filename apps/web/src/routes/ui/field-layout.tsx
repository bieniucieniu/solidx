import { Code, DocsTable, List, Text } from "~/components/docs-text";
import { CodeExample, DocsPage, Preview } from "~/components/preview";
import { FieldLayoutDemo } from "~/demos/ui/field-layout";
import source from "~/demos/ui/field-layout.tsx?raw";
import { FieldLayoutMessagesDemo } from "~/demos/ui/field-layout-messages";
import messagesSource from "~/demos/ui/field-layout-messages.tsx?raw";

const snippet = `import { FieldLayout } from "@/components/ui/field-layout";
import { InputControl } from "@/components/ui/input";

const [name, setName] = createSignal("");

<FieldLayout
  label="Name"
  description="Your public name."
  errors={name() ? null : ["Enter a name."]}
  input={(a11y) => <InputControl {...a11y} value={name()} onValueChange={setName} />}
/>`;

const customInput = `import type { FieldInputProps } from "@/components/ui/field-layout";

function ColorInput(props: FieldInputProps & { value: string; onPick: (color: string) => void }) {
  const rest = omit(props, "value", "onPick");
  return (
    <input
      {...rest}
      type="color"
      value={props.value}
      onInput={(event) => props.onPick(event.currentTarget.value)}
    />
  );
}

<FieldLayout
  label="Color"
  input={(a11y) => <ColorInput {...a11y} value={color()} onPick={setColor} />}
/>`;

export default function FieldLayoutPage() {
  return (
    <DocsPage
      title="Field layout"
      description="A whole form cell around any input: label, description, action, errors, and warnings. It needs no form library."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/field-layout.tsx"
      sections={[
        {
          id: "installation",
          title: "Installation",
          content: () => (
            <CodeExample
              title="Terminal"
              language="bash"
              code="pnpm dlx shadcn@latest add bieniucieniu/solidx/field-layout"
            />
          ),
        },
        {
          id: "layouts",
          title: "Layouts",
          content: () => (
            <>
              <Text>There is one component per layout. All of them take the same props.</Text>
              <DocsTable
                head={["Component", "Order", "Use for"]}
                rows={[
                  [
                    "FieldLayout",
                    () => "Label, action, messages, input, description",
                    () => "Text, textarea, select",
                  ],
                  [
                    "FieldHorizontalLayout",
                    () => "Texts, then the input at the end of the row",
                    () => "Switch",
                  ],
                  ["FieldChoiceLayout", () => "Input, then the texts beside it", () => "Checkbox"],
                  [
                    "FieldCardLayout",
                    () => "A card that is one big label. It takes no action",
                    () => "Checkbox or switch as a card",
                  ],
                  [
                    "FieldSetLayout",
                    () => "Legend, action, messages, description, input",
                    () => "Radio group, and other inputs made of several controls",
                  ],
                ]}
              />
            </>
          ),
        },
        {
          id: "messages",
          title: "Errors and warnings",
          content: () => (
            <>
              <Text>
                Messages sit in the label's row, so a short one shows without moving the input.
              </Text>
              <Preview source={messagesSource} sourceTitle="demos/ui/field-layout-messages.tsx">
                <FieldLayoutMessagesDemo />
              </Preview>
              <List
                items={[
                  () => "A message that does not fit drops below the label, and then wraps.",
                  () => "Several errors or warnings show as a list, always below the label.",
                  () => "With an action, messages always take their own line.",
                  () => "Warnings never make the field invalid. The description always stays.",
                ]}
              />
              <Text>
                <Code>errors</Code> and <Code>warnings</Code> take strings, or objects with a{" "}
                <Code>message</Code>, such as the issues of a Standard Schema validator. Empty and
                repeated messages are left out.
              </Text>
            </>
          ),
        },
        {
          id: "input",
          title: "The input",
          content: () => (
            <>
              <Text>
                <Code>input</Code> is a function. Spread what it gets on the control: that ties the
                label, the description, and the messages to it.
              </Text>
              <CodeExample title="Your own input" code={customInput} />
              <List
                items={[
                  () => (
                    <>
                      It gets <Code>id</Code>, <Code>aria-labelledby</Code>,{" "}
                      <Code>aria-describedby</Code>, <Code>aria-invalid</Code>, and{" "}
                      <Code>disabled</Code>.
                    </>
                  ),
                  () => "These props are reactive, so do not destructure them.",
                  () => (
                    <>
                      Set <Code>disabled</Code> and <Code>id</Code> on the layout, not on the input.
                    </>
                  ),
                ]}
              />
            </>
          ),
        },
        {
          id: "props",
          title: "Props",
          content: () => (
            <DocsTable
              head={["Prop", "Type", "What it does"]}
              rows={[
                [
                  "input",
                  () => <Code>Component&lt;FieldInputProps&gt;</Code>,
                  () => "Renders the control. Required",
                ],
                ["label", () => <Code>JSX.Element</Code>, () => "Names the input"],
                ["description", () => <Code>JSX.Element</Code>, () => "Help text"],
                [
                  "action",
                  () => <Code>JSX.Element</Code>,
                  () => "Ends the label's row, such as a link",
                ],
                ["errors", () => <Code>FieldErrors</Code>, () => "Messages in red"],
                ["warnings", () => <Code>FieldErrors</Code>, () => "Messages in amber"],
                [
                  "invalid",
                  () => <Code>boolean</Code>,
                  () => "Defaults to whether there are errors",
                ],
                ["disabled", () => <Code>boolean</Code>, () => "Disables the input"],
                ["id", () => <Code>string</Code>, () => "The input's id. Generated by default"],
                ["class", () => <Code>string</Code>, () => "Classes for the whole field"],
              ]}
            />
          ),
        },
      ]}
    >
      <FieldLayoutDemo />
    </DocsPage>
  );
}
