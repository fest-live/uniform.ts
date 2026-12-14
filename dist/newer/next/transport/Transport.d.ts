/**
 * Transport Adapters - Unified transport implementations
 *
 * Uses core/TransportCore for consistent send/listen patterns.
 * Supports observing incoming channel connections.
 */
import type { ChannelMessage, Subscription, Observer, TransportType, ConnectionOptions } from "../types/Interface";
import { ChannelSubject, type Subscribable } from "../observable/Observable";
/** Incoming channel connection event */
export interface TransportIncomingConnection {
    /** Connection ID */
    id: string;
    /** Channel name being requested */
    channel: string;
    /** Sender identifier */
    sender: string;
    /** Transport type */
    transportType: TransportType;
    /** MessagePort if applicable */
    port?: MessagePort;
    /** Original message data */
    data?: any;
    /** Timestamp */
    timestamp: number;
}
/** Connection accepted callback */
export type AcceptConnectionCallback = (connection: TransportIncomingConnection) => boolean | Promise<boolean>;
export declare abstract class TransportAdapter {
    protected _channelName: string;
    protected _transportType: TransportType;
    protected _options: ConnectionOptions;
    protected _subscriptions: Subscription[];
    protected _isAttached: boolean;
    protected _inbound: ChannelSubject<ChannelMessage<any>>;
    protected _outbound: ChannelSubject<ChannelMessage<any>>;
    protected _incomingConnections: ChannelSubject<TransportIncomingConnection>;
    protected _acceptCallback: AcceptConnectionCallback | null;
    constructor(_channelName: string, _transportType: TransportType, _options?: ConnectionOptions);
    abstract attach(): void;
    detach(): void;
    /** Subscribe to incoming messages */
    subscribe(observer: Observer<ChannelMessage> | ((v: ChannelMessage) => void)): Subscription;
    /** Send message */
    send(msg: ChannelMessage, transfer?: Transferable[]): void;
    /**
     * Observable: Incoming connection requests
     */
    get onIncomingConnection(): Subscribable<TransportIncomingConnection>;
    /**
     * Subscribe to incoming connection requests
     */
    subscribeIncoming(handler: (conn: TransportIncomingConnection) => void): Subscription;
    /**
     * Set callback to auto-accept/reject connections
     */
    setAcceptCallback(callback: AcceptConnectionCallback | null): void;
    /**
     * Emit incoming connection event
     * Called by subclasses when a new connection request is detected
     */
    protected _emitIncomingConnection(connection: TransportIncomingConnection): void;
    /**
     * Check if connection should be accepted (via callback)
     */
    protected _shouldAcceptConnection(connection: TransportIncomingConnection): Promise<boolean>;
    get channelName(): string;
    get isAttached(): boolean;
    get inbound(): Subscribable<ChannelMessage>;
    get outbound(): Subscribable<ChannelMessage>;
}
export declare class WorkerTransport extends TransportAdapter {
    private _workerSource;
    private _worker;
    private _cleanup;
    private _ownWorker;
    constructor(channelName: string, _workerSource: Worker | URL | string | (() => Worker), options?: ConnectionOptions);
    attach(): void;
    detach(): void;
    /**
     * Request a new channel in the worker
     */
    requestChannel(channel: string, sender: string, options?: ConnectionOptions, port?: MessagePort): void;
    /**
     * Connect to an existing channel in the worker
     */
    connectChannel(channel: string, sender: string, port?: MessagePort, options?: ConnectionOptions): void;
    /**
     * List all channels in the worker
     */
    listChannels(): Promise<string[]>;
    private _handleIncoming;
    private _resolveWorker;
    get worker(): Worker | null;
}
export declare class MessagePortTransport extends TransportAdapter {
    private _port;
    private _cleanup;
    constructor(channelName: string, _port: MessagePort, options?: ConnectionOptions);
    attach(): void;
    detach(): void;
    get port(): MessagePort;
}
export declare class BroadcastChannelTransport extends TransportAdapter {
    private _bcName?;
    private _channel;
    private _cleanup;
    private _connectedPeers;
    constructor(channelName: string, _bcName?: string | undefined, options?: ConnectionOptions);
    attach(): void;
    private _handleIncoming;
    private _announcePresence;
    /**
     * Get connected peers
     */
    get connectedPeers(): string[];
    detach(): void;
}
export declare class WebSocketTransport extends TransportAdapter {
    private _url;
    private _protocols?;
    private _ws;
    private _cleanup;
    private _pending;
    private _state;
    private _connectedChannels;
    constructor(channelName: string, _url: string | URL, _protocols?: string | string[] | undefined, options?: ConnectionOptions);
    attach(): void;
    private _handleIncoming;
    /**
     * Join/subscribe to a channel on the server
     */
    joinChannel(channel: string): void;
    /**
     * Leave/unsubscribe from a channel
     */
    leaveChannel(channel: string): void;
    /**
     * Get connected channels
     */
    get connectedChannels(): string[];
    detach(): void;
    get ws(): WebSocket | null;
    get state(): Subscribable<string>;
}
export declare class ChromeRuntimeTransport extends TransportAdapter {
    private _cleanup;
    constructor(channelName: string, options?: ConnectionOptions);
    attach(): void;
    detach(): void;
}
export declare class ChromeTabsTransport extends TransportAdapter {
    private _tabId?;
    private _cleanup;
    constructor(channelName: string, _tabId?: number | undefined, options?: ConnectionOptions);
    attach(): void;
    detach(): void;
    setTabId(tabId: number): void;
}
export declare class ChromePortTransport extends TransportAdapter {
    private _portName;
    private _tabId?;
    private _cleanup;
    private _port;
    constructor(channelName: string, _portName: string, _tabId?: number | undefined, options?: ConnectionOptions);
    attach(): void;
    detach(): void;
}
export declare class ChromeExternalTransport extends TransportAdapter {
    private _externalId;
    private _cleanup;
    constructor(channelName: string, _externalId: string, options?: ConnectionOptions);
    attach(): void;
    detach(): void;
}
export declare class ServiceWorkerTransport extends TransportAdapter {
    private _isHost;
    private _cleanup;
    constructor(channelName: string, _isHost?: boolean, options?: ConnectionOptions);
    attach(): void;
    detach(): void;
}
export declare class SelfTransport extends TransportAdapter {
    private _cleanup;
    constructor(channelName: string, options?: ConnectionOptions);
    attach(): void;
    private _handleIncoming;
    /**
     * Notify sender that channel was created
     */
    notifyChannelCreated(channel: string, sender: string, reqId?: string): void;
    detach(): void;
}
export declare const TransportFactory: {
    worker: (name: string, source: Worker | URL | string | (() => Worker), opts?: ConnectionOptions) => WorkerTransport;
    messagePort: (name: string, port: MessagePort, opts?: ConnectionOptions) => MessagePortTransport;
    broadcast: (name: string, bcName?: string, opts?: ConnectionOptions) => BroadcastChannelTransport;
    websocket: (name: string, url: string | URL, protocols?: string | string[], opts?: ConnectionOptions) => WebSocketTransport;
    chromeRuntime: (name: string, opts?: ConnectionOptions) => ChromeRuntimeTransport;
    chromeTabs: (name: string, tabId?: number, opts?: ConnectionOptions) => ChromeTabsTransport;
    chromePort: (name: string, portName: string, tabId?: number, opts?: ConnectionOptions) => ChromePortTransport;
    chromeExternal: (name: string, externalId: string, opts?: ConnectionOptions) => ChromeExternalTransport;
    serviceWorker: (name: string, isHost?: boolean, opts?: ConnectionOptions) => ServiceWorkerTransport;
    self: (name: string, opts?: ConnectionOptions) => SelfTransport;
};
/**
 * Create a connection observer that aggregates incoming connections
 * from multiple transports
 */
export declare function createConnectionObserver(transports: TransportAdapter[]): {
    subscribe: (handler: (conn: TransportIncomingConnection) => void) => Subscription;
    getConnections: () => TransportIncomingConnection[];
};
export type { TransportType, ConnectionOptions } from "../types/Interface";
export type { TransportTarget } from "../../core/TransportCore";
//# sourceMappingURL=Transport.d.ts.map