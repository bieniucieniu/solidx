import { clientOnly } from "@solidjs/web";
import { DocsPage } from "~/components/preview";
import source from "~/demos/xyflow/custom-nodes.tsx?raw";

const CustomNodesDemo = clientOnly(() => import("~/demos/xyflow/custom-nodes"));

const snippet = `import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch, SwitchLabel } from "@/components/ui/switch";
import {
  Handle,
  Position,
  createFlow,
  useFlow,
  type NodeComponentProps,
} from "@/components/xyflow";

function TaskNode(props: NodeComponentProps) {
  const flow = useFlow();
  return (
    <>
      <Handle type="target" position={Position.Left} />
      <Card>
        <CardHeader>
          <CardTitle>{props.node.data.title as string}</CardTitle>
        </CardHeader>
        {/* \`nodrag\` lets the switch take the pointer instead of starting a node drag. */}
        <SwitchLabel class="nodrag">
          <Switch
            checked={props.node.data.done as boolean}
            onCheckedChange={(done) => flow.updateNode(props.node.id, { data: { done } })}
          />
          Complete
        </SwitchLabel>
      </Card>
      <Handle id="approved" type="source" position={Position.Right} />
    </>
  );
}

const flow = createFlow(() => ({
  nodes: [
    {
      id: "draft",
      type: "task",
      position: { x: 0, y: 0 },
      data: { title: "Write draft", done: false },
    },
  ],
  nodeTypes: { task: TaskNode },
}));`;

export default function CustomNodesPage() {
  return (
    <DocsPage
      title="Custom nodes"
      description="Nodes built from ui cards, with named handles and state the node updates itself."
      snippet={snippet}
      source={source}
      sourceTitle="demos/xyflow/custom-nodes.tsx"
      previewClass="p-0"
    >
      <CustomNodesDemo fallback={<div class="h-96" />} />
    </DocsPage>
  );
}
