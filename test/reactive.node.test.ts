/*
 * Runtime proof: uniform Observable <-> @fest-lib/object reactivity bridge.
 * Run: node ./scripts/run-reactive-tests.mjs
 */
import { affected, isObservable } from "@fest-lib/object";
// Import the observable module directly: the uniform barrel pulls in WorkerContext,
// which needs a browser `addEventListener` at module scope (pre-existing).
import { Observable, ChannelSubject } from "../src/newer/next/observable/Observable.ts";
import { makeReactive, REACTIVE_HOOK } from "../src/newer/next/observable/Reactive.ts";

const results = [];
const check = (name, ok, detail = "") => {
    results.push({ name, ok, detail });
    console.log(`${ok ? "PASS" : "FAIL"} — ${name}${detail ? ` (${detail})` : ""}`);
};

// 1. ChannelSubject exposes the reactive hook symbol.
const subject = new ChannelSubject();
check("ChannelSubject exposes Symbol.for('@subscribe')",
    typeof subject[REACTIVE_HOOK] === "function");

// 2. object.ts `affected()` sees the uniform subject as observable and subscribes.
const seen = [];
const dispose = affected(subject, (value, name, oldValue, trigger) => {
    seen.push({ value, name, oldValue, trigger });
});
check("affected() returns a disposer", typeof dispose === "function");

subject.next("hello");
await new Promise((r) => setTimeout(r, 0));
// object.ts `affected()` fires an initial event by default, then the pushed value.
check("affected() received the pushed value",
    seen.some((e) => e.value === "hello" && e.trigger === "set"),
    JSON.stringify(seen));
check("affected() fired the initial event",
    seen.some((e) => e.trigger === "initial"),
    JSON.stringify(seen));

// 3. Disposer stops delivery.
const before = seen.length;
dispose?.();
subject.next("ignored");
await new Promise((r) => setTimeout(r, 0));
check("dispose() stops delivery", seen.length === before, `count=${seen.length}`);

// 4. Observable (producer based) also reactive.
const obs = new Observable((subscriber) => {
    subscriber.next(42);
});
check("Observable exposes the reactive hook", typeof obs[REACTIVE_HOOK] === "function");
const obsSeen = [];
affected(obs, (v) => obsSeen.push(v));
await new Promise((r) => setTimeout(r, 0));
check("affected() received from Observable", obsSeen.includes(42), JSON.stringify(obsSeen));

// 5. makeReactive on a plain custom subscribable.
const plain = {
    _subs: new Set(),
    subscribe(observerOrNext) {
        const obs = typeof observerOrNext === "function" ? { next: observerOrNext } : observerOrNext;
        this._subs.add(obs);
        return { unsubscribe: () => this._subs.delete(obs) };
    },
};
makeReactive(plain, "plain");
const plainSeen = [];
affected(plain, (v) => plainSeen.push(v));
plain._subs.forEach((o) => o.next?.("plain-value"));
await new Promise((r) => setTimeout(r, 0));
check("makeReactive bridges a plain subscribable",
    plainSeen.includes("plain-value"),
    JSON.stringify(plainSeen));

// 6. object.ts `isObservable()` recognizes the bridged host.
check("object.ts isObservable() sees the bridged subject", isObservable(subject) === true);

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
