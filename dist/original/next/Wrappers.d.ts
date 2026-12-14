type CrxSender = chrome.runtime.MessageSender;
type CrxSendResponse = (response: any) => void;
type CrxListener = (event: any, sender: CrxSender, sendResponse: CrxSendResponse) => void | Promise<void>;
/**
 * Chrome Extension Broadcast-like Channel
 * Acts like a BroadcastChannel but uses chrome.runtime messaging
 */
export declare class ChromeExtensionBroadcastChannel {
    private channelName;
    private listeners;
    constructor(channelName: string);
    addEventListener(type: "message", listener: (event: any, sender: CrxSender, sendResponse: CrxSendResponse) => void | Promise<void>): void;
    removeEventListener(type: "message", listener: (event: any, sender: CrxSender, sendResponse: CrxSendResponse) => void | Promise<void>): void;
    postMessage(message: any): void;
    close(): void;
}
/**
 * Unified Chrome Extension Tabs Channel
 * Acts like a BroadcastChannel but uses chrome.tabs messaging to communicate with content scripts
 * Supports both broadcast-to-multiple-tabs and current-tab-only targeting
 */
export declare class ChromeExtensionTabsChannel {
    private wrappedByOriginal;
    private wrappedListeners;
    private channelName;
    private mode;
    private tabFilter?;
    private tabIdGetter?;
    constructor(channelName: string, options?: {
        mode?: 'broadcast' | 'current-tab';
        tabFilter?: (tab: chrome.tabs.Tab) => boolean;
        tabIdGetter?: () => Promise<number> | number;
    });
    private startListening;
    addEventListener(type: "message", listener: CrxListener): void;
    removeEventListener(type: "message", listener: CrxListener): void;
    /**
     * Send message to specific tab
     */
    sendToTab(tabId: number, message: any): Promise<any>;
    /**
     * Send message to active/current tab
     */
    sendToActiveTab(message: any): Promise<any>;
    /**
     * Broadcast message to all matching tabs (only works in broadcast mode)
     */
    broadcastToTabs(message: any, options?: {
        allWindows?: boolean;
        tabFilter?: (tab: chrome.tabs.Tab) => boolean;
    }): Promise<any[]>;
    /**
     * Send message via chrome runtime (for service worker communication)
     */
    postMessage(message: any): Promise<void>;
    /**
     * Get current tab ID (convenience method)
     */
    getCurrentTabId(): Promise<number>;
    close(): void;
}
/**
 * Chrome Extension Port Channel
 * Adapts chrome.runtime.Port into a BroadcastChannel-like interface.
 */
export declare class ChromeExtensionPortChannel {
    private port;
    private channelName;
    private listeners;
    constructor(port: chrome.runtime.Port, channelName: string);
    addEventListener(type: "message", listener: (event: any) => void): void;
    removeEventListener(type: "message", listener: (event: any) => void): void;
    postMessage(message: any): void;
    close(): void;
}
export {};
//# sourceMappingURL=Wrappers.d.ts.map