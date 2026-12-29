import { DocsPage } from "~/components/preview";
import { FieldDemo } from "~/demos/ui/field";
import source from "~/demos/ui/field.tsx?raw";

const snippet = `import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@solidx/kit/ui";

// orientation: "vertical" | "horizontal" | "responsive"
<FieldSet>
  <FieldLegend>Profile</FieldLegend>
  <FieldGroup>
    <Field>
      <FieldLabel for="city">City</FieldLabel>
      <input id="city" placeholder="Paris" />
      <FieldDescription>Where you work.</FieldDescription>
    </Field>
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel for="public">Public profile</FieldLabel>
        <FieldDescription>Anyone can see your name.</FieldDescription>
      </FieldContent>
      <Switch id="public">...</Switch>
    </Field>
    <FieldSeparator>Or</FieldSeparator>
    <Field data-invalid="true">
      <FieldLabel for="email">Email</FieldLabel>
      <input id="email" aria-invalid="true" />
      {/* Strings, or issues with a message. */}
      <FieldError errors={["Enter a valid email."]} />
    </Field>
  </FieldGroup>
</FieldSet>`;

export default function FieldPage() {
  return (
    <DocsPage
      title="Field"
      description="A label and description around a control."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/field.tsx"
    >
      <FieldDemo />
    </DocsPage>
  );
}
