/**
 * Chrome Extension Observable API
 *
 * Observable wrappers for Chrome Extension messaging.
 */
import { type Subscription, type Observer } from "./Observable";
import type { ChannelMessage, InvokerHandler } from "../types/Interface";
export interface ChromeMessage<T = any> extends ChannelMessage {
    _sender?: chrome.runtime.MessageSender;
    _tabId?: number;
    _frameId?: number;
}
export interface PortInfo {
    name: string;
    tabId?: number;
    frameId?: number;
    url?: string;
}
export interface ChromeObservableOptions {
    filterSender?: (sender: chrome.runtime.MessageSender) => boolean;
    filterMessage?: (message: any) => boolean;
    asyncResponse?: boolean;
}
declare abstract class BaseChromeObservable<T = ChromeMessage> {
    protected _subs: Set<Observer<T>>;
    protected _listening: boolean;
    protected _cleanup: (() => void) | null;
    abstract send(msg: T): void;
    subscribe(observer: Observer<T> | ((v: T) => void)): Subscription;
    protected abstract _activate(): void;
    protected _deactivate(): void;
    protected _dispatch(value: T): void;
    close(): void;
}
export declare class ChromeRuntimeObservable extends BaseChromeObservable<ChromeMessage> {
    private _handler?;
    private _options;
    private _pending;
    constructor(_handler?: InvokerHandler<ChromeMessage> | undefined, _options?: ChromeObservableOptions);
    send(msg: ChromeMessage): void;
    request(msg: ChromeMessage): Promise<any>;
    protected _activate(): void;
}
export declare class ChromeTabsObservable extends BaseChromeObservable<ChromeMessage> {
    private _tabId?;
    private _options;
    constructor(_tabId?: number | undefined, _options?: ChromeObservableOptions);
    setTabId(id: number): void;
    send(msg: ChromeMessage): void;
    protected _activate(): void;
}
export declare class ChromePortObservable extends BaseChromeObservable<ChromeMessage> {
    private _portName;
    private _tabId?;
    private _port;
    private _info;
    constructor(_portName: string, _tabId?: number | undefined);
    connect(): void;
    send(msg: ChromeMessage): void;
    private _setupListeners;
    protected _activate(): void;
    protected _deactivate(): void;
    get portInfo(): PortInfo | null;
    get isConnected(): boolean;
}
export declare class ChromeExternalObservable extends BaseChromeObservable<ChromeMessage> {
    private _extensionId?;
    constructor(_extensionId?: string | undefined);
    send(msg: ChromeMessage): void;
    protected _activate(): void;
}
export declare function createChromeRequestHandler(channelName: string, handlers: Record<string, (args: any[], data: ChromeMessage) => any | Promise<any>>): InvokerHandler<ChromeMessage>;
export declare const ChromeObservableFactory: {
    runtime: (handler?: InvokerHandler<ChromeMessage>, options?: ChromeObservableOptions) => ChromeRuntimeObservable;
    tabs: (tabId?: number, options?: ChromeObservableOptions) => ChromeTabsObservable;
    port: (name: string, tabId?: number) => ChromePortObservable;
    external: (extensionId?: string) => ChromeExternalObservable;
};
export {};
//# sourceMappingURL=ChromeObservable.d.ts.map