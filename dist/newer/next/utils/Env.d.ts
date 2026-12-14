export type ExecutionContext = "main" | "service-worker" | "chrome-extension" | "unknown";
export declare const isServiceWorkerContext: () => boolean;
export declare const isChromeExtensionContext: () => boolean;
/**
 * Detect the current runtime context.
 *
 * NOTE: In MV3, the background is a Service Worker but still part of the
 * extension runtime. We treat it as "chrome-extension" for API compatibility.
 */
export declare const detectExecutionContext: () => ExecutionContext;
export declare const supportsDedicatedWorkers: () => boolean;
/**
 * Base URL for `new URL(workerPath, base)` when spawning workers from a string specifier.
 *
 * Prefer `WorkerGlobalScope` / `window` URLs so this module stays **`import.meta`-free**.
 * Including `import.meta.url` anywhere in the uniform graph trips Rolldown's `EMPTY_IMPORT_META`
 * when the PWA service worker is built as IIFE (`vite-plugin-pwa` injectManifest).
 *
 * Dedicated worker threads expose `globalThis.location` at the worker script URL; MV3 SW exposes the
 */
export declare function getWorkerResolveBaseUrl(): string;
/** Resolved absolute href for `./x`/`/x`/absolute worker specifiers (delegates trailing `/` normalization to callers). */
export declare function resolveWorkerSpecifierHref(spec: string): string;
//# sourceMappingURL=Env.d.ts.map