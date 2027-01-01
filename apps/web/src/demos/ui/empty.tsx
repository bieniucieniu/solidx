import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export function EmptyDemo() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>No files</EmptyTitle>
        <EmptyDescription>Upload one to get started.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button type="button">Upload</Button>
      </EmptyContent>
    </Empty>
  );
}
