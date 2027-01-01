import { buttonVariants } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger class={buttonVariants()}>Hover</TooltipTrigger>
      <TooltipContent>Saved</TooltipContent>
    </Tooltip>
  );
}
