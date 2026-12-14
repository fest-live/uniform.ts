/**
 * Native Observable - Re-exports from Observable.ts
 *
 * @deprecated Import directly from "./Observable" instead.
 * This file is kept for backward compatibility.
 */
export { Observable, Observable as ChannelNativeObservable, ChannelSubject, ChannelObservable, type Observer, type Subscription, type Subscriber, type ChannelMessage, makeWorkerInvoker, makeMessagePortInvoker, makeBroadcastInvoker, makeWebSocketInvoker, makeChromeRuntimeInvoker, makeServiceWorkerClientInvoker, makeServiceWorkerHostInvoker, makeSelfInvoker, createInvokerObservable, createReflectHandler, createReflectHandler as createRequestHandler, createBidirectionalChannel, createBidirectionalChannel as createBidirectionalChannelNative, type BidirectionalChannel, when, filter, map, take, takeUntil, ObservableFactory } from "./Observable";
import type { Subscription as ISubscription, InvokerHandler, ResponderFn, TransportType } from "../types/Interface";
export type { InvokerHandler, ResponderFn, TransportType };
export declare class ChannelSubscription implements ISubscription {
    private _unsubscribe;
    private _closed;
    constructor(_unsubscribe: () => void);
    get closed(): boolean;
    unsubscribe(): void;
}
export declare function createSimpleRequestHandler(channelName: string, handlers: Record<string, (args: any[], data: any) => any | Promise<any>>): InvokerHandler<any>;
export declare function createChannelObservable(transport: string, target?: Worker | MessagePort | string | URL | null, options?: {
    protocols?: string | string[];
    handler?: InvokerHandler<any>;
}): import("./Observable").Observable<import("./Observable").ChannelMessage<any>> | import("./Observable").ChannelObservable;
//# sourceMappingURL=NativeObservable.d.ts.map