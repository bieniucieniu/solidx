import { useFlow } from "../context";

export function Background() {
  const flow = useFlow();
  const gap = () => 20 * (flow.transform[2] || 1);
  const patternId = "xy-flow-background";

  return (
    <svg class="xy-flow__background xy-flow__container" data-testid="rf__background">
      <pattern
        id={patternId}
        x={flow.transform[0] % gap()}
        y={flow.transform[1] % gap()}
        width={gap()}
        height={gap()}
        patternUnits="userSpaceOnUse"
      >
        <circle cx="1" cy="1" r={flow.transform[2]} class="xy-flow__background-pattern dots" />
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
