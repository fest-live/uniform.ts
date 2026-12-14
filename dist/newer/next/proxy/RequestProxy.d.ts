/**
 * Request Proxy - Re-exports from Unified Proxy Module
 *
 * @deprecated Use Proxy.ts directly for new code.
 * This file is kept for backward compatibility.
 */
import { WReflectAction, type WReflectDescriptor } from "../types/Interface";
import type { ChannelMessage, ChannelObservable } from "../observable/Observable";
import { UnifiedChannel } from "../channel/UnifiedChannel";
export { type ProxyInvoker, type ProxyDescriptor, type ProxyConfig, type ProxyMethods, type RemoteProxy, type ExposeHandler, type ProxySender, PROXY_MARKER, PROXY_INTERNALS, RemoteProxyHandler, DispatchProxyHandler, ProxyBuilder, createRemoteProxy, wrapDescriptor, isRemoteProxy, getProxyDescriptor, getProxyInternals, createExposeHandler, createSenderProxy, proxyBuilder, RequestProxyHandler, makeProxy, makeRequestProxy } from "./Proxy";
export type { ChannelMessage };
export interface ChannelSender<T = ChannelMessage> {
    next(message: T, transfer?: Transferable[]): void;
    request?(message: T): Promise<any>;
}
/**
 * @deprecated Use createRemoteProxy from Proxy.ts instead
 */
export declare class RequestProxyHandlerV2 {
    hostChannelInstance: any;
    options: any;
    private _channel;
    constructor(hostChannelInstance?: any, options?: any);
    dispatch(action: WReflectAction, args: any[]): Promise<any>;
}
/**
 * @deprecated Use createRemoteProxy from Proxy.ts instead
 */
export declare class ObservableRequestProxyHandler extends RequestProxyHandlerV2 {
}
/**
 * @deprecated Use UnifiedChannel.proxy() instead
 */
export declare const wrapChannel: (connectChannel: string, host?: any) => any;
/**
 * @deprecated Use UnifiedChannel.proxy() instead
 */
export declare const wrapObservableChannel: (channelObs: ChannelObservable, connectChannel: string, options?: any) => any;
/**
 * @deprecated Use UnifiedChannel.wrapDescriptor() instead
 */
export declare const makeObservableRequestProxy: (descriptor: WReflectDescriptor, channelObs: ChannelObservable, options?: any) => any;
/**
 * @deprecated Use createUnifiedChannel instead
 */
export declare function createObservableChannel(transport: Worker | MessagePort | BroadcastChannel | WebSocket | "chrome-runtime" | "service-worker-client" | "self", channelName: string): {
    observable: UnifiedChannel;
    wrap: (connectChannel: string, opts?: any) => any;
    subscribe: (obs: any) => import("../..").Subscription;
    send: (msg: any) => void;
    request: (msg: any) => Promise<any>;
};
//# sourceMappingURL=RequestProxy.d.ts.map