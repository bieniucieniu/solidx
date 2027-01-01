import { DocsPage } from "~/components/preview";
import { ButtonGroupDemo } from "~/demos/ui/button-group";
import source from "~/demos/ui/button-group.tsx?raw";

const snippet = `import Minus from "@lucide/solid/icons/minus";
import Plus from "@lucide/solid/icons/plus";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group";

// orientation: "horizontal" | "vertical"
<ButtonGroup orientation="vertical">
  <Button variant="outline">Top</Button>
  <Button variant="outline">Bottom</Button>
</ButtonGroup>

<ButtonGroup>
  <ButtonGroupText>Zoom</ButtonGroupText>
  <Button variant="secondary" size="icon" aria-label="Zoom out">
    <Minus />
  </Button>
  <ButtonGroupSeparator />
  <Button variant="secondary" size="icon" aria-label="Zoom in">
    <Plus />
  </Button>
</ButtonGroup>`;

export default function ButtonGroupPage() {
  return (
    <DocsPage
      title="Button group"
      description="Buttons placed in a row."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/button-group.tsx"
    >
      <ButtonGroupDemo />
    </DocsPage>
  );
}
