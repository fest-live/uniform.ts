/**
 * SharedWorker Transport
 *
 * Enables shared worker communication across multiple tabs/windows.
 * SharedWorker provides a shared context that persists across all
 * connected browsing contexts.
 */
import { ChannelSubject, type Subscription, type Observer } from "../observable/Observable";
import type { ChannelMessage } from "../types/Interface";
export interface SharedWorkerMessage<T = any> extends ChannelMessage {
    portId?: string;
    broadcast?: boolean;
}
export interface SharedWorkerOptions {
    name?: string;
    credentials?: RequestCredentials;
    type?: WorkerType;
    autoConnect?: boolean;
}
export interface SharedWorkerPortInfo {
    id: string;
    connectedAt: number;
    lastSeen: number;
    metadata?: Record<string, any>;
}
/**
 * SharedWorker client - connects to a shared worker from page/tab
 */
export declare class SharedWorkerClient {
    private _scriptUrl;
    private _channelName;
    private _options;
    private _worker;
    private _port;
    private _subs;
    private _pending;
    private _listening;
    private _cleanup;
    private _portId;
    private _state;
    constructor(_scriptUrl: string | URL, _channelName: string, _options?: SharedWorkerOptions);
    connect(): void;
    send(msg: SharedWorkerMessage, transfer?: Transferable[]): void;
    request(msg: Omit<SharedWorkerMessage, "reqId"> & {
        reqId?: string;
    }): Promise<any>;
    broadcast(msg: SharedWorkerMessage, transfer?: Transferable[]): void;
    subscribe(observer: Observer<SharedWorkerMessage> | ((v: SharedWorkerMessage) => void)): Subscription;
    private _setupListeners;
    private _activate;
    private _deactivate;
    disconnect(): void;
    close(): void;
    get port(): MessagePort | null;
    get portId(): string;
    get isConnected(): boolean;
    get state(): ChannelSubject<"error" | "connected" | "disconnected" | "connecting">;
    get channelName(): string;
}
/**
 * SharedWorker host - runs inside the shared worker context
 */
export declare class SharedWorkerHost {
    private _channelName;
    private _ports;
    private _subs;
    private _state;
    constructor(_channelName: string);
    private _setupGlobalHandler;
    private _registerPort;
    private _unregisterPort;
    send(portId: string, msg: SharedWorkerMessage, transfer?: Transferable[]): void;
    broadcast(msg: SharedWorkerMessage, excludePortId?: string): void;
    respond(msg: SharedWorkerMessage, result: any, transfer?: Transferable[]): void;
    subscribe(observer: Observer<SharedWorkerMessage> | ((v: SharedWorkerMessage) => void)): Subscription;
    getPorts(): Map<string, SharedWorkerPortInfo>;
    get portCount(): number;
    get state(): ChannelSubject<"error" | "ready">;
    get channelName(): string;
}
export declare function createSharedWorkerObservable(scriptUrl: string | URL, channelName: string, options?: SharedWorkerOptions): SharedWorkerClient;
export declare function createSharedWorkerHostObservable(channelName: string): SharedWorkerHost;
export declare const SharedWorkerObservableFactory: {
    client: (url: string | URL, name: string, opts?: SharedWorkerOptions) => SharedWorkerClient;
    host: (name: string) => SharedWorkerHost;
};
//# sourceMappingURL=SharedWorkerTransport.d.ts.map