/**
 * Generic Message Queue Utility
 * Provides persistent queuing for cross-context communications using IndexedDB
 * Part of fest/uniform - no app-specific dependencies
 */
export interface QueuedMessage<T = unknown> {
    id: string;
    type: string;
    data: T;
    timestamp: number;
    priority: MessagePriority;
    retryCount: number;
    maxRetries: number;
    expiresAt?: number;
    destination?: string;
    metadata?: Record<string, unknown>;
}
export type MessagePriority = 'low' | 'normal' | 'high';
export interface MessageQueueOptions {
    dbName?: string;
    storeName?: string;
    maxRetries?: number;
    defaultExpirationMs?: number;
    fallbackStorageKey?: string;
}
export interface QueueMessageOptions {
    priority?: MessagePriority;
    maxRetries?: number;
    expiresAt?: number;
    destination?: string;
    metadata?: Record<string, unknown>;
}
export declare class MessageQueue {
    private db;
    private dbPromise;
    private options;
    constructor(options?: MessageQueueOptions);
    /**
     * Initialize IndexedDB database
     */
    private initDB;
    /**
     * Generate unique message ID
     */
    private generateId;
    /**
     * Queue a message for later processing
     */
    queueMessage<T>(type: string, data: T, options?: QueueMessageOptions): Promise<string>;
    /**
     * Get all queued messages
     */
    getQueuedMessages<T = unknown>(destination?: string): Promise<QueuedMessage<T>[]>;
    /**
     * Remove a message from the queue
     */
    removeMessage(messageId: string): Promise<void>;
    /**
     * Update message retry count
     */
    updateMessageRetry(messageId: string, retryCount: number): Promise<void>;
    /**
     * Clear all expired messages
     */
    clearExpiredMessages(): Promise<number>;
    /**
     * Clear all messages
     */
    clearAll(): Promise<void>;
    /**
     * Get queue statistics
     */
    getStats(): Promise<{
        total: number;
        byPriority: Record<MessagePriority, number>;
        byDestination: Record<string, number>;
        expired: number;
    }>;
    private addToIndexedDB;
    private getAllFromIndexedDB;
    private deleteFromIndexedDB;
    private updateInIndexedDB;
    private clearIndexedDB;
    private getAllFromSessionStorage;
    private addToSessionStorage;
    private deleteFromSessionStorage;
    private updateInSessionStorage;
    /**
     * Check if IndexedDB is available
     */
    static isIndexedDBAvailable(): boolean;
}
/**
 * Get or create a MessageQueue instance
 */
export declare function getMessageQueue(options?: MessageQueueOptions): MessageQueue;
/**
 * Create a new MessageQueue instance (not cached)
 */
export declare function createMessageQueue(options?: MessageQueueOptions): MessageQueue;
//# sourceMappingURL=MessageQueue.d.ts.map