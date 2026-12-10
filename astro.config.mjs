// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
import rehypeExternalLinks from "rehype-external-links";
import netlify from "@astrojs/netlify";

// https://astro.build/config
export default defineConfig({
  output: "server",
  adapter: netlify({
    // The project has no edge functions, and the local emulator fails to start:
    // @netlify/edge-functions-dev 1.x passes --allow-scripts to Deno 2.9, which
    // no longer accepts it. Images and env vars keep their defaults.
    devFeatures: { images: true, environmentVariables: false, edgeFunctions: false },
  }),
  site: "https://danielgea.com",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": "/src",
      },
    },
  },
  markdown: {
    rehypePlugins: [
      [
        rehypeExternalLinks,
        { target: "_blank", rel: ["noopener", "noreferrer"] },
      ],
    ],
  },
});
