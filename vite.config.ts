import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // This site is served from the Engage AI domain root.
  base: "/",
});
