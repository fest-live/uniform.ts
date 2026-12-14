export declare enum WStatus {
    SUCCESS = "success",
    ERROR = "error"
}
export declare enum WType {
    PRIMITIVE = "primitive",
    NUMBER = "number",
    STRING = "string",
    BOOLEAN = "boolean",
    BIGINT = "bigint",
    UNDEFINED = "undefined",
    NULL = "null",
    OBJECT = "object",
    FUNCTION = "function",
    ARRAY = "array",
    MAP = "map",
    SET = "set",
    SYMBOL = "symbol",
    WEAK_REF = "weakRef",
    PROMISE = "promise",
    UNKNOWN = "unknown"
}
export declare enum WReflectAction {
    GET = "get",
    SET = "set",
    CALL = "call",
    APPLY = "apply",
    CONSTRUCT = "construct",
    DELETE = "delete",
    DELETE_PROPERTY = "deleteProperty",
    HAS = "has",
    OWN_KEYS = "ownKeys",
    GET_OWN_PROPERTY_DESCRIPTOR = "getOwnPropertyDescriptor",
    GET_PROPERTY_DESCRIPTOR = "getPropertyDescriptor",
    GET_PROTOTYPE_OF = "getPrototypeOf",
    SET_PROTOTYPE_OF = "setPrototypeOf",
    IS_EXTENSIBLE = "isExtensible",
    PREVENT_EXTENSIONS = "preventExtensions",
    TRANSFER = "transfer",
    IMPORT = "import",
    DISPOSE = "dispose"
}
export interface WReflectDescriptor<T = any> {
    path: string[];
    channel: string;
    owner: string;
    primitive: boolean;
    writable: boolean;
    enumerable: boolean;
    configurable: boolean;
    argumentCount: number;
}
export interface WReq<T = any> {
    channel: string;
    sender: string;
    path: string[];
    action: WReflectAction;
    reqId: string;
    args: any[] | any;
    params: Record<string, T>;
    data: any;
}
export interface WError<T = any> {
    message: string;
}
export interface WSuccess<T = any> {
    message: string;
}
export interface WResp<T = any> {
    status: number;
    reason: WError<T> | WSuccess<T>;
    message: string;
    received?: T | null;
    descriptor?: WReflectDescriptor | null;
    type?: WType | null;
}
//# sourceMappingURL=Interface.d.ts.map