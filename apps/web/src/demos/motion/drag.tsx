import { MotionConfig, motion } from "@/components/motion";

export default function DragDemo() {
  return (
    <MotionConfig transition={{ duration: 0.35 }}>
      <motion.div
        class="size-16 rounded-lg bg-primary"
        drag="x"
        dragConstraints={{ left: 0, right: 160 }}
      />
    </MotionConfig>
  );
}
