/**
 * Worker Entry Point - Multi-Channel Support
 *
 * This worker context supports:
 * - Multiple channel creation/initialization
 * - Observing new incoming channel connections
 * - Dynamic channel addition after initialization
 * - Connection from remote/host contexts
 */
import { ChannelContext, type ChannelEndpoint, type ChannelContextOptions, type QueryConnectionsOptions, type ContextConnectionInfo } from "../channel/ChannelContext";
import { ChannelSubject, type Subscription } from "../observable/Observable";
/** Incoming connection event */
export interface IncomingConnection {
    /** Connection ID */
    id: string;
    /** Channel name */
    channel: string;
    /** Sender context name */
    sender: string;
    /** Connection type */
    type: "channel" | "port" | "broadcast" | "socket";
    /** MessagePort if provided */
    port?: MessagePort;
    /** Timestamp */
    timestamp: number;
    /** Connection options */
    options?: any;
}
/** Channel created event */
export interface ChannelCreatedEvent {
    /** Channel name */
    channel: string;
    /** Endpoint reference */
    endpoint: ChannelEndpoint;
    /** Remote sender */
    sender: string;
    /** Timestamp */
    timestamp: number;
}
/** Worker context configuration */
export interface WorkerContextConfig extends ChannelContextOptions {
    /** Worker name/identifier */
    workerName?: string;
    /** Auto-accept incoming channels */
    autoAcceptChannels?: boolean;
    /** Channel whitelist (if set, only these channels are accepted) */
    allowedChannels?: string[];
    /** Maximum concurrent channels */
    maxChannels?: number;
}
/**
 * WorkerContext - Manages channels within a Worker
 *
 * Supports observing new incoming connections from host/remote contexts.
 */
export declare class WorkerContext {
    private _context;
    private _config;
    private _subscriptions;
    private _incomingConnections;
    private _channelCreated;
    private _channelClosed;
    constructor(config?: WorkerContextConfig);
    /**
     * Observable: New incoming connection requests
     */
    get onConnection(): ChannelSubject<IncomingConnection>;
    /**
     * Observable: Channel created events
     */
    get onChannelCreated(): ChannelSubject<ChannelCreatedEvent>;
    /**
     * Observable: Channel closed events
     */
    get onChannelClosed(): ChannelSubject<{
        channel: string;
        timestamp: number;
    }>;
    /**
     * Subscribe to incoming connections
     */
    subscribeConnections(handler: (conn: IncomingConnection) => void): Subscription;
    /**
     * Subscribe to channel creation
     */
    subscribeChannelCreated(handler: (event: ChannelCreatedEvent) => void): Subscription;
    /**
     * Accept an incoming connection and create the channel
     */
    acceptConnection(connection: IncomingConnection): ChannelEndpoint | null;
    /**
     * Create a new channel in this worker context
     */
    createChannel(name: string, options?: any): ChannelEndpoint;
    /**
     * Get an existing channel
     */
    getChannel(name: string): ChannelEndpoint | undefined;
    /**
     * Check if channel exists
     */
    hasChannel(name: string): boolean;
    /**
     * Get all channel names
     */
    getChannelNames(): string[];
    /**
     * Query currently tracked channel connections in this worker.
     */
    queryConnections(query?: QueryConnectionsOptions): ContextConnectionInfo[];
    /**
     * Notify active connections (useful for worker<->host sync).
     */
    notifyConnections(payload?: any, query?: QueryConnectionsOptions): number;
    /**
     * Close a specific channel
     */
    closeChannel(name: string): boolean;
    /**
     * Get the underlying context
     */
    get context(): ChannelContext;
    /**
     * Get worker configuration
     */
    get config(): Readonly<Required<WorkerContextConfig>>;
    private _setupMessageListener;
    private _handleIncomingMessage;
    private _handleCreateChannel;
    private _handleConnectChannel;
    private _handleAddPort;
    private _handleListChannels;
    private _handleCloseChannel;
    private _canAcceptChannel;
    private _postChannelCreated;
    close(): void;
}
/**
 * Get or create the worker context singleton
 */
export declare function getWorkerContext(config?: WorkerContextConfig): WorkerContext;
/**
 * Initialize worker context with config
 */
export declare function initWorkerContext(config?: WorkerContextConfig): WorkerContext;
/**
 * Subscribe to incoming connections in the global worker context
 */
export declare function onWorkerConnection(handler: (conn: IncomingConnection) => void): Subscription;
/**
 * Subscribe to channel creation in the global worker context
 */
export declare function onWorkerChannelCreated(handler: (event: ChannelCreatedEvent) => void): Subscription;
import { Responder, BidirectionalInvoker, detectContextType, detectTransportType, type ContextType, type IncomingInvocation } from "../proxy/Invoker";
/**
 * Get the worker's Responder (for handling incoming invocations)
 */
export declare function getWorkerResponder(channel?: string): Responder;
/**
 * Get the worker's bidirectional Invoker
 */
export declare function getWorkerInvoker(channel?: string): BidirectionalInvoker;
/**
 * Expose an object for remote invocation from the worker
 */
export declare function exposeFromWorker(name: string, obj: any): void;
/**
 * Subscribe to incoming invocations in the worker
 */
export declare function onWorkerInvocation(handler: (inv: IncomingInvocation) => void): Subscription;
/**
 * Create a proxy to invoke methods on the host from the worker
 */
export declare function createHostProxy<T = any>(hostChannel?: string, basePath?: string[]): T;
/**
 * Import a module in the host context from the worker
 */
export declare function importInHost<T = any>(url: string, hostChannel?: string): Promise<T>;
export { detectContextType, detectTransportType };
export type { ContextType, IncomingInvocation };
export declare const workerContext: WorkerContext;
//# sourceMappingURL=Worker.d.ts.map