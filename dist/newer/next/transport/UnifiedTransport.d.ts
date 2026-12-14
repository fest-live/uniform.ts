/**
 * Unified Transport - Single entry point for all transport types
 *
 * Factory and abstraction layer that provides consistent API
 * across all supported message transports.
 */
import { ChannelSubject, type Subscription, type Observer } from "../observable/Observable";
import type { ChannelMessage, PendingRequest } from "../types/Interface";
import { detectTransportType, getTransportMeta, type TransportType } from "../../core/TransportCore";
import { SharedWorkerClient, SharedWorkerHost, type SharedWorkerOptions } from "./SharedWorkerTransport";
import { AtomicsTransport, AtomicsBuffer, AtomicsRingBuffer, createAtomicsChannelPair, type AtomicsTransportConfig } from "./AtomicsTransport";
import { RTCPeerTransport, RTCPeerManager, createBroadcastSignaling, type RTCTransportConfig } from "./RTCDataChannelTransport";
import { PortTransport, PortPool, WindowPortConnector, createChannelPair, type PortTransportConfig } from "./PortTransport";
import { TransferableStorage, MessageQueueStorage, type TransferableStorageConfig } from "../storage/TransferableStorage";
import { SocketIOObservable, type SocketIOLike, type SocketObservableOptions } from "../observable/SocketIOObservable";
import { ChromeRuntimeObservable, ChromeTabsObservable, ChromePortObservable, type ChromeObservableOptions } from "../observable/ChromeObservable";
import { ServiceWorkerHost, ServiceWorkerClient, type SWHostConfig } from "./ServiceWorkerHost";
export interface UnifiedTransportConfig {
    channelName: string;
    type?: TransportType;
    timeout?: number;
    autoConnect?: boolean;
    metadata?: Record<string, any>;
}
export interface TransportInstance {
    send(msg: ChannelMessage, transfer?: Transferable[]): void;
    request(msg: ChannelMessage): Promise<any>;
    subscribe(observer: Observer<ChannelMessage> | ((v: ChannelMessage) => void)): Subscription;
    close(): void;
    readonly type: TransportType;
    readonly channelName: string;
    readonly isReady: boolean;
}
export declare abstract class AbstractTransport implements TransportInstance {
    protected _type: TransportType;
    protected _channelName: string;
    protected _config: UnifiedTransportConfig;
    protected _subs: Set<Observer<ChannelMessage<any>>>;
    protected _pending: Map<string, PendingRequest<any>>;
    protected _state: ChannelSubject<"error" | "disconnected" | "connecting" | "connected">;
    protected _ready: boolean;
    constructor(_type: TransportType, _channelName: string, _config: UnifiedTransportConfig);
    abstract send(msg: ChannelMessage, transfer?: Transferable[]): void;
    request(msg: ChannelMessage): Promise<any>;
    subscribe(observer: Observer<ChannelMessage> | ((v: ChannelMessage) => void)): Subscription;
    protected _handleMessage(data: ChannelMessage): void;
    close(): void;
    get type(): TransportType;
    get channelName(): string;
    get isReady(): boolean;
    get state(): ChannelSubject<"error" | "disconnected" | "connecting" | "connected">;
}
export interface TransportFactoryOptions {
    worker?: {
        scriptUrl?: string | URL;
        options?: WorkerOptions;
        existing?: Worker;
    };
    sharedWorker?: {
        scriptUrl?: string | URL;
        options?: SharedWorkerOptions;
    };
    websocket?: {
        url: string;
        protocols?: string | string[];
        reconnect?: boolean;
    };
    broadcast?: {
        name?: string;
    };
    port?: {
        port?: MessagePort;
        config?: PortTransportConfig;
    };
    chrome?: {
        mode: "runtime" | "tabs" | "port" | "external";
        tabId?: number;
        portName?: string;
        options?: ChromeObservableOptions;
    };
    socketio?: {
        socket: SocketIOLike;
        options?: SocketObservableOptions;
    };
    serviceWorker?: {
        mode: "host" | "client";
        config?: SWHostConfig;
    };
    atomics?: {
        sendBuffer: SharedArrayBuffer;
        recvBuffer: SharedArrayBuffer;
        config?: AtomicsTransportConfig;
    };
    rtc?: {
        mode: "peer" | "manager";
        config?: RTCTransportConfig;
    };
}
/**
 * Create transport instance based on options
 */
export declare function createTransport(channelName: string, options?: TransportFactoryOptions, config?: Partial<UnifiedTransportConfig>): TransportInstance;
declare class TransportRegistry {
    private _transports;
    register(name: string, transport: TransportInstance): void;
    get(name: string): TransportInstance | undefined;
    getOrCreate(name: string, options?: TransportFactoryOptions, config?: Partial<UnifiedTransportConfig>): TransportInstance;
    remove(name: string): void;
    closeAll(): void;
    list(): string[];
    get size(): number;
}
export declare function getTransportRegistry(): TransportRegistry;
export declare const UnifiedTransportFactory: {
    create: typeof createTransport;
    registry: typeof getTransportRegistry;
    fromWorker: (worker: Worker, name: string, config?: Partial<UnifiedTransportConfig>) => TransportInstance;
    fromPort: (port: MessagePort, name: string, config?: Partial<UnifiedTransportConfig>) => TransportInstance;
    fromWebSocket: (url: string, name: string, config?: Partial<UnifiedTransportConfig>) => TransportInstance;
    fromBroadcast: (name: string, config?: Partial<UnifiedTransportConfig>) => TransportInstance;
    sharedWorker: {
        client: (url: string | URL, name: string, opts?: SharedWorkerOptions) => SharedWorkerClient;
        host: (name: string) => SharedWorkerHost;
    };
    atomics: {
        create: (name: string, send: SharedArrayBuffer, recv: SharedArrayBuffer, config?: AtomicsTransportConfig) => AtomicsTransport;
        createPair: typeof createAtomicsChannelPair;
        buffer: (size?: number) => AtomicsBuffer;
        ringBuffer: () => AtomicsRingBuffer;
    };
    rtc: {
        peer: (name: string, config?: RTCTransportConfig) => RTCPeerTransport;
        manager: (name: string, config?: RTCTransportConfig) => RTCPeerManager;
        signaling: typeof createBroadcastSignaling;
    };
    port: {
        create: (port: MessagePort, name: string, config?: PortTransportConfig) => PortTransport;
        createPair: typeof createChannelPair;
        pool: (config?: PortTransportConfig) => PortPool;
        windowConnector: (target: Window, name: string) => WindowPortConnector;
    };
    storage: {
        create: <T>(config: TransferableStorageConfig) => TransferableStorage<T>;
        messageQueue: (dbName?: string) => MessageQueueStorage;
    };
    serviceWorker: {
        host: (config: SWHostConfig) => ServiceWorkerHost;
        client: (name: string) => ServiceWorkerClient;
    };
    socketio: (socket: SocketIOLike, name: string, opts?: SocketObservableOptions) => SocketIOObservable;
    chrome: {
        runtime: (opts?: ChromeObservableOptions) => ChromeRuntimeObservable;
        tabs: (tabId?: number, opts?: ChromeObservableOptions) => ChromeTabsObservable;
        port: (name: string, tabId?: number) => ChromePortObservable;
    };
    detect: typeof detectTransportType;
    meta: typeof getTransportMeta;
};
export default UnifiedTransportFactory;
//# sourceMappingURL=UnifiedTransport.d.ts.map