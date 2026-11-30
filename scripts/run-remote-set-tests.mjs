import { rm } from "node:fs/promises";
import { resolve } from "node:path";
import { spawn } from "node:child_process";
import { build } from "vite";

const root = resolve(import.meta.dirname, "..");
const outDir = resolve(root, ".tmp-tests/remote-set");
const entry = resolve(root, "test/remote-set.node.test.ts");
const output = resolve(outDir, "remote-set.node.test.mjs");

await rm(outDir, { recursive: true, force: true });

await build({
    root,
    configFile: false,
    logLevel: "warn",
    resolve: {
        alias: [
            { find: "@fest-lib/core", replacement: resolve(root, "../core.ts/src/index.ts") },
            { find: "@fest-lib/object", replacement: resolve(root, "../object.ts/src/index.ts") },
            { find: "@fest-lib/uniform", replacement: resolve(root, "src/index.ts") },
        ],
    },
    build: {
        emptyOutDir: true,
        target: "esnext",
        minify: false,
        sourcemap: "inline",
        outDir,
        lib: {
            entry,
            formats: ["es"],
            fileName: () => "remote-set.node.test.mjs",
        },
        rollupOptions: {
            treeshake: {
                moduleSideEffects: true,
            },
            external: [/^node:/],
        },
    },
});

await new Promise((resolveRun, rejectRun) => {
    const child = spawn(process.execPath, [output], {
        cwd: root,
        stdio: "inherit",
    });
    child.once("error", rejectRun);
    child.once("exit", (code) => code === 0 ? resolveRun(undefined) : rejectRun(new Error(`node exited with ${code}`)));
});
