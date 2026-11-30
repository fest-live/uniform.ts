/*
 * Runtime proof: a remote `set` over a real channel wakes the local reactivity.
 * Run: node ./scripts/run-remote-channel-tests.mjs
 *
 * WHY: the protocol path (proxy → channel → request handler → exposed object)
 * must deliver the change AND wake the subscribers of the exposed object.
 */
import { affected, observe } from "@fest-lib/object";
import { createUnifiedChannel } from "../src/newer/next/channel/UnifiedChannel.ts";

const results = [];
const check = (name, ok, detail = "") => {
    results.push({ name, ok, detail });
    console.log(`${ok ? "PASS" : "FAIL"} — ${name}${detail ? ` (${detail})` : ""}`);
};

// Two channels wired to each other through a paired fake transport.
const host = createUnifiedChannel({ name: "host", autoListen: false });
const worker = createUnifiedChannel({ name: "worker", autoListen: false });

const makePair = () => {
    const a = { onmessage: null };
    const b = { onmessage: null };
    return [
        {
            postMessage: (msg) => { queueMicrotask(() => b.onmessage?.({ data: msg })); },
            set onmessage(fn) { a.onmessage = fn; },
            get onmessage() { return a.onmessage; },
            addEventListener: (_t, fn) => { a.onmessage = fn; },
            removeEventListener: () => {},
            start: () => {},
            close: () => {},
        },
        {
            postMessage: (msg) => { queueMicrotask(() => a.onmessage?.({ data: msg })); },
            set onmessage(fn) { b.onmessage = fn; },
            get onmessage() { return b.onmessage; },
            addEventListener: (_t, fn) => { b.onmessage = fn; },
            removeEventListener: () => {},
            start: () => {},
            close: () => {},
        },
    ];
};

const [hostPort, workerPort] = makePair();
// The generic transport path: `connect` sends, `onMessage` receives.
const hostInbox = [];
const workerInbox = [];
host.connect(hostPort, { targetChannel: "worker" });
worker.connect(workerPort, { targetChannel: "host" });
host.listen(hostPort, { targetChannel: "worker", onMessage: (handler) => {
    hostInbox.push(handler);
    hostPort.onmessage = (e) => handler(e.data);
} });
worker.listen(workerPort, { targetChannel: "host", onMessage: (handler) => {
    workerInbox.push(handler);
    workerPort.onmessage = (e) => handler(e.data);
} });

// The exposed state lives on the worker side.
const state = observe({ counter: 0, label: "start" });
worker.expose("state", state);

// The host side gets a proxy to it.
const proxy = host.proxy("worker", ["state"]);

// The worker side must react to a remote write.
const seen = [];
const dispose = affected(state, (value, name, oldValue, trigger) => {
    seen.push({ value, name, oldValue, trigger });
});

// The host writes through the proxy.
proxy.counter = 5;
await new Promise((r) => setTimeout(r, 120));

check("a remote set reaches the exposed object", state.counter === 5, `counter=${state.counter}`);
check("a remote set wakes the local subscribers",
    seen.some((e) => e.name === "counter" && e.value === 5),
    JSON.stringify(seen));

dispose?.();

// A remote read must work too (the path was not broken by the set change).
const readBack = await host.get("worker", ["state"], "counter");
check("a remote read still works", readBack === 5, `read=${readBack}`);

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
