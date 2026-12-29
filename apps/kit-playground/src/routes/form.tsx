import { createForm, Field as FormField, Form, reset } from "@formisch/solid/v2";
import {
  CheckboxField,
  RadioGroupField,
  SelectField,
  SwitchField,
  TextareaField,
  TextField,
} from "@solidx/kit/form/formisch";
import {
  Button,
  Checkbox,
  Field,
  FieldCardLayout,
  FieldChoiceLayout,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldHorizontalLayout,
  FieldLabel,
  FieldLayout,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldSetLayout,
  InputControl,
  RadioGroup,
  RadioGroupItem,
  RadioGroupItemLabel,
  Switch,
} from "@solidx/kit/ui";
import type { JSX } from "@solidjs/web";
import { createSignal, Show } from "solid-js";
import * as v from "valibot";

function Section(props: { title: string; children: JSX.Element }) {
  return (
    <section
      class="flex flex-col gap-3"
      data-testid={`section-${props.title.toLowerCase().replaceAll(" ", "-")}`}
    >
      <h2 class="text-sm font-semibold">{props.title}</h2>
      {props.children}
    </section>
  );
}

/** The plain parts, wired by hand. */
function Parts() {
  return (
    <FieldSet>
      <FieldLegend>Account</FieldLegend>
      <FieldDescription>Plain parts, with ids set by hand.</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel for="parts-name">Name</FieldLabel>
          <InputControl id="parts-name" aria-describedby="parts-name-description" />
          <FieldDescription id="parts-name-description">Shown on your profile.</FieldDescription>
        </Field>
        <FieldSeparator />
        <Field data-invalid="true">
          <FieldLabel for="parts-email">Email</FieldLabel>
          <InputControl
            id="parts-email"
            aria-invalid="true"
            aria-describedby="parts-email-error"
            defaultValue="ada@"
          />
          <FieldError id="parts-email-error" errors={[{ message: "Enter a valid email." }]} />
        </Field>
        <FieldSeparator>Or</FieldSeparator>
        <Field data-invalid="true">
          <FieldLabel for="parts-password">Password</FieldLabel>
          <InputControl
            id="parts-password"
            type="password"
            aria-invalid="true"
            aria-describedby="parts-password-error"
          />
          <FieldError
            id="parts-password-error"
            errors={["Use 8 characters or more.", "Add a digit."]}
          />
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}

/** Every layout, with plain signals. The switches at the top change all of them. */
function Layouts() {
  const [showErrors, setShowErrors] = createSignal(false);
  const [showWarnings, setShowWarnings] = createSignal(false);
  const [disabled, setDisabled] = createSignal(false);
  const [name, setName] = createSignal("");

  const errors = () => (showErrors() ? ["This is an error."] : null);
  const warnings = () => (showWarnings() ? ["This is a warning."] : null);
  const longErrors = () =>
    showErrors()
      ? ["Use 8 characters or more, with at least one digit, one capital letter and one sign."]
      : null;
  const longWarnings = () =>
    showWarnings()
      ? ["This was used on another site before, so someone may be able to guess it."]
      : null;
  const action = () => (
    <a class="underline underline-offset-4" href="/ui">
      Help
    </a>
  );

  return (
    <>
      <div class="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => setShowErrors((on) => !on)}>
          Errors: {showErrors() ? "on" : "off"}
        </Button>
        <Button variant="outline" onClick={() => setShowWarnings((on) => !on)}>
          Warnings: {showWarnings() ? "on" : "off"}
        </Button>
        <Button variant="outline" onClick={() => setDisabled((on) => !on)}>
          Disabled: {disabled() ? "on" : "off"}
        </Button>
      </div>
      <FieldGroup>
        <FieldLayout
          label="FieldLayout"
          description={`${name().length} characters`}
          action={action()}
          errors={errors()}
          warnings={warnings()}
          disabled={disabled()}
          input={(a11y) => <InputControl {...a11y} value={name()} onValueChange={setName} />}
        />
        <FieldHorizontalLayout
          label="FieldHorizontalLayout"
          description="The input ends the row."
          errors={errors()}
          warnings={warnings()}
          disabled={disabled()}
          input={(a11y) => <Switch {...a11y} />}
        />
        <FieldChoiceLayout
          label="FieldChoiceLayout"
          description="The input comes first."
          errors={errors()}
          warnings={warnings()}
          disabled={disabled()}
          input={(a11y) => <Checkbox {...a11y} />}
        />
        <FieldCardLayout
          label="FieldCardLayout"
          description="Click anywhere on the card."
          errors={errors()}
          warnings={warnings()}
          disabled={disabled()}
          input={(a11y) => <Checkbox {...a11y} />}
        />
        <FieldSetLayout
          label="FieldSetLayout"
          description="A legend above several controls."
          action={action()}
          errors={errors()}
          warnings={warnings()}
          disabled={disabled()}
          input={(a11y) => (
            <RadioGroup {...a11y} defaultValue="a">
              <RadioGroupItemLabel>
                <RadioGroupItem value="a" />
                Option A
              </RadioGroupItemLabel>
              <RadioGroupItemLabel>
                <RadioGroupItem value="b" />
                Option B
              </RadioGroupItemLabel>
            </RadioGroup>
          )}
        />
        <FieldSeparator>Long messages</FieldSeparator>
        <FieldLayout
          label="Password"
          description="Too long for the row: messages drop below the label."
          errors={longErrors()}
          warnings={longWarnings()}
          disabled={disabled()}
          input={(a11y) => <InputControl {...a11y} type="password" />}
        />
        <FieldLayout
          label="The password you use to sign in on all devices"
          description="A long label leaves less room beside it."
          errors={longErrors()}
          warnings={longWarnings()}
          disabled={disabled()}
          input={(a11y) => <InputControl {...a11y} type="password" />}
        />
        <FieldLayout
          label="Password"
          description="With an action: messages take their own line."
          action={action()}
          errors={longErrors()}
          warnings={longWarnings()}
          disabled={disabled()}
          input={(a11y) => <InputControl {...a11y} type="password" />}
        />
        <FieldHorizontalLayout
          label="Sync"
          description="Beside a switch."
          errors={longErrors()}
          warnings={longWarnings()}
          disabled={disabled()}
          input={(a11y) => <Switch {...a11y} />}
        />
        <FieldChoiceLayout
          label="Terms"
          description="Beside a checkbox."
          errors={longErrors()}
          warnings={longWarnings()}
          disabled={disabled()}
          input={(a11y) => <Checkbox {...a11y} />}
        />
        <FieldCardLayout
          label="Backups"
          description="Inside a card."
          errors={longErrors()}
          warnings={longWarnings()}
          disabled={disabled()}
          input={(a11y) => <Checkbox {...a11y} />}
        />
        <FieldSetLayout
          label="Plan"
          description="Above several controls."
          errors={longErrors()}
          warnings={longWarnings()}
          disabled={disabled()}
          input={(a11y) => (
            <RadioGroup {...a11y} defaultValue="free">
              <RadioGroupItemLabel>
                <RadioGroupItem value="free" />
                Free
              </RadioGroupItemLabel>
              <RadioGroupItemLabel>
                <RadioGroupItem value="pro" />
                Pro
              </RadioGroupItemLabel>
            </RadioGroup>
          )}
        />
      </FieldGroup>
    </>
  );
}

const ProfileSchema = v.object({
  email: v.pipe(v.string(), v.email("Enter a valid email.")),
  bio: v.pipe(v.string(), v.maxLength(80, "Use 80 characters or fewer.")),
  role: v.picklist(["dev", "design"], "Pick a role."),
  plan: v.picklist(["free", "pro"], "Pick a plan."),
  news: v.boolean(),
  terms: v.literal(true, "Accept the terms to go on."),
});

/** Every Formisch wrapper in one form. Save it empty to see the errors. */
function FormischForm() {
  const form = createForm({
    schema: ProfileSchema,
    initialInput: { bio: "", news: false },
  });
  const [saved, setSaved] = createSignal<string>();

  return (
    <Form
      of={form}
      onSubmit={(output) => {
        setSaved(JSON.stringify(output, null, 2));
      }}
    >
      <FieldGroup>
        <FormField of={form} path={["email"]}>
          {(field) => (
            <TextField
              field={field}
              type="email"
              label="Email"
              placeholder="ada@example.com"
              warnings={
                field.input?.endsWith("@example.com") ? ["This looks like a test address."] : null
              }
            />
          )}
        </FormField>
        <FormField of={form} path={["bio"]}>
          {(field) => (
            <TextareaField
              field={field}
              label="Bio"
              description={`${field.input?.length ?? 0} / 80`}
            />
          )}
        </FormField>
        <FormField of={form} path={["role"]}>
          {(field) => (
            <SelectField
              field={field}
              label="Role"
              placeholder="Pick a role"
              options={[
                { value: "dev", label: "Developer" },
                { value: "design", label: "Designer" },
              ]}
            />
          )}
        </FormField>
        <FormField of={form} path={["plan"]}>
          {(field) => (
            <RadioGroupField
              field={field}
              label="Plan"
              options={[
                { value: "free", label: "Free" },
                { value: "pro", label: "Pro" },
              ]}
            />
          )}
        </FormField>
        <FormField of={form} path={["news"]}>
          {(field) => (
            <SwitchField field={field} label="Newsletter" description="One email a month." />
          )}
        </FormField>
        <FormField of={form} path={["terms"]}>
          {(field) => <CheckboxField field={field} label="Accept the terms" />}
        </FormField>
        <div class="flex gap-2">
          <Button type="submit">Save</Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              reset(form);
              setSaved(undefined);
            }}
          >
            Reset
          </Button>
        </div>
        <Show when={saved()}>
          <pre data-testid="form-output" class="rounded-md bg-muted p-3 text-xs/relaxed">
            {saved()}
          </pre>
        </Show>
      </FieldGroup>
    </Form>
  );
}

export default function FormPage() {
  return (
    <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      <Section title="Parts">
        <Parts />
      </Section>
      <Section title="Layouts">
        <Layouts />
      </Section>
      <Section title="Formisch">
        <FormischForm />
      </Section>
    </div>
  );
}
