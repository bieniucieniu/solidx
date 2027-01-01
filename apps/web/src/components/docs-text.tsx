import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { JSX } from "@solidjs/web";
import { For } from "solid-js";

/** A paragraph in a docs section. */
export function Text(props: { children: JSX.Element }) {
  return <p class="text-sm leading-relaxed">{props.children}</p>;
}

/** A name from the code, inside a text or a table. */
export function Code(props: { children: JSX.Element }) {
  return (
    <code class="bg-muted px-1 py-0.5 font-mono text-[0.85em] break-words">{props.children}</code>
  );
}

export function List(props: { items: (() => JSX.Element)[] }) {
  return (
    <ul class="ml-4 flex list-disc flex-col gap-1.5 text-sm leading-relaxed">
      <For each={props.items}>{(item) => <li>{item()}</li>}</For>
    </ul>
  );
}

/** A table whose first column holds names from the code. */
export function DocsTable(props: { head: string[]; rows: [string, ...(() => JSX.Element)[]][] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <For each={props.head}>{(title) => <TableHead>{title}</TableHead>}</For>
        </TableRow>
      </TableHeader>
      <TableBody>
        <For each={props.rows}>
          {([name, ...cells]) => (
            <TableRow>
              <TableCell class="align-top">
                <Code>{name}</Code>
              </TableCell>
              <For each={cells}>
                {(cell) => <TableCell class="align-top whitespace-normal">{cell()}</TableCell>}
              </For>
            </TableRow>
          )}
        </For>
      </TableBody>
    </Table>
  );
}
