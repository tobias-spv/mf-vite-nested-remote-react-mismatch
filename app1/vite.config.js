import { federation } from "@module-federation/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  server: { port: 5181, strictPort: true, origin: "http://localhost:5181", cors: true },
  preview: { port: 5181, strictPort: true, cors: true },
  base: "http://localhost:5181",
  build: { target: "esnext" },
  plugins: [
    react(),
    federation({
      name: "app1",
      filename: "remoteEntry.js",
      dts: false,
      exposes: { "./Example": "./src/Example.jsx" },
      remotes: {
        app2: {
          type: "module",
          name: "app2",
          entry: "http://localhost:5182/remoteEntry.js",
        },
      },
      shared: {
        react: { singleton: true, requiredVersion: "^19.3.0" },
        "react/": { singleton: true, requiredVersion: "^19.3.0" },
        "react-dom": { singleton: true, requiredVersion: "^19.3.0" },
        "react-dom/": { singleton: true, requiredVersion: "^19.3.0" },
      },
    }),
  ],
});
