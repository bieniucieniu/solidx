import { DocsPage } from "~/components/preview";
import { DialogDemo } from "~/demos/ui/dialog";
import source from "~/demos/ui/dialog.tsx?raw";

const snippet = `import { buttonVariants } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogOverlay, DialogTrigger } from "@/components/ui/dialog";

<Dialog>
  <DialogTrigger class={buttonVariants()}>Open</DialogTrigger>
  <DialogOverlay />
  <DialogContent>
    <DialogTitle>Edit profile</DialogTitle>
    <DialogDescription>Details</DialogDescription>
    <DialogClose>Close</DialogClose>
  </DialogContent>
</Dialog>`;

export default function DialogPage() {
  return (
    <DocsPage
      title="Dialog"
      description="Modal dialog with overlay, title, and close."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/dialog.tsx"
    >
      <DialogDemo />
    </DocsPage>
  );
}
