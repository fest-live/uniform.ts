/**
 * Proxy - Unified Remote Proxy Creation
 *
 * Single source of truth for all proxy-related functionality:
 * - Remote object proxies (transparent RPC)
 * - Descriptor-based proxies
 * - Type-safe proxy creation
 * - Expose/listen patterns
 */
import { WReflectAction, type WReflectDescriptor } from "../types/Interface";
import { type ReflectLike as CoreReflectLike } from "../../core/RequestHandler";
/** Proxy invoker function - sends requests to remote */
export type ProxyInvoker = (action: WReflectAction | string, path: string[], args: any[]) => Promise<any>;
/** Proxy descriptor with metadata */
export interface ProxyDescriptor {
    /** Object path on remote */
    path: string[];
    /** Target channel name */
    channel: string;
    /** Owner channel */
    owner?: string;
    /** Is primitive value */
    primitive?: boolean;
}
/** Proxy configuration */
export interface ProxyConfig {
    /** Target channel for requests */
    channel: string;
    /** Base path for property access */
    basePath?: string[];
    /** Custom invoker function */
    invoker?: ProxyInvoker;
    /** Cache created proxies */
    cache?: boolean;
    /** Timeout for requests (ms) */
    timeout?: number;
}
/** Convert object methods to Promise-returning versions */
export type ProxyMethods<T> = {
    [K in keyof T]: T[K] extends (...args: infer A) => infer R ? (...args: A) => Promise<Awaited<R>> : Promise<T[K]>;
};
/** Remote proxy with metadata access */
export type RemoteProxy<T = any> = ProxyMethods<T> & {
    /** Get the proxy path */
    readonly $path: string[];
    /** Get the target channel */
    readonly $channel: string;
    /** Get the descriptor */
    readonly $descriptor: ProxyDescriptor;
    /** Direct invoke method */
    $invoke: ProxyInvoker;
};
/** Exposer handler for incoming requests */
export type ExposeHandler = (action: string, path: string[], args: any[]) => Promise<any>;
/** Symbol to identify proxy objects */
export declare const PROXY_MARKER: unique symbol;
/** Symbol to access proxy internals */
export declare const PROXY_INTERNALS: unique symbol;
/**
 * RemoteProxyHandler - Unified proxy handler for remote invocation
 *
 * Handles all Reflect operations and forwards them to the invoker.
 */
export declare class RemoteProxyHandler implements ProxyHandler<Function> {
    private _invoker;
    private _config;
    private _childCache;
    constructor(_invoker: ProxyInvoker, config: ProxyConfig);
    /** Get property - returns nested proxy or invokes GET */
    get(target: Function, prop: PropertyKey, receiver: any): any;
    /** Set property */
    set(target: Function, prop: PropertyKey, value: any, receiver: any): boolean;
    /** Apply function */
    apply(target: Function, thisArg: any, args: any[]): any;
    /** Construct new instance */
    construct(target: Function, args: any[], newTarget: Function): object;
    /** Check if property exists */
    has(target: Function, prop: PropertyKey): boolean;
    /** Delete property */
    deleteProperty(target: Function, prop: PropertyKey): boolean;
    /** Get own keys */
    ownKeys(target: Function): ArrayLike<string | symbol>;
    /** Get property descriptor */
    getOwnPropertyDescriptor(target: Function, prop: PropertyKey): PropertyDescriptor | undefined;
    /** Get prototype */
    getPrototypeOf(target: Function): object | null;
    /** Set prototype */
    setPrototypeOf(target: Function, proto: object | null): boolean;
    /** Check if extensible */
    isExtensible(target: Function): boolean;
    /** Prevent extensions */
    preventExtensions(target: Function): boolean;
    /** Get descriptor for this proxy */
    private _getDescriptor;
}
/**
 * DispatchProxyHandler - Delegates all operations to a dispatcher
 *
 * Used for backward compatibility with RequestProxyHandlerV2.
 */
export declare class DispatchProxyHandler implements ProxyHandler<Function> {
    private _dispatch;
    constructor(_dispatch: (action: WReflectAction, args: any[]) => any);
    get(...args: any[]): any;
    set(...args: any[]): any;
    has(...args: any[]): any;
    deleteProperty(...args: any[]): any;
    getOwnPropertyDescriptor(...args: any[]): any;
    getPrototypeOf(...args: any[]): any;
    setPrototypeOf(...args: any[]): any;
    isExtensible(...args: any[]): any;
    preventExtensions(...args: any[]): any;
    ownKeys(...args: any[]): any;
    apply(...args: any[]): any;
    construct(...args: any[]): any;
}
/**
 * Create a remote proxy for transparent RPC
 *
 * @param invoker - Function to invoke remote operations
 * @param config - Proxy configuration
 * @returns Proxy object that forwards all operations to remote
 *
 * @example
 * const proxy = createRemoteProxy(
 *     (action, path, args) => channel.invoke(targetChannel, action, path, args),
 *     { channel: "worker" }
 * );
 *
 * // All operations are forwarded
 * await proxy.math.add(1, 2);
 * await proxy.user.name;
 * proxy.config.debug = true;
 */
export declare function createRemoteProxy<T = any>(invoker: ProxyInvoker, config: ProxyConfig): RemoteProxy<T>;
/**
 * Create proxy from descriptor
 *
 * Wraps a WReflectDescriptor into a usable proxy object.
 *
 * @param descriptor - Remote object descriptor
 * @param invoker - Function to invoke remote operations
 * @param targetChannel - Override channel from descriptor
 */
export declare function wrapDescriptor<T = any>(descriptor: WReflectDescriptor, invoker: ProxyInvoker, targetChannel?: string): RemoteProxy<T> | T;
/**
 * Check if value is a remote proxy
 */
export declare function isRemoteProxy(value: any): value is RemoteProxy;
/**
 * Get proxy descriptor if value is a proxy
 */
export declare function getProxyDescriptor(value: any): ProxyDescriptor | null;
/**
 * Get proxy internals (config)
 */
export declare function getProxyInternals(value: any): ProxyConfig | null;
/**
 * Create an expose handler for an object
 *
 * Uses the unified RequestHandler for consistent behavior.
 *
 * @param target - Object to expose
 * @param reflect - Optional custom Reflect implementation
 * @returns Handler function for incoming requests
 */
export declare function createExposeHandler<T extends object>(target: T, reflect?: CoreReflectLike): ExposeHandler;
/** Sender interface for port-based proxy */
export interface ProxySender {
    request(msg: any): Promise<any>;
    readonly channelName: string;
    readonly senderId?: string;
}
/**
 * Create a proxy for remote object over a sender (MessagePort, etc.)
 *
 * @param sender - Object with request() method
 * @param basePath - Base path for property access
 */
export declare function createSenderProxy<T extends object>(sender: ProxySender, basePath?: string[]): ProxyMethods<T>;
/**
 * ProxyBuilder - Fluent API for creating proxies
 *
 * @example
 * const proxy = new ProxyBuilder()
 *     .channel("worker")
 *     .path(["modules", "math"])
 *     .invoker((action, path, args) => channel.invoke(...))
 *     .timeout(5000)
 *     .build();
 */
export declare class ProxyBuilder<T = any> {
    private _config;
    private _invoker;
    /** Set target channel */
    channel(name: string): this;
    /** Set base path */
    path(basePath: string[]): this;
    /** Set invoker function */
    invoker(fn: ProxyInvoker): this;
    /** Set timeout */
    timeout(ms: number): this;
    /** Enable/disable caching */
    cache(enabled: boolean): this;
    /** Build the proxy */
    build(): RemoteProxy<T>;
}
/**
 * Create a new proxy builder
 */
export declare function proxyBuilder<T = any>(): ProxyBuilder<T>;
/** @deprecated Use RemoteProxyHandler */
export { RemoteProxyHandler as RequestProxyHandler };
/** @deprecated Use createRemoteProxy */
export declare const makeProxy: typeof createRemoteProxy;
/** @deprecated Use wrapDescriptor */
export declare const makeRequestProxy: typeof wrapDescriptor;
//# sourceMappingURL=Proxy.d.ts.map