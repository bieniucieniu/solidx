import Plus from "@lucide/solid/icons/plus";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/button";
import { For } from "solid-js";
import { VariantRow, VariantStack } from "~/components/preview";

const variants: ButtonVariant[] = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
];
const sizes: ButtonSize[] = ["xs", "sm", "default", "lg"];
const iconSizes: ButtonSize[] = ["icon-xs", "icon-sm", "icon", "icon-lg"];

export function ButtonDemo() {
  return (
    <VariantStack>
      <VariantRow label="Variants">
        <For each={variants}>{(variant) => <Button variant={variant}>{variant}</Button>}</For>
      </VariantRow>
      <VariantRow label="Sizes">
        <For each={sizes}>{(size) => <Button size={size}>{size}</Button>}</For>
      </VariantRow>
      <VariantRow label="Icon sizes">
        <For each={iconSizes}>
          {(size) => (
            <Button variant="outline" size={size} aria-label={`Add (${size})`}>
              <Plus />
            </Button>
          )}
        </For>
      </VariantRow>
      <VariantRow label="With icon / disabled">
        <Button>
          <Plus data-icon="inline-start" />
          New
        </Button>
        <Button disabled>Disabled</Button>
      </VariantRow>
    </VariantStack>
  );
}
