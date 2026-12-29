import { inlineLink } from "~/components/links";

export const repository = "https://github.com/bieniucieniu/solidx";

/** Rendered by each page shell, so the docs grid can place it beside the sidebar. */
export function Footer(props: { class?: string }) {
  return (
    <footer class={["flex h-14 items-center justify-center text-sm", props.class]}>
      <p>
        The source code is on{" "}
        <a href={repository} target="_blank" rel="noreferrer" class={inlineLink}>
          GitHub
        </a>
        .
      </p>
    </footer>
  );
}
