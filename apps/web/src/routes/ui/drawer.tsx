import { DocsPage } from "~/components/preview";
import { DrawerDemo } from "~/demos/ui/drawer";
import source from "~/demos/ui/drawer.tsx?raw";

const snippet = `import { buttonVariants } from "@/components/ui/button";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerOverlay, DrawerTrigger } from "@/components/ui/drawer";

<Drawer>
  <DrawerTrigger class={buttonVariants()}>Open</DrawerTrigger>
  <DrawerOverlay />
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Filters</DrawerTitle>
      <DrawerDescription>Narrow the list.</DrawerDescription>
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose>Close</DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`;

export default function DrawerPage() {
  return (
    <DocsPage
      title="Drawer"
      description="A panel that slides in from an edge. Drag it back to dismiss."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/drawer.tsx"
    >
      <DrawerDemo />
    </DocsPage>
  );
}
