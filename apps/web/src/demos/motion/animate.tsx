import { MotionConfig, motion } from "@/components/motion";

export default function AnimateDemo() {
  return (
    <MotionConfig transition={{ duration: 0.35 }}>
      <div class="h-16 w-40">
        <motion.div class="size-16 rounded-lg bg-primary" animate={{ x: 80 }} />
      </div>
    </MotionConfig>
  );
}
