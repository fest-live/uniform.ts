/**
 * Channel Handler - Legacy Re-exports
 *
 * @deprecated Use UnifiedChannel instead.
 * This file is kept for backward compatibility.
 */
import { WReflectAction, type WReflectDescriptor, type WReq } from "../types/Interface";
export declare const RemoteChannels: Map<string, any>;
export declare const SELF_CHANNEL: {
    name: string;
    instance: ChannelHandler | null;
};
export declare const CHANNEL_MAP: Map<string, ChannelHandler | null>;
export declare const loadWorker: (WX: any) => Worker | null;
/** @deprecated Use UnifiedChannel.remote() instead */
export declare class RemoteChannelHelper {
    private channelName;
    private options;
    private _channel;
    constructor(channelName: string, options?: any);
    request(path: string[] | WReflectDescriptor, action: WReflectAction | any[], args: any[] | any, options?: any): Promise<any> | null;
    doImportModule(url: string, options: any): Promise<any> | null;
}
/** @deprecated Use UnifiedChannel instead */
export declare class ChannelHandler {
    private channel;
    private options;
    private _unified;
    private broadcasts;
    constructor(channel: string, options?: any);
    createRemoteChannel(channel: string, options?: any, broadcast?: Worker | BroadcastChannel | MessagePort | null): Promise<RemoteChannelHelper>;
    getChannel(): string;
    request(path: string[] | WReflectAction, action: WReflectAction | any[], args: any[] | any, options?: any | string, toChannel?: string): Promise<any> | null;
    resolveResponse(reqId: string, result: any): Promise<any>;
    handleAndResponse(request: WReq, reqId: string, responseFn?: (result: any, transfer: any[]) => void): Promise<void>;
    close(): void;
}
/** @deprecated Use createUnifiedChannel instead */
export declare const initChannelHandler: (channel?: string) => ChannelHandler | null;
/** @deprecated Use createUnifiedChannel instead */
export declare const createHostChannel: (channel?: string) => ChannelHandler | null;
/** @deprecated Use UnifiedChannel.attach() instead */
export declare const createOrUseExistingChannel: (channel: string, options?: any, broadcast?: Worker | BroadcastChannel | MessagePort | null) => ChannelHandler | Promise<RemoteChannelHelper> | null;
/** @deprecated Internal use */
export declare const $createOrUseExistingChannel: (channel: string, options?: any, broadcast?: Worker | BroadcastChannel | MessagePort | null) => any;
//# sourceMappingURL=Channels.d.ts.map