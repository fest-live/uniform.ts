/**
 * SharedArrayBuffer + Atomics Transport
 *
 * High-performance inter-worker communication using shared memory.
 * Uses CBOR-X for efficient binary serialization.
 *
 * Features:
 * - Zero-copy message passing between workers
 * - Lock-free synchronization with Atomics
 * - CBOR-X encoding for compact binary format
 * - Supports ArrayBuffer.transfer() for ownership transfer
 *
 * References:
 * - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics
 * - https://tc39.es/ecma262/multipage/memory-model.html
 * - https://github.com/kriszyp/cbor-x
 */
import { ChannelSubject, type Subscription, type Observer } from "../observable/Observable";
import type { ChannelMessage } from "../types/Interface";
interface CBOREncoder {
    encode(value: any): Uint8Array;
    decode(data: Uint8Array): any;
}
declare function getCBOREncoder(): Promise<CBOREncoder>;
export interface AtomicsMessage<T = any> extends ChannelMessage {
    /** Message sequence number */
    seq?: number;
    /** Worker ID that sent the message */
    workerId?: string;
}
export interface AtomicsTransportConfig {
    /** Size of shared buffer in bytes (default: 64KB) */
    bufferSize?: number;
    /** Maximum message size (default: 60KB) */
    maxMessageSize?: number;
    /** Enable message compression (requires CBOR-X) */
    compression?: boolean;
    /** Timeout for atomic wait operations (ms) */
    waitTimeout?: number;
    /** Use Atomics.waitAsync when available (non-blocking) */
    useAsyncWait?: boolean;
}
export declare class AtomicsBuffer {
    private _config;
    private _sharedBuffer;
    private _int32View;
    private _uint8View;
    private _maxDataSize;
    constructor(bufferOrSize?: SharedArrayBuffer | number, _config?: AtomicsTransportConfig);
    /**
     * Write message to shared buffer with lock
     */
    write(data: Uint8Array, flags?: number): Promise<boolean>;
    /**
     * Read message from shared buffer
     */
    read(): Promise<{
        data: Uint8Array;
        flags: number;
        seq: number;
    } | null>;
    /**
     * Wait for acknowledgment
     */
    waitAck(expectedSeq: number): Promise<boolean>;
    get buffer(): SharedArrayBuffer;
    get currentSeq(): number;
}
export declare class AtomicsTransport {
    private _channelName;
    private _config;
    private _sendBuffer;
    private _recvBuffer;
    private _encoder;
    private _subs;
    private _pending;
    private _polling;
    private _pollAbort;
    private _workerId;
    private _lastSeq;
    private _state;
    constructor(_channelName: string, sendBuffer: SharedArrayBuffer | AtomicsBuffer, recvBuffer: SharedArrayBuffer | AtomicsBuffer, _config?: AtomicsTransportConfig);
    private _init;
    send(msg: AtomicsMessage, transfer?: Transferable[]): Promise<void>;
    request(msg: Omit<AtomicsMessage, "reqId"> & {
        reqId?: string;
    }): Promise<any>;
    subscribe(observer: Observer<AtomicsMessage> | ((v: AtomicsMessage) => void)): Subscription;
    private _startPolling;
    private _stopPolling;
    close(): void;
    get sendBuffer(): SharedArrayBuffer;
    get recvBuffer(): SharedArrayBuffer;
    get workerId(): string;
    get state(): ChannelSubject<"error" | "ready" | "polling" | "stopped">;
    get channelName(): string;
}
export interface AtomicsChannelPair {
    main: AtomicsTransport;
    worker: {
        sendBuffer: SharedArrayBuffer;
        recvBuffer: SharedArrayBuffer;
    };
}
/**
 * Create a bidirectional atomics channel for main<->worker communication
 */
export declare function createAtomicsChannelPair(channelName: string, config?: AtomicsTransportConfig): AtomicsChannelPair;
/**
 * Create worker-side atomics transport from buffers
 */
export declare function createWorkerAtomicsTransport(channelName: string, sendBuffer: SharedArrayBuffer, recvBuffer: SharedArrayBuffer, config?: AtomicsTransportConfig): AtomicsTransport;
export interface RingBufferConfig {
    /** Total buffer size (must be power of 2) */
    bufferSize?: number;
    /** Individual slot size */
    slotSize?: number;
    /** Number of slots */
    slotCount?: number;
}
/**
 * Lock-free ring buffer for high-throughput message passing
 */
export declare class AtomicsRingBuffer {
    private _buffer;
    private _meta;
    private _data;
    private _slotSize;
    private _slotCount;
    private _mask;
    private static META_SIZE;
    private static WRITE_IDX;
    private static READ_IDX;
    private static OVERFLOW;
    constructor(bufferOrConfig?: SharedArrayBuffer | RingBufferConfig);
    /**
     * Write message to ring buffer (non-blocking)
     */
    write(data: Uint8Array): boolean;
    /**
     * Read message from ring buffer (non-blocking)
     */
    read(): Uint8Array | null;
    /**
     * Wait for data to be available
     */
    waitRead(timeout?: number): Promise<Uint8Array | null>;
    get buffer(): SharedArrayBuffer;
    get available(): number;
    get overflow(): number;
}
export declare const AtomicsTransportFactory: {
    create: (name: string, send: SharedArrayBuffer, recv: SharedArrayBuffer, config?: AtomicsTransportConfig) => AtomicsTransport;
    createPair: (name: string, config?: AtomicsTransportConfig) => AtomicsChannelPair;
    createBuffer: (sizeOrBuffer?: SharedArrayBuffer | number, config?: AtomicsTransportConfig) => AtomicsBuffer;
    createRingBuffer: (config?: RingBufferConfig) => AtomicsRingBuffer;
    getCBOR: typeof getCBOREncoder;
};
export {};
//# sourceMappingURL=AtomicsTransport.d.ts.map