import { MOUNTED_FS_EVENT as Sr, MOUNTED_FS_HTTP_PATH as Er, MOUNTED_FS_WS_PATH as Ir, Promised as yn, UUIDv4 as h, createMountedFsId as Tr, deepOperateAndClone as me, isCanJustReturn as Fe, isCanTransfer as Be, isMountedFsRequest as Pr, isMountedFsResponse as Mr, isNotComplexArray as bt, isPrimitive as je, parseMountedFsMessage as Ar, registerDiagnostics as wn } from "@fest-lib/core";
var Rr = /* @__PURE__ */ (function(e) {
  return e.SUCCESS = "success", e.ERROR = "error", e;
})({}), qr = /* @__PURE__ */ (function(e) {
  return e.PRIMITIVE = "primitive", e.NUMBER = "number", e.STRING = "string", e.BOOLEAN = "boolean", e.BIGINT = "bigint", e.UNDEFINED = "undefined", e.NULL = "null", e.OBJECT = "object", e.FUNCTION = "function", e.ARRAY = "array", e.MAP = "map", e.SET = "set", e.SYMBOL = "symbol", e.WEAK_REF = "weakRef", e.PROMISE = "promise", e.UNKNOWN = "unknown", e;
})({}), d = /* @__PURE__ */ (function(e) {
  return e.GET = "get", e.SET = "set", e.CALL = "call", e.APPLY = "apply", e.CONSTRUCT = "construct", e.DELETE = "delete", e.DELETE_PROPERTY = "deleteProperty", e.HAS = "has", e.OWN_KEYS = "ownKeys", e.GET_OWN_PROPERTY_DESCRIPTOR = "getOwnPropertyDescriptor", e.GET_PROPERTY_DESCRIPTOR = "getPropertyDescriptor", e.GET_PROTOTYPE_OF = "getPrototypeOf", e.SET_PROTOTYPE_OF = "setPrototypeOf", e.IS_EXTENSIBLE = "isExtensible", e.PREVENT_EXTENSIONS = "preventExtensions", e.TRANSFER = "transfer", e.IMPORT = "import", e.DISPOSE = "dispose", e;
})({}), vn = {
  ws: "websocket",
  socket: "websocket",
  socketio: "socket-io",
  service: "service-worker",
  sw: "service-worker",
  "service-worker-client": "service-worker",
  "service-worker-host": "service-worker",
  "ring-buffer": "atomics"
};
function Cn(e) {
  const t = String(e ?? "").trim().toLowerCase();
  return t ? vn[t] ?? t : "internal";
}
function ne(e) {
  return typeof e == "string" ? Cn(e) : typeof Worker < "u" && e instanceof Worker ? "worker" : typeof SharedWorker < "u" && e instanceof SharedWorker ? "shared-worker" : typeof MessagePort < "u" && e instanceof MessagePort ? "message-port" : typeof BroadcastChannel < "u" && e instanceof BroadcastChannel ? "broadcast" : typeof WebSocket < "u" && e instanceof WebSocket ? "websocket" : typeof RTCDataChannel < "u" && e instanceof RTCDataChannel ? "rtc-data" : typeof chrome < "u" && e && typeof e == "object" && typeof e.postMessage == "function" && e.onMessage?.addListener ? "chrome-port" : "internal";
}
function yt(e) {
  const t = ne(e);
  return {
    type: t,
    supports: {
      worker: {
        transfer: !0,
        binary: !0,
        bidirectional: !0,
        broadcast: !1,
        persistent: !0
      },
      "shared-worker": {
        transfer: !0,
        binary: !0,
        bidirectional: !0,
        broadcast: !0,
        persistent: !0
      },
      "service-worker": {
        transfer: !0,
        binary: !0,
        bidirectional: !0,
        broadcast: !0,
        persistent: !0
      },
      broadcast: {
        transfer: !1,
        binary: !1,
        bidirectional: !1,
        broadcast: !0,
        persistent: !1
      },
      "message-port": {
        transfer: !0,
        binary: !0,
        bidirectional: !0,
        broadcast: !1,
        persistent: !1
      },
      websocket: {
        transfer: !1,
        binary: !0,
        bidirectional: !0,
        broadcast: !1,
        persistent: !0
      },
      "chrome-runtime": {
        transfer: !1,
        binary: !1,
        bidirectional: !0,
        broadcast: !0,
        persistent: !1
      },
      "chrome-tabs": {
        transfer: !1,
        binary: !1,
        bidirectional: !0,
        broadcast: !1,
        persistent: !1
      },
      "chrome-port": {
        transfer: !1,
        binary: !1,
        bidirectional: !0,
        broadcast: !1,
        persistent: !0
      },
      "chrome-external": {
        transfer: !1,
        binary: !1,
        bidirectional: !0,
        broadcast: !1,
        persistent: !1
      },
      "socket-io": {
        transfer: !1,
        binary: !0,
        bidirectional: !0,
        broadcast: !0,
        persistent: !0
      },
      "rtc-data": {
        transfer: !1,
        binary: !0,
        bidirectional: !0,
        broadcast: !1,
        persistent: !0
      },
      atomics: {
        transfer: !1,
        binary: !0,
        bidirectional: !0,
        broadcast: !1,
        persistent: !0
      },
      self: {
        transfer: !0,
        binary: !0,
        bidirectional: !0,
        broadcast: !1,
        persistent: !0
      },
      internal: {
        transfer: !1,
        binary: !1,
        bidirectional: !0,
        broadcast: !1,
        persistent: !1
      }
    }[t]
  };
}
function y(e, t) {
  return (n, s) => {
    const r = s ?? n?.transferable ?? [], { transferable: i, ...o } = n;
    if (e instanceof Worker) {
      e.postMessage(o, { transfer: r });
      return;
    }
    if (typeof SharedWorker < "u" && e instanceof SharedWorker) {
      e.port.postMessage(o, { transfer: r });
      return;
    }
    if (e instanceof MessagePort) {
      e.postMessage(o, { transfer: r });
      return;
    }
    if (e instanceof BroadcastChannel) {
      e.postMessage(o);
      return;
    }
    if (e instanceof WebSocket) {
      e.readyState === WebSocket.OPEN && (o instanceof ArrayBuffer || ArrayBuffer.isView(o) ? e.send(o) : e.send(JSON.stringify(o)));
      return;
    }
    if (e === "chrome-runtime") {
      typeof chrome < "u" && chrome.runtime && chrome.runtime.sendMessage(o);
      return;
    }
    if (e === "chrome-tabs") {
      if (typeof chrome < "u" && chrome.tabs) {
        const a = t?.tabId ?? n?._tabId;
        a != null && chrome.tabs.sendMessage(a, o);
      }
      return;
    }
    if (e === "chrome-port") {
      if (typeof chrome < "u" && chrome.runtime) {
        const a = t?.portName ?? n?._portName;
        if (a) {
          const c = t?.tabId ?? n?._tabId;
          (c != null && chrome.tabs?.connect ? chrome.tabs.connect(c, { name: a }) : chrome.runtime.connect({ name: a })).postMessage(o);
        }
      }
      return;
    }
    if (e === "chrome-external") {
      if (typeof chrome < "u" && chrome.runtime) {
        const a = t?.externalId ?? n?._externalId;
        a && chrome.runtime.sendMessage(a, o);
      }
      return;
    }
    if (e === "service-worker-client") {
      "serviceWorker" in navigator && navigator.serviceWorker.ready.then((a) => {
        a.active?.postMessage(o, r);
      });
      return;
    }
    if (e === "service-worker-host") {
      if (typeof clients < "u") {
        const a = t?.clientId ?? n?._clientId;
        a ? clients.get(a).then((c) => c?.postMessage(o, r)) : clients.matchAll({ includeUncontrolled: !0 }).then((c) => {
          c.forEach((l) => l.postMessage(o, r));
        });
      }
      return;
    }
    if (e === "self") {
      typeof self < "u" && "postMessage" in self && self.postMessage(o, { transfer: r });
      return;
    }
  };
}
function b(e, t, n, s, r) {
  const i = (c) => {
    if (e instanceof WebSocket && typeof c.data == "string") try {
      t(JSON.parse(c.data));
    } catch (l) {
      n?.(l);
    }
    else e instanceof WebSocket && c.data instanceof ArrayBuffer, t(c.data);
  }, o = (c) => {
    n?.(new Error(c.message ?? "Transport error"));
  }, a = () => s?.();
  if (e instanceof Worker)
    return e.addEventListener("message", i), e.addEventListener("error", o), () => {
      e.removeEventListener("message", i), e.removeEventListener("error", o);
    };
  if (typeof SharedWorker < "u" && e instanceof SharedWorker)
    return e.port.addEventListener("message", i), e.port.addEventListener("messageerror", o), e.port.start(), () => {
      e.port.removeEventListener("message", i), e.port.removeEventListener("messageerror", o), e.port.close();
    };
  if (e instanceof MessagePort)
    return e.addEventListener("message", i), e.start(), () => {
      e.removeEventListener("message", i), e.close();
    };
  if (e instanceof BroadcastChannel)
    return e.addEventListener("message", i), () => {
      e.removeEventListener("message", i), e.close();
    };
  if (e instanceof WebSocket)
    return e.addEventListener("message", i), e.addEventListener("error", o), e.addEventListener("close", a), () => {
      e.removeEventListener("message", i), e.removeEventListener("error", o), e.removeEventListener("close", a), e.readyState === WebSocket.OPEN && e.close();
    };
  if (e === "chrome-runtime" && typeof chrome < "u" && chrome.runtime) {
    const c = (l) => (t(l), !1);
    return chrome.runtime.onMessage.addListener(c), () => chrome.runtime.onMessage.removeListener(c);
  }
  if (e === "chrome-tabs" && typeof chrome < "u" && chrome.runtime) {
    const c = r?.tabId;
    if (c != null) return wt(c, (u) => t(u));
    const l = (u) => (t(u), !1);
    return chrome.runtime.onMessage.addListener(l), () => chrome.runtime.onMessage.removeListener(l);
  }
  if (e === "chrome-port" && typeof chrome < "u" && chrome.runtime) {
    const c = r?.portName;
    if (c) {
      const l = chrome.runtime.connect({ name: c });
      return l.onMessage.addListener(t), l.onDisconnect.addListener(a), () => l.disconnect();
    }
  }
  if (e === "chrome-external" && typeof chrome < "u" && chrome.runtime?.onMessageExternal) {
    const c = (l) => (t(l), !1);
    return chrome.runtime.onMessageExternal.addListener(c), () => chrome.runtime.onMessageExternal.removeListener(c);
  }
  if (e === "service-worker-client" && "serviceWorker" in navigator)
    return navigator.serviceWorker.addEventListener("message", i), () => navigator.serviceWorker.removeEventListener("message", i);
  if (e === "service-worker-host" || e === "self") {
    const c = (u) => {
      const f = e === "service-worker-host" ? u.source?.id : void 0;
      t(f ? {
        ...u.data,
        _clientId: f
      } : u.data);
    }, l = globalThis.self;
    return typeof l?.addEventListener != "function" ? () => {
    } : (l.addEventListener("message", c), () => l.removeEventListener?.("message", c));
  }
  return () => {
  };
}
function xn(e, t) {
  if (typeof chrome > "u" || !chrome.runtime) return () => {
  };
  const n = (s, r, i) => e(s, i, r);
  return t?.external && chrome.runtime.onMessageExternal ? (chrome.runtime.onMessageExternal.addListener(n), () => chrome.runtime.onMessageExternal.removeListener(n)) : (chrome.runtime.onMessage.addListener(n), () => chrome.runtime.onMessage.removeListener(n));
}
function wt(e, t) {
  if (typeof chrome > "u" || !chrome.runtime) return () => {
  };
  const n = (s, r) => {
    r.tab?.id === e && t(s, r);
  };
  return chrome.runtime.onMessage.addListener(n), () => chrome.runtime.onMessage.removeListener(n);
}
function vt(e, t = {}) {
  let n = new WebSocket(e, t.protocols);
  t.binaryType && (n.binaryType = t.binaryType);
  let s = 0, r = null;
  const i = (c, l) => {
    n.readyState === WebSocket.OPEN && (c instanceof ArrayBuffer || ArrayBuffer.isView(c) ? n.send(c) : n.send(JSON.stringify(c)));
  }, o = () => {
    s >= (t.maxReconnectAttempts ?? 5) || (s++, n = new WebSocket(e, t.protocols), t.binaryType && (n.binaryType = t.binaryType));
  }, a = () => {
    r && clearTimeout(r), n.close();
  };
  return t.reconnect && n.addEventListener("close", () => {
    r = setTimeout(o, t.reconnectInterval ?? 3e3);
  }), {
    socket: n,
    send: i,
    listen: (c) => {
      const l = (u) => {
        if (typeof u.data == "string") try {
          c(JSON.parse(u.data));
        } catch {
        }
        else c(u.data);
      };
      return n.addEventListener("message", l), () => n.removeEventListener("message", l);
    },
    reconnect: o,
    close: a
  };
}
function Ct(e) {
  const t = new BroadcastChannel(e);
  return {
    channel: t,
    send: (n) => t.postMessage(n),
    listen: (n) => {
      const s = (r) => n(r.data);
      return t.addEventListener("message", s), () => t.removeEventListener("message", s);
    },
    close: () => t.close()
  };
}
var Nr = {
  createSender: y,
  createListener: b,
  detectType: ne,
  getMeta: yt,
  chrome: {
    createListener: xn,
    createTabsListener: wt
  },
  websocket: vt,
  broadcast: Ct
}, ge = /* @__PURE__ */ Symbol.for("@subscribe"), xt = /* @__PURE__ */ Symbol.for("@registry"), kn = "remote", Sn = "remote-change", kt = (e) => !!e && typeof e == "object" && !Array.isArray(e) && ("affectTypes" in e || "triggers" in e || "triggerImmediately" in e), En = (e, t) => {
  if (e == null) return !0;
  if (kt(e)) {
    const n = e.affectTypes ?? e.triggers;
    return n == null ? !0 : (typeof n == "string" ? [n] : [...n]).some((s) => s === "*" || s === "all" || s === t);
  }
  return typeof e == "string" ? e === "*" || e === "all" || e === t : typeof e[Symbol.iterator] == "function" ? [...e].some((n) => n === "*" || n === "all" || n === t) : !0;
}, In = (e) => e == null ? !0 : kt(e) ? e.triggerImmediately !== !1 : !0, Tn = (e) => {
  try {
    return typeof e?.getValue == "function" ? e.getValue() : void 0;
  } catch {
    return;
  }
}, se = (e, t) => {
  if (!e || typeof e.subscribe != "function") throw new TypeError("makeReactive requires an object with a subscribe() method");
  const n = (i, o, a) => {
    if (typeof i != "function") return () => {
    };
    const c = e.subscribe({
      next: (l) => {
        En(a, "set") && i(l, o ?? t ?? null, void 0, "set");
      },
      error: () => {
      }
    });
    return In(a) && queueMicrotask(() => {
      i(Tn(e), o ?? t ?? null, void 0, "initial");
    }), () => c?.unsubscribe?.();
  }, s = e;
  return s[ge] = n, Object.assign(() => {
    if (s[ge] === n) try {
      delete s[ge];
    } catch {
    }
  }, s);
}, Or = (e, t, n, s) => {
  const r = e[ge];
  if (typeof r == "function") return r(t, n, s) ?? (() => {
  });
  const i = e.subscribe({ next: (o) => t(o, n ?? null, void 0, "set") });
  return () => i?.unsubscribe?.();
}, Dr = (e, t) => se(e, t), Lr = (e, t) => (se(e, t), e), Pn = /* @__PURE__ */ Symbol.for("uniform.remoteChangeListeners"), be = globalThis[Pn] ??= /* @__PURE__ */ new WeakMap(), Mn = (e, t) => {
  if (!e || typeof e != "object" || typeof t != "function") return () => {
  };
  let n = be.get(e);
  return n || (n = /* @__PURE__ */ new Set(), be.set(e, n)), n.add(t), () => {
    n?.delete(t), n && n.size === 0 && be.delete(e);
  };
}, St = (e, t, n, s, r) => {
  if (!e || typeof e != "object") return;
  const i = {
    prop: t,
    oldValue: n,
    newValue: s,
    channel: r?.channel,
    sender: r?.sender
  };
  An(e, i);
  const o = be.get(e);
  if (o?.size)
    for (const a of [...o]) try {
      a(i);
    } catch {
    }
}, An = (e, t) => {
  try {
    const n = e?.[xt];
    if (!n || typeof n.trigger != "function") return;
    n.trigger(t.prop, t.newValue, t.oldValue, kn);
  } catch {
  }
}, Rn = /* @__PURE__ */ Symbol.for("uniform.remoteBindings"), ce = globalThis[Rn] ??= /* @__PURE__ */ new WeakMap(), qn = (e, t, n) => {
  if (!e || typeof e != "object" || !t || typeof t.send != "function") return () => {
  };
  const s = n.props?.length ? [...n.props] : Object.keys(e).filter((m) => typeof e[m] != "function"), r = /* @__PURE__ */ new Map();
  for (const m of s) r.set(m, e[m]);
  let i = !1;
  const a = Mn(e, (m) => {
    if (s.includes(m.prop)) {
      i = !0;
      try {
        e[m.prop] = m.newValue, r.set(m.prop, m.newValue);
      } catch {
      } finally {
        i = !1;
      }
    }
  }), c = () => {
    if (!i)
      for (const m of s) {
        const v = e[m], k = r.get(m);
        if (!Object.is(v, k)) {
          r.set(m, v);
          try {
            t.send({
              prop: m,
              oldValue: k,
              newValue: v,
              channel: n.remoteChannel
            });
          } catch {
          }
        }
      }
  }, l = n.interval ?? 50, u = setInterval(c, l);
  u?.unref?.();
  const f = {
    transport: t,
    remoteChannel: n.remoteChannel,
    props: s,
    values: r,
    dispose: () => {
      clearInterval(u), a();
    }
  };
  let g = ce.get(e);
  return g || (g = [], ce.set(e, g)), g.push(f), () => {
    f.dispose();
    const m = ce.get(e);
    if (m) {
      const v = m.indexOf(f);
      v >= 0 && m.splice(v, 1), m.length === 0 && ce.delete(e);
    }
  };
}, Nn = (e, t) => {
  !e || typeof e != "object" || St(e, t.prop, t.oldValue, t.newValue, {
    channel: t.channel,
    sender: t.sender
  });
}, Ue = class {
  _unsubscribe;
  _closed = !1;
  constructor(e) {
    this._unsubscribe = e;
  }
  get closed() {
    return this._closed;
  }
  unsubscribe() {
    this._closed || (this._closed = !0, this._unsubscribe());
  }
}, x = class {
  _producer;
  constructor(e) {
    this._producer = e, se(this, "uniform");
  }
  subscribe(e, t) {
    const n = typeof e == "function" ? { next: e } : e ?? {}, s = new AbortController();
    t?.signal?.addEventListener("abort", () => s.abort());
    let r = !0, i;
    const o = () => {
      r = !1, s.abort(), i?.();
    }, a = {
      next: (c) => r && n.next?.(c),
      error: (c) => {
        r && (n.error?.(c), o());
      },
      complete: () => {
        r && (n.complete?.(), o());
      },
      signal: s.signal,
      get active() {
        return r && !s.signal.aborted;
      }
    };
    try {
      i = this._producer(a);
    } catch (c) {
      a.error(c);
    }
    return new Ue(o);
  }
  pipe(...e) {
    return e.reduce((t, n) => n(t), this);
  }
}, _ = class {
  _subs = /* @__PURE__ */ new Set();
  _buffer = [];
  _maxBuffer;
  _replay;
  constructor(e = {}) {
    this._maxBuffer = e.bufferSize ?? 0, this._replay = e.replayOnSubscribe ?? !1, se(this, "uniform-subject");
  }
  next(e) {
    this._maxBuffer > 0 && (this._buffer.push(e), this._buffer.length > this._maxBuffer && this._buffer.shift());
    for (const t of this._subs) try {
      t.next?.(e);
    } catch (n) {
      t.error?.(n);
    }
  }
  error(e) {
    for (const t of this._subs) t.error?.(e);
  }
  complete() {
    for (const e of this._subs) e.complete?.();
    this._subs.clear();
  }
  subscribe(e) {
    const t = typeof e == "function" ? { next: e } : e;
    if (this._subs.add(t), this._replay) for (const n of this._buffer) try {
      t.next?.(n);
    } catch (s) {
      t.error?.(s);
    }
    return new Ue(() => {
      this._subs.delete(t);
    });
  }
  getValue() {
    return this._buffer.at(-1);
  }
  getBuffer() {
    return [...this._buffer];
  }
  get subscriberCount() {
    return this._subs.size;
  }
}, Br = class extends _ {
  constructor(e = 1) {
    super({
      bufferSize: e,
      replayOnSubscribe: !0
    });
  }
}, On = class {
  _transport;
  _channelName;
  _send;
  _pending = /* @__PURE__ */ new Map();
  _subs = /* @__PURE__ */ new Set();
  _cleanup = null;
  _listening = !1;
  constructor(e, t) {
    this._transport = e, this._channelName = t, this._send = y(e), se(this, this._channelName);
  }
  next(e, t) {
    this._send(e, t);
  }
  subscribe(e) {
    const t = typeof e == "function" ? { next: e } : e;
    return this._subs.add(t), this._listening || this._activate(), new Ue(() => {
      this._subs.delete(t), this._subs.size === 0 && this._deactivate();
    });
  }
  request(e) {
    const t = e.reqId ?? h();
    return new Promise((n, s) => {
      this._pending.set(t, {
        resolve: n,
        reject: s,
        timestamp: Date.now()
      }), this.next({
        ...e,
        reqId: t
      });
    });
  }
  _handle(e) {
    if (e.type === "response" && e.reqId) {
      const t = this._pending.get(e.reqId);
      t && (t.resolve(e.payload), this._pending.delete(e.reqId));
    }
    for (const t of this._subs) try {
      t.next?.(e);
    } catch (n) {
      t.error?.(n);
    }
  }
  _activate() {
    this._listening || (this._cleanup = b(this._transport, (e) => this._handle(e), (e) => this._subs.forEach((t) => t.error?.(e)), () => this._subs.forEach((e) => e.complete?.())), this._listening = !0);
  }
  _deactivate() {
    this._cleanup?.(), this._cleanup = null, this._listening = !1;
  }
  close() {
    this._subs.forEach((e) => e.complete?.()), this._subs.clear(), this._deactivate();
  }
  get channelName() {
    return this._channelName;
  }
  get isListening() {
    return this._listening;
  }
};
function rt(e, t, n) {
  const s = y(e);
  return new x((r) => b(e, (o) => {
    if (!r.active) return;
    n ? n(o, (c, l) => {
      s({
        ...c,
        channel: o.sender,
        sender: t,
        type: "response",
        reqId: o.reqId
      }, l);
    }, r) : r.next(o);
  }, (o) => r.error(o), () => r.complete()));
}
function Dn(e) {
  return async (t, n, s) => {
    if (t.type !== "request") {
      s.next(t);
      return;
    }
    const r = await He(t.payload, t.reqId, e);
    r && n(r.response, r.transfer), s.next(t);
  };
}
var Wr = class extends _ {
  constructor(e, t) {
    super(), e.subscribe({
      next: (n) => {
        (!t || n.type === t) && this.next(n);
      },
      error: (n) => this.error(n),
      complete: () => this.complete()
    });
  }
}, Et = (e) => (t) => new x((n) => {
  const s = t.subscribe({
    next: (r) => e(r) && n.next(r),
    error: (r) => n.error(r),
    complete: () => n.complete()
  });
  return () => s.unsubscribe();
}), $r = (e) => (t) => new x((n) => {
  const s = t.subscribe({
    next: (r) => n.next(e(r)),
    error: (r) => n.error(r),
    complete: () => n.complete()
  });
  return () => s.unsubscribe();
}), Fr = (e) => (t) => new x((n) => {
  let s = 0;
  const r = t.subscribe({
    next: (i) => {
      s++ < e && (n.next(i), s >= e && n.complete());
    },
    error: (i) => n.error(i),
    complete: () => n.complete()
  });
  return () => r.unsubscribe();
}), jr = (e) => (t) => new x((n) => {
  const s = t.subscribe({
    next: (i) => n.next(i),
    error: (i) => n.error(i),
    complete: () => n.complete()
  }), r = e.subscribe({ next: () => n.complete() });
  return () => {
    s.unsubscribe(), r.unsubscribe();
  };
}), Ur = (e) => (t) => new x((n) => {
  let s;
  const r = t.subscribe({
    next: (i) => {
      clearTimeout(s), s = setTimeout(() => n.next(i), e);
    },
    error: (i) => n.error(i),
    complete: () => n.complete()
  });
  return () => {
    clearTimeout(s), r.unsubscribe();
  };
}), zr = (e) => (t) => new x((n) => {
  let s = 0;
  const r = t.subscribe({
    next: (i) => {
      const o = Date.now();
      o - s >= e && (s = o, n.next(i));
    },
    error: (i) => n.error(i),
    complete: () => n.complete()
  });
  return () => r.unsubscribe();
}), Ln = (e, t) => new x((n) => {
  const s = (r) => n.active && n.next(r);
  return e.addEventListener(t, s), () => e.removeEventListener(t, s);
}), Bn = (e) => new x((t) => {
  e.then((n) => {
    t.next(n), t.complete();
  }).catch((n) => t.error(n));
}), Wn = (e, t) => new x((n) => {
  const s = setTimeout(() => {
    n.next(e), n.complete();
  }, t);
  return () => clearTimeout(s);
}), $n = (e) => new x((t) => {
  let n = 0;
  const s = setInterval(() => t.next(n++), e);
  return () => clearInterval(s);
}), Fn = (...e) => new x((t) => {
  const n = e.map((s) => s.subscribe({
    next: (r) => t.next(r),
    error: (r) => t.error(r)
  }));
  return () => n.forEach((s) => s.unsubscribe());
}), Gr = () => h(), q = (e, t) => (n) => {
  const s = y(e), r = (i, o) => s(i, o);
  return b(e, (i) => {
    n.active && (t ? t(i, r, n) : n.next(i));
  }, (i) => n.error(i), () => n.complete());
}, Hr = (e, t) => q(e, t), Vr = (e, t) => q(e, t), Qr = (e, t) => q(new BroadcastChannel(e), t), Kr = (e, t, n) => q(new WebSocket(typeof e == "string" ? e : e.href, t), n), Yr = (e) => q("chrome-runtime", e), Jr = (e) => q("service-worker-client", e), Xr = (e) => q("service-worker-host", e), Zr = (e) => q("self", e);
function jn(e, t, n) {
  const s = y(e), r = new x((i) => q(e, n)(i));
  return {
    inbound: r,
    outbound: { next: s },
    subscribe: (i) => r.subscribe(i),
    send: (i, o) => s(i, o)
  };
}
function Un(e, t) {
  return new x((n) => {
    const s = (r) => n.active && n.next(r);
    return e.addEventListener(t, s), () => e.removeEventListener(t, s);
  });
}
var ei = {
  channel: (e, t) => new On(e, t),
  invoker: (e, t, n) => rt(e, t, n),
  handler: (e, t) => rt(e, t, Dn(t)),
  bidirectional: jn,
  fromEvent: Ln,
  fromPromise: Bn,
  delay: Wn,
  interval: $n,
  merge: Fn,
  when: Un
};
function Q() {
  if (typeof globalThis.Deno < "u") return "deno";
  if (typeof globalThis.process < "u" && globalThis.process?.versions?.node) return "node";
  const e = globalThis.ServiceWorkerGlobalScope, t = globalThis.SharedWorkerGlobalScope, n = globalThis.DedicatedWorkerGlobalScope, s = globalThis.self;
  if (e && s instanceof e) return "service-worker";
  if (t && s instanceof t) return "shared-worker";
  if (n && s instanceof n) return "worker";
  if (typeof chrome < "u" && chrome.runtime?.id) {
    if (typeof chrome.runtime.getBackgroundPage == "function" || chrome.runtime.getManifest?.()?.background?.service_worker) return "chrome-background";
    if (typeof chrome.devtools < "u") return "chrome-devtools";
    if (typeof document < "u" && globalThis?.location?.protocol === "chrome-extension:" && (chrome.extension?.getViews?.({ type: "popup" }) ?? []).includes(globalThis))
      return "chrome-popup";
    if (typeof document < "u" && globalThis?.location?.protocol !== "chrome-extension:") return "chrome-content";
  }
  return typeof globalThis < "u" && typeof document < "u" ? "window" : "unknown";
}
function it(e) {
  if (typeof RTCDataChannel < "u" && e instanceof RTCDataChannel) return "rtc-data";
  const t = ne(e);
  return t && t !== "internal" ? t : e === globalThis.self || e === globalThis || e === "self" ? "self" : "internal";
}
function zn(e) {
  if (!e) return "unknown";
  if (e.contextType) return e.contextType;
  const t = e.sender ?? "";
  return t.includes("worker") ? "worker" : t.includes("sw") || t.includes("service") ? "service-worker" : t.includes("chrome") || t.includes("crx") ? "chrome-content" : t.includes("background") ? "chrome-background" : "unknown";
}
var Gn = {
  get: (e, t) => Reflect.get(e, t),
  set: (e, t, n) => Reflect.set(e, t, n),
  has: (e, t) => Reflect.has(e, t),
  apply: (e, t, n) => Reflect.apply(e, t, n),
  construct: (e, t) => Reflect.construct(e, t),
  deleteProperty: (e, t) => Reflect.deleteProperty(e, t),
  ownKeys: (e) => Reflect.ownKeys(e),
  getOwnPropertyDescriptor: (e, t) => Reflect.getOwnPropertyDescriptor(e, t),
  getPrototypeOf: (e) => Reflect.getPrototypeOf(e),
  setPrototypeOf: (e, t) => Reflect.setPrototypeOf(e, t),
  isExtensible: (e) => Reflect.isExtensible(e),
  preventExtensions: (e) => Reflect.preventExtensions(e)
}, It = class {
  _channel;
  _contextType;
  constructor(e) {
    this._contextType = e.autoDetect !== !1 ? Q() : "unknown", this._channel = I({
      name: e.channel,
      timeout: e.timeout,
      autoListen: !1
    });
  }
  connect(e, t) {
    return this._channel.connect(e, t), this;
  }
  invoke(e, t, n, s = []) {
    return this._channel.invoke(e, t, n, s);
  }
  get(e, t, n) {
    return this._channel.get(e, t, n);
  }
  set(e, t, n, s) {
    return this._channel.set(e, t, n, s);
  }
  call(e, t, n = []) {
    return this._channel.call(e, t, n);
  }
  construct(e, t, n = []) {
    return this._channel.construct(e, t, n);
  }
  importModule(e, t) {
    return this._channel.import(t, e);
  }
  createProxy(e, t = []) {
    return this._channel.proxy(e, t);
  }
  get onResponse() {
    return this._channel.onResponse;
  }
  get contextType() {
    return this._contextType;
  }
  close() {
    this._channel.close();
  }
}, Tt = class {
  _channel;
  _contextType;
  constructor(e) {
    this._contextType = e.autoDetect !== !1 ? Q() : "unknown", this._channel = I({
      name: e.channel,
      timeout: e.timeout,
      autoListen: !1
    });
  }
  listen(e, t) {
    return this._channel.listen(e, t), this;
  }
  expose(e, t) {
    return this._channel.expose(e, t), this;
  }
  get onInvocation() {
    return this._channel.onInvocation;
  }
  subscribeInvocations(e) {
    return this._channel.onInvocation.subscribe(e);
  }
  get contextType() {
    return this._contextType;
  }
  close() {
    this._channel.close();
  }
}, Hn = class {
  requestor;
  responder;
  _contextType;
  constructor(e) {
    this._contextType = e.autoDetect !== !1 ? Q() : "unknown", this.requestor = new It(e), this.responder = new Tt(e);
  }
  connect(e) {
    return this.requestor.connect(e), this.responder.listen(e), this;
  }
  expose(e, t) {
    return this.responder.expose(e, t), this;
  }
  createProxy(e, t = []) {
    return this.requestor.createProxy(e, t);
  }
  importModule(e, t) {
    return this.requestor.importModule(e, t);
  }
  get contextType() {
    return this._contextType;
  }
  close() {
    this.requestor.close(), this.responder.close();
  }
};
function ti(e, t) {
  return new It({
    channel: e,
    ...t
  });
}
function Vn(e, t) {
  return new Tt({
    channel: e,
    ...t
  });
}
function ze(e, t) {
  return new Hn({
    channel: e,
    ...t
  });
}
function ni(e, t, n) {
  return ze(e, n).connect(t);
}
function si(e, t) {
  const n = ze(e, {
    autoDetect: !0,
    ...t
  });
  switch (Q()) {
    case "worker":
    case "service-worker":
    case "shared-worker": {
      const s = globalThis.self;
      typeof s < "u" && n.connect(s);
      break;
    }
    case "chrome-content":
    case "chrome-background":
    case "chrome-popup":
      n.connect("chrome-runtime");
  }
  return n;
}
var Pt = /* @__PURE__ */ Symbol.for("uniform.proxy"), Mt = /* @__PURE__ */ Symbol.for("uniform.proxy.internals"), Qn = class {
  _invoker;
  _config;
  _childCache = /* @__PURE__ */ new Map();
  constructor(e, t) {
    this._invoker = e, this._config = {
      channel: t.channel,
      basePath: t.basePath ?? [],
      invoker: e,
      cache: t.cache ?? !0,
      timeout: t.timeout ?? 3e4
    };
  }
  get(e, t, n) {
    const s = String(t);
    if (t === Pt) return !0;
    if (t === Mt) return this._config;
    if (t === is) return !0;
    if (t === Y) return this._getDescriptor();
    if (t === "then" || t === "catch" || t === "finally" || typeof t == "symbol") return;
    if (t === "$path") return this._config.basePath;
    if (t === "$channel") return this._config.channel;
    if (t === "$descriptor") return this._getDescriptor();
    if (t === "$invoke") return this._invoker;
    const r = [...this._config.basePath, s];
    if (this._config.cache && this._childCache.has(s)) return this._childCache.get(s);
    const i = re(this._invoker, {
      ...this._config,
      basePath: r
    });
    return this._config.cache && this._childCache.set(s, i), i;
  }
  set(e, t, n, s) {
    return typeof t == "symbol" || this._invoker(d.SET, [...this._config.basePath], [String(t), n]), !0;
  }
  apply(e, t, n) {
    return this._invoker(d.APPLY, this._config.basePath, [n]);
  }
  construct(e, t, n) {
    return this._invoker(d.CONSTRUCT, this._config.basePath, [t]);
  }
  has(e, t) {
    return typeof t == "symbol" ? !1 : this._invoker(d.HAS, this._config.basePath, [t]);
  }
  deleteProperty(e, t) {
    return typeof t == "symbol" ? !0 : this._invoker(d.DELETE_PROPERTY, [...this._config.basePath, String(t)], []);
  }
  ownKeys(e) {
    return [];
  }
  getOwnPropertyDescriptor(e, t) {
    return {
      configurable: !0,
      enumerable: !0,
      writable: !0
    };
  }
  getPrototypeOf(e) {
    return Function.prototype;
  }
  setPrototypeOf(e, t) {
    return this._invoker(d.SET_PROTOTYPE_OF, this._config.basePath, [t]);
  }
  isExtensible(e) {
    return !0;
  }
  preventExtensions(e) {
    return this._invoker(d.PREVENT_EXTENSIONS, this._config.basePath, []);
  }
  _getDescriptor() {
    return {
      path: this._config.basePath,
      channel: this._config.channel,
      primitive: !1
    };
  }
}, ri = class {
  _dispatch;
  constructor(e) {
    this._dispatch = e;
  }
  get(...e) {
    return this._dispatch(d.GET, e);
  }
  set(...e) {
    return this._dispatch(d.SET, e);
  }
  has(...e) {
    return this._dispatch(d.HAS, e);
  }
  deleteProperty(...e) {
    return this._dispatch(d.DELETE_PROPERTY, e);
  }
  getOwnPropertyDescriptor(...e) {
    return this._dispatch(d.GET_OWN_PROPERTY_DESCRIPTOR, e);
  }
  getPrototypeOf(...e) {
    return this._dispatch(d.GET_PROTOTYPE_OF, e);
  }
  setPrototypeOf(...e) {
    return this._dispatch(d.SET_PROTOTYPE_OF, e);
  }
  isExtensible(...e) {
    return this._dispatch(d.IS_EXTENSIBLE, e);
  }
  preventExtensions(...e) {
    return this._dispatch(d.PREVENT_EXTENSIONS, e);
  }
  ownKeys(...e) {
    return this._dispatch(d.OWN_KEYS, e) ?? [];
  }
  apply(...e) {
    return this._dispatch(d.APPLY, e);
  }
  construct(...e) {
    return this._dispatch(d.CONSTRUCT, e);
  }
};
function re(e, t) {
  const n = function() {
  }, s = new Qn(e, t);
  return new Proxy(n, s);
}
function At(e, t, n) {
  if (!e || typeof e != "object" || e.primitive) return e;
  const s = ot.get(e);
  if (s) return s;
  const r = re(t, {
    channel: n ?? e.channel ?? "unknown",
    basePath: e.path ?? []
  });
  return ot.set(e, r), we.set(r, e), r;
}
function Rt(e) {
  if (!e || typeof e != "object" && typeof e != "function") return !1;
  try {
    return Reflect.get(e, Pt) === !0;
  } catch {
    return !1;
  }
}
function ii(e) {
  return Rt(e) ? e.$descriptor ?? null : null;
}
function oi(e) {
  if (!Rt(e)) return null;
  try {
    const t = Reflect.get(e, Mt);
    return !t || typeof t != "object" ? null : t;
  } catch {
    return null;
  }
}
function Kn(e, t) {
  return fs(e, t);
}
function Yn(e, t = []) {
  return re((s, r, i) => e.request({
    id: h(),
    channel: e.channelName,
    sender: e.senderId ?? "proxy",
    type: "request",
    payload: {
      action: s,
      path: r,
      args: i
    }
  }), {
    channel: e.channelName,
    basePath: t
  });
}
var Jn = class {
  _config = {};
  _invoker = null;
  channel(e) {
    return this._config.channel = e, this;
  }
  path(e) {
    return this._config.basePath = e, this;
  }
  invoker(e) {
    return this._invoker = e, this;
  }
  timeout(e) {
    return this._config.timeout = e, this;
  }
  cache(e) {
    return this._config.cache = e, this;
  }
  build() {
    if (!this._invoker) throw new Error("Invoker is required. Call .invoker() before .build()");
    if (!this._config.channel) throw new Error("Channel is required. Call .channel() before .build()");
    return re(this._invoker, this._config);
  }
};
function ai() {
  return new Jn();
}
var Xn = At;
function Zn(e) {
  return [
    e.localChannel,
    e.remoteChannel,
    e.sender,
    e.transportType,
    e.direction
  ].join("::");
}
function es(e, t = {}) {
  const n = t.includeClosed ?? !1, s = t.status ?? (n ? void 0 : "active");
  return [...e].filter((r) => !(s && r.status !== s || t.channel && r.localChannel !== t.channel && r.remoteChannel !== t.channel || t.localChannel && r.localChannel !== t.localChannel || t.remoteChannel && r.remoteChannel !== t.remoteChannel || t.sender && r.sender !== t.sender || t.transportType && r.transportType !== t.transportType || t.direction && r.direction !== t.direction)).sort((r, i) => i.updatedAt - r.updatedAt);
}
var qt = class {
  _createId;
  _emitEvent;
  _connections = /* @__PURE__ */ new Map();
  constructor(e, t) {
    this._createId = e, this._emitEvent = t;
  }
  register(e) {
    const t = Zn(e), n = Date.now(), s = this._connections.get(t);
    if (s)
      return s.updatedAt = n, s.status = "active", s.metadata = {
        ...s.metadata,
        ...e.metadata
      }, s;
    const r = {
      id: this._createId(),
      localChannel: e.localChannel,
      remoteChannel: e.remoteChannel,
      sender: e.sender,
      transportType: e.transportType,
      direction: e.direction,
      status: "active",
      createdAt: n,
      updatedAt: n,
      metadata: e.metadata
    };
    return this._connections.set(t, r), this._emitEvent?.({
      type: "connected",
      connection: r,
      timestamp: n
    }), r;
  }
  markNotified(e, t) {
    const n = Date.now();
    e.lastNotifyAt = n, e.updatedAt = n, this._emitEvent?.({
      type: "notified",
      connection: e,
      timestamp: n,
      payload: t
    });
  }
  closeByChannel(e) {
    const t = Date.now();
    for (const n of this._connections.values())
      n.localChannel !== e && n.remoteChannel !== e || n.status !== "closed" && (n.status = "closed", n.updatedAt = t, this._emitEvent?.({
        type: "disconnected",
        connection: n,
        timestamp: t
      }));
  }
  closeAll() {
    const e = Date.now();
    for (const t of this._connections.values())
      t.status !== "closed" && (t.status = "closed", t.updatedAt = e, this._emitEvent?.({
        type: "disconnected",
        connection: t,
        timestamp: e
      }));
  }
  query(e = {}) {
    return es(this._connections.values(), e);
  }
  values() {
    return [...this._connections.values()];
  }
  clear() {
    this._connections.clear();
  }
}, Nt = class {
  _name;
  _contextType;
  _config;
  _transports = /* @__PURE__ */ new Map();
  _defaultTransport = null;
  _connectionEvents = new _({ bufferSize: 200 });
  _connectionRegistry = new qt(() => h(), (e) => this._connectionEvents.next(e));
  _pending = /* @__PURE__ */ new Map();
  _subscriptions = [];
  _inbound = new _({ bufferSize: 100 });
  _outbound = new _({ bufferSize: 100 });
  _invocations = new _({ bufferSize: 100 });
  _responses = new _({ bufferSize: 100 });
  _exposed = /* @__PURE__ */ new Map();
  _remoteBindings = /* @__PURE__ */ new WeakMap();
  _remoteBindingList = [];
  _proxyCache = /* @__PURE__ */ new WeakMap();
  __getPrivate(e) {
    return this[e];
  }
  __setPrivate(e, t) {
    this[e] = t;
  }
  constructor(e) {
    const t = typeof e == "string" ? { name: e } : e;
    this._name = t.name, this._contextType = t.autoDetect !== !1 ? Q() : "unknown", this._config = {
      name: t.name,
      autoDetect: t.autoDetect ?? !0,
      timeout: t.timeout ?? 3e4,
      reflect: t.reflect ?? Gn,
      bufferSize: t.bufferSize ?? 100,
      autoListen: t.autoListen ?? !0
    };
    const n = globalThis.self;
    this._config.autoListen && this._isWorkerContext() && typeof n < "u" && this.listen(n);
  }
  connect(e, t = {}) {
    const n = it(e), s = t.targetChannel ?? this._inferTargetChannel(e, n), r = this._createTransportBinding(e, n, s, t);
    this._transports.set(s, r), this._defaultTransport || (this._defaultTransport = r);
    const i = this._registerConnection({
      localChannel: this._name,
      remoteChannel: s,
      sender: this._name,
      transportType: n,
      direction: "outgoing",
      metadata: { phase: "connect" }
    });
    return this._emitConnectionSignal(r, "connect", {
      connectionId: i.id,
      from: this._name,
      to: s
    }), this;
  }
  listen(e, t = {}) {
    const n = it(e), s = t.targetChannel ?? this._inferTargetChannel(e, n), r = (o) => this._handleIncoming(o), i = this._registerConnection({
      localChannel: this._name,
      remoteChannel: s,
      sender: s,
      transportType: n,
      direction: "incoming",
      metadata: { phase: "listen" }
    });
    switch (n) {
      case "worker":
      case "message-port":
      case "broadcast":
        t.autoStart !== !1 && e.start && e.start(), e.addEventListener?.("message", ((o) => r(o.data)));
        break;
      case "websocket":
        e.addEventListener?.("message", ((o) => {
          try {
            r(JSON.parse(o.data));
          } catch {
          }
        }));
        break;
      case "chrome-runtime":
        chrome.runtime.onMessage?.addListener?.((o, a, c) => (r(o), !0));
        break;
      case "chrome-tabs":
        chrome.runtime.onMessage?.addListener?.((o, a) => t.tabId != null && a?.tab?.id !== t.tabId ? !1 : (r(o), !0));
        break;
      case "chrome-port":
        e?.onMessage?.addListener?.((o) => {
          r(o);
        });
        break;
      case "chrome-external":
        chrome.runtime.onMessageExternal?.addListener?.((o) => (r(o), !0));
        break;
      case "self":
        addEventListener?.("message", ((o) => r(o.data)));
        break;
      default:
        t.onMessage && t.onMessage(r);
    }
    return this._sendSignalToTarget(e, n, {
      connectionId: i.id,
      from: this._name,
      to: s,
      tabId: t.tabId,
      externalId: t.externalId
    }, "notify"), this;
  }
  attach(e, t = {}) {
    return this.connect(e, t);
  }
  expose(e, t) {
    const n = [e];
    return xe(n, t), this._exposed.set(e, {
      name: e,
      obj: t,
      path: n
    }), this;
  }
  exposeAll(e) {
    for (const [t, n] of Object.entries(e)) this.expose(t, n);
    return this;
  }
  async import(e, t) {
    return this.invoke(t ?? this._getDefaultTarget(), d.IMPORT, [], [e]);
  }
  invoke(e, t, n, s = []) {
    const r = h(), i = Promise.withResolvers();
    this._pending.set(r, i);
    const o = setTimeout(() => {
      this._pending.has(r) && (this._pending.delete(r), i.reject(/* @__PURE__ */ new Error(`Request timeout: ${t} on ${n.join(".")}`)));
    }, this._config.timeout), a = {
      id: r,
      channel: e,
      sender: this._name,
      type: "request",
      payload: {
        channel: e,
        sender: this._name,
        action: t,
        path: n,
        args: s
      },
      timestamp: Date.now()
    };
    return this._send(e, a), this._outbound.next(a), i.promise.finally(() => clearTimeout(o));
  }
  get(e, t, n) {
    return this.invoke(e, d.GET, t, [n]);
  }
  set(e, t, n, s) {
    return this.invoke(e, d.SET, t, [n, s]);
  }
  call(e, t, n = []) {
    return this.invoke(e, d.APPLY, t, [n]);
  }
  construct(e, t, n = []) {
    return this.invoke(e, d.CONSTRUCT, t, [n]);
  }
  proxy(e, t = []) {
    const n = e ?? this._getDefaultTarget();
    return this._createProxy(n, t);
  }
  remote(e, t) {
    return this.proxy(t, [e]);
  }
  wrapDescriptor(e, t) {
    return At(e, (s, r, i) => {
      const o = t ?? e?.channel ?? this._getDefaultTarget();
      return this.invoke(o, s, r, i);
    }, t ?? e?.channel ?? this._getDefaultTarget());
  }
  bindRemote(e, t, n = {}) {
    if (!e || typeof e != "object") return () => {
    };
    const s = this._remoteBindings.get(e) ?? [];
    s.push({
      remoteChannel: t,
      props: n.props ?? null
    }), this._remoteBindings.set(e, s);
    const r = {
      target: e,
      remoteChannel: t,
      props: n.props ?? null
    };
    this._remoteBindingList.push(r);
    const i = qn(e, {
      send: (o) => {
        this.emit(t, Sn, {
          prop: o.prop,
          oldValue: o.oldValue,
          newValue: o.newValue
        });
      },
      channel: t
    }, {
      remoteChannel: t,
      props: n.props ?? null,
      interval: n.interval
    });
    return () => {
      i();
      const o = this._remoteBindings.get(e);
      if (o) {
        const c = o.findIndex((l) => l.remoteChannel === t);
        c >= 0 && o.splice(c, 1), o.length === 0 && this._remoteBindings.delete(e);
      }
      const a = this._remoteBindingList.indexOf(r);
      a >= 0 && this._remoteBindingList.splice(a, 1);
    };
  }
  subscribe(e) {
    return this._inbound.subscribe(e);
  }
  next(e) {
    this._send(e.channel, e), this._outbound.next(e);
  }
  emit(e, t, n) {
    const s = {
      id: h(),
      channel: e,
      sender: this._name,
      type: "event",
      payload: {
        type: t,
        data: n
      },
      timestamp: Date.now()
    };
    this.next(s);
  }
  notify(e, t = {}, n = "notify") {
    const s = this._transports.get(e);
    return s ? (this._emitConnectionSignal(s, n, {
      from: this._name,
      to: e,
      ...t
    }), !0) : !1;
  }
  get onMessage() {
    return this._inbound;
  }
  get onOutbound() {
    return this._outbound;
  }
  get onInvocation() {
    return this._invocations;
  }
  get onResponse() {
    return this._responses;
  }
  get onConnection() {
    return this._connectionEvents;
  }
  subscribeConnections(e) {
    return this._connectionEvents.subscribe(e);
  }
  queryConnections(e = {}) {
    return this._connectionRegistry.query(e);
  }
  notifyConnections(e = {}, t = {}) {
    let n = 0;
    const s = this.queryConnections({
      ...t,
      status: "active",
      includeClosed: !1
    });
    for (const r of s) {
      const i = this._transports.get(r.remoteChannel);
      i && (this._emitConnectionSignal(i, "notify", {
        connectionId: r.id,
        from: this._name,
        to: r.remoteChannel,
        ...e
      }), n++);
    }
    return n;
  }
  get name() {
    return this._name;
  }
  get contextType() {
    return this._contextType;
  }
  get config() {
    return this._config;
  }
  get connectedChannels() {
    return [...this._transports.keys()];
  }
  get exposedModules() {
    return [...this._exposed.keys()];
  }
  close() {
    this._subscriptions.forEach((e) => e.unsubscribe()), this._subscriptions = [], this._pending.clear(), this._markAllConnectionsClosed();
    for (const e of this._transports.values()) {
      try {
        e.cleanup?.();
      } catch {
      }
      if (e.transportType === "message-port" || e.transportType === "broadcast") try {
        e.target?.close?.();
      } catch {
      }
    }
    this._transports.clear(), this._defaultTransport = null, this._connectionRegistry.clear(), this._inbound.complete(), this._outbound.complete(), this._invocations.complete(), this._responses.complete(), this._connectionEvents.complete();
  }
  _handleIncoming(e) {
    if (!(!e || typeof e != "object"))
      switch (this._inbound.next(e), e.type) {
        case "request":
          e.channel === this._name && this._handleRequest(e);
          break;
        case "response":
          this._handleResponse(e);
          break;
        case "event":
          this._handleEvent(e);
          break;
        case "signal":
          this._handleSignal(e);
      }
  }
  _handleEvent(e) {
    const t = e?.payload;
    if (!t || t.type !== "remote-change") return;
    const n = t.data;
    if (!n) return;
    const s = e.sender ?? n.channel;
    try {
      for (const r of this._remoteBindingList)
        r.remoteChannel === s && (r.props?.length && !r.props.includes(n.prop) || Nn(r.target, {
          prop: n.prop,
          oldValue: n.oldValue,
          newValue: n.newValue,
          channel: s,
          sender: e.channel
        }));
    } catch {
    }
  }
  _handleResponse(e) {
    const t = e.reqId ?? e.id, n = this._pending.get(t);
    if (n) {
      if (this._pending.delete(t), e.payload?.error) n.reject(new Error(e.payload.error));
      else {
        const s = e.payload?.result, r = e.payload?.descriptor;
        s != null ? n.resolve(s) : r ? n.resolve(this.wrapDescriptor(r, e.sender)) : n.resolve(void 0);
      }
      this._responses.next({
        id: t,
        channel: e.channel,
        sender: e.sender,
        result: e.payload?.result,
        descriptor: e.payload?.descriptor,
        timestamp: Date.now()
      });
    }
  }
  async _handleRequest(e) {
    const t = e.payload;
    if (!t) return;
    const { action: n, path: s, args: r, sender: i } = t, o = e.reqId ?? e.id;
    this._invocations.next({
      id: o,
      channel: this._name,
      sender: i,
      action: n,
      path: s,
      args: r ?? [],
      timestamp: Date.now(),
      contextType: zn(e)
    });
    const { result: a, toTransfer: c, newPath: l } = await this._executeAction(n, s, r ?? [], i);
    await this._sendResponse(o, n, i, l, a, c);
  }
  async _executeAction(e, t, n, s) {
    const { result: r, toTransfer: i, path: o } = Ut(e, t, n, {
      channel: this._name,
      sender: s,
      reflect: this._config.reflect
    });
    return {
      result: await r,
      toTransfer: i,
      newPath: o
    };
  }
  async _sendResponse(e, t, n, s, r, i) {
    const { response: o, transfer: a } = await zt(e, t, this._name, n, s, r, i), c = {
      id: e,
      ...o,
      timestamp: Date.now(),
      transferable: a
    };
    this._send(n, c, a);
  }
  _handleSignal(e) {
    const t = e?.payload ?? {}, n = t.from ?? e.sender ?? "unknown", s = e.transportType ?? this._transports.get(e.channel)?.transportType ?? "internal", r = this._registerConnection({
      localChannel: this._name,
      remoteChannel: n,
      sender: e.sender ?? n,
      transportType: s,
      direction: "incoming"
    });
    this._markConnectionNotified(r, t);
  }
  _registerConnection(e) {
    return this._connectionRegistry.register(e);
  }
  _markConnectionNotified(e, t) {
    this._connectionRegistry.markNotified(e, t);
  }
  _emitConnectionSignal(e, t, n = {}) {
    const s = {
      id: h(),
      type: "signal",
      channel: e.targetChannel,
      sender: this._name,
      transportType: e.transportType,
      payload: {
        type: t,
        from: this._name,
        to: e.targetChannel,
        ...n
      },
      timestamp: Date.now()
    };
    (e?.sender ?? e?.postMessage)?.call(e, s);
    const r = this._registerConnection({
      localChannel: this._name,
      remoteChannel: e.targetChannel,
      sender: this._name,
      transportType: e.transportType,
      direction: "outgoing"
    });
    this._markConnectionNotified(r, s.payload);
  }
  _sendSignalToTarget(e, t, n, s) {
    const r = {
      id: h(),
      type: "signal",
      channel: n.to ?? this._name,
      sender: this._name,
      transportType: t,
      payload: {
        type: s,
        ...n
      },
      timestamp: Date.now()
    };
    try {
      if (t === "websocket") {
        e?.send?.(JSON.stringify(r));
        return;
      }
      if (t === "chrome-runtime") {
        chrome.runtime?.sendMessage?.(r);
        return;
      }
      if (t === "chrome-tabs") {
        const i = n.tabId;
        i != null && chrome.tabs?.sendMessage?.(i, r);
        return;
      }
      if (t === "chrome-port") {
        e?.postMessage?.(r);
        return;
      }
      if (t === "chrome-external") {
        n.externalId && chrome.runtime?.sendMessage?.(n.externalId, r);
        return;
      }
      e?.postMessage?.(r, { transfer: [] });
    } catch {
    }
  }
  _markAllConnectionsClosed() {
    this._connectionRegistry.closeAll();
  }
  _createTransportBinding(e, t, n, s) {
    let r, i;
    switch (t) {
      case "worker":
      case "message-port":
      case "broadcast":
        s.autoStart !== !1 && e.start && e.start(), r = (o, a) => e.postMessage(o, { transfer: a });
        {
          const o = ((a) => this._handleIncoming(a.data));
          e.addEventListener?.("message", o), i = () => e.removeEventListener?.("message", o);
        }
        break;
      case "websocket":
        r = (o) => e.send(JSON.stringify(o));
        {
          const o = ((a) => {
            try {
              this._handleIncoming(JSON.parse(a.data));
            } catch {
            }
          });
          e.addEventListener?.("message", o), i = () => e.removeEventListener?.("message", o);
        }
        break;
      case "chrome-runtime":
        r = (o) => chrome.runtime.sendMessage(o);
        {
          const o = (a) => this._handleIncoming(a);
          chrome.runtime.onMessage?.addListener?.(o), i = () => chrome.runtime.onMessage?.removeListener?.(o);
        }
        break;
      case "chrome-tabs":
        r = (o) => {
          s.tabId != null && chrome.tabs?.sendMessage?.(s.tabId, o);
        };
        {
          const o = (a, c) => s.tabId != null && c?.tab?.id !== s.tabId ? !1 : (this._handleIncoming(a), !0);
          chrome.runtime.onMessage?.addListener?.(o), i = () => chrome.runtime.onMessage?.removeListener?.(o);
        }
        break;
      case "chrome-port":
        if (e?.postMessage && e?.onMessage?.addListener) {
          r = (a) => e.postMessage(a);
          const o = (a) => this._handleIncoming(a);
          e.onMessage.addListener(o), i = () => {
            try {
              e.onMessage.removeListener(o);
            } catch {
            }
            try {
              e.disconnect?.();
            } catch {
            }
          };
        } else {
          const o = s.portName ?? n, a = s.tabId != null && chrome.tabs?.connect ? chrome.tabs.connect(s.tabId, { name: o }) : chrome.runtime.connect({ name: o });
          r = (l) => a.postMessage(l);
          const c = (l) => this._handleIncoming(l);
          a.onMessage.addListener(c), i = () => {
            try {
              a.onMessage.removeListener(c);
            } catch {
            }
            try {
              a.disconnect();
            } catch {
            }
          };
        }
        break;
      case "chrome-external":
        r = (o) => {
          s.externalId && chrome.runtime.sendMessage(s.externalId, o);
        };
        {
          const o = (a) => (this._handleIncoming(a), !0);
          chrome.runtime.onMessageExternal?.addListener?.(o), i = () => chrome.runtime.onMessageExternal?.removeListener?.(o);
        }
        break;
      case "self":
        r = (o, a) => globalThis.postMessage?.(o, { transfer: a ?? [] });
        {
          const o = ((a) => this._handleIncoming(a.data));
          globalThis.addEventListener?.("message", o), i = () => globalThis.removeEventListener?.("message", o);
        }
        break;
      default:
        s.onMessage && (i = s.onMessage((o) => this._handleIncoming(o))), r = (o) => e?.postMessage?.(o);
    }
    return {
      target: e,
      targetChannel: n,
      transportType: t,
      sender: r,
      cleanup: i,
      postMessage: (o, a) => r?.(o, a),
      start: () => e?.start?.(),
      close: () => e?.close?.()
    };
  }
  _send(e, t, n) {
    const s = this._transports.get(e) ?? this._defaultTransport;
    (s?.sender ?? s?.postMessage)?.call(s, t, n);
  }
  _getDefaultTarget() {
    return this._defaultTransport ? this._defaultTransport.targetChannel : "worker";
  }
  _inferTargetChannel(e, t) {
    return t === "worker" ? "worker" : t === "broadcast" && e.name ? e.name : t === "self" ? "self" : `${t}-${h().slice(0, 8)}`;
  }
  _createProxy(e, t) {
    return re((s, r, i) => this.invoke(e, s, r, i), {
      channel: e,
      basePath: t,
      cache: !0,
      timeout: this._config.timeout
    });
  }
  _isWorkerContext() {
    return [
      "worker",
      "shared-worker",
      "service-worker"
    ].includes(this._contextType);
  }
};
function I(e) {
  return new Nt(e);
}
function ci(e, t, n) {
  return I({
    name: e,
    ...n
  }).attach(t, n);
}
function li(e, t, n) {
  const s = new MessageChannel();
  return s.port1.start(), s.port2.start(), {
    channel1: I({
      name: e,
      autoListen: !1,
      ...n
    }).attach(s.port1, { targetChannel: t }),
    channel2: I({
      name: t,
      autoListen: !1,
      ...n
    }).attach(s.port2, { targetChannel: e }),
    messageChannel: s
  };
}
var G = /* @__PURE__ */ new Map();
function hi(e, t) {
  return G.has(e) || G.set(e, I({
    name: e,
    ...t
  })), G.get(e);
}
function ui() {
  return [...G.keys()];
}
function di(e) {
  const t = G.get(e);
  return t ? (t.close(), G.delete(e)) : !1;
}
var le = null;
function ie() {
  if (!le) {
    const e = Q();
    [
      "worker",
      "shared-worker",
      "service-worker"
    ].includes(e) ? le = I({
      name: "worker",
      autoListen: !0
    }) : le = I({
      name: "host",
      autoListen: !1
    });
  }
  return le;
}
function fi(e, t) {
  ie().expose(e, t);
}
function pi(e, t) {
  return ie().remote(e, t);
}
var Ot = (e, t = null) => ie().proxy(e), _i = (e, t, n = {}) => Ot(t, null), mi = (e, t, n = {}) => ie().wrapDescriptor(e, e?.channel ?? n?.connectChannel);
function gi(e, t) {
  const n = I({
    name: t,
    autoListen: !1
  });
  return n.connect(e, { targetChannel: t }), {
    observable: n,
    wrap: (s, r) => n.proxy(s),
    subscribe: (s) => n.subscribe(s),
    send: (s) => n.next(s),
    request: (s) => n.invoke(t, d.CALL, [], [s])
  };
}
var S = {
  rjb: "rejectBy",
  rvb: "resolveBy",
  rj: "reject",
  rv: "resolve",
  cr: "create",
  cs: "createSync",
  a: "array",
  ta: "typedarray",
  udf: "undefined"
}, bi = [
  typeof ArrayBuffer != S.udf ? ArrayBuffer : null,
  typeof MessagePort != S.udf ? MessagePort : null,
  typeof ReadableStream != S.udf ? ReadableStream : null,
  typeof WritableStream != S.udf ? WritableStream : null,
  typeof TransformStream != S.udf ? TransformStream : null,
  typeof WebTransportReceiveStream != S.udf ? WebTransportReceiveStream : null,
  typeof WebTransportSendStream != S.udf ? WebTransportSendStream : null,
  typeof AudioData != S.udf ? AudioData : null,
  typeof ImageBitmap != S.udf ? ImageBitmap : null,
  typeof VideoFrame != S.udf ? VideoFrame : null,
  typeof OffscreenCanvas != S.udf ? OffscreenCanvas : null,
  typeof RTCDataChannel != S.udf ? RTCDataChannel : null
].filter((e) => e != null), Dt = () => {
  try {
    const e = globalThis?.ServiceWorkerGlobalScope;
    return typeof e < "u" && globalThis instanceof e;
  } catch {
    return !1;
  }
}, ts = () => {
  try {
    return typeof chrome < "u" && !!chrome?.runtime?.id;
  } catch {
    return !1;
  }
}, Ce = () => {
  if (ts()) return "chrome-extension";
  if (Dt()) return "service-worker";
  try {
    if (typeof document < "u") return "main";
  } catch {
  }
  return "unknown";
}, ns = () => {
  if (Dt()) return !1;
  try {
    return typeof Worker < "u";
  } catch {
    return !1;
  }
};
function Lt() {
  try {
    const e = globalThis.location?.href;
    if (typeof e == "string" && e.length > 0) return e;
  } catch {
  }
  try {
    if (typeof document < "u" && typeof document.baseURI == "string" && document.baseURI.length > 0) return document.baseURI;
  } catch {
  }
  return "";
}
function R(e) {
  const t = Lt();
  if (!t.length) throw new TypeError("[uniform] No base URL for worker resolution (missing location / document.baseURI)");
  const n = e.startsWith("/") ? e.replace(/^\//, "./") : e;
  return new URL(n, t).href;
}
var Pe = /* @__PURE__ */ new Map(), C = {
  name: "unknown",
  instance: null
}, Me = /* @__PURE__ */ new Map(), Bt = (e) => [...Object.values(d)].includes(e), yi = (e) => {
  if (e instanceof Worker) return e;
  if (e instanceof URL) return new Worker(e.href, { type: "module" });
  if (typeof e == "function") try {
    return new e({ type: "module" });
  } catch {
    return e({ type: "module" });
  }
  return typeof e == "string" ? e.startsWith("/") ? new Worker(R(e.replace(/^\//, "./")), { type: "module" }) : URL.canParse(e) || e.startsWith("./") ? new Worker(R(e), { type: "module" }) : new Worker(URL.createObjectURL(new Blob([e], { type: "application/javascript" })), { type: "module" }) : e instanceof Blob || e instanceof File ? new Worker(URL.createObjectURL(e), { type: "module" }) : e ?? (typeof self < "u" ? self : null);
}, Wt = class {
  channelName;
  options;
  _channel;
  constructor(e, t = {}) {
    this.channelName = e, this.options = t, this._channel = ie();
  }
  request(e, t, n, s = {}) {
    return typeof e == "string" && (e = [e]), Array.isArray(t) && Bt(e) && (s = n, n = t, t = e, e = []), this._channel.invoke(this.channelName, t, e, n);
  }
  doImportModule(e, t) {
    return this._channel.import(e, this.channelName);
  }
}, ss = class {
  channel;
  options;
  _unified;
  broadcasts = {};
  constructor(e, t = {}) {
    this.channel = e, this.options = t, this._unified = I({
      name: e,
      autoListen: !1
    }), C.name = e, C.instance = this;
  }
  createRemoteChannel(e, t = {}, n) {
    return n && (this._unified.attach(n, { targetChannel: e }), this.broadcasts[e] = n), Promise.resolve(new Wt(e, t));
  }
  getChannel() {
    return this.channel;
  }
  request(e, t, n, s = {}, r = "worker") {
    return typeof e == "string" && (e = [e]), Array.isArray(t) && Bt(e) && (r = s, s = n, n = t, t = e, e = []), this._unified.invoke(r, t, e, n);
  }
  resolveResponse(e, t) {
    return Promise.resolve(t);
  }
  async handleAndResponse(e, t, n) {
    const s = await He(e, t, this.channel);
    s && n?.(s.response, s.transfer);
  }
  close() {
    this._unified.close();
  }
}, Ge = (e = "$host$") => {
  if (C?.instance && e === "$host$") return C.instance;
  if (Me.has(e)) return Me.get(e) ?? null;
  const t = new ss(e);
  return e === "$host$" && (C.name = e, C.instance = t), Me.set(e, t), t;
}, $t = (e = "$host$") => Ge(e), K = (e, t = {}, n = typeof self < "u" ? self : null) => {
  const s = $t(e ?? "$host$");
  return s?.createRemoteChannel?.(e, t, n) ?? s;
}, wi = (e, t = {}, n) => {
  if (e == null || n) return;
  if (Pe.has(e)) return Pe.get(e);
  const s = {
    channel: e,
    instance: C.instance,
    remote: Promise.resolve(new Wt(e, t))
  };
  return Pe.set(e, s), s;
}, ye = /* @__PURE__ */ new WeakMap(), we = /* @__PURE__ */ new WeakMap(), ot = /* @__PURE__ */ new WeakMap(), vi = (e, t) => ye.get(e)?.[t], rs = (e, t = C?.name, n) => typeof e == "object" && e != null || typeof e == "function" && e != null ? we.has(e) ? we.get(e) : ye.has(e) ? ye.get(e) : bt(e) || n?.includes?.(e) || t == C?.name ? e : {
  $isDescriptor: !0,
  path: $.get(e) ?? (() => {
    const s = [h()];
    return xe(s, e), s;
  })(),
  owner: C?.name,
  channel: t,
  primitive: je(e),
  writable: !0,
  enumerable: !0,
  configurable: !0,
  argumentCount: e instanceof Function ? e.length : -1
} : Fe(e) ? e : null, is = /* @__PURE__ */ Symbol.for("@requestHandler"), Y = /* @__PURE__ */ Symbol.for("@descriptor"), Ae = (e) => Fe(e) || e?.[Y] ? e : e?.$isDescriptor ? Xn(e, async () => {
}) : bt(e) ? e : null, os = (e) => typeof e != "function" && typeof e != "object" || e == null ? e : we.get(e) ?? ye.get(e) ?? e, he = (e) => {
  if (typeof e != "object" && typeof e != "function" || e == null || (e = os(e), typeof e != "object" && typeof e != "function" || e == null)) return e;
  if (Array.isArray(e)) return e.map(he);
  if (e instanceof Map) return new Map(Array.from(e.entries()).map(([t, n]) => [t, he(n)]));
  if (e instanceof Set) return new Set(Array.from(e.values()).map(he));
  if (typeof e == "object") for (const t of Object.keys(e)) e[t] = he(e[t]);
  return e;
}, te = /* @__PURE__ */ new Map(), $ = /* @__PURE__ */ new WeakMap(), ve = (e, t) => {
  if (t != null && !Array.isArray(t) && (t = [t]), t == null || t?.length < 1) return e;
  const n = e?.[Y] ?? (e?.$isDescriptor ? e : null);
  if (n && n?.owner == C?.name && (e = M(n?.path) ?? e), je(e)) return e;
  for (const s of t)
    if (e = e?.[s], e == null) return e;
  return e;
}, M = (e) => {
  if (e != null && !Array.isArray(e) && (e = [e]), e == null || e?.length < 1) return null;
  const t = te?.get?.(e?.[0]) ?? null;
  return t != null ? ve(t, e?.slice?.(1)) : null;
}, xe = (e, t) => {
  const n = t?.[Y] ?? (t?.$isDescriptor ? t : null);
  if (n && n?.owner == C?.name && (t = M(n?.path) ?? t), e != null && !Array.isArray(e) && (e = [e]), e == null || e?.length < 1) return null;
  const s = te?.get?.(e?.[0]) ?? null;
  return e?.length > 1 ? ve(s, e?.slice?.(1, -1))[e?.[e?.length - 1]] = t : te?.set?.(e?.[0], t), (typeof t == "object" || typeof t == "function") && $?.set?.(t, e), t;
}, Ft = (e) => (e != null && !Array.isArray(e) && (e = [e]), e == null || e?.length < 1 ? !1 : !(te?.get?.(e?.[0]) ?? null) && e?.length <= 1 ? (te?.delete?.(e?.[0]), !0) : !1), as = (e) => {
  const t = e?.[Y] ?? (e?.$isDescriptor ? e : null);
  t && t?.owner == C?.name && (e = M(t?.path) ?? e);
  const n = $?.get?.(e) ?? t?.path;
  return n == null || n?.length < 1 ? !1 : (Ft(n), (typeof e == "object" || typeof e == "function") && $?.delete?.(e), !0);
}, cs = (e) => {
  const t = e?.[Y] ?? (e?.$isDescriptor ? e : null);
  return ($?.get?.(e) ?? t?.path) == null;
}, ls = /* @__PURE__ */ Symbol.for("@extract"), hs = xt, O = (e) => (typeof e == "object" || typeof e == "function") && e != null, jt = {
  get: (e, t) => e?.[t],
  set: (e, t, n) => (e[t] = n, !0),
  has: (e, t) => t in e,
  apply: (e, t, n) => e.apply(t, n),
  construct: (e, t) => new e(...t),
  deleteProperty: (e, t) => delete e[t],
  ownKeys: (e) => Object.keys(e),
  getOwnPropertyDescriptor: (e, t) => Object.getOwnPropertyDescriptor(e, t),
  getPrototypeOf: (e) => Object.getPrototypeOf(e),
  setPrototypeOf: (e, t) => Object.setPrototypeOf(e, t),
  isExtensible: (e) => Object.isExtensible(e),
  preventExtensions: (e) => Object.preventExtensions(e)
}, us = (e, t, n, s, r) => {
  if (!(!e || typeof e != "object") && !Object.is(n, s) && !ds(e))
    try {
      St(e, t, n, s, {
        channel: r.channel,
        sender: r.sender
      });
    } catch {
    }
}, ds = (e) => {
  try {
    return e?.[ls] != null ? !0 : typeof e?.[hs]?.trigger == "function";
  } catch {
    return !1;
  }
};
function Ut(e, t, n, s = {}) {
  const { channel: r = "", sender: i = "", reflect: o = jt } = s, a = s.target ?? M(t), c = [];
  let l = null, u = t;
  switch (String(e).toLowerCase()) {
    case "import":
    case d.IMPORT:
      l = import(
        /* @vite-ignore */
        n?.[0]
      );
      break;
    case "transfer":
    case d.TRANSFER:
      Be(a) && r !== i && c.push(a), l = a;
      break;
    case "get":
    case d.GET: {
      const f = n.length < 1, g = f ? String(t[t.length - 1]) : n[0], m = f ? t.slice(0, -1) : t, v = s.target ? m.length ? ve(s.target, m) : s.target : M(m), k = o.get?.(v, g) ?? v?.[g];
      l = typeof k == "function" && v != null ? k.bind(v) : k, u = [...m, String(g)];
      break;
    }
    case "set":
    case d.SET: {
      const f = n.length < 2, g = String(f ? t[t.length - 1] : n[0]), m = f ? n[0] : n[1], v = f ? t.slice(0, -1) : t, k = me(m, Ae), B = s.target ? v.length ? ve(s.target, v) : s.target : M(v), bn = B?.[g];
      s.target ? l = o.set?.(B, g, k) ?? (B[g] = k, !0) : B && typeof B == "object" ? (B[g] = k, l = !0) : l = xe([...v, g], k), us(B, g, bn, k, s);
      break;
    }
    case "apply":
    case "call":
    case d.APPLY:
    case d.CALL:
      if (typeof a == "function") {
        const f = s.context ?? (s.target ? void 0 : M(t.slice(0, -1))), g = me(n?.[0] ?? n ?? [], Ae);
        l = o.apply?.(a, f, g) ?? a.apply(f, g), Be(l) && t?.at(-1) === "transfer" && r !== i && c.push(l);
      }
      break;
    case "construct":
    case d.CONSTRUCT:
      if (typeof a == "function") {
        const f = me(n?.[0] ?? n ?? [], Ae);
        l = o.construct?.(a, f) ?? new a(...f);
      }
      break;
    case "delete":
    case "deleteproperty":
    case "dispose":
    case d.DELETE:
    case d.DELETE_PROPERTY:
    case d.DISPOSE:
      if (s.target) {
        const f = t[t.length - 1];
        l = o.deleteProperty?.(a, f) ?? delete a[f];
      } else
        l = t?.length > 0 ? Ft(t) : as(a), l && (u = $.get(a) ?? []);
      break;
    case "has":
    case d.HAS:
      l = o.has?.(a, n?.[0]) ?? (O(a) ? n?.[0] in a : !1);
      break;
    case "ownkeys":
    case d.OWN_KEYS:
      l = o.ownKeys?.(a) ?? (O(a) ? Object.keys(a) : []);
      break;
    case "getownpropertydescriptor":
    case "getpropertydescriptor":
    case d.GET_OWN_PROPERTY_DESCRIPTOR:
    case d.GET_PROPERTY_DESCRIPTOR:
      l = o.getOwnPropertyDescriptor?.(a, n?.[0] ?? t?.at(-1) ?? "") ?? (O(a) ? Object.getOwnPropertyDescriptor(a, n?.[0] ?? t?.at(-1) ?? "") : void 0);
      break;
    case "getprototypeof":
    case d.GET_PROTOTYPE_OF:
      l = o.getPrototypeOf?.(a) ?? (O(a) ? Object.getPrototypeOf(a) : null);
      break;
    case "setprototypeof":
    case d.SET_PROTOTYPE_OF:
      l = o.setPrototypeOf?.(a, n?.[0]) ?? (O(a) ? Object.setPrototypeOf(a, n?.[0]) : !1);
      break;
    case "isextensible":
    case d.IS_EXTENSIBLE:
      l = o.isExtensible?.(a) ?? (O(a) ? Object.isExtensible(a) : !0);
      break;
    case "preventextensions":
    case d.PREVENT_EXTENSIONS:
      l = o.preventExtensions?.(a) ?? (O(a) ? Object.preventExtensions(a) : !1);
  }
  return {
    result: l,
    toTransfer: c,
    path: u
  };
}
async function zt(e, t, n, s, r, i, o) {
  const a = await i, c = Be(a) && o.includes(a) || Fe(a);
  let l = r;
  !c && t !== "get" && t !== d.GET && (typeof a == "object" || typeof a == "function") && (cs(a) ? (l = [h()], xe(l, a)) : l = $.get(a) ?? []);
  const u = M(l), f = t === "get" || t === d.GET ? l?.at(-1) : void 0, g = M(r), m = me(a, (v) => rs(v, n, o)) ?? a;
  return {
    response: {
      channel: s,
      sender: n,
      reqId: e,
      action: t,
      type: "response",
      payload: {
        result: c ? m : null,
        type: typeof a,
        channel: s,
        sender: n,
        descriptor: {
          $isDescriptor: !0,
          path: l,
          owner: n,
          channel: n,
          primitive: je(a),
          writable: !0,
          enumerable: !0,
          configurable: !0,
          argumentCount: g instanceof Function ? g.length : -1,
          ...O(u) && f != null ? Object.getOwnPropertyDescriptor(u, f) : {}
        }
      }
    },
    transfer: o
  };
}
async function He(e, t, n, s) {
  const { channel: r, sender: i, path: o, action: a, args: c } = e;
  if (r !== n) return null;
  const { result: l, toTransfer: u, path: f } = Ut(a, o, c, {
    channel: r,
    sender: i,
    ...s
  });
  return zt(t, a, n, i, f, l, u);
}
function fs(e, t = jt) {
  return async (n, s, r) => {
    let i = e, o = e;
    for (let c = 0; c < s.length; c++)
      if (i = o, o = o?.[s[c]], o === void 0 && c < s.length - 1) throw new Error(`Path segment '${s[c]}' not found`);
    const a = s[s.length - 1];
    switch (String(n).toLowerCase()) {
      case "get":
      case d.GET:
        return o;
      case "set":
      case d.SET:
        return r.length >= 2 ? i[r[0]] = r[1] : i[a] = r[0], !0;
      case "call":
      case "apply":
      case d.APPLY:
      case d.CALL:
        if (typeof o == "function") {
          const c = Array.isArray(r[0]) ? r[0] : r;
          return await o.apply(i, c);
        }
        throw new Error(`'${a}' is not a function`);
      case "construct":
      case d.CONSTRUCT:
        if (typeof o == "function") {
          const c = Array.isArray(r[0]) ? r[0] : r;
          return new o(...c);
        }
        throw new Error(`'${a}' is not a constructor`);
      case "has":
      case d.HAS:
        return a in i;
      case "delete":
      case "deleteproperty":
      case d.DELETE_PROPERTY:
        return delete i[a];
      case "ownkeys":
      case d.OWN_KEYS:
        return Object.keys(o ?? i);
      default:
        return o;
    }
  };
}
var ps = class {
  _name;
  _transportType;
  _id = h();
  _state = "disconnected";
  _inbound = new _({ bufferSize: 1e3 });
  _outbound = new _({ bufferSize: 1e3 });
  _stateChanges = new _();
  _connectedPeers = /* @__PURE__ */ new Map();
  _subs = [];
  _stats = {
    messagesSent: 0,
    messagesReceived: 0,
    bytesTransferred: 0,
    latencyMs: 0,
    uptime: 0,
    reconnectCount: 0
  };
  _startTime = 0;
  _pending = /* @__PURE__ */ new Map();
  _buffer = [];
  _opts;
  constructor(e, t = "internal", n = {}) {
    this._name = e, this._transportType = t, this._opts = {
      timeout: 3e4,
      autoReconnect: !0,
      reconnectInterval: 1e3,
      maxReconnectAttempts: 5,
      bufferMessages: !0,
      bufferSize: 1e3,
      metadata: {},
      ...n
    }, this._setupSubscriptions();
  }
  subscribe(e, t) {
    return (t ? Et((n) => n.sender === t)(this._inbound) : this._inbound).subscribe(typeof e == "function" ? { next: e } : e);
  }
  next(e) {
    if (this._state !== "connected") {
      this._opts.bufferMessages && this._buffer.length < this._opts.bufferSize && this._buffer.push(e);
      return;
    }
    this._outbound.next(e), this._stats.messagesSent++;
  }
  async request(e, t, n = {}) {
    const s = h(), r = Promise.withResolvers();
    this._pending.set(s, r);
    const i = setTimeout(() => {
      this._pending.has(s) && (this._pending.delete(s), r.reject(/* @__PURE__ */ new Error("Request timeout")));
    }, n.timeout ?? this._opts.timeout);
    return this.next({
      id: h(),
      channel: e,
      sender: this._name,
      type: "request",
      reqId: s,
      payload: {
        ...t,
        action: n.action,
        path: n.path
      },
      timestamp: Date.now()
    }), r.promise.finally(() => clearTimeout(i));
  }
  respond(e, t) {
    this.next({
      id: h(),
      channel: e.sender,
      sender: this._name,
      type: "response",
      reqId: e.reqId,
      payload: t,
      timestamp: Date.now()
    });
  }
  emit(e, t, n) {
    this.next({
      id: h(),
      channel: e,
      sender: this._name,
      type: "event",
      payload: {
        type: t,
        data: n
      },
      timestamp: Date.now()
    });
  }
  subscribeOutbound(e) {
    return this._outbound.subscribe(typeof e == "function" ? { next: e } : e);
  }
  pushInbound(e) {
    if (this._stats.messagesReceived++, e.type === "response" && e.reqId) {
      const t = this._pending.get(e.reqId);
      if (t) {
        this._pending.delete(e.reqId), t.resolve(e.payload);
        return;
      }
    }
    this._inbound.next(e);
  }
  async connect() {
    this._state !== "connected" && (this._setState("connecting"), this._startTime = Date.now(), this._setState("connected"), this._flushBuffer());
  }
  disconnect() {
    this._state === "disconnected" || this._state === "closed" || (this._setState("disconnected"), this._subs.forEach((e) => e.unsubscribe()), this._subs = []);
  }
  close() {
    this.disconnect(), this._setState("closed"), this._inbound.complete(), this._outbound.complete(), this._stateChanges.complete();
  }
  markConnected() {
    this._setState("connected"), this._flushBuffer();
  }
  markDisconnected() {
    this._setState("disconnected");
  }
  _setState(e) {
    this._state !== e && (this._state = e, this._stateChanges.next(e));
  }
  _flushBuffer() {
    for (const e of this._buffer) this._outbound.next(e);
    this._buffer = [];
  }
  _setupSubscriptions() {
    this._subs.push(this._inbound.subscribe({ next: (e) => {
      e.type === "signal" && e.payload?.type === "connect" && this._connectedPeers.set(e.sender, {
        name: e.sender,
        state: "connected",
        isHost: !1
      });
    } }));
  }
  get id() {
    return this._id;
  }
  get name() {
    return this._name;
  }
  get state() {
    return this._state;
  }
  get transportType() {
    return this._transportType;
  }
  get stats() {
    return {
      ...this._stats,
      uptime: this._startTime ? Date.now() - this._startTime : 0
    };
  }
  get stateChanges() {
    return this._stateChanges;
  }
  get connectedPeers() {
    return [...this._connectedPeers.keys()];
  }
  get meta() {
    return {
      id: this._id,
      name: this._name,
      state: this._state,
      isHost: !1,
      connectedChannels: new Set(this._connectedPeers.keys())
    };
  }
}, _s = class Z {
  _connections = /* @__PURE__ */ new Map();
  static _instance = null;
  static getInstance() {
    return Z._instance || (Z._instance = new Z()), Z._instance;
  }
  getOrCreate(t, n = "internal", s = {}) {
    return this._connections.has(t) || this._connections.set(t, new ps(t, n, s)), this._connections.get(t);
  }
  get(t) {
    return this._connections.get(t);
  }
  has(t) {
    return this._connections.has(t);
  }
  delete(t) {
    return this._connections.get(t)?.close(), this._connections.delete(t);
  }
  clear() {
    this._connections.forEach((t) => t.close()), this._connections.clear();
  }
  get size() {
    return this._connections.size;
  }
  get names() {
    return [...this._connections.keys()];
  }
}, Ve = () => _s.getInstance(), Gt = (e, t, n) => Ve().getOrCreate(e, t, n), Ci = (e = "$host$", t) => Gt(e, "internal", {
  ...t,
  metadata: {
    ...t?.metadata,
    isHost: !0
  }
}), T = class {
  _channelName;
  _transportType;
  _options;
  _subscriptions = [];
  _isAttached = !1;
  _inbound = new _({ bufferSize: 100 });
  _outbound = new _({ bufferSize: 100 });
  _incomingConnections = new _({ bufferSize: 50 });
  _acceptCallback = null;
  constructor(e, t, n = {}) {
    this._channelName = e, this._transportType = t, this._options = n;
  }
  detach() {
    this._subscriptions.forEach((e) => e.unsubscribe()), this._subscriptions = [], this._isAttached = !1;
  }
  subscribe(e) {
    return this._inbound.subscribe(e);
  }
  send(e, t) {
    this._outbound.next({
      ...e,
      transferable: t
    });
  }
  get onIncomingConnection() {
    return this._incomingConnections;
  }
  subscribeIncoming(e) {
    return this._incomingConnections.subscribe(e);
  }
  setAcceptCallback(e) {
    this._acceptCallback = e;
  }
  _emitIncomingConnection(e) {
    this._incomingConnections.next(e);
  }
  async _shouldAcceptConnection(e) {
    return this._acceptCallback ? this._acceptCallback(e) : !0;
  }
  get channelName() {
    return this._channelName;
  }
  get isAttached() {
    return this._isAttached;
  }
  get inbound() {
    return this._inbound;
  }
  get outbound() {
    return this._outbound;
  }
}, ms = class extends T {
  _workerSource;
  _worker = null;
  _cleanup = null;
  _ownWorker = !1;
  constructor(e, t, n = {}) {
    super(e, "worker", n), this._workerSource = t;
  }
  attach() {
    if (this._isAttached) return;
    this._worker = this._resolveWorker();
    const e = y(this._worker);
    this._cleanup = b(this._worker, (t) => this._handleIncoming(t), (t) => this._inbound.error(t)), this._subscriptions.push(this._outbound.subscribe((t) => e(t, t.transferable))), this._isAttached = !0;
  }
  detach() {
    this._cleanup?.(), this._ownWorker && this._worker && this._worker.terminate(), this._worker = null, super.detach();
  }
  requestChannel(e, t, n, s) {
    const r = s ? [s] : [];
    this._worker?.postMessage({
      type: "createChannel",
      channel: e,
      sender: t,
      options: n,
      messagePort: s,
      reqId: h()
    }, { transfer: r });
  }
  connectChannel(e, t, n, s) {
    const r = n ? [n] : [];
    this._worker?.postMessage({
      type: "connectChannel",
      channel: e,
      sender: t,
      port: n,
      options: s,
      reqId: h()
    }, { transfer: r });
  }
  listChannels() {
    return new Promise((e) => {
      const t = h(), n = (r) => {
        const i = r;
        i.type === "channelList" && i.reqId === t && (s.unsubscribe(), e(i.channels ?? []));
      }, s = this._inbound.subscribe(n);
      this._worker?.postMessage({
        type: "listChannels",
        reqId: t
      }), setTimeout(() => {
        s.unsubscribe(), e([]);
      }, 5e3);
    });
  }
  _handleIncoming(e) {
    (e?.type === "channelCreated" || e?.type === "channelConnected") && this._emitIncomingConnection({
      id: e.reqId ?? h(),
      channel: e.channel,
      sender: e.sender ?? "worker",
      transportType: "worker",
      data: e,
      timestamp: Date.now()
    }), this._inbound.next(e);
  }
  _resolveWorker() {
    if (this._workerSource instanceof Worker) return this._workerSource;
    if (this._ownWorker = !0, typeof this._workerSource == "function") return this._workerSource();
    if (this._workerSource instanceof URL) return new Worker(this._workerSource.href, { type: "module" });
    if (typeof this._workerSource == "string")
      return this._workerSource.startsWith("/") ? new Worker(R(this._workerSource.replace(/^\//, "./")), { type: "module" }) : URL.canParse(this._workerSource) || this._workerSource.startsWith("./") ? new Worker(R(this._workerSource), { type: "module" }) : new Worker(URL.createObjectURL(new Blob([this._workerSource], { type: "application/javascript" })), { type: "module" });
    throw new Error("Invalid worker source");
  }
  get worker() {
    return this._worker;
  }
}, gs = class extends T {
  _port;
  _cleanup = null;
  constructor(e, t, n = {}) {
    super(e, "message-port", n), this._port = t;
  }
  attach() {
    if (this._isAttached) return;
    const e = y(this._port);
    this._cleanup = b(this._port, (t) => this._inbound.next(t)), this._subscriptions.push(this._outbound.subscribe((t) => e(t, t.transferable))), this._isAttached = !0;
  }
  detach() {
    this._cleanup?.(), this._port.close(), super.detach();
  }
  get port() {
    return this._port;
  }
}, bs = class extends T {
  _bcName;
  _channel = null;
  _cleanup = null;
  _connectedPeers = /* @__PURE__ */ new Set();
  constructor(e, t, n = {}) {
    super(e, "broadcast", n), this._bcName = t;
  }
  attach() {
    if (this._isAttached) return;
    this._channel = new BroadcastChannel(this._bcName ?? this._channelName);
    const e = y(this._channel);
    this._cleanup = b(this._channel, (t) => {
      t?.sender !== this._channelName && this._handleIncoming(t);
    }), this._subscriptions.push(this._outbound.subscribe((t) => e(t))), this._isAttached = !0, this._announcePresence();
  }
  _handleIncoming(e) {
    if (e?.type === "announce" || e?.type === "connect") {
      const t = e.sender ?? "unknown", n = !this._connectedPeers.has(t);
      this._connectedPeers.add(t), n && (this._emitIncomingConnection({
        id: e.reqId ?? h(),
        channel: e.channel ?? this._channelName,
        sender: t,
        transportType: "broadcast",
        data: e,
        timestamp: Date.now()
      }), e.type === "announce" && this._channel?.postMessage({
        type: "announce-ack",
        channel: this._channelName,
        sender: this._channelName
      }));
    }
    this._inbound.next(e);
  }
  _announcePresence() {
    this._channel?.postMessage({
      type: "announce",
      channel: this._channelName,
      sender: this._channelName,
      timestamp: Date.now()
    });
  }
  get connectedPeers() {
    return [...this._connectedPeers];
  }
  detach() {
    this._cleanup?.(), this._channel?.close(), this._channel = null, this._connectedPeers.clear(), super.detach();
  }
}, ys = class extends T {
  _url;
  _protocols;
  _ws = null;
  _cleanup = null;
  _pending = [];
  _state = new _();
  _connectedChannels = /* @__PURE__ */ new Set();
  constructor(e, t, n, s = {}) {
    super(e, "websocket", s), this._url = t, this._protocols = n;
  }
  attach() {
    if (this._isAttached) return;
    const e = typeof this._url == "string" ? this._url : this._url.href;
    this._ws = new WebSocket(e, this._protocols), this._state.next("connecting");
    const t = (n) => {
      if (this._ws?.readyState === WebSocket.OPEN) {
        const { transferable: s, ...r } = n;
        this._ws.send(JSON.stringify(r));
      } else this._pending.push(n);
    };
    this._ws.addEventListener("open", () => {
      this._state.next("open"), this._pending.forEach((n) => t(n)), this._pending = [], this._emitIncomingConnection({
        id: h(),
        channel: this._channelName,
        sender: "server",
        transportType: "websocket",
        timestamp: Date.now()
      });
    }), this._cleanup = b(this._ws, (n) => this._handleIncoming(n), (n) => this._inbound.error(n), () => {
      this._state.next("closed"), this._inbound.complete();
    }), this._subscriptions.push(this._outbound.subscribe((n) => t(n))), this._isAttached = !0;
  }
  _handleIncoming(e) {
    if (e?.type === "channel-connect" || e?.type === "peer-connect" || e?.type === "join") {
      const t = e.channel ?? e.room ?? this._channelName;
      this._connectedChannels.has(t) || (this._connectedChannels.add(t), this._emitIncomingConnection({
        id: e.id ?? h(),
        channel: t,
        sender: e.sender ?? e.peerId ?? "remote",
        transportType: "websocket",
        data: e,
        timestamp: Date.now()
      }));
    }
    this._inbound.next(e);
  }
  joinChannel(e) {
    this.send({
      id: h(),
      type: "join",
      channel: e,
      sender: this._channelName,
      timestamp: Date.now()
    });
  }
  leaveChannel(e) {
    this._connectedChannels.delete(e), this.send({
      id: h(),
      type: "leave",
      channel: e,
      sender: this._channelName,
      timestamp: Date.now()
    });
  }
  get connectedChannels() {
    return [...this._connectedChannels];
  }
  detach() {
    this._cleanup?.(), this._ws?.close(), this._ws = null, this._connectedChannels.clear(), super.detach();
  }
  get ws() {
    return this._ws;
  }
  get state() {
    return this._state;
  }
}, ws = class extends T {
  _cleanup = null;
  constructor(e, t = {}) {
    super(e, "chrome-runtime", t);
  }
  attach() {
    if (this._isAttached || typeof chrome > "u" || !chrome.runtime) return;
    const e = y("chrome-runtime");
    this._cleanup = b("chrome-runtime", (t) => this._inbound.next(t), void 0), this._subscriptions.push(this._outbound.subscribe((t) => e(t))), this._isAttached = !0;
  }
  detach() {
    this._cleanup?.(), super.detach();
  }
}, vs = class extends T {
  _tabId;
  _cleanup = null;
  constructor(e, t, n = {}) {
    super(e, "chrome-tabs", n), this._tabId = t;
  }
  attach() {
    if (this._isAttached || typeof chrome > "u" || !chrome.tabs) return;
    const e = (t) => {
      if (this._tabId != null) {
        const { transferable: n, ...s } = t;
        chrome.tabs.sendMessage(this._tabId, s);
      }
    };
    this._cleanup = b("chrome-runtime", (t) => this._inbound.next(t)), this._subscriptions.push(this._outbound.subscribe((t) => e(t))), this._isAttached = !0;
  }
  detach() {
    this._cleanup?.(), super.detach();
  }
  setTabId(e) {
    this._tabId = e;
  }
}, Cs = class extends T {
  _portName;
  _tabId;
  _cleanup = null;
  _port = null;
  constructor(e, t, n, s = {}) {
    super(e, "chrome-port", s), this._portName = t, this._tabId = n;
  }
  attach() {
    if (this._isAttached || typeof chrome > "u" || !chrome.runtime) return;
    this._port = this._tabId != null && chrome.tabs?.connect ? chrome.tabs.connect(this._tabId, { name: this._portName }) : chrome.runtime.connect({ name: this._portName });
    const e = (n) => this._port?.postMessage(n), t = (n) => this._inbound.next(n);
    this._port.onMessage.addListener(t), this._cleanup = () => {
      try {
        this._port?.onMessage.removeListener(t);
      } catch {
      }
      try {
        this._port?.disconnect();
      } catch {
      }
      this._port = null;
    }, this._subscriptions.push(this._outbound.subscribe((n) => e(n))), this._isAttached = !0;
  }
  detach() {
    this._cleanup?.(), super.detach();
  }
}, xs = class extends T {
  _externalId;
  _cleanup = null;
  constructor(e, t, n = {}) {
    super(e, "chrome-external", n), this._externalId = t;
  }
  attach() {
    if (this._isAttached || typeof chrome > "u" || !chrome.runtime) return;
    const e = (n) => chrome.runtime.sendMessage(this._externalId, n), t = (n) => (this._inbound.next(n), !1);
    chrome.runtime.onMessageExternal?.addListener?.(t), this._cleanup = () => chrome.runtime.onMessageExternal?.removeListener?.(t), this._subscriptions.push(this._outbound.subscribe((n) => e(n))), this._isAttached = !0;
  }
  detach() {
    this._cleanup?.(), super.detach();
  }
}, ks = class extends T {
  _isHost;
  _cleanup = null;
  constructor(e, t = !1, n = {}) {
    super(e, "service-worker", n), this._isHost = t;
  }
  attach() {
    if (this._isAttached) return;
    const e = this._isHost ? "service-worker-host" : "service-worker-client", t = y(e);
    this._cleanup = b(e, (n) => this._inbound.next(n)), this._subscriptions.push(this._outbound.subscribe((n) => t(n, n.transferable))), this._isAttached = !0;
  }
  detach() {
    this._cleanup?.(), super.detach();
  }
}, Ss = class extends T {
  _cleanup = null;
  constructor(e, t = {}) {
    super(e, "self", t);
  }
  attach() {
    if (this._isAttached) return;
    const e = y("self");
    this._cleanup = b("self", (t) => this._handleIncoming(t)), this._subscriptions.push(this._outbound.subscribe((t) => e(t, t.transferable))), this._isAttached = !0;
  }
  _handleIncoming(e) {
    (e?.type === "createChannel" || e?.type === "connectChannel") && this._emitIncomingConnection({
      id: e.reqId ?? h(),
      channel: e.channel,
      sender: e.sender ?? "unknown",
      transportType: "self",
      port: e.messagePort ?? e.port,
      data: e,
      timestamp: Date.now()
    }), this._inbound.next(e);
  }
  notifyChannelCreated(e, t, n) {
    postMessage({
      type: "channelCreated",
      channel: e,
      sender: t,
      reqId: n,
      timestamp: Date.now()
    });
  }
  detach() {
    this._cleanup?.(), super.detach();
  }
}, xi = {
  worker: (e, t, n) => new ms(e, t, n),
  messagePort: (e, t, n) => new gs(e, t, n),
  broadcast: (e, t, n) => new bs(e, t, n),
  websocket: (e, t, n, s) => new ys(e, t, n, s),
  chromeRuntime: (e, t) => new ws(e, t),
  chromeTabs: (e, t, n) => new vs(e, t, n),
  chromePort: (e, t, n, s) => new Cs(e, t, n, s),
  chromeExternal: (e, t, n) => new xs(e, t, n),
  serviceWorker: (e, t, n) => new ks(e, t, n),
  self: (e, t) => new Ss(e, t)
};
function ki(e) {
  const t = [], n = new _({ bufferSize: 100 });
  for (const s of e) s.subscribeIncoming((r) => {
    t.push(r), n.next(r);
  });
  return {
    subscribe: (s) => n.subscribe(s),
    getConnections: () => [...t]
  };
}
var Es = "uniform_channels", Is = 1, p = {
  MESSAGES: "messages",
  MAILBOX: "mailbox",
  PENDING: "pending",
  EXCHANGE: "exchange",
  TRANSACTIONS: "transactions"
}, Ts = class {
  _db = null;
  _isOpen = !1;
  _openPromise = null;
  _channelName;
  _messageUpdates = new _();
  _exchangeUpdates = new _();
  constructor(e) {
    this._channelName = e;
  }
  async open() {
    return this._db && this._isOpen ? this._db : this._openPromise ? this._openPromise : (this._openPromise = new Promise((e, t) => {
      const n = indexedDB.open(Es, Is);
      n.onerror = () => {
        this._openPromise = null, t(/* @__PURE__ */ new Error("Failed to open IndexedDB"));
      }, n.onsuccess = () => {
        this._db = n.result, this._isOpen = !0, this._openPromise = null, e(this._db);
      }, n.onupgradeneeded = (s) => {
        const r = s.target.result;
        this._createStores(r);
      };
    }), this._openPromise);
  }
  close() {
    this._db && (this._db.close(), this._db = null, this._isOpen = !1);
  }
  _createStores(e) {
    if (!e.objectStoreNames.contains(p.MESSAGES)) {
      const t = e.createObjectStore(p.MESSAGES, { keyPath: "id" });
      t.createIndex("channel", "channel", { unique: !1 }), t.createIndex("status", "status", { unique: !1 }), t.createIndex("recipient", "recipient", { unique: !1 }), t.createIndex("createdAt", "createdAt", { unique: !1 }), t.createIndex("channel_status", ["channel", "status"], { unique: !1 });
    }
    if (!e.objectStoreNames.contains(p.MAILBOX)) {
      const t = e.createObjectStore(p.MAILBOX, { keyPath: "id" });
      t.createIndex("channel", "channel", { unique: !1 }), t.createIndex("priority", "priority", { unique: !1 }), t.createIndex("expiresAt", "expiresAt", { unique: !1 });
    }
    if (!e.objectStoreNames.contains(p.PENDING)) {
      const t = e.createObjectStore(p.PENDING, { keyPath: "id" });
      t.createIndex("channel", "channel", { unique: !1 }), t.createIndex("createdAt", "createdAt", { unique: !1 });
    }
    if (!e.objectStoreNames.contains(p.EXCHANGE)) {
      const t = e.createObjectStore(p.EXCHANGE, { keyPath: "id" });
      t.createIndex("key", "key", { unique: !0 }), t.createIndex("owner", "owner", { unique: !1 });
    }
    e.objectStoreNames.contains(p.TRANSACTIONS) || e.createObjectStore(p.TRANSACTIONS, { keyPath: "id" }).createIndex("createdAt", "createdAt", { unique: !1 });
  }
  async defer(e, t = {}) {
    const n = await this.open(), s = {
      id: h(),
      channel: e.channel,
      sender: e.sender ?? this._channelName,
      recipient: e.channel,
      type: e.type,
      payload: e.payload,
      status: "pending",
      priority: t.priority ?? 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      expiresAt: t.expiresIn ? Date.now() + t.expiresIn : null,
      retryCount: 0,
      maxRetries: t.maxRetries ?? 3,
      metadata: t.metadata
    };
    return new Promise((r, i) => {
      const o = n.transaction([p.MESSAGES, p.MAILBOX], "readwrite"), a = o.objectStore(p.MESSAGES), c = o.objectStore(p.MAILBOX);
      a.add(s), c.add(s), o.oncomplete = () => {
        this._messageUpdates.next(s), r(s.id);
      }, o.onerror = () => i(/* @__PURE__ */ new Error("Failed to defer message"));
    });
  }
  async getDeferredMessages(e, t = {}) {
    const n = await this.open();
    return new Promise((s, r) => {
      const i = n.transaction(p.MESSAGES, "readonly").objectStore(p.MESSAGES), o = t.status ? i.index("channel_status") : i.index("channel"), a = t.status ? IDBKeyRange.only([e, t.status]) : IDBKeyRange.only(e), c = o.getAll(a, t.limit);
      c.onsuccess = () => {
        let l = c.result;
        t.offset && (l = l.slice(t.offset)), s(l);
      }, c.onerror = () => r(/* @__PURE__ */ new Error("Failed to get deferred messages"));
    });
  }
  async processNextPending(e) {
    const t = await this.open();
    return new Promise((n, s) => {
      const r = t.transaction(p.MESSAGES, "readwrite").objectStore(p.MESSAGES).index("channel_status").openCursor(IDBKeyRange.only([e, "pending"]));
      r.onsuccess = () => {
        const i = r.result;
        if (i) {
          const o = i.value;
          o.status = "processing", o.updatedAt = Date.now(), i.update(o), this._messageUpdates.next(o), n(o);
        } else n(null);
      }, r.onerror = () => s(/* @__PURE__ */ new Error("Failed to process pending message"));
    });
  }
  async markDelivered(e) {
    await this._updateMessageStatus(e, "delivered");
  }
  async markFailed(e) {
    const t = await this.open();
    return new Promise((n, s) => {
      const r = t.transaction(p.MESSAGES, "readwrite").objectStore(p.MESSAGES), i = r.get(e);
      i.onsuccess = () => {
        const o = i.result;
        if (!o) {
          n(!1);
          return;
        }
        o.retryCount++, o.updatedAt = Date.now(), o.retryCount < o.maxRetries ? o.status = "pending" : o.status = "failed", r.put(o), this._messageUpdates.next(o), n(o.status === "pending");
      }, i.onerror = () => s(/* @__PURE__ */ new Error("Failed to mark message as failed"));
    });
  }
  async _updateMessageStatus(e, t) {
    const n = await this.open();
    return new Promise((s, r) => {
      const i = n.transaction(p.MESSAGES, "readwrite").objectStore(p.MESSAGES), o = i.get(e);
      o.onsuccess = () => {
        const a = o.result;
        a && (a.status = t, a.updatedAt = Date.now(), i.put(a), this._messageUpdates.next(a)), s();
      }, o.onerror = () => r(/* @__PURE__ */ new Error("Failed to update message status"));
    });
  }
  async getMailbox(e, t = {}) {
    const n = await this.open();
    return new Promise((s, r) => {
      const i = n.transaction(p.MAILBOX, "readonly").objectStore(p.MAILBOX).index("channel").getAll(IDBKeyRange.only(e), t.limit);
      i.onsuccess = () => {
        let o = i.result;
        t.sortBy === "priority" ? o.sort((a, c) => c.priority - a.priority) : o.sort((a, c) => c.createdAt - a.createdAt), s(o);
      }, i.onerror = () => r(/* @__PURE__ */ new Error("Failed to get mailbox"));
    });
  }
  async getMailboxStats(e) {
    const t = await this.getDeferredMessages(e), n = {
      total: t.length,
      pending: 0,
      processing: 0,
      delivered: 0,
      failed: 0,
      expired: 0
    }, s = Date.now();
    for (const r of t) r.expiresAt && r.expiresAt < s ? n.expired++ : n[r.status]++;
    return n;
  }
  async clearMailbox(e) {
    const t = await this.open();
    return new Promise((n, s) => {
      const r = t.transaction(p.MAILBOX, "readwrite"), i = r.objectStore(p.MAILBOX).index("channel");
      let o = 0;
      const a = i.openCursor(IDBKeyRange.only(e));
      a.onsuccess = () => {
        const c = a.result;
        c && (c.delete(), o++, c.continue());
      }, r.oncomplete = () => n(o), r.onerror = () => s(/* @__PURE__ */ new Error("Failed to clear mailbox"));
    });
  }
  async registerPending(e) {
    const t = await this.open(), n = {
      id: h(),
      channel: this._channelName,
      type: e.type,
      data: e.data,
      metadata: e.metadata,
      createdAt: Date.now(),
      status: "pending"
    };
    return new Promise((s, r) => {
      const i = t.transaction(p.PENDING, "readwrite");
      i.objectStore(p.PENDING).add(n), i.oncomplete = () => s(n.id), i.onerror = () => r(/* @__PURE__ */ new Error("Failed to register pending operation"));
    });
  }
  async getPendingOperations() {
    const e = await this.open();
    return new Promise((t, n) => {
      const s = e.transaction(p.PENDING, "readonly").objectStore(p.PENDING).index("channel").getAll(IDBKeyRange.only(this._channelName));
      s.onsuccess = () => t(s.result), s.onerror = () => n(/* @__PURE__ */ new Error("Failed to get pending operations"));
    });
  }
  async completePending(e) {
    const t = await this.open();
    return new Promise((n, s) => {
      const r = t.transaction(p.PENDING, "readwrite");
      r.objectStore(p.PENDING).delete(e), r.oncomplete = () => n(), r.onerror = () => s(/* @__PURE__ */ new Error("Failed to complete pending operation"));
    });
  }
  async awaitPending(e, t = {}) {
    const n = t.timeout ?? 3e4, s = t.pollInterval ?? 100, r = Date.now();
    for (; Date.now() - r < n; ) {
      const i = await this._getPendingById(e);
      if (!i) return null;
      if (i.status === "completed")
        return await this.completePending(e), i.result;
      await new Promise((o) => setTimeout(o, s));
    }
    throw new Error(`Pending operation ${e} timed out`);
  }
  async _getPendingById(e) {
    const t = await this.open();
    return new Promise((n, s) => {
      const r = t.transaction(p.PENDING, "readonly").objectStore(p.PENDING).get(e);
      r.onsuccess = () => n(r.result ?? null), r.onerror = () => s(/* @__PURE__ */ new Error("Failed to get pending operation"));
    });
  }
  async exchangePut(e, t, n = {}) {
    const s = await this.open(), r = {
      id: h(),
      key: e,
      value: t,
      owner: this._channelName,
      sharedWith: n.sharedWith ?? ["*"],
      version: 1,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    return new Promise((i, o) => {
      const a = s.transaction(p.EXCHANGE, "readwrite"), c = a.objectStore(p.EXCHANGE), l = c.index("key").get(e);
      l.onsuccess = () => {
        const u = l.result;
        u && (r.id = u.id, r.version = u.version + 1, r.createdAt = u.createdAt), c.put(r);
      }, a.oncomplete = () => {
        this._exchangeUpdates.next(r), i(r.id);
      }, a.onerror = () => o(/* @__PURE__ */ new Error("Failed to put exchange data"));
    });
  }
  async exchangeGet(e) {
    const t = await this.open();
    return new Promise((n, s) => {
      const r = t.transaction(p.EXCHANGE, "readonly").objectStore(p.EXCHANGE).index("key").get(e);
      r.onsuccess = () => {
        const i = r.result;
        if (!i) {
          n(null);
          return;
        }
        if (!this._canAccessExchange(i)) {
          n(null);
          return;
        }
        n(i.value);
      }, r.onerror = () => s(/* @__PURE__ */ new Error("Failed to get exchange data"));
    });
  }
  async exchangeDelete(e) {
    const t = await this.open();
    return new Promise((n, s) => {
      const r = t.transaction(p.EXCHANGE, "readwrite"), i = r.objectStore(p.EXCHANGE), o = i.index("key").get(e);
      o.onsuccess = () => {
        const a = o.result;
        if (!a) {
          n(!1);
          return;
        }
        if (a.owner !== this._channelName) {
          n(!1);
          return;
        }
        i.delete(a.id);
      }, r.oncomplete = () => n(!0), r.onerror = () => s(/* @__PURE__ */ new Error("Failed to delete exchange data"));
    });
  }
  async exchangeLock(e, t = {}) {
    const n = await this.open(), s = t.timeout ?? 3e4;
    return new Promise((r, i) => {
      const o = n.transaction(p.EXCHANGE, "readwrite"), a = o.objectStore(p.EXCHANGE), c = a.index("key").get(e);
      c.onsuccess = () => {
        const l = c.result;
        if (!l) {
          r(!1);
          return;
        }
        if (l.lock && l.lock.holder !== this._channelName && l.lock.expiresAt > Date.now()) {
          r(!1);
          return;
        }
        l.lock = {
          holder: this._channelName,
          acquiredAt: Date.now(),
          expiresAt: Date.now() + s
        }, l.updatedAt = Date.now(), a.put(l);
      }, o.oncomplete = () => r(!0), o.onerror = () => i(/* @__PURE__ */ new Error("Failed to acquire lock"));
    });
  }
  async exchangeUnlock(e) {
    const t = await this.open();
    return new Promise((n, s) => {
      const r = t.transaction(p.EXCHANGE, "readwrite"), i = r.objectStore(p.EXCHANGE), o = i.index("key").get(e);
      o.onsuccess = () => {
        const a = o.result;
        a && a.lock?.holder === this._channelName && (delete a.lock, a.updatedAt = Date.now(), i.put(a));
      }, r.oncomplete = () => n(), r.onerror = () => s(/* @__PURE__ */ new Error("Failed to release lock"));
    });
  }
  _canAccessExchange(e) {
    return e.owner === this._channelName || e.sharedWith.includes("*") ? !0 : e.sharedWith.includes(this._channelName);
  }
  async beginTransaction() {
    return new Ps(this);
  }
  async executeTransaction(e) {
    const t = await this.open(), n = new Set(e.map((s) => s.store));
    return new Promise((s, r) => {
      const i = t.transaction(Array.from(n), "readwrite");
      for (const o of e) {
        const a = i.objectStore(o.store);
        switch (o.type) {
          case "put":
            o.value !== void 0 && a.put(o.value);
            break;
          case "delete":
            o.key !== void 0 && a.delete(o.key);
            break;
          case "update":
            if (o.key !== void 0) {
              const c = a.get(o.key);
              c.onsuccess = () => {
                c.result && o.value && a.put({
                  ...c.result,
                  ...o.value
                });
              };
            }
        }
      }
      i.oncomplete = () => s(), i.onerror = () => r(/* @__PURE__ */ new Error("Transaction failed"));
    });
  }
  onMessageUpdate(e) {
    return this._messageUpdates.subscribe({ next: e });
  }
  onExchangeUpdate(e) {
    return this._exchangeUpdates.subscribe({ next: e });
  }
  async cleanupExpired() {
    const e = await this.open(), t = Date.now();
    return new Promise((n, s) => {
      const r = e.transaction([p.MESSAGES, p.MAILBOX], "readwrite"), i = r.objectStore(p.MESSAGES), o = r.objectStore(p.MAILBOX);
      let a = 0;
      const c = i.openCursor();
      c.onsuccess = () => {
        const u = c.result;
        if (u) {
          const f = u.value;
          f.expiresAt && f.expiresAt < t && (u.delete(), a++), u.continue();
        }
      };
      const l = o.openCursor();
      l.onsuccess = () => {
        const u = l.result;
        if (u) {
          const f = u.value;
          f.expiresAt && f.expiresAt < t && (u.delete(), a++), u.continue();
        }
      }, r.oncomplete = () => n(a), r.onerror = () => s(/* @__PURE__ */ new Error("Failed to cleanup expired"));
    });
  }
}, Ps = class {
  _storage;
  _operations = [];
  _isCommitted = !1;
  _isRolledBack = !1;
  constructor(e) {
    this._storage = e;
  }
  put(e, t) {
    return this._checkState(), this._operations.push({
      id: h(),
      type: "put",
      store: e,
      value: t,
      timestamp: Date.now()
    }), this;
  }
  delete(e, t) {
    return this._checkState(), this._operations.push({
      id: h(),
      type: "delete",
      store: e,
      key: t,
      timestamp: Date.now()
    }), this;
  }
  update(e, t, n) {
    return this._checkState(), this._operations.push({
      id: h(),
      type: "update",
      store: e,
      key: t,
      value: n,
      timestamp: Date.now()
    }), this;
  }
  async commit() {
    if (this._checkState(), this._operations.length === 0) {
      this._isCommitted = !0;
      return;
    }
    await this._storage.executeTransaction(this._operations), this._isCommitted = !0;
  }
  rollback() {
    this._operations = [], this._isRolledBack = !0;
  }
  get operationCount() {
    return this._operations.length;
  }
  _checkState() {
    if (this._isCommitted) throw new Error("Transaction already committed");
    if (this._isRolledBack) throw new Error("Transaction already rolled back");
  }
}, ee = /* @__PURE__ */ new Map();
function Ht(e) {
  return ee.has(e) || ee.set(e, new Ts(e)), ee.get(e);
}
function Si() {
  for (const e of ee.values()) e.close();
  ee.clear();
}
var at = Lt(), Ms = at.length > 0 ? new URL("../transport/Worker.ts", at) : "", Vt = class {
  _channel;
  _context;
  _options;
  _connection;
  _storage;
  constructor(e, t, n = {}) {
    this._channel = e, this._context = t, this._options = n, this._connection = Gt(e), this._storage = Ht(e);
  }
  async request(e, t, n, s = {}) {
    let r = typeof e == "string" ? [e] : e, i = t, o = n;
    return Array.isArray(t) && Kt(e) && (s = n, o = t, i = e, r = []), this._context.getHost()?.request(r, i, o, s, this._channel);
  }
  async doImportModule(e, t = {}) {
    return this.request([], d.IMPORT, [e], t);
  }
  async deferMessage(e, t = {}) {
    return this._storage.defer({
      channel: this._channel,
      sender: this._context.hostName,
      type: "request",
      payload: e
    }, t);
  }
  async getPendingMessages() {
    return this._storage.getDeferredMessages(this._channel, { status: "pending" });
  }
  get connection() {
    return this._connection;
  }
  get channelName() {
    return this._channel;
  }
  get context() {
    return this._context;
  }
}, N = class {
  _channel;
  _context;
  _options;
  _connection;
  _unified;
  get _forResolves() {
    return this._unified.__getPrivate("_pending");
  }
  get _subscriptions() {
    return this._unified.__getPrivate("_subscriptions");
  }
  get _broadcasts() {
    return this._unified.__getPrivate("_transports");
  }
  constructor(e, t, n = {}) {
    this._channel = e, this._context = t, this._options = n, this._connection = Ve().getOrCreate(e, "internal", n), this._unified = new Nt({
      name: e,
      autoListen: !1,
      timeout: n?.timeout
    });
  }
  createRemoteChannel(e, t = {}, n) {
    const s = As(n ?? this._context.$createOrUseExistingRemote(e, t, n ?? null)?.messageChannel?.port1), r = Jt(s?.target ?? s);
    return this._unified.listen(s?.target, { targetChannel: e }), s && (this._broadcasts?.set?.(e, s), r === "self" && typeof postMessage > "u" || this._unified.connect(s, { targetChannel: e }), this._context.$registerConnection({
      localChannel: this._channel,
      remoteChannel: e,
      sender: this._channel,
      direction: "outgoing",
      transportType: r
    }), this.notifyChannel(e, {
      contextId: this._context.id,
      contextName: this._context.hostName
    }, "connect")), new Vt(e, this._context, t);
  }
  getChannel() {
    return this._channel;
  }
  get connection() {
    return this._connection;
  }
  request(e, t, n, s = {}, r = "worker") {
    let i = typeof e == "string" ? [e] : e, o = n;
    return Array.isArray(t) && Kt(e) && (r = s, s = n, o = t, t = e, i = []), this._unified.invoke(r, t, i ?? [], Array.isArray(o) ? o : [o]);
  }
  resolveResponse(e, t) {
    this._forResolves.get(e)?.resolve?.(t);
    const n = this._forResolves.get(e)?.promise;
    return this._forResolves.delete(e), n;
  }
  async handleAndResponse(e, t, n) {
  }
  notifyChannel(e, t = {}, n = "notify") {
    return this._unified.notify(e, {
      ...t,
      from: this._channel,
      to: e
    }, n);
  }
  getConnectedChannels() {
    return this._unified.connectedChannels;
  }
  close() {
    this._subscriptions.forEach((e) => e.unsubscribe()), this._forResolves.clear(), this._broadcasts?.values?.()?.forEach((e) => e.close?.()), this._broadcasts?.clear?.(), this._unified.close();
  }
  get unified() {
    return this._unified;
  }
}, Qt = class {
  _options;
  _id = h();
  _hostName;
  _host = null;
  _endpoints = /* @__PURE__ */ new Map();
  _unifiedByChannel = /* @__PURE__ */ new Map();
  _unifiedConnectionSubs = /* @__PURE__ */ new Map();
  _remoteChannels = /* @__PURE__ */ new Map();
  _deferredChannels = /* @__PURE__ */ new Map();
  _connectionEvents = new _({ bufferSize: 200 });
  _connectionRegistry = new qt(() => h(), (e) => this._emitConnectionEvent(e));
  _closed = !1;
  _globalSelf = null;
  constructor(e = {}) {
    this._options = e, this._hostName = e.name ?? `ctx-${this._id.slice(0, 8)}`, e.useGlobalSelf !== !1 && (this._globalSelf = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : null);
  }
  initHost(e) {
    if (this._host && !e) return this._host;
    const t = e ?? this._hostName;
    if (this._hostName = t, this._endpoints.has(t))
      return this._host = this._endpoints.get(t).handler, this._host;
    this._host = new N(t, this, this._options.defaultOptions);
    const n = {
      name: t,
      handler: this._host,
      connection: this._host.connection,
      subscriptions: [],
      ready: Promise.resolve(null),
      unified: this._host.unified
    };
    return this._endpoints.set(t, n), this._registerUnifiedChannel(t, this._host.unified), this._host;
  }
  getHost() {
    return this._host ?? this.initHost();
  }
  get hostName() {
    return this._hostName;
  }
  get id() {
    return this._id;
  }
  get onConnection() {
    return this._connectionEvents;
  }
  subscribeConnections(e) {
    return this._connectionEvents.subscribe(e);
  }
  notifyConnections(e = {}, t = {}) {
    let n = 0;
    for (const s of this._endpoints.values()) {
      const r = s.handler.getConnectedChannels();
      for (const i of r) {
        if (t.localChannel && t.localChannel !== s.name || t.remoteChannel && t.remoteChannel !== i) continue;
        const o = this.queryConnections({
          localChannel: s.name,
          remoteChannel: i,
          status: "active"
        })[0];
        t.sender && o?.sender !== t.sender || t.transportType && o?.transportType !== t.transportType || t.channel && t.channel !== s.name && t.channel !== i || s.handler.notifyChannel(i, e, "notify") && n++;
      }
    }
    return n;
  }
  queryConnections(e = {}) {
    return this._connectionRegistry.query(e).map((t) => ({
      ...t,
      contextId: this._id
    }));
  }
  createChannel(e, t = {}) {
    if (this._endpoints.has(e)) return this._endpoints.get(e);
    const n = new N(e, this, {
      ...this._options.defaultOptions,
      ...t
    }), s = {
      name: e,
      handler: n,
      connection: n.connection,
      subscriptions: [],
      ready: Promise.resolve(null),
      unified: n.unified
    };
    return this._endpoints.set(e, s), this._registerUnifiedChannel(e, n.unified), s;
  }
  createChannels(e, t = {}) {
    const n = /* @__PURE__ */ new Map();
    for (const s of e) n.set(s, this.createChannel(s, t));
    return n;
  }
  getChannel(e) {
    return this._endpoints.get(e);
  }
  getOrCreateChannel(e, t = {}) {
    return this._endpoints.get(e) ?? this.createChannel(e, t);
  }
  hasChannel(e) {
    return this._endpoints.has(e);
  }
  getChannelNames() {
    return [...this._endpoints.keys()];
  }
  get size() {
    return this._endpoints.size;
  }
  defer(e, t) {
    this._deferredChannels.set(e, t);
  }
  async initDeferred(e) {
    const t = this._deferredChannels.get(e);
    if (!t) return null;
    const n = await t();
    return this._endpoints.set(e, n), this._deferredChannels.delete(e), n;
  }
  isDeferred(e) {
    return this._deferredChannels.has(e);
  }
  async getChannelAsync(e) {
    return this._endpoints.has(e) ? this._endpoints.get(e) : this._deferredChannels.has(e) ? this.initDeferred(e) : null;
  }
  async addWorker(e, t, n = {}) {
    const s = ct(t);
    if (!s) throw new Error(`Failed to create worker for channel: ${e}`);
    const r = new N(e, this, {
      ...this._options.defaultOptions,
      ...n
    }), i = r.createRemoteChannel(e, n, s), o = {
      name: e,
      handler: r,
      connection: r.connection,
      subscriptions: [],
      transportType: "worker",
      ready: Promise.resolve(i),
      unified: r.unified
    };
    return this._endpoints.set(e, o), this._registerUnifiedChannel(e, r.unified), this._remoteChannels.set(e, {
      channel: e,
      context: this,
      remote: Promise.resolve(i),
      transport: s,
      transportType: "worker"
    }), o;
  }
  async addPort(e, t, n = {}) {
    const s = new N(e, this, {
      ...this._options.defaultOptions,
      ...n
    });
    t.start?.();
    const r = s.createRemoteChannel(e, n, t), i = {
      name: e,
      handler: s,
      connection: s.connection,
      subscriptions: [],
      transportType: "message-port",
      ready: Promise.resolve(r),
      unified: s.unified
    };
    return this._endpoints.set(e, i), this._registerUnifiedChannel(e, s.unified), this._remoteChannels.set(e, {
      channel: e,
      context: this,
      remote: Promise.resolve(r),
      transport: t,
      transportType: "message-port"
    }), i;
  }
  async addBroadcast(e, t, n = {}) {
    const s = new BroadcastChannel(t ?? e), r = new N(e, this, {
      ...this._options.defaultOptions,
      ...n
    }), i = r.createRemoteChannel(e, n, s), o = {
      name: e,
      handler: r,
      connection: r.connection,
      subscriptions: [],
      transportType: "broadcast",
      ready: Promise.resolve(i),
      unified: r.unified
    };
    return this._endpoints.set(e, o), this._registerUnifiedChannel(e, r.unified), this._remoteChannels.set(e, {
      channel: e,
      context: this,
      remote: Promise.resolve(i),
      transport: s,
      transportType: "broadcast"
    }), o;
  }
  addSelfChannel(e, t = {}) {
    const n = new N(e, this, {
      ...this._options.defaultOptions,
      ...t
    }), s = this._globalSelf ?? (typeof self < "u" ? self : null), r = {
      name: e,
      handler: n,
      connection: n.connection,
      subscriptions: [],
      transportType: "self",
      ready: Promise.resolve(s ? n.createRemoteChannel(e, t, s) : null),
      unified: n.unified
    };
    return this._endpoints.set(e, r), this._registerUnifiedChannel(e, n.unified), r;
  }
  async addTransport(e, t) {
    const n = t.options ?? {};
    switch (t.type) {
      case "worker":
        if (!t.worker) throw new Error("Worker required for worker transport");
        return this.addWorker(e, t.worker, n);
      case "message-port":
        if (!t.port) throw new Error("Port required for message-port transport");
        return this.addPort(e, t.port, n);
      case "broadcast":
        const s = typeof t.broadcast == "string" ? t.broadcast : void 0;
        return this.addBroadcast(e, s, n);
      case "self":
        return this.addSelfChannel(e, n);
      default:
        return this.createChannel(e, n);
    }
  }
  createChannelPair(e, t, n = {}) {
    const s = new MessageChannel(), r = new N(e, this, {
      ...this._options.defaultOptions,
      ...n
    }), i = new N(t, this, {
      ...this._options.defaultOptions,
      ...n
    });
    s.port1.start(), s.port2.start();
    const o = Promise.resolve(r.createRemoteChannel(t, n, s.port1)), a = Promise.resolve(i.createRemoteChannel(e, n, s.port2)), c = {
      name: e,
      handler: r,
      connection: r.connection,
      subscriptions: [],
      transportType: "message-port",
      ready: o,
      unified: r.unified
    }, l = {
      name: t,
      handler: i,
      connection: i.connection,
      subscriptions: [],
      transportType: "message-port",
      ready: a,
      unified: i.unified
    };
    return this._endpoints.set(e, c), this._endpoints.set(t, l), this._registerUnifiedChannel(e, r.unified), this._registerUnifiedChannel(t, i.unified), {
      channel1: c,
      channel2: l,
      messageChannel: s
    };
  }
  get globalSelf() {
    return this._globalSelf;
  }
  async connectRemote(e, t = {}, n) {
    return this.initHost(), this._host.createRemoteChannel(e, t, n);
  }
  async importModuleInChannel(e, t, n = {}, s) {
    return (await this.connectRemote(e, n.channelOptions, s))?.doImportModule?.(t, n.importOptions);
  }
  $createOrUseExistingRemote(e, t = {}, n) {
    if (e == null || n) return null;
    if (this._remoteChannels.has(e)) return this._remoteChannels.get(e);
    const s = new MessageChannel(), r = yn(new Promise((o) => {
      const a = ct(Ms);
      a?.addEventListener?.("message", (c) => {
        c.data.type === "channelCreated" && (s.port1?.start?.(), o(new Vt(c.data.channel, this, t)));
      }), a?.postMessage?.({
        type: "createChannel",
        channel: e,
        sender: this._hostName,
        options: t,
        messagePort: s.port2
      }, { transfer: [s.port2] });
    })), i = {
      channel: e,
      context: this,
      messageChannel: s,
      remote: r
    };
    return this._remoteChannels.set(e, i), i;
  }
  $registerConnection(e) {
    return {
      ...this._connectionRegistry.register(e),
      contextId: this._id
    };
  }
  $markNotified(e) {
    const t = this._connectionRegistry.register({
      localChannel: e.localChannel,
      remoteChannel: e.remoteChannel,
      sender: e.sender,
      direction: e.direction,
      transportType: e.transportType
    });
    this._connectionRegistry.markNotified(t, e.payload);
  }
  $observeSignal(e) {
    const t = ((e.payload?.type ?? "notify") === "connect", "incoming");
    this.$markNotified({
      localChannel: e.localChannel,
      remoteChannel: e.remoteChannel,
      sender: e.sender,
      direction: t,
      transportType: e.transportType,
      payload: e.payload
    });
  }
  $forwardUnifiedConnectionEvent(e, t) {
    const n = t.connection.transportType ?? "internal", s = this._connectionRegistry.register({
      localChannel: t.connection.localChannel || e,
      remoteChannel: t.connection.remoteChannel,
      sender: t.connection.sender,
      direction: t.connection.direction,
      transportType: n,
      metadata: t.connection.metadata
    });
    t.type === "notified" ? this._connectionRegistry.markNotified(s, t.payload) : t.type === "disconnected" && this._connectionRegistry.closeByChannel(t.connection.localChannel);
  }
  closeChannel(e) {
    const t = this._endpoints.get(e);
    return t ? (t.subscriptions.forEach((n) => n.unsubscribe()), t.handler.close(), t.transport?.detach(), this._unifiedConnectionSubs.get(e)?.unsubscribe(), this._unifiedConnectionSubs.delete(e), this._unifiedByChannel.delete(e), this._endpoints.delete(e), e === this._hostName && (this._host = null), this._connectionRegistry.closeByChannel(e), !0) : !1;
  }
  close() {
    if (!this._closed) {
      this._closed = !0;
      for (const [e] of this._endpoints) this.closeChannel(e);
      this._remoteChannels.clear(), this._host = null, this._unifiedConnectionSubs.forEach((e) => e.unsubscribe()), this._unifiedConnectionSubs.clear(), this._unifiedByChannel.clear(), this._connectionRegistry.clear(), this._connectionEvents.complete();
    }
  }
  get closed() {
    return this._closed;
  }
  _registerUnifiedChannel(e, t) {
    this._unifiedByChannel.set(e, t), this._unifiedConnectionSubs.get(e)?.unsubscribe();
    const n = t.subscribeConnections((s) => {
      this.$forwardUnifiedConnectionEvent(e, s);
    });
    this._unifiedConnectionSubs.set(e, n);
  }
  _emitConnectionEvent(e) {
    this._connectionEvents.next({
      ...e,
      connection: {
        ...e.connection,
        contextId: this._id
      }
    });
  }
};
function Kt(e) {
  return [...Object.values(d)].includes(e);
}
function As(e) {
  if (!e) return null;
  if (Yt(e)) return e;
  const t = e, n = Jt(t);
  return {
    target: t,
    targetChannel: "unknown",
    transportType: n === "internal" ? "self" : n,
    sender: (s, r) => {
      if (typeof WebSocket < "u" && t instanceof WebSocket) {
        t.send(JSON.stringify(s));
        return;
      }
      t.postMessage?.(s, r?.length ? { transfer: r } : void 0);
    },
    postMessage: (s, r) => {
      t.postMessage?.(s, r);
    },
    addEventListener: t.addEventListener?.bind(t),
    removeEventListener: t.removeEventListener?.bind(t),
    start: t.start?.bind(t),
    close: t.close?.bind(t)
  };
}
function Yt(e) {
  return !!e && typeof e == "object" && "target" in e && typeof e.postMessage == "function";
}
function Jt(e) {
  const t = Yt(e) ? e.target : e;
  return t ? t === "chrome-runtime" ? "chrome-runtime" : t === "chrome-tabs" ? "chrome-tabs" : t === "chrome-port" ? "chrome-port" : t === "chrome-external" ? "chrome-external" : typeof MessagePort < "u" && t instanceof MessagePort ? "message-port" : typeof BroadcastChannel < "u" && t instanceof BroadcastChannel ? "broadcast" : typeof Worker < "u" && t instanceof Worker ? "worker" : typeof WebSocket < "u" && t instanceof WebSocket ? "websocket" : typeof chrome < "u" && typeof t == "object" && t && typeof t.postMessage == "function" && t.onMessage?.addListener ? "chrome-port" : typeof self < "u" && t === self ? "self" : "internal" : "internal";
}
function ct(e) {
  if (e instanceof Worker) return e;
  if (e instanceof URL) return new Worker(e.href, { type: "module" });
  if (typeof e == "function") try {
    return new e({ type: "module" });
  } catch {
    return e({ type: "module" });
  }
  return typeof e == "string" ? e.startsWith("/") ? new Worker(R(e.replace(/^\//, "./")), { type: "module" }) : URL.canParse(e) || e.startsWith("./") ? new Worker(R(e), { type: "module" }) : new Worker(URL.createObjectURL(new Blob([e], { type: "application/javascript" })), { type: "module" }) : e instanceof Blob || e instanceof File ? new Worker(URL.createObjectURL(e), { type: "module" }) : e ?? (typeof self < "u" ? self : null);
}
var D = /* @__PURE__ */ new Map(), ue = null;
function L() {
  return ue || (ue = new Qt({
    name: "$default$",
    useGlobalSelf: !0
  }), D.set("$default$", ue)), ue;
}
function oe(e = {}) {
  const t = new Qt(e);
  return e.name && D.set(e.name, t), t;
}
function Rs(e, t = {}) {
  return D.has(e) ? D.get(e) : oe({
    ...t,
    name: e
  });
}
function Ei(e) {
  return D.get(e);
}
function Ii(e) {
  const t = D.get(e);
  return t ? (t.close(), D.delete(e)) : !1;
}
function Ti() {
  return [...D.keys()];
}
function qs(e, t = {}) {
  const n = oe(t);
  return {
    context: n,
    channels: n.createChannels(e)
  };
}
async function Ns(e, t, n = {}) {
  const s = oe(n.contextOptions);
  return {
    context: s,
    module: await s.importModuleInChannel(e, t, {
      channelOptions: n.channelOptions,
      importOptions: n.importOptions
    })
  };
}
async function Pi(e, t, n = {}) {
  return L().addWorker(e, t, n);
}
async function Mi(e, t, n = {}) {
  return L().addPort(e, t, n);
}
async function Ai(e, t, n = {}) {
  return L().addBroadcast(e, t, n);
}
function Ri(e, t = {}) {
  return L().addSelfChannel(e, t);
}
function qi(e, t) {
  L().defer(e, t);
}
async function Ni(e) {
  return L().initDeferred(e);
}
async function Oi(e) {
  return L().getChannelAsync(e);
}
function Di(e, t, n = {}) {
  return L().createChannelPair(e, t, n);
}
var P = class {
  _subs = /* @__PURE__ */ new Set();
  _listening = !1;
  _cleanup = null;
  subscribe(e) {
    const t = typeof e == "function" ? { next: e } : e, n = this._subs.size === 0;
    return this._subs.add(t), n && !this._listening && this._activate(), {
      closed: !1,
      unsubscribe: () => {
        this._subs.delete(t), this._subs.size === 0 && this._listening && this._deactivate();
      }
    };
  }
  _deactivate() {
    this._cleanup?.(), this._cleanup = null, this._listening = !1;
  }
  _dispatch(e) {
    for (const t of this._subs) try {
      t.next?.(e);
    } catch (n) {
      t.error?.(n);
    }
  }
  _error(e) {
    for (const t of this._subs) t.error?.(e);
  }
  _complete() {
    for (const e of this._subs) e.complete?.();
    this._subs.clear(), this._deactivate();
  }
  close() {
    this._complete();
  }
  get subscriberCount() {
    return this._subs.size;
  }
  get isListening() {
    return this._listening;
  }
}, lt = class extends P {
  _worker;
  _send;
  constructor(e) {
    super(), this._worker = e, this._send = y(this._worker);
  }
  next(e, t) {
    this._send(e, t);
  }
  _activate() {
    this._listening || (this._cleanup = b(this._worker, (e) => this._dispatch(e), (e) => this._error(e)), this._listening = !0);
  }
  terminate() {
    this._worker.terminate(), this._complete();
  }
  get worker() {
    return this._worker;
  }
}, Re = class extends P {
  _port;
  _send;
  constructor(e) {
    super(), this._port = e, this._send = y(this._port);
  }
  next(e, t) {
    this._send(e, t);
  }
  _activate() {
    this._listening || (this._cleanup = b(this._port, (e) => this._dispatch(e)), this._listening = !0);
  }
  get port() {
    return this._port;
  }
}, Os = class extends P {
  _name;
  _channel;
  _send;
  constructor(e) {
    super(), this._name = e, this._channel = new BroadcastChannel(e), this._send = y(this._channel);
  }
  next(e) {
    this._send(e);
  }
  _activate() {
    this._listening || (this._cleanup = b(this._channel, (e) => {
      e?.sender !== this._name && this._dispatch(e);
    }), this._listening = !0);
  }
  close() {
    this._channel.close(), super.close();
  }
}, Ds = class extends P {
  _url;
  _protocols;
  _ws = null;
  _pending = [];
  _state = new _();
  constructor(e, t) {
    super(), this._url = e, this._protocols = t;
  }
  connect() {
    if (this._ws) return;
    const e = typeof this._url == "string" ? this._url : this._url.href;
    this._ws = new WebSocket(e, this._protocols), this._state.next("connecting"), this._ws.addEventListener("open", () => {
      this._state.next("open"), this._pending.forEach((t) => this.next(t)), this._pending = [];
    }), this._cleanup = b(this._ws, (t) => this._dispatch(t), (t) => this._error(t), () => {
      this._state.next("closed"), this._complete();
    }), this._listening = !0;
  }
  next(e) {
    if (!this._ws || this._ws.readyState !== WebSocket.OPEN) {
      this._pending.push(e);
      return;
    }
    const { transferable: t, ...n } = e;
    this._ws.send(JSON.stringify(n));
  }
  _activate() {
    this._ws || this.connect();
  }
  close(e, t) {
    this._state.next("closing"), this._ws?.close(e, t), this._ws = null, super.close();
  }
  get state() {
    return this._state;
  }
  get isOpen() {
    return this._ws?.readyState === WebSocket.OPEN;
  }
}, Ls = class extends P {
  _send = y("chrome-runtime");
  next(e) {
    this._send(e);
  }
  _activate() {
    this._listening || (this._cleanup = b("chrome-runtime", (e) => this._dispatch(e)), this._listening = !0);
  }
}, Bs = class extends P {
  _tabId;
  constructor(e) {
    super(), this._tabId = e;
  }
  setTabId(e) {
    this._tabId = e;
  }
  next(e) {
    if (this._tabId == null || typeof chrome > "u" || !chrome.tabs) return;
    const { transferable: t, ...n } = e;
    chrome.tabs.sendMessage(this._tabId, n);
  }
  _activate() {
    this._listening || (this._cleanup = b("chrome-tabs", (e) => this._dispatch(e), void 0, void 0, { tabId: this._tabId }), this._listening = !0);
  }
}, Ws = class extends P {
  _portName;
  _tabId;
  _send;
  constructor(e, t) {
    super(), this._portName = e, this._tabId = t, this._send = y("chrome-port", {
      portName: e,
      tabId: t
    });
  }
  next(e) {
    this._send(e);
  }
  _activate() {
    this._listening || (this._cleanup = b("chrome-port", (e) => this._dispatch(e), void 0, void 0, {
      portName: this._portName,
      tabId: this._tabId
    }), this._listening = !0);
  }
}, $s = class extends P {
  _send = y("service-worker-client");
  next(e, t) {
    this._send(e, t);
  }
  _activate() {
    this._listening || (this._cleanup = b("service-worker-client", (e) => this._dispatch(e)), this._listening = !0);
  }
}, Fs = class extends P {
  _send = y("service-worker-host");
  next(e, t) {
    this._send(e, t);
  }
  _activate() {
    this._listening || (this._cleanup = b("service-worker-host", (e) => this._dispatch(e)), this._listening = !0);
  }
}, js = class extends P {
  _send = y("self");
  next(e, t) {
    this._send(e, t);
  }
  _activate() {
    this._listening || (this._cleanup = b("self", (e) => this._dispatch(e)), this._listening = !0);
  }
}, Li = {
  worker: (e) => new lt(e),
  workerFromUrl: (e, t) => new lt(new Worker(typeof e == "string" ? e : e.href, {
    type: "module",
    ...t
  })),
  messagePort: (e) => new Re(e),
  messageChannel: () => {
    const e = new MessageChannel();
    return {
      port1: new Re(e.port1),
      port2: new Re(e.port2)
    };
  },
  broadcast: (e) => new Os(e),
  websocket: (e, t) => new Ds(e, t),
  chromeRuntime: () => new Ls(),
  chromeTabs: (e) => new Bs(e),
  chromePort: (e, t) => new Ws(e, t),
  serviceWorkerClient: () => new $s(),
  serviceWorkerHost: () => new Fs(),
  self: () => new js()
};
function Bi(e, t) {
  return {
    send: (n, s) => e.next(n, s),
    subscribe: (n) => t.subscribe({ next: n }),
    close: () => {
      e.close(), t.close();
    }
  };
}
var Xt = class {
  _context;
  _config;
  _subscriptions = [];
  _incomingConnections = new _({ bufferSize: 100 });
  _channelCreated = new _({ bufferSize: 100 });
  _channelClosed = new _();
  constructor(e = {}) {
    this._config = {
      name: e.name ?? "worker",
      workerName: e.workerName ?? `worker-${h().slice(0, 8)}`,
      autoAcceptChannels: e.autoAcceptChannels ?? !0,
      allowedChannels: e.allowedChannels ?? [],
      maxChannels: e.maxChannels ?? 100,
      autoConnect: e.autoConnect ?? !0,
      useGlobalSelf: !0,
      defaultOptions: e.defaultOptions ?? {},
      isolatedStorage: e.isolatedStorage ?? !1,
      ...e
    }, this._context = oe({
      name: this._config.name,
      useGlobalSelf: !0,
      defaultOptions: e.defaultOptions
    }), this._setupMessageListener();
  }
  get onConnection() {
    return this._incomingConnections;
  }
  get onChannelCreated() {
    return this._channelCreated;
  }
  get onChannelClosed() {
    return this._channelClosed;
  }
  subscribeConnections(e) {
    return this._incomingConnections.subscribe(e);
  }
  subscribeChannelCreated(e) {
    return this._channelCreated.subscribe(e);
  }
  acceptConnection(e) {
    if (!this._canAcceptChannel(e.channel)) return null;
    const t = this._context.createChannel(e.channel, e.options);
    return e.port && (e.port.start?.(), t.handler.createRemoteChannel(e.sender, e.options, e.port)), this._channelCreated.next({
      channel: e.channel,
      endpoint: t,
      sender: e.sender,
      timestamp: Date.now()
    }), this._postChannelCreated(e.channel, e.sender, e.id), t;
  }
  createChannel(e, t) {
    return this._context.createChannel(e, t);
  }
  getChannel(e) {
    return this._context.getChannel(e);
  }
  hasChannel(e) {
    return this._context.hasChannel(e);
  }
  getChannelNames() {
    return this._context.getChannelNames();
  }
  queryConnections(e = {}) {
    return this._context.queryConnections(e);
  }
  notifyConnections(e = {}, t = {}) {
    return this._context.notifyConnections(e, t);
  }
  closeChannel(e) {
    const t = this._context.closeChannel(e);
    return t && this._channelClosed.next({
      channel: e,
      timestamp: Date.now()
    }), t;
  }
  get context() {
    return this._context;
  }
  get config() {
    return this._config;
  }
  _setupMessageListener() {
    const e = typeof globalThis < "u" ? globalThis : null;
    typeof e?.addEventListener == "function" && e.addEventListener("message", ((t) => {
      this._handleIncomingMessage(t);
    }));
  }
  _handleIncomingMessage(e) {
    const t = e.data;
    if (!(!t || typeof t != "object"))
      switch (t.type) {
        case "createChannel":
          this._handleCreateChannel(t);
          break;
        case "connectChannel":
          this._handleConnectChannel(t);
          break;
        case "addPort":
          this._handleAddPort(t);
          break;
        case "listChannels":
          this._handleListChannels(t);
          break;
        case "closeChannel":
          this._handleCloseChannel(t);
          break;
        case "ping":
          postMessage({
            type: "pong",
            id: t.id,
            timestamp: Date.now()
          });
          break;
        default:
          t.channel && this._context.hasChannel(t.channel) && this._context.getChannel(t.channel)?.handler?.handleAndResponse?.(t.payload, t.reqId);
      }
  }
  _handleCreateChannel(e) {
    const t = {
      id: e.reqId ?? h(),
      channel: e.channel,
      sender: e.sender ?? "unknown",
      type: "channel",
      port: e.messagePort,
      timestamp: Date.now(),
      options: e.options
    };
    this._incomingConnections.next(t), this._config.autoAcceptChannels && this.acceptConnection(t);
  }
  _handleConnectChannel(e) {
    const t = {
      id: e.reqId ?? h(),
      channel: e.channel,
      sender: e.sender ?? "unknown",
      type: e.portType ?? "channel",
      port: e.port,
      timestamp: Date.now(),
      options: e.options
    };
    if (this._incomingConnections.next(t), this._config.autoAcceptChannels && this._canAcceptChannel(e.channel)) {
      const n = this._context.getOrCreateChannel(e.channel, e.options);
      e.port && (e.port.start?.(), n.handler.createRemoteChannel(e.sender, e.options, e.port)), postMessage({
        type: "channelConnected",
        channel: e.channel,
        reqId: e.reqId
      });
    }
  }
  _handleAddPort(e) {
    if (!e.port || !e.channel) return;
    const t = {
      id: e.reqId ?? h(),
      channel: e.channel,
      sender: e.sender ?? "unknown",
      type: "port",
      port: e.port,
      timestamp: Date.now(),
      options: e.options
    };
    this._incomingConnections.next(t), this._config.autoAcceptChannels && this.acceptConnection(t);
  }
  _handleListChannels(e) {
    postMessage({
      type: "channelList",
      channels: this.getChannelNames(),
      reqId: e.reqId
    });
  }
  _handleCloseChannel(e) {
    e.channel && (this.closeChannel(e.channel), postMessage({
      type: "channelClosed",
      channel: e.channel,
      reqId: e.reqId
    }));
  }
  _canAcceptChannel(e) {
    return this._context.size >= this._config.maxChannels ? !1 : this._config.allowedChannels.length > 0 ? this._config.allowedChannels.includes(e) : !0;
  }
  _postChannelCreated(e, t, n) {
    postMessage({
      type: "channelCreated",
      channel: e,
      sender: t,
      reqId: n,
      timestamp: Date.now()
    });
  }
  close() {
    this._subscriptions.forEach((e) => e.unsubscribe()), this._subscriptions = [], this._incomingConnections.complete(), this._channelCreated.complete(), this._channelClosed.complete(), this._context.close();
  }
}, H = null;
function Qe(e) {
  return H || (H = new Xt(e)), H;
}
function Wi(e) {
  return H?.close(), H = new Xt(e), H;
}
function $i(e) {
  return Qe().subscribeConnections(e);
}
function Fi(e) {
  return Qe().subscribeChannelCreated(e);
}
var de = null, fe = null;
function Zt(e) {
  if (!de) {
    de = Vn(e ?? "worker");
    const t = globalThis.self;
    typeof t < "u" && de.listen(t);
  }
  return de;
}
function en(e) {
  if (!fe) {
    fe = ze(e ?? "worker");
    const t = globalThis.self;
    typeof t < "u" && fe.connect(t);
  }
  return fe;
}
function ji(e, t) {
  Zt().expose(e, t);
}
function Ui(e) {
  return Zt().subscribeInvocations(e);
}
function zi(e = "host", t = []) {
  return en().createProxy(e, t);
}
function Gi(e, t = "host") {
  return en().importModule(t, e);
}
var qe = null, pe = () => (qe || (qe = Qe({ name: "worker" })), qe), Hi = new Proxy({}, {
  get(e, t) {
    const n = pe(), s = n?.[t];
    return typeof s == "function" ? s.bind(n) : s;
  },
  has(e, t) {
    return t in pe();
  },
  ownKeys() {
    return Reflect.ownKeys(pe());
  },
  getOwnPropertyDescriptor(e, t) {
    const n = Reflect.getOwnPropertyDescriptor(pe(), t);
    return n ? {
      ...n,
      configurable: !0
    } : void 0;
  }
}), ke = class {
  _subs = /* @__PURE__ */ new Set();
  _listening = !1;
  _cleanup = null;
  subscribe(e) {
    const t = typeof e == "function" ? { next: e } : e, n = this._subs.size === 0;
    return this._subs.add(t), n && !this._listening && this._activate(), {
      closed: !1,
      unsubscribe: () => {
        this._subs.delete(t), this._subs.size === 0 && this._listening && this._deactivate();
      }
    };
  }
  _deactivate() {
    this._cleanup?.(), this._cleanup = null, this._listening = !1;
  }
  _dispatch(e) {
    for (const t of this._subs) try {
      t.next?.(e);
    } catch (n) {
      t.error?.(n);
    }
  }
  close() {
    this._subs.forEach((e) => e.complete?.()), this._subs.clear(), this._deactivate();
  }
}, Ke = class extends ke {
  _handler;
  _options;
  _pending = /* @__PURE__ */ new Map();
  constructor(e, t = {}) {
    super(), this._handler = e, this._options = t;
  }
  send(e) {
    if (typeof chrome > "u" || !chrome.runtime) return;
    const { _sender: t, _tabId: n, _frameId: s, transferable: r, ...i } = e;
    chrome.runtime.sendMessage(i);
  }
  request(e) {
    const t = e.reqId ?? h();
    return new Promise((n, s) => {
      this._pending.set(t, {
        resolve: n,
        reject: s,
        timestamp: Date.now()
      });
      const { _sender: r, _tabId: i, _frameId: o, transferable: a, ...c } = {
        ...e,
        reqId: t
      };
      chrome.runtime.sendMessage(c, (l) => {
        chrome.runtime.lastError ? s(new Error(chrome.runtime.lastError.message)) : n(l), this._pending.delete(t);
      });
    });
  }
  _activate() {
    if (this._listening || typeof chrome > "u" || !chrome.runtime) return;
    const e = (t, n, s) => {
      if (this._options.filterSender && !this._options.filterSender(n) || this._options.filterMessage && !this._options.filterMessage(t)) return !1;
      const r = {
        ...t,
        id: t.id ?? h(),
        _sender: n,
        _tabId: n.tab?.id,
        _frameId: n.frameId
      };
      if (r.type === "response" && r.reqId) {
        const i = this._pending.get(r.reqId);
        i && (i.resolve(r.payload), this._pending.delete(r.reqId));
      }
      if (this._handler) {
        const i = (a) => s(a), o = {
          next: (a) => this._dispatch(a),
          error: () => {
          },
          complete: () => {
          },
          signal: new AbortController().signal,
          active: !0
        };
        return this._handler(r, i, o) instanceof Promise ? !0 : this._options.asyncResponse;
      }
      return this._dispatch(r), !1;
    };
    chrome.runtime.onMessage.addListener(e), this._cleanup = () => chrome.runtime.onMessage.removeListener(e), this._listening = !0;
  }
}, Ye = class extends ke {
  _tabId;
  _options;
  constructor(e, t = {}) {
    super(), this._tabId = e, this._options = t;
  }
  setTabId(e) {
    this._tabId = e;
  }
  send(e) {
    if (typeof chrome > "u" || !chrome.tabs || this._tabId == null) return;
    const { _sender: t, _tabId: n, _frameId: s, transferable: r, ...i } = e;
    chrome.tabs.sendMessage(this._tabId, i);
  }
  _activate() {
    if (this._listening || typeof chrome > "u" || !chrome.runtime) return;
    const e = (t, n) => {
      if (this._tabId != null && n.tab?.id !== this._tabId || this._options.filterSender && !this._options.filterSender(n)) return;
      const s = {
        ...t,
        id: t.id ?? h(),
        _sender: n,
        _tabId: n.tab?.id,
        _frameId: n.frameId
      };
      this._dispatch(s);
    };
    chrome.runtime.onMessage.addListener(e), this._cleanup = () => chrome.runtime.onMessage.removeListener(e), this._listening = !0;
  }
}, Je = class extends ke {
  _portName;
  _tabId;
  _port = null;
  _info = null;
  constructor(e, t) {
    super(), this._portName = e, this._tabId = t;
  }
  connect() {
    typeof chrome > "u" || !chrome.runtime || (this._port = this._tabId != null ? chrome.tabs.connect(this._tabId, { name: this._portName }) : chrome.runtime.connect({ name: this._portName }), this._info = {
      name: this._portName,
      tabId: this._tabId
    }, this._setupListeners());
  }
  send(e) {
    if (!this._port) return;
    const { _sender: t, _tabId: n, _frameId: s, transferable: r, ...i } = e;
    this._port.postMessage(i);
  }
  _setupListeners() {
    this._port && (this._port.onMessage.addListener((e) => this._dispatch({
      ...e,
      id: e.id ?? h()
    })), this._port.onDisconnect.addListener(() => {
      this._subs.forEach((e) => e.complete?.()), this._port = null;
    }));
  }
  _activate() {
    this._port || this.connect(), this._listening = !0;
  }
  _deactivate() {
    this._port?.disconnect(), this._port = null, super._deactivate();
  }
  get portInfo() {
    return this._info;
  }
  get isConnected() {
    return this._port != null;
  }
}, tn = class extends ke {
  _extensionId;
  constructor(e) {
    super(), this._extensionId = e;
  }
  send(e) {
    if (typeof chrome > "u" || !chrome.runtime) return;
    const { _sender: t, _tabId: n, _frameId: s, transferable: r, ...i } = e;
    this._extensionId ? chrome.runtime.sendMessage(this._extensionId, i) : chrome.runtime.sendMessage(i);
  }
  _activate() {
    if (this._listening || typeof chrome > "u" || !chrome.runtime?.onMessageExternal) return;
    const e = (t, n) => {
      this._dispatch({
        ...t,
        id: t.id ?? h(),
        _sender: n
      });
    };
    chrome.runtime.onMessageExternal.addListener(e), this._cleanup = () => chrome.runtime.onMessageExternal.removeListener(e), this._listening = !0;
  }
};
function Vi(e, t) {
  return async (n, s, r) => {
    if (n.type !== "request") {
      r.next(n);
      return;
    }
    const i = n.payload?.action;
    if (i && t[i]) try {
      const o = await t[i](n.payload?.args ?? [], n);
      s({
        id: h(),
        channel: n.sender,
        sender: e,
        reqId: n.reqId,
        type: "response",
        payload: { result: o },
        timestamp: Date.now()
      });
    } catch (o) {
      s({
        id: h(),
        channel: n.sender,
        sender: e,
        reqId: n.reqId,
        type: "response",
        payload: { error: o instanceof Error ? o.message : String(o) },
        timestamp: Date.now()
      });
    }
    else r.next(n);
  };
}
var Qi = {
  runtime: (e, t) => new Ke(e, t),
  tabs: (e, t) => new Ye(e, t),
  port: (e, t) => new Je(e, t),
  external: (e) => new tn(e)
}, Se = class {
  _socket;
  _channelName;
  _options;
  _subs = /* @__PURE__ */ new Set();
  _pending = /* @__PURE__ */ new Map();
  _listening = !1;
  _cleanups = [];
  _events;
  _defaultEvent;
  _state = new _();
  constructor(e, t, n = {}) {
    this._socket = e, this._channelName = t, this._options = n, this._events = n.events ?? ["message", "channel"], this._defaultEvent = n.defaultEvent ?? "message", n.autoConnect !== !1 && this._socket.connect?.();
  }
  send(e, t) {
    const { transferable: n, ack: s, ...r } = e;
    this._socket.emit(t ?? e.event ?? this._defaultEvent, r);
  }
  emit(e, t) {
    this._socket.emit(e, t);
  }
  request(e, t) {
    const n = e.reqId ?? h();
    return new Promise((s, r) => {
      this._pending.set(n, {
        resolve: s,
        reject: r,
        timestamp: Date.now()
      });
      const i = setTimeout(() => {
        this._pending.has(n) && (this._pending.delete(n), r(/* @__PURE__ */ new Error("Request timeout")));
      }, 3e4), { transferable: o, ack: a, ...c } = {
        ...e,
        reqId: n
      };
      this._socket.emit(t ?? this._defaultEvent, c, (l) => {
        clearTimeout(i), this._pending.delete(n), s(l);
      });
    });
  }
  subscribe(e) {
    const t = typeof e == "function" ? { next: e } : e, n = this._subs.size === 0;
    return this._subs.add(t), n && !this._listening && this._activate(), {
      closed: !1,
      unsubscribe: () => {
        this._subs.delete(t), this._subs.size === 0 && this._listening && this._deactivate();
      }
    };
  }
  _activate() {
    if (this._listening) return;
    for (const s of this._events) {
      const r = (i, o) => {
        const a = {
          ...typeof i == "object" ? i : { payload: i },
          id: i?.id ?? h(),
          event: s,
          ack: o
        };
        if (a.type === "response" && a.reqId) {
          const c = this._pending.get(a.reqId);
          c && (c.resolve(a.payload), this._pending.delete(a.reqId));
        }
        for (const c of this._subs) try {
          c.next?.(a);
        } catch (l) {
          c.error?.(l);
        }
      };
      this._socket.on(s, r), this._cleanups.push(() => this._socket.off(s, r));
    }
    const e = () => this._state.next("connected"), t = () => this._state.next("disconnected"), n = (s) => {
      this._state.next("error");
      for (const r of this._subs) r.error?.(s instanceof Error ? s : new Error(String(s)));
    };
    this._socket.on("connect", e), this._socket.on("disconnect", t), this._socket.on("error", n), this._cleanups.push(() => this._socket.off("connect", e), () => this._socket.off("disconnect", t), () => this._socket.off("error", n)), this._listening = !0;
  }
  _deactivate() {
    this._cleanups.forEach((e) => e()), this._cleanups = [], this._listening = !1;
  }
  close() {
    this._subs.forEach((e) => e.complete?.()), this._subs.clear(), this._deactivate(), this._socket.disconnect?.();
  }
  get socket() {
    return this._socket;
  }
  get channelName() {
    return this._channelName;
  }
  get isConnected() {
    return this._socket.connected ?? !1;
  }
  get state() {
    return this._state;
  }
}, Us = class {
  _parent;
  _roomName;
  _subs = /* @__PURE__ */ new Set();
  _parentSub = null;
  constructor(e, t) {
    this._parent = e, this._roomName = t;
  }
  send(e) {
    this._parent.send({
      ...e,
      room: this._roomName
    });
  }
  subscribe(e) {
    const t = typeof e == "function" ? { next: e } : e, n = this._subs.size === 0;
    return this._subs.add(t), n && !this._parentSub && (this._parentSub = this._parent.subscribe({
      next: (s) => {
        if (s.room === this._roomName || s.channel === this._roomName) for (const r of this._subs) try {
          r.next?.(s);
        } catch (i) {
          r.error?.(i);
        }
      },
      error: (s) => {
        for (const r of this._subs) r.error?.(s);
      },
      complete: () => {
        for (const s of this._subs) s.complete?.();
      }
    })), {
      closed: !1,
      unsubscribe: () => {
        this._subs.delete(t), this._subs.size === 0 && (this._parentSub?.unsubscribe(), this._parentSub = null);
      }
    };
  }
  get roomName() {
    return this._roomName;
  }
};
function Ki(e, t) {
  return async (n) => {
    if (n.type !== "request" || !n.ack) return;
    const s = n.payload?.action;
    if (s && t[s]) try {
      const r = await t[s](n.payload?.args ?? [], n);
      n.ack({
        id: h(),
        channel: n.sender,
        sender: e,
        reqId: n.reqId,
        type: "response",
        payload: { result: r },
        timestamp: Date.now()
      });
    } catch (r) {
      n.ack({
        id: h(),
        channel: n.sender,
        sender: e,
        reqId: n.reqId,
        type: "response",
        payload: { error: r instanceof Error ? r.message : String(r) },
        timestamp: Date.now()
      });
    }
  };
}
var Yi = {
  create: (e, t, n) => new Se(e, t, n),
  room: (e, t) => new Us(e, t)
};
function Ji(e, t, n) {
  return new Se(e, t, n);
}
var Ee = class {
  _scriptUrl;
  _channelName;
  _options;
  _worker = null;
  _port = null;
  _subs = /* @__PURE__ */ new Set();
  _pending = /* @__PURE__ */ new Map();
  _listening = !1;
  _cleanup = null;
  _portId = h();
  _state = new _();
  constructor(e, t, n = {}) {
    this._scriptUrl = e, this._channelName = t, this._options = n, n.autoConnect !== !1 && this.connect();
  }
  connect() {
    if (!this._worker)
      try {
        this._worker = new SharedWorker(this._scriptUrl, {
          name: this._options.name,
          credentials: this._options.credentials,
          type: this._options.type
        }), this._port = this._worker.port, this._setupListeners(), this._port.start(), this._state.next("connecting"), this.send({
          id: h(),
          channel: this._channelName,
          sender: this._portId,
          type: "signal",
          payload: {
            action: "connect",
            portId: this._portId
          }
        });
      } catch (e) {
        throw this._state.next("error"), e;
      }
  }
  send(e, t) {
    if (!this._port) return;
    const { transferable: n, ...s } = e;
    this._port.postMessage({
      ...s,
      portId: this._portId
    }, t ?? []);
  }
  request(e) {
    const t = e.reqId ?? h();
    return new Promise((n, s) => {
      const r = setTimeout(() => {
        this._pending.has(t) && (this._pending.delete(t), s(/* @__PURE__ */ new Error("Request timeout")));
      }, 3e4);
      this._pending.set(t, {
        resolve: (i) => {
          clearTimeout(r), n(i);
        },
        reject: (i) => {
          clearTimeout(r), s(i);
        },
        timestamp: Date.now()
      }), this.send({
        ...e,
        reqId: t,
        type: "request"
      });
    });
  }
  broadcast(e, t) {
    this.send({
      ...e,
      broadcast: !0
    }, t);
  }
  subscribe(e) {
    const t = typeof e == "function" ? { next: e } : e;
    return this._subs.add(t), this._listening || this._activate(), {
      closed: !1,
      unsubscribe: () => {
        this._subs.delete(t), this._subs.size === 0 && this._deactivate();
      }
    };
  }
  _setupListeners() {
    if (!this._port) return;
    const e = (n) => {
      const s = n.data;
      if (s.type === "signal" && s.payload?.action === "connected" && this._state.next("connected"), s.type === "response" && s.reqId) {
        const r = this._pending.get(s.reqId);
        r && (this._pending.delete(s.reqId), s.payload?.error ? r.reject(new Error(s.payload.error)) : r.resolve(s.payload?.result ?? s.payload));
      }
      for (const r of this._subs) try {
        r.next?.(s);
      } catch (i) {
        r.error?.(i);
      }
    }, t = (n) => {
      this._state.next("error");
      const s = /* @__PURE__ */ new Error("SharedWorker error");
      for (const r of this._subs) r.error?.(s);
    };
    this._port.addEventListener("message", e), this._port.addEventListener("messageerror", t), this._cleanup = () => {
      this._port?.removeEventListener("message", e), this._port?.removeEventListener("messageerror", t);
    };
  }
  _activate() {
    this._listening = !0;
  }
  _deactivate() {
    this._cleanup?.(), this._cleanup = null, this._listening = !1;
  }
  disconnect() {
    this.send({
      id: h(),
      channel: this._channelName,
      sender: this._portId,
      type: "signal",
      payload: {
        action: "disconnect",
        portId: this._portId
      }
    }), this._deactivate(), this._port?.close(), this._port = null, this._worker = null, this._state.next("disconnected");
  }
  close() {
    this._subs.forEach((e) => e.complete?.()), this._subs.clear(), this.disconnect();
  }
  get port() {
    return this._port;
  }
  get portId() {
    return this._portId;
  }
  get isConnected() {
    return this._state.getValue() === "connected";
  }
  get state() {
    return this._state;
  }
  get channelName() {
    return this._channelName;
  }
}, Xe = class {
  _channelName;
  _ports = /* @__PURE__ */ new Map();
  _subs = /* @__PURE__ */ new Set();
  _state = new _();
  constructor(e) {
    this._channelName = e, this._setupGlobalHandler();
  }
  _setupGlobalHandler() {
    typeof self < "u" && "onconnect" in self && (self.onconnect = (e) => {
      const t = e.ports[0], n = h();
      this._registerPort(n, t);
    }, this._state.next("ready"));
  }
  _registerPort(e, t) {
    const n = {
      id: e,
      connectedAt: Date.now(),
      lastSeen: Date.now()
    };
    t.onmessage = (s) => {
      const r = s.data;
      if (n.lastSeen = Date.now(), r.type === "signal") {
        if (r.payload?.action === "connect") {
          const i = r.payload.portId || e;
          this._ports.delete(e), n.id = i, this._ports.set(i, {
            port: t,
            info: n
          }), t.postMessage({
            id: h(),
            channel: this._channelName,
            sender: "host",
            type: "signal",
            payload: {
              action: "connected",
              portId: i
            }
          });
          return;
        }
        if (r.payload?.action === "disconnect") {
          this._unregisterPort(r.portId ?? e);
          return;
        }
      }
      r.broadcast && this.broadcast(r, r.portId ?? e);
      for (const i of this._subs) try {
        i.next?.({
          ...r,
          portId: r.portId ?? e
        });
      } catch (o) {
        i.error?.(o);
      }
    }, t.onmessageerror = (s) => {
      const r = /* @__PURE__ */ new Error("Port message error");
      for (const i of this._subs) i.error?.(r);
    }, t.start(), this._ports.set(e, {
      port: t,
      info: n
    });
  }
  _unregisterPort(e) {
    const t = this._ports.get(e);
    t && (t.port.close(), this._ports.delete(e));
  }
  send(e, t, n) {
    const s = this._ports.get(e);
    if (!s) return;
    const { transferable: r, ...i } = t;
    s.port.postMessage(i, n ?? []);
  }
  broadcast(e, t) {
    const { transferable: n, ...s } = e;
    for (const [r, i] of this._ports) r !== t && i.port.postMessage({
      ...s,
      broadcast: !0
    });
  }
  respond(e, t, n) {
    !e.portId || !e.reqId || this.send(e.portId, {
      id: h(),
      channel: e.sender,
      sender: this._channelName,
      type: "response",
      reqId: e.reqId,
      payload: { result: t }
    }, n);
  }
  subscribe(e) {
    const t = typeof e == "function" ? { next: e } : e;
    return this._subs.add(t), {
      closed: !1,
      unsubscribe: () => {
        this._subs.delete(t);
      }
    };
  }
  getPorts() {
    const e = /* @__PURE__ */ new Map();
    for (const [t, n] of this._ports) e.set(t, { ...n.info });
    return e;
  }
  get portCount() {
    return this._ports.size;
  }
  get state() {
    return this._state;
  }
  get channelName() {
    return this._channelName;
  }
};
function Xi(e, t, n) {
  return new Ee(e, t, n);
}
function Zi(e) {
  return new Xe(e);
}
var eo = {
  client: (e, t, n) => new Ee(e, t, n),
  host: (e) => new Xe(e)
}, J = null;
async function nn() {
  if (J) return J;
  try {
    const e = await import("./cbor-x-BPk3CpWx.js");
    J = {
      encode: (t) => e.encode(t),
      decode: (t) => e.decode(t)
    };
  } catch {
    J = {
      encode: (e) => new TextEncoder().encode(JSON.stringify(e, zs)),
      decode: (e) => JSON.parse(new TextDecoder().decode(e), Gs)
    };
  }
  return J;
}
function zs(e, t) {
  return ArrayBuffer.isView(t) && !(t instanceof DataView) ? {
    __typedArray: !0,
    type: t.constructor.name,
    data: Array.from(t)
  } : t instanceof ArrayBuffer ? {
    __arrayBuffer: !0,
    data: Array.from(new Uint8Array(t))
  } : t;
}
function Gs(e, t) {
  if (t?.__typedArray) {
    const n = globalThis[t.type];
    return n ? new n(t.data) : t.data;
  }
  return t?.__arrayBuffer ? new Uint8Array(t.data).buffer : t;
}
var sn = 32, Ne = 4, ht = 8, ut = 12, j = 16, _e = 20, Oe = sn, Hs = 1, Vs = 2, Qs = 4, z = class {
  _config;
  _sharedBuffer;
  _int32View;
  _uint8View;
  _maxDataSize;
  constructor(e = 65536, t = {}) {
    this._config = t, typeof e == "number" ? this._sharedBuffer = new SharedArrayBuffer(e) : this._sharedBuffer = e, this._int32View = new Int32Array(this._sharedBuffer), this._uint8View = new Uint8Array(this._sharedBuffer), this._maxDataSize = this._config.maxMessageSize ?? this._sharedBuffer.byteLength - sn;
  }
  async write(e, t = 0) {
    if (e.byteLength > this._maxDataSize) throw new Error(`Message too large: ${e.byteLength} > ${this._maxDataSize}`);
    for (; Atomics.compareExchange(this._int32View, 0, 0, 1) !== 0; ) this._config.useAsyncWait && "waitAsync" in Atomics ? await Atomics.waitAsync(this._int32View, 0, 1, this._config.waitTimeout ?? 100).value : Atomics.wait(this._int32View, 0, 1, this._config.waitTimeout ?? 100);
    try {
      return Atomics.store(this._int32View, ht / 4, e.byteLength), Atomics.store(this._int32View, ut / 4, t), this._uint8View.set(e, Oe), Atomics.add(this._int32View, Ne / 4, 1), Atomics.store(this._int32View, j / 4, 1), Atomics.notify(this._int32View, j / 4), !0;
    } finally {
      Atomics.store(this._int32View, 0, 0), Atomics.notify(this._int32View, 0);
    }
  }
  async read() {
    if (Atomics.load(this._int32View, j / 4) === 0 && (this._config.useAsyncWait && "waitAsync" in Atomics ? await Atomics.waitAsync(this._int32View, j / 4, 0, this._config.waitTimeout ?? 1e3).value : Atomics.wait(this._int32View, j / 4, 0, this._config.waitTimeout ?? 1e3)) === "timed-out")
      return null;
    const e = Atomics.load(this._int32View, ht / 4), t = Atomics.load(this._int32View, ut / 4), n = Atomics.load(this._int32View, Ne / 4);
    if (e <= 0 || e > this._maxDataSize) return null;
    const s = new Uint8Array(e);
    return s.set(this._uint8View.subarray(Oe, Oe + e)), Atomics.store(this._int32View, j / 4, 0), Atomics.add(this._int32View, _e / 4, 1), Atomics.notify(this._int32View, _e / 4), {
      data: s,
      flags: t,
      seq: n
    };
  }
  async waitAck(e) {
    const t = this._config.waitTimeout ?? 5e3, n = Date.now();
    for (; Date.now() - n < t; ) {
      const s = Atomics.load(this._int32View, _e / 4);
      if (s >= e) return !0;
      this._config.useAsyncWait && "waitAsync" in Atomics ? await Atomics.waitAsync(this._int32View, _e / 4, s, 100).value : await new Promise((r) => setTimeout(r, 10));
    }
    return !1;
  }
  get buffer() {
    return this._sharedBuffer;
  }
  get currentSeq() {
    return Atomics.load(this._int32View, Ne / 4);
  }
}, ae = class {
  _channelName;
  _config;
  _sendBuffer;
  _recvBuffer;
  _encoder = null;
  _subs = /* @__PURE__ */ new Set();
  _pending = /* @__PURE__ */ new Map();
  _polling = !1;
  _pollAbort = null;
  _workerId = h();
  _lastSeq = 0;
  _state = new _();
  constructor(e, t, n, s = {}) {
    this._channelName = e, this._config = s, this._sendBuffer = t instanceof z ? t : new z(t, s), this._recvBuffer = n instanceof z ? n : new z(n, s), this._init();
  }
  async _init() {
    this._encoder = await nn(), this._state.next("ready");
  }
  async send(e, t) {
    this._encoder || await this._init();
    const { transferable: n, ...s } = e;
    let r = 0;
    t?.length && (r |= Hs, s._transferMeta = t.map((o, a) => ({
      index: a,
      type: o.constructor.name,
      transferred: o instanceof ArrayBuffer && "transfer" in o
    })));
    const i = this._encoder.encode(s);
    this._config.compression && i.length > 1024 && (r |= Vs), await this._sendBuffer.write(i, r);
  }
  async request(e) {
    const t = e.reqId ?? h();
    return new Promise((n, s) => {
      const r = setTimeout(() => {
        this._pending.delete(t), s(/* @__PURE__ */ new Error("Request timeout"));
      }, this._config.waitTimeout ?? 3e4);
      this._pending.set(t, {
        resolve: (i) => {
          clearTimeout(r), n(i);
        },
        reject: (i) => {
          clearTimeout(r), s(i);
        },
        timestamp: Date.now()
      }), this.send({
        ...e,
        reqId: t,
        type: "request"
      });
    });
  }
  subscribe(e) {
    const t = typeof e == "function" ? { next: e } : e;
    return this._subs.add(t), this._polling || this._startPolling(), {
      closed: !1,
      unsubscribe: () => {
        this._subs.delete(t), this._subs.size === 0 && this._stopPolling();
      }
    };
  }
  async _startPolling() {
    if (!this._polling)
      for (this._polling = !0, this._pollAbort = new AbortController(), this._state.next("polling"); this._polling && !this._pollAbort.signal.aborted; ) try {
        const e = await this._recvBuffer.read();
        if (!e || e.seq <= this._lastSeq) continue;
        this._lastSeq = e.seq;
        const t = this._encoder.decode(e.data);
        if (t.seq = e.seq, t.workerId = t.workerId ?? this._workerId, (e.flags & Qs || t.type === "response") && t.reqId) {
          const n = this._pending.get(t.reqId);
          if (n) {
            this._pending.delete(t.reqId), t.payload?.error ? n.reject(new Error(t.payload.error)) : n.resolve(t.payload?.result ?? t.payload);
            continue;
          }
        }
        for (const n of this._subs) try {
          n.next?.(t);
        } catch (s) {
          n.error?.(s);
        }
      } catch (e) {
        for (const t of this._subs) t.error?.(e);
      }
  }
  _stopPolling() {
    this._polling = !1, this._pollAbort?.abort(), this._pollAbort = null, this._state.next("stopped");
  }
  close() {
    this._subs.forEach((e) => e.complete?.()), this._subs.clear(), this._stopPolling();
  }
  get sendBuffer() {
    return this._sendBuffer.buffer;
  }
  get recvBuffer() {
    return this._recvBuffer.buffer;
  }
  get workerId() {
    return this._workerId;
  }
  get state() {
    return this._state;
  }
  get channelName() {
    return this._channelName;
  }
};
function rn(e, t = {}) {
  const n = t.bufferSize ?? 65536, s = new SharedArrayBuffer(n), r = new SharedArrayBuffer(n);
  return {
    main: new ae(e, s, r, t),
    worker: {
      sendBuffer: r,
      recvBuffer: s
    }
  };
}
function to(e, t, n, s = {}) {
  return new ae(e, t, n, s);
}
var on = class w {
  _buffer;
  _meta;
  _data;
  _slotSize;
  _slotCount;
  _mask;
  static META_SIZE = 16;
  static WRITE_IDX = 0;
  static READ_IDX = 4;
  static OVERFLOW = 8;
  constructor(t = {}) {
    if (t instanceof SharedArrayBuffer)
      this._buffer = t, this._slotCount = 64, this._slotSize = (this._buffer.byteLength - w.META_SIZE) / this._slotCount;
    else {
      this._slotSize = t.slotSize ?? 1024, this._slotCount = t.slotCount ?? 64, this._slotCount = 1 << Math.ceil(Math.log2(this._slotCount));
      const n = w.META_SIZE + this._slotSize * this._slotCount;
      this._buffer = new SharedArrayBuffer(n);
    }
    this._meta = new Int32Array(this._buffer, 0, w.META_SIZE / 4), this._data = new Uint8Array(this._buffer, w.META_SIZE), this._mask = this._slotCount - 1;
  }
  write(t) {
    if (t.byteLength > this._slotSize - 4) return !1;
    const n = Atomics.load(this._meta, w.WRITE_IDX), s = Atomics.load(this._meta, w.READ_IDX);
    if ((n + 1 & this._mask) === (s & this._mask))
      return Atomics.add(this._meta, w.OVERFLOW, 1), !1;
    const r = (n & this._mask) * this._slotSize;
    return new DataView(this._buffer, w.META_SIZE + r).setUint32(0, t.byteLength, !0), this._data.set(t, r + 4), Atomics.store(this._meta, w.WRITE_IDX, n + 1), Atomics.notify(this._meta, w.WRITE_IDX), !0;
  }
  read() {
    const t = Atomics.load(this._meta, w.WRITE_IDX), n = Atomics.load(this._meta, w.READ_IDX);
    if (n === t) return null;
    const s = (n & this._mask) * this._slotSize, r = new DataView(this._buffer, w.META_SIZE + s).getUint32(0, !0);
    if (r === 0 || r > this._slotSize - 4) return null;
    const i = new Uint8Array(r);
    return i.set(this._data.subarray(s + 4, s + 4 + r)), Atomics.store(this._meta, w.READ_IDX, n + 1), i;
  }
  async waitRead(t) {
    const n = Atomics.load(this._meta, w.WRITE_IDX);
    if (Atomics.load(this._meta, w.READ_IDX) < n) return this.read();
    if ("waitAsync" in Atomics) {
      if (await Atomics.waitAsync(this._meta, w.WRITE_IDX, n, t ?? 1e3).value === "ok") return this.read();
    } else
      return await new Promise((s) => setTimeout(s, Math.min(t ?? 1e3, 100))), this.read();
    return null;
  }
  get buffer() {
    return this._buffer;
  }
  get available() {
    return Atomics.load(this._meta, w.WRITE_IDX) - Atomics.load(this._meta, w.READ_IDX) & this._mask;
  }
  get overflow() {
    return Atomics.load(this._meta, w.OVERFLOW);
  }
}, no = {
  create: (e, t, n, s) => new ae(e, t, n, s),
  createPair: (e, t) => rn(e, t),
  createBuffer: (e, t) => new z(e, t),
  createRingBuffer: (e) => new on(e),
  getCBOR: nn
}, Ks = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" },
  { urls: "stun:stun2.l.google.com:19302" }
], Ie = class {
  _channelName;
  _config;
  _pc;
  _channel = null;
  _subs = /* @__PURE__ */ new Set();
  _pending = /* @__PURE__ */ new Map();
  _localId = h();
  _remoteId = null;
  _state = new _();
  _channelState = new _();
  _iceCandidates = [];
  _iceGatheringComplete = !1;
  constructor(e, t = {}) {
    this._channelName = e, this._config = t, this._pc = new RTCPeerConnection({ iceServers: t.iceServers ?? Ks }), this._setupPeerConnection();
  }
  _setupPeerConnection() {
    this._pc.onicecandidate = (e) => {
      e.candidate && (this._iceCandidates.push(e.candidate.toJSON()), this._remoteId && this._config.signaling && this._config.signaling.send(this._remoteId, {
        type: "ice-candidate",
        fromPeerId: this._localId,
        toPeerId: this._remoteId,
        candidate: e.candidate.toJSON()
      }));
    }, this._pc.onicegatheringstatechange = () => {
      this._pc.iceGatheringState === "complete" && (this._iceGatheringComplete = !0);
    }, this._pc.onconnectionstatechange = () => {
      if (this._state.next(this._pc.connectionState), this._pc.connectionState === "failed" || this._pc.connectionState === "disconnected") for (const e of this._subs) e.error?.(/* @__PURE__ */ new Error(`Connection ${this._pc.connectionState}`));
    }, this._pc.ondatachannel = (e) => {
      this._setupDataChannel(e.channel);
    };
  }
  _setupDataChannel(e) {
    this._channel = e, e.binaryType = "arraybuffer", e.onopen = () => {
      this._channelState.next("open");
    }, e.onclose = () => {
      this._channelState.next("closed");
      for (const t of this._subs) t.complete?.();
    }, e.onerror = (t) => {
      const n = /* @__PURE__ */ new Error("DataChannel error");
      for (const s of this._subs) s.error?.(n);
    }, e.onmessage = (t) => {
      let n;
      if (typeof t.data == "string" ? n = JSON.parse(t.data) : n = this._decodeBinary(t.data), n.peerId = this._remoteId ?? void 0, n.dataChannelLabel = e.label, n.type === "response" && n.reqId) {
        const s = this._pending.get(n.reqId);
        if (s) {
          this._pending.delete(n.reqId), n.payload?.error ? s.reject(new Error(n.payload.error)) : s.resolve(n.payload?.result ?? n.payload);
          return;
        }
      }
      for (const s of this._subs) try {
        s.next?.(n);
      } catch (r) {
        s.error?.(r);
      }
    };
  }
  async createOffer(e) {
    this._remoteId = e;
    const t = this._pc.createDataChannel(this._channelName, this._config.dataChannelOptions);
    this._setupDataChannel(t);
    const n = await this._pc.createOffer();
    return await this._pc.setLocalDescription(n), {
      type: "offer",
      fromPeerId: this._localId,
      toPeerId: e,
      sdp: n.sdp
    };
  }
  async handleOffer(e) {
    this._remoteId = e.fromPeerId, await this._pc.setRemoteDescription({
      type: "offer",
      sdp: e.sdp
    });
    const t = await this._pc.createAnswer();
    return await this._pc.setLocalDescription(t), {
      type: "answer",
      fromPeerId: this._localId,
      toPeerId: e.fromPeerId,
      sdp: t.sdp
    };
  }
  async handleAnswer(e) {
    await this._pc.setRemoteDescription({
      type: "answer",
      sdp: e.sdp
    });
  }
  async addIceCandidate(e) {
    e.candidate && await this._pc.addIceCandidate(e.candidate);
  }
  send(e, t) {
    if (!this._channel || this._channel.readyState !== "open") return;
    const { transferable: n, peerId: s, dataChannelLabel: r, ...i } = e;
    t || e.binary ? this._channel.send(this._encodeBinary(i)) : this._channel.send(JSON.stringify(i));
  }
  request(e) {
    const t = e.reqId ?? h();
    return new Promise((n, s) => {
      const r = setTimeout(() => {
        this._pending.delete(t), s(/* @__PURE__ */ new Error("Request timeout"));
      }, this._config.connectionTimeout ?? 3e4);
      this._pending.set(t, {
        resolve: (i) => {
          clearTimeout(r), n(i);
        },
        reject: (i) => {
          clearTimeout(r), s(i);
        },
        timestamp: Date.now()
      }), this.send({
        ...e,
        reqId: t,
        type: "request"
      });
    });
  }
  subscribe(e) {
    const t = typeof e == "function" ? { next: e } : e;
    return this._subs.add(t), {
      closed: !1,
      unsubscribe: () => {
        this._subs.delete(t);
      }
    };
  }
  _encodeBinary(e) {
    const t = JSON.stringify(e);
    return new TextEncoder().encode(t).buffer;
  }
  _decodeBinary(e) {
    const t = new TextDecoder().decode(e);
    return JSON.parse(t);
  }
  close() {
    this._subs.forEach((e) => e.complete?.()), this._subs.clear(), this._remoteId && this._config.signaling && this._config.signaling.send(this._remoteId, {
      type: "disconnect",
      fromPeerId: this._localId,
      toPeerId: this._remoteId
    }), this._channel?.close(), this._pc.close();
  }
  get localId() {
    return this._localId;
  }
  get remoteId() {
    return this._remoteId;
  }
  get connectionState() {
    return this._pc.connectionState;
  }
  get channelState() {
    return this._channel?.readyState ?? null;
  }
  get state() {
    return this._state;
  }
  get channelStateObservable() {
    return this._channelState;
  }
  get iceCandidates() {
    return [...this._iceCandidates];
  }
  get channelName() {
    return this._channelName;
  }
}, Ze = class {
  _channelName;
  _config;
  _peers = /* @__PURE__ */ new Map();
  _localId = h();
  _subs = /* @__PURE__ */ new Set();
  _signalingCleanup = null;
  _peerEvents = new _();
  constructor(e, t = {}) {
    this._channelName = e, this._config = t, this._setupSignaling();
  }
  _setupSignaling() {
    if (!this._config.signaling) return;
    const e = this._config.signaling.onMessage(async (t) => {
      if (t.toPeerId === this._localId)
        switch (t.type) {
          case "offer": {
            const n = await this._getOrCreatePeer(t.fromPeerId).handleOffer(t);
            this._config.signaling.send(t.fromPeerId, n);
            break;
          }
          case "answer": {
            const n = this._peers.get(t.fromPeerId);
            n && await n.handleAnswer(t);
            break;
          }
          case "ice-candidate": {
            const n = this._peers.get(t.fromPeerId);
            n && await n.addIceCandidate(t);
            break;
          }
          case "disconnect":
            this._removePeer(t.fromPeerId);
        }
    });
    typeof e == "function" ? this._signalingCleanup = e : e && "unsubscribe" in e && (this._signalingCleanup = () => e.unsubscribe());
  }
  _getOrCreatePeer(e) {
    let t = this._peers.get(e);
    return t || (t = new Ie(this._channelName, this._config), this._peers.set(e, t), t.state.subscribe({ next: (n) => {
      n === "connected" ? this._peerEvents.next({
        type: "connected",
        peerId: e,
        peer: t
      }) : n === "disconnected" || n === "closed" ? this._peerEvents.next({
        type: "disconnected",
        peerId: e
      }) : n === "failed" && (this._peerEvents.next({
        type: "failed",
        peerId: e
      }), this._removePeer(e));
    } }), t.subscribe({
      next: (n) => {
        for (const s of this._subs) try {
          s.next?.(n);
        } catch (r) {
          s.error?.(r);
        }
      },
      error: (n) => {
        for (const s of this._subs) s.error?.(n);
      }
    })), t;
  }
  _removePeer(e) {
    const t = this._peers.get(e);
    t && (t.close(), this._peers.delete(e), this._peerEvents.next({
      type: "disconnected",
      peerId: e
    }));
  }
  async connect(e) {
    const t = this._getOrCreatePeer(e), n = await t.createOffer(e);
    return this._config.signaling && await this._config.signaling.send(e, n), t;
  }
  send(e, t) {
    this._peers.get(e)?.send(t);
  }
  broadcast(e) {
    for (const t of this._peers.values()) t.send(e);
  }
  request(e, t) {
    const n = this._peers.get(e);
    return n ? n.request(t) : Promise.reject(/* @__PURE__ */ new Error("Peer not found"));
  }
  subscribe(e) {
    const t = typeof e == "function" ? { next: e } : e;
    return this._subs.add(t), {
      closed: !1,
      unsubscribe: () => {
        this._subs.delete(t);
      }
    };
  }
  onPeerEvent(e) {
    return this._peerEvents.subscribe({ next: e });
  }
  getPeers() {
    const e = /* @__PURE__ */ new Map();
    for (const [t, n] of this._peers) e.set(t, {
      id: t,
      connectionState: n.connectionState,
      iceConnectionState: "new",
      dataChannelState: n.channelState ?? "closed"
    });
    return e;
  }
  close() {
    this._signalingCleanup?.(), this._subs.forEach((e) => e.complete?.()), this._subs.clear();
    for (const e of this._peers.values()) e.close();
    this._peers.clear();
  }
  get localId() {
    return this._localId;
  }
  get peerCount() {
    return this._peers.size;
  }
  get channelName() {
    return this._channelName;
  }
};
function an(e) {
  const t = new BroadcastChannel(`rtc-signaling:${e}`), n = /* @__PURE__ */ new Set();
  return t.onmessage = (s) => {
    for (const r of n) r(s.data);
  }, {
    send(s, r) {
      t.postMessage(r);
    },
    onMessage(s) {
      return n.add(s), {
        unsubscribe: () => n.delete(s),
        closed: !1
      };
    },
    close() {
      t.close(), n.clear();
    }
  };
}
var so = {
  createPeer: (e, t) => new Ie(e, t),
  createManager: (e, t) => new Ze(e, t),
  createSignaling: (e) => an(e)
}, F = class {
  _channelName;
  _config;
  _port;
  _subs = /* @__PURE__ */ new Set();
  _pending = /* @__PURE__ */ new Map();
  _listening = !1;
  _cleanup = null;
  _portId = h();
  _state = new _();
  _keepAliveTimer = null;
  constructor(e, t, n = {}) {
    this._channelName = t, this._config = n, this._port = e, this._setupPort(), n.autoStart !== !1 && this.start();
  }
  _setupPort() {
    const e = (n) => {
      const s = n.data;
      if (s.type === "response" && s.reqId) {
        const r = this._pending.get(s.reqId);
        if (r) {
          this._pending.delete(s.reqId), s.payload?.error ? r.reject(new Error(s.payload.error)) : r.resolve(s.payload?.result ?? s.payload);
          return;
        }
      }
      if (s.type === "signal" && s.payload?.action === "ping") {
        this.send({
          id: h(),
          channel: this._channelName,
          sender: this._portId,
          type: "signal",
          payload: { action: "pong" }
        });
        return;
      }
      s.portId = s.portId ?? this._portId;
      for (const r of this._subs) try {
        r.next?.(s);
      } catch (i) {
        r.error?.(i);
      }
    }, t = () => {
      this._state.next("error");
      const n = /* @__PURE__ */ new Error("Port error");
      for (const s of this._subs) s.error?.(n);
    };
    this._port.addEventListener("message", e), this._port.addEventListener("messageerror", t), this._cleanup = () => {
      this._port.removeEventListener("message", e), this._port.removeEventListener("messageerror", t);
    };
  }
  start() {
    this._listening || (this._port.start(), this._listening = !0, this._state.next("ready"), this._config.keepAlive && this._startKeepAlive());
  }
  send(e, t) {
    const { transferable: n, ...s } = e;
    this._port.postMessage({
      ...s,
      portId: this._portId
    }, t ?? []);
  }
  request(e) {
    const t = e.reqId ?? h();
    return new Promise((n, s) => {
      const r = setTimeout(() => {
        this._pending.delete(t), s(/* @__PURE__ */ new Error("Request timeout"));
      }, this._config.timeout ?? 3e4);
      this._pending.set(t, {
        resolve: (i) => {
          clearTimeout(r), n(i);
        },
        reject: (i) => {
          clearTimeout(r), s(i);
        },
        timestamp: Date.now()
      }), this.send({
        ...e,
        reqId: t,
        type: "request"
      });
    });
  }
  subscribe(e) {
    const t = typeof e == "function" ? { next: e } : e;
    return this._subs.add(t), {
      closed: !1,
      unsubscribe: () => {
        this._subs.delete(t);
      }
    };
  }
  _startKeepAlive() {
    this._keepAliveTimer = setInterval(() => {
      this.send({
        id: h(),
        channel: this._channelName,
        sender: this._portId,
        type: "signal",
        payload: { action: "ping" }
      });
    }, this._config.keepAliveInterval ?? 3e4);
  }
  close() {
    this._keepAliveTimer && (clearInterval(this._keepAliveTimer), this._keepAliveTimer = null), this._cleanup?.(), this._subs.forEach((e) => e.complete?.()), this._subs.clear(), this._port.close(), this._state.next("closed");
  }
  get port() {
    return this._port;
  }
  get portId() {
    return this._portId;
  }
  get isListening() {
    return this._listening;
  }
  get state() {
    return this._state;
  }
  get channelName() {
    return this._channelName;
  }
};
function Te(e, t) {
  const n = new MessageChannel();
  return {
    local: new F(n.port1, e, t),
    remote: n.port2,
    transfer: () => n.port2
  };
}
function ro(e, t, n) {
  return new F(e, t, n);
}
var cn = class {
  _defaultConfig;
  _channels = /* @__PURE__ */ new Map();
  _mainPort = null;
  _subs = /* @__PURE__ */ new Set();
  constructor(e = {}) {
    this._defaultConfig = e;
  }
  create(e, t) {
    const n = Te(e, {
      ...this._defaultConfig,
      ...t
    });
    return n.local.subscribe({ next: (s) => {
      for (const r of this._subs) try {
        r.next?.(s);
      } catch (i) {
        r.error?.(i);
      }
    } }), this._channels.set(e, n.local), n;
  }
  add(e, t, n) {
    const s = new F(t, e, {
      ...this._defaultConfig,
      ...n
    });
    return s.subscribe({ next: (r) => {
      for (const i of this._subs) try {
        i.next?.(r);
      } catch (o) {
        i.error?.(o);
      }
    } }), this._channels.set(e, s), s;
  }
  get(e) {
    return this._channels.get(e);
  }
  send(e, t, n) {
    this._channels.get(e)?.send(t, n);
  }
  broadcast(e, t) {
    for (const n of this._channels.values()) n.send(e, t);
  }
  request(e, t) {
    const n = this._channels.get(e);
    return n ? n.request(t) : Promise.reject(/* @__PURE__ */ new Error(`Channel ${e} not found`));
  }
  subscribe(e) {
    const t = typeof e == "function" ? { next: e } : e;
    return this._subs.add(t), {
      closed: !1,
      unsubscribe: () => {
        this._subs.delete(t);
      }
    };
  }
  remove(e) {
    const t = this._channels.get(e);
    t && (t.close(), this._channels.delete(e));
  }
  close() {
    this._subs.forEach((e) => e.complete?.()), this._subs.clear();
    for (const e of this._channels.values()) e.close();
    this._channels.clear();
  }
  get channelNames() {
    return Array.from(this._channels.keys());
  }
  get size() {
    return this._channels.size;
  }
}, We = class {
  _target;
  _channelName;
  _config;
  _transport = null;
  _state = new _();
  _handshakeComplete = !1;
  constructor(e, t, n = {}) {
    this._target = e, this._channelName = t, this._config = n;
  }
  async connect() {
    if (this._transport && this._handshakeComplete) return this._transport;
    this._state.next("connecting");
    const { local: e, remote: t } = Te(this._channelName, this._config);
    return this._target.postMessage({
      type: "port-connect",
      channelName: this._channelName,
      portId: e.portId
    }, this._config.targetOrigin ?? "*", [t]), new Promise((n, s) => {
      const r = setTimeout(() => {
        s(/* @__PURE__ */ new Error("Handshake timeout")), this._state.next("error");
      }, this._config.handshakeTimeout ?? 1e4), i = e.subscribe({ next: (o) => {
        o.type === "signal" && o.payload?.action === "handshake-ack" && (clearTimeout(r), this._handshakeComplete = !0, this._transport = e, this._state.next("connected"), i.unsubscribe(), n(e));
      } });
    });
  }
  static listen(e, t, n) {
    const s = (r) => {
      if (r.data?.type !== "port-connect" || r.data?.channelName !== e || !r.ports[0]) return;
      const i = new F(r.ports[0], e, n);
      i.send({
        id: h(),
        channel: e,
        sender: i.portId,
        type: "signal",
        payload: { action: "handshake-ack" }
      }), t(i);
    };
    return globalThis.addEventListener("message", s), () => globalThis.removeEventListener("message", s);
  }
  disconnect() {
    this._transport?.close(), this._transport = null, this._handshakeComplete = !1, this._state.next("disconnected");
  }
  get isConnected() {
    return this._handshakeComplete;
  }
  get state() {
    return this._state;
  }
  get transport() {
    return this._transport;
  }
};
function Ys(e, t = []) {
  return Yn({
    request: (n) => e.request(n),
    channelName: e.channelName,
    senderId: e.portId
  }, t);
}
function Js(e, t) {
  const n = Kn(t);
  return e.subscribe({ next: async (s) => {
    if (s.type !== "request" || !s.payload?.path) return;
    const { action: r, path: i, args: o } = s.payload;
    let a, c;
    try {
      a = await n(r, i, o ?? []);
    } catch (l) {
      c = l instanceof Error ? l.message : String(l);
    }
    e.send({
      id: h(),
      channel: s.sender,
      sender: e.portId,
      type: "response",
      reqId: s.reqId,
      payload: c ? { error: c } : { result: a }
    });
  } });
}
var io = {
  create: (e, t, n) => new F(e, t, n),
  createPair: (e, t) => Te(e, t),
  createPool: (e) => new cn(e),
  createWindowConnector: (e, t, n) => new We(e, t, n),
  listen: We.listen,
  createProxy: Ys,
  expose: Js
}, et = class {
  _db = null;
  _config;
  _changes = new _();
  _state = new _();
  _cleanupTimer = null;
  constructor(e) {
    this._config = {
      storeName: "transferable",
      version: 1,
      indexes: [],
      enableChangeTracking: !0,
      autoCleanupExpired: !0,
      cleanupInterval: 6e4,
      ...e
    };
  }
  async open() {
    if (!this._db)
      return this._state.next("opening"), new Promise((e, t) => {
        const n = indexedDB.open(this._config.dbName, this._config.version);
        n.onerror = () => {
          this._state.next("error"), t(/* @__PURE__ */ new Error(`Failed to open database: ${n.error?.message}`));
        }, n.onsuccess = () => {
          this._db = n.result, this._state.next("open"), this._config.autoCleanupExpired && this._startCleanupTimer(), e();
        }, n.onupgradeneeded = (s) => {
          const r = s.target.result;
          if (!r.objectStoreNames.contains(this._config.storeName)) {
            const i = r.createObjectStore(this._config.storeName, { keyPath: "id" });
            i.createIndex("createdAt", "createdAt"), i.createIndex("updatedAt", "updatedAt"), i.createIndex("expiresAt", "expiresAt");
            for (const o of this._config.indexes) i.createIndex(o.name, o.keyPath, { unique: o.unique ?? !1 });
          }
        };
      });
  }
  close() {
    this._cleanupTimer && (clearInterval(this._cleanupTimer), this._cleanupTimer = null), this._db?.close(), this._db = null, this._state.next("closed");
  }
  async put(e, t, n = {}) {
    await this._ensureOpen();
    let s = n.buffers ?? [];
    n.transfer && s.length > 0 && (s = s.map((a) => "transfer" in a && typeof a.transfer == "function" ? a.transfer() : a));
    const r = Date.now(), i = await this.get(e), o = {
      id: e,
      data: t,
      buffers: s.length > 0 ? s : void 0,
      metadata: n.metadata,
      createdAt: i?.createdAt ?? r,
      updatedAt: r,
      expiresAt: n.expiresIn ? r + n.expiresIn : void 0
    };
    return new Promise((a, c) => {
      const l = this._db.transaction(this._config.storeName, "readwrite").objectStore(this._config.storeName).put(o);
      l.onsuccess = () => {
        this._config.enableChangeTracking && this._changes.next({
          type: i ? "put" : "add",
          key: e,
          record: o,
          previousRecord: i ?? void 0,
          timestamp: r
        }), a(o);
      }, l.onerror = () => c(/* @__PURE__ */ new Error(`Put failed: ${l.error?.message}`));
    });
  }
  async putBuffer(e, t, n = {}) {
    return this.put(e, t, {
      buffers: [t],
      ...n
    });
  }
  async putTypedArray(e, t, n = {}) {
    const s = {
      type: t.constructor.name,
      data: Array.from(t)
    };
    return this.put(e, s, {
      buffers: n.transfer ? [t.buffer] : void 0,
      ...n
    });
  }
  async get(e) {
    return await this._ensureOpen(), new Promise((t, n) => {
      const s = this._db.transaction(this._config.storeName, "readonly").objectStore(this._config.storeName).get(e);
      s.onsuccess = () => {
        const r = s.result;
        r?.expiresAt && r.expiresAt < Date.now() ? (this.delete(e), t(null)) : t(r ?? null);
      }, s.onerror = () => n(/* @__PURE__ */ new Error(`Get failed: ${s.error?.message}`));
    });
  }
  async getBuffer(e, t) {
    const n = await this.get(e);
    if (!n) return null;
    let s = n.buffers?.[0] ?? (n.data instanceof ArrayBuffer ? n.data : null);
    return s && t && "transfer" in s && typeof s.transfer == "function" && (s = s.transfer()), s;
  }
  async getTypedArray(e) {
    const t = await this.get(e);
    if (!t || !t.data || typeof t.data != "object") return null;
    const { type: n, data: s } = t.data, r = globalThis[n];
    return r ? new r(s) : null;
  }
  async delete(e) {
    await this._ensureOpen();
    const t = this._config.enableChangeTracking ? await this.get(e) : null;
    return new Promise((n, s) => {
      const r = this._db.transaction(this._config.storeName, "readwrite").objectStore(this._config.storeName).delete(e);
      r.onsuccess = () => {
        this._config.enableChangeTracking && t && this._changes.next({
          type: "delete",
          key: e,
          previousRecord: t,
          timestamp: Date.now()
        }), n(!0);
      }, r.onerror = () => s(/* @__PURE__ */ new Error(`Delete failed: ${r.error?.message}`));
    });
  }
  async query(e = {}) {
    return await this._ensureOpen(), new Promise((t, n) => {
      const s = this._db.transaction(this._config.storeName, "readonly").objectStore(this._config.storeName), r = e.index ? s.index(e.index) : s, i = [];
      let o = 0;
      const a = e.offset ?? 0, c = e.limit ?? 1 / 0, l = r.openCursor(e.range, e.direction);
      l.onsuccess = () => {
        const u = l.result;
        if (!u || i.length >= c) {
          t(i);
          return;
        }
        const f = u.value;
        if (f.expiresAt && f.expiresAt < Date.now()) {
          u.continue();
          return;
        }
        if (e.filter && !e.filter(f)) {
          u.continue();
          return;
        }
        if (o < a) {
          o++, u.continue();
          return;
        }
        i.push(f), u.continue();
      }, l.onerror = () => n(/* @__PURE__ */ new Error(`Query failed: ${l.error?.message}`));
    });
  }
  async batch(e) {
    return await this._ensureOpen(), new Promise((t, n) => {
      const s = this._db.transaction(this._config.storeName, "readwrite"), r = s.objectStore(this._config.storeName), i = Date.now();
      for (const o of e) if (o.type === "put") {
        const a = {
          id: o.id,
          data: o.data,
          metadata: o.options?.metadata,
          createdAt: i,
          updatedAt: i,
          expiresAt: o.options?.expiresIn ? i + o.options.expiresIn : void 0
        };
        r.put(a);
      } else o.type === "delete" && r.delete(o.id);
      s.oncomplete = () => t(), s.onerror = () => n(/* @__PURE__ */ new Error(`Batch failed: ${s.error?.message}`));
    });
  }
  async clear() {
    return await this._ensureOpen(), new Promise((e, t) => {
      const n = this._db.transaction(this._config.storeName, "readwrite").objectStore(this._config.storeName).clear();
      n.onsuccess = () => {
        this._config.enableChangeTracking && this._changes.next({
          type: "clear",
          key: "*",
          timestamp: Date.now()
        }), e();
      }, n.onerror = () => t(/* @__PURE__ */ new Error(`Clear failed: ${n.error?.message}`));
    });
  }
  async count(e) {
    return await this._ensureOpen(), new Promise((t, n) => {
      const s = this._db.transaction(this._config.storeName, "readonly").objectStore(this._config.storeName), r = (e?.index ? s.index(e.index) : s).count(e?.range);
      r.onsuccess = () => t(r.result), r.onerror = () => n(/* @__PURE__ */ new Error(`Count failed: ${r.error?.message}`));
    });
  }
  onChanges(e) {
    return this._changes.subscribe({ next: e });
  }
  onState(e) {
    return this._state.subscribe({ next: e });
  }
  async cleanupExpired() {
    await this._ensureOpen();
    const e = Date.now(), t = await this.query({
      index: "expiresAt",
      range: IDBKeyRange.upperBound(e)
    });
    for (const n of t) await this.delete(n.id);
    return t.length;
  }
  async _ensureOpen() {
    this._db || await this.open();
  }
  _startCleanupTimer() {
    this._cleanupTimer = setInterval(() => {
      this.cleanupExpired().catch(console.error);
    }, this._config.cleanupInterval);
  }
  get isOpen() {
    return this._db !== null;
  }
  get state() {
    return this._state;
  }
  get changes() {
    return this._changes;
  }
}, ln = class extends et {
  constructor(e = "uniform-message-queue") {
    super({
      dbName: e,
      storeName: "messages",
      indexes: [
        {
          name: "channel",
          keyPath: "channel"
        },
        {
          name: "status",
          keyPath: "status"
        },
        {
          name: "priority",
          keyPath: "priority"
        },
        {
          name: "scheduledFor",
          keyPath: "scheduledFor"
        },
        {
          name: "channel-status",
          keyPath: ["channel", "status"]
        }
      ]
    });
  }
  async enqueue(e) {
    const t = Date.now(), n = h(), s = {
      id: n,
      channel: e.channel,
      sender: e.sender,
      type: e.type,
      payload: e.payload,
      priority: e.priority ?? 0,
      attempts: 0,
      maxAttempts: e.maxAttempts ?? 3,
      status: "pending",
      createdAt: t,
      scheduledFor: t + (e.delay ?? 0),
      expiresAt: e.expiresIn ? t + e.expiresIn : void 0
    };
    return await this.put(n, s), s;
  }
  async dequeue(e) {
    const t = Date.now(), n = await this.query({
      filter: (r) => r.data.channel === e && r.data.status === "pending" && r.data.scheduledFor <= t && (!r.data.expiresAt || r.data.expiresAt > t),
      limit: 1
    });
    if (n.length === 0) return null;
    const s = n[0].data;
    return s.status = "processing", s.attempts++, s.lastAttemptAt = t, await this.put(s.id, s), s;
  }
  async complete(e) {
    const t = await this.get(e);
    t && (t.data.status = "completed", await this.put(e, t.data));
  }
  async fail(e, t) {
    const n = await this.get(e);
    n && (n.data.attempts >= n.data.maxAttempts ? n.data.status = "failed" : n.data.status = "pending", n.data.error = t, await this.put(e, n.data));
  }
  async getPendingCount(e) {
    return (await this.query({ filter: (t) => t.data.channel === e && t.data.status === "pending" })).length;
  }
}, oo = {
  create: (e) => new et(e),
  createMessageQueue: (e) => new ln(e)
}, tt = class {
  _connection;
  _storage;
  _clients = /* @__PURE__ */ new Map();
  _channelSubscribers = /* @__PURE__ */ new Map();
  _subscriptions = [];
  _cleanupInterval = null;
  _clientEvents = new _();
  _config;
  constructor(e) {
    this._config = {
      enableOfflineQueue: !0,
      maxOfflineQueueSize: 100,
      messageTTL: 864e5,
      autoCleanup: !0,
      cleanupInterval: 6e4,
      ...e
    }, this._connection = Ve().getOrCreate(this._config.channelName, "service-worker", { metadata: { isHost: !0 } }), this._storage = Ht(this._config.channelName), this._setupMessageHandlers(), this._config.autoCleanup && this._startCleanupInterval();
  }
  async registerClient(e, t = {}) {
    const n = {
      id: e,
      type: t.type ?? "window",
      url: t.url ?? "",
      visibilityState: t.visibilityState ?? "visible",
      focused: t.focused ?? !1,
      connectedAt: Date.now(),
      lastSeen: Date.now(),
      channels: new Set(t.channels ?? [])
    };
    this._clients.set(e, n), this._clientEvents.next({
      type: "connected",
      client: n
    }), await this._deliverQueuedMessages(e);
  }
  unregisterClient(e) {
    const t = this._clients.get(e);
    if (t) {
      for (const n of this._channelSubscribers.values()) n.delete(e);
      this._clients.delete(e), this._clientEvents.next({
        type: "disconnected",
        client: t
      });
    }
  }
  updateClient(e, t) {
    const n = this._clients.get(e);
    n && (Object.assign(n, t, { lastSeen: Date.now() }), this._clientEvents.next({
      type: "updated",
      client: n
    }));
  }
  subscribeClientToChannel(e, t) {
    const n = this._clients.get(e);
    n && n.channels.add(t), this._channelSubscribers.has(t) || this._channelSubscribers.set(t, /* @__PURE__ */ new Set()), this._channelSubscribers.get(t).add(e);
  }
  unsubscribeClientFromChannel(e, t) {
    const n = this._clients.get(e);
    n && n.channels.delete(t), this._channelSubscribers.get(t)?.delete(e);
  }
  getClients() {
    return new Map(this._clients);
  }
  getChannelSubscribers(e) {
    return new Set(this._channelSubscribers.get(e) ?? []);
  }
  async sendToClient(e, t) {
    return this._clients.get(e) ? this._postToClient(e, t) : (this._config.enableOfflineQueue && await this._queueMessage(e, t), !1);
  }
  async broadcastToChannel(e, t) {
    const n = this._channelSubscribers.get(e);
    if (!n || n.size === 0) return 0;
    let s = 0;
    for (const r of n) await this.sendToClient(r, t) && s++;
    return s;
  }
  async broadcastToAll(e) {
    let t = 0;
    for (const n of this._clients.keys()) await this.sendToClient(n, e) && t++;
    return t;
  }
  async handleClientMessage(e, t) {
    if (this.updateClient(e, { lastSeen: Date.now() }), !(!t || typeof t != "object"))
      switch (t.type) {
        case "connect":
          await this.registerClient(e, t.payload);
          break;
        case "disconnect":
          this.unregisterClient(e);
          break;
        case "subscribe":
          this.subscribeClientToChannel(e, t.payload?.channel);
          break;
        case "unsubscribe":
          this.unsubscribeClientFromChannel(e, t.payload?.channel);
          break;
        case "request":
          const n = await this._handleRequest(t);
          n && await this.sendToClient(e, n);
          break;
        case "event":
          t.channel && await this.broadcastToChannel(t.channel, t);
          break;
        default:
          this._connection.pushInbound({
            ...t,
            _clientId: e
          });
      }
  }
  onClientEvent(e) {
    return this._clientEvents.subscribe({ next: e });
  }
  onMessage(e) {
    return this._connection.subscribe(e);
  }
  onMessageType(e, t) {
    return this._connection.subscribe((n) => {
      n.type === e && t(n);
    });
  }
  async _queueMessage(e, t) {
    await this._storage.defer({
      channel: t.channel,
      sender: t.sender,
      type: t.type,
      payload: {
        ...t.payload,
        _targetClient: e
      }
    }, {
      expiresIn: this._config.messageTTL,
      priority: 0,
      metadata: { targetClient: e }
    });
  }
  async _deliverQueuedMessages(e) {
    if (!this._config.enableOfflineQueue) return;
    const t = await this._storage.getDeferredMessages(e, { status: "pending" });
    for (const n of t) {
      const s = {
        id: n.id,
        channel: n.channel,
        sender: n.sender,
        type: n.type,
        payload: n.payload,
        timestamp: n.createdAt
      };
      await this._postToClient(e, s) && await this._storage.markDelivered(n.id);
    }
  }
  async start() {
    await this._storage.open(), this._connection.markConnected(), await this._storage.cleanupExpired();
  }
  stop() {
    this._cleanupInterval && (clearInterval(this._cleanupInterval), this._cleanupInterval = null);
    for (const e of this._subscriptions) e.unsubscribe();
    this._subscriptions = [], this._connection.close(), this._storage.close();
  }
  _setupMessageHandlers() {
    const e = this._connection.subscribe({ next: (t) => {
      t.type === "request" && this._handleRequest(t);
    } });
    this._subscriptions.push(e);
  }
  async _handleRequest(e) {
    const t = {
      id: h(),
      channel: e.sender,
      sender: this._config.channelName,
      type: "response",
      reqId: e.reqId,
      payload: {
        result: null,
        error: null
      },
      timestamp: Date.now()
    };
    try {
      switch (e.payload?.action) {
        case "getClients":
          t.payload.result = Array.from(this._clients.values()).map((s) => ({
            ...s,
            channels: Array.from(s.channels)
          }));
          break;
        case "getChannelInfo":
          const n = e.payload?.channel;
          t.payload.result = {
            channel: n,
            subscriberCount: this._channelSubscribers.get(n)?.size ?? 0
          };
          break;
        case "ping":
          t.payload.result = "pong";
          break;
        default:
          return this._connection.pushInbound(e), null;
      }
    } catch (n) {
      t.payload.error = n instanceof Error ? n.message : String(n);
    }
    return t;
  }
  async _postToClient(e, t) {
    if (typeof clients > "u") return !1;
    try {
      const n = await clients.get(e);
      if (n)
        return n.postMessage(t), !0;
    } catch (n) {
      console.error("[SWHost] Failed to post to client:", n);
    }
    return !1;
  }
  _startCleanupInterval() {
    this._cleanupInterval = setInterval(() => {
      this._cleanupStaleClients(), this._storage.cleanupExpired();
    }, this._config.cleanupInterval);
  }
  async _cleanupStaleClients() {
    if (typeof clients > "u") return;
    const e = await clients.matchAll({ includeUncontrolled: !0 }), t = new Set(e.map((n) => n.id));
    for (const n of this._clients.keys()) t.has(n) || this.unregisterClient(n);
  }
}, nt = class {
  _channelName;
  _registration = null;
  _messageHandler = null;
  _subject = new _();
  _pendingRequests = /* @__PURE__ */ new Map();
  _isConnected = !1;
  constructor(e) {
    this._channelName = e;
  }
  async connect() {
    if (!("serviceWorker" in navigator)) throw new Error("Service Worker not supported");
    this._registration = await navigator.serviceWorker.ready, this._messageHandler = (e) => {
      const t = e.data;
      if (!(!t || typeof t != "object")) {
        if (t.type === "response" && t.reqId) {
          const n = this._pendingRequests.get(t.reqId);
          if (n) {
            this._pendingRequests.delete(t.reqId), t.payload?.error ? n.reject(new Error(t.payload.error)) : n.resolve(t.payload?.result);
            return;
          }
        }
        this._subject.next(t);
      }
    }, navigator.serviceWorker.addEventListener("message", this._messageHandler), this._sendToSW({
      type: "connect",
      channel: this._channelName,
      payload: {
        url: location.href,
        visibilityState: document.visibilityState,
        focused: document.hasFocus()
      }
    }), this._isConnected = !0, document.addEventListener("visibilitychange", this._onVisibilityChange);
  }
  disconnect() {
    this._messageHandler && (navigator.serviceWorker.removeEventListener("message", this._messageHandler), this._messageHandler = null), this._sendToSW({
      type: "disconnect",
      channel: this._channelName
    }), document.removeEventListener("visibilitychange", this._onVisibilityChange), this._isConnected = !1;
  }
  subscribeToChannel(e) {
    this._sendToSW({
      type: "subscribe",
      channel: this._channelName,
      payload: { channel: e }
    });
  }
  unsubscribeFromChannel(e) {
    this._sendToSW({
      type: "unsubscribe",
      channel: this._channelName,
      payload: { channel: e }
    });
  }
  async request(e, t = {}) {
    const n = h(), s = Promise.withResolvers();
    return this._pendingRequests.set(n, s), this._sendToSW({
      id: h(),
      type: "request",
      channel: this._channelName,
      sender: "client",
      reqId: n,
      payload: {
        action: e,
        ...t
      },
      timestamp: Date.now()
    }), setTimeout(() => {
      this._pendingRequests.has(n) && (this._pendingRequests.delete(n), s.reject(/* @__PURE__ */ new Error("Request timeout")));
    }, 3e4), s.promise;
  }
  emit(e, t, n) {
    this._sendToSW({
      id: h(),
      type: "event",
      channel: n ?? this._channelName,
      sender: "client",
      payload: {
        type: e,
        data: t
      },
      timestamp: Date.now()
    });
  }
  subscribe(e) {
    return this._subject.subscribe({ next: e });
  }
  on(e, t) {
    return Et((n) => n.type === "event" && n.payload?.type === e)(this._subject).subscribe({ next: (n) => t(n.payload?.data) });
  }
  get isConnected() {
    return this._isConnected;
  }
  _sendToSW(e) {
    this._registration?.active && this._registration.active.postMessage(e);
  }
  _onVisibilityChange = () => {
    this._isConnected && this._sendToSW({
      type: "event",
      channel: this._channelName,
      payload: {
        type: "visibilityChange",
        data: {
          visibilityState: document.visibilityState,
          focused: document.hasFocus()
        }
      }
    });
  };
};
function ao(e) {
  return new tt(e);
}
function co(e) {
  return new nt(e);
}
function Xs(e, t = globalThis.self) {
  const n = (s) => {
    const r = String(s.source?.id || "").trim();
    r && e.handleClientMessage(r, s.data);
  };
  return t.addEventListener("message", n), e.start().catch((s) => {
    console.warn("[ServiceWorkerHost] Failed to start bound host:", s);
  }), { stop() {
    t.removeEventListener("message", n), e.stop();
  } };
}
var Zs = class {
  _type;
  _channelName;
  _config;
  _subs = /* @__PURE__ */ new Set();
  _pending = /* @__PURE__ */ new Map();
  _state = new _();
  _ready = !1;
  constructor(e, t, n) {
    this._type = e, this._channelName = t, this._config = n;
  }
  request(e) {
    const t = e.reqId ?? h();
    return new Promise((n, s) => {
      const r = setTimeout(() => {
        this._pending.delete(t), s(/* @__PURE__ */ new Error("Request timeout"));
      }, this._config.timeout ?? 3e4);
      this._pending.set(t, {
        resolve: (i) => {
          clearTimeout(r), n(i);
        },
        reject: (i) => {
          clearTimeout(r), s(i);
        },
        timestamp: Date.now()
      }), this.send({
        ...e,
        reqId: t,
        type: "request"
      });
    });
  }
  subscribe(e) {
    const t = typeof e == "function" ? { next: e } : e;
    return this._subs.add(t), {
      closed: !1,
      unsubscribe: () => {
        this._subs.delete(t);
      }
    };
  }
  _handleMessage(e) {
    if (e.type === "response" && e.reqId) {
      const t = this._pending.get(e.reqId);
      if (t) {
        this._pending.delete(e.reqId), e.payload?.error ? t.reject(new Error(e.payload.error)) : t.resolve(e.payload?.result ?? e.payload);
        return;
      }
    }
    for (const t of this._subs) try {
      t.next?.(e);
    } catch (n) {
      t.error?.(n);
    }
  }
  close() {
    this._subs.forEach((e) => e.complete?.()), this._subs.clear(), this._ready = !1, this._state.next("disconnected");
  }
  get type() {
    return this._type;
  }
  get channelName() {
    return this._channelName;
  }
  get isReady() {
    return this._ready;
  }
  get state() {
    return this._state;
  }
}, dt = class extends Zs {
  _target;
  _sendFn;
  _cleanup = null;
  constructor(e, t) {
    super(ne(e), t.channelName, t), this._target = e, this._sendFn = y(e), this._setupListener();
  }
  _setupListener() {
    this._cleanup = b(this._target, (e) => this._handleMessage(e), (e) => this._subs.forEach((t) => t.error?.(e)), () => this._subs.forEach((e) => e.complete?.())), this._ready = !0, this._state.next("connected");
  }
  send(e, t) {
    this._sendFn(e, t);
  }
  close() {
    this._cleanup?.(), super.close();
  }
};
function U(e, t = {}, n = {}) {
  const s = {
    channelName: e,
    timeout: 3e4,
    autoConnect: !0,
    ...n
  };
  if (t.worker) {
    const i = t.worker.existing ?? new Worker(t.worker.scriptUrl, t.worker.options);
    return new dt(i, s);
  }
  if (t.sharedWorker) {
    const i = new Ee(t.sharedWorker.scriptUrl, e, t.sharedWorker.options);
    return {
      send: (o, a) => i.send(o, a),
      request: (o) => i.request(o),
      subscribe: (o) => i.subscribe(o),
      close: () => i.close(),
      type: "shared-worker",
      channelName: e,
      isReady: !0
    };
  }
  if (t.websocket) {
    const i = vt(t.websocket.url, {
      protocols: t.websocket.protocols,
      reconnect: t.websocket.reconnect
    }), o = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
    return i.listen((c) => {
      if (c.type === "response" && c.reqId) {
        const l = a.get(c.reqId);
        if (l) {
          a.delete(c.reqId), c.payload?.error ? l.reject(new Error(c.payload.error)) : l.resolve(c.payload?.result ?? c.payload);
          return;
        }
      }
      for (const l of o) try {
        l.next?.(c);
      } catch {
      }
    }), {
      send: (c, l) => i.send(c, l),
      request: (c) => new Promise((l, u) => {
        const f = c.reqId ?? h(), g = setTimeout(() => {
          a.delete(f), u(/* @__PURE__ */ new Error("Request timeout"));
        }, s.timeout);
        a.set(f, {
          resolve: (m) => {
            clearTimeout(g), l(m);
          },
          reject: (m) => {
            clearTimeout(g), u(m);
          },
          timestamp: Date.now()
        }), i.send({
          ...c,
          reqId: f,
          type: "request"
        });
      }),
      subscribe: (c) => {
        const l = typeof c == "function" ? { next: c } : c;
        return o.add(l), {
          closed: !1,
          unsubscribe: () => o.delete(l)
        };
      },
      close: () => {
        o.clear(), i.close();
      },
      type: "websocket",
      channelName: e,
      isReady: i.socket.readyState === WebSocket.OPEN
    };
  }
  if (t.broadcast) {
    const i = Ct(t.broadcast.name ?? e);
    return new dt(i.channel, s);
  }
  if (t.port?.port) {
    const i = new F(t.port.port, e, t.port.config);
    return {
      send: (o, a) => i.send(o, a),
      request: (o) => i.request(o),
      subscribe: (o) => i.subscribe(o),
      close: () => i.close(),
      type: "message-port",
      channelName: e,
      isReady: i.isListening
    };
  }
  if (t.chrome) {
    if (t.chrome.mode === "runtime") {
      const i = new Ke(void 0, t.chrome.options);
      return {
        send: (o) => i.send(o),
        request: (o) => i.request(o),
        subscribe: (o) => i.subscribe(o),
        close: () => i.close(),
        type: "chrome-runtime",
        channelName: e,
        isReady: !0
      };
    }
    if (t.chrome.mode === "tabs") {
      const i = new Ye(t.chrome.tabId, t.chrome.options);
      return {
        send: (o) => i.send(o),
        request: () => Promise.reject("Not supported"),
        subscribe: (o) => i.subscribe(o),
        close: () => i.close(),
        type: "chrome-tabs",
        channelName: e,
        isReady: !0
      };
    }
    if (t.chrome.mode === "port") {
      const i = new Je(t.chrome.portName ?? e, t.chrome.tabId);
      return {
        send: (o) => i.send(o),
        request: () => Promise.reject("Not supported"),
        subscribe: (o) => i.subscribe(o),
        close: () => i.close(),
        type: "chrome-port",
        channelName: e,
        isReady: i.isConnected
      };
    }
    if (t.chrome.mode === "external") {
      const i = new tn(t.chrome.options?.extensionId);
      return {
        send: (o) => i.send(o),
        request: () => Promise.reject("Not supported"),
        subscribe: (o) => i.subscribe(o),
        close: () => i.close(),
        type: "chrome-external",
        channelName: e,
        isReady: !0
      };
    }
  }
  if (t.socketio) {
    const i = new Se(t.socketio.socket, e, t.socketio.options);
    return {
      send: (o) => i.send(o),
      request: (o) => i.request(o),
      subscribe: (o) => i.subscribe(o),
      close: () => i.close(),
      type: "socket-io",
      channelName: e,
      isReady: i.isConnected
    };
  }
  if (t.serviceWorker) {
    if (t.serviceWorker.mode === "host") {
      const i = new tt({
        channelName: e,
        ...t.serviceWorker.config ?? {}
      }), o = Xs(i);
      return {
        send: (a) => {
          i.broadcastToAll(a);
        },
        request: () => Promise.reject(/* @__PURE__ */ new Error("ServiceWorkerHost transport does not support request(); use host APIs directly.")),
        subscribe: (a) => i.onMessage(typeof a == "function" ? a : (c) => a.next?.(c)),
        close: () => o.stop(),
        type: "service-worker",
        channelName: e,
        isReady: !0
      };
    }
    if (t.serviceWorker.mode === "client") {
      const i = new nt(e);
      return i.connect(), {
        send: (o) => i.emit(o.type, o.payload, o.channel),
        request: (o) => i.request(o.payload?.action ?? "unknown", o.payload),
        subscribe: (o) => i.subscribe(typeof o == "function" ? o : (a) => o.next?.(a)),
        close: () => i.disconnect(),
        type: "service-worker",
        channelName: e,
        isReady: i.isConnected
      };
    }
  }
  if (t.atomics) {
    const i = new ae(e, t.atomics.sendBuffer, t.atomics.recvBuffer, t.atomics.config);
    return {
      send: (o, a) => i.send(o),
      request: (o) => i.request(o),
      subscribe: (o) => i.subscribe(o),
      close: () => i.close(),
      type: "atomics",
      channelName: e,
      isReady: !0
    };
  }
  if (t.rtc) {
    if (t.rtc.mode === "peer") {
      const i = new Ie(e, t.rtc.config);
      return {
        send: (o) => i.send(o),
        request: (o) => i.request(o),
        subscribe: (o) => i.subscribe(o),
        close: () => i.close(),
        type: "rtc-data",
        channelName: e,
        isReady: i.connectionState === "connected"
      };
    }
    if (t.rtc.mode === "manager") {
      const i = new Ze(e, t.rtc.config);
      return {
        send: (o) => i.broadcast(o),
        request: () => Promise.reject("Use manager.request(peerId, msg) directly"),
        subscribe: (o) => i.subscribe(o),
        close: () => i.close(),
        type: "rtc-data",
        channelName: e,
        isReady: !0
      };
    }
  }
  const r = new _();
  return {
    send: (i) => r.next(i),
    request: () => Promise.reject("Internal transport does not support request"),
    subscribe: (i) => r.subscribe(i),
    close: () => r.complete(),
    type: "internal",
    channelName: e,
    isReady: !0
  };
}
var er = class {
  _transports = /* @__PURE__ */ new Map();
  register(e, t) {
    this._transports.set(e, t);
  }
  get(e) {
    return this._transports.get(e);
  }
  getOrCreate(e, t = {}, n = {}) {
    let s = this._transports.get(e);
    return s || (s = U(e, t, n), this._transports.set(e, s)), s;
  }
  remove(e) {
    const t = this._transports.get(e);
    t && (t.close(), this._transports.delete(e));
  }
  closeAll() {
    for (const e of this._transports.values()) e.close();
    this._transports.clear();
  }
  list() {
    return Array.from(this._transports.keys());
  }
  get size() {
    return this._transports.size;
  }
}, De = null;
function tr() {
  return De || (De = new er()), De;
}
var lo = {
  create: U,
  registry: tr,
  fromWorker: (e, t, n) => U(t, { worker: { existing: e } }, n),
  fromPort: (e, t, n) => U(t, { port: { port: e } }, n),
  fromWebSocket: (e, t, n) => U(t, { websocket: { url: e } }, n),
  fromBroadcast: (e, t) => U(e, { broadcast: {} }, t),
  sharedWorker: {
    client: (e, t, n) => new Ee(e, t, n),
    host: (e) => new Xe(e)
  },
  atomics: {
    create: (e, t, n, s) => new ae(e, t, n, s),
    createPair: rn,
    buffer: (e) => new z(e),
    ringBuffer: () => new on()
  },
  rtc: {
    peer: (e, t) => new Ie(e, t),
    manager: (e, t) => new Ze(e, t),
    signaling: an
  },
  port: {
    create: (e, t, n) => new F(e, t, n),
    createPair: Te,
    pool: (e) => new cn(e),
    windowConnector: (e, t) => new We(e, t)
  },
  storage: {
    create: (e) => new et(e),
    messageQueue: (e) => new ln(e)
  },
  serviceWorker: {
    host: (e) => new tt(e),
    client: (e) => new nt(e)
  },
  socketio: (e, t, n) => new Se(e, t, n),
  chrome: {
    runtime: (e) => new Ke(void 0, e),
    tabs: (e, t) => new Ye(e, t),
    port: (e, t) => new Je(e, t)
  },
  detect: ne,
  meta: yt
}, nr = class {
  config;
  onChannelReady;
  underlyingChannel = null;
  isConnected = !1;
  requestQueue = [];
  connectionPromise = null;
  connectionResolver = null;
  context;
  constructor(e, t) {
    this.config = e, this.onChannelReady = t, this.context = e.context ?? "unknown";
  }
  async connect(e = null) {
    this.underlyingChannel = e;
  }
  async request(e, t = []) {
    return this.isConnected && this.underlyingChannel ? this.underlyingChannel.request(e, t) : new Promise((n, s) => {
      const r = {
        id: h(),
        method: e,
        args: t,
        resolve: n,
        reject: s,
        timestamp: Date.now()
      };
      this.requestQueue.push(r), this.connectionPromise || this.connect().catch((i) => {
        this.rejectAllQueued(i);
      });
    });
  }
  async flushQueue() {
    if (!this.underlyingChannel) return;
    const e = [...this.requestQueue];
    this.requestQueue = [];
    for (const t of e) try {
      const n = await this.underlyingChannel.request(t.method, t.args);
      t.resolve(n);
    } catch (n) {
      t.reject(n);
    }
  }
  rejectAllQueued(e) {
    const t = [...this.requestQueue];
    this.requestQueue = [];
    for (const n of t) n.reject(e);
  }
  getQueueStatus() {
    return {
      isConnected: this.isConnected,
      queuedRequests: this.requestQueue.length,
      isConnecting: !!this.connectionPromise && !this.isConnected
    };
  }
  close() {
    this.rejectAllQueued(/* @__PURE__ */ new Error("Channel closed")), this.underlyingChannel?.close(), this.underlyingChannel = null, this.isConnected = !1, this.connectionPromise = null;
  }
}, sr = async () => {
  const e = await chrome.tabs.query({
    active: !0,
    currentWindow: !0
  });
  if (e.length === 0) throw new Error("No active tab found");
  if (!e[0].id) throw new Error("Active tab has no ID");
  return e[0].id;
}, ho = async () => {
  try {
    return await sr();
  } catch {
    const e = (await chrome.tabs.query({ currentWindow: !0 })).find((t) => t.active);
    if (!e?.id) throw new Error("No visible tab found");
    return e.id;
  }
}, uo = (e, t = "worker") => {
  const n = Ge(t ?? "worker");
  return Object.keys(e).forEach((s) => {
    e[s];
  }), n;
}, hn = class {
  channel = null;
  isChannelReady = !1;
  pendingRequests = /* @__PURE__ */ new Map();
  messageQueue = [];
  queuedRequests = [];
  batchTimer;
  options;
  onChannelReady;
  constructor(e = null, t = {}, n) {
    this.channel = e, this.isChannelReady = !!e, this.onChannelReady = n, this.options = {
      timeout: 3e4,
      retries: 3,
      compression: !1,
      batching: !0,
      ...t
    };
  }
  setChannel(e) {
    this.channel = e, this.isChannelReady = !0, this.onChannelReady?.(e), this.flushQueuedRequests();
  }
  async request(e, t, n) {
    if (!this.isChannelReady || !this.channel) return new Promise((i, o) => {
      const a = {
        id: h(),
        method: e,
        args: [t],
        resolve: i,
        reject: o,
        timestamp: Date.now()
      };
      this.queuedRequests.push(a);
    });
    const s = {
      ...this.options,
      ...n
    }, r = h();
    return new Promise((i, o) => {
      const a = setTimeout(() => {
        this.pendingRequests.delete(r), o(/* @__PURE__ */ new Error(`Request timeout: ${e}`));
      }, s.timeout);
      this.pendingRequests.set(r, {
        resolve: i,
        reject: o,
        timeout: a
      });
      const c = {
        id: r,
        type: e,
        payload: t,
        timestamp: Date.now()
      };
      s.batching ? this.queueMessage(c) : this.sendMessage(c);
    });
  }
  async flushQueuedRequests() {
    if (!this.channel || this.queuedRequests.length === 0) return;
    const e = [...this.queuedRequests];
    this.queuedRequests = [];
    for (const t of e) try {
      const n = await this.request(t.method, ...t?.args ?? []);
      t.resolve(n);
    } catch (n) {
      t.reject(n);
    }
  }
  notify(e, t) {
    const n = {
      id: h(),
      type: e,
      payload: t,
      timestamp: Date.now()
    };
    this.options.batching ? this.queueMessage(n) : this.sendMessage(n);
  }
  async *stream(e, t) {
    for (const n of t) yield await this.request(`${e}:chunk`, n);
  }
  queueMessage(e) {
    this.messageQueue.push(e), this.batchTimer || (this.batchTimer = setTimeout(() => {
      this.flushBatch();
    }, 16));
  }
  flushBatch() {
    if (this.messageQueue.length === 0) return;
    const e = {
      id: h(),
      type: "batch",
      payload: this.messageQueue,
      timestamp: Date.now()
    };
    this.sendMessage(e), this.messageQueue = [], this.batchTimer = void 0;
  }
  async sendMessage(e) {
    try {
      const t = await this.channel?.request?.("processMessage", [e]);
      if (e.replyTo && this.pendingRequests.has(e.replyTo)) {
        const { resolve: n, timeout: s } = this.pendingRequests.get(e.replyTo);
        clearTimeout(s), this.pendingRequests.delete(e.replyTo), n(t);
      }
    } catch (t) {
      if (this.pendingRequests.has(e.id)) {
        const { reject: n, timeout: s } = this.pendingRequests.get(e.id);
        clearTimeout(s), this.pendingRequests.delete(e.id), n(t);
      }
    }
  }
  close() {
    this.batchTimer && clearTimeout(this.batchTimer);
    for (const [e, { reject: t, timeout: n }] of this.pendingRequests)
      clearTimeout(n), t(/* @__PURE__ */ new Error("Channel closed"));
    this.pendingRequests.clear(), this.channel?.close?.();
  }
}, un = class dn {
  db = null;
  dbPromise = null;
  options;
  constructor(t = {}) {
    this.options = {
      dbName: t.dbName ?? "UniformMessageQueue",
      storeName: t.storeName ?? "messages",
      maxRetries: t.maxRetries ?? 3,
      defaultExpirationMs: t.defaultExpirationMs ?? 864e5,
      fallbackStorageKey: t.fallbackStorageKey ?? "uniform_message_queue"
    };
  }
  async initDB() {
    if (this.db) return this.db;
    if (this.dbPromise) return this.dbPromise;
    if (!dn.isIndexedDBAvailable())
      return console.warn("[MessageQueue] IndexedDB not available, using sessionStorage fallback"), null;
    this.dbPromise = new Promise((t, n) => {
      const s = indexedDB.open(this.options.dbName, 1);
      s.onerror = () => {
        console.warn("[MessageQueue] IndexedDB open failed, falling back to sessionStorage"), n(/* @__PURE__ */ new Error("IndexedDB not available"));
      }, s.onsuccess = () => {
        this.db = s.result, t(this.db);
      }, s.onupgradeneeded = (r) => {
        const i = r.target.result;
        if (!i.objectStoreNames.contains(this.options.storeName)) {
          const o = i.createObjectStore(this.options.storeName, { keyPath: "id" });
          o.createIndex("timestamp", "timestamp", { unique: !1 }), o.createIndex("type", "type", { unique: !1 }), o.createIndex("priority", "priority", { unique: !1 }), o.createIndex("destination", "destination", { unique: !1 });
        }
      };
    });
    try {
      return this.db = await this.dbPromise, this.db;
    } catch {
      return null;
    }
  }
  generateId() {
    return `msg_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
  }
  async queueMessage(t, n, s = {}) {
    const r = {
      id: this.generateId(),
      type: t,
      data: n,
      timestamp: Date.now(),
      priority: s.priority ?? "normal",
      retryCount: 0,
      maxRetries: s.maxRetries ?? this.options.maxRetries,
      expiresAt: s.expiresAt ?? Date.now() + this.options.defaultExpirationMs,
      destination: s.destination,
      metadata: s.metadata
    };
    try {
      const i = await this.initDB();
      return i ? await this.addToIndexedDB(i, r) : this.addToSessionStorage(r), console.log(`[MessageQueue] Queued message: ${t}`, r.id), r.id;
    } catch (i) {
      throw console.error("[MessageQueue] Failed to queue message:", i), i;
    }
  }
  async getQueuedMessages(t) {
    try {
      const n = await this.initDB();
      let s;
      n ? s = await this.getAllFromIndexedDB(n) : s = this.getAllFromSessionStorage(), t && (s = s.filter((i) => i.destination === t));
      const r = Date.now();
      return s.filter((i) => !i.expiresAt || i.expiresAt > r);
    } catch (n) {
      return console.error("[MessageQueue] Failed to get queued messages:", n), this.getAllFromSessionStorage();
    }
  }
  async removeMessage(t) {
    try {
      const n = await this.initDB();
      n ? await this.deleteFromIndexedDB(n, t) : this.deleteFromSessionStorage(t);
    } catch (n) {
      console.error("[MessageQueue] Failed to remove message:", n);
    }
  }
  async updateMessageRetry(t, n) {
    try {
      const s = await this.initDB();
      s ? await this.updateInIndexedDB(s, t, { retryCount: n }) : this.updateInSessionStorage(t, { retryCount: n });
    } catch (s) {
      console.error("[MessageQueue] Failed to update message retry:", s);
    }
  }
  async clearExpiredMessages() {
    try {
      const t = await this.getQueuedMessages(), n = Date.now(), s = t.filter((r) => r.expiresAt && r.expiresAt <= n).map((r) => r.id);
      for (const r of s) await this.removeMessage(r);
      return s.length > 0 && console.log(`[MessageQueue] Cleared ${s.length} expired messages`), s.length;
    } catch (t) {
      return console.error("[MessageQueue] Failed to clear expired messages:", t), 0;
    }
  }
  async clearAll() {
    try {
      const t = await this.initDB();
      t ? await this.clearIndexedDB(t) : sessionStorage.removeItem(this.options.fallbackStorageKey), console.log("[MessageQueue] Cleared all messages");
    } catch (t) {
      console.error("[MessageQueue] Failed to clear all messages:", t);
    }
  }
  async getStats() {
    const t = await this.getQueuedMessages(), n = Date.now(), s = {
      low: 0,
      normal: 0,
      high: 0
    }, r = {};
    let i = 0;
    for (const o of t)
      s[o.priority]++, o.destination && (r[o.destination] = (r[o.destination] || 0) + 1), o.expiresAt && o.expiresAt <= n && i++;
    return {
      total: t.length,
      byPriority: s,
      byDestination: r,
      expired: i
    };
  }
  async addToIndexedDB(t, n) {
    return new Promise((s, r) => {
      const i = t.transaction([this.options.storeName], "readwrite").objectStore(this.options.storeName).add(n);
      i.onsuccess = () => s(), i.onerror = () => r(i.error);
    });
  }
  async getAllFromIndexedDB(t) {
    return new Promise((n, s) => {
      const r = t.transaction([this.options.storeName], "readonly").objectStore(this.options.storeName).getAll();
      r.onsuccess = () => n(r.result), r.onerror = () => s(r.error);
    });
  }
  async deleteFromIndexedDB(t, n) {
    return new Promise((s, r) => {
      const i = t.transaction([this.options.storeName], "readwrite").objectStore(this.options.storeName).delete(n);
      i.onsuccess = () => s(), i.onerror = () => r(i.error);
    });
  }
  async updateInIndexedDB(t, n, s) {
    const r = t.transaction([this.options.storeName], "readwrite").objectStore(this.options.storeName), i = await new Promise((o, a) => {
      const c = r.get(n);
      c.onsuccess = () => o(c.result), c.onerror = () => a(c.error);
    });
    i && (Object.assign(i, s), await new Promise((o, a) => {
      const c = r.put(i);
      c.onsuccess = () => o(), c.onerror = () => a(c.error);
    }));
  }
  async clearIndexedDB(t) {
    return new Promise((n, s) => {
      const r = t.transaction([this.options.storeName], "readwrite").objectStore(this.options.storeName).clear();
      r.onsuccess = () => n(), r.onerror = () => s(r.error);
    });
  }
  getAllFromSessionStorage() {
    try {
      const t = sessionStorage.getItem(this.options.fallbackStorageKey);
      return t ? JSON.parse(t) : [];
    } catch {
      return [];
    }
  }
  addToSessionStorage(t) {
    const n = this.getAllFromSessionStorage();
    n.push(t), sessionStorage.setItem(this.options.fallbackStorageKey, JSON.stringify(n));
  }
  deleteFromSessionStorage(t) {
    const n = this.getAllFromSessionStorage().filter((s) => s.id !== t);
    sessionStorage.setItem(this.options.fallbackStorageKey, JSON.stringify(n));
  }
  updateInSessionStorage(t, n) {
    const s = this.getAllFromSessionStorage(), r = s.find((i) => i.id === t);
    r && (Object.assign(r, n), sessionStorage.setItem(this.options.fallbackStorageKey, JSON.stringify(s)));
  }
  static isIndexedDBAvailable() {
    try {
      return typeof indexedDB < "u" && typeof IDBTransaction < "u" && typeof IDBKeyRange < "u";
    } catch {
      return !1;
    }
  }
}, Le = /* @__PURE__ */ new Map();
function rr(e) {
  const t = e?.dbName ?? "default";
  return Le.has(t) || Le.set(t, new un(e)), Le.get(t);
}
function fo(e) {
  return new un(e);
}
var A = /* @__PURE__ */ new Map(), ft = !1, fn = () => {
  ft || (ft = !0, chrome?.runtime?.onMessage?.addListener?.((e, t, n) => {
    const s = e?.channelName ?? e?.target;
    if (!s) return;
    const r = A.get(s);
    if (!r || r.size === 0) return;
    const i = {
      data: e,
      origin: t?.url || "chrome-extension",
      source: t
    };
    for (const o of r) try {
      const a = o(i, t, n);
      a && typeof a?.catch == "function" && a.catch((c) => console.error("[ChromeExtensionBroadcastChannel] Listener error:", c));
    } catch (a) {
      console.error("[ChromeExtensionBroadcastChannel] Listener error:", a);
    }
    return !0;
  }));
}, pn = class {
  channelName;
  listeners = /* @__PURE__ */ new Set();
  constructor(e) {
    this.channelName = e, fn();
  }
  addEventListener(e, t) {
    if (e !== "message") return;
    this.listeners.add(t);
    let n = A.get(this.channelName);
    n || (n = /* @__PURE__ */ new Set(), A.set(this.channelName, n)), n.add(t);
  }
  removeEventListener(e, t) {
    e === "message" && (this.listeners.delete(t), A.get(this.channelName)?.delete(t));
  }
  postMessage(e) {
    const t = {
      ...e,
      channelName: this.channelName,
      source: "broadcast-channel"
    };
    chrome?.runtime?.sendMessage?.(t, () => {
    });
  }
  close() {
    for (const e of this.listeners) A.get(this.channelName)?.delete(e);
    this.listeners.clear();
  }
}, ir = class {
  wrappedByOriginal = /* @__PURE__ */ new Map();
  wrappedListeners = /* @__PURE__ */ new Set();
  channelName;
  mode = "broadcast";
  tabFilter;
  tabIdGetter;
  constructor(e, t) {
    this.channelName = e, this.mode = t?.mode || "broadcast", this.tabFilter = t?.tabFilter, this.tabIdGetter = t?.tabIdGetter || this.getCurrentTabId, this.startListening();
  }
  startListening() {
    fn();
  }
  addEventListener(e, t) {
    if (e !== "message" || this.wrappedByOriginal.get(t)) return;
    const n = async (r, i, o) => {
      if (r?.data, !!i?.tab) {
        if (this.mode === "current-tab") {
          const a = await this.tabIdGetter?.();
          if (typeof a == "number" && i.tab.id !== a) return;
        }
        if (!(this.mode === "broadcast" && this.tabFilter && !this.tabFilter(i.tab)))
          return t({
            ...r,
            origin: i.url || "chrome-extension-tab",
            tab: i.tab
          }, i, o);
      }
    };
    this.wrappedByOriginal.set(t, n), this.wrappedListeners.add(n);
    let s = A.get(this.channelName);
    s || (s = /* @__PURE__ */ new Set(), A.set(this.channelName, s)), s.add(n);
  }
  removeEventListener(e, t) {
    if (e !== "message") return;
    const n = this.wrappedByOriginal.get(t);
    n && (this.wrappedByOriginal.delete(t), this.wrappedListeners.delete(n), A.get(this.channelName)?.delete(n));
  }
  sendToTab(e, t) {
    const n = {
      channelName: this.channelName,
      source: "tabs-channel",
      ...t
    };
    return new Promise((s, r) => {
      chrome?.tabs?.sendMessage?.(e, n, (i) => {
        chrome?.runtime?.lastError ? r(new Error(chrome.runtime.lastError.message)) : s(i);
      });
    });
  }
  async sendToActiveTab(e) {
    if (this.mode === "current-tab" && this.tabIdGetter) {
      const t = await this.tabIdGetter();
      return this.sendToTab(t, e);
    } else {
      const t = await chrome.tabs.query({
        active: !0,
        currentWindow: !0
      });
      if (t.length === 0) throw new Error("No active tab found");
      return this.sendToTab(t[0].id, e);
    }
  }
  async broadcastToTabs(e, t) {
    if (this.mode === "current-tab") try {
      const o = await this.sendToActiveTab(e);
      return [{
        tabId: await this.tabIdGetter(),
        response: o
      }];
    } catch (o) {
      return [{ error: o }];
    }
    const n = { status: "complete" };
    t?.allWindows || (n.currentWindow = !0);
    const s = (await chrome.tabs.query(n)).filter((o) => !(t?.tabFilter && !t.tabFilter(o) || this.tabFilter && !this.tabFilter(o))), r = {
      channelName: this.channelName,
      source: "tabs-channel",
      ...e
    }, i = s.map((o) => new Promise((a, c) => {
      chrome?.tabs?.sendMessage?.(o.id, r, (l) => {
        chrome?.runtime?.lastError ? c(new Error(chrome.runtime.lastError.message)) : a({
          tabId: o.id,
          response: l
        });
      });
    }));
    return Promise.allSettled(i);
  }
  async postMessage(e) {
    const t = await this.tabIdGetter(), n = {
      channelName: this.channelName,
      source: "tabs-channel",
      ...e
    };
    return chrome?.tabs?.sendMessage?.(t, n, () => {
    });
  }
  async getCurrentTabId() {
    return this.tabIdGetter ? await this.tabIdGetter() : 0;
  }
  close() {
    for (const e of this.wrappedListeners) A.get(this.channelName)?.delete(e);
    this.wrappedListeners.clear(), this.wrappedByOriginal.clear();
  }
}, po = class {
  port;
  channelName;
  listeners = /* @__PURE__ */ new Set();
  constructor(e, t) {
    this.port = e, this.channelName = t, this.port?.onMessage?.addListener?.((n) => {
      if ((n?.channelName ?? n?.target) !== this.channelName) return;
      const s = {
        data: n,
        origin: "chrome-extension-port",
        source: this.port
      };
      for (const r of this.listeners) try {
        r(s);
      } catch (i) {
        console.error("[ChromeExtensionPortChannel] Listener error:", i);
      }
    });
  }
  addEventListener(e, t) {
    e === "message" && this.listeners.add(t);
  }
  removeEventListener(e, t) {
    e === "message" && this.listeners.delete(t);
  }
  postMessage(e) {
    this.port?.postMessage?.({
      ...e,
      channelName: this.channelName,
      source: "port-channel"
    });
  }
  close() {
    this.listeners.clear(), this.port?.disconnect?.();
  }
}, _o = async (e) => {
  let t;
  try {
    if (typeof e.script != "string") throw new Error("Chrome extension worker channel requires config.script to be a string path");
    t = new Worker(chrome.runtime.getURL(e.script), e.options);
  } catch {
    typeof e.script == "string" ? t = new Worker(R(e.script), e.options) : typeof e.script == "function" ? t = e.script() : t = e.script;
  }
  const n = await K(e.name, {}, t);
  return n?.remote ?? n;
}, mo = (e) => new pn(e), go = (e) => {
  const t = new pn(e), n = K(e, {}, t);
  return n?.remote ?? n;
}, or = (e, t) => {
  const n = new ir(e, t), s = K(e, {}, n);
  return s?.remote ?? s;
}, bo = (e, t) => or(e, t), yo = (e = "$host$") => Ge(e ?? "$host$"), wo = (e, t) => new nr(e, t), ar = async (e) => ({
  async request(t, n = []) {
    return new Promise((s, r) => {
      const i = new BroadcastChannel(`${e.name}-sw-channel`), o = h(), a = setTimeout(() => {
        i.close(), r(/* @__PURE__ */ new Error(`Service worker request timeout: ${t}`));
      }, 1e4);
      i.onmessage = (c) => {
        const { id: l, result: u, error: f } = c.data;
        l === o && (clearTimeout(a), i.close(), f ? r(new Error(f)) : s(u));
      }, i.postMessage({
        id: o,
        type: "request",
        method: t,
        args: n
      });
    });
  },
  close() {
  }
}), _n = async (e) => {
  const t = e.context;
  if (t === "service-worker") return ar(e);
  let n;
  if (typeof e.script == "function") n = e.script();
  else if (e.script instanceof Worker) n = e.script;
  else if (t === "chrome-extension") try {
    n = new Worker(chrome.runtime.getURL(e.script), e.options);
  } catch {
    n = new Worker(R(e.script), e.options);
  }
  else n = new Worker(R(e.script), e.options);
  return await K(e.name, {}, n);
}, vo = async (e, t) => {
  const n = await _n(e);
  return new hn(n, t);
}, cr = (e, t, n) => {
  const s = new hn(null, t, n);
  return _n(e).then((r) => {
    s.setChannel(r);
  }).catch((r) => {
    console.error("[createQueuedOptimizedWorkerChannel] Failed to create base channel:", r), s.close();
  }), s;
}, lr = /* @__PURE__ */ new Set([
  "invoke",
  "mail",
  "attach",
  "deliver",
  "defer"
]), pt = "mail", E = (e) => String(e ?? "").trim(), hr = (e) => {
  if (!e) return;
  const t = (Array.isArray(e) ? e : [e]).map(E).filter(Boolean);
  return t.length > 0 ? t : void 0;
}, ur = (e) => {
  if (e != null)
    return Array.isArray(e) ? e : [e];
}, dr = (e) => {
  if (e != null)
    return Array.isArray(e) ? e : [e];
}, fr = (e) => {
  const t = Array.isArray(e) ? e : e ? [e] : [pt], n = [];
  for (const s of t) lr.has(s) && !n.includes(s) && n.push(s);
  return n.length > 0 ? n : [pt];
}, pr = (e) => {
  const t = E(e.type);
  if (t) return t;
  const n = E(e.op);
  return n === "get" || n === "set" || n === "apply" || n === "import" ? "invoke" : e.error ? "response" : "request";
}, _r = (e, t) => e.op ? e.op : t === "invoke" ? "invoke" : t === "act" ? "deliver" : "mail", mr = (e) => {
  const t = E(e).toLowerCase();
  return t || "unknown";
}, gr = () => typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `uniform_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`, $e = (e) => {
  const t = Number.isFinite(e.timestamp) ? Number(e.timestamp) : Date.now(), n = E(e.srcChannel ?? e.source) || "uniform", s = E(e.destination), r = e.dstChannel ?? (s || void 0), i = E(e.uuid ?? e.id) || gr(), o = pr(e), a = e.payload ?? e.data, c = { ...e.metadata ?? {} };
  return {
    purpose: fr(e.purpose),
    protocol: mr(e.protocol),
    redirect: !!e.redirect,
    flags: { ...e.flags ?? {} },
    type: o,
    path: hr(e.path),
    result: e.result,
    args: ur(e.args),
    op: _r(e, o),
    error: e.error ? String(e.error) : void 0,
    timestamp: t,
    where: E(e.where) || void 0,
    uuid: i,
    bridges: Array.isArray(e.bridges) ? e.bridges.map(E).filter(Boolean) : [],
    payload: a,
    transfer: dr(e.transfer),
    extension: e.extension,
    defer: e.defer,
    srcChannel: n,
    dstChannel: r,
    id: i,
    source: n,
    destination: s || void 0,
    data: a,
    contentType: E(e.contentType) || void 0,
    metadata: c
  };
}, br = (e) => {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.uuid == "string" && typeof t.srcChannel == "string" && Array.isArray(t.purpose) && typeof t.type == "string";
}, _t = (e) => (br(e), $e(e)), yr = class {
  seen = /* @__PURE__ */ new Map();
  windowMs;
  constructor(e = 300) {
    this.windowMs = Math.max(10, e);
  }
  accept(e) {
    const t = Date.now(), n = e.uuid, s = this.seen.get(n);
    return this.prune(t), s && t - s <= this.windowMs ? !1 : (this.seen.set(n, t), !0);
  }
  prune(e) {
    for (const [t, n] of this.seen.entries()) e - n > this.windowMs && this.seen.delete(t);
  }
}, wr = class {
  storageKey;
  maxMessages;
  defaultTTLMs;
  constructor(e) {
    this.storageKey = e?.storageKey ?? "uniform-messaging-pending", this.maxMessages = e?.maxMessages ?? 200, this.defaultTTLMs = e?.defaultTTLMs ?? 864e5;
  }
  read() {
    if (typeof window > "u" || typeof localStorage > "u") return [];
    try {
      const e = localStorage.getItem(this.storageKey);
      if (!e) return [];
      const t = JSON.parse(e);
      return Array.isArray(t) ? t : [];
    } catch {
      return [];
    }
  }
  write(e) {
    if (!(typeof window > "u" || typeof localStorage > "u"))
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(e));
      } catch {
      }
  }
  enqueue(e, t) {
    if (!e) return;
    const n = Date.now();
    if ((Number(t?.metadata?.expiresAt) ? Math.max(0, Number(t.metadata.expiresAt) - n) : this.defaultTTLMs) <= 0) return;
    const s = this.read().filter((r) => r && typeof r == "object").filter((r) => (Number(r?.message?.metadata?.expiresAt) || Number(r?.storedAt) + this.defaultTTLMs) > n);
    s.push({
      destination: e,
      message: t,
      storedAt: n
    }), s.length > this.maxMessages && s.splice(0, s.length - this.maxMessages), this.write(s);
  }
  drain(e) {
    if (!e) return [];
    const t = Date.now(), n = this.read(), s = [], r = [];
    for (const i of n)
      (Number(i?.message?.metadata?.expiresAt) || Number(i?.storedAt) + this.defaultTTLMs) <= t || (i?.destination === e && i?.message ? r.push(i.message) : s.push(i));
    return this.write(s), r;
  }
  has(e) {
    if (!e) return !1;
    const t = Date.now();
    return this.read().some((n) => !n || typeof n != "object" ? !1 : (Number(n?.message?.metadata?.expiresAt) || Number(n?.storedAt) + this.defaultTTLMs) > t && n?.destination === e);
  }
  clear() {
    this.write([]);
  }
}, mn = class {
  handlers = /* @__PURE__ */ new Map();
  channels = /* @__PURE__ */ new Map();
  workerChannels = /* @__PURE__ */ new Map();
  viewChannels = /* @__PURE__ */ new Map();
  pipelines = /* @__PURE__ */ new Map();
  messageQueue;
  pendingStore;
  initializedViews = /* @__PURE__ */ new Set();
  viewReadyPromises = /* @__PURE__ */ new Map();
  executionContext;
  channelMappings;
  componentRegistry = /* @__PURE__ */ new Map();
  replayGuard = new yr(300);
  localChannelId = "";
  constructor(e = {}) {
    this.executionContext = Ce(), this.localChannelId = `${this.executionContext}:${Math.random().toString(36).slice(2, 10)}`, this.channelMappings = e.channelMappings ?? {}, this.messageQueue = rr(e.queueOptions), this.pendingStore = new wr(e.pendingStoreOptions), this.setupGlobalListeners();
  }
  registerHandler(e, t) {
    this.handlers.has(e) || this.handlers.set(e, []), this.handlers.get(e).push(t);
  }
  unregisterHandler(e, t) {
    const n = this.handlers.get(e);
    if (n) {
      const s = n.indexOf(t);
      s > -1 && n.splice(s, 1);
    }
  }
  async sendMessage(e) {
    const t = this.toProtocolMessage(e);
    return await this.tryDeliverMessage(t) ? !0 : (t.destination && (this.pendingStore.enqueue(t.destination, t), await this.messageQueue.queueMessage(t.type, t, {
      priority: t.metadata?.priority ?? "normal",
      maxRetries: Number(t.metadata?.maxRetries ?? 3),
      destination: t.destination
    })), !1);
  }
  async processMessage(e) {
    const t = _t(e);
    if (!this.replayGuard.accept(t)) return;
    const n = t.destination ?? "general", s = this.handlers.get(n) ?? [];
    for (const r of s) if (r.canHandle(t)) try {
      await r.handle(t);
    } catch (i) {
      console.error(`[UnifiedMessaging] Handler error for ${n}:`, i);
    }
  }
  async tryDeliverMessage(e) {
    const t = _t(e);
    if (t.destination && this.handlers.has(t.destination))
      return await this.processMessage(t), !0;
    const n = this.getChannelForDestination(t.destination);
    if (n && this.channels.has(n)) {
      const s = this.channels.get(n);
      if (s instanceof BroadcastChannel) try {
        return s.postMessage(t), !0;
      } catch (r) {
        console.warn(`[UnifiedMessaging] Failed to post to broadcast channel ${n}:`, r);
      }
      else if (s && "request" in s) try {
        return await s.request(t.type, [t]), !0;
      } catch (r) {
        console.warn(`[UnifiedMessaging] Failed to post to worker channel ${n}:`, r);
      }
    }
    return !1;
  }
  registerViewChannels(e, t) {
    const n = /* @__PURE__ */ new Set();
    for (const s of t) {
      if (!this.isWorkerSupported(s)) {
        console.log(`[UnifiedMessaging] Skipping worker '${s.name}' in ${this.executionContext} context`);
        continue;
      }
      const r = cr({
        name: s.name,
        script: s.script,
        options: s.options,
        context: this.resolveWorkerContext()
      }, s.protocolOptions, () => {
        console.log(`[UnifiedMessaging] Channel '${s.name}' ready for view '${e}'`);
      }), i = `${e}:${s.name}`;
      this.workerChannels.set(i, r), this.channels.set(i, r), n.add(s.name);
    }
    this.viewChannels.set(e, n);
  }
  async initializeViewChannels(e) {
    if (this.initializedViews.has(e)) return;
    const t = this.createDeferred();
    this.viewReadyPromises.set(e, t), console.log(`[UnifiedMessaging] Initializing channels for view: ${e}`);
    const n = this.viewChannels.get(e);
    if (!n) {
      t.resolve();
      return;
    }
    const s = [];
    for (const r of n) {
      const i = `${e}:${r}`, o = this.workerChannels.get(i);
      o && s.push(o.request("ping", {}).catch(() => {
        console.log(`[UnifiedMessaging] Channel '${r}' queued for view '${e}'`);
      }));
    }
    await Promise.allSettled(s), this.initializedViews.add(e), t.resolve();
  }
  getWorkerChannel(e, t) {
    return this.workerChannels.get(`${e}:${t}`) ?? null;
  }
  getBroadcastChannel(e) {
    if (!this.channels.has(e)) try {
      const t = new BroadcastChannel(e);
      t.addEventListener("message", (n) => {
        this.handleBroadcastMessage(n.data, e);
      }), this.channels.set(e, t);
    } catch (t) {
      console.warn(`[UnifiedMessaging] BroadcastChannel not available: ${e}`, t), this.channels.set(e, {
        postMessage: () => {
        },
        close: () => {
        },
        addEventListener: () => {
        },
        removeEventListener: () => {
        }
      });
    }
    return this.channels.get(e);
  }
  async handleBroadcastMessage(e, t) {
    try {
      const n = this.toProtocolMessage(e ?? {}, t);
      if (n.srcChannel === this.localChannelId) return;
      await this.processMessage(n);
    } catch (n) {
      console.error(`[UnifiedMessaging] Error handling broadcast message on ${t}:`, n);
    }
  }
  registerPipeline(e) {
    this.pipelines.set(e.name, e);
  }
  async processThroughPipeline(e, t) {
    const n = this.pipelines.get(e);
    if (!n) throw new Error(`Pipeline '${e}' not found`);
    let s = { ...t };
    const r = n.timeout ?? 3e4;
    for (const i of n.stages) {
      const o = i.timeout ?? r, a = i.retries ?? 0;
      for (let c = 0; c <= a; c++) try {
        s = await Promise.race([i.handler(s), new Promise((l, u) => setTimeout(() => u(/* @__PURE__ */ new Error(`Stage '${i.name}' timeout`)), o))]);
        break;
      } catch (l) {
        if (c === a)
          throw n.errorHandler && n.errorHandler(l, i, s), l;
        console.warn(`[UnifiedMessaging] Pipeline '${e}' stage '${i.name}' attempt ${c + 1} failed:`, l);
      }
    }
    return s;
  }
  async processQueuedMessages(e) {
    const t = await this.messageQueue.getQueuedMessages(e);
    for (const n of t) {
      const s = n.data, r = s && typeof s == "object" && typeof s.type == "string" && typeof s.id == "string" ? this.toProtocolMessage(s) : {
        ...this.toProtocolMessage({
          id: n.id,
          type: n.type,
          source: "queue",
          destination: n.destination,
          data: n.data,
          metadata: {
            timestamp: n.timestamp,
            retryCount: n.retryCount,
            maxRetries: n.maxRetries,
            ...n.metadata
          }
        }),
        type: n.type
      };
      await this.tryDeliverMessage(r) && await this.messageQueue.removeMessage(n.id);
    }
  }
  registerComponent(e, t) {
    this.componentRegistry.set(e, t), this.processQueuedMessages(t).catch((n) => {
      console.warn(`[UnifiedMessaging] Failed to process queued messages for ${t}:`, n);
    });
  }
  initializeComponent(e) {
    const t = this.componentRegistry.get(e);
    return t ? (this.processQueuedMessages(t).catch((n) => {
      console.warn(`[UnifiedMessaging] Failed to replay queued messages for ${t}:`, n);
    }), this.pendingStore.drain(t)) : [];
  }
  hasPendingMessages(e) {
    return this.pendingStore.has(e);
  }
  enqueuePendingMessage(e, t) {
    const n = String(e ?? "").trim();
    !n || !t || this.pendingStore.enqueue(n, t);
  }
  setChannelMappings(e) {
    this.channelMappings = {
      ...this.channelMappings,
      ...e
    };
  }
  getChannelForDestination(e) {
    return e ? this.channelMappings[e] ?? null : null;
  }
  detectProtocolName() {
    return this.executionContext === "chrome-extension" ? "chrome" : this.executionContext === "service-worker" ? "service" : this.executionContext === "main" ? "window" : "unknown";
  }
  resolveWorkerContext() {
    if (this.executionContext === "main") return "main";
    if (this.executionContext === "service-worker") return "service-worker";
    if (this.executionContext === "chrome-extension") return "chrome-extension";
  }
  toProtocolMessage(e, t) {
    return $e({
      ...e,
      id: e.id,
      type: e.type ?? "unknown",
      source: e.source ?? t ?? this.localChannelId,
      destination: e.destination,
      data: e.data,
      metadata: {
        timestamp: Date.now(),
        ...e.metadata ?? {}
      },
      protocol: this.detectProtocolName(),
      purpose: "mail",
      srcChannel: e.source ?? this.localChannelId,
      dstChannel: e.destination
    });
  }
  isWorkerSupported(e) {
    return this.executionContext === "service-worker" ? !0 : this.executionContext === "chrome-extension" ? ns() : !0;
  }
  setupGlobalListeners() {
    typeof window < "u" && globalThis.addEventListener("message", (e) => {
      e.data && typeof e.data == "object" && e.data.type && this.handleBroadcastMessage(e.data, "window-message");
    });
  }
  createDeferred() {
    let e, t;
    const n = new Promise((s, r) => {
      e = s, t = r;
    });
    return {
      resolve: e,
      reject: t,
      promise: n
    };
  }
  getExecutionContext() {
    return this.executionContext;
  }
  destroy() {
    for (const e of this.channels.values()) (e instanceof BroadcastChannel || e && "close" in e) && e.close();
    this.channels.clear(), this.workerChannels.clear(), this.handlers.clear(), this.pipelines.clear();
  }
}, V = null;
function st(e) {
  return V || (V = new mn(e)), V;
}
function Co(e) {
  return new mn(e);
}
function xo() {
  V && (V.destroy(), V = null);
}
function ko(e) {
  return st().sendMessage(e);
}
function So(e, t) {
  st().registerHandler(e, t);
}
function Eo(e) {
  return st().getBroadcastChannel(e);
}
var gn = class {
  channels = /* @__PURE__ */ new Map();
  readyPromises = /* @__PURE__ */ new Map();
  messageHandlers = /* @__PURE__ */ new Map();
  channelConfigs;
  executionContext;
  logPrefix;
  constructor(e = {}) {
    this.channelConfigs = e.channels ?? {}, this.logPrefix = e.logPrefix ?? "[ServiceChannels]", this.executionContext = Ce(), console.log(`${this.logPrefix} Initialized in ${this.executionContext} context`);
  }
  registerConfigs(e) {
    this.channelConfigs = {
      ...this.channelConfigs,
      ...e
    };
  }
  getConfig(e) {
    return this.channelConfigs[e];
  }
  getAllConfigs() {
    return { ...this.channelConfigs };
  }
  async initChannel(e) {
    if (this.channels.has(e)) return this.channels.get(e);
    const t = this.channelConfigs[e];
    if (!t) throw new Error(`Unknown channel: ${e}. Register configuration first.`);
    let n;
    const s = new Promise((i) => {
      n = i;
    });
    this.readyPromises.set(e, {
      promise: s,
      resolve: n
    }), console.log(`${this.logPrefix} Initializing channel: ${e} -> ${t.broadcastName}`);
    const r = new BroadcastChannel(t.broadcastName);
    return r.onmessage = (i) => {
      this.handleIncomingMessage(e, i.data);
    }, r.onmessageerror = (i) => {
      console.error(`${this.logPrefix} Message error on ${e}:`, i);
    }, this.channels.set(e, r), n(), console.log(`${this.logPrefix} Channel ready: ${e}`), r;
  }
  closeChannel(e) {
    const t = this.channels.get(e);
    t && (t.close(), this.channels.delete(e), this.readyPromises.delete(e), this.messageHandlers.delete(e), console.log(`${this.logPrefix} Channel closed: ${e}`));
  }
  closeAll() {
    for (const e of this.channels.keys()) this.closeChannel(e);
  }
  async waitForChannel(e) {
    const t = this.readyPromises.get(e);
    t ? await t.promise : await this.initChannel(e);
  }
  async send(e, t, n, s = {}) {
    await this.waitForChannel(e);
    const r = this.channels.get(e);
    if (!r) throw new Error(`Channel not ready: ${e}`);
    const i = {
      type: t,
      source: s.source ?? this.executionContext,
      target: e,
      data: n,
      timestamp: Date.now(),
      correlationId: s.correlationId
    };
    r.postMessage(i), console.log(`${this.logPrefix} Sent message to ${e}:`, t);
  }
  broadcast(e, t, n) {
    for (const [s, r] of this.channels) {
      const i = {
        type: e,
        source: n ?? this.executionContext,
        target: s,
        data: t,
        timestamp: Date.now()
      };
      r.postMessage(i);
    }
    console.log(`${this.logPrefix} Broadcast message:`, e);
  }
  subscribe(e, t) {
    return this.messageHandlers.has(e) || this.messageHandlers.set(e, /* @__PURE__ */ new Set()), this.messageHandlers.get(e).add(t), this.initChannel(e).catch(console.error), () => {
      this.messageHandlers.get(e)?.delete(t);
    };
  }
  handleIncomingMessage(e, t) {
    const n = this.messageHandlers.get(e);
    if (!n || n.size === 0) {
      console.log(`${this.logPrefix} No handlers for ${e}, message queued`);
      return;
    }
    const s = t;
    for (const r of n) try {
      r(s);
    } catch (i) {
      console.error(`${this.logPrefix} Handler error on ${e}:`, i);
    }
  }
  isInitialized(e) {
    return this.channels.has(e);
  }
  getInitializedChannels() {
    return Array.from(this.channels.keys());
  }
  getStatus() {
    const e = {};
    for (const t of Object.keys(this.channelConfigs)) e[t] = {
      connected: this.channels.has(t),
      lastActivity: Date.now(),
      pendingMessages: 0
    };
    return e;
  }
  getExecutionContext() {
    return this.executionContext;
  }
};
function Io(e) {
  return new gn(e);
}
var W = null;
function To(e) {
  return W ? e?.channels && W.registerConfigs(e.channels) : W = new gn(e), W;
}
function Po() {
  W && (W.closeAll(), W = null);
}
var mt = /* @__PURE__ */ Symbol.for("uniform.remoteBindings"), gt = /* @__PURE__ */ Symbol.for("uniform.remoteChangeListeners"), vr = /* @__PURE__ */ Symbol.for("uniform.workerContext"), X = (e) => globalThis[e], Cr = {
  package: "@fest-lib/uniform",
  check() {
    const e = [];
    return X(mt) instanceof WeakMap && e.push({
      code: "uniform.remote-bindings-present",
      severity: "info",
      message: "Two-way remote bindings are registered. Each one polls its target — dispose it with the returned disposer when the owner unmounts."
    }), X(gt) instanceof WeakMap && e.push({
      code: "uniform.remote-listeners-present",
      severity: "info",
      message: "Remote-change listeners are registered. Drop them with the disposer returned by onRemoteChange()."
    }), e;
  },
  repair() {
    return {
      fixed: [],
      failed: []
    };
  },
  inspect() {
    let e = "unknown";
    try {
      e = String(Ce?.());
    } catch {
      e = "unavailable";
    }
    return {
      executionContext: e,
      remoteBindings: X(mt) instanceof WeakMap ? "present" : "missing",
      remoteChangeListeners: X(gt) instanceof WeakMap ? "present" : "missing",
      workerContext: X(vr) == null ? "not created (lazy)" : "created"
    };
  }
}, xr = () => wn(Cr);
function Mo(e, t, n) {
  const s = /* @__PURE__ */ new Map(), r = y(e);
  return (i) => {
    const o = (l) => l.type === "response" && l.reqId ? (u) => {
      const f = s.get(l.reqId);
      f && (f.resolve(u), s.delete(l.reqId));
    } : l.type === "request" ? (u, f) => r({
      ...u,
      channel: l.sender,
      sender: t,
      type: "response",
      reqId: l.reqId
    }, f) : r, c = b(e, (l) => {
      if (i.active) {
        if (l.type === "response" && l.reqId) {
          const u = s.get(l.reqId);
          u && (u.resolve(l.payload), s.delete(l.reqId));
        }
        n ? n(l, o(l)) : i.next(l);
      }
    }, (l) => i.error(l), () => i.complete());
    return i.request = (l) => {
      const u = l.reqId ?? h();
      return l.reqId = u, new Promise((f, g) => {
        s.set(u, {
          resolve: f,
          reject: g,
          timestamp: Date.now()
        }), r(l);
      });
    }, c;
  };
}
var Ao = class {
  _transport;
  _channelName;
  _pending = /* @__PURE__ */ new Map();
  _subs = /* @__PURE__ */ new Set();
  _cleanup = null;
  _send;
  _active = !1;
  constructor(e, t) {
    this._transport = e, this._channelName = t, this._send = y(e);
  }
  subscribe(e) {
    return this._subs.add(e), this._active || this._activate(), { unsubscribe: () => {
      this._subs.delete(e), this._subs.size === 0 && this._deactivate();
    } };
  }
  next(e, t) {
    this._send(e, t);
  }
  request(e) {
    const t = e.reqId ?? h();
    return new Promise((n, s) => {
      this._pending.set(t, {
        resolve: n,
        reject: s,
        timestamp: Date.now()
      }), this.next({
        ...e,
        reqId: t
      });
    });
  }
  _activate() {
    this._active || (this._cleanup = b(this._transport, (e) => {
      if (e.type === "response" && e.reqId) {
        const t = this._pending.get(e.reqId);
        t && (t.resolve(e.payload), this._pending.delete(e.reqId));
      }
      for (const t of this._subs) try {
        t.next?.(e);
      } catch (n) {
        t.error?.(n);
      }
    }, (e) => this._subs.forEach((t) => t.error?.(e)), () => this._subs.forEach((e) => e.complete?.())), this._active = !0);
  }
  _deactivate() {
    this._cleanup?.(), this._cleanup = null, this._active = !1;
  }
};
function Ro(e, t = {}) {
  return async (n, s) => {
    if (n.type !== "request" || n.channel !== e) return;
    t.onRequest?.(n.payload);
    const r = await He(n.payload, n.reqId, e);
    r && (t.onResponse?.(r.response), s({
      ...r.response,
      id: h(),
      timestamp: Date.now()
    }, r.transfer));
  };
}
var qo = class {
  _channelName;
  _targetChannel;
  _pending = /* @__PURE__ */ new Map();
  _subscriber = null;
  constructor(e, t) {
    this._channelName = e, this._targetChannel = t;
  }
  connect(e) {
    this._subscriber = e;
  }
  disconnect() {
    for (const e of this._pending.values()) e.reject(/* @__PURE__ */ new Error("Disconnected"));
    this._pending.clear(), this._subscriber = null;
  }
  handleMessage(e) {
    if (e.type === "response" && e.reqId) {
      const t = this._pending.get(e.reqId);
      t && (t.resolve(e.payload), this._pending.delete(e.reqId));
    }
  }
  dispatch(e, t, n) {
    if (!this._subscriber?.active) return Promise.reject(/* @__PURE__ */ new Error("Not connected"));
    const s = h(), r = {
      id: h(),
      channel: this._targetChannel,
      sender: this._channelName,
      type: "request",
      reqId: s,
      payload: {
        channel: this._targetChannel,
        sender: this._channelName,
        path: t,
        action: e,
        args: n
      },
      timestamp: Date.now()
    }, i = new Promise((o, a) => this._pending.set(s, {
      resolve: o,
      reject: a,
      timestamp: Date.now()
    }));
    return this._subscriber.next(r), i;
  }
};
xr();
var No = async (e, t = {}, n = null) => K(e, t, n ?? (typeof self < "u" ? self : null)), Oo = async (e, t, n = {}, s = typeof self < "u" ? self : null) => (await K(e, n?.channelOptions, s))?.doImportModule?.(t, n?.importOptions), Do = oe, Lo = Rs, Bo = qs, Wo = Ns, $o = async (e, t = {}, n = typeof self < "u" ? self : null, s = "$host$") => {
  const r = $t(s ?? "$host$");
  return await r?.createRemoteChannel(e, t, n), Ot(e, r ?? C?.instance);
}, Fo = (e, t = {}) => {
  const n = Ce();
  return n !== "chrome-extension" ? {
    async request(s) {
      throw new Error(`Chrome extension messaging not available in ${n}`);
    },
    close() {
    }
  } : {
    async request(s, r = []) {
      return new Promise((i, o) => {
        try {
          chrome.runtime.sendMessage({
            id: `crx_${Date.now()}_${Math.random().toString(36).slice(2)}`,
            type: s,
            source: n,
            target: e,
            data: r?.length === 1 ? r[0] : r,
            metadata: {
              timestamp: Date.now(),
              ...t?.metadata ?? {}
            }
          }, (a) => {
            chrome.runtime.lastError ? o(new Error(chrome.runtime.lastError.message)) : i(a);
          });
        } catch (a) {
          o(a);
        }
      });
    },
    close() {
    }
  };
};
export {
  wi as $createOrUseExistingChannel,
  Y as $descriptor,
  is as $requestHandler,
  Zs as AbstractTransport,
  z as AtomicsBuffer,
  on as AtomicsRingBuffer,
  ae as AtomicsTransport,
  no as AtomicsTransportFactory,
  Hn as BidirectionalInvoker,
  Os as BroadcastChannelObservable,
  bs as BroadcastChannelTransport,
  Me as CHANNEL_MAP,
  ps as ChannelConnection,
  Qt as ChannelContext,
  ss as ChannelHandler,
  Ao as ChannelMessageObservable,
  x as ChannelNativeObservable,
  On as ChannelObservable,
  Ts as ChannelStorage,
  _ as ChannelSubject,
  Ps as ChannelTransaction,
  pn as ChromeExtensionBroadcastChannel,
  po as ChromeExtensionPortChannel,
  ir as ChromeExtensionTabsChannel,
  tn as ChromeExternalObservable,
  xs as ChromeExternalTransport,
  Qi as ChromeObservableFactory,
  Je as ChromePortObservable,
  Cs as ChromePortTransport,
  Ke as ChromeRuntimeObservable,
  ws as ChromeRuntimeTransport,
  Ye as ChromeTabsObservable,
  vs as ChromeTabsTransport,
  _s as ConnectionPool,
  Gn as DefaultReflect,
  ri as DispatchHandler,
  ri as DispatchProxyHandler,
  Sr as MOUNTED_FS_EVENT,
  Er as MOUNTED_FS_HTTP_PATH,
  Ir as MOUNTED_FS_WS_PATH,
  Wr as MessageObservable,
  Re as MessagePortObservable,
  gs as MessagePortTransport,
  un as MessageQueue,
  ln as MessageQueueStorage,
  x as Observable,
  ss as ObservableChannelHandler,
  ei as ObservableFactory,
  qo as ObservableRequestDispatcher,
  hn as OptimizedWorkerChannel,
  Mt as PROXY_INTERNALS,
  Pt as PROXY_MARKER,
  wr as PendingMessageStore,
  cn as PortPool,
  F as PortTransport,
  io as PortTransportFactory,
  yr as ProtocolReplayGuard,
  Jn as ProxyBuilder,
  nr as QueuedWorkerChannel,
  ge as REACTIVE_HOOK,
  vi as READ,
  xt as REGISTRY_HOOK,
  kn as REMOTE_TRIGGER,
  Ze as RTCPeerManager,
  Ie as RTCPeerTransport,
  so as RTCTransportFactory,
  Wt as RemoteChannelHelper,
  Pe as RemoteChannels,
  Qn as RemoteProxyHandler,
  Br as ReplayChannelSubject,
  It as Requestor,
  Tt as Responder,
  C as SELF_CHANNEL,
  js as SelfObservable,
  Ss as SelfTransport,
  gn as ServiceChannelManager,
  nt as ServiceWorkerClient,
  $s as ServiceWorkerClientObservable,
  tt as ServiceWorkerHost,
  Fs as ServiceWorkerHostObservable,
  ks as ServiceWorkerTransport,
  Ee as SharedWorkerClient,
  Xe as SharedWorkerHost,
  eo as SharedWorkerObservableFactory,
  Se as SocketIOObservable,
  Yi as SocketIOObservableFactory,
  Us as SocketIORoomObservable,
  et as TransferableStorage,
  oo as TransferableStorageFactory,
  T as TransportAdapter,
  Ws as TransportChromePortObservable,
  Ls as TransportChromeRuntimeObservable,
  Bs as TransportChromeTabsObservable,
  Nr as TransportCoreFactory,
  xi as TransportFactory,
  P as TransportObservable,
  Li as TransportObservableFactory,
  Nt as UnifiedChannel,
  mn as UnifiedMessagingManager,
  lo as UnifiedTransportFactory,
  d as WReflectAction,
  Rr as WStatus,
  qr as WType,
  Ds as WebSocketObservable,
  ys as WebSocketTransport,
  We as WindowPortConnector,
  Xt as WorkerContext,
  lt as WorkerObservable,
  ms as WorkerTransport,
  Ai as addBroadcastChannel,
  Mi as addPortChannel,
  Ri as addSelfChannelToDefault,
  Pi as addWorkerChannel,
  Or as affectedBy,
  Nn as applyRemoteChange,
  si as autoInvoker,
  qn as bindRemoteChanges,
  Xs as bindServiceWorkerHostBridge,
  zt as buildResponse,
  Si as closeAllStorage,
  di as closeUnifiedChannel,
  $o as connectToChannelAsModule,
  rn as createAtomicsChannelPair,
  jn as createBidirectionalChannel,
  Bi as createBidirectionalTransport,
  an as createBroadcastSignaling,
  Ct as createBroadcastTransport,
  oe as createChannelContext,
  Te as createChannelPair,
  Ro as createChannelRequestHandler,
  qs as createChannelsInContext,
  mo as createChromeExtensionBroadcast,
  go as createChromeExtensionBroadcastChannel,
  _o as createChromeExtensionChannel,
  Fo as createChromeExtensionRuntimeChannel,
  or as createChromeExtensionTabsChannel,
  bo as createChromeExtensionTabsMessagingChannel,
  xn as createChromeListener,
  Vi as createChromeRequestHandler,
  wt as createChromeTabsListener,
  ki as createConnectionObserver,
  Do as createContext,
  Di as createDefaultChannelPair,
  Kn as createExposeHandler,
  ro as createFromPort,
  $t as createHostChannel,
  zi as createHostProxy,
  ze as createInvoker,
  rt as createInvokerObservable,
  Gr as createMessageId,
  fo as createMessageQueue,
  Tr as createMountedFsId,
  Bo as createMultiChannel,
  gi as createObservableChannel,
  vo as createOptimizedWorkerChannel,
  K as createOrUseExistingChannel,
  Ys as createPortProxy,
  $e as createProtocolEnvelope,
  cr as createQueuedOptimizedWorkerChannel,
  wo as createQueuedWorkerChannel,
  Lr as createReactiveSubject,
  Dn as createReflectHandler,
  re as createRemoteProxy,
  ti as createRequestor,
  Vn as createResponder,
  Yn as createSenderProxy,
  Io as createServiceChannelManager,
  ar as createServiceWorkerChannel,
  co as createServiceWorkerClient,
  ao as createServiceWorkerHost,
  Zi as createSharedWorkerHostObservable,
  Xi as createSharedWorkerObservable,
  Ji as createSocketObservable,
  Ki as createSocketRequestHandler,
  U as createTransport,
  b as createTransportListener,
  y as createTransportSender,
  I as createUnifiedChannel,
  li as createUnifiedChannelPair,
  Co as createUnifiedMessaging,
  vt as createWebSocketTransport,
  to as createWorkerAtomicsTransport,
  _n as createWorkerChannel,
  Ur as debounce,
  qi as deferChannel,
  Wn as delay,
  Ii as deleteContext,
  ot as descMap,
  Q as detectContextType,
  Ce as detectExecutionContext,
  zn as detectIncomingContextType,
  it as detectTransport,
  ne as detectTransportType,
  Ut as executeAction,
  fi as exposeFromUnified,
  ji as exposeFromWorker,
  Js as exposeOverPort,
  Et as filter,
  Ln as fromEvent,
  Bn as fromPromise,
  Eo as getBroadcastChannel,
  Oi as getChannelFromDefault,
  Ht as getChannelStorage,
  Gt as getConnection,
  Ve as getConnectionPool,
  Ei as getContext,
  Ti as getContextNames,
  sr as getCurrentTabId,
  L as getDefaultContext,
  Ci as getHostConnection,
  rr as getMessageQueue,
  Rs as getOrCreateContext,
  ii as getProxyDescriptor,
  oi as getProxyInternals,
  To as getServiceChannelManager,
  Lo as getSharedContext,
  yt as getTransportMeta,
  tr as getTransportRegistry,
  hi as getUnifiedChannel,
  ui as getUnifiedChannelNames,
  st as getUnifiedMessaging,
  ho as getVisibleTabId,
  ie as getWorkerChannel,
  Qe as getWorkerContext,
  en as getWorkerInvoker,
  Lt as getWorkerResolveBaseUrl,
  Zt as getWorkerResponder,
  ye as handMap,
  He as handleRequest,
  cs as hasNoPath,
  Gi as importInHost,
  Wo as importIsolatedModule,
  Oo as importModuleInChannel,
  Ns as importModuleInContext,
  Ge as initChannelHandler,
  Ni as initDeferredChannel,
  yo as initMainChannel,
  Wi as initWorkerContext,
  xr as installUniformDiagnostics,
  $n as interval,
  ts as isChromeExtensionContext,
  Pr as isMountedFsRequest,
  Mr as isMountedFsResponse,
  br as isProtocolEnvelope,
  Rt as isRemoteProxy,
  Dt as isServiceWorkerContext,
  yi as loadWorker,
  Qr as makeBroadcastInvoker,
  Mo as makeChannelMessageHandler,
  Yr as makeChromeRuntimeInvoker,
  Vr as makeMessagePortInvoker,
  mi as makeObservableRequestProxy,
  se as makeReactive,
  Xn as makeRequestProxy,
  Zr as makeSelfInvoker,
  Jr as makeServiceWorkerClientInvoker,
  Xr as makeServiceWorkerHostInvoker,
  Kr as makeWebSocketInvoker,
  Hr as makeWorkerInvoker,
  $r as map,
  Fn as merge,
  _t as normalizeProtocolEnvelope,
  Ae as normalizeRef,
  St as notifyRemoteChange,
  rs as objectToRef,
  Mn as onRemoteChange,
  Fi as onWorkerChannelCreated,
  $i as onWorkerConnection,
  Ui as onWorkerInvocation,
  Ar as parseMountedFsMessage,
  ai as proxyBuilder,
  Dr as reactive,
  M as readByPath,
  So as registerHandler,
  uo as registerWorkerAPI,
  $ as registeredInPath,
  pi as remoteFromUnified,
  as as removeByData,
  Ft as removeByPath,
  Po as resetServiceChannelManager,
  xo as resetUnifiedMessaging,
  R as resolveWorkerSpecifierHref,
  ko as sendMessage,
  ni as setupInvoker,
  ci as setupUnifiedChannel,
  te as storedData,
  ns as supportsDedicatedWorkers,
  No as sync,
  Fr as take,
  jr as takeUntil,
  zr as throttle,
  ve as traverseByPath,
  Cr as uniformDiagnostic,
  os as unwrapDescriptorFromProxy,
  he as unwrapDescriptorFromProxyRecursive,
  Un as when,
  Hi as workerContext,
  Ot as wrapChannel,
  At as wrapDescriptor,
  we as wrapMap,
  _i as wrapObservableChannel,
  xe as writeByPath
};

//# sourceMappingURL=uniform.js.map