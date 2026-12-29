import solid from "@solidjs/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { fileRoutes } from "filesystem-routing/vite";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [
    tailwindcss(),
    // Also compile the `?pick=` route modules the fileRoutes plugin emits.
    solid({ extensions: [".jsx", ".tsx"] }),
    fileRoutes({ types: true }),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  // One copy of @ui-sdk/core for the app and @ui-sdk/solid.
  optimizeDeps: {
    // Routes load lazily, so scan them up front. Otherwise the first visit to one reloads the page.
    entries: ["index.html", "src/routes/**/*.tsx"],
    exclude: ["@ui-sdk/core"],
  },
  server: {
    port: 3100,
    strictPort: true,
  },
});
