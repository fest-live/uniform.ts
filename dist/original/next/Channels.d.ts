import { WReflectAction, type WReflectDescriptor, type WReq } from "./Interface";
export declare const RemoteChannels: Map<string, any>;
export declare const SELF_CHANNEL: {
    name: string;
    instance: ChannelHandler | null;
};
export declare const CHANNEL_MAP: Map<string, ChannelHandler | null>;
export declare const initChannelHandler: (channel?: string) => ChannelHandler | null;
export declare class RemoteChannelHelper {
    private channel;
    constructor(channel: string, options?: any);
    request(path: string[] | WReflectDescriptor, action: WReflectAction | any[], args: any[] | any, options?: any): Promise<any> | null | undefined;
    doImportModule(url: string, options: any): Promise<any> | null | undefined;
}
export declare const loadWorker: (WX: any) => Worker | null;
export declare const $createOrUseExistingChannel: (channel: string, options?: any, broadcast?: Worker | BroadcastChannel | MessagePort | null) => any;
export declare class ChannelHandler {
    private channel;
    private options;
    private forResolves;
    private broadcasts;
    constructor(channel: string, options?: any);
    createRemoteChannel(channel: string, options?: any, broadcast?: Worker | BroadcastChannel | MessagePort | null): any;
    getChannel(): string | null;
    request(path: string[] | WReflectAction, action: WReflectAction | any[], args: any[] | any, options?: any | string, toChannel?: string): Promise<any> | null | undefined;
    resolveResponse(reqId: string, result: any): Promise<any> | undefined;
    handleAndResponse(request: WReq, reqId: string, response?: ((result: any, _: any) => void) | null): Promise<void> | undefined;
}
export declare const createHostChannel: (channel?: string) => ChannelHandler | null;
export declare const createOrUseExistingChannel: (channel: string, options?: any, broadcast?: Worker | BroadcastChannel | MessagePort | null) => any;
//# sourceMappingURL=Channels.d.ts.map