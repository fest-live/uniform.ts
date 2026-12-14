import { type ChannelHandler } from "./Channels";
import { WReflectAction, type WReflectDescriptor } from "./Interface";
export declare class RequestProxyHandlerV2 {
    hostChannelInstance: ChannelHandler | null;
    options: any;
    constructor(hostChannelInstance?: ChannelHandler | null, options?: any);
    dispatch(action: WReflectAction, args: any[]): any;
}
export declare class DispatchProxyHandler implements ProxyHandler<Function> {
    dispatcher: any;
    constructor(dispatcher: any);
    get(...args: any[]): any;
    set(...args: any[]): any;
    has(...args: any[]): any;
    deleteProperty(...args: any[]): any;
    getOwnPropertyDescriptor(...args: any[]): any;
    getPrototypeOf(...args: any[]): any;
    setPrototypeOf(...args: any[]): any;
    isExtensible(...args: any[]): any;
    preventExtensions(...args: any[]): any;
    ownKeys(...args: any[]): any;
    apply(...args: any[]): any;
    call(...args: any[]): any;
    construct(...args: any[]): any;
}
export declare const makeRequestProxy: (descriptor: WReflectDescriptor, options: any) => any;
export declare const wrapChannel: (connectChannel: string, hostChannelInstance?: ChannelHandler | null) => any;
//# sourceMappingURL=RequestProxy.d.ts.map