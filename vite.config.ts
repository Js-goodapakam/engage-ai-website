import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // This site is served from the domain root, not /project-friday/.
  base: "/",
});
