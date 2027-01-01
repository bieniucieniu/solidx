import { DocsPage } from "~/components/preview";
import { ProgressDemo } from "~/demos/m3/progress";
import source from "~/demos/m3/progress.tsx?raw";

const snippet = `import { CircularProgress, Progress, ProgressFill, ProgressTrack } from "@/components/m3/progress";

// A null value is indeterminate.
<Progress value={60}>
  <ProgressTrack>
    <ProgressFill wavy />
  </ProgressTrack>
</Progress>
<CircularProgress value={null} aria-label="Loading" />`;

export default function ProgressPage() {
  return (
    <DocsPage
      title="Progress"
      description="Linear (flat or wavy) and circular progress indicators."
      snippet={snippet}
      source={source}
      sourceTitle="demos/m3/progress.tsx"
    >
      <ProgressDemo />
    </DocsPage>
  );
}
