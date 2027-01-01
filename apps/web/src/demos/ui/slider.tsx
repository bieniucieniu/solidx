import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@/components/ui/slider";
import { createSignal } from "solid-js";

export function SliderDemo() {
  const [value, setValue] = createSignal(40);

  return (
    <Slider
      class="max-w-xs"
      value={value()}
      onValueChange={(next) => setValue(next as number)}
      min={0}
      max={100}
    >
      <div class="flex items-center justify-between">
        <span class="text-xs/relaxed font-medium text-foreground">Volume</span>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb aria-label="Volume" />
        </SliderTrack>
      </SliderControl>
    </Slider>
  );
}
