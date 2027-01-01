import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vite-plus";
import { playwright } from "vite-plus/test/browser-playwright";

export default defineConfig({
  plugins: [solid()],
  resolve: {
    tsconfigPaths: true,
  },
  // One copy of @ui-sdk/core for the app and @ui-sdk/solid.
  optimizeDeps: {
    exclude: ["@ui-sdk/core"],
  },
  test: {
    environment: "node",
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: "chromium" }],
    },
  },
});
