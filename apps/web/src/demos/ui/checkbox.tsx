import { Checkbox, CheckboxLabel } from "@/components/ui/checkbox";
import { createSignal } from "solid-js";

export function CheckboxDemo() {
  const [checked, setChecked] = createSignal(false);

  return (
    <CheckboxLabel>
      <Checkbox checked={checked()} onCheckedChange={(next) => setChecked(next === true)} />
      Accept terms
    </CheckboxLabel>
  );
}
