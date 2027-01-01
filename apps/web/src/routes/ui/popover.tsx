import { DocsPage } from "~/components/preview";
import { PopoverDemo } from "~/demos/ui/popover";
import source from "~/demos/ui/popover.tsx?raw";

const snippet = `import { buttonVariants } from "@/components/ui/button";
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";

<Popover>
  <PopoverTrigger class={buttonVariants()}>Open</PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>Dimensions</PopoverTitle>
    <PopoverDescription>Set the size of the frame.</PopoverDescription>
    <PopoverClose>Close</PopoverClose>
  </PopoverContent>
</Popover>`;

export default function PopoverPage() {
  return (
    <DocsPage
      title="Popover"
      description="A panel anchored to a trigger."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/popover.tsx"
    >
      <PopoverDemo />
    </DocsPage>
  );
}
