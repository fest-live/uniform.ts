/**
 * Request Handler Core - Unified Reflect Action Handling
 *
 * Single source of truth for all action execution:
 * - UnifiedChannel, ChannelContext, Proxy module
 * - Supports both DataBase-backed and direct object targets
 * - Supports custom Reflect implementations
 */
import type { WReq } from "../next/types/Interface";
import { WReflectAction } from "../next/types/Interface";
export interface RequestContext {
    channel: string;
    sender: string;
    path: string[];
    action: string;
    args: any[];
}
export interface ResponseBuilder {
    result: any;
    path: string[];
    toTransfer: any[];
    canBeReturn: boolean;
}
/** Reflect-like interface for custom implementations */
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
/** Action execution options */
export interface ExecuteOptions {
    /** Channel name for transfer checks */
    channel?: string;
    /** Sender name for transfer checks */
    sender?: string;
    /** Custom Reflect implementation */
    reflect?: ReflectLike;
    /** Direct target object (bypasses DataBase) */
    target?: any;
    /** Context object for function binding */
    context?: any;
}
/** Action execution result */
export interface ExecuteResult {
    result: any;
    toTransfer: any[];
    path: string[];
}
declare const isObject: (obj: any) => obj is object;
declare const defaultReflect: ReflectLike;
/**
 * Execute a reflect action
 *
 * Unified implementation used by all channel/proxy handlers.
 * Supports both DataBase-backed paths and direct object targets.
 *
 * @param action - Action to execute (WReflectAction or string)
 * @param path - Object path
 * @param args - Action arguments
 * @param options - Execution options
 */
export declare function executeAction(action: WReflectAction | string, path: string[], args: any[], options?: ExecuteOptions): ExecuteResult;
/**
 * Execute action with async result resolution
 */
export declare function executeActionAsync(action: WReflectAction | string, path: string[], args: any[], options?: ExecuteOptions): Promise<ExecuteResult>;
/**
 * Build response object with descriptor
 */
export declare function buildResponse(reqId: string, action: string, channel: string, sender: string, path: string[], rawResult: any, toTransfer: any[]): Promise<{
    response: any;
    transfer: any[];
}>;
/**
 * Handle request and return response (unified handler)
 */
export declare function handleRequest(request: WReq, reqId: string, channelName: string, options?: ExecuteOptions): Promise<{
    response: any;
    transfer: any[];
} | null>;
/**
 * Create a simple expose handler for an object
 *
 * Unlike the full executeAction, this works directly on the target
 * without DataBase integration. Used by Proxy.ts createExposeHandler.
 *
 * @param target - Object to expose
 * @param reflect - Optional custom Reflect implementation
 */
export declare function createObjectHandler<T extends object>(target: T, reflect?: ReflectLike): (action: string, path: string[], args: any[]) => Promise<any>;
export { defaultReflect, isObject };
//# sourceMappingURL=RequestHandler.d.ts.map