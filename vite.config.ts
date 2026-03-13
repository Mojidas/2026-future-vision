import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { execFileSync } from "child_process";
import type { Plugin } from "vite";

function runVelite() {
  execFileSync("bunx", ["velite", "build"], { stdio: "inherit" });
}

function velitePlugin(): Plugin {
  return {
    name: "velite",
    buildStart() {
      runVelite();
    },
    configureServer(server) {
      server.watcher.add("content/**/*.md");
      server.watcher.on("change", (path) => {
        if (path.includes("/content/")) {
          runVelite();
          server.hot.send({ type: "full-reload" });
        }
      });
      server.watcher.on("add", (path) => {
        if (path.includes("/content/")) {
          runVelite();
          server.hot.send({ type: "full-reload" });
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [velitePlugin(), react()],
  resolve: {
    alias: {
      "gts-central-library/styles.css": "gts-central-library/styles",
      "@content": resolve(__dirname, ".velite"),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 5000,
    allowedHosts: true,
  },
});
