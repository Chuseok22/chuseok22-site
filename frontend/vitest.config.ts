import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
  resolve: {
    // tsconfig.json의 paths("@/*")와 같게 맞춘다
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
