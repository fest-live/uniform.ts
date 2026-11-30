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
