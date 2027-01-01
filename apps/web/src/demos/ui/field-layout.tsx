import { Checkbox } from "@/components/ui/checkbox";
import { FieldGroup } from "@/components/ui/field";
import {
  FieldCardLayout,
  FieldChoiceLayout,
  FieldHorizontalLayout,
  FieldLayout,
  FieldSetLayout,
} from "@/components/ui/field-layout";
import { InputControl } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem, RadioGroupItemLabel } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { createSignal } from "solid-js";

export function FieldLayoutDemo() {
  const [name, setName] = createSignal("ada");

  return (
    <FieldGroup class="max-w-md">
      <FieldLayout
        label="Username"
        description="Your public name."
        action={
          <a class="underline underline-offset-4" href="/ui/field">
            Rules
          </a>
        }
        errors={name().length < 3 ? ["Use 3 characters or more."] : null}
        warnings={name() === "ada" ? ["This name is popular. Someone may take it first."] : null}
        input={(a11y) => <InputControl {...a11y} value={name()} onValueChange={setName} />}
      />
      <FieldHorizontalLayout
        label="Public profile"
        description="Anyone can see your name."
        input={(a11y) => <Switch {...a11y} />}
      />
      <FieldChoiceLayout
        label="Accept the terms"
        description="You can read them later."
        input={(a11y) => <Checkbox {...a11y} />}
      />
      <FieldCardLayout
        label="Nightly backups"
        description="Click anywhere on the card."
        input={(a11y) => <Checkbox {...a11y} />}
      />
      <FieldSetLayout
        label="Plan"
        description="Change it at any time."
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
  );
}
