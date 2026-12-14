import { OptimizedWorkerChannel, QueuedWorkerChannel, type ProtocolOptions, type WorkerChannel, type WorkerConfig } from "../storage/Queued";
/**
 * Create a chrome extension worker channel
 */
export declare const createChromeExtensionChannel: (config: WorkerConfig) => Promise<WorkerChannel>;
/**
 * Create a chrome extension broadcast channel
 * Acts like BroadcastChannel but uses chrome.runtime messaging
 */
export declare const createChromeExtensionBroadcast: (channelName: string) => BroadcastChannel;
/**
 * Create a chrome extension broadcast-like channel
 * Acts like BroadcastChannel but uses chrome.runtime messaging
 */
export declare const createChromeExtensionBroadcastChannel: (channelName: string) => WorkerChannel;
/**
 * Create a chrome extension tabs channel
 * Acts like BroadcastChannel but uses chrome.tabs messaging to communicate with content scripts
 */
/**
 * Create a chrome extension tabs channel (unified)
 * Acts like BroadcastChannel but uses chrome.tabs messaging to communicate with content scripts
 * Supports both broadcast and current-tab modes
 */
export declare const createChromeExtensionTabsChannel: (channelName: string, options?: {
    mode?: "broadcast" | "current-tab";
    tabFilter?: (tab: chrome.tabs.Tab) => boolean;
    tabIdGetter?: () => Promise<number> | number;
}) => WorkerChannel;
/**
 * Create a chrome extension tabs messaging channel (unified)
 * Uses chrome.tabs.sendMessage for tab-to-content-script communication
 * Supports both broadcast and current-tab modes
 */
export declare const createChromeExtensionTabsMessagingChannel: (channelName: string, options?: {
    mode?: "broadcast" | "current-tab";
    tabFilter?: (tab: chrome.tabs.Tab) => boolean;
    tabIdGetter?: () => Promise<number> | number;
}) => WorkerChannel;
/**
 * Initialize the main thread channel handler
 */
export declare const initMainChannel: (name?: string) => import("../..").ChannelHandler | null;
/**
 * Create a queued worker channel that waits for connection
 */
export declare const createQueuedWorkerChannel: (config: WorkerConfig, onChannelReady?: (channel: WorkerChannel) => void) => QueuedWorkerChannel;
/**
 * Create a service worker channel (for when running in service worker context)
 */
export declare const createServiceWorkerChannel: (config: WorkerConfig) => Promise<WorkerChannel>;
/**
 * Create a worker channel with simplified API
 */
export declare const createWorkerChannel: (config: WorkerConfig) => Promise<WorkerChannel>;
/**
 * Create an optimized worker channel
 */
export declare const createOptimizedWorkerChannel: (config: WorkerConfig, options?: ProtocolOptions) => Promise<OptimizedWorkerChannel>;
/**
 * Create an optimized worker channel with queuing support
 */
export declare const createQueuedOptimizedWorkerChannel: (config: WorkerConfig, options?: ProtocolOptions, onChannelReady?: (channel: WorkerChannel) => void) => OptimizedWorkerChannel;
//# sourceMappingURL=Utils.d.ts.map