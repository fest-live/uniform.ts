/**
 * Type definitions for fest/uniform
 * Centralized to avoid circular import issues
 */
export interface WorkerChannel {
    request(method: string, args?: any[]): Promise<any>;
    close(): void;
}
export interface WorkerConfig {
    name: string;
    script: string | (() => Worker) | Worker;
    options?: WorkerOptions;
    context?: 'main' | 'service-worker' | 'chrome-extension';
    tabsChannel?: boolean;
    tabsOptions?: {
        tabFilter?: (tab: chrome.tabs.Tab) => boolean;
    };
    currentTabChannel?: boolean;
    currentTabOptions?: {
        tabIdGetter?: () => Promise<number> | number;
        useVisibleTab?: boolean;
    };
}
export interface QueuedRequest {
    id: string;
    method: string;
    args: any[];
    resolve: (value: any) => void;
    reject: (error: any) => void;
    timestamp: number;
}
export interface MessageEnvelope {
    id: string;
    type: string;
    payload: any;
    timestamp: number;
    replyTo?: string;
}
export interface ProtocolOptions {
    timeout?: number;
    retries?: number;
    compression?: boolean;
    batching?: boolean;
}
/**
 * Queued worker channel that buffers requests until the channel is available
 */
export declare class QueuedWorkerChannel implements WorkerChannel {
    private config;
    private onChannelReady?;
    private underlyingChannel;
    private isConnected;
    private requestQueue;
    private connectionPromise;
    private connectionResolver;
    private context;
    constructor(config: WorkerConfig, onChannelReady?: ((channel: WorkerChannel) => void) | undefined);
    /**
     * Initialize the underlying channel
     */
    connect(underlyingChannel?: WorkerChannel | null): Promise<void>;
    /**
     * Queue a request if channel isn't ready, otherwise send immediately
     */
    request(method: string, args?: any[]): Promise<any>;
    /**
     * Process all queued requests
     */
    private flushQueue;
    /**
     * Reject all queued requests with an error
     */
    private rejectAllQueued;
    /**
     * Get queue status
     */
    getQueueStatus(): {
        isConnected: boolean;
        queuedRequests: number;
        isConnecting: boolean;
    };
    close(): void;
}
/**
 * Default tab ID getter - gets current active tab
 */
export declare const getCurrentTabId: () => Promise<number>;
/**
 * Tab ID getter for visible tab (may be different from active)
 */
export declare const getVisibleTabId: () => Promise<number>;
/**
 * Chrome Extension Runtime Module Interface
 */
export interface CrxRuntimeModule {
    capture(rect?: {
        x: number;
        y: number;
        width: number;
        height: number;
    }, mode?: string): Promise<any>;
    captureScreenshot(rect?: {
        x: number;
        y: number;
        width: number;
        height: number;
    }): Promise<any>;
    processImage(imageData: string | Blob, mode?: string): Promise<any>;
    processText(text: string, options?: {
        type?: string;
    }): Promise<any>;
    doCopy(data: {
        text?: string;
        data?: any;
    }, options?: {
        showToast?: boolean;
    }): Promise<any>;
    loadMarkdown(src: string): Promise<any>;
    captureWithRect(mode?: string): Promise<any>;
    getCurrentTab(): Promise<chrome.tabs.Tab | null>;
    sendMessage(type: string, data?: any): Promise<any>;
    close(): void;
}
/**
 * Simplified worker registration for common patterns
 */
export declare const registerWorkerAPI: (api: Record<string, Function>, channelName?: string) => import("./Channels").ChannelHandler | null;
/**
 * Optimized communication protocol for fest/uniform
 * Provides efficient message passing and state synchronization
 */
export interface ProtocolOptions {
    timeout?: number;
    retries?: number;
    compression?: boolean;
    batching?: boolean;
}
export declare class OptimizedWorkerChannel {
    private channel;
    private isChannelReady;
    private pendingRequests;
    private messageQueue;
    private queuedRequests;
    private batchTimer?;
    private options;
    private onChannelReady?;
    constructor(channel?: WorkerChannel | null, options?: ProtocolOptions, onChannelReady?: (channel: WorkerChannel) => void);
    /**
     * Set the underlying channel when it becomes available
     */
    setChannel(channel: WorkerChannel): void;
    /**
     * Send a request and wait for response
     */
    request(type: string, payload: any, options?: Partial<ProtocolOptions>): Promise<any>;
    /**
     * Process queued requests when channel becomes available
     */
    private flushQueuedRequests;
    /**
     * Send a one-way message (fire and forget)
     */
    notify(type: string, payload: any): void;
    /**
     * Stream data with backpressure handling
     */
    stream(type: string, data: any[]): AsyncGenerator<any>;
    /**
     * Queue message for batching
     */
    private queueMessage;
    /**
     * Send batched messages
     */
    private flushBatch;
    /**
     * Send single message through channel
     */
    private sendMessage;
    /**
     * Close the channel
     */
    close(): void;
}
//# sourceMappingURL=Queued.d.ts.map