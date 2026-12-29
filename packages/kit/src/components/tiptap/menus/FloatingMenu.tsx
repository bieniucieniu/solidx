import { FloatingMenuPlugin, type FloatingMenuPluginProps } from "@tiptap/extension-floating-menu";
import { type JSX, Portal } from "@solidjs/web";
import { createMemo, omit } from "solid-js";
import { useCurrentEditor } from "../Context";
import { createMenuPlugin } from "./createMenuPlugin";
import { getAutoPluginKey } from "@/lib/utils/tiptap/getAutoPluginKey";

type Optional<T, K extends keyof T> = Pick<Partial<T>, K> & Omit<T, K>;

export type FloatingMenuProps = Omit<
  Optional<FloatingMenuPluginProps, "pluginKey">,
  "element" | "editor"
> & {
  editor: FloatingMenuPluginProps["editor"] | null;
} & JSX.HTMLAttributes<HTMLDivElement>;

export const FloatingMenu = (props: FloatingMenuProps) => {
  const attributes = omit(
    props,
    "pluginKey",
    "editor",
    "updateDelay",
    "resizeDelay",
    "appendTo",
    "shouldShow",
    "options",
    "children",
  );

  const currentEditorCtx = useCurrentEditor();
  const pluginKey = createMemo(() => getAutoPluginKey(props.pluginKey, "floatingMenu"));

  const menuEl = createMenuPlugin({
    editor: () => props.editor || currentEditorCtx.editor,
    pluginKey,
    options: () => ({
      updateDelay: props.updateDelay,
      resizeDelay: props.resizeDelay,
      appendTo: props.appendTo,
      shouldShow: props.shouldShow,
      options: props.options,
    }),
    attributes,
    createPlugin: FloatingMenuPlugin,
  });

  return <Portal mount={menuEl}>{props.children}</Portal>;
};
