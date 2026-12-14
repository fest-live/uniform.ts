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
//# sourceMappingURL=Env.d.ts.map