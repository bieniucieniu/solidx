import { BubbleMenuPlugin, type BubbleMenuPluginProps } from "@tiptap/extension-bubble-menu";
import { type JSX, Portal } from "@solidjs/web";
import { createMemo, omit } from "solid-js";
import { useCurrentEditor } from "../Context";
import { createMenuPlugin } from "./createMenuPlugin";
import { getAutoPluginKey } from "@/lib/utils/tiptap/getAutoPluginKey";

type Optional<T, K extends keyof T> = Pick<Partial<T>, K> & Omit<T, K>;

export type BubbleMenuProps = Optional<
  Omit<Optional<BubbleMenuPluginProps, "pluginKey">, "element">,
  "editor"
> &
  JSX.HTMLAttributes<HTMLDivElement>;

export const BubbleMenu = (props: BubbleMenuProps) => {
  const attributes = omit(
    props,
    "pluginKey",
    "editor",
    "updateDelay",
    "resizeDelay",
    "appendTo",
    "shouldShow",
    "getReferencedVirtualElement",
    "options",
    "children",
  );

  const currentEditorCtx = useCurrentEditor();
  const pluginKey = createMemo(() => getAutoPluginKey(props.pluginKey, "bubbleMenu"));

  const menuEl = createMenuPlugin({
    editor: () => props.editor || currentEditorCtx.editor,
    pluginKey,
    options: () => ({
      updateDelay: props.updateDelay,
      resizeDelay: props.resizeDelay,
      appendTo: props.appendTo,
      shouldShow: props.shouldShow,
      getReferencedVirtualElement: props.getReferencedVirtualElement,
      options: props.options,
    }),
    attributes,
    createPlugin: BubbleMenuPlugin,
  });

  return <Portal mount={menuEl}>{props.children}</Portal>;
};
