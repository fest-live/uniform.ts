/**
 * Channel Context - Multi-Channel Support
 *
 * Provides a way to create multiple independent channel endpoints/ports
 * in the same context. Suitable for:
 * - Lazy-loaded components
 * - Multiple DOM components with isolated communication
 * - Micro-frontend architectures
 * - Component-level channel isolation
 *
 * vNext architecture note:
 * - ChannelContext composes UnifiedChannel instances per endpoint.
 * - UnifiedChannel is the canonical transport/invocation runtime engine.
 */
import { ChannelConnection, type ConnectionOptions, type TransportType } from "./Connection";
import { type Subscription, ChannelSubject } from "../observable/Observable";
import { TransportAdapter } from "../transport/Transport";
import { WReflectAction, type WReflectDescriptor } from "../types/Interface";
import { UnifiedChannel, type TransportBinding } from "./UnifiedChannel";
import { type ConnectionDirection, type ConnectionStatus, type ConnectionInfo, type ConnectionEvent as BaseConnectionEvent, type QueryConnectionsOptions as BaseQueryConnectionsOptions } from "./internal/ConnectionModel";
/** Supported transport types for dynamic channel creation */
export type DynamicTransportType = "worker" | "shared-worker" | "service-worker" | "message-port" | "broadcast" | "chrome-runtime" | "chrome-tabs" | "chrome-port" | "chrome-external" | "websocket" | "rtc" | "self";
/** Configuration for dynamic transport creation */
export interface DynamicTransportConfig {
    /** Transport type */
    type: DynamicTransportType;
    /** Worker URL or instance */
    worker?: Worker | SharedWorker | URL | string;
    /** MessagePort instance */
    port?: MessagePort;
    /** BroadcastChannel name or instance */
    broadcast?: BroadcastChannel | string;
    /** WebSocket URL or instance */
    socket?: WebSocket | string;
    /** Additional options */
    options?: ConnectionOptions;
}
export interface ChannelContextOptions {
    /** Context name for identification */
    name?: string;
    /** Auto-connect channels on creation */
    autoConnect?: boolean;
    /** Default connection options for channels */
    defaultOptions?: ConnectionOptions;
    /** Enable isolated storage per context */
    isolatedStorage?: boolean;
    /** Use globalThis/self as default broadcast target */
    useGlobalSelf?: boolean;
}
export interface ChannelEndpoint {
    /** Channel name */
    name: string;
    /** Channel handler instance */
    handler: ChannelHandler;
    /** Channel connection */
    connection: ChannelConnection;
    /** Subscriptions for cleanup */
    subscriptions: Subscription[];
    /** Associated transport if any */
    transport?: TransportAdapter;
    /** Transport type */
    transportType?: DynamicTransportType;
    /** Ready promise */
    ready: Promise<RemoteChannelHelper | null>;
    /** Deferred initialization function */
    deferredInit?: () => Promise<RemoteChannelHelper | null>;
    /** Backing unified channel engine (vNext core) */
    unified?: UnifiedChannel;
}
export interface RemoteChannelInfo {
    channel: string;
    context: ChannelContext;
    messageChannel?: MessageChannel;
    remote: Promise<RemoteChannelHelper>;
    transport?: Worker | BroadcastChannel | MessagePort | WebSocket;
    transportType?: DynamicTransportType;
}
export type ContextConnectionDirection = ConnectionDirection;
export type ContextConnectionStatus = ConnectionStatus;
export type ContextConnectionInfo = ConnectionInfo<DynamicTransportType | TransportType | "internal"> & {
    contextId: string;
};
export interface ConnectionEvent extends Omit<BaseConnectionEvent<DynamicTransportType | TransportType | "internal">, "connection"> {
    type: "connected" | "notified" | "disconnected";
    connection: ContextConnectionInfo;
    timestamp: number;
    payload?: any;
}
export type QueryConnectionsOptions = BaseQueryConnectionsOptions<DynamicTransportType | TransportType | "internal">;
export type NativeChannelTransport = Worker | BroadcastChannel | MessagePort | WebSocket;
export declare class RemoteChannelHelper {
    private _channel;
    private _context;
    private _options;
    private _connection;
    private _storage;
    constructor(_channel: string, _context: ChannelContext, _options?: ConnectionOptions);
    request(path: string[] | WReflectDescriptor, action: WReflectAction | any[], args: any[] | any, options?: any): Promise<any>;
    doImportModule(url: string, options?: any): Promise<any>;
    deferMessage(payload: any, options?: {
        priority?: number;
        expiresIn?: number;
    }): Promise<string>;
    getPendingMessages(): Promise<any[]>;
    get connection(): ChannelConnection;
    get channelName(): string;
    get context(): ChannelContext;
}
export declare class ChannelHandler {
    private _channel;
    private _context;
    private _options;
    private _connection;
    private _unified;
    private get _forResolves();
    private get _subscriptions();
    private get _broadcasts();
    constructor(_channel: string, _context: ChannelContext, _options?: ConnectionOptions);
    createRemoteChannel(channel: string, options?: ConnectionOptions, broadcast?: TransportBinding<NativeChannelTransport> | NativeChannelTransport | null): RemoteChannelHelper;
    getChannel(): string;
    get connection(): ChannelConnection;
    request(path: string[] | WReflectAction, action: WReflectAction | any[], args: any[] | any, options?: any | string, toChannel?: string): Promise<any> | null;
    private resolveResponse;
    private handleAndResponse;
    notifyChannel(targetChannel: string, payload?: any, type?: "notify" | "connect"): boolean;
    getConnectedChannels(): string[];
    close(): void;
    get unified(): UnifiedChannel;
}
/**
 * Channel Context - Manages multiple channels in a single context
 *
 * Use this when you need multiple independent channels in the same
 * JavaScript context (same window, iframe, worker, etc.)
 *
 * Supports:
 * - Creating multiple channels at once or deferred
 * - Dynamic transport addition (workers, ports, sockets, etc.)
 * - Global self/globalThis as default target
 */
export declare class ChannelContext {
    private _options;
    private _id;
    private _hostName;
    private _host;
    private _endpoints;
    private _unifiedByChannel;
    private _unifiedConnectionSubs;
    private _remoteChannels;
    private _deferredChannels;
    private _connectionEvents;
    private _connectionRegistry;
    private _closed;
    private _globalSelf;
    constructor(_options?: ChannelContextOptions);
    /**
     * Initialize/get the host channel for this context
     */
    initHost(name?: string): ChannelHandler;
    /**
     * Get the host channel
     */
    getHost(): ChannelHandler | null;
    /**
     * Get host name
     */
    get hostName(): string;
    /**
     * Get context ID
     */
    get id(): string;
    /**
     * Observable: connection events in this context
     */
    get onConnection(): ChannelSubject<ConnectionEvent>;
    /**
     * Subscribe to connection events
     */
    subscribeConnections(handler: (event: ConnectionEvent) => void): Subscription;
    /**
     * Notify all currently known active connections.
     * Useful for service worker / cross-tab handshakes.
     */
    notifyConnections(payload?: any, query?: QueryConnectionsOptions): number;
    /**
     * Query tracked connections with filters
     */
    queryConnections(query?: QueryConnectionsOptions): ContextConnectionInfo[];
    /**
     * Create a new channel endpoint in this context
     *
     * @param name - Channel name
     * @param options - Connection options
     * @returns ChannelEndpoint with handler and connection
     */
    createChannel(name: string, options?: ConnectionOptions): ChannelEndpoint;
    /**
     * Create multiple channel endpoints at once
     *
     * @param names - Array of channel names
     * @param options - Shared connection options
     * @returns Map of channel names to endpoints
     */
    createChannels(names: string[], options?: ConnectionOptions): Map<string, ChannelEndpoint>;
    /**
     * Get an existing channel endpoint
     */
    getChannel(name: string): ChannelEndpoint | undefined;
    /**
     * Get or create a channel endpoint
     */
    getOrCreateChannel(name: string, options?: ConnectionOptions): ChannelEndpoint;
    /**
     * Check if channel exists in this context
     */
    hasChannel(name: string): boolean;
    /**
     * Get all channel names in this context
     */
    getChannelNames(): string[];
    /**
     * Get total number of channels
     */
    get size(): number;
    /**
     * Register a deferred channel that will be initialized on first use
     *
     * @param name - Channel name
     * @param initFn - Function to initialize the channel
     */
    defer(name: string, initFn: () => Promise<ChannelEndpoint>): void;
    /**
     * Initialize a previously deferred channel
     */
    initDeferred(name: string): Promise<ChannelEndpoint | null>;
    /**
     * Check if channel is deferred (not yet initialized)
     */
    isDeferred(name: string): boolean;
    /**
     * Get channel, initializing deferred if needed
     */
    getChannelAsync(name: string): Promise<ChannelEndpoint | null>;
    /**
     * Add a Worker channel dynamically
     *
     * @param name - Channel name
     * @param worker - Worker instance, URL, or code string
     * @param options - Connection options
     */
    addWorker(name: string, worker: Worker | URL | string, options?: ConnectionOptions): Promise<ChannelEndpoint>;
    /**
     * Add a MessagePort channel dynamically
     *
     * @param name - Channel name
     * @param port - MessagePort instance
     * @param options - Connection options
     */
    addPort(name: string, port: MessagePort, options?: ConnectionOptions): Promise<ChannelEndpoint>;
    /**
     * Add a BroadcastChannel dynamically
     *
     * @param name - Channel name (also used as BroadcastChannel name if not provided)
     * @param broadcastName - Optional BroadcastChannel name (defaults to channel name)
     * @param options - Connection options
     */
    addBroadcast(name: string, broadcastName?: string, options?: ConnectionOptions): Promise<ChannelEndpoint>;
    /**
     * Add a channel using self/globalThis (for same-context communication)
     *
     * @param name - Channel name
     * @param options - Connection options
     */
    addSelfChannel(name: string, options?: ConnectionOptions): ChannelEndpoint;
    /**
     * Add channel with dynamic transport configuration
     *
     * @param name - Channel name
     * @param config - Transport configuration
     */
    addTransport(name: string, config: DynamicTransportConfig): Promise<ChannelEndpoint>;
    /**
     * Create a MessageChannel pair for bidirectional communication
     *
     * @param name1 - First channel name
     * @param name2 - Second channel name
     * @returns Both endpoints connected via MessageChannel
     */
    createChannelPair(name1: string, name2: string, options?: ConnectionOptions): {
        channel1: ChannelEndpoint;
        channel2: ChannelEndpoint;
        messageChannel: MessageChannel;
    };
    /**
     * Get the global self reference
     */
    get globalSelf(): typeof globalThis | null;
    /**
     * Connect to a remote channel (e.g., in a Worker)
     */
    connectRemote(channelName: string, options?: ConnectionOptions, broadcast?: TransportBinding<NativeChannelTransport> | NativeChannelTransport | null): Promise<RemoteChannelHelper>;
    /**
     * Import a module in a remote channel
     */
    importModuleInChannel(channelName: string, url: string, options?: {
        channelOptions?: ConnectionOptions;
        importOptions?: any;
    }, broadcast?: TransportBinding<NativeChannelTransport> | NativeChannelTransport | null): Promise<any>;
    /**
     * Internal: Create or use existing remote channel
     */
    $createOrUseExistingRemote(channel: string, options: ConnectionOptions | undefined, broadcast: TransportBinding<NativeChannelTransport> | NativeChannelTransport | null): RemoteChannelInfo | null;
    $registerConnection(params: {
        localChannel: string;
        remoteChannel: string;
        sender: string;
        direction: ContextConnectionDirection;
        transportType: DynamicTransportType | TransportType | "internal";
        metadata?: Record<string, any>;
    }): ContextConnectionInfo;
    $markNotified(params: {
        localChannel: string;
        remoteChannel: string;
        sender: string;
        direction: ContextConnectionDirection;
        transportType: DynamicTransportType | TransportType | "internal";
        payload?: any;
    }): void;
    $observeSignal(params: {
        localChannel: string;
        remoteChannel: string;
        sender: string;
        transportType: DynamicTransportType | TransportType | "internal";
        payload?: any;
    }): void;
    $forwardUnifiedConnectionEvent(channel: string, event: import("./UnifiedChannel").UnifiedConnectionEvent): void;
    /**
     * Close a specific channel
     */
    closeChannel(name: string): boolean;
    /**
     * Close all channels and cleanup
     */
    close(): void;
    /**
     * Check if context is closed
     */
    get closed(): boolean;
    private _registerUnifiedChannel;
    private _emitConnectionEvent;
}
/**
 * Get the default global context
 *
 * This context is shared across the entire JavaScript context
 * and uses globalThis/self for communication by default.
 */
export declare function getDefaultContext(): ChannelContext;
/**
 * Create a new channel context
 *
 * Use this for isolated channel management in components
 */
export declare function createChannelContext(options?: ChannelContextOptions): ChannelContext;
/**
 * Get or create a named context (shared across components)
 */
export declare function getOrCreateContext(name: string, options?: ChannelContextOptions): ChannelContext;
/**
 * Get an existing context by name
 */
export declare function getContext(name: string): ChannelContext | undefined;
/**
 * Delete a context from the registry
 */
export declare function deleteContext(name: string): boolean;
/**
 * Get all registered context names
 */
export declare function getContextNames(): string[];
/**
 * Quick helper: Create channels in a new context
 *
 * @example
 * const { context, channels } = createChannelsInContext(["ui", "data", "api"]);
 */
export declare function createChannelsInContext(channelNames: string[], contextOptions?: ChannelContextOptions): {
    context: ChannelContext;
    channels: Map<string, ChannelEndpoint>;
};
/**
 * Quick helper: Import module in a new context's channel
 *
 * @example
 * const { context, module } = await importModuleInContext("myChannel", "./worker-module.ts");
 */
export declare function importModuleInContext(channelName: string, url: string, options?: {
    contextOptions?: ChannelContextOptions;
    channelOptions?: ConnectionOptions;
    importOptions?: any;
}): Promise<{
    context: ChannelContext;
    module: any;
}>;
/**
 * Add a worker channel to the default global context
 *
 * @example
 * const endpoint = await addWorkerChannel("compute", new Worker("./worker.js"));
 */
export declare function addWorkerChannel(name: string, worker: Worker | URL | string, options?: ConnectionOptions): Promise<ChannelEndpoint>;
/**
 * Add a MessagePort channel to the default global context
 *
 * @example
 * const endpoint = await addPortChannel("iframe-comm", port);
 */
export declare function addPortChannel(name: string, port: MessagePort, options?: ConnectionOptions): Promise<ChannelEndpoint>;
/**
 * Add a BroadcastChannel to the default global context
 *
 * @example
 * const endpoint = await addBroadcastChannel("cross-tab");
 */
export declare function addBroadcastChannel(name: string, broadcastName?: string, options?: ConnectionOptions): Promise<ChannelEndpoint>;
/**
 * Add a self channel to the default global context
 *
 * @example
 * const endpoint = addSelfChannelToDefault("local");
 */
export declare function addSelfChannelToDefault(name: string, options?: ConnectionOptions): ChannelEndpoint;
/**
 * Register a deferred channel in the default context
 *
 * @example
 * deferChannel("heavy-worker", async () => {
 *     const worker = new Worker("./heavy.js");
 *     return getDefaultContext().addWorker("heavy-worker", worker);
 * });
 *
 * // Later, when needed:
 * const endpoint = await initDeferredChannel("heavy-worker");
 */
export declare function deferChannel(name: string, initFn: () => Promise<ChannelEndpoint>): void;
/**
 * Initialize a deferred channel in the default context
 */
export declare function initDeferredChannel(name: string): Promise<ChannelEndpoint | null>;
/**
 * Get channel from default context (initializing deferred if needed)
 */
export declare function getChannelFromDefault(name: string): Promise<ChannelEndpoint | null>;
/**
 * Create a MessageChannel pair in the default context
 *
 * @example
 * const { channel1, channel2 } = createDefaultChannelPair("ui", "worker-proxy");
 */
export declare function createDefaultChannelPair(name1: string, name2: string, options?: ConnectionOptions): {
    channel1: ChannelEndpoint;
    channel2: ChannelEndpoint;
    messageChannel: MessageChannel;
};
//# sourceMappingURL=ChannelContext.d.ts.map