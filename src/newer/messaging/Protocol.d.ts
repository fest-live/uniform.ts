/**
 * Unified protocol envelope for transport/invocation/messaging.
 * Keeps a single canonical payload while remaining backward compatible
 * with the legacy UnifiedMessage shape used by app code.
 */
export type UniformPurpose = "invoke" | "mail" | "attach" | "deliver" | "defer";
export type UniformEnvelopeType = "request" | "response" | "invoke" | "ack" | "act" | "ask" | (string & {});
export type UniformDeferMode = "none" | "cache" | "idb" | "storage" | "promise" | "allowed";
export type UniformProtocolName = "worker" | "chrome" | "socket" | "service" | "broadcast" | "window" | "pwa" | "crx" | "sw" | "unknown" | (string & {});
export type UniformOperation = "get" | "set" | "apply" | "deleteProperty" | "import" | "attach" | "write" | "render" | "deliver" | "mail" | "invoke" | (string & {});
export interface LegacyUnifiedMessage<T = unknown> {
    id?: string;
    type?: string;
    source?: string;
    destination?: string;
    contentType?: string;
    data?: T;
    metadata?: Record<string, unknown>;
}
export interface UniformProtocolEnvelope<T = unknown> {
    purpose: UniformPurpose[];
    protocol: UniformProtocolName;
    redirect: boolean;
    flags: Record<string, unknown>;
    type: UniformEnvelopeType;
    path?: string[];
    result?: unknown;
    args?: unknown[];
    op?: UniformOperation;
    error?: string;
    timestamp: number;
    where?: string;
    uuid: string;
    bridges: string[];
    payload?: T;
    transfer?: unknown[];
    extension?: unknown;
    defer?: UniformDeferMode;
    srcChannel: string;
    dstChannel?: string | string[];
    id: string;
    source: string;
    destination?: string;
    data: T;
    contentType?: string;
    metadata: Record<string, unknown>;
}
export interface CreateEnvelopeInput<T = unknown> extends LegacyUnifiedMessage<T> {
    purpose?: UniformPurpose | UniformPurpose[];
    protocol?: UniformProtocolName;
    redirect?: boolean;
    flags?: Record<string, unknown>;
    path?: string | string[];
    result?: unknown;
    args?: unknown | unknown[];
    op?: UniformOperation;
    error?: string;
    timestamp?: number;
    where?: string;
    uuid?: string;
    bridges?: string[];
    payload?: T;
    transfer?: unknown | unknown[];
    extension?: unknown;
    defer?: UniformDeferMode;
    srcChannel?: string;
    dstChannel?: string | string[];
}
export declare const createProtocolEnvelope: <T = unknown>(input: CreateEnvelopeInput<T>) => UniformProtocolEnvelope<T>;
export declare const isProtocolEnvelope: (value: unknown) => value is UniformProtocolEnvelope;
export declare const normalizeProtocolEnvelope: <T = unknown>(value: CreateEnvelopeInput<T> | UniformProtocolEnvelope<T>) => UniformProtocolEnvelope<T>;
export declare class ProtocolReplayGuard {
    private readonly seen;
    private readonly windowMs;
    constructor(windowMs?: number);
    accept(envelope: UniformProtocolEnvelope): boolean;
    private prune;
}
//# sourceMappingURL=Protocol.d.ts.map