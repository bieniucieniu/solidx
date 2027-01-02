import FileCode from "@lucide/solid/icons/file-code";
import { Button } from "@/components/ui/button";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  createHighlightedCode,
} from "@/components/ui/code-block";
import { cn } from "@/lib/utils";
import { useLocation } from "@solidjs/router";
import type { JSX } from "@solidjs/web";
import { createMemo, createSignal, For } from "solid-js";
import { DocsArticle, type DocsSection } from "~/components/docs-article";
import { packageAt } from "~/nav";

/** The demo in a bordered card, with the start of its code below. A button shows the rest. */
export function Preview(props: {
  source: string;
  sourceTitle: string;
  class?: string;
  children: JSX.Element;
}) {
  const location = useLocation();
  const [expanded, setExpanded] = createSignal(false);
  return (
    <div class="flex flex-col overflow-hidden border border-border bg-background rounded-lg">
      <div
        data-m3={packageAt(location.pathname) === "m3" ? "" : undefined}
        class={cn(
          "flex min-h-72 flex-col justify-center items-center p-6",
          // `data-m3` switches `primary` and `secondary` to M3. The demo sits on a stock M3 surface.
          "data-m3:bg-surface data-m3:[font-family:var(--md-ref-typeface-plain)] data-m3:text-on-surface data-m3:[--radius:0.625rem]",
          props.class,
        )}
      >
        {/* A plain block, so a lone button keeps its own width. */}
        {props.children}
      </div>
      <div class="relative border-t border-border">
        <CodeExample
          code={props.source}
          title={props.sourceTitle}
          class="border-0"
          collapsed={!expanded()}
        />
        <div
          class={
            expanded()
              ? "flex justify-center border-t border-border p-2"
              : "pointer-events-none absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-linear-to-t from-background to-transparent pb-4"
          }
        >
          <Button
            variant="outline"
            size="lg"
            aria-expanded={expanded() ? "true" : "false"}
            onClick={() => setExpanded(!expanded())}
            class="pointer-events-auto bg-background dark:bg-background"
          >
            {expanded() ? "Hide Code" : "View Code"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function VariantRow(props: { label: string; children: JSX.Element; class?: string }) {
  return (
    <div class="flex flex-col gap-2">
      <span class="text-xs font-medium text-muted-foreground">{props.label}</span>
      <div class={cn("flex flex-wrap items-center gap-2", props.class)}>{props.children}</div>
    </div>
  );
}

export function VariantStack(props: { children: JSX.Element; class?: string }) {
  return <div class={cn("flex w-full flex-col gap-6", props.class)}>{props.children}</div>;
}

export function DocsPage(props: {
  title: string;
  description: string;
  snippet: string;
  /** The demo file's contents, loaded with `import source from "~/demos/<pkg>/<name>.tsx?raw"`. */
  source: string;
  sourceTitle: string;
  previewClass?: string;
  /** Shown after the usage. */
  sections?: DocsSection[];
  children: JSX.Element;
}) {
  const selections = createMemo(() => [
    {
      id: "preview",
      title: "Preview",
      content: () => (
        <Preview source={props.source} sourceTitle={props.sourceTitle} class={props.previewClass}>
          {props.children}
        </Preview>
      ),
    },
    { id: "usage", title: "Usage", content: () => <CodeExample code={props.snippet} /> },
    ...(props.sections ?? []),
  ]);
  return (
    <DocsArticle title={props.title} description={props.description} sections={selections()} />
  );
}

/** A highlighted, copyable code sample with a title bar. */
export function CodeExample(props: {
  code: string;
  language?: string;
  title?: string;
  wrap?: boolean;
  /** Cut the code off after a few lines. */
  collapsed?: boolean;
  class?: string;
}) {
  const lines = createHighlightedCode(
    () => props.code,
    () => props.language ?? "tsx",
  );
  return (
    <CodeBlock class={cn("bg-background", props.class)}>
      <CodeBlockHeader>
        <CodeBlockTitle>
          <FileCode />
          {props.title ?? "Usage"}
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={props.code} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent
        wrap={props.wrap}
        tabindex={props.collapsed ? -1 : 0}
        class={props.collapsed ? "max-h-40 overflow-hidden" : "max-h-128"}
      >
        <For each={lines()}>{(line) => <CodeBlockLine>{line}</CodeBlockLine>}</For>
      </CodeBlockContent>
    </CodeBlock>
  );
}
