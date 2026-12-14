/**
 * Uniform.ts - Unified Channel Communication Library
 *
 * Provides a unified API for cross-context communication:
 * - Workers, SharedWorkers, ServiceWorkers
 * - BroadcastChannel, MessagePort, WebSocket
 * - Chrome Extension messaging
 * - SharedArrayBuffer + Atomics
 * - WebRTC DataChannel
 */
export type { WReflectDescriptor, WReq, WResp, WError, WSuccess, Observer, Subscription, Subscribable, Subscriber, Producer, ChannelMessage, ChannelState, ChannelMeta, TransportType, TransportTarget, ConnectionOptions, ResponderFn, InvokerHandler, MessageHandler, SendFn, PendingRequest, AtomicsConfig, RTCConfig, SharedWorkerConfig, PortConfig, TransferableConfig, TransportCapabilities } from "./next/types/Interface";
export { WStatus, WType, WReflectAction } from "./next/types/Interface";
export { createTransportSender, createTransportListener, createChromeListener, createChromeTabsListener, createWebSocketTransport, createBroadcastTransport, detectTransportType, getTransportMeta, TransportCoreFactory, type TransportMeta } from "./core/TransportCore";
export { executeAction, buildResponse, handleRequest } from "./core/RequestHandler";
export { Observable, ChannelSubject, ReplayChannelSubject, ChannelObservable, MessageObservable, makeWorkerInvoker, makeMessagePortInvoker, makeBroadcastInvoker, makeWebSocketInvoker, makeChromeRuntimeInvoker, makeServiceWorkerClientInvoker, makeServiceWorkerHostInvoker, makeSelfInvoker, createInvokerObservable, createReflectHandler, createBidirectionalChannel, filter, map, take, takeUntil, debounce, throttle, fromEvent, fromPromise, delay, interval, merge, when, createMessageId, ObservableFactory, type BidirectionalChannel } from "./next/observable/Observable";
export { makeReactive, affectedBy, reactive, createReactiveSubject, onRemoteChange, notifyRemoteChange, applyRemoteChange, bindRemoteChanges, REACTIVE_HOOK, REGISTRY_HOOK, REMOTE_TRIGGER, type ReactiveCallback, type ReactiveOptions, type RemoteChange, type RemoteChangeTransport, } from "./next/observable/Reactive";
export { UnifiedChannel, createUnifiedChannel, setupUnifiedChannel, createUnifiedChannelPair, getUnifiedChannel, getUnifiedChannelNames, closeUnifiedChannel, getWorkerChannel, exposeFromUnified, remoteFromUnified, type UnifiedChannelConfig, type ConnectOptions, type UnifiedConnectionDirection, type UnifiedConnectionStatus, type UnifiedConnectionInfo, type UnifiedConnectionEvent, type UnifiedQueryConnectionsOptions } from "./next/channel/UnifiedChannel";
export { Requestor, Responder, BidirectionalInvoker, DefaultReflect, createRequestor, createResponder, createInvoker, setupInvoker, autoInvoker, detectContextType, detectTransportType as detectTransport, detectIncomingContextType, type InvokerConfig, type ReflectLike, type InvocationResponse, type ContextType, type IncomingInvocation } from "./next/proxy/Invoker";
export { ChannelContext, createChannelContext, getOrCreateContext, getContext, deleteContext, getContextNames, createChannelsInContext, importModuleInContext, getDefaultContext, addWorkerChannel, addPortChannel, addBroadcastChannel, addSelfChannelToDefault, deferChannel, initDeferredChannel, getChannelFromDefault, createDefaultChannelPair, type ChannelContextOptions, type ChannelEndpoint, type RemoteChannelInfo, type ContextConnectionDirection, type ContextConnectionStatus, type ContextConnectionInfo, type ConnectionEvent, type QueryConnectionsOptions, type DynamicTransportType, type DynamicTransportConfig } from "./next/channel/ChannelContext";
export { ChannelConnection, ConnectionPool, getConnection, getHostConnection, getConnectionPool } from "./next/channel/Connection";
export { TransportAdapter, WorkerTransport, MessagePortTransport, BroadcastChannelTransport, WebSocketTransport, ChromeRuntimeTransport, ChromeTabsTransport, ChromePortTransport, ChromeExternalTransport, ServiceWorkerTransport, SelfTransport, TransportFactory, createConnectionObserver, type TransportIncomingConnection, type AcceptConnectionCallback } from "./next/transport/Transport";
export { TransportObservable, WorkerObservable, MessagePortObservable, BroadcastChannelObservable, WebSocketObservable, ChromeRuntimeObservable as TransportChromeRuntimeObservable, ChromeTabsObservable as TransportChromeTabsObservable, ChromePortObservable as TransportChromePortObservable, ServiceWorkerClientObservable, ServiceWorkerHostObservable, SelfObservable, TransportObservableFactory, createBidirectionalChannel as createBidirectionalTransport } from "./next/transport/TransportObservable";
export { WorkerContext, getWorkerContext, initWorkerContext, onWorkerConnection, onWorkerChannelCreated, workerContext, getWorkerResponder, getWorkerInvoker, exposeFromWorker, onWorkerInvocation, createHostProxy, importInHost, type IncomingConnection, type ChannelCreatedEvent, type WorkerContextConfig } from "./next/transport/Worker";
export { ChromeRuntimeObservable, ChromeTabsObservable, ChromePortObservable, ChromeExternalObservable, ChromeObservableFactory, createChromeRequestHandler, type ChromeMessage, type PortInfo, type ChromeObservableOptions } from "./next/observable/ChromeObservable";
export { SocketIOObservable, SocketIORoomObservable, SocketIOObservableFactory, createSocketRequestHandler, createSocketObservable, type SocketIOLike, type SocketMessage, type SocketObservableOptions } from "./next/observable/SocketIOObservable";
export { SharedWorkerClient, SharedWorkerHost, createSharedWorkerObservable, createSharedWorkerHostObservable, SharedWorkerObservableFactory, type SharedWorkerMessage, type SharedWorkerOptions, type SharedWorkerPortInfo } from "./next/transport/SharedWorkerTransport";
export { AtomicsTransport, AtomicsBuffer, AtomicsRingBuffer, createAtomicsChannelPair, createWorkerAtomicsTransport, AtomicsTransportFactory, type AtomicsMessage, type AtomicsTransportConfig, type AtomicsChannelPair, type RingBufferConfig } from "./next/transport/AtomicsTransport";
export { RTCPeerTransport, RTCPeerManager, createBroadcastSignaling, RTCTransportFactory, type RTCMessage, type RTCTransportConfig, type RTCSignaling, type RTCSignalMessage, type RTCPeerInfo } from "./next/transport/RTCDataChannelTransport";
export { PortTransport, PortPool, WindowPortConnector, createChannelPair, createFromPort, createPortProxy, exposeOverPort, PortTransportFactory, type PortMessage, type PortTransportConfig, type PortPair, type WindowPortConnectorConfig, type ProxyMethods } from "./next/transport/PortTransport";
export { createTransport, getTransportRegistry, AbstractTransport, UnifiedTransportFactory, type UnifiedTransportConfig, type TransportInstance, type TransportFactoryOptions } from "./next/transport/UnifiedTransport";
export * from "./next/storage/Storage";
export * from "./next/storage/TransferableStorage";
export * from "./next/storage/Queued";
export * from "./next/storage/DataBase";
export * from "./next/transport/ServiceWorkerHost";
export * from "./messaging";
export * from "./next/utils/diagnostics";
export * from "./next/utils/Env";
export * from "./next/utils/Utils";
export * from "./next/utils/Wrappers";
export { type ProxyInvoker, type ProxyDescriptor, type ProxyConfig, type ProxyMethods as ProxyMethodsType, type RemoteProxy, type ExposeHandler, type ProxySender, PROXY_MARKER, PROXY_INTERNALS, RemoteProxyHandler, DispatchProxyHandler as DispatchHandler, ProxyBuilder, createRemoteProxy, wrapDescriptor, isRemoteProxy, getProxyDescriptor, getProxyInternals, createExposeHandler, createSenderProxy, proxyBuilder } from "./next/proxy/Proxy";
export { ChannelHandler, RemoteChannelHelper, SELF_CHANNEL, CHANNEL_MAP, RemoteChannels, initChannelHandler, loadWorker, $createOrUseExistingChannel, createHostChannel, createOrUseExistingChannel } from "./next/channel/Channels";
export { makeRequestProxy, makeObservableRequestProxy, wrapChannel, wrapObservableChannel, createObservableChannel, DispatchProxyHandler } from "./next/proxy/RequestProxy";
export { makeChannelMessageHandler, ObservableRequestDispatcher, ChannelMessageObservable, createChannelRequestHandler } from "./next/channel/ChannelMessageHandler";
export { ChannelHandler as ObservableChannelHandler } from "./next/channel/Channels";
export { Observable as ChannelNativeObservable } from "./next/observable/Observable";
import { createChannelContext, getOrCreateContext, createChannelsInContext, importModuleInContext } from "./next/channel/ChannelContext";
import type { WorkerChannel } from "./next/storage/Queued";
export interface BroadcastLike {
    addEventListener: (type: "message" | "error", listener: (...args: any[]) => any) => void;
    removeEventListener?: (type: "message" | "error", listener: (...args: any[]) => any) => void;
    postMessage: (message: any, transfer?: any) => void;
    close?: () => void;
    start?: () => void;
}
/** Sync with a remote channel */
export declare const sync: (channel: string, options?: any, broadcast?: BroadcastLike | Worker | BroadcastChannel | MessagePort | null) => Promise<import(".").ChannelHandler | import(".").RemoteChannelHelper | null>;
/** Import a module in a remote channel */
export declare const importModuleInChannel: (channel: string, url: string, options?: any, broadcast?: BroadcastLike | Worker | BroadcastChannel | MessagePort | null) => Promise<any>;
/** Create a new isolated channel context */
export declare const createContext: typeof createChannelContext;
/** Get or create a shared context by name */
export declare const getSharedContext: typeof getOrCreateContext;
/** Create multiple channels in a new context */
export declare const createMultiChannel: typeof createChannelsInContext;
/** Import a module with its own isolated context */
export declare const importIsolatedModule: typeof importModuleInContext;
/** Connect to a channel as a module */
export declare const connectToChannelAsModule: (channel: string, options?: any, broadcast?: BroadcastLike | Worker | BroadcastChannel | MessagePort | null, hostChannel?: string | null) => Promise<any>;
/** Create Chrome extension runtime channel */
export declare const createChromeExtensionRuntimeChannel: (channelName: string, options?: any) => WorkerChannel;
//# sourceMappingURL=index.d.ts.map