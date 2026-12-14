import { type WReflectDescriptor } from "../types/Interface";
import { type dT, type rT } from "../../core/Useful";
export default class UUIDMap<T = dT> {
    #private;
    constructor();
    delete<R extends dT | string>(key: R): unknown;
    add(obj: dT, id?: string, force?: boolean): string | undefined;
    discount(obj?: rT): dT | undefined;
    count(obj?: dT): dT | undefined;
    has<R extends dT | string>(key: R): boolean;
    get<R extends dT | string>(key: R): unknown;
}
export declare const handMap: WeakMap<Function, WReflectDescriptor<any>>;
export declare const wrapMap: WeakMap<Function, WReflectDescriptor<any>>;
export declare const descMap: WeakMap<WReflectDescriptor<any>, Function>;
export declare const READ: <T = any>(target: any, key: string) => T;
export declare const objectToRef: (obj: any, channel?: string, toTransfer?: any[]) => WReflectDescriptor | any | null | undefined;
export declare const $requestHandler: unique symbol;
export declare const $descriptor: unique symbol;
export declare const normalizeRef: (v: any) => any;
export declare const unwrapDescriptorFromProxy: (target: any) => any;
export declare const unwrapDescriptorFromProxyRecursive: (target: any) => any;
export declare const storedData: Map<any, any>;
export declare const registeredInPath: WeakMap<WeakKey, any>;
export declare const traverseByPath: (obj: any, path: string[]) => any;
export declare const readByPath: (path: string[]) => any;
export declare const writeByPath: (path: string[], data: any) => any;
export declare const removeByPath: (path: string[]) => boolean;
export declare const removeByData: (data: any) => boolean;
export declare const hasNoPath: (data: any) => boolean;
//# sourceMappingURL=DataBase.d.ts.map