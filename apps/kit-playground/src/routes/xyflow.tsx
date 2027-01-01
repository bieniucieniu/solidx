import { Flow, Position, createFlow } from "@/components/xyflow";
import { Background, Controls } from "@/components/xyflow/panels";

export default function XyflowPage() {
  const flow = createFlow(() => ({
    nodes: [
      {
        id: "start",
        type: "input",
        position: { x: 0, y: 80 },
        sourcePosition: Position.Right,
        data: { label: "Order placed" },
      },
      {
        id: "pay",
        position: { x: 220, y: 0 },
        sourcePosition: Position.Right,
        targetPosition: Position.Left,
        data: { label: "Take payment" },
      },
      {
        id: "ship",
        type: "output",
        position: { x: 440, y: 80 },
        targetPosition: Position.Left,
        data: { label: "Shipped" },
      },
    ],
    edges: [
      { id: "start-pay", source: "start", target: "pay", animated: true },
      { id: "pay-ship", source: "pay", target: "ship" },
    ],
    fitView: true,
  }));
  return (
    <div class="h-96 rounded-lg border">
      <Flow flow={flow}>
        <Background />
        <Controls />
      </Flow>
    </div>
  );
}
