import { DocsPage } from "~/components/preview";
import { AlertDialogDemo } from "~/demos/ui/alert-dialog";
import source from "~/demos/ui/alert-dialog.tsx?raw";

const snippet = `import { AlertDialog, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogOverlay, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { buttonVariants } from "@/components/ui/button";

// AlertDialogContent size: "default" | "sm"
<AlertDialog>
  <AlertDialogTrigger class={buttonVariants()}>Delete</AlertDialogTrigger>
  <AlertDialogOverlay />
  <AlertDialogContent size="sm">
    <AlertDialogHeader>
      <AlertDialogTitle>Delete this file?</AlertDialogTitle>
      <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogClose>Cancel</AlertDialogClose>
      <AlertDialogClose variant="destructive">Delete</AlertDialogClose>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`;

export default function AlertDialogPage() {
  return (
    <DocsPage
      title="Alert dialog"
      description="A modal that asks for confirmation."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/alert-dialog.tsx"
    >
      <AlertDialogDemo />
    </DocsPage>
  );
}
