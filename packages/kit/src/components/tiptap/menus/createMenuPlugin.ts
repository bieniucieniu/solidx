import type { Editor } from "@tiptap/core";
import type { Plugin, PluginKey } from "@tiptap/pm/state";
import { type JSX, spread } from "@solidjs/web";
import { type Accessor, createEffect } from "solid-js";

interface MenuPluginOptions<Options extends object> {
  /** The editor instance where the menu plugin will be registered. */
  editor: Accessor<Editor | null | undefined>;
  pluginKey: Accessor<PluginKey | string>;
  /** The options the plugin takes through `updateOptions`. */
  options: Accessor<Options>;
  /** Attributes for the menu element. */
  attributes: JSX.HTMLAttributes<HTMLDivElement>;
  createPlugin: (
    config: Options & { editor: Editor; element: HTMLElement; pluginKey: PluginKey | string },
  ) => Plugin;
}

/**
 * Registers a menu plugin on the editor and keeps its options in sync. Returns the element the
 * plugin positions; render the menu into it with a `Portal`.
 */
export function createMenuPlugin<Options extends object>(
  config: MenuPluginOptions<Options>,
): HTMLDivElement {
  const element = document.createElement("div");

  // `spread` keeps the attributes in sync on its own; it runs once, in the component body.
  spread(element, config.attributes);

  let registration = 0;

  // Compute reads the editor and the plugin key; the apply phase registers the plugin and returns
  // the cleanup that unregisters it. The apply phase is untracked, so changing an option does not
  // re-register the plugin: the `updateOptions` effect below forwards option changes.
  createEffect(
    () => ({ editor: config.editor(), pluginKey: config.pluginKey() }),
    ({ editor, pluginKey }) => {
      if (!editor || editor.isDestroyed) {
        return;
      }

      const current = ++registration;
      element.style.visibility = "hidden";
      element.style.position = "absolute";

      editor.registerPlugin(
        config.createPlugin({ ...config.options(), editor, element, pluginKey }),
      );

      return () => {
        editor.unregisterPlugin(pluginKey);
        window.requestAnimationFrame(() => {
          // A newer registration reuses this element; leave it in place.
          if (current === registration) {
            element.remove();
          }
        });
      };
    },
  );

  createEffect(
    () => ({ editor: config.editor(), pluginKey: config.pluginKey(), options: config.options() }),
    ({ editor, pluginKey, options }) => {
      if (!editor || editor.isDestroyed) {
        return;
      }

      editor.view.dispatch(editor.state.tr.setMeta(pluginKey, { type: "updateOptions", options }));
    },
  );

  return element;
}
