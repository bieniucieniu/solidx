import { LoadingIndicator } from "@/components/m3/loading-indicator";
import { DemoRow } from "./shared";

export function LoadingIndicatorDemo() {
  return (
    <DemoRow label="Default and contained" class="gap-6">
      <LoadingIndicator aria-label="Loading" />
      <LoadingIndicator contained aria-label="Loading" />
    </DemoRow>
  );
}
