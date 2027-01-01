import { Button } from "@/components/ui/button";
import { ToastRegion, toast } from "@/components/ui/toast";

export function ToastDemo() {
  return (
    <>
      <Button
        type="button"
        onClick={() => {
          toast("Saved", {
            description: "Your changes are stored.",
            action: { label: "Undo", onAction: () => toast("Change undone") },
          });
        }}
      >
        Show toast
      </Button>
      <ToastRegion />
    </>
  );
}
