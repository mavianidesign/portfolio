// Uso: npm run build:rough-arrow-renderer. Atualiza a cópia local do gerador após mudar a dependência.
const fs = require("node:fs");
const path = require("node:path");
const esbuild = require("esbuild");

const root = path.resolve(__dirname, "..");
const packagePath = path.join(root, "node_modules", "@rougher-stuff", "roughjs", "bundled");
const outputPath = path.join(root, "vendor", "rougher-stuff", "rough-arrow-renderer.js");

esbuild.build({
  stdin: {
    contents: 'export { RoughGenerator } from "@rougher-stuff/roughjs/generator";',
    resolveDir: root,
    sourcefile: "rough-arrow-renderer-entry.js",
  },
  bundle: true,
  format: "iife",
  globalName: "RoughArrowRenderer",
  target: "es2020",
  write: false,
  plugins: [{
    name: "local-roughjs-files",
    setup(build) {
      build.onResolve({ filter: /.*/ }, (args) => {
        if (args.path === "@rougher-stuff/roughjs/generator") {
          return { path: path.join(packagePath, "generator.mjs"), namespace: "local-roughjs" };
        }
        if (args.path.startsWith("./") && args.importer) {
          return {
            path: path.resolve(path.dirname(args.importer), args.path),
            namespace: "local-roughjs",
          };
        }
        return { errors: [{ text: `Unexpected import: ${args.path}` }] };
      });
      build.onLoad({ filter: /.*/, namespace: "local-roughjs" }, (args) => ({
        contents: fs.readFileSync(args.path, "utf8"),
        loader: "js",
      }));
    },
  }],
}).then(({ outputFiles }) => {
  fs.writeFileSync(outputPath, outputFiles[0].contents);
  console.log(`Wrote ${outputPath}`);
}).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
