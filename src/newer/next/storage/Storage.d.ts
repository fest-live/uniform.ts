/**
 * IndexedDB Integration for Channel System
 *
 * Provides persistent storage capabilities for channel communication:
 * - Defer: Queue messages for later delivery
 * - Pending: Track pending operations
 * - Mailbox/Inbox: Store messages per channel
 * - Transactions: Batch operations with rollback
 * - Exchange: Coordinate data between contexts
 */
import { type ChannelMessage, type Subscription } from "../observable/Observable";
/** Message status in storage */
export type MessageStatus = "pending" | "processing" | "delivered" | "failed" | "expired";
/** Stored message envelope */
export interface StoredMessage<T = any> {
    id: string;
    channel: string;
    sender: string;
    recipient: string;
    type: ChannelMessage["type"];
    payload: T;
    status: MessageStatus;
    priority: number;
    createdAt: number;
    updatedAt: number;
    expiresAt: number | null;
    retryCount: number;
    maxRetries: number;
    metadata?: Record<string, any>;
}
/** Transaction operation */
export interface TransactionOp<T = any> {
    id: string;
    type: "put" | "delete" | "update";
    store: string;
    key?: IDBValidKey;
    value?: T;
    timestamp: number;
}
/** Exchange record */
export interface ExchangeRecord<T = any> {
    id: string;
    key: string;
    value: T;
    owner: string;
    sharedWith: string[];
    version: number;
    createdAt: number;
    updatedAt: number;
    lock?: {
        holder: string;
        acquiredAt: number;
        expiresAt: number;
    };
}
/** Mailbox statistics */
export interface MailboxStats {
    total: number;
    pending: number;
    processing: number;
    delivered: number;
    failed: number;
    expired: number;
}
/**
 * IndexedDB manager for channel storage
 */
export declare class ChannelStorage {
    private _db;
    private _isOpen;
    private _openPromise;
    private _channelName;
    private _messageUpdates;
    private _exchangeUpdates;
    constructor(channelName: string);
    /**
     * Open database connection
     */
    open(): Promise<IDBDatabase>;
    /**
     * Close database connection
     */
    close(): void;
    private _createStores;
    /**
     * Defer a message for later delivery
     */
    defer(message: Omit<ChannelMessage, "id" | "timestamp">, options?: {
        priority?: number;
        expiresIn?: number;
        maxRetries?: number;
        metadata?: Record<string, any>;
    }): Promise<string>;
    /**
     * Get deferred messages for a channel
     */
    getDeferredMessages(channel: string, options?: {
        status?: MessageStatus;
        limit?: number;
        offset?: number;
    }): Promise<StoredMessage[]>;
    /**
     * Process next pending message
     */
    processNextPending(channel: string): Promise<StoredMessage | null>;
    /**
     * Mark message as delivered
     */
    markDelivered(messageId: string): Promise<void>;
    /**
     * Mark message as failed and retry if possible
     */
    markFailed(messageId: string): Promise<boolean>;
    private _updateMessageStatus;
    /**
     * Get mailbox for a channel
     */
    getMailbox(channel: string, options?: {
        limit?: number;
        sortBy?: "priority" | "createdAt";
    }): Promise<StoredMessage[]>;
    /**
     * Get mailbox statistics
     */
    getMailboxStats(channel: string): Promise<MailboxStats>;
    /**
     * Clear mailbox for a channel
     */
    clearMailbox(channel: string): Promise<number>;
    /**
     * Register a pending operation
     */
    registerPending<T = any>(operation: {
        type: string;
        data: T;
        metadata?: Record<string, any>;
    }): Promise<string>;
    /**
     * Get all pending operations for channel
     */
    getPendingOperations(): Promise<any[]>;
    /**
     * Complete a pending operation
     */
    completePending(operationId: string): Promise<void>;
    /**
     * Await a pending operation (poll until complete or timeout)
     */
    awaitPending<T = any>(operationId: string, options?: {
        timeout?: number;
        pollInterval?: number;
    }): Promise<T | null>;
    private _getPendingById;
    /**
     * Put data in exchange (shared storage)
     */
    exchangePut<T = any>(key: string, value: T, options?: {
        sharedWith?: string[];
        ttl?: number;
    }): Promise<string>;
    /**
     * Get data from exchange
     */
    exchangeGet<T = any>(key: string): Promise<T | null>;
    /**
     * Delete data from exchange
     */
    exchangeDelete(key: string): Promise<boolean>;
    /**
     * Acquire lock on exchange key
     */
    exchangeLock(key: string, options?: {
        timeout?: number;
    }): Promise<boolean>;
    /**
     * Release lock on exchange key
     */
    exchangeUnlock(key: string): Promise<void>;
    private _canAccessExchange;
    /**
     * Begin a transaction for batch operations
     */
    beginTransaction(): Promise<ChannelTransaction>;
    /**
     * Execute operations in transaction
     */
    executeTransaction(operations: TransactionOp[]): Promise<void>;
    /**
     * Subscribe to message updates
     */
    onMessageUpdate(handler: (msg: StoredMessage) => void): Subscription;
    /**
     * Subscribe to exchange updates
     */
    onExchangeUpdate(handler: (record: ExchangeRecord) => void): Subscription;
    /**
     * Clean up expired messages
     */
    cleanupExpired(): Promise<number>;
}
/**
 * Helper class for batch operations with rollback support
 */
export declare class ChannelTransaction {
    private _storage;
    private _operations;
    private _isCommitted;
    private _isRolledBack;
    constructor(_storage: ChannelStorage);
    /**
     * Add put operation
     */
    put<T>(store: string, value: T): this;
    /**
     * Add delete operation
     */
    delete(store: string, key: IDBValidKey): this;
    /**
     * Add update operation
     */
    update<T>(store: string, key: IDBValidKey, updates: Partial<T>): this;
    /**
     * Commit transaction
     */
    commit(): Promise<void>;
    /**
     * Rollback transaction (just clear operations, don't execute)
     */
    rollback(): void;
    /**
     * Get operation count
     */
    get operationCount(): number;
    private _checkState;
}
/**
 * Get storage instance for channel
 */
export declare function getChannelStorage(channelName: string): ChannelStorage;
/**
 * Close all storage instances
 */
export declare function closeAllStorage(): void;
//# sourceMappingURL=Storage.d.ts.map