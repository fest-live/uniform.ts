/**
 * Transport Core - Unified transport send/listen utilities
 *
 * Consolidates all transport-specific send and listen logic
 * into reusable functions to eliminate code duplication.
 *
 * Supports:
 * - Worker / SharedWorker / ServiceWorker
 * - WebSocket
 * - BroadcastChannel
 * - MessagePort / MessageChannel
 * - Chrome Extension API
 * - Socket.IO
 * - SharedArrayBuffer (via specialized transport)
 * - WebRTC DataChannel (via specialized transport)
 */
import type { ChannelMessage } from "../next/observable/Observable";
export type TransportTarget = Worker | SharedWorker | MessagePort | BroadcastChannel | WebSocket | "chrome-runtime" | "chrome-tabs" | "chrome-port" | "chrome-external" | "socket-io" | "service-worker-client" | "service-worker-host" | "shared-worker" | "rtc-data" | "atomics" | "self";
export type TransportType = "worker" | "shared-worker" | "service-worker" | "broadcast" | "message-port" | "websocket" | "chrome-runtime" | "chrome-tabs" | "chrome-port" | "chrome-external" | "socket-io" | "rtc-data" | "atomics" | "self" | "internal";
export type SendFn<T = any> = (msg: T, transfer?: Transferable[]) => void;
export type ListenFn = (handler: (data: any) => void) => () => void;
export interface TransportMeta {
    type: TransportType;
    supports: {
        transfer: boolean;
        binary: boolean;
        bidirectional: boolean;
        broadcast: boolean;
        persistent: boolean;
    };
}
export declare function normalizeTransportTypeAlias(transport: TransportTarget | TransportType | string): TransportType;
export declare function detectTransportType(transport: TransportTarget | TransportType | string | null | undefined): TransportType;
export declare function getTransportMeta(transport: TransportTarget | TransportType | string | null | undefined): TransportMeta;
/**
 * Create send function for any transport type
 */
export declare function createTransportSender(transport: TransportTarget, options?: {
    tabId?: number;
    clientId?: string;
    portName?: string;
    externalId?: string;
    socketEvent?: string;
}): SendFn<ChannelMessage>;
/**
 * Create listener setup for any transport type
 * Returns cleanup function
 */
export declare function createTransportListener(transport: TransportTarget, onMessage: (data: any) => void, onError?: (err: Error) => void, onClose?: () => void, options?: {
    portName?: string;
    tabId?: number;
    socketEvents?: string[];
}): () => void;
export declare function createChromeListener(onMessage: (msg: any, sendResponse: (resp: any) => void, sender?: chrome.runtime.MessageSender) => boolean | void, options?: {
    external?: boolean;
}): () => void;
export declare function createChromeTabsListener(tabId: number, onMessage: (msg: any, sender?: chrome.runtime.MessageSender) => void): () => void;
export interface WebSocketOptions {
    protocols?: string | string[];
    binaryType?: BinaryType;
    reconnect?: boolean;
    reconnectInterval?: number;
    maxReconnectAttempts?: number;
}
export declare function createWebSocketTransport(url: string, options?: WebSocketOptions): {
    socket: WebSocket;
    send: SendFn;
    listen: (handler: (data: any) => void) => () => void;
    reconnect: () => void;
    close: () => void;
};
export declare function createBroadcastTransport(channelName: string): {
    channel: BroadcastChannel;
    send: SendFn;
    listen: (handler: (data: any) => void) => () => void;
    close: () => void;
};
export declare const TransportCoreFactory: {
    createSender: typeof createTransportSender;
    createListener: typeof createTransportListener;
    detectType: typeof detectTransportType;
    getMeta: typeof getTransportMeta;
    chrome: {
        createListener: typeof createChromeListener;
        createTabsListener: typeof createChromeTabsListener;
    };
    websocket: typeof createWebSocketTransport;
    broadcast: typeof createBroadcastTransport;
};
//# sourceMappingURL=TransportCore.d.ts.map