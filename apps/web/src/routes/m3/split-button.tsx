import { DocsPage } from "~/components/preview";
import { SplitButtonDemo } from "~/demos/m3/split-button";
import source from "~/demos/m3/split-button.tsx?raw";

const snippet = `import { Menu, MenuContent, MenuItem } from "@/components/m3/menu";
import { SplitButton, SplitButtonAction, SplitButtonTrigger } from "@/components/m3/split-button";

<SplitButton variant="tonal" size="sm">
  <SplitButtonAction>Send</SplitButtonAction>
  <Menu>
    <SplitButtonTrigger aria-label="More send options" />
    <MenuContent align="end">
      <MenuItem>Schedule send</MenuItem>
    </MenuContent>
  </Menu>
</SplitButton>`;

export default function SplitButtonPage() {
  return (
    <DocsPage
      title="Split button"
      description="A main action joined to a menu of related actions."
      snippet={snippet}
      source={source}
      sourceTitle="demos/m3/split-button.tsx"
    >
      <SplitButtonDemo />
    </DocsPage>
  );
}
