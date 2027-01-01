import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetOverlay,
  SheetTrigger,
} from "@/components/ui/sheet";
import { For } from "solid-js";

const sides = ["top", "right", "bottom", "left"] as const;

export function SheetDemo() {
  return (
    <div class="flex flex-wrap gap-2">
      <For each={sides}>
        {(side) => (
          <Sheet side={side}>
            <SheetTrigger class={buttonVariants({ variant: "outline" })}>Open {side}</SheetTrigger>
            <SheetOverlay />
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Settings</SheetTitle>
                <SheetDescription>Changes apply to this project.</SheetDescription>
              </SheetHeader>
              <p class="text-muted-foreground">Content placed directly in the sheet is padded.</p>
              <SheetFooter>
                <SheetClose variant="default">Save</SheetClose>
                <SheetClose>Cancel</SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        )}
      </For>
    </div>
  );
}
