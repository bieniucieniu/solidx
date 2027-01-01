import LoaderCircle from "@lucide/solid/icons/loader-circle";
import type { ComponentProps } from "solid-js";

import { cn } from "@/lib/utils";

export function Spinner(props: ComponentProps<typeof LoaderCircle>) {
  return (
    <LoaderCircle
      role="status"
      aria-label="Loading"
      {...props}
      class={cn("size-4 shrink-0 animate-spin", props.class)}
    />
  );
}
