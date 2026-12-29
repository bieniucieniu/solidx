import type { RouteDefinition } from "@solidjs/router";
import { httpStatus } from "@solidjs/web";
import { Footer } from "~/components/footer";
import { pageEnter, pageTitle } from "~/components/layout";
import { inlineLink } from "~/components/links";

// The catch-all route. httpStatus() sets the response status during SSR (a no-op in the browser);
// it runs in preload so the status is set before the response head flushes.
export const route = {
  preload: () => httpStatus(404),
} satisfies RouteDefinition;

export default function NotFound() {
  return (
    <>
      <main
        class={[
          "flex flex-1 flex-col items-center justify-center gap-4 py-16 text-center",
          pageEnter,
        ]}
      >
        <h1 class={pageTitle}>Page not found</h1>
        <p>Nothing lives at this address.</p>
        <a href="/" class={inlineLink}>
          Back to the start
        </a>
      </main>
      <Footer />
    </>
  );
}
