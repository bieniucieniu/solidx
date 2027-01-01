import { DocsPage } from "~/components/preview";
import { ProgressDemo } from "~/demos/ui/progress";
import source from "~/demos/ui/progress.tsx?raw";

const snippet = `import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from "@/components/ui/progress";

<Progress value={64}>
  <ProgressLabel>Upload</ProgressLabel>
  <ProgressValue />
  <ProgressTrack>
    <ProgressIndicator />
  </ProgressTrack>
</Progress>`;

export default function ProgressPage() {
  return (
    <DocsPage
      title="Progress"
      description="A bar that shows completion."
      snippet={snippet}
      source={source}
      sourceTitle="demos/ui/progress.tsx"
    >
      <ProgressDemo />
    </DocsPage>
  );
}
