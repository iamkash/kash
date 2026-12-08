import { build } from "esbuild";

await build({
  entryPoints: {
    "portfolio-motion": "scripts/motion-entry.mjs",
    "portfolio-3d": "scripts/three-entry.mjs"
  },
  outdir: "js/vendor",
  bundle: true,
  minify: true,
  format: "esm",
  legalComments: "eof"
});
