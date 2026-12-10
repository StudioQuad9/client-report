// @ts-check
import { defineConfig } from '@vivliostyle/cli';

export default defineConfig({
  title: "Client Report",
  language: "ja",
  readingProgression: "ltr",
  browser: "chrome@152.0.7977.54",
  image: "ghcr.io/vivliostyle/cli:11.2.0",
  theme: "./report/styles/css/style.css",
  entry: ["report/manuscript/manuscript.md"],
  output: "report/output/report.pdf",
});
