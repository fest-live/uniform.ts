/**
 * Service Channel Manager
 * Manages BroadcastChannel-based service channels for views and components
 * Part of fest/uniform - configurable without app-specific dependencies
 */
/**
 * Channel configuration
 */
export interface ServiceChannelConfig {
    broadcastName: string;
    routeHash?: string;
    component?: string;
    description?: string;
}
/**
 * Channel message format
 */
export interface ChannelMessage<T = unknown> {
    type: string;
    source: string;
    target: string;
    data: T;
    timestamp: number;
    correlationId?: string;
}
/**
 * Channel state
 */
export interface ChannelState {
    connected: boolean;
    lastActivity: number;
    pendingMessages: number;
}
/**
 * Service channel manager configuration
 */
export interface ServiceChannelManagerConfig {
    /** Channel configurations by ID */
    channels?: Record<string, ServiceChannelConfig>;
    /** Log prefix for debugging */
    logPrefix?: string;
}
export declare class ServiceChannelManager<TChannelId extends string = string> {
    private channels;
    private readyPromises;
    private messageHandlers;
    private channelConfigs;
    private executionContext;
    private logPrefix;
    constructor(config?: ServiceChannelManagerConfig);
    /**
     * Register channel configurations
     */
    registerConfigs(configs: Record<string, ServiceChannelConfig>): void;
    /**
     * Get channel configuration
     */
    getConfig(channelId: TChannelId): ServiceChannelConfig | undefined;
    /**
     * Get all channel configurations
     */
    getAllConfigs(): Record<string, ServiceChannelConfig>;
    /**
     * Initialize a service channel
     */
    initChannel(channelId: TChannelId): Promise<BroadcastChannel>;
    /**
     * Close a service channel
     */
    closeChannel(channelId: TChannelId): void;
    /**
     * Close all channels
     */
    closeAll(): void;
    /**
     * Wait for a channel to be ready
     */
    waitForChannel(channelId: TChannelId): Promise<void>;
    /**
     * Send a message to a channel
     */
    send<T>(target: TChannelId, type: string, data: T, options?: {
        correlationId?: string;
        source?: string;
    }): Promise<void>;
    /**
     * Broadcast a message to all initialized channels
     */
    broadcast<T>(type: string, data: T, source?: string): void;
    /**
     * Subscribe to messages on a channel
     */
    subscribe(channelId: TChannelId, handler: (msg: ChannelMessage) => void): () => void;
    /**
     * Handle incoming message
     */
    private handleIncomingMessage;
    /**
     * Check if channel is initialized
     */
    isInitialized(channelId: TChannelId): boolean;
    /**
     * Get all initialized channel IDs
     */
    getInitializedChannels(): TChannelId[];
    /**
     * Get channel status
     */
    getStatus(): Record<string, ChannelState>;
    /**
     * Get execution context
     */
    getExecutionContext(): string;
}
/**
 * Create a new ServiceChannelManager instance
 */
export declare function createServiceChannelManager<TChannelId extends string = string>(config?: ServiceChannelManagerConfig): ServiceChannelManager<TChannelId>;
/**
 * Get or create the default ServiceChannelManager
 */
export declare function getServiceChannelManager(config?: ServiceChannelManagerConfig): ServiceChannelManager;
/**
 * Reset the default manager (useful for testing)
 */
export declare function resetServiceChannelManager(): void;
//# sourceMappingURL=ServiceChannelManager.d.ts.map