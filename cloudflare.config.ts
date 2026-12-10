import { bindings, defineConfig } from "cf/config";
import entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "soulkeep",
    entrypoint,
    compatibilityDate: "2026-10-25",
    observability: { enabled: true },
    assets: {
      runWorkerFirst: true,
      notFoundHandling: "none",
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        name: "soulkeep",
        id: "6e692d22-b414-4ba1-9b4a-1398584e6dd7",
      }),
      AUTH_ISSUER: bindings.text("https://auth.ntnl.io"),
      AUTH_AUDIENCE: bindings.text("soulkeep.ntnl.io,cybion.ntnl.io,linkit.ntnl.io"),
      APP_ORIGIN: bindings.text("https://soulkeep.ntnl.io"),
    },
    domains: ["soulkeep.ntnl.io"],
  },
});
