/**
 * Channel Connection - Connection abstraction layer
 *
 * Provides connection pooling, state management, and message routing.
 */
import { ChannelSubject } from "../observable/Observable";
import type { ChannelMessage, ChannelState, ChannelMeta, Observer, Subscription, TransportType, ConnectionOptions } from "../types/Interface";
export type { TransportType, ConnectionOptions };
export interface ConnectionStats {
    messagesSent: number;
    messagesReceived: number;
    bytesTransferred: number;
    latencyMs: number;
    uptime: number;
    reconnectCount: number;
}
export declare class ChannelConnection {
    private _name;
    private _transportType;
    private _id;
    private _state;
    private _inbound;
    private _outbound;
    private _stateChanges;
    private _connectedPeers;
    private _subs;
    private _stats;
    private _startTime;
    private _pending;
    private _buffer;
    private _opts;
    constructor(_name: string, _transportType?: TransportType, options?: ConnectionOptions);
    subscribe(observer: Observer<ChannelMessage> | ((msg: ChannelMessage) => void), fromChannel?: string): Subscription;
    next(message: ChannelMessage): void;
    request<T = any>(toChannel: string, payload: any, opts?: {
        timeout?: number;
        action?: string;
        path?: string[];
    }): Promise<T>;
    respond(original: ChannelMessage, payload: any): void;
    emit(toChannel: string, eventType: string, data: any): void;
    subscribeOutbound(observer: Observer<ChannelMessage> | ((msg: ChannelMessage) => void)): Subscription;
    pushInbound(message: ChannelMessage): void;
    connect(): Promise<void>;
    disconnect(): void;
    close(): void;
    markConnected(): void;
    markDisconnected(): void;
    private _setState;
    private _flushBuffer;
    private _setupSubscriptions;
    get id(): string;
    get name(): string;
    get state(): ChannelState;
    get transportType(): TransportType;
    get stats(): ConnectionStats;
    get stateChanges(): ChannelSubject<ChannelState>;
    get connectedPeers(): string[];
    get meta(): ChannelMeta;
}
export declare class ConnectionPool {
    private _connections;
    private static _instance;
    static getInstance(): ConnectionPool;
    getOrCreate(name: string, transportType?: TransportType, options?: ConnectionOptions): ChannelConnection;
    get(name: string): ChannelConnection | undefined;
    has(name: string): boolean;
    delete(name: string): boolean;
    clear(): void;
    get size(): number;
    get names(): string[];
}
export declare const getConnectionPool: () => ConnectionPool;
export declare const getConnection: (name: string, transportType?: TransportType, options?: ConnectionOptions) => ChannelConnection;
export declare const getHostConnection: (name?: string, options?: ConnectionOptions) => ChannelConnection;
//# sourceMappingURL=Connection.d.ts.map