import { type ParentProps } from "solid-js";
import { DocsLayout } from "~/components/docs-layout";

export default function M3Layout(props: ParentProps) {
  return <DocsLayout pkg="m3">{props.children}</DocsLayout>;
}
