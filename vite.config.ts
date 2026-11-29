import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

const buildResourceHints = {
  name: "build-resource-hints",
  apply: "build" as const,
  transformIndexHtml(html: string) {
    const hints = [
      '<link rel="preconnect" href="https://api.svgl.app" crossorigin />',
      '<link rel="preload" imagesrcset="/optimized_images/untitled-design-480.webp 480w, /optimized_images/untitled-design-768.webp 768w, /optimized_images/untitled-design-1024.webp 1024w" imagesizes="(min-width: 1280px) clamp(30rem, 42vw, 52rem), (min-width: 1024px) clamp(26rem, 40vw, 46rem), (min-width: 768px) clamp(22rem, 36vw, 40rem), clamp(18rem, 32vw, 32rem)" as="image" fetchpriority="high" />',
      '<link rel="preload" href="/fonts/Fontspring-DEMO-nekst-bold.otf" as="font" type="font/otf" crossorigin />',
      '<link rel="preload" href="/fonts/Rajdhani_Complete/Fonts/WEB/fonts/Rajdhani-Variable.woff2" as="font" type="font/woff2" crossorigin />',
    ].join("\n    ");

    return html.replace("</head>", `    ${hints}\n  </head>`);
  },
};

export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), buildResourceHints],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "es2019",
    sourcemap: false,
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          motion: ["framer-motion"],
        },
      },
    },
  },
});
