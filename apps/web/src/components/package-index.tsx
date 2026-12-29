import { For } from "solid-js";
import { DocsArticle } from "~/components/docs-article";
import { navLink } from "~/components/links";
import { CodeExample } from "~/components/preview";
import type { NavItem } from "~/nav";

/** A package's overview: its import line and a link to each page. */
export function PackageIndex(props: {
  title: string;
  description: string;
  snippet: string;
  pages: NavItem[];
}) {
  return (
    <DocsArticle
      title={props.title}
      description={props.description}
      sections={[
        { id: "usage", title: "Usage", content: () => <CodeExample code={props.snippet} /> },
        {
          id: "pages",
          title: "Pages",
          content: () => (
            <ul class="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              <For each={props.pages}>
                {(item) => (
                  <li>
                    <a href={item.href} class={navLink}>
                      {item.title}
                    </a>
                  </li>
                )}
              </For>
            </ul>
          ),
        },
      ]}
    />
  );
}
