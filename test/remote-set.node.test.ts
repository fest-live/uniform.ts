/*
 * Runtime proof: remote `set` over the uniform protocol.
 * Run: node ./scripts/run-remote-set-tests.mjs
 *
 * WHY: the remote proxy must (a) write the value to the RIGHT property and
 * (b) trigger the local reactivity mechanism (object.ts `affected()`) on the
 * remote side, so a subscriber sees the change without polling.
 */
import { affected, observe } from "@fest-lib/object";
import { executeAction } from "../src/newer/core/RequestHandler.ts";
import { writeByPath } from "../src/newer/next/storage/DataBase.ts";
import { WReflectAction } from "../src/newer/next/types/Interface.ts";
import { createRemoteProxy } from "../src/newer/next/proxy/Proxy.ts";
import { onRemoteChange, bindRemoteChanges, applyRemoteChange } from "../src/newer/next/observable/Reactive.ts";

const results = [];
const check = (name, ok, detail = "") => {
    results.push({ name, ok, detail });
    console.log(`${ok ? "PASS" : "FAIL"} — ${name}${detail ? ` (${detail})` : ""}`);
};

// 1. The canonical remote proxy convention: path = [...base, prop], args = [value].
const target = { count: 1, label: "init" };
writeByPath(["state"], target);

const res = executeAction(WReflectAction.SET, ["state", "count"], [42]);
check("remote set writes the value to the addressed property",
    target.count === 42,
    `count=${target.count} label=${target.label}`);

// 2. A remote set on a PLAIN object must be surfaced (no proxy trigger there).
const remoteSeenTarget = [];
const offPlain = onRemoteChange(target, (change) => remoteSeenTarget.push(change));
executeAction(WReflectAction.SET, ["state", "label"], ["remote-value"]);
await new Promise((r) => setTimeout(r, 0));
check("remote set is observable through the explicit remote-change channel",
    remoteSeenTarget.length === 1 && remoteSeenTarget[0].prop === "label",
    JSON.stringify(remoteSeenTarget));
offPlain();

// 3. A remote set on a NESTED path must reach the nested object.
const nested = { inner: { deep: 1 } };
writeByPath(["nest"], nested);
executeAction(WReflectAction.SET, ["nest", "inner", "deep"], [99]);
check("remote set reaches a nested path", nested.inner.deep === 99, `deep=${nested.inner.deep}`);

// 4. The canonical wire format: path = PARENT path, args = [prop, value].
const canon = { inner: { flag: false } };
writeByPath(["canon"], canon);
executeAction(WReflectAction.SET, ["canon", "inner"], ["flag", true]);
check("canonical path=parent / args=[prop,value] form works",
    canon.inner.flag === true,
    `flag=${canon.inner.flag}`);

// 5. The proxy trap must emit the canonical wire format.
const sent = [];
const proxy = createRemoteProxy(
    (action, path, args) => { sent.push({ action, path, args }); return Promise.resolve(true); },
    { channel: "remote", basePath: ["state", "inner"] },
);
proxy.flag = true;
check("proxy set emits path=parent / args=[prop,value]",
    sent.length === 1 &&
    sent[0].action === "set" &&
    sent[0].path.join(".") === "state.inner" &&
    sent[0].args[0] === "flag" &&
    sent[0].args[1] === true,
    JSON.stringify(sent));

// 6. An object.ts observable must wake up on a remote write — exactly ONCE.
const observable = observe({ hit: 0 });
writeByPath(["obs"], observable);
const obsSeen = [];
const obsDispose = affected(observable, (value, name, oldValue, trigger) => {
    obsSeen.push({ value, name, oldValue, trigger });
});
executeAction(WReflectAction.SET, ["obs", "hit"], [7]);
await new Promise((r) => setTimeout(r, 0));
const sets = obsSeen.filter((e) => e.name === "hit" && e.trigger === "set");
check("object.ts observable is notified about a remote write",
    sets.length === 1 && sets[0].value === 7,
    JSON.stringify(obsSeen));
check("the remote write does not double-fire the subscribers",
    obsSeen.filter((e) => e.trigger === "remote").length === 0,
    JSON.stringify(obsSeen));
obsDispose?.();

// 7. The explicit remote-change listener must fire too.
const remoteSeen = [];
const offRemote = onRemoteChange(target, (change) => remoteSeen.push(change));
executeAction(WReflectAction.SET, ["state", "count"], [43]);
check("onRemoteChange listener receives the remote write",
    remoteSeen.length === 1 && remoteSeen[0].prop === "count" && remoteSeen[0].newValue === 43,
    JSON.stringify(remoteSeen));
offRemote();

// 8. A two-way binding must send LOCAL changes to the remote context.
const local = { temperature: 20 };
writeByPath(["two-way"], local);
const sentToRemote = [];
const unbind = bindRemoteChanges(
    local,
    { send: (change) => sentToRemote.push(change) },
    { remoteChannel: "remote", props: ["temperature"], interval: 10 },
);
await new Promise((r) => setTimeout(r, 30));
local.temperature = 25;
await new Promise((r) => setTimeout(r, 30));
check("a local change is sent to the remote context",
    sentToRemote.length === 1 &&
    sentToRemote[0].prop === "temperature" &&
    sentToRemote[0].newValue === 25,
    JSON.stringify(sentToRemote));

// 9. A change that ARRIVED from the remote must not be sent back (no echo).
const sentBefore = sentToRemote.length;
applyRemoteChange(local, { prop: "temperature", oldValue: 25, newValue: 30 });
await new Promise((r) => setTimeout(r, 30));
check("an incoming remote change is not echoed back",
    sentToRemote.length === sentBefore,
    JSON.stringify(sentToRemote));
check("an incoming remote change is applied locally",
    local.temperature === 30,
    `temperature=${local.temperature}`);
unbind();

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
