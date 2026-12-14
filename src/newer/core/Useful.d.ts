export type dT = object | Function;
export type rT = WeakRef<dT>;
export type MPromise<T extends unknown> = Promise<T> | T | null;
export type IWrap<T extends unknown> = {
    [pT in keyof T]: MPromise<pT> | IWrap<pT>;
};
export type ExChanger = any;
export declare const Transferable: (ArrayBufferConstructor | {
    new (): MessagePort;
    prototype: MessagePort;
} | {
    new (underlyingSource: UnderlyingByteSource, strategy?: {
        highWaterMark?: number;
    }): ReadableStream<Uint8Array<ArrayBuffer>>;
    new <R = any>(underlyingSource: UnderlyingDefaultSource<R>, strategy?: QueuingStrategy<R>): ReadableStream<R>;
    new <R = any>(underlyingSource?: UnderlyingSource<R>, strategy?: QueuingStrategy<R>): ReadableStream<R>;
    prototype: ReadableStream;
} | {
    new <W = any>(underlyingSink?: UnderlyingSink<W>, strategy?: QueuingStrategy<W>): WritableStream<W>;
    prototype: WritableStream;
} | {
    new <I = any, O = any>(transformer?: Transformer<I, O>, writableStrategy?: QueuingStrategy<I>, readableStrategy?: QueuingStrategy<O>): TransformStream<I, O>;
    prototype: TransformStream;
} | {
    new (): ImageBitmap;
    prototype: ImageBitmap;
} | {
    new (image: CanvasImageSource, init?: VideoFrameInit): VideoFrame;
    new (data: AllowSharedBufferSource, init: VideoFrameBufferInit): VideoFrame;
    prototype: VideoFrame;
} | {
    new (width: number, height: number): OffscreenCanvas;
    prototype: OffscreenCanvas;
} | {
    new (): RTCDataChannel;
    prototype: RTCDataChannel;
} | {
    new (init: AudioDataInit): AudioData;
    prototype: AudioData;
} | {
    new (): WebTransportReceiveStream;
    prototype: WebTransportReceiveStream;
})[];
export declare const FORBIDDEN_KEYS: Set<string>;
export declare const doOnlyAfterResolve: <T extends unknown | any>(meta: MPromise<T>, cb: (u: T) => MPromise<T> | null | void) => MPromise<any> | null | void;
//# sourceMappingURL=Useful.d.ts.map