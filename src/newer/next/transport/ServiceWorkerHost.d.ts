/**
 * Service Worker Host Channel
 *
 * In PWA context, the Service Worker acts as a HOST that
 * components/views/modules connect TO.
 *
 * This is a REVERSE of the normal worker pattern:
 * - Normal: Main thread is host, Worker connects to it
 * - PWA SW: Service Worker is host, Clients connect to it
 *
 * The Service Worker hosts the channel and:
 * - Receives connections from clients (pages/components)
 * - Manages client registry
 * - Routes messages between clients
 * - Handles offline queueing via IndexedDB storage
 */
import { type ChannelMessage, type Subscription } from "../observable/Observable";
/** Client info tracked by SW host */
export interface SWClientInfo {
    id: string;
    type: "window" | "worker" | "sharedworker" | "all";
    url: string;
    visibilityState: "visible" | "hidden";
    focused: boolean;
    connectedAt: number;
    lastSeen: number;
    channels: Set<string>;
}
/** Message types for SW host protocol */
export type SWHostMessageType = "connect" | "disconnect" | "subscribe" | "unsubscribe" | "request" | "response" | "event" | "sync" | "push";
/** SW host configuration */
export interface SWHostConfig {
    /** Channel name for this host */
    channelName: string;
    /** Enable message buffering for offline clients */
    enableOfflineQueue?: boolean;
    /** Maximum messages per client in offline queue */
    maxOfflineQueueSize?: number;
    /** Message TTL in milliseconds */
    messageTTL?: number;
    /** Enable automatic cleanup of stale clients */
    autoCleanup?: boolean;
    /** Cleanup interval in milliseconds */
    cleanupInterval?: number;
}
/**
 * ServiceWorkerHost - The host channel that runs inside Service Worker.
 *
 * Clients (pages, components) connect TO this host.
 * This is the reverse of normal worker pattern.
 */
export declare class ServiceWorkerHost {
    private _connection;
    private _storage;
    private _clients;
    private _channelSubscribers;
    private _subscriptions;
    private _cleanupInterval;
    private _clientEvents;
    private _config;
    constructor(config: SWHostConfig);
    /**
     * Register a client connection
     */
    registerClient(clientId: string, clientInfo?: Partial<SWClientInfo>): Promise<void>;
    /**
     * Unregister a client
     */
    unregisterClient(clientId: string): void;
    /**
     * Update client info
     */
    updateClient(clientId: string, updates: Partial<SWClientInfo>): void;
    /**
     * Subscribe client to a channel
     */
    subscribeClientToChannel(clientId: string, channel: string): void;
    /**
     * Unsubscribe client from a channel
     */
    unsubscribeClientFromChannel(clientId: string, channel: string): void;
    /**
     * Get all connected clients
     */
    getClients(): Map<string, SWClientInfo>;
    /**
     * Get clients subscribed to a channel
     */
    getChannelSubscribers(channel: string): Set<string>;
    /**
     * Send message to specific client
     */
    sendToClient(clientId: string, message: ChannelMessage): Promise<boolean>;
    /**
     * Broadcast message to all clients subscribed to a channel
     */
    broadcastToChannel(channel: string, message: ChannelMessage): Promise<number>;
    /**
     * Broadcast to all connected clients
     */
    broadcastToAll(message: ChannelMessage): Promise<number>;
    /**
     * Handle incoming message from client
     */
    handleClientMessage(clientId: string, data: any): Promise<void>;
    /**
     * Subscribe to client events
     */
    onClientEvent(handler: (event: {
        type: "connected" | "disconnected" | "updated";
        client: SWClientInfo;
    }) => void): Subscription;
    /**
     * Subscribe to messages from clients
     */
    onMessage(handler: (msg: ChannelMessage) => void): Subscription;
    /**
     * Subscribe to messages of specific type
     */
    onMessageType(type: ChannelMessage["type"], handler: (msg: ChannelMessage) => void): Subscription;
    /**
     * Queue message for offline client
     */
    private _queueMessage;
    /**
     * Deliver queued messages when client reconnects
     */
    private _deliverQueuedMessages;
    /**
     * Start the host (call in SW activate)
     */
    start(): Promise<void>;
    /**
     * Stop the host
     */
    stop(): void;
    private _setupMessageHandlers;
    private _handleRequest;
    private _postToClient;
    private _startCleanupInterval;
    private _cleanupStaleClients;
}
/**
 * ServiceWorkerClient - Connects a page/component TO the SW host.
 *
 * This is what runs in the main thread to connect to the SW host.
 */
export declare class ServiceWorkerClient {
    private _channelName;
    private _registration;
    private _messageHandler;
    private _subject;
    private _pendingRequests;
    private _isConnected;
    constructor(_channelName: string);
    /**
     * Connect to SW host
     */
    connect(): Promise<void>;
    /**
     * Disconnect from SW host
     */
    disconnect(): void;
    /**
     * Subscribe to a channel
     */
    subscribeToChannel(channel: string): void;
    /**
     * Unsubscribe from a channel
     */
    unsubscribeFromChannel(channel: string): void;
    /**
     * Send request to SW host
     */
    request<T = any>(action: string, payload?: any): Promise<T>;
    /**
     * Send event to SW host
     */
    emit(eventType: string, data: any, targetChannel?: string): void;
    /**
     * Subscribe to messages from SW host
     */
    subscribe(handler: (msg: ChannelMessage) => void): Subscription;
    /**
     * Subscribe to specific event type
     */
    on(eventType: string, handler: (data: any) => void): Subscription;
    /**
     * Check if connected
     */
    get isConnected(): boolean;
    private _sendToSW;
    private _onVisibilityChange;
}
/**
 * Create SW host (call in service worker)
 */
export declare function createServiceWorkerHost(config: SWHostConfig): ServiceWorkerHost;
/**
 * Create SW client (call in page/component)
 */
export declare function createServiceWorkerClient(channelName: string): ServiceWorkerClient;
export interface ServiceWorkerHostBridgeHandle {
    stop(): void;
}
/**
 * Bind a ServiceWorkerHost to the ambient service-worker lifecycle.
 *
 * WHY: the host object manages routing and storage, but the SW still needs one
 * bootstrap that forwards `message` events into `handleClientMessage()`.
 */
export declare function bindServiceWorkerHostBridge(host: ServiceWorkerHost, scope?: ServiceWorkerGlobalScope): ServiceWorkerHostBridgeHandle;
//# sourceMappingURL=ServiceWorkerHost.d.ts.map