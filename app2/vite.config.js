import { federation } from "@module-federation/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  server: { port: 5182, strictPort: true, origin: "http://localhost:5182", cors: true },
  preview: { port: 5182, strictPort: true, cors: true },
  base: "http://localhost:5182",
  build: { target: "esnext" },
  plugins: [
    react(),
    federation({
      name: "app2",
      filename: "remoteEntry.js",
      dts: false,
      exposes: { "./Button": "./src/Button.jsx" },
      shared: {
        react: { singleton: true },
        "react/": { singleton: true },
        "react-dom": { singleton: true },
        "react-dom/": { singleton: true },
      },
    }),
  ],
});
