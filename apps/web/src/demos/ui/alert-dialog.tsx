import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogOverlay,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { buttonVariants } from "@/components/ui/button";
import { For } from "solid-js";

const sizes = ["default", "sm"] as const;

export function AlertDialogDemo() {
  return (
    <div class="flex flex-wrap gap-2">
      <For each={sizes}>
        {(size) => (
          <AlertDialog>
            <AlertDialogTrigger class={buttonVariants({ variant: "outline" })}>
              Delete ({size})
            </AlertDialogTrigger>
            <AlertDialogOverlay />
            <AlertDialogContent size={size}>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this file?</AlertDialogTitle>
                <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogClose>Cancel</AlertDialogClose>
                <AlertDialogClose variant="destructive">Delete</AlertDialogClose>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </For>
    </div>
  );
}
