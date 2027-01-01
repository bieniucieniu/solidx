import Minus from "@lucide/solid/icons/minus";
import Plus from "@lucide/solid/icons/plus";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group";
import { VariantRow, VariantStack } from "~/components/preview";

export function ButtonGroupDemo() {
  return (
    <VariantStack>
      <VariantRow label="Horizontal">
        <ButtonGroup>
          <Button variant="outline">Cut</Button>
          <Button variant="outline">Copy</Button>
          <Button variant="outline">Paste</Button>
        </ButtonGroup>
      </VariantRow>
      <VariantRow label="Vertical">
        <ButtonGroup orientation="vertical">
          <Button variant="outline">Top</Button>
          <Button variant="outline">Middle</Button>
          <Button variant="outline">Bottom</Button>
        </ButtonGroup>
      </VariantRow>
      <VariantRow label="With text and separator">
        <ButtonGroup>
          <ButtonGroupText>Zoom</ButtonGroupText>
          <Button variant="secondary" size="icon" aria-label="Zoom out">
            <Minus />
          </Button>
          <ButtonGroupSeparator />
          <Button variant="secondary" size="icon" aria-label="Zoom in">
            <Plus />
          </Button>
        </ButtonGroup>
      </VariantRow>
    </VariantStack>
  );
}
