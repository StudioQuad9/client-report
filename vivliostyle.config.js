// @ts-check
import { defineConfig } from '@vivliostyle/cli';

const client = process.env.CLIENT || "default";
const period = process.env.PERIOD || "sample";

const theme = client === "default" ? "style" : client;

export default defineConfig({
  title: "Client Report",
  language: "ja",
  readingProgression: "ltr",
  browser: "chrome@152.0.7977.54",
  image: "ghcr.io/vivliostyle/cli:11.2.0",
  static: { "/": "report" },
  theme: `./report/styles/css/${theme}.css`,
  entry: [`report/clients/${client}/${period}.md`],
  output: `report/output/${client}_${period}.pdf`,
});
