/**
 * MessagePort/MessageChannel Enhanced Transport
 *
 * Advanced port-based communication with:
 * - MessageChannel pair creation
 * - Port pooling and management
 * - Cross-context transfer (iframe, worker, window)
 * - Automatic reconnection
 * - Request/response with timeout
 */
import { ChannelSubject, type Subscription, type Observer } from "../observable/Observable";
import type { ChannelMessage } from "../types/Interface";
export interface PortMessage<T = any> extends ChannelMessage {
    portId?: string;
    sourceContext?: "main" | "worker" | "iframe" | "window";
}
export interface PortTransportConfig {
    autoStart?: boolean;
    timeout?: number;
    retryOnError?: boolean;
    maxRetries?: number;
    keepAlive?: boolean;
    keepAliveInterval?: number;
}
export interface PortPair {
    local: MessagePort;
    remote: MessagePort;
}
export declare class PortTransport {
    private _channelName;
    private _config;
    private _port;
    private _subs;
    private _pending;
    private _listening;
    private _cleanup;
    private _portId;
    private _state;
    private _keepAliveTimer;
    constructor(port: MessagePort, _channelName: string, _config?: PortTransportConfig);
    private _setupPort;
    start(): void;
    send(msg: PortMessage, transfer?: Transferable[]): void;
    request(msg: Omit<PortMessage, "reqId"> & {
        reqId?: string;
    }): Promise<any>;
    subscribe(observer: Observer<PortMessage> | ((v: PortMessage) => void)): Subscription;
    private _startKeepAlive;
    close(): void;
    get port(): MessagePort;
    get portId(): string;
    get isListening(): boolean;
    get state(): ChannelSubject<"error" | "closed" | "ready">;
    get channelName(): string;
}
export interface ChannelPairResult {
    local: PortTransport;
    remote: MessagePort;
    transfer(): MessagePort;
}
/**
 * Create a MessageChannel pair with configured local transport
 */
export declare function createChannelPair(channelName: string, config?: PortTransportConfig): ChannelPairResult;
/**
 * Create transport from remote port
 */
export declare function createFromPort(port: MessagePort, channelName: string, config?: PortTransportConfig): PortTransport;
export declare class PortPool {
    private _defaultConfig;
    private _channels;
    private _mainPort;
    private _subs;
    constructor(_defaultConfig?: PortTransportConfig);
    /**
     * Create new channel in pool
     */
    create(channelName: string, config?: PortTransportConfig): ChannelPairResult;
    /**
     * Add existing port to pool
     */
    add(channelName: string, port: MessagePort, config?: PortTransportConfig): PortTransport;
    /**
     * Get channel by name
     */
    get(channelName: string): PortTransport | undefined;
    /**
     * Send to specific channel
     */
    send(channelName: string, msg: PortMessage, transfer?: Transferable[]): void;
    /**
     * Broadcast to all channels
     */
    broadcast(msg: PortMessage, transfer?: Transferable[]): void;
    /**
     * Request on specific channel
     */
    request(channelName: string, msg: PortMessage): Promise<any>;
    /**
     * Subscribe to all channels
     */
    subscribe(observer: Observer<PortMessage> | ((v: PortMessage) => void)): Subscription;
    /**
     * Remove channel
     */
    remove(channelName: string): void;
    /**
     * Close all channels
     */
    close(): void;
    get channelNames(): string[];
    get size(): number;
}
export interface WindowPortConnectorConfig extends PortTransportConfig {
    targetOrigin?: string;
    handshakeTimeout?: number;
}
/**
 * Connect to window/iframe via MessageChannel
 */
export declare class WindowPortConnector {
    private _target;
    private _channelName;
    private _config;
    private _transport;
    private _state;
    private _handshakeComplete;
    constructor(_target: Window, _channelName: string, _config?: WindowPortConnectorConfig);
    /**
     * Initiate connection to target window
     */
    connect(): Promise<PortTransport>;
    /**
     * Listen for incoming connections (target side)
     */
    static listen(channelName: string, handler: (transport: PortTransport) => void, config?: WindowPortConnectorConfig): () => void;
    disconnect(): void;
    get isConnected(): boolean;
    get state(): ChannelSubject<"error" | "disconnected" | "connecting" | "connected">;
    get transport(): PortTransport | null;
}
import { type ProxyMethods } from "../proxy/Proxy";
export type { ProxyMethods };
/**
 * Create proxy for remote object over PortTransport
 *
 * Uses unified Proxy module for consistent behavior.
 */
export declare function createPortProxy<T extends object>(transport: PortTransport, targetPath?: string[]): ProxyMethods<T>;
/**
 * Expose object methods over PortTransport
 *
 * Uses unified Proxy module's expose handler.
 */
export declare function exposeOverPort<T extends object>(transport: PortTransport, target: T): Subscription;
export declare const PortTransportFactory: {
    create: (port: MessagePort, name: string, config?: PortTransportConfig) => PortTransport;
    createPair: (name: string, config?: PortTransportConfig) => ChannelPairResult;
    createPool: (config?: PortTransportConfig) => PortPool;
    createWindowConnector: (target: Window, name: string, config?: WindowPortConnectorConfig) => WindowPortConnector;
    listen: typeof WindowPortConnector.listen;
    createProxy: typeof createPortProxy;
    expose: typeof exposeOverPort;
};
//# sourceMappingURL=PortTransport.d.ts.map