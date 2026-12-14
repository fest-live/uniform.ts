/**
 * WebRTC DataChannel Transport
 *
 * P2P communication using WebRTC DataChannels.
 * Enables direct browser-to-browser communication without a server relay.
 *
 * Features:
 * - Peer-to-peer messaging
 * - Binary data support
 * - Ordered/unordered delivery
 * - Reliable/unreliable modes
 * - SCTP-based flow control
 */
import { ChannelSubject, type Subscription, type Observer } from "../observable/Observable";
import type { ChannelMessage } from "../types/Interface";
export interface RTCMessage<T = any> extends ChannelMessage {
    peerId?: string;
    dataChannelLabel?: string;
    binary?: boolean;
}
export interface RTCTransportConfig {
    /** ICE servers for STUN/TURN */
    iceServers?: RTCIceServer[];
    /** Data channel options */
    dataChannelOptions?: RTCDataChannelInit;
    /** Signaling method */
    signaling?: RTCSignaling;
    /** Auto-negotiate on connect */
    autoNegotiate?: boolean;
    /** Binary serialization format */
    binaryFormat?: "json" | "cbor" | "msgpack";
    /** Connection timeout (ms) */
    connectionTimeout?: number;
}
export interface RTCSignaling {
    /** Send signaling message to peer */
    send(peerId: string, message: RTCSignalMessage): void | Promise<void>;
    /** Subscribe to signaling messages */
    onMessage(handler: (message: RTCSignalMessage) => void): Subscription | (() => void);
}
export interface RTCSignalMessage {
    type: "offer" | "answer" | "ice-candidate" | "disconnect";
    fromPeerId: string;
    toPeerId: string;
    sdp?: string;
    candidate?: RTCIceCandidateInit;
}
export interface RTCPeerInfo {
    id: string;
    connectionState: RTCPeerConnectionState;
    iceConnectionState: RTCIceConnectionState;
    dataChannelState: RTCDataChannelState;
    connectedAt?: number;
    lastSeen?: number;
}
export declare class RTCPeerTransport {
    private _channelName;
    private _config;
    private _pc;
    private _channel;
    private _subs;
    private _pending;
    private _localId;
    private _remoteId;
    private _state;
    private _channelState;
    private _iceCandidates;
    private _iceGatheringComplete;
    constructor(_channelName: string, _config?: RTCTransportConfig);
    private _setupPeerConnection;
    private _setupDataChannel;
    /**
     * Create offer to initiate connection
     */
    createOffer(remoteId: string): Promise<RTCSignalMessage>;
    /**
     * Handle incoming offer
     */
    handleOffer(signal: RTCSignalMessage): Promise<RTCSignalMessage>;
    /**
     * Handle incoming answer
     */
    handleAnswer(signal: RTCSignalMessage): Promise<void>;
    /**
     * Handle incoming ICE candidate
     */
    addIceCandidate(signal: RTCSignalMessage): Promise<void>;
    /**
     * Send message to peer
     */
    send(msg: RTCMessage, binary?: boolean): void;
    /**
     * Send request and wait for response
     */
    request(msg: RTCMessage): Promise<any>;
    subscribe(observer: Observer<RTCMessage> | ((v: RTCMessage) => void)): Subscription;
    private _encodeBinary;
    private _decodeBinary;
    close(): void;
    get localId(): string;
    get remoteId(): string | null;
    get connectionState(): RTCPeerConnectionState;
    get channelState(): RTCDataChannelState | null;
    get state(): ChannelSubject<RTCPeerConnectionState>;
    get channelStateObservable(): ChannelSubject<RTCDataChannelState>;
    get iceCandidates(): RTCIceCandidateInit[];
    get channelName(): string;
}
export declare class RTCPeerManager {
    private _channelName;
    private _config;
    private _peers;
    private _localId;
    private _subs;
    private _signalingCleanup;
    private _peerEvents;
    constructor(_channelName: string, _config?: RTCTransportConfig);
    private _setupSignaling;
    private _getOrCreatePeer;
    private _removePeer;
    /**
     * Connect to a peer
     */
    connect(peerId: string): Promise<RTCPeerTransport>;
    /**
     * Send to specific peer
     */
    send(peerId: string, msg: RTCMessage): void;
    /**
     * Broadcast to all peers
     */
    broadcast(msg: RTCMessage): void;
    /**
     * Request from specific peer
     */
    request(peerId: string, msg: RTCMessage): Promise<any>;
    subscribe(observer: Observer<RTCMessage> | ((v: RTCMessage) => void)): Subscription;
    onPeerEvent(handler: (e: {
        type: "connected" | "disconnected" | "failed";
        peerId: string;
    }) => void): Subscription;
    getPeers(): Map<string, RTCPeerInfo>;
    close(): void;
    get localId(): string;
    get peerCount(): number;
    get channelName(): string;
}
/**
 * Simple signaling using BroadcastChannel (for same-origin peers)
 */
export declare function createBroadcastSignaling(channelName: string): RTCSignaling & {
    close(): void;
};
export declare const RTCTransportFactory: {
    createPeer: (name: string, config?: RTCTransportConfig) => RTCPeerTransport;
    createManager: (name: string, config?: RTCTransportConfig) => RTCPeerManager;
    createSignaling: (name: string) => RTCSignaling & {
        close(): void;
    };
};
//# sourceMappingURL=RTCDataChannelTransport.d.ts.map