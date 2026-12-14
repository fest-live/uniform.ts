/**
 * Socket.IO Observable API
 *
 * Observable wrapper for Socket.IO client.
 */
import { ChannelSubject, type Subscription, type Observer } from "./Observable";
import type { ChannelMessage } from "../types/Interface";
export interface SocketIOLike {
    on(event: string, listener: (...args: any[]) => void): void;
    off(event: string, listener: (...args: any[]) => void): void;
    emit(event: string, ...args: any[]): void;
    connect?(): void;
    disconnect?(): void;
    connected?: boolean;
}
export interface SocketMessage<T = any> extends ChannelMessage {
    event?: string;
    room?: string;
    ack?: (response: any) => void;
}
export interface SocketObservableOptions {
    events?: string[];
    defaultEvent?: string;
    autoConnect?: boolean;
}
export declare class SocketIOObservable {
    private _socket;
    private _channelName;
    private _options;
    private _subs;
    private _pending;
    private _listening;
    private _cleanups;
    private _events;
    private _defaultEvent;
    private _state;
    constructor(_socket: SocketIOLike, _channelName: string, _options?: SocketObservableOptions);
    send(msg: SocketMessage, event?: string): void;
    emit(event: string, data: any): void;
    request(msg: SocketMessage, event?: string): Promise<any>;
    subscribe(observer: Observer<SocketMessage> | ((v: SocketMessage) => void)): Subscription;
    private _activate;
    private _deactivate;
    close(): void;
    get socket(): SocketIOLike;
    get channelName(): string;
    get isConnected(): boolean;
    get state(): ChannelSubject<"error" | "disconnected" | "connecting" | "connected">;
}
export declare class SocketIORoomObservable {
    private _parent;
    private _roomName;
    private _subs;
    private _parentSub;
    constructor(_parent: SocketIOObservable, _roomName: string);
    send(msg: SocketMessage): void;
    subscribe(observer: Observer<SocketMessage> | ((v: SocketMessage) => void)): Subscription;
    get roomName(): string;
}
export declare function createSocketRequestHandler(channelName: string, handlers: Record<string, (args: any[], data: SocketMessage) => any | Promise<any>>): (data: SocketMessage) => void;
export declare const SocketIOObservableFactory: {
    create: (socket: SocketIOLike, channelName: string, options?: SocketObservableOptions) => SocketIOObservable;
    room: (parent: SocketIOObservable, roomName: string) => SocketIORoomObservable;
};
export declare function createSocketObservable(socket: SocketIOLike, channelName: string, options?: SocketObservableOptions): SocketIOObservable;
//# sourceMappingURL=SocketIOObservable.d.ts.map