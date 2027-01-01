import { buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogOverlay,
  DialogTrigger,
} from "@/components/ui/dialog";

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger class={buttonVariants()}>Open</DialogTrigger>
      <DialogOverlay />
      <DialogContent>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>This dialog stays on the page until you close it.</DialogDescription>
        <DialogClose class="mt-4">Close</DialogClose>
      </DialogContent>
    </Dialog>
  );
}
