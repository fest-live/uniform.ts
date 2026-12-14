/**
 * Channel Message Handler - Unified message routing
 *
 * Delegates to core/TransportCore and core/RequestHandler.
 * Simplified wrapper providing Observable-style message handling.
 */
import { type TransportTarget } from "../../core/TransportCore";
import type { ChannelMessage, Subscriber } from "../observable/Observable";
import type { WReq } from "../types/Interface";
export type MessageType = "request" | "response" | "event" | "ping" | "pong";
export type RespondFn<T = any> = (result: T, transfer?: Transferable[]) => void | Promise<void>;
export type MessageHandlerCallback<T = ChannelMessage> = (data: T, respond: RespondFn<T>) => void | Promise<void>;
export interface ChannelSubscriber<T = ChannelMessage> extends Subscriber<T> {
    request?(msg: T): Promise<any>;
}
interface PendingRequest {
    resolve: (value: any) => void;
    reject: (error: Error) => void;
    timestamp: number;
}
export type { TransportTarget };
export declare function makeChannelMessageHandler(transport: TransportTarget, channelName: string, handler?: MessageHandlerCallback<ChannelMessage>): (subscriber: ChannelSubscriber<ChannelMessage>) => () => void;
export declare class ChannelMessageObservable {
    private _transport;
    private _channelName;
    private _pending;
    private _subs;
    private _cleanup;
    private _send;
    private _active;
    constructor(_transport: TransportTarget, _channelName: string);
    subscribe(observer: {
        next?: (v: ChannelMessage) => void;
        error?: (e: Error) => void;
        complete?: () => void;
    }): {
        unsubscribe: () => void;
    };
    next(msg: ChannelMessage, transfer?: Transferable[]): void;
    request(msg: Omit<ChannelMessage, "reqId"> & {
        reqId?: string;
    }): Promise<any>;
    private _activate;
    private _deactivate;
}
export declare function createChannelRequestHandler(channelName: string, options?: {
    onRequest?: (req: WReq) => void;
    onResponse?: (res: any) => void;
}): MessageHandlerCallback<ChannelMessage>;
export declare class ObservableRequestDispatcher {
    private _channelName;
    private _targetChannel;
    private _pending;
    private _subscriber;
    constructor(_channelName: string, _targetChannel: string);
    connect(subscriber: ChannelSubscriber<ChannelMessage>): void;
    disconnect(): void;
    handleMessage(data: ChannelMessage): void;
    dispatch(action: string, path: string[], args: any[]): Promise<any>;
}
export type { PendingRequest, MessageHandlerCallback as ChannelMessageCallback };
//# sourceMappingURL=ChannelMessageHandler.d.ts.map