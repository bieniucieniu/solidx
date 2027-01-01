import { DocsPage } from "~/components/preview";
import { SheetDemo } from "~/demos/ui/sheet";
import source from "~/demos/ui/sheet.tsx?raw";

const snippet = `import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetOverlay, SheetTrigger } from "@/components/ui/sheet";

// Sheet side: "top" | "right" | "bottom" | "left"
<Sheet side="left">
  <SheetTrigger class={buttonVariants()}>Open</SheetTrigger>
  <SheetOverlay />
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Settings</SheetTitle>
      <SheetDescription>Changes apply to this project.</SheetDescription>
    </SheetHeader>
    <SheetFooter>
      <SheetClose>Close</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`;

export default function SheetPage() {
  return (
    <DocsPage
      title="Sheet"
      description="A panel that slides in from the right."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/sheet.tsx"
    >
      <SheetDemo />
    </DocsPage>
  );
}
