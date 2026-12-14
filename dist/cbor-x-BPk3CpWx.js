var Ce;
try {
  Ce = new TextDecoder();
} catch {
}
var p, _, o = 0, wt = [], qe = 105, At = 57342, Mt = 57343, Le = 57337, ft = 6, ne = 11281e4, q = 1681e4, Ve = 1671e4, X = Ve, Ne = wt, ze = 0, O = {}, P, Me, xe = 0, ge = 0, T, W, v = [], Ke = [], V, N, G, ot = {
  useRecords: !1,
  mapsAsObjects: !0
}, we = !1, Ge = 2;
try {
  new Function("");
} catch {
  Ge = 1 / 0;
}
var Ze = class $e {
  constructor(t) {
    if (t && ((t.keyMap || t._keyMap) && !t.useRecords && (t.useRecords = !1, t.mapsAsObjects = !0), t.useRecords === !1 && t.mapsAsObjects === void 0 && (t.mapsAsObjects = !0), t.getStructures && (t.getShared = t.getStructures), t.getShared && !t.structures && ((t.structures = []).uninitialized = !0), t.keyMap)) {
      this.mapKey = /* @__PURE__ */ new Map();
      for (let [r, n] of Object.entries(t.keyMap)) this.mapKey.set(n, r);
    }
    Object.assign(this, t);
  }
  decodeKey(t) {
    return this.keyMap && this.mapKey.get(t) || t;
  }
  encodeKey(t) {
    return this.keyMap && this.keyMap.hasOwnProperty(t) ? this.keyMap[t] : t;
  }
  encodeKeys(t) {
    if (!this._keyMap) return t;
    let r = /* @__PURE__ */ new Map();
    for (let [n, s] of Object.entries(t)) r.set(this._keyMap.hasOwnProperty(n) ? this._keyMap[n] : n, s);
    return r;
  }
  decodeKeys(t) {
    if (!this._keyMap || t.constructor.name != "Map") return t;
    if (!this._mapKey) {
      this._mapKey = /* @__PURE__ */ new Map();
      for (let [n, s] of Object.entries(this._keyMap)) this._mapKey.set(s, n);
    }
    let r = {};
    return t.forEach((n, s) => r[J(this._mapKey.has(s) ? this._mapKey.get(s) : s)] = n), r;
  }
  mapDecode(t, r) {
    let n = this.decode(t);
    return this._keyMap && n.constructor.name === "Array" ? n.map((s) => this.decodeKeys(s)) : n;
  }
  decode(t, r) {
    if (p) return He(() => (Ee(), this ? this.decode(t, r) : $e.prototype.decode.call(ot, t, r)));
    _ = r > -1 && r < t.length ? r : t.length, o = 0, ze = 0, ge = 0, Me = null, Ne = wt, T = null, p = t;
    try {
      N = t.dataView || (t.dataView = new DataView(t.buffer, t.byteOffset, t.byteLength));
    } catch (n) {
      throw p = null, t instanceof Uint8Array ? n : new Error("Source must be a Uint8Array or Buffer but was a " + (t && typeof t == "object" ? t.constructor.name : typeof t));
    }
    if (this instanceof $e) {
      if (O = this, V = this.sharedValues && (this.pack ? new Array(this.maxPrivatePackedValues || 16).concat(this.sharedValues) : this.sharedValues), this.structures)
        return P = this.structures, be();
      (!P || P.length > 0) && (P = []);
    } else
      O = ot, (!P || P.length > 0) && (P = []), V = null;
    return be();
  }
  decodeMultiple(t, r) {
    if (p) return He(() => (Ee(), this ? this.decodeMultiple(t, r) : ve.decodeMultiple(t, r)));
    let n, s = 0;
    try {
      let l = t.length;
      we = !0;
      let c = this ? this.decode(t, l) : ve.decode(t, l);
      if (r) {
        let u = o;
        if (r(c) === !1) return;
        for (; u < l; )
          if (s = u, c = be(), u = o, r(c) === !1) return;
      } else {
        for (n = [c]; o < l; )
          s = o, n.push(be());
        return n;
      }
    } catch (l) {
      throw l && (typeof l == "object" || typeof l == "function") && (l.lastPosition = s, l.values = n), l;
    } finally {
      we = !1, Ee();
    }
  }
}, mt = /* @__PURE__ */ new WeakSet(), Oe;
function be() {
  try {
    Oe = _ - o;
    let e = x();
    if (T) {
      if (o >= T.postBundlePosition) throw new Error("Unexpected bundle position");
      o = T.postBundlePosition, T = null;
    }
    if (o == _)
      P = null, p = null, W && (W = null);
    else if (o > _) {
      let t = /* @__PURE__ */ new Error("Unexpected end of CBOR data");
      throw t.incomplete = !0, t;
    } else if (!we) throw new Error("Data read, but end of buffer not reached");
    return e;
  } catch (e) {
    throw Ee(), mt.has(e) ? e.incomplete && (e.incomplete = !1) : (e instanceof RangeError && o + 8 > _ || e && typeof e.message == "string" && e.message.startsWith("Unexpected end of buffer")) && (e.incomplete = !0), e;
  }
}
function pe() {
  return o < _ && p[o] === 255 ? (o++, !0) : !1;
}
function $(e) {
  let t = /* @__PURE__ */ new Error("Unexpected end of CBOR data");
  return t.incomplete = !0, e && (t.neededEnd = e), t;
}
function x() {
  if (!(o < _)) throw $();
  let e = p[o++], t = e >> 5;
  if (e = e & 31, e > 23) switch (e) {
    case 24:
      if (o >= _) throw $();
      e = p[o++];
      break;
    case 25:
      if (t == 7) return kt();
      e = N.getUint16(o), o += 2;
      break;
    case 26:
      if (t == 7) {
        let r = N.getFloat32(o);
        if (O.useFloat32 > 2) {
          let n = Be[(p[o] & 127) << 1 | p[o + 1] >> 7];
          return o += 4, (n * r + (r > 0 ? 0.5 : -0.5) >> 0) / n;
        }
        return o += 4, r;
      }
      if (e = N.getUint32(o), o += 4, t === 1) return -1 - e;
      break;
    case 27:
      if (t == 7) {
        let r = N.getFloat64(o);
        return o += 8, r;
      }
      if (t > 1) {
        if (N.getUint32(o) > 0) throw new Error("JavaScript does not support arrays, maps, or strings with length over 4294967295");
        e = N.getUint32(o + 4);
      } else if (O.int64AsNumber) {
        if (e = N.getUint32(o) * 4294967296, e += N.getUint32(o + 4), o += 8, t === 1) return -1 - e;
        break;
      } else e = N.getBigUint64(o);
      o += 8;
      break;
    case 31:
      switch (t) {
        case 2:
        case 3:
          throw new Error("Indefinite length not supported for byte or text strings");
        case 4:
          let r = [], n = 0;
          for (; !pe(); ) {
            if (n >= ne) throw new Error(`Array length exceeds ${ne}`);
            r[n++] = x();
          }
          return t == 4 ? r : t == 3 ? r.join("") : Buffer.concat(r);
        case 5:
          let s;
          if (O.mapsAsObjects) {
            let l = {}, c = 0;
            if (O.keyMap) for (; !pe(); ) {
              if (s = x(), c++ >= X) throw new Error(`Property count exceeds ${X}`);
              l[J(O.decodeKey(s))] = x();
            }
            else for (; !pe(); ) {
              if (s = x(), c++ >= X) throw new Error(`Property count exceeds ${X}`);
              l[J(s)] = x();
            }
            return l;
          } else {
            G && (O.mapsAsObjects = !0, G = !1);
            let l = /* @__PURE__ */ new Map();
            if (O.keyMap) {
              let c = 0;
              for (; !pe(); ) {
                if (s = x(), c++ >= q) throw new Error(`Map size exceeds ${q}`);
                l.set(O.decodeKey(s), x());
              }
            } else {
              let c = 0;
              for (; !pe(); ) {
                if (s = x(), c++ >= q) throw new Error(`Map size exceeds ${q}`);
                l.set(s, x());
              }
            }
            return l;
          }
        case 7:
          throw new Error("Unexpected break stop code outside of an indefinite-length item");
        default:
          throw new Error("Invalid major type for indefinite length " + t);
      }
    default:
      throw new Error("Unknown token " + e);
  }
  switch (t) {
    case 0:
      return e;
    case 1:
      return ~e;
    case 2:
      if (e > _ - o) throw $(o + e);
      return Ot(e);
    case 3:
      if (ge >= o) return Me.slice(o - xe, (o += e) - xe);
      if (e > _ - o) throw $(o + e);
      if (ge == 0 && _ < 140 && e < 32) {
        let s = e < 16 ? bt(e) : xt(e);
        if (s != null) return s;
      }
      return ue(e);
    case 4:
      if (e > ne) throw new Error(`Array length exceeds ${ne}`);
      if (e > _ - o || (Oe -= e) < 0) throw $(o + e);
      let r = new Array(e);
      for (let s = 0; s < e; s++) r[s] = x();
      return r;
    case 5:
      if (O.mapsAsObjects) {
        if (e > X) throw new Error(`Property count exceeds ${X}`);
        if (e > (_ - o) / 2) throw $(o + 2 * e);
        let s = {};
        if (O.keyMap) for (let l = 0; l < e; l++) s[J(O.decodeKey(x()))] = x();
        else for (let l = 0; l < e; l++) s[J(x())] = x();
        return s;
      } else {
        if (G && (O.mapsAsObjects = !0, G = !1), e > q) throw new Error(`Map size exceeds ${q}`);
        if (e > (_ - o) / 2) throw $(o + 2 * e);
        let s = /* @__PURE__ */ new Map();
        if (O.keyMap) for (let l = 0; l < e; l++) s.set(O.decodeKey(x()), x());
        else for (let l = 0; l < e; l++) s.set(x(), x());
        return s;
      }
    case 6:
      if (e >= Le) {
        let s = P[e & 8191];
        if (s)
          return s.read || (s.read = We(s)), s.read();
        if (e < 65536) {
          if (e == Mt) {
            let l = ce(), c = x(), u = x();
            Ye(c, u);
            let w = {};
            if (O.keyMap) for (let m = 2; m < l; m++) {
              let B = O.decodeKey(u[m - 2]);
              w[J(B)] = x();
            }
            else for (let m = 2; m < l; m++) {
              let B = u[m - 2];
              w[J(B)] = x();
            }
            return w;
          } else if (e == At) {
            let l = ce(), c = x();
            for (let u = 2; u < l; u++) Ye(c++, x());
            return x();
          } else if (e == Le) return Pt();
          if (O.getShared && (Qe(), s = P[e & 8191], s))
            return s.read || (s.read = We(s)), s.read();
        }
      }
      let n = v[e];
      if (n)
        return n.handlesRead ? n(x) : n(x());
      {
        let s = x();
        for (let l = 0; l < Ke.length; l++) {
          let c = Ke[l](e, s);
          if (c !== void 0) return c;
        }
        return new se(s, e);
      }
    case 7:
      switch (e) {
        case 20:
          return !1;
        case 21:
          return !0;
        case 22:
          return null;
        case 23:
          return;
        default:
          let s = (V || ie())[e];
          if (s !== void 0) return s;
          throw new Error("Unknown token " + e);
      }
    default:
      throw isNaN(e) ? $() : new Error("Unknown CBOR token " + e);
  }
}
var lt = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;
function We(e) {
  if (!e) throw new Error("Structure is required in record definition");
  function t() {
    let r = p[o++];
    if (r = r & 31, r > 23) switch (r) {
      case 24:
        r = p[o++];
        break;
      case 25:
        r = N.getUint16(o), o += 2;
        break;
      case 26:
        r = N.getUint32(o), o += 4;
        break;
      default:
        throw new Error("Expected array header, but got " + p[o - 1]);
    }
    let n = this.compiledReader;
    for (; n; ) {
      if (n.propertyCount === r) return n(x);
      n = n.next;
    }
    if (this.slowReads++ >= Ge) {
      let l = this.length == r ? this : this.slice(0, r);
      return n = O.keyMap ? new Function("r", "return {" + l.map((c) => O.decodeKey(c)).map((c) => lt.test(c) ? J(c) + ":r()" : "[" + JSON.stringify(c) + "]:r()").join(",") + "}") : new Function("r", "return {" + l.map((c) => lt.test(c) ? J(c) + ":r()" : "[" + JSON.stringify(c) + "]:r()").join(",") + "}"), this.compiledReader && (n.next = this.compiledReader), n.propertyCount = r, this.compiledReader = n, n(x);
    }
    let s = {};
    if (O.keyMap) for (let l = 0; l < r; l++) s[J(O.decodeKey(this[l]))] = x();
    else for (let l = 0; l < r; l++) s[J(this[l])] = x();
    return s;
  }
  return e.slowReads = 0, t;
}
function J(e) {
  if (typeof e == "string") return e === "__proto__" ? "__proto_" : e;
  if (typeof e == "number" || typeof e == "boolean" || typeof e == "bigint") return e.toString();
  if (e == null) return e + "";
  throw new Error("Invalid property name type " + typeof e);
}
var ue = Je, qt = !1;
function Je(e) {
  let t;
  if (e < 16 && (t = bt(e)))
    return t;
  if (e > 64 && Ce) return Ce.decode(p.subarray(o, o += e));
  const r = o + e, n = [];
  for (t = ""; o < r; ) {
    const s = p[o++];
    if ((s & 128) === 0) n.push(s);
    else if ((s & 224) === 192)
      if (s < 194 || o >= r || (p[o] & 192) !== 128) n.push(65533);
      else {
        const l = p[o++] & 63;
        n.push((s & 31) << 6 | l);
      }
    else if ((s & 240) === 224) {
      const l = o < r ? p[o] : 0;
      if (o >= r || (l & 192) !== 128 || s === 224 && l < 160 || s === 237 && l >= 160) n.push(65533);
      else if (o++, o >= r || (p[o] & 192) !== 128) n.push(65533);
      else {
        const c = p[o++] & 63;
        n.push((s & 31) << 12 | (l & 63) << 6 | c);
      }
    } else if ((s & 248) === 240) {
      const l = o < r ? p[o] : 0;
      if (s > 244 || o >= r || (l & 192) !== 128 || s === 240 && l < 144 || s === 244 && l >= 144) n.push(65533);
      else if (o++, o >= r || (p[o] & 192) !== 128) n.push(65533);
      else {
        const c = p[o++] & 63;
        if (o >= r || (p[o] & 192) !== 128) n.push(65533);
        else {
          const u = p[o++] & 63;
          let w = (s & 7) << 18 | (l & 63) << 12 | c << 6 | u;
          w -= 65536, n.push(w >>> 10 & 1023 | 55296), n.push(56320 | w & 1023);
        }
      }
    } else n.push(65533);
    n.length >= 4096 && (t += D.apply(String, n), n.length = 0);
  }
  return n.length > 0 && (t += D.apply(String, n)), t;
}
var D = String.fromCharCode;
function xt(e) {
  let t = o, r = new Array(e);
  for (let n = 0; n < e; n++) {
    const s = p[o++];
    if ((s & 128) > 0) {
      o = t;
      return;
    }
    r[n] = s;
  }
  return D.apply(String, r);
}
function bt(e) {
  if (e < 4)
    if (e < 2) {
      if (e === 0) return "";
      {
        let t = p[o++];
        if ((t & 128) > 1) {
          o -= 1;
          return;
        }
        return D(t);
      }
    } else {
      let t = p[o++], r = p[o++];
      if ((t & 128) > 0 || (r & 128) > 0) {
        o -= 2;
        return;
      }
      if (e < 3) return D(t, r);
      let n = p[o++];
      if ((n & 128) > 0) {
        o -= 3;
        return;
      }
      return D(t, r, n);
    }
  else {
    let t = p[o++], r = p[o++], n = p[o++], s = p[o++];
    if ((t & 128) > 0 || (r & 128) > 0 || (n & 128) > 0 || (s & 128) > 0) {
      o -= 4;
      return;
    }
    if (e < 6) {
      if (e === 4) return D(t, r, n, s);
      {
        let l = p[o++];
        if ((l & 128) > 0) {
          o -= 5;
          return;
        }
        return D(t, r, n, s, l);
      }
    } else if (e < 8) {
      let l = p[o++], c = p[o++];
      if ((l & 128) > 0 || (c & 128) > 0) {
        o -= 6;
        return;
      }
      if (e < 7) return D(t, r, n, s, l, c);
      let u = p[o++];
      if ((u & 128) > 0) {
        o -= 7;
        return;
      }
      return D(t, r, n, s, l, c, u);
    } else {
      let l = p[o++], c = p[o++], u = p[o++], w = p[o++];
      if ((l & 128) > 0 || (c & 128) > 0 || (u & 128) > 0 || (w & 128) > 0) {
        o -= 8;
        return;
      }
      if (e < 10) {
        if (e === 8) return D(t, r, n, s, l, c, u, w);
        {
          let m = p[o++];
          if ((m & 128) > 0) {
            o -= 9;
            return;
          }
          return D(t, r, n, s, l, c, u, w, m);
        }
      } else if (e < 12) {
        let m = p[o++], B = p[o++];
        if ((m & 128) > 0 || (B & 128) > 0) {
          o -= 10;
          return;
        }
        if (e < 11) return D(t, r, n, s, l, c, u, w, m, B);
        let I = p[o++];
        if ((I & 128) > 0) {
          o -= 11;
          return;
        }
        return D(t, r, n, s, l, c, u, w, m, B, I);
      } else {
        let m = p[o++], B = p[o++], I = p[o++], C = p[o++];
        if ((m & 128) > 0 || (B & 128) > 0 || (I & 128) > 0 || (C & 128) > 0) {
          o -= 12;
          return;
        }
        if (e < 14) {
          if (e === 12) return D(t, r, n, s, l, c, u, w, m, B, I, C);
          {
            let F = p[o++];
            if ((F & 128) > 0) {
              o -= 13;
              return;
            }
            return D(t, r, n, s, l, c, u, w, m, B, I, C, F);
          }
        } else {
          let F = p[o++], R = p[o++];
          if ((F & 128) > 0 || (R & 128) > 0) {
            o -= 14;
            return;
          }
          if (e < 15) return D(t, r, n, s, l, c, u, w, m, B, I, C, F, R);
          let L = p[o++];
          if ((L & 128) > 0) {
            o -= 15;
            return;
          }
          return D(t, r, n, s, l, c, u, w, m, B, I, C, F, R, L);
        }
      }
    }
  }
}
function Ot(e) {
  return O.copyBuffers ? Uint8Array.prototype.slice.call(p, o, o += e) : p.subarray(o, o += e);
}
var Xe = /* @__PURE__ */ new Float32Array(1), le = new Uint8Array(Xe.buffer, 0, 4);
function kt() {
  let e = p[o++], t = p[o++], r = (e & 127) >> 2;
  if (r === 31)
    return t || e & 3 ? NaN : e & 128 ? -1 / 0 : 1 / 0;
  if (r === 0) {
    let n = ((e & 3) << 8 | t) / 16777216;
    return e & 128 ? -n : n;
  }
  return le[3] = e & 128 | (r >> 1) + 56, le[2] = (e & 7) << 5 | t >> 3, le[1] = t << 5, le[0] = 0, Xe[0];
}
new Array(4096);
var se = class {
  constructor(e, t) {
    this.value = e, this.tag = t;
  }
};
v[0] = (e) => new Date(e);
v[1] = (e) => new Date(Math.round(e * 1e3));
v[2] = (e) => {
  let t = BigInt(0);
  for (let r = 0, n = e.byteLength; r < n; r++) t = BigInt(e[r]) + (t << BigInt(8));
  return t;
};
v[3] = (e) => BigInt(-1) - v[2](e);
v[4] = (e) => +(e[1] + "e" + e[0]);
v[5] = (e) => e[1] * Math.exp(e[0] * Math.log(2));
var Ye = (e, t) => {
  e = e - 57344;
  let r = P[e];
  r && r.isShared && ((P.restoreStructures || (P.restoreStructures = []))[e] = r), P[e] = t, t.read = We(t);
};
v[qe] = (e) => {
  let t = e.length, r = e[1];
  Ye(e[0], r);
  let n = {};
  for (let s = 2; s < t; s++) {
    let l = r[s - 2];
    n[J(l)] = e[s];
  }
  return n;
};
var vt = v[qe];
v[14] = (e) => T ? T[0].slice(T.position0, T.position0 += e) : new se(e, 14);
v[15] = (e) => T ? T[1].slice(T.position1, T.position1 += e) : new se(e, 15);
var It = {
  Error,
  RegExp
};
v[27] = (e) => (It[e[0]] || Error)(e[1], e[2]);
var Et = (e) => {
  if (!(o < _)) throw $();
  if (p[o++] != 132) throw new Error("Packed values structure must be followed by a 4 element array");
  let t = e();
  if (!Array.isArray(t) || !t.length) throw new Error("Packed values structure must be followed by a 4 element array");
  return V = V ? t.concat(V.slice(t.length)) : t, V.prefixes = e(), V.suffixes = e(), e();
};
Et.handlesRead = !0;
v[51] = Et;
v[ft] = (e) => {
  if (!V)
    if (O.getShared) Qe();
    else return new se(e, ft);
  if (typeof e == "number") return V[16 + (e >= 0 ? 2 * e : -2 * e - 1)];
  throw new Error("No support for non-integer packed references yet");
};
v[28] = (e) => {
  W || (W = /* @__PURE__ */ new Map(), W.id = 0);
  let t = W.id++, r = o, n = p[o], s;
  n >> 5 == 4 ? s = [] : s = {};
  let l = { target: s };
  W.set(t, l);
  let c = e();
  return l.used ? (Object.getPrototypeOf(s) !== Object.getPrototypeOf(c) && (o = r, s = c, W.set(t, { target: s }), c = e()), Object.assign(s, c)) : (l.target = c, c);
};
v[28].handlesRead = !0;
v[29] = (e) => {
  let t = W.get(e);
  return t.used = !0, t.target;
};
v[258] = (e) => new Set(e);
(v[259] = (e) => {
  let t = O;
  if (t.mapsAsObjects) {
    t.mapsAsObjects = !1, G = !0;
    try {
      return e();
    } finally {
      G && (t.mapsAsObjects = !0, G = !1);
    }
  }
  return e();
}).handlesRead = !0;
function oe(e, t) {
  return typeof e == "string" ? e + t : e instanceof Array ? e.concat(t) : Object.assign({}, e, t);
}
function ie() {
  if (!V)
    if (O.getShared) Qe();
    else throw new Error("No packed values available");
  return V;
}
var Ut = 1399353956;
Ke.push((e, t) => {
  if (e >= 225 && e <= 255) return oe(ie().prefixes[e - 224], t);
  if (e >= 28704 && e <= 32767) return oe(ie().prefixes[e - 28672], t);
  if (e >= 1879052288 && e <= 2147483647) return oe(ie().prefixes[e - 1879048192], t);
  if (e >= 216 && e <= 223) return oe(t, ie().suffixes[e - 216]);
  if (e >= 27647 && e <= 28671) return oe(t, ie().suffixes[e - 27639]);
  if (e >= 1811940352 && e <= 1879048191) return oe(t, ie().suffixes[e - 1811939328]);
  if (e == Ut) return {
    packedValues: V,
    structures: P.slice(0),
    version: t
  };
  if (e == 55799) return t;
});
var Bt = new Uint8Array(new Uint16Array([1]).buffer)[0] == 1, ct = [
  Uint8Array,
  Uint8ClampedArray,
  Uint16Array,
  Uint32Array,
  typeof BigUint64Array > "u" ? { name: "BigUint64Array" } : BigUint64Array,
  Int8Array,
  Int16Array,
  Int32Array,
  typeof BigInt64Array > "u" ? { name: "BigInt64Array" } : BigInt64Array,
  Float32Array,
  Float64Array
], Rt = [
  64,
  68,
  69,
  70,
  71,
  72,
  77,
  78,
  79,
  85,
  86
];
for (let e = 0; e < ct.length; e++) _t(ct[e], Rt[e]);
function _t(e, t) {
  let r = "get" + e.name.slice(0, -5), n;
  typeof e == "function" ? n = e.BYTES_PER_ELEMENT : e = null;
  for (let s = 0; s < 2; s++) {
    if (!s && n == 1) continue;
    let l = n == 2 ? 1 : n == 4 ? 2 : n == 8 ? 3 : 0;
    v[s ? t : t - 4] = n == 1 || s == Bt ? (c) => {
      if (!e) throw new Error("Could not find typed array for code " + t);
      return !O.copyBuffers && (n === 1 || n === 2 && !(c.byteOffset & 1) || n === 4 && !(c.byteOffset & 3) || n === 8 && !(c.byteOffset & 7)) ? new e(c.buffer, c.byteOffset, c.byteLength >> l) : new e(Uint8Array.prototype.slice.call(c, 0).buffer);
    } : (c) => {
      if (!e) throw new Error("Could not find typed array for code " + t);
      let u = new DataView(c.buffer, c.byteOffset, c.byteLength), w = c.length >> l, m = new e(w), B = u[r];
      for (let I = 0; I < w; I++) m[I] = B.call(u, I << l, s);
      return m;
    };
  }
}
function Pt() {
  let e = ce(), t = o + x();
  for (let n = 2; n < e; n++) {
    let s = ce();
    o += s;
  }
  let r = o;
  return o = t, T = [Je(ce()), Je(ce())], T.position0 = 0, T.position1 = 0, T.postBundlePosition = o, o = r, x();
}
function ce() {
  if (!(o < _)) throw $();
  let e = p[o++] & 31;
  if (e > 23) switch (e) {
    case 24:
      if (o >= _) throw $();
      e = p[o++];
      break;
    case 25:
      if (o + 2 > _) throw $();
      e = N.getUint16(o), o += 2;
      break;
    case 26:
      if (o + 4 > _) throw $();
      e = N.getUint32(o), o += 4;
  }
  return e;
}
function Qe() {
  if (O.getShared) {
    let e = He(() => (p = null, O.getShared())) || {}, t = e.structures || [];
    O.sharedVersion = e.version, V = O.sharedValues = e.packedValues, P === !0 ? O.structures = P = t : P.splice.apply(P, [0, t.length].concat(t));
  }
}
function He(e) {
  let t = ee, r = te, n = ue, s = _, l = o, c = ze, u = xe, w = ge, m = Me, B = Ne, I = W, C = T, F = V, R = new Uint8Array(p.slice(0, _)), L = P, de = O, ae = we, M = G, he = Oe;
  ee = 0, te && (ue = te), te = null, G = !1;
  try {
    return e();
  } catch (z) {
    throw z && (typeof z == "object" || typeof z == "function") && mt.add(z), z;
  } finally {
    ee = t, te = r, ue = n, _ = s, o = l, ze = c, xe = u, ge = w, Me = m, Ne = B, W = I, T = C, V = F, p = R, we = ae, P = L, O = de, G = M, Oe = he, N = new DataView(p.buffer, p.byteOffset, p.byteLength);
  }
}
function Ee() {
  p = null, W = null, P = null;
}
var ke = /* @__PURE__ */ new Map(), ee = 0, te, ut = /* @__PURE__ */ new Map([[qe, vt], [259, v[259]]]);
function jt(e) {
  return ut.has(e) && v[e] === ut.get(e);
}
function Tt(e, t) {
  return e >= Le && t.structures && t.structures[e & 8191];
}
function Dt(e, t, r) {
  if (e === 4) {
    if (t > ne) throw new Error(`Array length exceeds ${ne}`);
  } else if (r) {
    if (t > X) throw new Error(`Property count exceeds ${X}`);
  } else if (t > q) throw new Error(`Map size exceeds ${q}`);
}
function Ft(e, t, r) {
  if (!ke.size) return e.decodeMultiple(t);
  const s = ee, l = ue, c = te, u = [];
  ee = r, te = l;
  try {
    for (const [w, m] of ke) {
      if (!m.handlesRead) continue;
      const B = v[w], I = (C) => {
        if (!ee || o >= ee) return m(C);
        let F = 0, R;
        const L = m(() => {
          if (F++)
            throw R = /* @__PURE__ */ new Error("Tag " + w + ": fragmented decoding cannot frame multi-item handlesRead extensions"), R;
          return C();
        });
        if (R) throw R;
        return L;
      };
      I.handlesRead = !0, u.push([
        w,
        B,
        I
      ]), v[w] = I;
    }
    return e.decodeMultiple(t);
  } finally {
    ee = s, te = c, ue = l;
    for (const [w, m, B] of u) v[w] === B && (v[w] = m);
  }
}
var Q = {
  getTag: Tt,
  isBuiltinTag: jt,
  checkContainer: Dt,
  decode: Ft,
  get readThreshold() {
    return Ge;
  }
};
function Ct(e) {
  v[e.tag] = e.decode, typeof e.decode == "function" ? ke.set(e.tag, e.decode) : ke.delete(e.tag);
}
function Gt(e) {
  e.maxMapSize && (q = e.maxMapSize), e.maxArraySize && (ne = e.maxArraySize), e.maxObjectSize && (Ve = e.maxObjectSize), X = Math.min(Ve, q);
}
var Be = new Array(147);
for (let e = 0; e < 256; e++) Be[e] = +("1e" + Math.floor(45.15 - e * 0.30103));
var ve = new Ze({ useRecords: !1 }), Zt = ve.decode, Xt = ve.decodeMultiple, Lt = {
  NEVER: 0,
  ALWAYS: 1,
  DECIMAL_ROUND: 3,
  DECIMAL_FIT: 4
};
function Qt(e) {
  Xe[0] = e;
  let t = Be[(le[3] & 127) << 1 | le[2] >> 7];
  return (t * e + (e > 0 ? 0.5 : -0.5) >> 0) / t;
}
var Se;
try {
  Se = new TextEncoder();
} catch {
}
var Ie, et, Re = typeof globalThis == "object" && globalThis.Buffer, me = typeof Re < "u", Pe = me ? Re.allocUnsafeSlow : Uint8Array, dt = me ? Re : Uint8Array, ht = 256, yt = me ? 4294967296 : 2144337920, je, f, U, i = 0, Z, j = null, Vt = 61440, Nt = /[\u0080-\uFFFF]/, K = /* @__PURE__ */ Symbol("record-id"), tt = class extends Ze {
  constructor(e) {
    super(e), this.offset = 0;
    let t, r, n, s, l;
    e = e || {};
    let c = dt.prototype.utf8Write ? function(a, g) {
      return f.utf8Write(a, g, f.byteLength - g);
    } : Se && Se.encodeInto ? function(a, g) {
      return Se.encodeInto(a, f.subarray(g)).written;
    } : !1, u = this, w = e.structures || e.saveStructures, m = e.maxSharedStructures;
    if (m == null && (m = w ? 128 : 0), m > 8190) throw new Error("Maximum maxSharedStructure is 8190");
    let B = e.sequential;
    B && (m = 0), this.structures || (this.structures = []), this.saveStructures && (this.saveShared = this.saveStructures);
    let I, C, F = e.sharedValues, R;
    if (F) {
      R = /* @__PURE__ */ Object.create(null);
      for (let a = 0, g = F.length; a < g; a++) R[F[a]] = a;
    }
    let L = [], de = 0, ae = 0;
    this.mapEncode = function(a, g) {
      return this._keyMap && !this._mapped && a.constructor.name === "Array" && (a = a.map((h) => this.encodeKeys(h))), this.encode(a, g);
    }, this.encode = function(a, g) {
      if (f || (f = new Pe(8192), U = new DataView(f.buffer, 0, 8192), i = 0), Z = f.length - 10, Z - i < 2048 ? (f = new Pe(f.length), U = new DataView(f.buffer, 0, f.length), Z = f.length - 10, i = 0) : g === 512 && (i = i + 7 & 2147483640), t = i, u.useSelfDescribedHeader && (U.setUint32(i, 3654940416), i += 3), l = u.structuredClone ? /* @__PURE__ */ new Map() : null, u.bundleStrings && typeof a != "string" ? (j = [], j.size = 1 / 0) : j = null, r = u.structures, r) {
        if (r.uninitialized) {
          let y = u.getShared() || {};
          u.structures = r = y.structures || [], u.sharedVersion = y.version;
          let d = u.sharedValues = y.packedValues;
          if (d) {
            R = {};
            for (let b = 0, E = d.length; b < E; b++) R[d[b]] = b;
          }
        }
        let h = r.length;
        if (h > m && !B && (h = m), !r.transitions) {
          r.transitions = /* @__PURE__ */ Object.create(null);
          for (let y = 0; y < h; y++) {
            let d = r[y];
            if (!d) continue;
            let b, E = r.transitions;
            for (let S = 0, A = d.length; S < A; S++) {
              E[K] === void 0 && (E[K] = y);
              let k = d[S];
              b = E[k], b || (b = E[k] = /* @__PURE__ */ Object.create(null)), E = b;
            }
            E[K] = y | 1048576;
          }
        }
        B || (r.nextId = h);
      }
      if (n && (n = !1), s = r || [], C = R, e.pack) {
        let h = /* @__PURE__ */ new Map();
        if (h.values = [], h.encoder = u, h.maxValues = e.maxPrivatePackedValues || (R ? 16 : 1 / 0), h.objectMap = R || !1, h.samplingPackedValues = I, Ae(a, h), h.values.length > 0) {
          f[i++] = 216, f[i++] = 51, H(4);
          let y = h.values;
          M(y), H(0), H(0), C = Object.create(R || null);
          for (let d = 0, b = y.length; d < b; d++) C[y[d]] = d;
        }
      }
      je = g & De;
      try {
        if (je) return;
        if (M(a), j && j.position && gt(t, M), u.offset = i, l && l.idsToInsert) {
          i += l.idsToInsert.length * 2, i > Z && z(i), u.offset = i;
          let h = $t(f.subarray(t, i), l.idsToInsert);
          return l = null, h;
        }
        return g & 512 ? (f.start = t, f.end = i, f) : f.subarray(t, i);
      } finally {
        if (r) {
          if (ae < 10 && ae++, r.length > m && (r.length = m), de > 1e4)
            r.transitions = null, ae = 0, de = 0, L.length > 0 && (L = []);
          else if (L.length > 0 && !B) {
            for (let h = 0, y = L.length; h < y; h++) L[h][K] = void 0;
            L = [];
          }
        }
        if (n && u.saveShared) {
          u.structures.length > m && (u.structures = u.structures.slice(0, m));
          let h = f.subarray(t, i);
          return u.updateSharedData() === !1 ? u.encode(a) : h;
        }
        g & 1024 && (i = t);
      }
    }, this.findCommonStringsToPack = () => (I = /* @__PURE__ */ new Map(), R || (R = /* @__PURE__ */ Object.create(null)), (a) => {
      let g = a && a.threshold || 4, h = this.pack ? a.maxPrivatePackedValues || 16 : 0;
      F || (F = this.sharedValues = []);
      for (let [y, d] of I) d.count > g && (R[y] = h++, F.push(y), n = !0);
      for (; this.saveShared && this.updateSharedData() === !1; ) ;
      I = null;
    });
    const M = (a) => {
      i > Z && (f = z(i));
      var g = typeof a, h;
      if (g === "string") {
        if (C) {
          let E = C[a];
          if (E >= 0) {
            E < 16 ? f[i++] = E + 224 : (f[i++] = 198, E & 1 ? M(15 - E >> 1) : M(E - 16 >> 1));
            return;
          } else if (I && !e.pack) {
            let S = I.get(a);
            S ? S.count++ : I.set(a, { count: 1 });
          }
        }
        let y = a.length;
        if (j && y >= 4 && y < 1024) {
          if ((j.size += y) > Vt) {
            let S, A = (j[0] ? j[0].length * 3 + j[1].length : 0) + 10;
            i + A > Z && (f = z(i + A)), f[i++] = 217, f[i++] = 223, f[i++] = 249, f[i++] = j.position ? 132 : 130, f[i++] = 26, S = i - t, i += 4, j.position && gt(t, M), j = ["", ""], j.size = 0, j.position = S;
          }
          let E = Nt.test(a);
          j[E ? 0 : 1] += a, f[i++] = E ? 206 : 207, M(y);
          return;
        }
        let d;
        y < 32 ? d = 1 : y < 256 ? d = 2 : y < 65536 ? d = 3 : d = 5;
        let b = y * 3;
        if (i + b > Z && (f = z(i + b)), y < 64 || !c) {
          let E, S, A, k = i + d;
          for (E = 0; E < y; E++)
            S = a.charCodeAt(E), S < 128 ? f[k++] = S : S < 2048 ? (f[k++] = S >> 6 | 192, f[k++] = S & 63 | 128) : (S & 64512) === 55296 && ((A = a.charCodeAt(E + 1)) & 64512) === 56320 ? (S = 65536 + ((S & 1023) << 10) + (A & 1023), E++, f[k++] = S >> 18 | 240, f[k++] = S >> 12 & 63 | 128, f[k++] = S >> 6 & 63 | 128, f[k++] = S & 63 | 128) : (f[k++] = S >> 12 | 224, f[k++] = S >> 6 & 63 | 128, f[k++] = S & 63 | 128);
          h = k - i - d;
        } else h = c(a, i + d, b);
        h < 24 ? f[i++] = 96 | h : h < 256 ? (d < 2 && f.copyWithin(i + 2, i + 1, i + 1 + h), f[i++] = 120, f[i++] = h) : h < 65536 ? (d < 3 && f.copyWithin(i + 3, i + 2, i + 2 + h), f[i++] = 121, f[i++] = h >> 8, f[i++] = h & 255) : (d < 5 && f.copyWithin(i + 5, i + 3, i + 3 + h), f[i++] = 122, U.setUint32(i, h), i += 4), i += h;
      } else if (g === "number")
        if (!this.alwaysUseFloat && a >>> 0 === a)
          a < 24 ? f[i++] = a : a < 256 ? (f[i++] = 24, f[i++] = a) : a < 65536 ? (f[i++] = 25, f[i++] = a >> 8, f[i++] = a & 255) : (f[i++] = 26, U.setUint32(i, a), i += 4);
        else if (!this.alwaysUseFloat && a >> 0 === a)
          a >= -24 ? f[i++] = 31 - a : a >= -256 ? (f[i++] = 56, f[i++] = ~a) : a >= -65536 ? (f[i++] = 57, U.setUint16(i, ~a), i += 2) : (f[i++] = 58, U.setUint32(i, ~a), i += 4);
        else if (!this.alwaysUseFloat && a < 0 && a >= -4294967296 && Math.floor(a) === a)
          f[i++] = 58, U.setUint32(i, -1 - a), i += 4;
        else {
          let y;
          if ((y = this.useFloat32) > 0 && a < 4294967296 && a >= -2147483648) {
            f[i++] = 250, U.setFloat32(i, a);
            let d;
            if (y < 4 || (d = a * Be[(f[i] & 127) << 1 | f[i + 1] >> 7]) >> 0 === d) {
              i += 4;
              return;
            } else i--;
          }
          f[i++] = 251, U.setFloat64(i, a), i += 8;
        }
      else if (g === "object")
        if (!a) f[i++] = 246;
        else {
          if (l) {
            let d = l.get(a);
            if (d) {
              if (f[i++] = 216, f[i++] = 29, f[i++] = 25, !d.references) {
                let b = l.idsToInsert || (l.idsToInsert = []);
                d.references = [], b.push(d);
              }
              d.references.push(i - t), i += 2;
              return;
            } else l.set(a, { offset: i - t });
          }
          let y = a.constructor;
          if (y === Object)
            this.skipFunction === !0 && (a = Object.fromEntries([...Object.keys(a).filter((d) => typeof a[d] != "function").map((d) => [d, a[d]])])), he(a);
          else if (y === Array) {
            h = a.length, h < 24 ? f[i++] = 128 | h : H(h);
            for (let d = 0; d < h; d++) M(a[d]);
          } else if (y === Map)
            if ((this.mapsAsObjects ? this.useTag259ForMaps !== !1 : this.useTag259ForMaps) && (f[i++] = 217, f[i++] = 1, f[i++] = 3), h = a.size, h < 24 ? f[i++] = 160 | h : h < 256 ? (f[i++] = 184, f[i++] = h) : h < 65536 ? (f[i++] = 185, f[i++] = h >> 8, f[i++] = h & 255) : (f[i++] = 186, U.setUint32(i, h), i += 4), u.keyMap) for (let [d, b] of a)
              M(u.encodeKey(d)), M(b);
            else for (let [d, b] of a)
              M(d), M(b);
          else {
            for (let d = 0, b = Ie.length; d < b; d++) {
              let E = et[d];
              if (a instanceof E) {
                let S = Ie[d], A = S.tag;
                A == null && (A = S.getTag && S.getTag.call(this, a)), A < 24 ? f[i++] = 192 | A : A < 256 ? (f[i++] = 216, f[i++] = A) : A < 65536 ? (f[i++] = 217, f[i++] = A >> 8, f[i++] = A & 255) : A > -1 && (f[i++] = 218, U.setUint32(i, A), i += 4), S.encode.call(this, a, M, z);
                return;
              }
            }
            if (a[Symbol.iterator]) {
              if (je) {
                let d = /* @__PURE__ */ new Error("Iterable should be serialized as iterator");
                throw d.iteratorNotHandled = !0, d;
              }
              f[i++] = 159;
              for (let d of a) M(d);
              f[i++] = 255;
              return;
            }
            if (a[Symbol.asyncIterator] || Te(a)) {
              let d = /* @__PURE__ */ new Error("Iterable/blob should be serialized as iterator");
              throw d.iteratorNotHandled = !0, d;
            }
            if (this.useToJSON && a.toJSON) {
              const d = a.toJSON();
              if (d !== a) return M(d);
            }
            if (y === DataView) {
              Ue(new Uint8Array(a.buffer, a.byteOffset, a.byteLength), z);
              return;
            }
            he(a);
          }
        }
      else if (g === "boolean") f[i++] = a ? 245 : 244;
      else if (g === "bigint") {
        if (a < BigInt(1) << BigInt(64) && a >= 0)
          f[i++] = 27, U.setBigUint64(i, a);
        else if (a > -(BigInt(1) << BigInt(64)) && a < 0)
          f[i++] = 59, U.setBigUint64(i, -a - BigInt(1));
        else if (this.largeBigIntToFloat)
          f[i++] = 251, U.setFloat64(i, Number(a));
        else {
          a >= BigInt(0) ? f[i++] = 194 : (f[i++] = 195, a = BigInt(-1) - a);
          let y = [];
          for (; a; )
            y.push(Number(a & BigInt(255))), a >>= BigInt(8);
          Ue(new Uint8Array(y.reverse()), z);
          return;
        }
        i += 8;
      } else if (g === "undefined") f[i++] = 247;
      else throw new Error("Unknown type: " + g);
    }, he = this.useRecords === !1 ? this.variableMapSize ? (a) => {
      let g = Object.keys(a), h = Object.values(a), y = g.length;
      if (y < 24 ? f[i++] = 160 | y : y < 256 ? (f[i++] = 184, f[i++] = y) : y < 65536 ? (f[i++] = 185, f[i++] = y >> 8, f[i++] = y & 255) : (f[i++] = 186, U.setUint32(i, y), i += 4), u.keyMap) for (let d = 0; d < y; d++)
        M(u.encodeKey(g[d])), M(h[d]);
      else for (let d = 0; d < y; d++)
        M(g[d]), M(h[d]);
    } : (a) => {
      f[i++] = 185;
      let g = i - t;
      i += 2;
      let h = 0;
      if (u.keyMap)
        for (let y in a) (typeof a.hasOwnProperty != "function" || a.hasOwnProperty(y)) && (M(u.encodeKey(y)), M(a[y]), h++);
      else for (let y in a) (typeof a.hasOwnProperty != "function" || a.hasOwnProperty(y)) && (M(y), M(a[y]), h++);
      if (h < 65536)
        f[g++ + t] = h >> 8, f[g + t] = h & 255;
      else {
        i + 2 > Z && z(i + 2);
        let y = g + t;
        f.copyWithin(y + 4, y + 2, i), i += 2, f[y - 1] = 186, U.setUint32(y, h);
      }
    } : (a, g) => {
      let h, y = s.transitions || (s.transitions = /* @__PURE__ */ Object.create(null)), d = 0, b = 0, E, S;
      if (this.keyMap) {
        S = Object.keys(a).map((k) => this.encodeKey(k)), b = S.length;
        for (let k = 0; k < b; k++) {
          let at = S[k];
          h = y[at], h || (h = y[at] = /* @__PURE__ */ Object.create(null), d++), y = h;
        }
      } else for (let k in a) (typeof a.hasOwnProperty != "function" || a.hasOwnProperty(k)) && (h = y[k], h || (y[K] & 1048576 && (E = y[K] & 65535), h = y[k] = /* @__PURE__ */ Object.create(null), d++), y = h, b++);
      let A = y[K];
      if (A !== void 0)
        A &= 65535, f[i++] = 217, f[i++] = A >> 8 | 224, f[i++] = A & 255;
      else if (S || (S = y.__keys__ || (y.__keys__ = Object.keys(a))), E === void 0 ? (A = s.nextId++, A || (A = 0, s.nextId = 1), A >= ht && (s.nextId = (A = m) + 1)) : A = E, s[A] = S, A < m) {
        f[i++] = 217, f[i++] = A >> 8 | 224, f[i++] = A & 255, y = s.transitions;
        for (let k = 0; k < b; k++)
          (y[K] === void 0 || y[K] & 1048576) && (y[K] = A), y = y[S[k]];
        y[K] = A | 1048576, n = !0;
      } else {
        if (y[K] = A, U.setUint32(i, 3655335680), i += 3, d && (de += ae * d), L.length >= ht - m && (L.shift()[K] = void 0), L.push(y), H(b + 2), M(57344 + A), M(S), g) return;
        for (let k in a) (typeof a.hasOwnProperty != "function" || a.hasOwnProperty(k)) && M(a[k]);
        return;
      }
      if (b < 24 ? f[i++] = 128 | b : H(b), !g)
        for (let k in a) (typeof a.hasOwnProperty != "function" || a.hasOwnProperty(k)) && M(a[k]);
    }, z = (a) => {
      let g;
      if (a > 16777216) {
        if (a - t > yt) throw new Error("Encoded buffer would be larger than maximum buffer size");
        g = Math.min(yt, Math.round(Math.max((a - t) * (a > 67108864 ? 1.25 : 2), 4194304) / 4096) * 4096);
      } else g = (Math.max(a - t << 2, f.length - 1) >> 12) + 1 << 12;
      let h = new Pe(g);
      return U = new DataView(h.buffer, 0, g), f.copy ? f.copy(h, 0, t, a) : h.set(f.slice(t, a)), i -= t, t = 0, Z = h.length - 10, f = h;
    };
    let re = 100, it = 1e3;
    this.encodeAsIterable = function(a, g) {
      return nt(a, g, fe);
    }, this.encodeAsAsyncIterable = function(a, g) {
      return nt(a, g, st);
    };
    function* fe(a, g, h) {
      let y = a.constructor;
      if (y === Object) {
        let d = u.useRecords !== !1;
        d ? he(a, !0) : pt(Object.keys(a).length, 160);
        for (let b in a) {
          let E = a[b];
          d || M(b), E && typeof E == "object" ? g[b] ? yield* fe(E, g[b]) : yield* _e(E, g, b) : M(E);
        }
      } else if (y === Array) {
        let d = a.length;
        H(d);
        for (let b = 0; b < d; b++) {
          let E = a[b];
          E && (typeof E == "object" || i - t > re) ? g.element ? yield* fe(E, g.element) : yield* _e(E, g, "element") : M(E);
        }
      } else if (a[Symbol.iterator] && !a.buffer) {
        f[i++] = 159;
        for (let d of a) d && (typeof d == "object" || i - t > re) ? g.element ? yield* fe(d, g.element) : yield* _e(d, g, "element") : M(d);
        f[i++] = 255;
      } else Te(a) ? (pt(a.size, 64), yield f.subarray(t, i), yield a, ye()) : a[Symbol.asyncIterator] ? (f[i++] = 159, yield f.subarray(t, i), yield a, ye(), f[i++] = 255) : M(a);
      h && i > t ? yield f.subarray(t, i) : i - t > re && (yield f.subarray(t, i), ye());
    }
    function* _e(a, g, h) {
      let y = i - t;
      try {
        M(a), i - t > re && (yield f.subarray(t, i), ye());
      } catch (d) {
        if (d.iteratorNotHandled)
          g[h] = {}, i = t + y, yield* fe.call(this, a, g[h]);
        else throw d;
      }
    }
    function ye() {
      re = it, u.encode(null, De);
    }
    function nt(a, g, h) {
      return g && g.chunkThreshold ? re = it = g.chunkThreshold : re = 100, a && typeof a == "object" ? (u.encode(null, De), h(a, u.iterateProperties || (u.iterateProperties = {}), !0)) : [u.encode(a)];
    }
    async function* st(a, g) {
      for (let h of fe(a, g, !0)) {
        let y = h.constructor;
        if (y === dt || y === Uint8Array) yield h;
        else if (Te(h)) {
          let d = h.stream().getReader(), b;
          for (; !(b = await d.read()).done; ) yield b.value;
        } else if (h[Symbol.asyncIterator]) for await (let d of h)
          ye(), d ? yield* st(d, g.async || (g.async = {})) : yield u.encode(d);
        else yield h;
      }
    }
  }
  useBuffer(e) {
    f = e, U = new DataView(f.buffer, f.byteOffset, f.byteLength), i = 0;
  }
  clearSharedData() {
    this.structures && (this.structures = []), this.sharedValues && (this.sharedValues = void 0);
  }
  updateSharedData() {
    let e = this.sharedVersion || 0;
    this.sharedVersion = e + 1;
    let t = this.structures.slice(0), r = new St(t, this.sharedValues, this.sharedVersion), n = this.saveShared(r, (s) => (s && s.version || 0) == e);
    return n === !1 ? (r = this.getShared() || {}, this.structures = r.structures || [], this.sharedValues = r.packedValues, this.sharedVersion = r.version, this.structures.nextId = this.structures.length) : t.forEach((s, l) => this.structures[l] = s), n;
  }
};
function pt(e, t) {
  e < 24 ? f[i++] = t | e : e < 256 ? (f[i++] = t | 24, f[i++] = e) : e < 65536 ? (f[i++] = t | 25, f[i++] = e >> 8, f[i++] = e & 255) : (f[i++] = t | 26, U.setUint32(i, e), i += 4);
}
var St = class {
  constructor(e, t, r) {
    this.structures = e, this.packedValues = t, this.version = r;
  }
};
function H(e) {
  e < 24 ? f[i++] = 128 | e : e < 256 ? (f[i++] = 152, f[i++] = e) : e < 65536 ? (f[i++] = 153, f[i++] = e >> 8, f[i++] = e & 255) : (f[i++] = 154, U.setUint32(i, e), i += 4);
}
var zt = typeof Blob > "u" ? function() {
} : Blob;
function Te(e) {
  if (e instanceof zt) return !0;
  let t = e[Symbol.toStringTag];
  return t === "Blob" || t === "File";
}
function Ae(e, t) {
  switch (typeof e) {
    case "string":
      if (e.length > 3) {
        if (t.objectMap[e] > -1 || t.values.length >= t.maxValues) return;
        let n = t.get(e);
        if (n)
          ++n.count == 2 && t.values.push(e);
        else if (t.set(e, { count: 1 }), t.samplingPackedValues) {
          let s = t.samplingPackedValues.get(e);
          s ? s.count++ : t.samplingPackedValues.set(e, { count: 1 });
        }
      }
      break;
    case "object":
      if (e)
        if (e instanceof Array) for (let n = 0, s = e.length; n < s; n++) Ae(e[n], t);
        else {
          let n = !t.encoder.useRecords;
          for (var r in e) e.hasOwnProperty(r) && (n && Ae(r, t), Ae(e[r], t));
        }
      break;
    case "function":
      console.log(e);
  }
}
var Kt = new Uint8Array(new Uint16Array([1]).buffer)[0] == 1;
et = [
  Date,
  Set,
  Error,
  RegExp,
  se,
  ArrayBuffer,
  Uint8Array,
  Uint8ClampedArray,
  Uint16Array,
  Uint32Array,
  typeof BigUint64Array > "u" ? function() {
  } : BigUint64Array,
  Int8Array,
  Int16Array,
  Int32Array,
  typeof BigInt64Array > "u" ? function() {
  } : BigInt64Array,
  Float32Array,
  Float64Array,
  St
];
Ie = [
  {
    tag: 1,
    encode(e, t) {
      let r = e.getTime() / 1e3;
      (this.useTimestamp32 || e.getMilliseconds() === 0) && r >= 0 && r < 4294967296 ? (f[i++] = 26, U.setUint32(i, r), i += 4) : (f[i++] = 251, U.setFloat64(i, r), i += 8);
    }
  },
  {
    tag: 258,
    encode(e, t) {
      t(Array.from(e));
    }
  },
  {
    tag: 27,
    encode(e, t) {
      t([e.name, e.message]);
    }
  },
  {
    tag: 27,
    encode(e, t) {
      t([
        "RegExp",
        e.source,
        e.flags
      ]);
    }
  },
  {
    getTag(e) {
      return e.tag;
    },
    encode(e, t) {
      t(e.value);
    }
  },
  { encode(e, t, r) {
    Ue(e, r);
  } },
  {
    getTag(e) {
      if (e.constructor === Uint8Array && (this.tagUint8Array || me && this.tagUint8Array !== !1))
        return 64;
    },
    encode(e, t, r) {
      Ue(e, r);
    }
  },
  Y(68, 1),
  Y(69, 2),
  Y(70, 4),
  Y(71, 8),
  Y(72, 1),
  Y(77, 2),
  Y(78, 4),
  Y(79, 8),
  Y(85, 4),
  Y(86, 8),
  { encode(e, t) {
    let r = e.packedValues || [], n = e.structures || [];
    if (r.values.length > 0) {
      f[i++] = 216, f[i++] = 51, H(4);
      let s = r.values;
      t(s), H(0), H(0), packedObjectMap = Object.create(sharedPackedObjectMap || null);
      for (let l = 0, c = s.length; l < c; l++) packedObjectMap[s[l]] = l;
    }
    if (n) {
      U.setUint32(i, 3655335424), i += 3;
      let s = n.slice(0);
      s.unshift(57344), s.push(new se(e.version, 1399353956)), t(s);
    } else t(new se(e.version, 1399353956));
  } }
];
function Y(e, t) {
  return !Kt && t > 1 && (e -= 4), {
    tag: e,
    encode: function(n, s) {
      let l = n.byteLength, c = n.byteOffset || 0, u = n.buffer || n;
      s(me ? Re.from(u, c, l) : new Uint8Array(u, c, l));
    }
  };
}
function Ue(e, t) {
  let r = e.byteLength;
  r < 24 ? f[i++] = 64 + r : r < 256 ? (f[i++] = 88, f[i++] = r) : r < 65536 ? (f[i++] = 89, f[i++] = r >> 8, f[i++] = r & 255) : (f[i++] = 90, U.setUint32(i, r), i += 4), i + r >= f.length && t(i + r), f.set(e.buffer ? e : new Uint8Array(e), i), i += r;
}
function $t(e, t) {
  let r, n = t.length * 2, s = e.length - n;
  t.sort((l, c) => l.offset > c.offset ? 1 : -1);
  for (let l = 0; l < t.length; l++) {
    let c = t[l];
    c.id = l;
    for (let u of c.references)
      e[u++] = l >> 8, e[u] = l & 255;
  }
  for (; r = t.pop(); ) {
    let l = r.offset;
    e.copyWithin(l + n, l, s), n -= 2;
    let c = l + n;
    e[c++] = 216, e[c++] = 28, s = l;
  }
  return e;
}
function gt(e, t) {
  U.setUint32(j.position + e, i - j.position - e + 1);
  let r = j;
  j = null, t(r[0]), t(r[1]);
}
function er(e) {
  if (e.Class) {
    if (!e.encode) throw new Error("Extension has no encode function");
    et.unshift(e.Class), Ie.unshift(e);
  }
  Ct(e);
}
var rt = new tt({ useRecords: !1 }), tr = rt.encode, rr = rt.encodeAsIterable, ir = rt.encodeAsAsyncIterable, { NEVER: nr, ALWAYS: sr, DECIMAL_ROUND: ar, DECIMAL_FIT: fr } = Lt, or = 512;
var De = 2048, Wt = class {
  constructor(e) {
    this.decoder = e, this.frames = [], this.records = /* @__PURE__ */ new Map(), this.readers = /* @__PURE__ */ new Map(), this.reset();
  }
  reset() {
    this.position = 0, this.depth = 0, this.neededLength = 0, this.postBundlePosition = 0, this.headers = 0, this.mapsAsObjects = !!this.decoder.mapsAsObjects, this.restoreMap = !1, this.records.clear(), this.readers.clear(), this.push("items", 1);
  }
  push(e, t) {
    if (this.depth === 16384) throw new RangeError("Maximum CBOR nesting depth exceeded");
    const r = this.frames[this.depth] || (this.frames[this.depth] = {});
    return r.kind = e, r.remaining = t, r.stage = 0, r.id = void 0, r.restoreMap = !1, r.legacy = !1, r.definition = void 0, r.limitMajor = 0, r.count = 0, this.depth++, r;
  }
  header(e, t, r = !1) {
    const n = this.position;
    if (n >= t)
      return this.neededLength = n + 1, !1;
    const s = e[n], l = s >> 5, c = s & 31, u = c < 24 || r && c > 26 ? 0 : c === 24 ? 1 : c === 25 ? 2 : c === 26 ? 4 : c === 27 ? 8 : 0;
    if (!r && c >= 28 && c <= 30) throw new Error("Unknown token " + c);
    if (n + 1 + u > t)
      return this.neededLength = n + 1 + u, !1;
    let w = c;
    if (u) {
      w = 0;
      for (let m = n + 1; m <= n + u; m++) w = w * 256 + e[m];
      if (u === 8 && l > 1 && l !== 7 && w > 4294967295) throw new Error("JavaScript does not support arrays, maps, or strings with length over 4294967295");
    }
    return this.major = l, this.info = c, this.argument = w, this.position = n + 1 + u, this.headers++, !0;
  }
  scan(e, t) {
    for (; this.depth; ) {
      if (this.position > t)
        return this.neededLength = this.position, !1;
      const r = this.frames[this.depth - 1];
      if (r.kind === "bundle") {
        if (r.stage === 0) {
          if (!this.header(e, t, !0)) return !1;
          r.remaining = Math.max(0, this.argument - 2), r.stage = 1;
        }
        if (r.stage === 1) {
          const c = this.position;
          if (!this.header(e, t)) return !1;
          if (this.major > 1 || this.info === 31) throw new Error("Invalid bundled string offset");
          if (r.target = c + (this.major === 1 ? -1 - this.argument : this.argument), !Number.isSafeInteger(r.target) || r.target < 0) throw new Error("Invalid bundled string offset");
          r.stage = 2;
        }
        if (r.stage === 2) {
          if (r.remaining) {
            if (!this.header(e, t, !0)) return !1;
            this.position += this.argument, r.remaining--;
            continue;
          }
          r.resume = this.position, this.position = r.target, r.remaining = 2, r.stage = 3;
          continue;
        }
        if (r.stage === 3) {
          if (r.remaining) {
            if (!this.header(e, t, !0)) return !1;
            this.position += this.argument, r.remaining--;
            continue;
          }
          this.postBundlePosition = this.position, this.position = r.resume, r.kind = "items", r.remaining = 1;
          continue;
        }
      }
      if (r.kind === "record") {
        if (!this.header(e, t, !0)) return !1;
        if (this.info > 26) throw new Error("Expected array header, but got " + e[this.position - 1]);
        r.kind = "items", r.remaining = this.argument;
        const c = r.reader;
        c.compiled.has(this.argument) ? r.remaining = Math.min(this.argument, c.length) : c.slowReads++ >= Q.readThreshold && (c.compiled.add(this.argument), r.remaining = Math.min(this.argument, c.length));
        continue;
      }
      if (r.kind === "definition" && r.stage === 0) {
        const c = this.position;
        if (!this.header(e, t, !r.legacy)) return !1;
        if (r.legacy && this.major !== 4) {
          this.position = c, this.headers--, r.kind = "items", r.remaining = 1;
          continue;
        }
        r.remaining = r.legacy ? this.info === 31 ? -1 : this.argument : Math.max(2, this.argument), r.legacy && (r.remaining >= 0 ? Q.checkContainer(4, r.remaining) : r.limitMajor = 4, r.index = 0), r.total = r.remaining, r.stage = 1;
        continue;
      }
      if (r.remaining === 0) {
        r.definition && this.records.set(r.id - 57344, r.definition), r.restoreMap && this.restoreMap && (this.mapsAsObjects = !0, this.restoreMap = !1), this.depth--;
        continue;
      }
      if (!this.header(e, t)) return !1;
      let { major: n, argument: s, info: l } = this;
      if (r.kind === "definition") {
        const c = r.legacy ? r.index++ : r.total - r.remaining;
        if (c === 0 && n === 0 && (r.id = s), (r.multiple ? c >= 1 && c < r.total - 1 : c === 1) && n === 4 && l !== 31 && r.id !== void 0) {
          const u = {
            length: s,
            slowReads: 0,
            compiled: /* @__PURE__ */ new Set()
          };
          r.legacy ? r.definition = u : this.records.set(r.id - 57344 + (r.multiple ? c - 1 : 0), u);
        }
      }
      if (n === 7 && l === 31 && (r.remaining === -1 || r.remaining === -2)) {
        r.definition && this.records.set(r.id - 57344, r.definition), this.depth--;
        continue;
      }
      if (r.limitMajor && (r.remaining === -1 || r.remaining === -2) && Q.checkContainer(r.limitMajor, ++r.count, r.mapsAsObjects), r.remaining > 0 ? r.remaining-- : r.remaining === -2 ? r.remaining = -3 : r.remaining === -3 && (r.remaining = -2), l === 31) {
        if (n === 2 || n === 3) throw new Error("Indefinite length not supported for byte or text strings");
        if (n === 4 || n === 5) {
          const c = this.push("items", n === 4 ? -1 : -2);
          c.limitMajor = n, c.mapsAsObjects = this.mapsAsObjects, n === 5 && this.restoreMap && (this.mapsAsObjects = !0, this.restoreMap = !1);
        } else throw n === 7 ? new Error("Unexpected break stop code outside of an indefinite-length item") : new Error("Invalid major type for indefinite length " + n);
        continue;
      }
      switch (n) {
        case 2:
        case 3:
          this.position += s;
          break;
        case 4:
        case 5:
          Q.checkContainer(n, s, this.mapsAsObjects), n === 5 && this.restoreMap && (this.mapsAsObjects = !0, this.restoreMap = !1), s && this.push("items", n === 5 ? s * 2 : s);
          break;
        case 6: {
          const c = Q.getTag(s, this.decoder);
          let u = this.records.get(s & 8191);
          if (s >= 57337 && (c || u)) {
            if (!u && (u = this.readers.get(c), !u)) {
              u = {
                length: c.length,
                slowReads: c.slowReads || 0,
                compiled: /* @__PURE__ */ new Set()
              };
              for (let w = c.compiledReader; w; w = w.next) u.compiled.add(w.propertyCount);
              this.readers.set(c, u);
            }
            this.push("record").reader = u;
          } else if (s === 57337) this.push("bundle");
          else if (s === 57343 || s === 57342) this.push("definition").multiple = s === 57342;
          else if (s === 259 && Q.isBuiltinTag(s) && this.mapsAsObjects)
            this.push("items", 1).restoreMap = !0, this.mapsAsObjects = !1, this.restoreMap = !0;
          else if (s === 105 && Q.isBuiltinTag(s)) {
            const w = this.push("definition");
            w.multiple = !1, w.legacy = !0;
          } else this.push("items", 1);
          break;
        }
      }
    }
    if (this.postBundlePosition) {
      if (this.position >= this.postBundlePosition) throw new Error("Unexpected bundle position");
      this.position = this.postBundlePosition;
    }
    return this.frames.length > 256 && (this.frames.length = 256), !0;
  }
};
function lr(e, t = {}) {
  if (!e || typeof e != "object") throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable");
  if (typeof e[Symbol.iterator] == "function") return Jt(e, t);
  if (typeof e.then == "function" || typeof e[Symbol.asyncIterator] == "function") return Yt(e, t);
  throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise");
}
function* Jt(e, t) {
  const r = new tt(t);
  for (const n of e) yield r.encode(n);
}
async function* Yt(e, t) {
  const r = new tt(t);
  for await (const n of e) yield r.encode(n);
}
function cr(e, t = {}) {
  if (!e || typeof e != "object") throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
  const r = new Ze(t), n = new Ht(r, t.maxIncompleteBufferSize);
  let s;
  const l = (c) => {
    try {
      return n.buffer ? n.decodeAfterIncomplete(c) : r.decodeMultiple(c);
    } catch (u) {
      return s = n.keepIncomplete(u, c), u && u.values || [];
    }
  };
  if (typeof e[Symbol.iterator] == "function") return (function* () {
    for (const w of e)
      if (yield* l(w), s) throw s;
    const u = n.end();
    if (u) throw u;
  })();
  if (typeof e[Symbol.asyncIterator] == "function") return (async function* () {
    for await (const w of e)
      if (yield* l(w), s) throw s;
    const u = n.end();
    if (u) throw u;
  })();
}
var Ht = class {
  constructor(e, t) {
    if (this.decoder = e, t === void 0 && (t = 67108864), typeof t != "number" || !(t >= 0)) throw new TypeError("maxIncompleteBufferSize must be a non-negative number");
    this.maxIncompleteBufferSize = Math.floor(t), this.buffer = null, this.bufferEnd = 0, this.appends = 0, this.scanner = null, this.scanned = !1, this.resetScanner = !1, this.neededLength = 0;
  }
  decodeAfterIncomplete(e) {
    if (!(ArrayBuffer.isView(e) && e.BYTES_PER_ELEMENT === 1)) throw new TypeError("Source must be a Uint8Array or Buffer");
    const t = this.bufferEnd + e.length;
    if (t < this.neededLength && t > this.maxIncompleteBufferSize) throw Fe();
    if (t > this.buffer.length) {
      const n = this.appends < 2 ? t : Math.max(t, Math.min(t + this.bufferEnd, this.maxIncompleteBufferSize)), s = Buffer.allocUnsafe(n);
      n > t && s.fill(0, t), s.set(this.buffer.subarray(0, this.bufferEnd)), this.buffer = s;
    }
    if (this.buffer.set(e, this.bufferEnd), this.bufferEnd = t, this.appends++, t < this.neededLength) return [];
    if (this.scanner || (this.scanner = new Wt(this.decoder)), this.resetScanner && (this.scanner.reset(), this.resetScanner = !1), !this.scanner.scan(this.buffer, t)) {
      if (this.neededLength = this.scanner.neededLength, t > this.maxIncompleteBufferSize) throw Fe();
      return [];
    }
    this.scanned = !0;
    const r = Q.decode(this.decoder, this.buffer.subarray(0, t), this.scanner.position);
    return this.scanned = !1, this.buffer = null, r;
  }
  keepIncomplete(e, t) {
    if (!e) return this.fail(/* @__PURE__ */ new Error("Decoding failed: " + e));
    if (!e.incomplete) return this.fail(e);
    if (this.scanned && e.lastPosition === 0)
      return e.incomplete = !1, this.fail(e);
    const r = this.buffer ? this.buffer.subarray(0, this.bufferEnd) : t, n = r.length - e.lastPosition;
    if (n > this.maxIncompleteBufferSize) return this.fail(Fe());
    if (!this.buffer || e.lastPosition > 0) {
      if (n === 0) return;
      try {
        this.buffer = Buffer.from(r.subarray(e.lastPosition));
      } catch (s) {
        return this.fail(s);
      }
      this.bufferEnd = n, this.appends = 0;
    }
    this.scanned = !1, this.resetScanner = !0, this.neededLength = Math.max(n + 1, e.neededEnd ? e.neededEnd - e.lastPosition : 0);
  }
  end() {
    if (this.buffer) {
      const e = this.fail(/* @__PURE__ */ new Error("Unexpected end of CBOR data"));
      return e.incomplete = !0, e;
    }
  }
  fail(e) {
    return this.buffer = null, this.scanner = null, this.scanned = !1, this.resetScanner = !1, e;
  }
};
function Fe() {
  return /* @__PURE__ */ new Error("Maximum incomplete buffer size exceeded");
}
export {
  sr as ALWAYS,
  fr as DECIMAL_FIT,
  ar as DECIMAL_ROUND,
  Ze as Decoder,
  tt as Encoder,
  Lt as FLOAT32_OPTIONS,
  nr as NEVER,
  or as REUSE_BUFFER_MODE,
  se as Tag,
  er as addExtension,
  Ee as clearSource,
  Zt as decode,
  cr as decodeIter,
  Xt as decodeMultiple,
  tr as encode,
  ir as encodeAsAsyncIterable,
  rr as encodeAsIterable,
  lr as encodeIter,
  qt as isNativeAccelerationEnabled,
  Qt as roundFloat32,
  Gt as setSizeLimits
};

//# sourceMappingURL=cbor-x-BPk3CpWx.js.map