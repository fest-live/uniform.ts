export type ConnectionDirection = "incoming" | "outgoing";
export type ConnectionStatus = "active" | "closed";
export interface ConnectionInfo<TTransport extends string = string> {
    id: string;
    localChannel: string;
    remoteChannel: string;
    sender: string;
    transportType: TTransport;
    direction: ConnectionDirection;
    status: ConnectionStatus;
    createdAt: number;
    updatedAt: number;
    lastNotifyAt?: number;
    metadata?: Record<string, any>;
}
export interface ConnectionEvent<TTransport extends string = string> {
    type: "connected" | "notified" | "disconnected";
    connection: ConnectionInfo<TTransport>;
    timestamp: number;
    payload?: any;
}
export interface QueryConnectionsOptions<TTransport extends string = string> {
    channel?: string;
    localChannel?: string;
    remoteChannel?: string;
    sender?: string;
    transportType?: TTransport;
    direction?: ConnectionDirection;
    status?: ConnectionStatus;
    includeClosed?: boolean;
}
export interface RegisterConnectionParams<TTransport extends string = string> {
    localChannel: string;
    remoteChannel: string;
    sender: string;
    transportType: TTransport;
    direction: ConnectionDirection;
    metadata?: Record<string, any>;
}
export declare function queryConnections<TTransport extends string = string>(connections: Iterable<ConnectionInfo<TTransport>>, query?: QueryConnectionsOptions<TTransport>): ConnectionInfo<TTransport>[];
export declare class ConnectionRegistry<TTransport extends string = string> {
    private _createId;
    private _emitEvent?;
    private _connections;
    constructor(_createId: () => string, _emitEvent?: ((event: ConnectionEvent<TTransport>) => void) | undefined);
    register(params: RegisterConnectionParams<TTransport>): ConnectionInfo<TTransport>;
    markNotified(connection: ConnectionInfo<TTransport>, payload?: any): void;
    closeByChannel(channel: string): void;
    closeAll(): void;
    query(query?: QueryConnectionsOptions<TTransport>): ConnectionInfo<TTransport>[];
    values(): ConnectionInfo<TTransport>[];
    clear(): void;
}
//# sourceMappingURL=ConnectionModel.d.ts.map