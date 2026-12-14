import type { WorkerChannel } from "./next/Queued";
export * from "./next/Env";
export * from "./next/Interface";
export * from "./next/Queued";
export * from "./next/Utils";
export * from "./next/Wrappers";
export * from "./next/Channels";
export { makeRequestProxy, wrapChannel } from "./next/RequestProxy";
export interface BroadcastLike {
    addEventListener: (type: "message" | "error", listener: (...args: any[]) => any) => void;
    removeEventListener?: (type: "message" | "error", listener: (...args: any[]) => any) => void;
    postMessage: (message: any, transfer?: any) => void;
    close?: () => void;
    start?: () => void;
}
/**
 * Ensure the remote channel is created and ready to accept requests.
 */
export declare const sync: (channel: string, options?: any, broadcast?: BroadcastLike | Worker | BroadcastChannel | MessagePort | null) => Promise<any>;
export declare const importModuleInChannel: (channel: string, url: string, options?: any, broadcast?: BroadcastLike | Worker | BroadcastChannel | MessagePort | null) => Promise<any>;
/**
 * Connect to a uniform channel and expose it as a proxied module (reflect-based).
 *
 * NOTE: This returns a proxy that dispatches calls over the selected transport.
 */
export declare const connectToChannelAsModule: (channel: string, options?: any, broadcast?: BroadcastLike | Worker | BroadcastChannel | MessagePort | null, hostChannel?: string | null) => Promise<any>;
/**
 * WorkerChannel adapter using chrome.runtime.sendMessage (CRX messaging).
 *
 * This is a lightweight helper for extension contexts that want a `WorkerChannel`-like API
 * without relying on DedicatedWorkers or BroadcastChannel.
 */
export declare const createChromeExtensionRuntimeChannel: (channelName: string, options?: any) => WorkerChannel;
//# sourceMappingURL=index.d.ts.map