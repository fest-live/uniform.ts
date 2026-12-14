/**
 * Observable Core - Unified WICG-aligned Observable implementation
 *
 * Single source of truth for all Observable primitives.
 * Reference: https://github.com/WICG/observable
 */
import { type TransportTarget } from "../../core/TransportCore";
import type { Observer, Subscription, Subscribable, Subscriber, Producer, ChannelMessage, InvokerHandler } from "../types/Interface";
export type { Observer, Subscription, Subscribable, Subscriber, Producer, ChannelMessage };
/**
 * Core Observable with producer function
 */
export declare class Observable<T = any> implements Subscribable<T> {
    private _producer;
    constructor(_producer: Producer<T>);
    subscribe(observerOrNext?: Observer<T> | ((v: T) => void), opts?: {
        signal?: AbortSignal;
    }): Subscription;
    pipe<R>(...ops: Array<(s: Observable<any>) => Observable<R>>): Observable<R>;
}
export interface SubjectOptions {
    bufferSize?: number;
    replayOnSubscribe?: boolean;
}
/**
 * Subject - Observable that can be pushed to
 */
export declare class ChannelSubject<T = any> implements Subscribable<T> {
    protected _subs: Set<Observer<T>>;
    private _buffer;
    private _maxBuffer;
    private _replay;
    constructor(options?: SubjectOptions);
    next(value: T): void;
    error(err: Error): void;
    complete(): void;
    subscribe(observerOrNext: Observer<T> | ((v: T) => void)): Subscription;
    getValue(): T | undefined;
    getBuffer(): T[];
    get subscriberCount(): number;
}
export declare class ReplayChannelSubject<T = any> extends ChannelSubject<T> {
    constructor(bufferSize?: number);
}
/**
 * Channel Observable with bidirectional communication
 */
export declare class ChannelObservable implements Subscribable<ChannelMessage> {
    private _transport;
    private _channelName;
    private _send;
    private _pending;
    private _subs;
    private _cleanup;
    private _listening;
    constructor(_transport: TransportTarget, _channelName: string);
    next(msg: ChannelMessage, transfer?: Transferable[]): void;
    subscribe(observer: Observer<ChannelMessage> | ((v: ChannelMessage) => void)): Subscription;
    request(msg: Omit<ChannelMessage, "reqId"> & {
        reqId?: string;
    }): Promise<any>;
    private _handle;
    private _activate;
    private _deactivate;
    close(): void;
    get channelName(): string;
    get isListening(): boolean;
}
export declare function createInvokerObservable(transport: TransportTarget, channelName: string, handler?: InvokerHandler<ChannelMessage>): Observable<ChannelMessage>;
export declare function createReflectHandler(channelName: string): InvokerHandler<ChannelMessage>;
export declare class MessageObservable extends ChannelSubject<ChannelMessage> {
    constructor(source: Subscribable<ChannelMessage>, messageType?: string);
}
export declare const filter: <T>(pred: (v: T) => boolean) => (src: Subscribable<T>) => Observable<T>;
export declare const map: <T, R>(fn: (v: T) => R) => (src: Subscribable<T>) => Observable<R>;
export declare const take: <T>(n: number) => (src: Subscribable<T>) => Observable<T>;
export declare const takeUntil: <T>(signal: Subscribable<any>) => (src: Subscribable<T>) => Observable<T>;
export declare const debounce: <T>(ms: number) => (src: Subscribable<T>) => Observable<T>;
export declare const throttle: <T>(ms: number) => (src: Subscribable<T>) => Observable<T>;
export declare const fromEvent: <K extends keyof HTMLElementEventMap>(target: EventTarget, event: K) => Observable<HTMLElementEventMap[K]>;
export declare const fromPromise: <T>(promise: Promise<T>) => Observable<T>;
export declare const delay: <T>(value: T, ms: number) => Observable<T>;
export declare const interval: (ms: number) => Observable<number>;
export declare const merge: <T>(...sources: Subscribable<T>[]) => Observable<T>;
export declare const createMessageId: () => string;
export declare const makeWorkerInvoker: (worker: Worker, handler?: InvokerHandler<ChannelMessage>) => (subscriber: Subscriber<ChannelMessage>) => () => void;
export declare const makeMessagePortInvoker: (port: MessagePort, handler?: InvokerHandler<ChannelMessage>) => (subscriber: Subscriber<ChannelMessage>) => () => void;
export declare const makeBroadcastInvoker: (name: string, handler?: InvokerHandler<ChannelMessage>) => (subscriber: Subscriber<ChannelMessage>) => () => void;
export declare const makeWebSocketInvoker: (url: string | URL, protocols?: string | string[], handler?: InvokerHandler<ChannelMessage>) => (subscriber: Subscriber<ChannelMessage>) => () => void;
export declare const makeChromeRuntimeInvoker: (handler?: InvokerHandler<ChannelMessage>) => (subscriber: Subscriber<ChannelMessage>) => () => void;
export declare const makeServiceWorkerClientInvoker: (handler?: InvokerHandler<ChannelMessage>) => (subscriber: Subscriber<ChannelMessage>) => () => void;
export declare const makeServiceWorkerHostInvoker: (handler?: InvokerHandler<ChannelMessage>) => (subscriber: Subscriber<ChannelMessage>) => () => void;
export declare const makeSelfInvoker: (handler?: InvokerHandler<ChannelMessage>) => (subscriber: Subscriber<ChannelMessage>) => () => void;
export interface BidirectionalChannel<T = ChannelMessage> {
    inbound: Observable<T>;
    outbound: {
        next(value: T, transfer?: Transferable[]): void;
    };
    subscribe(observer: Observer<T>): Subscription;
    send(value: T, transfer?: Transferable[]): void;
}
export declare function createBidirectionalChannel(transport: TransportTarget, channelName: string, handler?: InvokerHandler<ChannelMessage>): BidirectionalChannel<ChannelMessage>;
export declare function when<K extends keyof HTMLElementEventMap>(target: EventTarget, eventName: K): Observable<HTMLElementEventMap[K]>;
export declare function when(target: EventTarget, eventName: string): Observable<Event>;
export declare const ObservableFactory: {
    channel: (transport: TransportTarget, name: string) => ChannelObservable;
    invoker: (transport: TransportTarget, name: string, handler?: InvokerHandler<ChannelMessage>) => Observable<ChannelMessage<any>>;
    handler: (transport: TransportTarget, name: string) => Observable<ChannelMessage<any>>;
    bidirectional: typeof createBidirectionalChannel;
    fromEvent: <K extends keyof HTMLElementEventMap>(target: EventTarget, event: K) => Observable<HTMLElementEventMap[K]>;
    fromPromise: <T>(promise: Promise<T>) => Observable<T>;
    delay: <T>(value: T, ms: number) => Observable<T>;
    interval: (ms: number) => Observable<number>;
    merge: <T>(...sources: Subscribable<T>[]) => Observable<T>;
    when: typeof when;
};
//# sourceMappingURL=Observable.d.ts.map