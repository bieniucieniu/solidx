import { AnimatePresence, MotionConfig, motion } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { createSignal } from "solid-js";

export default function MotionPage() {
  const [open, setOpen] = createSignal(true);
  return (
    <MotionConfig transition={{ duration: 0.35 }}>
      <div class="flex flex-col gap-6">
        <div class="h-16 w-60">
          <motion.div
            data-testid="motion-box"
            class="size-16 rounded-lg bg-primary"
            animate={{ x: 120 }}
            whileHover={{ scale: 1.1 }}
          />
        </div>
        <Button variant="outline" class="w-fit" onClick={() => setOpen((value) => !value)}>
          Toggle presence
        </Button>
        <div class="h-16">
          <AnimatePresence when={open}>
            <motion.div
              class="size-16 rounded-full bg-secondary-foreground"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
            />
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
