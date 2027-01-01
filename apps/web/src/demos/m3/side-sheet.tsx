import { Button, buttonVariants } from "@/components/m3/button";
import {
  Checkbox,
  CheckboxControl,
  CheckboxIndicator,
  CheckboxLabel,
} from "@/components/m3/checkbox";
import {
  SideSheet,
  SideSheetActions,
  SideSheetBody,
  SideSheetClose,
  SideSheetContent,
  SideSheetHeader,
  SideSheetOverlay,
  SideSheetTitle,
  SideSheetTrigger,
} from "@/components/m3/side-sheet";
import { For } from "solid-js";

const filters = ["In stock", "Free shipping", "On sale", "New arrivals"];

export function SideSheetDemo() {
  return (
    <SideSheet>
      <SideSheetTrigger class={buttonVariants({ variant: "tonal" })}>Filters</SideSheetTrigger>
      <SideSheetOverlay />
      <SideSheetContent>
        <SideSheetHeader>
          <SideSheetTitle>Filters</SideSheetTitle>
          <SideSheetClose />
        </SideSheetHeader>
        <SideSheetBody>
          <For each={filters}>
            {(filter) => (
              <Checkbox>
                <CheckboxControl>
                  <CheckboxIndicator />
                </CheckboxControl>
                <CheckboxLabel>{filter}</CheckboxLabel>
              </Checkbox>
            )}
          </For>
        </SideSheetBody>
        <SideSheetActions>
          <Button>Apply</Button>
          <Button variant="outlined">Reset</Button>
        </SideSheetActions>
      </SideSheetContent>
    </SideSheet>
  );
}
