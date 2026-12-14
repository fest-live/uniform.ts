/**
 * Unified Messaging System
 * Consolidates all messaging, broadcasting, queuing, and pipeline functionality
 * Part of fest/uniform - configurable without app-specific dependencies
 */
import { OptimizedWorkerChannel } from '../next/storage/Queued';
import { type MessagePriority } from './MessageQueue';
import { type UniformProtocolEnvelope } from './Protocol';
export interface UnifiedMessage<T = unknown> {
    id: string;
    type: string;
    source: string;
    destination?: string;
    contentType?: string;
    data: T;
    metadata?: MessageMetadata;
}
export type ProtocolMessage<T = unknown> = UniformProtocolEnvelope<T>;
export interface MessageMetadata {
    timestamp?: number;
    correlationId?: string;
    priority?: MessagePriority;
    expiresAt?: number;
    retryCount?: number;
    maxRetries?: number;
    [key: string]: unknown;
}
export interface MessageHandler<T = unknown> {
    canHandle: (message: UnifiedMessage<T>) => boolean;
    handle: (message: UnifiedMessage<T>) => Promise<void> | void;
}
export interface WorkerChannelConfig {
    name: string;
    script: string | (() => Worker) | Worker;
    options?: WorkerOptions;
    protocolOptions?: {
        timeout?: number;
        retries?: number;
        batching?: boolean;
        compression?: boolean;
    };
}
export interface PipelineConfig {
    name: string;
    stages: PipelineStage[];
    errorHandler?: (error: unknown, stage: PipelineStage, message: UnifiedMessage) => void;
    timeout?: number;
}
export interface PipelineStage {
    name: string;
    handler: (message: UnifiedMessage) => Promise<UnifiedMessage> | UnifiedMessage;
    timeout?: number;
    retries?: number;
}
export interface ChannelMapping {
    destination: string;
    channel: string;
}
export interface UnifiedMessagingConfig {
    /** Custom channel mappings (destination -> channel name) */
    channelMappings?: Record<string, string>;
    /** Message queue options */
    queueOptions?: {
        dbName?: string;
        storeName?: string;
        maxRetries?: number;
        defaultExpirationMs?: number;
    };
    /** Pending message store options */
    pendingStoreOptions?: {
        storageKey?: string;
        maxMessages?: number;
        defaultTTLMs?: number;
    };
}
export declare class PendingMessageStore {
    private readonly storageKey;
    private readonly maxMessages;
    private readonly defaultTTLMs;
    constructor(options?: {
        storageKey?: string;
        maxMessages?: number;
        defaultTTLMs?: number;
    });
    private read;
    private write;
    enqueue(destination: string, message: UnifiedMessage): void;
    drain(destination: string): UnifiedMessage[];
    has(destination: string): boolean;
    clear(): void;
}
export declare class UnifiedMessagingManager {
    private handlers;
    private channels;
    private workerChannels;
    private viewChannels;
    private pipelines;
    private messageQueue;
    private pendingStore;
    private initializedViews;
    private viewReadyPromises;
    private executionContext;
    private channelMappings;
    private componentRegistry;
    private replayGuard;
    private localChannelId;
    constructor(config?: UnifiedMessagingConfig);
    /**
     * Register a message handler for a specific destination
     */
    registerHandler(destination: string, handler: MessageHandler): void;
    /**
     * Unregister a message handler
     */
    unregisterHandler(destination: string, handler: MessageHandler): void;
    /**
     * Send a message to a destination
     */
    sendMessage(message: Partial<UnifiedMessage> & {
        type: string;
        data: unknown;
    }): Promise<boolean>;
    /**
     * Process a message through registered handlers
     */
    processMessage(message: UnifiedMessage | ProtocolMessage): Promise<void>;
    /**
     * Try to deliver message immediately
     */
    private tryDeliverMessage;
    /**
     * Register worker channels for a specific view
     */
    registerViewChannels(viewHash: string, configs: WorkerChannelConfig[]): void;
    /**
     * Initialize channels when a view becomes active
     */
    initializeViewChannels(viewHash: string): Promise<void>;
    /**
     * Get a worker channel for a specific view and worker
     */
    getWorkerChannel(viewHash: string, workerName: string): OptimizedWorkerChannel | null;
    /**
     * Create or get a broadcast channel
     */
    getBroadcastChannel(channelName: string): BroadcastChannel;
    /**
     * Handle incoming broadcast messages
     */
    private handleBroadcastMessage;
    /**
     * Register a message processing pipeline
     */
    registerPipeline(config: PipelineConfig): void;
    /**
     * Process a message through a pipeline
     */
    processThroughPipeline(pipelineName: string, message: UnifiedMessage): Promise<UnifiedMessage>;
    /**
     * Process queued messages for a destination
     */
    processQueuedMessages(destination?: string): Promise<void>;
    /**
     * Register a component with a destination
     */
    registerComponent(componentId: string, destination: string): void;
    /**
     * Initialize a component and return any pending messages
     */
    initializeComponent(componentId: string): UnifiedMessage[];
    /**
     * Check if there are pending messages for a destination
     */
    hasPendingMessages(destination: string): boolean;
    /**
     * Explicitly enqueue a pending message
     */
    enqueuePendingMessage(destination: string, message: UnifiedMessage): void;
    /**
     * Set channel mappings
     */
    setChannelMappings(mappings: Record<string, string>): void;
    /**
     * Get channel name for a destination
     */
    private getChannelForDestination;
    private detectProtocolName;
    private resolveWorkerContext;
    private toProtocolMessage;
    /**
     * Check if a worker configuration is supported
     */
    private isWorkerSupported;
    /**
     * Set up global listeners for cross-component communication
     */
    private setupGlobalListeners;
    /**
     * Create a deferred promise
     */
    private createDeferred;
    /**
     * Get execution context
     */
    getExecutionContext(): string;
    /**
     * Clean up resources
     */
    destroy(): void;
}
/**
 * Get the default UnifiedMessagingManager instance
 */
export declare function getUnifiedMessaging(config?: UnifiedMessagingConfig): UnifiedMessagingManager;
/**
 * Create a new UnifiedMessagingManager instance (not cached)
 */
export declare function createUnifiedMessaging(config?: UnifiedMessagingConfig): UnifiedMessagingManager;
/**
 * Reset the default instance (useful for testing)
 */
export declare function resetUnifiedMessaging(): void;
/**
 * Send a message using the default manager
 */
export declare function sendMessage(message: Partial<UnifiedMessage> & {
    type: string;
    data: unknown;
}): Promise<boolean>;
/**
 * Register a handler using the default manager
 */
export declare function registerHandler(destination: string, handler: MessageHandler): void;
/**
 * Get a worker channel using the default manager
 */
export declare function getWorkerChannel(viewHash: string, workerName: string): OptimizedWorkerChannel | null;
/**
 * Get a broadcast channel using the default manager
 */
export declare function getBroadcastChannel(channelName: string): BroadcastChannel;
//# sourceMappingURL=UnifiedMessaging.d.ts.map