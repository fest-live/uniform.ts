/*
 * Filename: Reactive.ts
 * FullPath: modules/projects/uniform.ts/src/newer/next/observable/Reactive.ts
 * FIND:uniform-reactive
 * TAG:uniform,reactive,object-lib
 * WHY: Bridge `@fest-lib/uniform` observables to the `@fest-lib/object` reactive core.
 * INVARIANT: uniform must not import `@fest-lib/object` at module scope (peer optional,
 *            and object.ts is a different layer). The bridge is duck-typed on
 *            `Symbol.for("@subscribe")` — the symbol object.ts already probes for.
 *
 * The reactive protocol (object.ts side):
 *   - `target[Symbol.for("@subscribe")] === (cb, prop?, options?) => disposer`
 *   - `affected(target, cb)` finds that symbol and subscribes through it.
 *   - `isObservable(target)` is true when the symbol is present.
 *
 * So a uniform Observable becomes reactive for object.ts / lure / style-lib by
 * exposing that one method — no import of object.ts required.
 */

/** The reactive hook key object.ts probes for (`$affected` in object.ts). */
export const REACTIVE_HOOK = Symbol.for("@subscribe");

/** The per-target registry key object.ts stores its `Subscript` under. */
export const REGISTRY_HOOK = Symbol.for("@registry");

/** Trigger name used for changes that arrived from a remote context. */
export const REMOTE_TRIGGER = "remote";

/** Event type used to carry a remote change over a channel. */
export const REMOTE_CHANGE_EVENT = "remote-change";

/** Observer callback shape used by object.ts `affected()`. */
export type ReactiveCallback = (
    value: any,
    name?: string | symbol | null,
    oldValue?: any,
    trigger?: string | null,
    ...etc: any[]
) => void;

/** Options accepted by object.ts `affected()`. */
export type ReactiveOptions = {
    affectTypes?: Iterable<string> | string | null;
    triggers?: Iterable<string> | string | null;
    triggerImmediately?: boolean;
} | Iterable<string> | string | null | undefined;

/** The options-object shape of `ReactiveOptions`. */
type ReactiveOptionsObject = {
    affectTypes?: Iterable<string> | string | null;
    triggers?: Iterable<string> | string | null;
    triggerImmediately?: boolean;
};

type HookHost = {
    [REACTIVE_HOOK]?: (cb: ReactiveCallback, prop?: string | symbol | null, options?: ReactiveOptions) => (() => void) | void;
};

const isOptionsObject = (options: ReactiveOptions): options is ReactiveOptionsObject =>
    !!options && typeof options === "object" && !Array.isArray(options) &&
    ("affectTypes" in options || "triggers" in options || "triggerImmediately" in options);

/**
 * Trigger filter, matching object.ts `normalizeTriggerFilter` / `triggerFilterAllows`.
 *
 * COMPAT: object.ts `affected(obj, cb)` (the callback-shorthand) passes the
 * default `() => {}` function as `options` — a function is neither an options
 * object nor an iterable. object.ts resolves that to the wildcard filter, so
 * the bridge must allow every trigger instead of throwing.
 */
const triggerFilterAllows = (options: ReactiveOptions, trigger: string): boolean => {
    if (options == null) return true;
    if (isOptionsObject(options)) {
        const raw = options.affectTypes ?? options.triggers;
        if (raw == null) return true;
        const list = typeof raw === "string" ? [raw] : [...raw];
        return list.some((name) => name === "*" || name === "all" || name === trigger);
    }
    if (typeof options === "string") {
        return options === "*" || options === "all" || options === trigger;
    }
    if (typeof (options as any)[Symbol.iterator] === "function") {
        return [...(options as Iterable<string>)].some(
            (name) => name === "*" || name === "all" || name === trigger,
        );
    }
    // Non-iterable, non-object (function) — object.ts treats it as the wildcard.
    return true;
};

/**
 * Initial-event policy, matching object.ts `normalizeAffectedOptions`.
 * COMPAT: `affected()` defaults `triggerImmediately` to true; `effect()` uses
 * false. The bridge follows `affected()` — the subscription entry point.
 */
const shouldFireImmediately = (options: ReactiveOptions): boolean => {
    if (options == null) return true;
    if (isOptionsObject(options)) return options.triggerImmediately !== false;
    return true;
};

/** Current value of a uniform source, when it exposes one. */
const currentValueOf = (observable: any): any => {
    try {
        return typeof observable?.getValue === "function" ? observable.getValue() : undefined;
    } catch {
        return undefined;
    }
};

/**
 * Attach the object.ts reactive hook to a uniform observable.
 *
 * The returned disposer removes the hook — the observable itself stays usable.
 *
 * @param observable - uniform `Observable` / `ChannelSubject` / `ChannelObservable`
 * @param source     - optional label reported as the `name` of every event
 */
export const makeReactive = <T = any>(
    observable: {
        subscribe: (observerOrNext: any) => { unsubscribe: () => void };
    },
    source?: string,
): (() => void) & { [REACTIVE_HOOK]: (cb: ReactiveCallback, prop?: any, options?: ReactiveOptions) => () => void } => {
    if (!observable || typeof observable.subscribe !== "function") {
        throw new TypeError("makeReactive requires an object with a subscribe() method");
    }

    const hook = (cb: ReactiveCallback, prop?: any, options?: ReactiveOptions): (() => void) => {
        if (typeof cb !== "function") return () => {};

        const subscription = observable.subscribe({
            next: (value: T) => {
                if (!triggerFilterAllows(options, "set")) return;
                cb(value, prop ?? source ?? null, undefined, "set");
            },
            error: () => { /* uniform errors are terminal — the caller unsubscribes */ },
        });

        // INVARIANT: object.ts `affected()` fires an initial event by default and
        // does it on a microtask (see `subscribeDirectly`). Mirror both: a
        // synchronous push that lands before the microtask is delivered as a
        // "set" event, the initial snapshot follows.
        if (shouldFireImmediately(options)) {
            queueMicrotask(() => {
                cb(currentValueOf(observable), prop ?? source ?? null, undefined, "initial");
            });
        }

        return () => subscription?.unsubscribe?.();
    };

    const host = observable as unknown as { [REACTIVE_HOOK]?: typeof hook };
    host[REACTIVE_HOOK] = hook;

    const dispose = () => {
        if (host[REACTIVE_HOOK] === hook) {
            try { delete host[REACTIVE_HOOK]; } catch { /* frozen host — keep the hook */ }
        }
    };

    return Object.assign(dispose, host) as any;
};

/**
 * Subscribe to a uniform observable with the object.ts callback shape.
 *
 * Mirrors `affected(source, cb)` from `@fest-lib/object` without importing it.
 */
export const affectedBy = <T = any>(
    observable: { subscribe: (observerOrNext: any) => { unsubscribe: () => void } },
    cb: ReactiveCallback,
    prop?: string | symbol | null,
    options?: ReactiveOptions,
): (() => void) => {
    const host = observable as unknown as HookHost;
    const hook = host[REACTIVE_HOOK];
    if (typeof hook === "function") return hook(cb, prop, options) ?? (() => {});
    // Not yet bridged — subscribe directly.
    const subscription = observable.subscribe({
        next: (value: T) => cb(value, prop ?? null, undefined, "set"),
    });
    return () => subscription?.unsubscribe?.();
};

/**
 * Wrap a uniform observable so it can be consumed by `affected()` from
 * `@fest-lib/object` — the trigger interface object.ts looks for.
 */
export const reactive = <T = any>(
    observable: { subscribe: (observerOrNext: any) => { unsubscribe: () => void } },
    source?: string,
) => makeReactive(observable, source);

/**
 * A `ChannelSubject` that is reactive for object.ts out of the box.
 * WHY: uniform channels are the transport; object.ts refs are the state.
 *      Bridging them at the source keeps call sites free of adapter code.
 */
export const createReactiveSubject = <T = any>(
    subject: { subscribe: (observerOrNext: any) => { unsubscribe: () => void }; next: (v: T) => void },
    source?: string,
) => {
    makeReactive(subject, source);
    return subject;
};

/* ------------------------------------------------------------------------- *
 * Remote change notification
 * ------------------------------------------------------------------------- */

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

/** Registry of remote-change listeners, keyed by the observed target. */
const remoteChangeListenersSymbol = Symbol.for("uniform.remoteChangeListeners");
const remoteChangeListeners: WeakMap<object, Set<(change: RemoteChange) => void>> =
    (globalThis as any)[remoteChangeListenersSymbol] ??= new WeakMap();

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
export const onRemoteChange = (
    target: any,
    listener: (change: RemoteChange) => void,
): (() => void) => {
    if (!target || typeof target !== "object" || typeof listener !== "function") {
        return () => {};
    }
    let listeners = remoteChangeListeners.get(target);
    if (!listeners) {
        listeners = new Set();
        remoteChangeListeners.set(target, listeners);
    }
    listeners.add(listener);
    return () => {
        listeners?.delete(listener);
        if (listeners && listeners.size === 0) remoteChangeListeners.delete(target);
    };
};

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
export const notifyRemoteChange = (
    target: any,
    prop: string,
    oldValue: any,
    newValue: any,
    meta?: { channel?: string; sender?: string },
): void => {
    if (!target || typeof target !== "object") return;

    const change: RemoteChange = {
        prop,
        oldValue,
        newValue,
        channel: meta?.channel,
        sender: meta?.sender,
    };

    // 1. The `@fest-lib/object` reactivity of the target (if it is observable).
    triggerReactive(target, change);

    // 2. The explicit remote-change listeners.
    const listeners = remoteChangeListeners.get(target);
    if (!listeners?.size) return;
    for (const listener of [...listeners]) {
        try {
            listener(change);
        } catch {
            /* one broken listener must not stop the others */
        }
    }
};

/**
 * Wake the `@fest-lib/object` reactivity of a target after a remote write.
 *
 * WHY: object.ts keeps its per-target registry under `Symbol.for("@registry")`
 * and the trigger method `trigger(name, value, oldValue, op)` on it. The
 * registry is reached WITHOUT importing object.ts — the symbol is the
 * protocol.
 * INVARIANT: the `remote` trigger name is used so a subscriber can filter
 * remote writes from local ones.
 */
const triggerReactive = (target: any, change: RemoteChange): void => {
    try {
        const registry = (target as any)?.[REGISTRY_HOOK];
        if (!registry || typeof registry.trigger !== "function") return;
        registry.trigger(change.prop, change.newValue, change.oldValue, REMOTE_TRIGGER);
    } catch {
        /* a broken registry must not break the remote call */
    }
};

/* ------------------------------------------------------------------------- *
 * Two-way remote binding
 * ------------------------------------------------------------------------- */

/** A transport able to deliver a change notification to a remote context. */
export type RemoteChangeTransport = {
    /** Send a change to the remote context. */
    send: (change: RemoteChange) => void;
    /** Channel the remote context listens on. */
    channel?: string;
};

type RemoteBinding = {
    transport: RemoteChangeTransport;
    /** Remote channel that receives the local changes. */
    remoteChannel: string;
    /** Local properties mirrored to the remote. */
    props: string[];
    /** Last known values — used to detect a local change. */
    values: Map<string, any>;
    /** Stop polling / unsubscribing. */
    dispose: () => void;
};

const remoteBindingsSymbol = Symbol.for("uniform.remoteBindings");
const remoteBindings: WeakMap<object, RemoteBinding[]> =
    (globalThis as any)[remoteBindingsSymbol] ??= new WeakMap();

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
export const bindRemoteChanges = (
    target: any,
    transport: RemoteChangeTransport,
    options: { remoteChannel: string; props?: string[] | null; interval?: number },
): (() => void) => {
    if (!target || typeof target !== "object" || !transport || typeof transport.send !== "function") {
        return () => {};
    }

    const props = options.props?.length
        ? [...options.props]
        : Object.keys(target).filter((key) => typeof target[key] !== "function");

    const values = new Map<string, any>();
    for (const prop of props) values.set(prop, target[prop]);

    // Guard against an echo: a change that came from the remote is applied
    // with this flag set, so it is not sent back.
    let applyingRemote = false;

    const applyRemote = (change: RemoteChange): void => {
        if (!props.includes(change.prop)) return;
        applyingRemote = true;
        try {
            target[change.prop] = change.newValue;
            values.set(change.prop, change.newValue);
        } catch {
            /* a read-only property — skip */
        } finally {
            applyingRemote = false;
        }
    };

    const offRemote = onRemoteChange(target, applyRemote);

    const pushLocal = (): void => {
        if (applyingRemote) return;
        for (const prop of props) {
            const next = target[prop];
            const previous = values.get(prop);
            if (Object.is(next, previous)) continue;
            values.set(prop, next);
            try {
                transport.send({
                    prop,
                    oldValue: previous,
                    newValue: next,
                    channel: options.remoteChannel,
                });
            } catch {
                /* a failed send must not break the local loop */
            }
        }
    };

    const intervalMs = options.interval ?? 50;
    const timer = setInterval(pushLocal, intervalMs);
    // A timer must not keep a Node process alive.
    (timer as any)?.unref?.();

    const binding: RemoteBinding = {
        transport,
        remoteChannel: options.remoteChannel,
        props,
        values,
        dispose: () => {
            clearInterval(timer);
            offRemote();
        },
    };

    let bindings = remoteBindings.get(target);
    if (!bindings) {
        bindings = [];
        remoteBindings.set(target, bindings);
    }
    bindings.push(binding);

    return () => {
        binding.dispose();
        const list = remoteBindings.get(target);
        if (list) {
            const index = list.indexOf(binding);
            if (index >= 0) list.splice(index, 1);
            if (list.length === 0) remoteBindings.delete(target);
        }
    };
};

/**
 * Apply a change that arrived from a remote context to a bound local target.
 *
 * WHY: the remote side sends the change as an `event` message. The receiving
 * context applies it locally (through the reactive surface) and does NOT send
 * it back — the binding's echo guard handles that.
 */
export const applyRemoteChange = (target: any, change: RemoteChange): void => {
    if (!target || typeof target !== "object") return;
    notifyRemoteChange(target, change.prop, change.oldValue, change.newValue, {
        channel: change.channel,
        sender: change.sender,
    });
};
