// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // Vercel deployment target. Inside a Lovable build this is ignored (Lovable
  // pins its own Cloudflare target), so it only applies when building on Vercel.
  nitro: { preset: "vercel" },
  tanstackStart: {
    pages: [
      { path: "/" },
      { path: "/services/construction-chennai" },
      { path: "/services/interior-design-chennai" },
      { path: "/services/renovation-chennai" },
      { path: "/services/interior-design-bangalore" },
      { path: "/services/construction-bangalore" },
      { path: "/about" },
      { path: "/contact" },
      { path: "/projects" },
      { path: "/clients" },
    ],
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
