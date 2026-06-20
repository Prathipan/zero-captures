import { resolve } from "node:path";

/** @type {import('@remix-run/dev').AppConfig} */
const config = {
  appDirectory: "app",
  assetsBuildDirectory: "public/build",
  publicPath: "/build/",
  serverBuildPath: "build/index.js",
  ignoredRouteFiles: ["**/.*"],
  watchPaths: ["./db"],
  serverDependenciesToBundle: [],
};

export default config;
