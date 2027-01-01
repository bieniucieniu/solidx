import Maximize from "@lucide/solid/icons/maximize";
import Minus from "@lucide/solid/icons/minus";
import Plus from "@lucide/solid/icons/plus";
import { useFlow } from "../context";

export function Controls() {
  const flow = useFlow();

  return (
    <div
      class="xy-flow__panel bottom left xy-flow__controls"
      data-testid="rf__controls"
      role="group"
      aria-label="Flow controls"
    >
      <button
        type="button"
        class="xy-flow__controls-button xy-flow__controls-zoomin"
        aria-label="zoom in"
        disabled={flow.transform[2] >= flow.maxZoom}
        onClick={() => void flow.zoomIn()}
      >
        <Plus />
      </button>
      <button
        type="button"
        class="xy-flow__controls-button xy-flow__controls-zoomout"
        aria-label="zoom out"
        disabled={flow.transform[2] <= flow.minZoom}
        onClick={() => void flow.zoomOut()}
      >
        <Minus />
      </button>
      <button
        type="button"
        class="xy-flow__controls-button xy-flow__controls-fitview"
        aria-label="fit view"
        onClick={() => void flow.fitView()}
      >
        <Maximize />
      </button>
    </div>
  );
}
