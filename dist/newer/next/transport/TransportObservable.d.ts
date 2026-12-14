/**
 * Transport Observable - Observable wrappers for transports
 *
 * Direct Observable wrapper:
 * - next() → postMessage/send
 * - subscribe() → addEventListener
 */
import type { ChannelMessage, Observer, Subscription, Subscribable } from "../types/Interface";
export declare abstract class TransportObservable<T = ChannelMessage> implements Subscribable<T> {
    protected _subs: Set<Observer<T>>;
    protected _listening: boolean;
    protected _cleanup: (() => void) | null;
    abstract next(value: T, transfer?: Transferable[]): void;
    subscribe(observerOrNext: Observer<T> | ((v: T) => void)): Subscription;
    protected abstract _activate(): void;
    protected _deactivate(): void;
    protected _dispatch(value: T): void;
    protected _error(err: Error): void;
    protected _complete(): void;
    close(): void;
    get subscriberCount(): number;
    get isListening(): boolean;
}
/** Worker Observable */
export declare class WorkerObservable extends TransportObservable<ChannelMessage> {
    private _worker;
    private _send;
    constructor(_worker: Worker);
    next(value: ChannelMessage, transfer?: Transferable[]): void;
    protected _activate(): void;
    terminate(): void;
    get worker(): Worker;
}
/** MessagePort Observable */
export declare class MessagePortObservable extends TransportObservable<ChannelMessage> {
    private _port;
    private _send;
    constructor(_port: MessagePort);
    next(value: ChannelMessage, transfer?: Transferable[]): void;
    protected _activate(): void;
    get port(): MessagePort;
}
/** BroadcastChannel Observable */
export declare class BroadcastChannelObservable extends TransportObservable<ChannelMessage> {
    private _name;
    private _channel;
    private _send;
    constructor(_name: string);
    next(value: ChannelMessage): void;
    protected _activate(): void;
    close(): void;
}
/** WebSocket Observable */
export declare class WebSocketObservable extends TransportObservable<ChannelMessage> {
    private _url;
    private _protocols?;
    private _ws;
    private _pending;
    private _state;
    constructor(_url: string | URL, _protocols?: string | string[] | undefined);
    connect(): void;
    next(value: ChannelMessage): void;
    protected _activate(): void;
    close(code?: number, reason?: string): void;
    get state(): Subscribable<string>;
    get isOpen(): boolean;
}
/** Chrome Runtime Observable */
export declare class ChromeRuntimeObservable extends TransportObservable<ChannelMessage> {
    private _send;
    next(value: ChannelMessage): void;
    protected _activate(): void;
}
/** Chrome Tabs Observable */
export declare class ChromeTabsObservable extends TransportObservable<ChannelMessage> {
    private _tabId?;
    constructor(_tabId?: number | undefined);
    setTabId(id: number): void;
    next(value: ChannelMessage): void;
    protected _activate(): void;
}
/** Chrome Port Observable */
export declare class ChromePortObservable extends TransportObservable<ChannelMessage> {
    private _portName;
    private _tabId?;
    private _send;
    constructor(_portName: string, _tabId?: number | undefined);
    next(value: ChannelMessage): void;
    protected _activate(): void;
}
/** ServiceWorker Client Observable */
export declare class ServiceWorkerClientObservable extends TransportObservable<ChannelMessage> {
    private _send;
    next(value: ChannelMessage, transfer?: Transferable[]): void;
    protected _activate(): void;
}
/** ServiceWorker Host Observable */
export declare class ServiceWorkerHostObservable extends TransportObservable<ChannelMessage & {
    _clientId?: string;
}> {
    private _send;
    next(value: ChannelMessage & {
        _clientId?: string;
    }, transfer?: Transferable[]): void;
    protected _activate(): void;
}
/** Self Observable (inside worker) */
export declare class SelfObservable extends TransportObservable<ChannelMessage> {
    private _send;
    next(value: ChannelMessage, transfer?: Transferable[]): void;
    protected _activate(): void;
}
export declare const TransportObservableFactory: {
    worker: (w: Worker) => WorkerObservable;
    workerFromUrl: (url: string | URL, opts?: WorkerOptions) => WorkerObservable;
    messagePort: (p: MessagePort) => MessagePortObservable;
    messageChannel: () => {
        port1: MessagePortObservable;
        port2: MessagePortObservable;
    };
    broadcast: (name: string) => BroadcastChannelObservable;
    websocket: (url: string | URL, protocols?: string | string[]) => WebSocketObservable;
    chromeRuntime: () => ChromeRuntimeObservable;
    chromeTabs: (tabId?: number) => ChromeTabsObservable;
    chromePort: (portName: string, tabId?: number) => ChromePortObservable;
    serviceWorkerClient: () => ServiceWorkerClientObservable;
    serviceWorkerHost: () => ServiceWorkerHostObservable;
    self: () => SelfObservable;
};
export declare function createBidirectionalChannel<T = ChannelMessage>(outbound: TransportObservable<T>, inbound: TransportObservable<T>): {
    send: (v: T, t?: Transferable[]) => void;
    subscribe: (h: (v: T) => void) => Subscription;
    close: () => void;
};
//# sourceMappingURL=TransportObservable.d.ts.map