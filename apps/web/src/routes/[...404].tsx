import type { RouteDefinition } from "@solidjs/router";
import { httpStatus } from "@solidjs/web";
import { pageEnter, sectionTitle } from "~/components/layout";
import { inlineLink } from "~/components/links";

// The catch-all route. httpStatus() sets the response status during SSR (a no-op in the browser);
// it runs in preload so the status is set before the response head flushes.
export const route = {
  preload: () => httpStatus(404),
} satisfies RouteDefinition;

export default function NotFound() {
  return (
    <main class={["flex flex-col gap-4", pageEnter]}>
      <h1 class={sectionTitle}>Page not found</h1>
      <p class="text-sm">Nothing lives at this address.</p>
      <a href="/" class={[inlineLink, "w-fit text-sm"]}>
        Back to the start
      </a>
    </main>
  );
}
