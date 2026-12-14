/**
 * Transferable Storage - IndexedDB with Transferable Support
 *
 * High-performance storage layer with support for:
 * - ArrayBuffer and TypedArray storage
 * - ArrayBuffer.transfer() for zero-copy operations
 * - Structured cloning for complex objects
 * - Transaction batching for bulk operations
 * - Observable change notifications
 */
import { ChannelSubject, type Subscription } from "../observable/Observable";
export interface TransferableRecord<T = any> {
    id: string;
    data: T;
    buffers?: ArrayBuffer[];
    metadata?: Record<string, any>;
    createdAt: number;
    updatedAt: number;
    expiresAt?: number;
}
export interface TransferableQuery<T = any> {
    index?: string;
    range?: IDBKeyRange;
    direction?: IDBCursorDirection;
    limit?: number;
    offset?: number;
    filter?: (record: TransferableRecord<T>) => boolean;
}
export interface TransferableStorageConfig {
    dbName: string;
    storeName?: string;
    version?: number;
    indexes?: Array<{
        name: string;
        keyPath: string | string[];
        unique?: boolean;
    }>;
    enableChangeTracking?: boolean;
    autoCleanupExpired?: boolean;
    cleanupInterval?: number;
}
export type ChangeType = "add" | "put" | "delete" | "clear";
export interface StorageChange<T = any> {
    type: ChangeType;
    key: string;
    record?: TransferableRecord<T>;
    previousRecord?: TransferableRecord<T>;
    timestamp: number;
}
export declare class TransferableStorage<T = any> {
    private _db;
    private _config;
    private _changes;
    private _state;
    private _cleanupTimer;
    constructor(config: TransferableStorageConfig);
    /**
     * Open database connection
     */
    open(): Promise<void>;
    /**
     * Close database connection
     */
    close(): void;
    /**
     * Store data with optional ArrayBuffer transfer
     */
    put(id: string, data: T, options?: {
        buffers?: ArrayBuffer[];
        transfer?: boolean;
        metadata?: Record<string, any>;
        expiresIn?: number;
    }): Promise<TransferableRecord<T>>;
    /**
     * Store ArrayBuffer directly with zero-copy semantics
     */
    putBuffer(id: string, buffer: ArrayBuffer, options?: {
        transfer?: boolean;
        metadata?: Record<string, any>;
        expiresIn?: number;
    }): Promise<TransferableRecord<ArrayBuffer>>;
    /**
     * Store TypedArray
     */
    putTypedArray<A extends ArrayBufferView>(id: string, array: A, options?: {
        transfer?: boolean;
        metadata?: Record<string, any>;
        expiresIn?: number;
    }): Promise<TransferableRecord<{
        type: string;
        data: number[];
    }>>;
    /**
     * Get record by ID
     */
    get(id: string): Promise<TransferableRecord<T> | null>;
    /**
     * Get ArrayBuffer and optionally transfer ownership
     */
    getBuffer(id: string, transfer?: boolean): Promise<ArrayBuffer | null>;
    /**
     * Reconstruct TypedArray from stored data
     */
    getTypedArray<A extends ArrayBufferView>(id: string): Promise<A | null>;
    /**
     * Delete record
     */
    delete(id: string): Promise<boolean>;
    /**
     * Query records with cursor
     */
    query(query?: TransferableQuery<T>): Promise<TransferableRecord<T>[]>;
    /**
     * Batch operations in single transaction
     */
    batch(operations: Array<{
        type: "put";
        id: string;
        data: T;
        options?: any;
    } | {
        type: "delete";
        id: string;
    }>): Promise<void>;
    /**
     * Clear all records
     */
    clear(): Promise<void>;
    /**
     * Count records
     */
    count(query?: {
        index?: string;
        range?: IDBKeyRange;
    }): Promise<number>;
    /**
     * Subscribe to changes
     */
    onChanges(handler: (change: StorageChange<T>) => void): Subscription;
    /**
     * Subscribe to state changes
     */
    onState(handler: (state: "closed" | "opening" | "open" | "error") => void): Subscription;
    /**
     * Cleanup expired records
     */
    cleanupExpired(): Promise<number>;
    private _ensureOpen;
    private _startCleanupTimer;
    get isOpen(): boolean;
    get state(): ChannelSubject<"error" | "closed" | "open" | "opening">;
    get changes(): ChannelSubject<StorageChange<T>>;
}
export interface QueuedMessage<T = any> {
    id: string;
    channel: string;
    sender: string;
    type: string;
    payload: T;
    priority: number;
    attempts: number;
    maxAttempts: number;
    status: "pending" | "processing" | "completed" | "failed" | "expired";
    createdAt: number;
    scheduledFor: number;
    expiresAt?: number;
    lastAttemptAt?: number;
    error?: string;
}
export declare class MessageQueueStorage extends TransferableStorage<QueuedMessage> {
    constructor(dbName?: string);
    /**
     * Enqueue a message
     */
    enqueue(message: {
        channel: string;
        sender: string;
        type: string;
        payload: any;
        priority?: number;
        delay?: number;
        expiresIn?: number;
        maxAttempts?: number;
    }): Promise<QueuedMessage>;
    /**
     * Dequeue next message for channel
     */
    dequeue(channel: string): Promise<QueuedMessage | null>;
    /**
     * Mark message as completed
     */
    complete(id: string): Promise<void>;
    /**
     * Mark message as failed
     */
    fail(id: string, error: string): Promise<void>;
    /**
     * Get pending count for channel
     */
    getPendingCount(channel: string): Promise<number>;
}
export declare const TransferableStorageFactory: {
    create: <T>(config: TransferableStorageConfig) => TransferableStorage<T>;
    createMessageQueue: (dbName?: string) => MessageQueueStorage;
};
//# sourceMappingURL=TransferableStorage.d.ts.map