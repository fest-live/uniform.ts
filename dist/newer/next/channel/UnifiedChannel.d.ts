/**
 * Unified Channel System
 *
 * Merges and unifies:
 * - RequestProxy (proxy creation and dispatch)
 * - Invoker (Requestor/Responder abstraction)
 * - ChannelContext (multi-channel management)
 * - ObservableChannels (Observable-based messaging)
 *
 * Single entry point for all channel communication patterns:
 * - `createChannel()` - Create a unified channel
 * - `channel.expose()` - Expose objects for remote invocation
 * - `channel.import()` - Import remote modules
 * - `channel.proxy()` - Create transparent proxy to remote
 * - `channel.connect()` - Connect to transport
 */
import { type ChannelMessage, type Subscription, ChannelSubject } from "../observable/Observable";
import { WReflectAction, type WReflectDescriptor, type TransportType } from "../types/Interface";
import { type ContextType, type ReflectLike, type IncomingInvocation, type InvocationResponse } from "../proxy/Invoker";
import { type ConnectionDirection, type ConnectionStatus, type ConnectionInfo, type ConnectionEvent, type QueryConnectionsOptions } from "./internal/ConnectionModel";
import type { NativeChannelTransport } from "./ChannelContext";
/** Unified channel configuration */
export interface UnifiedChannelConfig {
    /** Channel name */
    name: string;
    /** Auto-detect context type */
    autoDetect?: boolean;
    /** Request timeout (ms) */
    timeout?: number;
    /** Custom Reflect implementation */
    reflect?: ReflectLike;
    /** Buffer size for observables */
    bufferSize?: number;
    /** Auto-start listening */
    autoListen?: boolean;
}
/** Transport connection options */
export interface ConnectOptions {
    /** Target channel name for requests */
    targetChannel?: string;
    /** Chrome tab id for chrome-tabs transport */
    tabId?: number;
    /** Chrome port name for chrome-port transport */
    portName?: string;
    /** External extension id for chrome-external transport */
    externalId?: string;
    /** Custom message handler */
    onMessage?: (handler: (msg: any) => void) => (() => void);
    /** Auto-start MessagePort */
    autoStart?: boolean;
}
export type UnifiedConnectionDirection = ConnectionDirection;
export type UnifiedConnectionStatus = ConnectionStatus;
export type UnifiedConnectionInfo = ConnectionInfo<TransportType>;
export type UnifiedConnectionEvent = ConnectionEvent<TransportType>;
export type UnifiedQueryConnectionsOptions = QueryConnectionsOptions<TransportType>;
/**
 * UnifiedChannel - Single entry point for all channel communication
 *
 * Combines:
 * - Requestor functionality (invoke remote methods)
 * - Responder functionality (handle incoming requests)
 * - Proxy creation (transparent remote access)
 * - Observable messaging (subscribe/next pattern)
 * - Multi-transport support (Worker, Port, Broadcast, WebSocket, Chrome)
 */
export declare class UnifiedChannel {
    private _name;
    private _contextType;
    private _config;
    private _transports;
    private _defaultTransport;
    private _connectionEvents;
    private _connectionRegistry;
    private _pending;
    private _subscriptions;
    private _inbound;
    private _outbound;
    private _invocations;
    private _responses;
    private _exposed;
    private _remoteBindings;
    /** Strong refs for the same bindings — a WeakMap cannot be iterated. */
    private _remoteBindingList;
    private _proxyCache;
    __getPrivate(key: string): any;
    __setPrivate(key: string, value: any): void;
    constructor(config: UnifiedChannelConfig | string);
    /**
     * Connect to a transport for sending requests
     *
     * @param target - Worker, MessagePort, BroadcastChannel, WebSocket, or string identifier
     * @param options - Connection options
     */
    connect(target: TransportBinding<NativeChannelTransport>, options?: ConnectOptions): this;
    /**
     * Listen on a transport for incoming requests
     *
     * @param source - Transport source to listen on
     * @param options - Connection options
     */
    listen(source: Worker | MessagePort | BroadcastChannel | WebSocket | any, options?: ConnectOptions): this;
    /**
     * Connect and listen on the same transport (bidirectional)
     */
    attach(target: Worker | MessagePort | BroadcastChannel | WebSocket | any, options?: ConnectOptions): this;
    /**
     * Expose an object for remote invocation
     *
     * @param name - Path name for the exposed object
     * @param obj - Object to expose
     */
    expose(name: string, obj: any): this;
    /**
     * Expose multiple objects at once
     */
    exposeAll(entries: Record<string, any>): this;
    /**
     * Import a module from a remote channel
     *
     * @param url - Module URL to import
     * @param targetChannel - Target channel (defaults to first connected)
     */
    import<T = any>(url: string, targetChannel?: string): Promise<T>;
    /**
     * Invoke a method on a remote object
     *
     * @param targetChannel - Target channel name
     * @param action - Reflect action
     * @param path - Object path
     * @param args - Arguments
     */
    invoke<T = any>(targetChannel: string, action: WReflectAction, path: string[], args?: any[]): Promise<T>;
    /**
     * Get property from remote object
     */
    get<T = any>(targetChannel: string, path: string[], prop: string): Promise<T>;
    /**
     * Set property on remote object
     */
    set(targetChannel: string, path: string[], prop: string, value: any): Promise<boolean>;
    /**
     * Call method on remote object
     */
    call<T = any>(targetChannel: string, path: string[], args?: any[]): Promise<T>;
    /**
     * Construct new instance on remote
     */
    construct<T = any>(targetChannel: string, path: string[], args?: any[]): Promise<T>;
    /**
     * Create a transparent proxy to a remote channel
     *
     * All operations on the proxy are forwarded to the remote.
     *
     * @param targetChannel - Target channel name
     * @param basePath - Base path for the proxy
     */
    proxy<T = any>(targetChannel?: string, basePath?: string[]): T;
    /**
     * Create proxy for a specific exposed module on remote
     *
     * @param moduleName - Name of the exposed module
     * @param targetChannel - Target channel
     */
    remote<T = any>(moduleName: string, targetChannel?: string): T;
    /**
     * Wrap a descriptor as a proxy
     */
    wrapDescriptor(descriptor: WReflectDescriptor, targetChannel?: string): any;
    /**
     * Mirror a local object's properties to a remote context — two-way.
     *
     * WHY: a remote `set` already wakes the local reactivity. This closes the
     * loop: a LOCAL change is sent to the remote context, and the remote's
     * changes are applied here (through the reactive surface).
     *
     * INVARIANT: the binding is registered per target — an incoming
     * `remote-change` event is dispatched to the target it was bound to.
     *
     * @param target - the local object to mirror
     * @param remoteChannel - the context that mirrors the same object
     * @param options - which properties to mirror
     * @returns a disposer that stops the binding
     */
    bindRemote(target: any, remoteChannel: string, options?: {
        props?: string[] | null;
        interval?: number;
    }): () => void;
    /**
     * Subscribe to incoming messages
     */
    subscribe(handler: (msg: ChannelMessage) => void): Subscription;
    /**
     * Send a message (fire-and-forget)
     */
    next(message: ChannelMessage): void;
    /**
     * Emit an event to a channel
     */
    emit(targetChannel: string, eventType: string, data: any): void;
    /**
     * Emit connection-level signal to a specific connected channel.
     * This is the canonical notify/connect API for facade layers.
     */
    notify(targetChannel: string, payload?: Record<string, any>, type?: "notify" | "connect"): boolean;
    /** Observable: Incoming messages */
    get onMessage(): ChannelSubject<ChannelMessage<any>>;
    /** Observable: Outgoing messages */
    get onOutbound(): ChannelSubject<ChannelMessage<any>>;
    /** Observable: Incoming invocations */
    get onInvocation(): ChannelSubject<IncomingInvocation>;
    /** Observable: Outgoing responses */
    get onResponse(): ChannelSubject<InvocationResponse>;
    /** Observable: Connection events (connected/notified/disconnected) */
    get onConnection(): ChannelSubject<UnifiedConnectionEvent>;
    subscribeConnections(handler: (event: UnifiedConnectionEvent) => void): Subscription;
    queryConnections(query?: UnifiedQueryConnectionsOptions): UnifiedConnectionInfo[];
    notifyConnections(payload?: any, query?: UnifiedQueryConnectionsOptions): number;
    /** Channel name */
    get name(): string;
    /** Detected context type */
    get contextType(): ContextType;
    /** Configuration */
    get config(): Readonly<Required<UnifiedChannelConfig>>;
    /** Connected transport names */
    get connectedChannels(): string[];
    /** Exposed module names */
    get exposedModules(): string[];
    /**
     * Close all connections and cleanup
     */
    close(): void;
    private _handleIncoming;
    /**
     * Handle an incoming `event` message.
     *
     * WHY: a remote context that mirrors a local object sends its changes as
     * `event` messages with the `remote-change` type. The event is applied to
     * the bound local target, which wakes the local reactivity (object.ts
     * subscribers included).
     */
    private _handleEvent;
    private _handleResponse;
    private _handleRequest;
    private _executeAction;
    private _sendResponse;
    private _handleSignal;
    private _registerConnection;
    private _markConnectionNotified;
    private _emitConnectionSignal;
    private _sendSignalToTarget;
    private _markAllConnectionsClosed;
    private _createTransportBinding;
    private _send;
    private _getDefaultTarget;
    private _inferTargetChannel;
    private _createProxy;
    private _isWorkerContext;
}
/** Transport binding info */
export interface TransportBinding<TTransport = NativeChannelTransport> {
    target: TTransport;
    targetChannel: string;
    transportType: TransportType;
    sender: (msg: any, transfer?: Transferable[]) => void;
    cleanup?: () => void;
    postMessage: (message: any, options?: any) => void;
    addEventListener?: (type: string, listener: EventListener) => void;
    removeEventListener?: (type: string, listener: EventListener) => void;
    start?: () => void;
    close?: () => void;
}
/**
 * Create a unified channel
 *
 * @example
 * // In worker
 * const channel = createUnifiedChannel("worker");
 * channel.expose("calc", { add: (a, b) => a + b });
 *
 * // In host
 * const channel = createUnifiedChannel("host");
 * channel.connect(worker);
 * const calc = channel.proxy("worker", ["calc"]);
 * await calc.add(2, 3); // 5
 */
export declare function createUnifiedChannel(config: UnifiedChannelConfig | string): UnifiedChannel;
/**
 * Quick setup: Create channel and connect to transport
 */
export declare function setupUnifiedChannel(name: string, target: Worker | MessagePort | BroadcastChannel | WebSocket | any, options?: Partial<UnifiedChannelConfig> & ConnectOptions): UnifiedChannel;
/**
 * Create a channel pair for bidirectional communication
 */
export declare function createUnifiedChannelPair(name1: string, name2: string, options?: Partial<UnifiedChannelConfig>): {
    channel1: UnifiedChannel;
    channel2: UnifiedChannel;
    messageChannel: MessageChannel;
};
/**
 * Get or create a named channel (singleton per name)
 */
export declare function getUnifiedChannel(name: string, config?: Partial<UnifiedChannelConfig>): UnifiedChannel;
/**
 * Get all registered channel names
 */
export declare function getUnifiedChannelNames(): string[];
/**
 * Close and remove a channel from registry
 */
export declare function closeUnifiedChannel(name: string): boolean;
/**
 * Get the worker's unified channel (auto-created in worker context)
 */
export declare function getWorkerChannel(): UnifiedChannel;
/**
 * Expose an object from the worker channel
 */
export declare function exposeFromUnified(name: string, obj: any): void;
/**
 * Create a proxy to a remote channel from the worker
 */
export declare function remoteFromUnified<T = any>(moduleName: string, targetChannel?: string): T;
//# sourceMappingURL=UnifiedChannel.d.ts.map