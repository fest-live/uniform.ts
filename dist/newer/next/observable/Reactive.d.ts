/** The reactive hook key object.ts probes for (`$affected` in object.ts). */
export declare const REACTIVE_HOOK: unique symbol;
/** The per-target registry key object.ts stores its `Subscript` under. */
export declare const REGISTRY_HOOK: unique symbol;
/** Trigger name used for changes that arrived from a remote context. */
export declare const REMOTE_TRIGGER = "remote";
/** Event type used to carry a remote change over a channel. */
export declare const REMOTE_CHANGE_EVENT = "remote-change";
/** Observer callback shape used by object.ts `affected()`. */
export type ReactiveCallback = (value: any, name?: string | symbol | null, oldValue?: any, trigger?: string | null, ...etc: any[]) => void;
/** Options accepted by object.ts `affected()`. */
export type ReactiveOptions = {
    affectTypes?: Iterable<string> | string | null;
    triggers?: Iterable<string> | string | null;
    triggerImmediately?: boolean;
} | Iterable<string> | string | null | undefined;
/**
 * Attach the object.ts reactive hook to a uniform observable.
 *
 * The returned disposer removes the hook — the observable itself stays usable.
 *
 * @param observable - uniform `Observable` / `ChannelSubject` / `ChannelObservable`
 * @param source     - optional label reported as the `name` of every event
 */
export declare const makeReactive: <T = any>(observable: {
    subscribe: (observerOrNext: any) => {
        unsubscribe: () => void;
    };
}, source?: string) => (() => void) & {
    [REACTIVE_HOOK]: (cb: ReactiveCallback, prop?: any, options?: ReactiveOptions) => () => void;
};
/**
 * Subscribe to a uniform observable with the object.ts callback shape.
 *
 * Mirrors `affected(source, cb)` from `@fest-lib/object` without importing it.
 */
export declare const affectedBy: <T = any>(observable: {
    subscribe: (observerOrNext: any) => {
        unsubscribe: () => void;
    };
}, cb: ReactiveCallback, prop?: string | symbol | null, options?: ReactiveOptions) => (() => void);
/**
 * Wrap a uniform observable so it can be consumed by `affected()` from
 * `@fest-lib/object` — the trigger interface object.ts looks for.
 */
export declare const reactive: <T = any>(observable: {
    subscribe: (observerOrNext: any) => {
        unsubscribe: () => void;
    };
}, source?: string) => (() => void) & {
    [REACTIVE_HOOK]: (cb: ReactiveCallback, prop?: any, options?: ReactiveOptions) => () => void;
};
/**
 * A `ChannelSubject` that is reactive for object.ts out of the box.
 * WHY: uniform channels are the transport; object.ts refs are the state.
 *      Bridging them at the source keeps call sites free of adapter code.
 */
export declare const createReactiveSubject: <T = any>(subject: {
    subscribe: (observerOrNext: any) => {
        unsubscribe: () => void;
    };
    next: (v: T) => void;
}, source?: string) => {
    subscribe: (observerOrNext: any) => {
        unsubscribe: () => void;
    };
    next: (v: T) => void;
};
/** A change that arrived from a remote context. */
export type RemoteChange = {
    /** Property that changed. */
    prop: string;
    /** Value before the remote write. */
    oldValue: any;
    /** Value after the remote write. */
    newValue: any;
    /** Channel the change came from. */
    channel?: string;
    /** Channel that sent the change. */
    sender?: string;
};
/**
 * Subscribe to remote changes of an observed target.
 *
 * WHY: a remote write must wake the local reactivity. This is the explicit
 * counterpart of {@link notifyRemoteChange} — the local side listens, the
 * remote side notifies.
 *
 * @param target - the exposed object (the same one the remote writes into)
 * @param listener - called with the change
 * @returns a disposer
 */
export declare const onRemoteChange: (target: any, listener: (change: RemoteChange) => void) => (() => void);
/**
 * Emit a remote change on an observed target.
 *
 * WHY: a remote write must wake the local reactivity. This is the explicit
 * counterpart of {@link notifyRemoteChange} — the local side listens, the
 * remote side notifies.
 *
 * Two channels are woken:
 * - the explicit `onRemoteChange` listeners, and
 * - the `@fest-lib/object` reactivity of the target, when it is an
 *   observable. The trigger is emitted through the target's own registry
 *   (`Symbol.for("@registry")`) with the `remote` trigger name, so
 *   `affected(target, cb)` in object.ts sees the change.
 *
 * INVARIANT: never throws — a failed notification must not break the remote
 * call that produced it.
 */
export declare const notifyRemoteChange: (target: any, prop: string, oldValue: any, newValue: any, meta?: {
    channel?: string;
    sender?: string;
}) => void;
/** A transport able to deliver a change notification to a remote context. */
export type RemoteChangeTransport = {
    /** Send a change to the remote context. */
    send: (change: RemoteChange) => void;
    /** Channel the remote context listens on. */
    channel?: string;
};
/**
 * Bind a local object's properties to a remote context — two-way.
 *
 * WHY: a remote `set` wakes the local reactivity (see
 * {@link notifyRemoteChange}). The opposite direction — a LOCAL change must
 * reach the remote — needs a transport. This binding provides it: local
 * changes are sent to the remote, and the remote's changes are applied here.
 *
 * INVARIANT:
 * - the local value is the source of truth for LOCAL changes (the remote is
 *   told, not asked),
 * - a change that ARRIVED from the remote is not sent back (no echo loop),
 * - the polling interval is a fallback — an observable target is watched
 *   through its own trigger instead.
 *
 * @param target - the local object to mirror
 * @param transport - how to reach the remote context
 * @param options - remote channel + the properties to mirror
 */
export declare const bindRemoteChanges: (target: any, transport: RemoteChangeTransport, options: {
    remoteChannel: string;
    props?: string[] | null;
    interval?: number;
}) => (() => void);
/**
 * Apply a change that arrived from a remote context to a bound local target.
 *
 * WHY: the remote side sends the change as an `event` message. The receiving
 * context applies it locally (through the reactive surface) and does NOT send
 * it back — the binding's echo guard handles that.
 */
export declare const applyRemoteChange: (target: any, change: RemoteChange) => void;
//# sourceMappingURL=Reactive.d.ts.map