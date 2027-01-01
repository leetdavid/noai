import { defineConfig } from "vite";

export default defineConfig(({ isSsrBuild }) => ({
  build: {
    outDir: "dist",
    // One HTML file per page, so each has its own title, description and canonical address.
    rollupOptions: isSsrBuild
      ? undefined
      : { input: ["index.html", "submit.html", "maintain.html"] },
  },
}));
