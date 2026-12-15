import { federation } from "@module-federation/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  server: { port: 5183, strictPort: true, origin: "http://localhost:5183", cors: true },
  preview: { port: 5183, strictPort: true, cors: true },
  base: "http://localhost:5183",
  build: { target: "esnext" },
  plugins: [
    react(),
    federation({
      name: "host",
      filename: "remoteEntry.js",
      dts: false,
      remotes: {
        app1: {
          type: "module",
          name: "app1",
          entry: "http://localhost:5181/remoteEntry.js",
        },
      },
      shared: {
        react: { singleton: true },
        "react/": { singleton: true },
        "react-dom": { singleton: true },
        "react-dom/": { singleton: true },
      },
    }),
  ],
});
