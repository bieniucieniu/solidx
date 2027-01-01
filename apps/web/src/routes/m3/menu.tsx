import { DocsPage } from "~/components/preview";
import { MenuDemo } from "~/demos/m3/menu";
import source from "~/demos/m3/menu.tsx?raw";

const snippet = `import { buttonVariants } from "@/components/m3/button";
import { Menu, MenuContent, MenuItem, MenuItemIcon, MenuItemLabel, MenuShortcut, MenuTrigger } from "@/components/m3/menu";

<Menu>
  <MenuTrigger class={buttonVariants()}>Open</MenuTrigger>
  <MenuContent>
    <MenuItem>
      <MenuItemIcon><EditIcon /></MenuItemIcon>
      <MenuItemLabel>Edit</MenuItemLabel>
      <MenuShortcut>⌘E</MenuShortcut>
    </MenuItem>
  </MenuContent>
</Menu>`;

export default function MenuPage() {
  return (
    <DocsPage
      title="Menu"
      description="A list of choices on a temporary surface, with submenus and selectable items."
      snippet={snippet}
      source={source}
      sourceTitle="demos/m3/menu.tsx"
    >
      <MenuDemo />
    </DocsPage>
  );
}
