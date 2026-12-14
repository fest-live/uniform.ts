/**
 * Invoker - Requestor/Responder Abstraction
 *
 * Thin wrapper around UnifiedChannel providing:
 * - Requestor: Invokes commands to remote channel objects/methods
 * - Responder: Listens, executes via Reflect, returns proxy-wrapped results
 * - Auto-detection of connection/transport type
 */
import { type ConnectOptions } from "../channel/UnifiedChannel";
import type { Subscription } from "../observable/Observable";
import { WReflectAction, type WReflectDescriptor, type TransportType } from "../types/Interface";
/** Detected context type */
export type ContextType = "window" | "worker" | "shared-worker" | "service-worker" | "chrome-content" | "chrome-background" | "chrome-popup" | "chrome-devtools" | "node" | "deno" | "unknown";
/** Invoker configuration */
export interface InvokerConfig {
    channel: string;
    autoDetect?: boolean;
    timeout?: number;
    cacheResponses?: boolean;
    reflectImpl?: ReflectLike;
}
/** ReflectLike interface */
export interface ReflectLike {
    get?(target: any, prop: PropertyKey): any;
    set?(target: any, prop: PropertyKey, value: any): boolean;
    has?(target: any, prop: PropertyKey): boolean;
    apply?(target: any, thisArg: any, args: any[]): any;
    construct?(target: any, args: any[]): any;
    deleteProperty?(target: any, prop: PropertyKey): boolean;
    ownKeys?(target: any): (string | symbol)[];
    getOwnPropertyDescriptor?(target: any, prop: PropertyKey): PropertyDescriptor | undefined;
    getPrototypeOf?(target: any): object | null;
    setPrototypeOf?(target: any, proto: object | null): boolean;
    isExtensible?(target: any): boolean;
    preventExtensions?(target: any): boolean;
}
/** Incoming invocation event */
export interface IncomingInvocation {
    id: string;
    channel: string;
    sender: string;
    action: WReflectAction | string;
    path: string[];
    args: any[];
    timestamp: number;
    contextType?: ContextType;
}
/** Outgoing response */
export interface InvocationResponse {
    id: string;
    channel: string;
    sender: string;
    result: any;
    descriptor?: WReflectDescriptor;
    error?: string;
    timestamp: number;
}
export declare function detectContextType(): ContextType;
export declare function detectTransportType(source: Worker | MessagePort | BroadcastChannel | WebSocket | any): TransportType;
export declare function detectIncomingContextType(data: any): ContextType;
export declare const DefaultReflect: ReflectLike;
export declare class Requestor {
    private _channel;
    private _contextType;
    constructor(config: InvokerConfig);
    connect(target: Worker | MessagePort | BroadcastChannel | WebSocket | any, options?: ConnectOptions): this;
    invoke<T = any>(targetChannel: string, action: WReflectAction, path: string[], args?: any[]): Promise<T>;
    get<T = any>(targetChannel: string, path: string[], prop: string): Promise<T>;
    set(targetChannel: string, path: string[], prop: string, value: any): Promise<boolean>;
    call<T = any>(targetChannel: string, path: string[], args?: any[]): Promise<T>;
    construct<T = any>(targetChannel: string, path: string[], args?: any[]): Promise<T>;
    importModule<T = any>(targetChannel: string, url: string): Promise<T>;
    createProxy<T = any>(targetChannel: string, basePath?: string[]): T;
    get onResponse(): import("../..").ChannelSubject<InvocationResponse>;
    get contextType(): ContextType;
    close(): void;
}
export declare class Responder {
    private _channel;
    private _contextType;
    constructor(config: InvokerConfig);
    listen(source: Worker | MessagePort | BroadcastChannel | WebSocket | any, options?: ConnectOptions): this;
    expose(name: string, obj: any): this;
    get onInvocation(): import("../..").ChannelSubject<IncomingInvocation>;
    subscribeInvocations(handler: (inv: IncomingInvocation) => void): Subscription;
    get contextType(): ContextType;
    close(): void;
}
export declare class BidirectionalInvoker {
    readonly requestor: Requestor;
    readonly responder: Responder;
    private _contextType;
    constructor(config: InvokerConfig);
    connect(target: Worker | MessagePort | BroadcastChannel | WebSocket | any): this;
    expose(name: string, obj: any): this;
    createProxy<T = any>(targetChannel: string, basePath?: string[]): T;
    importModule<T = any>(targetChannel: string, url: string): Promise<T>;
    get contextType(): ContextType;
    close(): void;
}
export declare function createRequestor(channel: string, config?: Partial<InvokerConfig>): Requestor;
export declare function createResponder(channel: string, config?: Partial<InvokerConfig>): Responder;
export declare function createInvoker(channel: string, config?: Partial<InvokerConfig>): BidirectionalInvoker;
export declare function setupInvoker(channel: string, target: Worker | MessagePort | BroadcastChannel | WebSocket | any, config?: Partial<InvokerConfig>): BidirectionalInvoker;
export declare function autoInvoker(channel: string, config?: Partial<InvokerConfig>): BidirectionalInvoker;
//# sourceMappingURL=Invoker.d.ts.map