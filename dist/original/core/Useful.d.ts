export type dT = object | Function;
export type rT = WeakRef<dT>;
export type MPromise<T extends unknown> = Promise<T> | T | null;
export type IWrap<T extends unknown> = {
    [pT in keyof T]: MPromise<pT> | IWrap<pT>;
};
export type ExChanger = any;
export declare const Transferable: any[];
export declare const FORBIDDEN_KEYS: Set<string>;
export declare const doOnlyAfterResolve: <T extends unknown | any>(meta: MPromise<T>, cb: (u: T) => MPromise<T> | null | void) => MPromise<any> | null | void;
//# sourceMappingURL=Useful.d.ts.map