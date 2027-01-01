import Bold from "@lucide/solid/icons/letter-b";
import Code from "@lucide/solid/icons/code";
import Heading1 from "@lucide/solid/icons/heading-1";
import Heading2 from "@lucide/solid/icons/heading-2";
import Heading3 from "@lucide/solid/icons/heading-3";
import Italic from "@lucide/solid/icons/italic";
import List from "@lucide/solid/icons/list";
import ListOrdered from "@lucide/solid/icons/list-ordered";
import Redo2 from "@lucide/solid/icons/redo-2";
import SquareCode from "@lucide/solid/icons/square-code";
import Strikethrough from "@lucide/solid/icons/strikethrough";
import TextQuote from "@lucide/solid/icons/text-quote";
import Undo2 from "@lucide/solid/icons/undo-2";
import { type JSX } from "@solidjs/web";
import { For, Show } from "solid-js";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Toggle } from "@/components/ui/toggle";
import { useTiptap, useTiptapState } from "@/components/tiptap";

const inactive = {
  isBold: false,
  isItalic: false,
  isStrike: false,
  isCode: false,
  isHeading1: false,
  isHeading2: false,
  isHeading3: false,
  isBulletList: false,
  isOrderedList: false,
  isBlockquote: false,
  isCodeBlock: false,
  canUndo: false,
  canRedo: false,
};

export type MenuState = () => typeof inactive;

/** Reads the active marks and nodes once per editor transaction. */
export function useMenuState(): MenuState {
  const ctx = useTiptap();
  const states = useTiptapState({
    editor: () => ctx.editor,
    selector: (snapshot) => {
      const editor = snapshot.editor;
      if (!editor) return inactive;
      return {
        isBold: editor.isActive("bold"),
        isItalic: editor.isActive("italic"),
        isStrike: editor.isActive("strike"),
        isCode: editor.isActive("code"),
        isHeading1: editor.isActive("heading", { level: 1 }),
        isHeading2: editor.isActive("heading", { level: 2 }),
        isHeading3: editor.isActive("heading", { level: 3 }),
        isBulletList: editor.isActive("bulletList"),
        isOrderedList: editor.isActive("orderedList"),
        isBlockquote: editor.isActive("blockquote"),
        isCodeBlock: editor.isActive("codeBlock"),
        canUndo: editor.can().chain().focus().undo().run(),
        canRedo: editor.can().chain().focus().redo().run(),
      };
    },
  });
  return () => states() ?? inactive;
}

/** Keeps the editor selection when a toolbar control is pressed. */
function keepSelection(event: MouseEvent) {
  event.preventDefault();
}

export function MenuToggle(props: {
  label: string;
  pressed: boolean;
  onToggle: () => void;
  children: JSX.Element;
}) {
  return (
    <Toggle
      size="lg"
      aria-label={props.label}
      title={props.label}
      pressed={props.pressed}
      onPressedChange={() => props.onToggle()}
      onMouseDown={keepSelection}
    >
      {props.children}
    </Toggle>
  );
}

export function MarkButtons(props: { state: MenuState }) {
  const ctx = useTiptap();
  return (
    <ButtonGroup aria-label="Text style">
      <MenuToggle
        label="Bold"
        pressed={props.state().isBold}
        onToggle={() => ctx.editor.chain().focus().toggleBold().run()}
      >
        <Bold />
      </MenuToggle>
      <MenuToggle
        label="Italic"
        pressed={props.state().isItalic}
        onToggle={() => ctx.editor.chain().focus().toggleItalic().run()}
      >
        <Italic />
      </MenuToggle>
      <MenuToggle
        label="Strikethrough"
        pressed={props.state().isStrike}
        onToggle={() => ctx.editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough />
      </MenuToggle>
      <MenuToggle
        label="Inline code"
        pressed={props.state().isCode}
        onToggle={() => ctx.editor.chain().focus().toggleCode().run()}
      >
        <Code />
      </MenuToggle>
    </ButtonGroup>
  );
}

type HeadingLevel = 1 | 2 | 3;
const headingLevels: HeadingLevel[] = [1, 2, 3];
const headingIcons: Record<HeadingLevel, () => JSX.Element> = {
  1: () => <Heading1 />,
  2: () => <Heading2 />,
  3: () => <Heading3 />,
};

export function HeadingButtons(props: { state: MenuState; levels?: HeadingLevel[] }) {
  const ctx = useTiptap();
  const pressed = (level: HeadingLevel) =>
    level === 1
      ? props.state().isHeading1
      : level === 2
        ? props.state().isHeading2
        : props.state().isHeading3;

  return (
    <ButtonGroup aria-label="Headings">
      <For each={props.levels ?? headingLevels}>
        {(level) => (
          <MenuToggle
            label={`Heading ${level}`}
            pressed={pressed(level)}
            onToggle={() => ctx.editor.chain().focus().toggleHeading({ level }).run()}
          >
            {headingIcons[level]()}
          </MenuToggle>
        )}
      </For>
    </ButtonGroup>
  );
}

export function BlockButtons(props: { state: MenuState; compact?: boolean }) {
  const ctx = useTiptap();
  return (
    <ButtonGroup aria-label="Blocks">
      <MenuToggle
        label="Bullet list"
        pressed={props.state().isBulletList}
        onToggle={() => ctx.editor.chain().focus().toggleBulletList().run()}
      >
        <List />
      </MenuToggle>
      <MenuToggle
        label="Ordered list"
        pressed={props.state().isOrderedList}
        onToggle={() => ctx.editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered />
      </MenuToggle>
      <Show when={!props.compact}>
        <MenuToggle
          label="Quote"
          pressed={props.state().isBlockquote}
          onToggle={() => ctx.editor.chain().focus().toggleBlockquote().run()}
        >
          <TextQuote />
        </MenuToggle>
        <MenuToggle
          label="Code block"
          pressed={props.state().isCodeBlock}
          onToggle={() => ctx.editor.chain().focus().toggleCodeBlock().run()}
        >
          <SquareCode />
        </MenuToggle>
      </Show>
    </ButtonGroup>
  );
}

export function HistoryButtons(props: { state: MenuState }) {
  const ctx = useTiptap();
  return (
    <ButtonGroup aria-label="History">
      <Button
        variant="ghost"
        size="icon-lg"
        aria-label="Undo"
        title="Undo"
        disabled={!props.state().canUndo}
        onMouseDown={keepSelection}
        onClick={() => ctx.editor.chain().focus().undo().run()}
      >
        <Undo2 />
      </Button>
      <Button
        variant="ghost"
        size="icon-lg"
        aria-label="Redo"
        title="Redo"
        disabled={!props.state().canRedo}
        onMouseDown={keepSelection}
        onClick={() => ctx.editor.chain().focus().redo().run()}
      >
        <Redo2 />
      </Button>
    </ButtonGroup>
  );
}

export function MenuBar() {
  const state = useMenuState();
  return (
    <div
      role="group"
      aria-label="Formatting"
      class="flex flex-wrap items-center gap-2 border-b border-border p-2"
    >
      <MarkButtons state={state} />
      <HeadingButtons state={state} />
      <BlockButtons state={state} />
      <HistoryButtons state={state} />
    </div>
  );
}
