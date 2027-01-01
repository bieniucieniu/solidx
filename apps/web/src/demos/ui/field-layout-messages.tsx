import { FieldGroup } from "@/components/ui/field";
import { FieldLayout } from "@/components/ui/field-layout";
import { InputControl } from "@/components/ui/input";

export function FieldLayoutMessagesDemo() {
  return (
    <FieldGroup class="max-w-md">
      <FieldLayout
        label="One that fits"
        errors={["Enter a valid email."]}
        input={(a11y) => <InputControl {...a11y} defaultValue="ada@" />}
      />
      <FieldLayout
        label="One that is too long"
        errors={["Use 8 characters or more, with at least one digit and one capital letter."]}
        input={(a11y) => <InputControl {...a11y} type="password" />}
      />
      <FieldLayout
        label="An error and a warning"
        errors={["Too short."]}
        warnings={["Easy to guess."]}
        input={(a11y) => <InputControl {...a11y} type="password" />}
      />
      <FieldLayout
        label="Several"
        errors={["Use 8 characters or more.", "Add a digit."]}
        warnings={["Easy to guess."]}
        input={(a11y) => <InputControl {...a11y} type="password" />}
      />
      <FieldLayout
        label="With an action"
        action={
          <a class="underline underline-offset-4" href="/ui/form">
            Forgot password?
          </a>
        }
        errors={["Wrong password."]}
        input={(a11y) => <InputControl {...a11y} type="password" />}
      />
    </FieldGroup>
  );
}
