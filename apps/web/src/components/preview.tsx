import FileCode from "@lucide/solid/icons/file-code";
import {
  cn,
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  createHighlightedCode,
  Tabs,
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsTrigger,
} from "@solidx/kit/m3";
import type { JSX } from "@solidjs/web";
import { For, Show } from "solid-js";
import { pageEnter, sectionTitle } from "~/components/layout";

export function Preview(props: { children?: JSX.Element; class?: string }) {
  return (
    <div
      class={cn(
        "overflow-hidden rounded-lg border border-border bg-background p-6",
        // Sections wrapped in `data-m3` (m3, motion, xyflow, tiptap) get an M3 surface.
        "in-data-m3:rounded-large in-data-m3:border-outline-variant in-data-m3:bg-surface in-data-m3:text-on-surface",
        props.class,
      )}
    >
      {props.children}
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
  /**
   * The demo file's contents, loaded with `import source from "~/demos/<pkg>/<name>.tsx?raw"`.
   * When set, the preview gets a Code tab that shows it.
   */
  source?: string;
  sourceTitle?: string;
  previewClass?: string;
  children: JSX.Element;
}) {
  return (
    <article class={["space-y-6", pageEnter]}>
      <header class="space-y-2">
        <h1 class={sectionTitle}>{props.title}</h1>
        <p class="text-sm leading-relaxed">{props.description}</p>
      </header>
      <Show
        when={props.source}
        fallback={<Preview class={props.previewClass}>{props.children}</Preview>}
      >
        {(source) => (
          <Tabs defaultValue="preview">
            <TabsList aria-label="Example" class="w-fit bg-transparent">
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="code">Code</TabsTrigger>
              <TabsIndicator />
            </TabsList>
            <TabsContent value="preview" class="text-base">
              <Preview class={props.previewClass}>{props.children}</Preview>
            </TabsContent>
            <TabsContent value="code" class="text-base">
              <CodeExample code={source()} title={props.sourceTitle ?? "Source"} />
            </TabsContent>
          </Tabs>
        )}
      </Show>
      <CodeExample code={props.snippet} />
    </article>
  );
}

/** A highlighted, copyable code sample with a title bar. */
export function CodeExample(props: {
  code: string;
  language?: string;
  title?: string;
  wrap?: boolean;
  class?: string;
}) {
  const lines = createHighlightedCode(
    () => props.code,
    () => props.language ?? "tsx",
  );
  return (
    <CodeBlock class={props.class}>
      <CodeBlockHeader>
        <CodeBlockTitle>
          <FileCode />
          {props.title ?? "Usage"}
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={props.code} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent wrap={props.wrap} class="max-h-[32rem]">
        <For each={lines()}>{(line) => <CodeBlockLine>{line}</CodeBlockLine>}</For>
      </CodeBlockContent>
    </CodeBlock>
  );
}
