import { cp, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";

const source = "store-frontend/dist";
if (!existsSync(source)) {
  throw new Error("store-frontend/dist is missing");
}

await rm("public", { recursive: true, force: true });
await mkdir("public", { recursive: true });
await cp(source, "public", { recursive: true });
console.log("copy-public: wrote public");
