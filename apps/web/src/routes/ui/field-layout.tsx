import { DocsPage } from "~/components/preview";
import { FieldLayoutDemo } from "~/demos/ui/field-layout";
import source from "~/demos/ui/field-layout.tsx?raw";

const snippet = `import { FieldLayout, InputControl } from "@solidx/kit/ui";

// FieldLayout            label, action, error, input, description
// FieldHorizontalLayout  texts, then the input at the end of the row
// FieldChoiceLayout      input first, texts beside it
// FieldCardLayout        a card that is one big label
// FieldSetLayout         a legend above several controls

const [name, setName] = createSignal("");

<FieldLayout
  label="Name"
  description="Your public name."
  errors={name() ? null : ["Enter a name."]}
  // Spread what the layout gives you: id, aria-* and disabled.
  input={(a11y) => <InputControl {...a11y} value={name()} onValueChange={setName} />}
/>`;

export default function FieldLayoutPage() {
  return (
    <DocsPage
      title="Field layout"
      description="A whole form cell around any input: label, description, action, errors, and warnings."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/field-layout.tsx"
    >
      <FieldLayoutDemo />
    </DocsPage>
  );
}
