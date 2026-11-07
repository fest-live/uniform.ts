var Fe;
try {
  Fe = new TextDecoder();
} catch {
}
var p, R, f = 0, wt = [], qe = 105, At = 57342, Mt = 57343, Le = 57337, ot = 6, ne = 11281e4, G = 1681e4, Ve = 1671e4, Q = Ve, Ne = wt, ze = 0, k = {}, P, Me, Oe = 0, ge = 0, T, W, v = [], Ke = [], V, N, Z, ft = {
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
    if (p) return He(() => (Ee(), this ? this.decode(t, r) : $e.prototype.decode.call(ft, t, r)));
    R = r > -1 && r < t.length ? r : t.length, f = 0, ze = 0, ge = 0, Me = null, Ne = wt, T = null, p = t;
    try {
      N = t.dataView || (t.dataView = new DataView(t.buffer, t.byteOffset, t.byteLength));
    } catch (n) {
      throw p = null, t instanceof Uint8Array ? n : new Error("Source must be a Uint8Array or Buffer but was a " + (t && typeof t == "object" ? t.constructor.name : typeof t));
    }
    if (this instanceof $e) {
      if (k = this, V = this.sharedValues && (this.pack ? new Array(this.maxPrivatePackedValues || 16).concat(this.sharedValues) : this.sharedValues), this.structures)
        return P = this.structures, be();
      (!P || P.length > 0) && (P = []);
    } else
      k = ft, (!P || P.length > 0) && (P = []), V = null;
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
        let u = f;
        if (r(c) === !1) return;
        for (; u < l; )
          if (s = u, c = be(), u = f, r(c) === !1) return;
      } else {
        for (n = [c]; f < l; )
          s = f, n.push(be());
        return n;
      }
    } catch (l) {
      throw l && (typeof l == "object" || typeof l == "function") && (l.lastPosition = s, l.values = n), l;
    } finally {
      we = !1, Ee();
    }
  }
}, mt = /* @__PURE__ */ new WeakSet(), ke;
function be() {
  try {
    ke = R - f;
    let e = O();
    if (T) {
      if (f >= T.postBundlePosition) throw new Error("Unexpected bundle position");
      f = T.postBundlePosition, T = null;
    }
    if (f == R)
      P = null, p = null, W && (W = null);
    else if (f > R) {
      let t = /* @__PURE__ */ new Error("Unexpected end of CBOR data");
      throw t.incomplete = !0, t;
    } else if (!we) throw new Error("Data read, but end of buffer not reached");
    return e;
  } catch (e) {
    throw Ee(), mt.has(e) ? e.incomplete && (e.incomplete = !1) : (e instanceof RangeError && f + 8 > R || e && typeof e.message == "string" && e.message.startsWith("Unexpected end of buffer")) && (e.incomplete = !0), e;
  }
}
function pe() {
  return f < R && p[f] === 255 ? (f++, !0) : !1;
}
function $(e) {
  let t = /* @__PURE__ */ new Error("Unexpected end of CBOR data");
  return t.incomplete = !0, e && (t.neededEnd = e), t;
}
function O() {
  if (!(f < R)) throw $();
  let e = p[f++], t = e >> 5;
  if (e = e & 31, e > 23) switch (e) {
    case 24:
      if (f >= R) throw $();
      e = p[f++];
      break;
    case 25:
      if (t == 7) return vt();
      e = N.getUint16(f), f += 2;
      break;
    case 26:
      if (t == 7) {
        let r = N.getFloat32(f);
        if (k.useFloat32 > 2) {
          let n = Be[(p[f] & 127) << 1 | p[f + 1] >> 7];
          return f += 4, (n * r + (r > 0 ? 0.5 : -0.5) >> 0) / n;
        }
        return f += 4, r;
      }
      if (e = N.getUint32(f), f += 4, t === 1) return -1 - e;
      break;
    case 27:
      if (t == 7) {
        let r = N.getFloat64(f);
        return f += 8, r;
      }
      if (t > 1) {
        if (N.getUint32(f) > 0) throw new Error("JavaScript does not support arrays, maps, or strings with length over 4294967295");
        e = N.getUint32(f + 4);
      } else if (k.int64AsNumber) {
        if (e = N.getUint32(f) * 4294967296, e += N.getUint32(f + 4), f += 8, t === 1) return -1 - e;
        break;
      } else e = N.getBigUint64(f);
      f += 8;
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
            r[n++] = O();
          }
          return t == 4 ? r : t == 3 ? r.join("") : Buffer.concat(r);
        case 5:
          let s;
          if (k.mapsAsObjects) {
            let l = {}, c = 0;
            if (k.keyMap) for (; !pe(); ) {
              if (s = O(), c++ >= Q) throw new Error(`Property count exceeds ${Q}`);
              l[J(k.decodeKey(s))] = O();
            }
            else for (; !pe(); ) {
              if (s = O(), c++ >= Q) throw new Error(`Property count exceeds ${Q}`);
              l[J(s)] = O();
            }
            return l;
          } else {
            Z && (k.mapsAsObjects = !0, Z = !1);
            let l = /* @__PURE__ */ new Map();
            if (k.keyMap) {
              let c = 0;
              for (; !pe(); ) {
                if (s = O(), c++ >= G) throw new Error(`Map size exceeds ${G}`);
                l.set(k.decodeKey(s), O());
              }
            } else {
              let c = 0;
              for (; !pe(); ) {
                if (s = O(), c++ >= G) throw new Error(`Map size exceeds ${G}`);
                l.set(s, O());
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
      if (e > R - f) throw $(f + e);
      return It(e);
    case 3:
      if (ge >= f) return Me.slice(f - Oe, (f += e) - Oe);
      if (e > R - f) throw $(f + e);
      if (ge == 0 && R < 140 && e < 32) {
        let s = e < 16 ? bt(e) : kt(e);
        if (s != null) return s;
      }
      return se(e);
    case 4:
      if (e > ne) throw new Error(`Array length exceeds ${ne}`);
      if (e > R - f || (ke -= e) < 0) throw $(f + e);
      let r = new Array(e);
      for (let s = 0; s < e; s++) r[s] = O();
      return r;
    case 5:
      if (k.mapsAsObjects) {
        if (e > Q) throw new Error(`Property count exceeds ${Q}`);
        if (e > (R - f) / 2) throw $(f + 2 * e);
        let s = {};
        if (k.keyMap) for (let l = 0; l < e; l++) s[J(k.decodeKey(O()))] = O();
        else for (let l = 0; l < e; l++) s[J(O())] = O();
        return s;
      } else {
        if (Z && (k.mapsAsObjects = !0, Z = !1), e > G) throw new Error(`Map size exceeds ${G}`);
        if (e > (R - f) / 2) throw $(f + 2 * e);
        let s = /* @__PURE__ */ new Map();
        if (k.keyMap) for (let l = 0; l < e; l++) s.set(k.decodeKey(O()), O());
        else for (let l = 0; l < e; l++) s.set(O(), O());
        return s;
      }
    case 6:
      if (e >= Le) {
        let s = P[e & 8191];
        if (s)
          return s.read || (s.read = We(s)), s.read();
        if (e < 65536) {
          if (e == Mt) {
            let l = ue(), c = O(), u = O();
            Ye(c, u);
            let w = {};
            if (k.keyMap) for (let m = 2; m < l; m++) {
              let B = k.decodeKey(u[m - 2]);
              w[J(B)] = O();
            }
            else for (let m = 2; m < l; m++) {
              let B = u[m - 2];
              w[J(B)] = O();
            }
            return w;
          } else if (e == At) {
            let l = ue(), c = O();
            for (let u = 2; u < l; u++) Ye(c++, O());
            return O();
          } else if (e == Le) return jt();
          if (k.getShared && (Qe(), s = P[e & 8191], s))
            return s.read || (s.read = We(s)), s.read();
        }
      }
      let n = v[e];
      if (n)
        return n.handlesRead ? n(O) : n(O());
      {
        let s = O();
        for (let l = 0; l < Ke.length; l++) {
          let c = Ke[l](e, s);
          if (c !== void 0) return c;
        }
        return new ae(s, e);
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
    let r = p[f++];
    if (r = r & 31, r > 23) switch (r) {
      case 24:
        r = p[f++];
        break;
      case 25:
        r = N.getUint16(f), f += 2;
        break;
      case 26:
        r = N.getUint32(f), f += 4;
        break;
      default:
        throw new Error("Expected array header, but got " + p[f - 1]);
    }
    let n = this.compiledReader;
    for (; n; ) {
      if (n.propertyCount === r) return n(O);
      n = n.next;
    }
    if (this.slowReads++ >= Ge) {
      let l = this.length == r ? this : this.slice(0, r);
      return n = k.keyMap ? new Function("r", "return {" + l.map((c) => k.decodeKey(c)).map((c) => lt.test(c) ? J(c) + ":r()" : "[" + JSON.stringify(c) + "]:r()").join(",") + "}") : new Function("r", "return {" + l.map((c) => lt.test(c) ? J(c) + ":r()" : "[" + JSON.stringify(c) + "]:r()").join(",") + "}"), this.compiledReader && (n.next = this.compiledReader), n.propertyCount = r, this.compiledReader = n, n(O);
    }
    let s = {};
    if (k.keyMap) for (let l = 0; l < r; l++) s[J(k.decodeKey(this[l]))] = O();
    else for (let l = 0; l < r; l++) s[J(this[l])] = O();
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
var se = Je, Ot = !1;
function Je(e) {
  let t;
  if (e < 16 && (t = bt(e)))
    return t;
  if (e > 64 && Fe) return Fe.decode(p.subarray(f, f += e));
  const r = f + e, n = [];
  for (t = ""; f < r; ) {
    const s = p[f++];
    if ((s & 128) === 0) n.push(s);
    else if ((s & 224) === 192)
      if (s < 194 || f >= r || (p[f] & 192) !== 128) n.push(65533);
      else {
        const l = p[f++] & 63;
        n.push((s & 31) << 6 | l);
      }
    else if ((s & 240) === 224) {
      const l = f < r ? p[f] : 0;
      if (f >= r || (l & 192) !== 128 || s === 224 && l < 160 || s === 237 && l >= 160) n.push(65533);
      else if (f++, f >= r || (p[f] & 192) !== 128) n.push(65533);
      else {
        const c = p[f++] & 63;
        n.push((s & 31) << 12 | (l & 63) << 6 | c);
      }
    } else if ((s & 248) === 240) {
      const l = f < r ? p[f] : 0;
      if (s > 244 || f >= r || (l & 192) !== 128 || s === 240 && l < 144 || s === 244 && l >= 144) n.push(65533);
      else if (f++, f >= r || (p[f] & 192) !== 128) n.push(65533);
      else {
        const c = p[f++] & 63;
        if (f >= r || (p[f] & 192) !== 128) n.push(65533);
        else {
          const u = p[f++] & 63;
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
function kt(e) {
  let t = f, r = new Array(e);
  for (let n = 0; n < e; n++) {
    const s = p[f++];
    if ((s & 128) > 0) {
      f = t;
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
        let t = p[f++];
        if ((t & 128) > 1) {
          f -= 1;
          return;
        }
        return D(t);
      }
    } else {
      let t = p[f++], r = p[f++];
      if ((t & 128) > 0 || (r & 128) > 0) {
        f -= 2;
        return;
      }
      if (e < 3) return D(t, r);
      let n = p[f++];
      if ((n & 128) > 0) {
        f -= 3;
        return;
      }
      return D(t, r, n);
    }
  else {
    let t = p[f++], r = p[f++], n = p[f++], s = p[f++];
    if ((t & 128) > 0 || (r & 128) > 0 || (n & 128) > 0 || (s & 128) > 0) {
      f -= 4;
      return;
    }
    if (e < 6) {
      if (e === 4) return D(t, r, n, s);
      {
        let l = p[f++];
        if ((l & 128) > 0) {
          f -= 5;
          return;
        }
        return D(t, r, n, s, l);
      }
    } else if (e < 8) {
      let l = p[f++], c = p[f++];
      if ((l & 128) > 0 || (c & 128) > 0) {
        f -= 6;
        return;
      }
      if (e < 7) return D(t, r, n, s, l, c);
      let u = p[f++];
      if ((u & 128) > 0) {
        f -= 7;
        return;
      }
      return D(t, r, n, s, l, c, u);
    } else {
      let l = p[f++], c = p[f++], u = p[f++], w = p[f++];
      if ((l & 128) > 0 || (c & 128) > 0 || (u & 128) > 0 || (w & 128) > 0) {
        f -= 8;
        return;
      }
      if (e < 10) {
        if (e === 8) return D(t, r, n, s, l, c, u, w);
        {
          let m = p[f++];
          if ((m & 128) > 0) {
            f -= 9;
            return;
          }
          return D(t, r, n, s, l, c, u, w, m);
        }
      } else if (e < 12) {
        let m = p[f++], B = p[f++];
        if ((m & 128) > 0 || (B & 128) > 0) {
          f -= 10;
          return;
        }
        if (e < 11) return D(t, r, n, s, l, c, u, w, m, B);
        let x = p[f++];
        if ((x & 128) > 0) {
          f -= 11;
          return;
        }
        return D(t, r, n, s, l, c, u, w, m, B, x);
      } else {
        let m = p[f++], B = p[f++], x = p[f++], F = p[f++];
        if ((m & 128) > 0 || (B & 128) > 0 || (x & 128) > 0 || (F & 128) > 0) {
          f -= 12;
          return;
        }
        if (e < 14) {
          if (e === 12) return D(t, r, n, s, l, c, u, w, m, B, x, F);
          {
            let C = p[f++];
            if ((C & 128) > 0) {
              f -= 13;
              return;
            }
            return D(t, r, n, s, l, c, u, w, m, B, x, F, C);
          }
        } else {
          let C = p[f++], _ = p[f++];
          if ((C & 128) > 0 || (_ & 128) > 0) {
            f -= 14;
            return;
          }
          if (e < 15) return D(t, r, n, s, l, c, u, w, m, B, x, F, C, _);
          let L = p[f++];
          if ((L & 128) > 0) {
            f -= 15;
            return;
          }
          return D(t, r, n, s, l, c, u, w, m, B, x, F, C, _, L);
        }
      }
    }
  }
}
function It(e) {
  return k.copyBuffers ? Uint8Array.prototype.slice.call(p, f, f += e) : p.subarray(f, f += e);
}
var Xe = /* @__PURE__ */ new Float32Array(1), ce = new Uint8Array(Xe.buffer, 0, 4);
function vt() {
  let e = p[f++], t = p[f++], r = (e & 127) >> 2;
  if (r === 31)
    return t || e & 3 ? NaN : e & 128 ? -1 / 0 : 1 / 0;
  if (r === 0) {
    let n = ((e & 3) << 8 | t) / 16777216;
    return e & 128 ? -n : n;
  }
  return ce[3] = e & 128 | (r >> 1) + 56, ce[2] = (e & 7) << 5 | t >> 3, ce[1] = t << 5, ce[0] = 0, Xe[0];
}
new Array(4096);
var ae = class {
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
var xt = v[qe];
v[14] = (e) => T ? T[0].slice(T.position0, T.position0 += e) : new ae(e, 14);
v[15] = (e) => T ? T[1].slice(T.position1, T.position1 += e) : new ae(e, 15);
var Ut = {
  Error,
  RegExp
};
v[27] = (e) => (Ut[e[0]] || Error)(e[1], e[2]);
var Et = (e) => {
  if (!(f < R)) throw $();
  if (p[f++] != 132) throw new Error("Packed values structure must be followed by a 4 element array");
  let t = e();
  if (!Array.isArray(t) || !t.length) throw new Error("Packed values structure must be followed by a 4 element array");
  return V = V ? t.concat(V.slice(t.length)) : t, V.prefixes = e(), V.suffixes = e(), e();
};
Et.handlesRead = !0;
v[51] = Et;
v[ot] = (e) => {
  if (!V)
    if (k.getShared) Qe();
    else return new ae(e, ot);
  if (typeof e == "number") return V[16 + (e >= 0 ? 2 * e : -2 * e - 1)];
  throw new Error("No support for non-integer packed references yet");
};
v[28] = (e) => {
  W || (W = /* @__PURE__ */ new Map(), W.id = 0);
  let t = W.id++, r = f, n = p[f], s;
  n >> 5 == 4 ? s = [] : s = {};
  let l = { target: s };
  W.set(t, l);
  let c = e();
  return l.used ? (Object.getPrototypeOf(s) !== Object.getPrototypeOf(c) && (f = r, s = c, W.set(t, { target: s }), c = e()), Object.assign(s, c)) : (l.target = c, c);
};
v[28].handlesRead = !0;
v[29] = (e) => {
  let t = W.get(e);
  return t.used = !0, t.target;
};
v[258] = (e) => new Set(e);
(v[259] = (e) => {
  let t = k;
  if (t.mapsAsObjects) {
    t.mapsAsObjects = !1, Z = !0;
    try {
      return e();
    } finally {
      Z && (t.mapsAsObjects = !0, Z = !1);
    }
  }
  return e();
}).handlesRead = !0;
function le(e, t) {
  return typeof e == "string" ? e + t : e instanceof Array ? e.concat(t) : Object.assign({}, e, t);
}
function ie() {
  if (!V)
    if (k.getShared) Qe();
    else throw new Error("No packed values available");
  return V;
}
var Bt = 1399353956;
Ke.push((e, t) => {
  if (e >= 225 && e <= 255) return le(ie().prefixes[e - 224], t);
  if (e >= 28704 && e <= 32767) return le(ie().prefixes[e - 28672], t);
  if (e >= 1879052288 && e <= 2147483647) return le(ie().prefixes[e - 1879048192], t);
  if (e >= 216 && e <= 223) return le(t, ie().suffixes[e - 216]);
  if (e >= 27647 && e <= 28671) return le(t, ie().suffixes[e - 27639]);
  if (e >= 1811940352 && e <= 1879048191) return le(t, ie().suffixes[e - 1811939328]);
  if (e == Bt) return {
    packedValues: V,
    structures: P.slice(0),
    version: t
  };
  if (e == 55799) return t;
});
var Rt = new Uint8Array(new Uint16Array([1]).buffer)[0] == 1, ct = [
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
], _t = [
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
for (let e = 0; e < ct.length; e++) Pt(ct[e], _t[e]);
function Pt(e, t) {
  let r = "get" + e.name.slice(0, -5), n;
  typeof e == "function" ? n = e.BYTES_PER_ELEMENT : e = null;
  for (let s = 0; s < 2; s++) {
    if (!s && n == 1) continue;
    let l = n == 2 ? 1 : n == 4 ? 2 : n == 8 ? 3 : 0;
    v[s ? t : t - 4] = n == 1 || s == Rt ? (c) => {
      if (!e) throw new Error("Could not find typed array for code " + t);
      return !k.copyBuffers && (n === 1 || n === 2 && !(c.byteOffset & 1) || n === 4 && !(c.byteOffset & 3) || n === 8 && !(c.byteOffset & 7)) ? new e(c.buffer, c.byteOffset, c.byteLength >> l) : new e(Uint8Array.prototype.slice.call(c, 0).buffer);
    } : (c) => {
      if (!e) throw new Error("Could not find typed array for code " + t);
      let u = new DataView(c.buffer, c.byteOffset, c.byteLength), w = c.length >> l, m = new e(w), B = u[r];
      for (let x = 0; x < w; x++) m[x] = B.call(u, x << l, s);
      return m;
    };
  }
}
function jt() {
  let e = ue(), t = f + O();
  for (let n = 2; n < e; n++) {
    let s = ue();
    f += s;
  }
  let r = f;
  return f = t, T = [Je(ue()), Je(ue())], T.position0 = 0, T.position1 = 0, T.postBundlePosition = f, f = r, O();
}
function ue() {
  if (!(f < R)) throw $();
  let e = p[f++] & 31;
  if (e > 23) switch (e) {
    case 24:
      if (f >= R) throw $();
      e = p[f++];
      break;
    case 25:
      if (f + 2 > R) throw $();
      e = N.getUint16(f), f += 2;
      break;
    case 26:
      if (f + 4 > R) throw $();
      e = N.getUint32(f), f += 4;
  }
  return e;
}
function Qe() {
  if (k.getShared) {
    let e = He(() => (p = null, k.getShared())) || {}, t = e.structures || [];
    k.sharedVersion = e.version, V = k.sharedValues = e.packedValues, P === !0 ? k.structures = P = t : P.splice.apply(P, [0, t.length].concat(t));
  }
}
function He(e) {
  let t = Y, r = te, n = se, s = R, l = f, c = ze, u = Oe, w = ge, m = Me, B = Ne, x = W, F = T, C = V, _ = new Uint8Array(p.slice(0, R)), L = P, de = k, oe = we, M = Z, he = ke;
  Y = 0, te && (se = te), te = null, Z = !1;
  try {
    return e();
  } catch (z) {
    throw z && (typeof z == "object" || typeof z == "function") && mt.add(z), z;
  } finally {
    Y = t, te = r, se = n, R = s, f = l, ze = c, Oe = u, ge = w, Me = m, Ne = B, W = x, T = F, V = C, p = _, we = oe, P = L, k = de, Z = M, ke = he, N = new DataView(p.buffer, p.byteOffset, p.byteLength);
  }
}
function Ee() {
  p = null, W = null, P = null;
}
var Ie = /* @__PURE__ */ new Map(), Y = 0, te, ut = /* @__PURE__ */ new Map([[qe, xt], [259, v[259]]]);
function Tt(e) {
  return ut.has(e) && v[e] === ut.get(e);
}
function Dt(e, t) {
  return e >= Le && t.structures && t.structures[e & 8191];
}
function Ct(e, t, r) {
  if (e === 4) {
    if (t > ne) throw new Error(`Array length exceeds ${ne}`);
  } else if (r) {
    if (t > Q) throw new Error(`Property count exceeds ${Q}`);
  } else if (t > G) throw new Error(`Map size exceeds ${G}`);
}
function Ft(e, t, r) {
  const n = Ot && r < t.length;
  if (!Ie.size && !n) return e.decodeMultiple(t);
  const s = Y, l = se, c = te, u = [];
  Y = r, te = l;
  try {
    n && (se = (w) => {
      if (!Y || f >= Y) return l(w);
      const m = R;
      R = Y;
      try {
        return l(w);
      } finally {
        R = m;
      }
    });
    for (const [w, m] of Ie) {
      if (!m.handlesRead) continue;
      const B = v[w], x = (F) => {
        if (!Y || f >= Y) return m(F);
        let C = 0, _;
        const L = m(() => {
          if (C++)
            throw _ = /* @__PURE__ */ new Error("Tag " + w + ": fragmented decoding cannot frame multi-item handlesRead extensions"), _;
          return F();
        });
        if (_) throw _;
        return L;
      };
      x.handlesRead = !0, u.push([
        w,
        B,
        x
      ]), v[w] = x;
    }
    return e.decodeMultiple(t);
  } finally {
    Y = s, te = c, se = l;
    for (const [w, m, B] of u) v[w] === B && (v[w] = m);
  }
}
var ee = {
  getTag: Dt,
  isBuiltinTag: Tt,
  checkContainer: Ct,
  decode: Ft,
  get readThreshold() {
    return Ge;
  }
};
function Lt(e) {
  v[e.tag] = e.decode, typeof e.decode == "function" ? Ie.set(e.tag, e.decode) : Ie.delete(e.tag);
}
function Gt(e) {
  e.maxMapSize && (G = e.maxMapSize), e.maxArraySize && (ne = e.maxArraySize), e.maxObjectSize && (Ve = e.maxObjectSize), Q = Math.min(Ve, G);
}
var Be = new Array(147);
for (let e = 0; e < 256; e++) Be[e] = +("1e" + Math.floor(45.15 - e * 0.30103));
var ve = new Ze({ useRecords: !1 }), Zt = ve.decode, Xt = ve.decodeMultiple, Vt = {
  NEVER: 0,
  ALWAYS: 1,
  DECIMAL_ROUND: 3,
  DECIMAL_FIT: 4
};
function Qt(e) {
  Xe[0] = e;
  let t = Be[(ce[3] & 127) << 1 | ce[2] >> 7];
  return (t * e + (e > 0 ? 0.5 : -0.5) >> 0) / t;
}
var Se;
try {
  Se = new TextEncoder();
} catch {
}
var xe, et, Re = typeof globalThis == "object" && globalThis.Buffer, me = typeof Re < "u", Pe = me ? Re.allocUnsafeSlow : Uint8Array, dt = me ? Re : Uint8Array, ht = 256, yt = me ? 4294967296 : 2144337920, je, o, U, i = 0, X, j = null, Nt = 61440, zt = /[\u0080-\uFFFF]/, K = /* @__PURE__ */ Symbol("record-id"), tt = class extends Ze {
  constructor(e) {
    super(e), this.offset = 0;
    let t, r, n, s, l;
    e = e || {};
    let c = dt.prototype.utf8Write ? function(a, g) {
      return o.utf8Write(a, g, o.byteLength - g);
    } : Se && Se.encodeInto ? function(a, g) {
      return Se.encodeInto(a, o.subarray(g)).written;
    } : !1, u = this, w = e.structures || e.saveStructures, m = e.maxSharedStructures;
    if (m == null && (m = w ? 128 : 0), m > 8190) throw new Error("Maximum maxSharedStructure is 8190");
    let B = e.sequential;
    B && (m = 0), this.structures || (this.structures = []), this.saveStructures && (this.saveShared = this.saveStructures);
    let x, F, C = e.sharedValues, _;
    if (C) {
      _ = /* @__PURE__ */ Object.create(null);
      for (let a = 0, g = C.length; a < g; a++) _[C[a]] = a;
    }
    let L = [], de = 0, oe = 0;
    this.mapEncode = function(a, g) {
      return this._keyMap && !this._mapped && a.constructor.name === "Array" && (a = a.map((h) => this.encodeKeys(h))), this.encode(a, g);
    }, this.encode = function(a, g) {
      if (o || (o = new Pe(8192), U = new DataView(o.buffer, 0, 8192), i = 0), X = o.length - 10, X - i < 2048 ? (o = new Pe(o.length), U = new DataView(o.buffer, 0, o.length), X = o.length - 10, i = 0) : g === 512 && (i = i + 7 & 2147483640), t = i, u.useSelfDescribedHeader && (U.setUint32(i, 3654940416), i += 3), l = u.structuredClone ? /* @__PURE__ */ new Map() : null, u.bundleStrings && typeof a != "string" ? (j = [], j.size = 1 / 0) : j = null, r = u.structures, r) {
        if (r.uninitialized) {
          let y = u.getShared() || {};
          u.structures = r = y.structures || [], u.sharedVersion = y.version;
          let d = u.sharedValues = y.packedValues;
          if (d) {
            _ = {};
            for (let b = 0, E = d.length; b < E; b++) _[d[b]] = b;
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
              let I = d[S];
              b = E[I], b || (b = E[I] = /* @__PURE__ */ Object.create(null)), E = b;
            }
            E[K] = y | 1048576;
          }
        }
        B || (r.nextId = h);
      }
      if (n && (n = !1), s = r || [], F = _, e.pack) {
        let h = /* @__PURE__ */ new Map();
        if (h.values = [], h.encoder = u, h.maxValues = e.maxPrivatePackedValues || (_ ? 16 : 1 / 0), h.objectMap = _ || !1, h.samplingPackedValues = x, Ae(a, h), h.values.length > 0) {
          o[i++] = 216, o[i++] = 51, q(4);
          let y = h.values;
          M(y), q(0), q(0), F = Object.create(_ || null);
          for (let d = 0, b = y.length; d < b; d++) F[y[d]] = d;
        }
      }
      je = g & De;
      try {
        if (je) return;
        if (M(a), j && j.position && gt(t, M), u.offset = i, l && l.idsToInsert) {
          i += l.idsToInsert.length * 2, i > X && z(i), u.offset = i;
          let h = Wt(o.subarray(t, i), l.idsToInsert);
          return l = null, h;
        }
        return g & 512 ? (o.start = t, o.end = i, o) : o.subarray(t, i);
      } finally {
        if (r) {
          if (oe < 10 && oe++, r.length > m && (r.length = m), de > 1e4)
            r.transitions = null, oe = 0, de = 0, L.length > 0 && (L = []);
          else if (L.length > 0 && !B) {
            for (let h = 0, y = L.length; h < y; h++) L[h][K] = void 0;
            L = [];
          }
        }
        if (n && u.saveShared) {
          u.structures.length > m && (u.structures = u.structures.slice(0, m));
          let h = o.subarray(t, i);
          return u.updateSharedData() === !1 ? u.encode(a) : h;
        }
        g & 1024 && (i = t);
      }
    }, this.findCommonStringsToPack = () => (x = /* @__PURE__ */ new Map(), _ || (_ = /* @__PURE__ */ Object.create(null)), (a) => {
      let g = a && a.threshold || 4, h = this.pack ? a.maxPrivatePackedValues || 16 : 0;
      C || (C = this.sharedValues = []);
      for (let [y, d] of x) d.count > g && (_[y] = h++, C.push(y), n = !0);
      for (; this.saveShared && this.updateSharedData() === !1; ) ;
      x = null;
    });
    const M = (a) => {
      i > X && (o = z(i));
      var g = typeof a, h;
      if (g === "string") {
        if (F) {
          let E = F[a];
          if (E >= 0) {
            E < 16 ? o[i++] = E + 224 : (o[i++] = 198, E & 1 ? M(15 - E >> 1) : M(E - 16 >> 1));
            return;
          } else if (x && !e.pack) {
            let S = x.get(a);
            S ? S.count++ : x.set(a, { count: 1 });
          }
        }
        let y = a.length;
        if (j && y >= 4 && y < 1024) {
          if ((j.size += y) > Nt) {
            let S, A = (j[0] ? j[0].length * 3 + j[1].length : 0) + 10;
            i + A > X && (o = z(i + A)), o[i++] = 217, o[i++] = 223, o[i++] = 249, o[i++] = j.position ? 132 : 130, o[i++] = 26, S = i - t, i += 4, j.position && gt(t, M), j = ["", ""], j.size = 0, j.position = S;
          }
          let E = zt.test(a);
          j[E ? 0 : 1] += a, o[i++] = E ? 206 : 207, M(y);
          return;
        }
        let d;
        y < 32 ? d = 1 : y < 256 ? d = 2 : y < 65536 ? d = 3 : d = 5;
        let b = y * 3;
        if (i + b > X && (o = z(i + b)), y < 64 || !c) {
          let E, S, A, I = i + d;
          for (E = 0; E < y; E++)
            S = a.charCodeAt(E), S < 128 ? o[I++] = S : S < 2048 ? (o[I++] = S >> 6 | 192, o[I++] = S & 63 | 128) : (S & 64512) === 55296 && ((A = a.charCodeAt(E + 1)) & 64512) === 56320 ? (S = 65536 + ((S & 1023) << 10) + (A & 1023), E++, o[I++] = S >> 18 | 240, o[I++] = S >> 12 & 63 | 128, o[I++] = S >> 6 & 63 | 128, o[I++] = S & 63 | 128) : (o[I++] = S >> 12 | 224, o[I++] = S >> 6 & 63 | 128, o[I++] = S & 63 | 128);
          h = I - i - d;
        } else h = c(a, i + d, b);
        h < 24 ? o[i++] = 96 | h : h < 256 ? (d < 2 && o.copyWithin(i + 2, i + 1, i + 1 + h), o[i++] = 120, o[i++] = h) : h < 65536 ? (d < 3 && o.copyWithin(i + 3, i + 2, i + 2 + h), o[i++] = 121, o[i++] = h >> 8, o[i++] = h & 255) : (d < 5 && o.copyWithin(i + 5, i + 3, i + 3 + h), o[i++] = 122, U.setUint32(i, h), i += 4), i += h;
      } else if (g === "number")
        if (!this.alwaysUseFloat && a >>> 0 === a)
          a < 24 ? o[i++] = a : a < 256 ? (o[i++] = 24, o[i++] = a) : a < 65536 ? (o[i++] = 25, o[i++] = a >> 8, o[i++] = a & 255) : (o[i++] = 26, U.setUint32(i, a), i += 4);
        else if (!this.alwaysUseFloat && a >> 0 === a)
          a >= -24 ? o[i++] = 31 - a : a >= -256 ? (o[i++] = 56, o[i++] = ~a) : a >= -65536 ? (o[i++] = 57, U.setUint16(i, ~a), i += 2) : (o[i++] = 58, U.setUint32(i, ~a), i += 4);
        else if (!this.alwaysUseFloat && a < 0 && a >= -4294967296 && Math.floor(a) === a)
          o[i++] = 58, U.setUint32(i, -1 - a), i += 4;
        else {
          let y;
          if ((y = this.useFloat32) > 0 && a < 4294967296 && a >= -2147483648) {
            o[i++] = 250, U.setFloat32(i, a);
            let d;
            if (y < 4 || (d = a * Be[(o[i] & 127) << 1 | o[i + 1] >> 7]) >> 0 === d) {
              i += 4;
              return;
            } else i--;
          }
          o[i++] = 251, U.setFloat64(i, a), i += 8;
        }
      else if (g === "object")
        if (!a) o[i++] = 246;
        else {
          if (l) {
            let d = l.get(a);
            if (d) {
              if (o[i++] = 216, o[i++] = 29, o[i++] = 25, !d.references) {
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
            h = a.length, h < 24 ? o[i++] = 128 | h : q(h);
            for (let d = 0; d < h; d++) M(a[d]);
          } else if (y === Map)
            if ((this.mapsAsObjects ? this.useTag259ForMaps !== !1 : this.useTag259ForMaps) && (o[i++] = 217, o[i++] = 1, o[i++] = 3), h = a.size, h < 24 ? o[i++] = 160 | h : h < 256 ? (o[i++] = 184, o[i++] = h) : h < 65536 ? (o[i++] = 185, o[i++] = h >> 8, o[i++] = h & 255) : (o[i++] = 186, U.setUint32(i, h), i += 4), u.keyMap) for (let [d, b] of a)
              M(u.encodeKey(d)), M(b);
            else for (let [d, b] of a)
              M(d), M(b);
          else {
            for (let d = 0, b = xe.length; d < b; d++) {
              let E = et[d];
              if (a instanceof E) {
                let S = xe[d], A = S.tag;
                A == null && (A = S.getTag && S.getTag.call(this, a)), A < 24 ? o[i++] = 192 | A : A < 256 ? (o[i++] = 216, o[i++] = A) : A < 65536 ? (o[i++] = 217, o[i++] = A >> 8, o[i++] = A & 255) : A > -1 && (o[i++] = 218, U.setUint32(i, A), i += 4), S.encode.call(this, a, M, z);
                return;
              }
            }
            if (a[Symbol.iterator]) {
              if (je) {
                let d = /* @__PURE__ */ new Error("Iterable should be serialized as iterator");
                throw d.iteratorNotHandled = !0, d;
              }
              o[i++] = 159;
              for (let d of a) M(d);
              o[i++] = 255;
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
      else if (g === "boolean") o[i++] = a ? 245 : 244;
      else if (g === "bigint") {
        if (a < BigInt(1) << BigInt(64) && a >= 0)
          o[i++] = 27, U.setBigUint64(i, a);
        else if (a > -(BigInt(1) << BigInt(64)) && a < 0)
          o[i++] = 59, U.setBigUint64(i, -a - BigInt(1));
        else if (this.largeBigIntToFloat)
          o[i++] = 251, U.setFloat64(i, Number(a));
        else {
          a >= BigInt(0) ? o[i++] = 194 : (o[i++] = 195, a = BigInt(-1) - a);
          let y = [];
          for (; a; )
            y.push(Number(a & BigInt(255))), a >>= BigInt(8);
          Ue(new Uint8Array(y.reverse()), z);
          return;
        }
        i += 8;
      } else if (g === "undefined") o[i++] = 247;
      else throw new Error("Unknown type: " + g);
    }, he = this.useRecords === !1 ? this.variableMapSize ? (a) => {
      let g = Object.keys(a), h = Object.values(a), y = g.length;
      if (y < 24 ? o[i++] = 160 | y : y < 256 ? (o[i++] = 184, o[i++] = y) : y < 65536 ? (o[i++] = 185, o[i++] = y >> 8, o[i++] = y & 255) : (o[i++] = 186, U.setUint32(i, y), i += 4), u.keyMap) for (let d = 0; d < y; d++)
        M(u.encodeKey(g[d])), M(h[d]);
      else for (let d = 0; d < y; d++)
        M(g[d]), M(h[d]);
    } : (a) => {
      o[i++] = 185;
      let g = i - t;
      i += 2;
      let h = 0;
      if (u.keyMap)
        for (let y in a) (typeof a.hasOwnProperty != "function" || a.hasOwnProperty(y)) && (M(u.encodeKey(y)), M(a[y]), h++);
      else for (let y in a) (typeof a.hasOwnProperty != "function" || a.hasOwnProperty(y)) && (M(y), M(a[y]), h++);
      if (h < 65536)
        o[g++ + t] = h >> 8, o[g + t] = h & 255;
      else {
        i + 2 > X && z(i + 2);
        let y = g + t;
        o.copyWithin(y + 4, y + 2, i), i += 2, o[y - 1] = 186, U.setUint32(y, h);
      }
    } : (a, g) => {
      let h, y = s.transitions || (s.transitions = /* @__PURE__ */ Object.create(null)), d = 0, b = 0, E, S;
      if (this.keyMap) {
        S = Object.keys(a).map((I) => this.encodeKey(I)), b = S.length;
        for (let I = 0; I < b; I++) {
          let at = S[I];
          h = y[at], h || (h = y[at] = /* @__PURE__ */ Object.create(null), d++), y = h;
        }
      } else for (let I in a) (typeof a.hasOwnProperty != "function" || a.hasOwnProperty(I)) && (h = y[I], h || (y[K] & 1048576 && (E = y[K] & 65535), h = y[I] = /* @__PURE__ */ Object.create(null), d++), y = h, b++);
      let A = y[K];
      if (A !== void 0)
        A &= 65535, o[i++] = 217, o[i++] = A >> 8 | 224, o[i++] = A & 255;
      else if (S || (S = y.__keys__ || (y.__keys__ = Object.keys(a))), E === void 0 ? (A = s.nextId++, A || (A = 0, s.nextId = 1), A >= ht && (s.nextId = (A = m) + 1)) : A = E, s[A] = S, A < m) {
        o[i++] = 217, o[i++] = A >> 8 | 224, o[i++] = A & 255, y = s.transitions;
        for (let I = 0; I < b; I++)
          (y[K] === void 0 || y[K] & 1048576) && (y[K] = A), y = y[S[I]];
        y[K] = A | 1048576, n = !0;
      } else {
        if (y[K] = A, U.setUint32(i, 3655335680), i += 3, d && (de += oe * d), L.length >= ht - m && (L.shift()[K] = void 0), L.push(y), q(b + 2), M(57344 + A), M(S), g) return;
        for (let I in a) (typeof a.hasOwnProperty != "function" || a.hasOwnProperty(I)) && M(a[I]);
        return;
      }
      if (b < 24 ? o[i++] = 128 | b : q(b), !g)
        for (let I in a) (typeof a.hasOwnProperty != "function" || a.hasOwnProperty(I)) && M(a[I]);
    }, z = (a) => {
      let g;
      if (a > 16777216) {
        if (a - t > yt) throw new Error("Encoded buffer would be larger than maximum buffer size");
        g = Math.min(yt, Math.round(Math.max((a - t) * (a > 67108864 ? 1.25 : 2), 4194304) / 4096) * 4096);
      } else g = (Math.max(a - t << 2, o.length - 1) >> 12) + 1 << 12;
      let h = new Pe(g);
      return U = new DataView(h.buffer, 0, g), o.copy ? o.copy(h, 0, t, a) : h.set(o.slice(t, a)), i -= t, t = 0, X = h.length - 10, o = h;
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
        q(d);
        for (let b = 0; b < d; b++) {
          let E = a[b];
          E && (typeof E == "object" || i - t > re) ? g.element ? yield* fe(E, g.element) : yield* _e(E, g, "element") : M(E);
        }
      } else if (a[Symbol.iterator] && !a.buffer) {
        o[i++] = 159;
        for (let d of a) d && (typeof d == "object" || i - t > re) ? g.element ? yield* fe(d, g.element) : yield* _e(d, g, "element") : M(d);
        o[i++] = 255;
      } else Te(a) ? (pt(a.size, 64), yield o.subarray(t, i), yield a, ye()) : a[Symbol.asyncIterator] ? (o[i++] = 159, yield o.subarray(t, i), yield a, ye(), o[i++] = 255) : M(a);
      h && i > t ? yield o.subarray(t, i) : i - t > re && (yield o.subarray(t, i), ye());
    }
    function* _e(a, g, h) {
      let y = i - t;
      try {
        M(a), i - t > re && (yield o.subarray(t, i), ye());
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
    o = e, U = new DataView(o.buffer, o.byteOffset, o.byteLength), i = 0;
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
  e < 24 ? o[i++] = t | e : e < 256 ? (o[i++] = t | 24, o[i++] = e) : e < 65536 ? (o[i++] = t | 25, o[i++] = e >> 8, o[i++] = e & 255) : (o[i++] = t | 26, U.setUint32(i, e), i += 4);
}
var St = class {
  constructor(e, t, r) {
    this.structures = e, this.packedValues = t, this.version = r;
  }
};
function q(e) {
  e < 24 ? o[i++] = 128 | e : e < 256 ? (o[i++] = 152, o[i++] = e) : e < 65536 ? (o[i++] = 153, o[i++] = e >> 8, o[i++] = e & 255) : (o[i++] = 154, U.setUint32(i, e), i += 4);
}
var Kt = typeof Blob > "u" ? function() {
} : Blob;
function Te(e) {
  if (e instanceof Kt) return !0;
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
var $t = new Uint8Array(new Uint16Array([1]).buffer)[0] == 1;
et = [
  Date,
  Set,
  Error,
  RegExp,
  ae,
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
xe = [
  {
    tag: 1,
    encode(e, t) {
      let r = e.getTime() / 1e3;
      (this.useTimestamp32 || e.getMilliseconds() === 0) && r >= 0 && r < 4294967296 ? (o[i++] = 26, U.setUint32(i, r), i += 4) : (o[i++] = 251, U.setFloat64(i, r), i += 8);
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
  H(68, 1),
  H(69, 2),
  H(70, 4),
  H(71, 8),
  H(72, 1),
  H(77, 2),
  H(78, 4),
  H(79, 8),
  H(85, 4),
  H(86, 8),
  { encode(e, t) {
    let r = e.packedValues || [], n = e.structures || [];
    if (r.values.length > 0) {
      o[i++] = 216, o[i++] = 51, q(4);
      let s = r.values;
      t(s), q(0), q(0), packedObjectMap = Object.create(sharedPackedObjectMap || null);
      for (let l = 0, c = s.length; l < c; l++) packedObjectMap[s[l]] = l;
    }
    if (n) {
      U.setUint32(i, 3655335424), i += 3;
      let s = n.slice(0);
      s.unshift(57344), s.push(new ae(e.version, 1399353956)), t(s);
    } else t(new ae(e.version, 1399353956));
  } }
];
function H(e, t) {
  return !$t && t > 1 && (e -= 4), {
    tag: e,
    encode: function(n, s) {
      let l = n.byteLength, c = n.byteOffset || 0, u = n.buffer || n;
      s(me ? Re.from(u, c, l) : new Uint8Array(u, c, l));
    }
  };
}
function Ue(e, t) {
  let r = e.byteLength;
  r < 24 ? o[i++] = 64 + r : r < 256 ? (o[i++] = 88, o[i++] = r) : r < 65536 ? (o[i++] = 89, o[i++] = r >> 8, o[i++] = r & 255) : (o[i++] = 90, U.setUint32(i, r), i += 4), i + r >= o.length && t(i + r), o.set(e.buffer ? e : new Uint8Array(e), i), i += r;
}
function Wt(e, t) {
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
    et.unshift(e.Class), xe.unshift(e);
  }
  Lt(e);
}
var rt = new tt({ useRecords: !1 }), tr = rt.encode, rr = rt.encodeAsIterable, ir = rt.encodeAsAsyncIterable, { NEVER: nr, ALWAYS: sr, DECIMAL_ROUND: ar, DECIMAL_FIT: or } = Vt, fr = 512;
var De = 2048, Jt = class {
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
        c.compiled.has(this.argument) ? r.remaining = Math.min(this.argument, c.length) : c.slowReads++ >= ee.readThreshold && (c.compiled.add(this.argument), r.remaining = Math.min(this.argument, c.length));
        continue;
      }
      if (r.kind === "definition" && r.stage === 0) {
        const c = this.position;
        if (!this.header(e, t, !r.legacy)) return !1;
        if (r.legacy && this.major !== 4) {
          this.position = c, this.headers--, r.kind = "items", r.remaining = 1;
          continue;
        }
        r.remaining = r.legacy ? this.info === 31 ? -1 : this.argument : Math.max(2, this.argument), r.legacy && (r.remaining >= 0 ? ee.checkContainer(4, r.remaining) : r.limitMajor = 4, r.index = 0), r.total = r.remaining, r.stage = 1;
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
      if (r.limitMajor && (r.remaining === -1 || r.remaining === -2) && ee.checkContainer(r.limitMajor, ++r.count, r.mapsAsObjects), r.remaining > 0 ? r.remaining-- : r.remaining === -2 ? r.remaining = -3 : r.remaining === -3 && (r.remaining = -2), l === 31) {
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
          ee.checkContainer(n, s, this.mapsAsObjects), n === 5 && this.restoreMap && (this.mapsAsObjects = !0, this.restoreMap = !1), s && this.push("items", n === 5 ? s * 2 : s);
          break;
        case 6: {
          const c = ee.getTag(s, this.decoder);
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
          else if (s === 259 && ee.isBuiltinTag(s) && this.mapsAsObjects)
            this.push("items", 1).restoreMap = !0, this.mapsAsObjects = !1, this.restoreMap = !0;
          else if (s === 105 && ee.isBuiltinTag(s)) {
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
  if (typeof e[Symbol.iterator] == "function") return Yt(e, t);
  if (typeof e.then == "function" || typeof e[Symbol.asyncIterator] == "function") return Ht(e, t);
  throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise");
}
function* Yt(e, t) {
  const r = new tt(t);
  for (const n of e) yield r.encode(n);
}
async function* Ht(e, t) {
  const r = new tt(t);
  for await (const n of e) yield r.encode(n);
}
function cr(e, t = {}) {
  if (!e || typeof e != "object") throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
  const r = new Ze(t), n = new qt(r, t.maxIncompleteBufferSize);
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
var qt = class {
  constructor(e, t) {
    if (this.decoder = e, t === void 0 && (t = 67108864), typeof t != "number" || !(t >= 0)) throw new TypeError("maxIncompleteBufferSize must be a non-negative number");
    this.maxIncompleteBufferSize = Math.floor(t), this.buffer = null, this.bufferEnd = 0, this.appends = 0, this.scanner = null, this.scanned = !1, this.resetScanner = !1, this.neededLength = 0;
  }
  decodeAfterIncomplete(e) {
    if (!(ArrayBuffer.isView(e) && e.BYTES_PER_ELEMENT === 1)) throw new TypeError("Source must be a Uint8Array or Buffer");
    const t = this.bufferEnd + e.length;
    if (t < this.neededLength && t > this.maxIncompleteBufferSize) throw Ce();
    if (t > this.buffer.length) {
      const n = this.appends < 2 ? t : Math.max(t, Math.min(t + this.bufferEnd, this.maxIncompleteBufferSize)), s = Buffer.allocUnsafe(n);
      n > t && s.fill(0, t), s.set(this.buffer.subarray(0, this.bufferEnd)), this.buffer = s;
    }
    if (this.buffer.set(e, this.bufferEnd), this.bufferEnd = t, this.appends++, t < this.neededLength) return [];
    if (this.scanner || (this.scanner = new Jt(this.decoder)), this.resetScanner && (this.scanner.reset(), this.resetScanner = !1), !this.scanner.scan(this.buffer, t)) {
      if (this.neededLength = this.scanner.neededLength, t > this.maxIncompleteBufferSize) throw Ce();
      return [];
    }
    this.scanned = !0;
    const r = ee.decode(this.decoder, this.buffer.subarray(0, t), this.scanner.position);
    return this.scanned = !1, this.buffer = null, r;
  }
  keepIncomplete(e, t) {
    if (!e) return this.fail(/* @__PURE__ */ new Error("Decoding failed: " + e));
    if (!e.incomplete) return this.fail(e);
    if (this.scanned && e.lastPosition === 0)
      return e.incomplete = !1, this.fail(e);
    const r = this.buffer ? this.buffer.subarray(0, this.bufferEnd) : t, n = r.length - e.lastPosition;
    if (n > this.maxIncompleteBufferSize) return this.fail(Ce());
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
function Ce() {
  return /* @__PURE__ */ new Error("Maximum incomplete buffer size exceeded");
}
export {
  sr as ALWAYS,
  or as DECIMAL_FIT,
  ar as DECIMAL_ROUND,
  Ze as Decoder,
  tt as Encoder,
  Vt as FLOAT32_OPTIONS,
  nr as NEVER,
  fr as REUSE_BUFFER_MODE,
  ae as Tag,
  er as addExtension,
  Ee as clearSource,
  Zt as decode,
  cr as decodeIter,
  Xt as decodeMultiple,
  tr as encode,
  ir as encodeAsAsyncIterable,
  rr as encodeAsIterable,
  lr as encodeIter,
  Ot as isNativeAccelerationEnabled,
  Qt as roundFloat32,
  Gt as setSizeLimits
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiY2Jvci14LSF+ezAwMH1+LmpzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyIvLyAuLi8uLi8uLi9ub2RlX21vZHVsZXMvY2Jvci14L2RlY29kZS5qc1xudmFyIGRlY29kZXI7XG50cnkge1xuXHRkZWNvZGVyID0gbmV3IFRleHREZWNvZGVyKCk7XG59IGNhdGNoIChlcnJvcikge31cbnZhciBzcmM7XG52YXIgc3JjRW5kO1xudmFyIHBvc2l0aW9uJDEgPSAwO1xudmFyIEVNUFRZX0FSUkFZID0gW107XG52YXIgTEVHQUNZX1JFQ09SRF9JTkxJTkVfSUQgPSAxMDU7XG52YXIgUkVDT1JEX0RFRklOSVRJT05TX0lEID0gNTczNDI7XG52YXIgUkVDT1JEX0lOTElORV9JRCA9IDU3MzQzO1xudmFyIEJVTkRMRURfU1RSSU5HU19JRCA9IDU3MzM3O1xudmFyIFBBQ0tFRF9SRUZFUkVOQ0VfVEFHX0lEID0gNjtcbnZhciBtYXhBcnJheVNpemUgPSAxMTI4MWU0O1xudmFyIG1heE1hcFNpemUgPSAxNjgxZTQ7XG52YXIgbWF4T2JqZWN0U2l6ZSA9IDE2NzFlNDtcbnZhciBvYmplY3RTaXplTGltaXQgPSBtYXhPYmplY3RTaXplO1xudmFyIHN0cmluZ3MgPSBFTVBUWV9BUlJBWTtcbnZhciBzdHJpbmdQb3NpdGlvbiA9IDA7XG52YXIgY3VycmVudERlY29kZXIgPSB7fTtcbnZhciBjdXJyZW50U3RydWN0dXJlcztcbnZhciBzcmNTdHJpbmc7XG52YXIgc3JjU3RyaW5nU3RhcnQgPSAwO1xudmFyIHNyY1N0cmluZ0VuZCA9IDA7XG52YXIgYnVuZGxlZFN0cmluZ3MkMTtcbnZhciByZWZlcmVuY2VNYXA7XG52YXIgY3VycmVudEV4dGVuc2lvbnMgPSBbXTtcbnZhciBjdXJyZW50RXh0ZW5zaW9uUmFuZ2VzID0gW107XG52YXIgcGFja2VkVmFsdWVzO1xudmFyIGRhdGFWaWV3O1xudmFyIHJlc3RvcmVNYXBzQXNPYmplY3Q7XG52YXIgZGVmYXVsdE9wdGlvbnMgPSB7XG5cdHVzZVJlY29yZHM6IGZhbHNlLFxuXHRtYXBzQXNPYmplY3RzOiB0cnVlXG59O1xudmFyIHNlcXVlbnRpYWxNb2RlID0gZmFsc2U7XG52YXIgaW5saW5lT2JqZWN0UmVhZFRocmVzaG9sZCA9IDI7XG50cnkge1xuXHRuZXcgRnVuY3Rpb24oXCJcIik7XG59IGNhdGNoIChlcnJvcikge1xuXHRpbmxpbmVPYmplY3RSZWFkVGhyZXNob2xkID0gSW5maW5pdHk7XG59XG52YXIgRGVjb2RlciA9IGNsYXNzIERlY29kZXIge1xuXHRjb25zdHJ1Y3RvcihvcHRpb25zKSB7XG5cdFx0aWYgKG9wdGlvbnMpIHtcblx0XHRcdGlmICgob3B0aW9ucy5rZXlNYXAgfHwgb3B0aW9ucy5fa2V5TWFwKSAmJiAhb3B0aW9ucy51c2VSZWNvcmRzKSB7XG5cdFx0XHRcdG9wdGlvbnMudXNlUmVjb3JkcyA9IGZhbHNlO1xuXHRcdFx0XHRvcHRpb25zLm1hcHNBc09iamVjdHMgPSB0cnVlO1xuXHRcdFx0fVxuXHRcdFx0aWYgKG9wdGlvbnMudXNlUmVjb3JkcyA9PT0gZmFsc2UgJiYgb3B0aW9ucy5tYXBzQXNPYmplY3RzID09PSB2b2lkIDApIG9wdGlvbnMubWFwc0FzT2JqZWN0cyA9IHRydWU7XG5cdFx0XHRpZiAob3B0aW9ucy5nZXRTdHJ1Y3R1cmVzKSBvcHRpb25zLmdldFNoYXJlZCA9IG9wdGlvbnMuZ2V0U3RydWN0dXJlcztcblx0XHRcdGlmIChvcHRpb25zLmdldFNoYXJlZCAmJiAhb3B0aW9ucy5zdHJ1Y3R1cmVzKSAob3B0aW9ucy5zdHJ1Y3R1cmVzID0gW10pLnVuaW5pdGlhbGl6ZWQgPSB0cnVlO1xuXHRcdFx0aWYgKG9wdGlvbnMua2V5TWFwKSB7XG5cdFx0XHRcdHRoaXMubWFwS2V5ID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRcdFx0Zm9yIChsZXQgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKG9wdGlvbnMua2V5TWFwKSkgdGhpcy5tYXBLZXkuc2V0KHYsIGspO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRPYmplY3QuYXNzaWduKHRoaXMsIG9wdGlvbnMpO1xuXHR9XG5cdGRlY29kZUtleShrZXkpIHtcblx0XHRyZXR1cm4gdGhpcy5rZXlNYXAgPyB0aGlzLm1hcEtleS5nZXQoa2V5KSB8fCBrZXkgOiBrZXk7XG5cdH1cblx0ZW5jb2RlS2V5KGtleSkge1xuXHRcdHJldHVybiB0aGlzLmtleU1hcCAmJiB0aGlzLmtleU1hcC5oYXNPd25Qcm9wZXJ0eShrZXkpID8gdGhpcy5rZXlNYXBba2V5XSA6IGtleTtcblx0fVxuXHRlbmNvZGVLZXlzKHJlYykge1xuXHRcdGlmICghdGhpcy5fa2V5TWFwKSByZXR1cm4gcmVjO1xuXHRcdGxldCBtYXAgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdGZvciAobGV0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhyZWMpKSBtYXAuc2V0KHRoaXMuX2tleU1hcC5oYXNPd25Qcm9wZXJ0eShrKSA/IHRoaXMuX2tleU1hcFtrXSA6IGssIHYpO1xuXHRcdHJldHVybiBtYXA7XG5cdH1cblx0ZGVjb2RlS2V5cyhtYXApIHtcblx0XHRpZiAoIXRoaXMuX2tleU1hcCB8fCBtYXAuY29uc3RydWN0b3IubmFtZSAhPSBcIk1hcFwiKSByZXR1cm4gbWFwO1xuXHRcdGlmICghdGhpcy5fbWFwS2V5KSB7XG5cdFx0XHR0aGlzLl9tYXBLZXkgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdFx0Zm9yIChsZXQgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKHRoaXMuX2tleU1hcCkpIHRoaXMuX21hcEtleS5zZXQodiwgayk7XG5cdFx0fVxuXHRcdGxldCByZXMgPSB7fTtcblx0XHRtYXAuZm9yRWFjaCgodiwgaykgPT4gcmVzW3NhZmVLZXkodGhpcy5fbWFwS2V5LmhhcyhrKSA/IHRoaXMuX21hcEtleS5nZXQoaykgOiBrKV0gPSB2KTtcblx0XHRyZXR1cm4gcmVzO1xuXHR9XG5cdG1hcERlY29kZShzb3VyY2UsIGVuZCkge1xuXHRcdGxldCByZXMgPSB0aGlzLmRlY29kZShzb3VyY2UpO1xuXHRcdGlmICh0aGlzLl9rZXlNYXApIHN3aXRjaCAocmVzLmNvbnN0cnVjdG9yLm5hbWUpIHtcblx0XHRcdGNhc2UgXCJBcnJheVwiOiByZXR1cm4gcmVzLm1hcCgocikgPT4gdGhpcy5kZWNvZGVLZXlzKHIpKTtcblx0XHR9XG5cdFx0cmV0dXJuIHJlcztcblx0fVxuXHRkZWNvZGUoc291cmNlLCBlbmQpIHtcblx0XHRpZiAoc3JjKSByZXR1cm4gc2F2ZVN0YXRlKCgpID0+IHtcblx0XHRcdGNsZWFyU291cmNlKCk7XG5cdFx0XHRyZXR1cm4gdGhpcyA/IHRoaXMuZGVjb2RlKHNvdXJjZSwgZW5kKSA6IERlY29kZXIucHJvdG90eXBlLmRlY29kZS5jYWxsKGRlZmF1bHRPcHRpb25zLCBzb3VyY2UsIGVuZCk7XG5cdFx0fSk7XG5cdFx0c3JjRW5kID0gZW5kID4gLTEgJiYgZW5kIDwgc291cmNlLmxlbmd0aCA/IGVuZCA6IHNvdXJjZS5sZW5ndGg7XG5cdFx0cG9zaXRpb24kMSA9IDA7XG5cdFx0c3RyaW5nUG9zaXRpb24gPSAwO1xuXHRcdHNyY1N0cmluZ0VuZCA9IDA7XG5cdFx0c3JjU3RyaW5nID0gbnVsbDtcblx0XHRzdHJpbmdzID0gRU1QVFlfQVJSQVk7XG5cdFx0YnVuZGxlZFN0cmluZ3MkMSA9IG51bGw7XG5cdFx0c3JjID0gc291cmNlO1xuXHRcdHRyeSB7XG5cdFx0XHRkYXRhVmlldyA9IHNvdXJjZS5kYXRhVmlldyB8fCAoc291cmNlLmRhdGFWaWV3ID0gbmV3IERhdGFWaWV3KHNvdXJjZS5idWZmZXIsIHNvdXJjZS5ieXRlT2Zmc2V0LCBzb3VyY2UuYnl0ZUxlbmd0aCkpO1xuXHRcdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0XHRzcmMgPSBudWxsO1xuXHRcdFx0aWYgKHNvdXJjZSBpbnN0YW5jZW9mIFVpbnQ4QXJyYXkpIHRocm93IGVycm9yO1xuXHRcdFx0dGhyb3cgbmV3IEVycm9yKFwiU291cmNlIG11c3QgYmUgYSBVaW50OEFycmF5IG9yIEJ1ZmZlciBidXQgd2FzIGEgXCIgKyAoc291cmNlICYmIHR5cGVvZiBzb3VyY2UgPT0gXCJvYmplY3RcIiA/IHNvdXJjZS5jb25zdHJ1Y3Rvci5uYW1lIDogdHlwZW9mIHNvdXJjZSkpO1xuXHRcdH1cblx0XHRpZiAodGhpcyBpbnN0YW5jZW9mIERlY29kZXIpIHtcblx0XHRcdGN1cnJlbnREZWNvZGVyID0gdGhpcztcblx0XHRcdHBhY2tlZFZhbHVlcyA9IHRoaXMuc2hhcmVkVmFsdWVzICYmICh0aGlzLnBhY2sgPyBuZXcgQXJyYXkodGhpcy5tYXhQcml2YXRlUGFja2VkVmFsdWVzIHx8IDE2KS5jb25jYXQodGhpcy5zaGFyZWRWYWx1ZXMpIDogdGhpcy5zaGFyZWRWYWx1ZXMpO1xuXHRcdFx0aWYgKHRoaXMuc3RydWN0dXJlcykge1xuXHRcdFx0XHRjdXJyZW50U3RydWN0dXJlcyA9IHRoaXMuc3RydWN0dXJlcztcblx0XHRcdFx0cmV0dXJuIGNoZWNrZWRSZWFkKCk7XG5cdFx0XHR9IGVsc2UgaWYgKCFjdXJyZW50U3RydWN0dXJlcyB8fCBjdXJyZW50U3RydWN0dXJlcy5sZW5ndGggPiAwKSBjdXJyZW50U3RydWN0dXJlcyA9IFtdO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRjdXJyZW50RGVjb2RlciA9IGRlZmF1bHRPcHRpb25zO1xuXHRcdFx0aWYgKCFjdXJyZW50U3RydWN0dXJlcyB8fCBjdXJyZW50U3RydWN0dXJlcy5sZW5ndGggPiAwKSBjdXJyZW50U3RydWN0dXJlcyA9IFtdO1xuXHRcdFx0cGFja2VkVmFsdWVzID0gbnVsbDtcblx0XHR9XG5cdFx0cmV0dXJuIGNoZWNrZWRSZWFkKCk7XG5cdH1cblx0ZGVjb2RlTXVsdGlwbGUoc291cmNlLCBmb3JFYWNoKSB7XG5cdFx0aWYgKHNyYykgcmV0dXJuIHNhdmVTdGF0ZSgoKSA9PiB7XG5cdFx0XHRjbGVhclNvdXJjZSgpO1xuXHRcdFx0cmV0dXJuIHRoaXMgPyB0aGlzLmRlY29kZU11bHRpcGxlKHNvdXJjZSwgZm9yRWFjaCkgOiBkZWZhdWx0RGVjb2Rlci5kZWNvZGVNdWx0aXBsZShzb3VyY2UsIGZvckVhY2gpO1xuXHRcdH0pO1xuXHRcdGxldCB2YWx1ZXMsIGxhc3RQb3NpdGlvbiA9IDA7XG5cdFx0dHJ5IHtcblx0XHRcdGxldCBzaXplID0gc291cmNlLmxlbmd0aDtcblx0XHRcdHNlcXVlbnRpYWxNb2RlID0gdHJ1ZTtcblx0XHRcdGxldCB2YWx1ZSA9IHRoaXMgPyB0aGlzLmRlY29kZShzb3VyY2UsIHNpemUpIDogZGVmYXVsdERlY29kZXIuZGVjb2RlKHNvdXJjZSwgc2l6ZSk7XG5cdFx0XHRpZiAoZm9yRWFjaCkge1xuXHRcdFx0XHRsZXQgZW5kID0gcG9zaXRpb24kMTtcblx0XHRcdFx0aWYgKGZvckVhY2godmFsdWUpID09PSBmYWxzZSkgcmV0dXJuO1xuXHRcdFx0XHR3aGlsZSAoZW5kIDwgc2l6ZSkge1xuXHRcdFx0XHRcdGxhc3RQb3NpdGlvbiA9IGVuZDtcblx0XHRcdFx0XHR2YWx1ZSA9IGNoZWNrZWRSZWFkKCk7XG5cdFx0XHRcdFx0ZW5kID0gcG9zaXRpb24kMTtcblx0XHRcdFx0XHRpZiAoZm9yRWFjaCh2YWx1ZSkgPT09IGZhbHNlKSByZXR1cm47XG5cdFx0XHRcdH1cblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHZhbHVlcyA9IFt2YWx1ZV07XG5cdFx0XHRcdHdoaWxlIChwb3NpdGlvbiQxIDwgc2l6ZSkge1xuXHRcdFx0XHRcdGxhc3RQb3NpdGlvbiA9IHBvc2l0aW9uJDE7XG5cdFx0XHRcdFx0dmFsdWVzLnB1c2goY2hlY2tlZFJlYWQoKSk7XG5cdFx0XHRcdH1cblx0XHRcdFx0cmV0dXJuIHZhbHVlcztcblx0XHRcdH1cblx0XHR9IGNhdGNoIChlcnJvcikge1xuXHRcdFx0aWYgKGVycm9yICYmICh0eXBlb2YgZXJyb3IgPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZXJyb3IgPT0gXCJmdW5jdGlvblwiKSkge1xuXHRcdFx0XHRlcnJvci5sYXN0UG9zaXRpb24gPSBsYXN0UG9zaXRpb247XG5cdFx0XHRcdGVycm9yLnZhbHVlcyA9IHZhbHVlcztcblx0XHRcdH1cblx0XHRcdHRocm93IGVycm9yO1xuXHRcdH0gZmluYWxseSB7XG5cdFx0XHRzZXF1ZW50aWFsTW9kZSA9IGZhbHNlO1xuXHRcdFx0Y2xlYXJTb3VyY2UoKTtcblx0XHR9XG5cdH1cbn07XG52YXIgbmVzdGVkRGVjb2RlRXJyb3JzID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrU2V0KCk7XG52YXIgYXJyYXlBbGxvY2F0aW9uQnVkZ2V0O1xuZnVuY3Rpb24gY2hlY2tlZFJlYWQoKSB7XG5cdHRyeSB7XG5cdFx0YXJyYXlBbGxvY2F0aW9uQnVkZ2V0ID0gc3JjRW5kIC0gcG9zaXRpb24kMTtcblx0XHRsZXQgcmVzdWx0ID0gcmVhZCgpO1xuXHRcdGlmIChidW5kbGVkU3RyaW5ncyQxKSB7XG5cdFx0XHRpZiAocG9zaXRpb24kMSA+PSBidW5kbGVkU3RyaW5ncyQxLnBvc3RCdW5kbGVQb3NpdGlvbikgdGhyb3cgbmV3IEVycm9yKFwiVW5leHBlY3RlZCBidW5kbGUgcG9zaXRpb25cIik7XG5cdFx0XHRwb3NpdGlvbiQxID0gYnVuZGxlZFN0cmluZ3MkMS5wb3N0QnVuZGxlUG9zaXRpb247XG5cdFx0XHRidW5kbGVkU3RyaW5ncyQxID0gbnVsbDtcblx0XHR9XG5cdFx0aWYgKHBvc2l0aW9uJDEgPT0gc3JjRW5kKSB7XG5cdFx0XHRjdXJyZW50U3RydWN0dXJlcyA9IG51bGw7XG5cdFx0XHRzcmMgPSBudWxsO1xuXHRcdFx0aWYgKHJlZmVyZW5jZU1hcCkgcmVmZXJlbmNlTWFwID0gbnVsbDtcblx0XHR9IGVsc2UgaWYgKHBvc2l0aW9uJDEgPiBzcmNFbmQpIHtcblx0XHRcdGxldCBlcnJvciA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJVbmV4cGVjdGVkIGVuZCBvZiBDQk9SIGRhdGFcIik7XG5cdFx0XHRlcnJvci5pbmNvbXBsZXRlID0gdHJ1ZTtcblx0XHRcdHRocm93IGVycm9yO1xuXHRcdH0gZWxzZSBpZiAoIXNlcXVlbnRpYWxNb2RlKSB0aHJvdyBuZXcgRXJyb3IoXCJEYXRhIHJlYWQsIGJ1dCBlbmQgb2YgYnVmZmVyIG5vdCByZWFjaGVkXCIpO1xuXHRcdHJldHVybiByZXN1bHQ7XG5cdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0Y2xlYXJTb3VyY2UoKTtcblx0XHRpZiAobmVzdGVkRGVjb2RlRXJyb3JzLmhhcyhlcnJvcikpIHtcblx0XHRcdGlmIChlcnJvci5pbmNvbXBsZXRlKSBlcnJvci5pbmNvbXBsZXRlID0gZmFsc2U7XG5cdFx0fSBlbHNlIGlmIChlcnJvciBpbnN0YW5jZW9mIFJhbmdlRXJyb3IgJiYgcG9zaXRpb24kMSArIDggPiBzcmNFbmQgfHwgZXJyb3IgJiYgdHlwZW9mIGVycm9yLm1lc3NhZ2UgPT0gXCJzdHJpbmdcIiAmJiBlcnJvci5tZXNzYWdlLnN0YXJ0c1dpdGgoXCJVbmV4cGVjdGVkIGVuZCBvZiBidWZmZXJcIikpIGVycm9yLmluY29tcGxldGUgPSB0cnVlO1xuXHRcdHRocm93IGVycm9yO1xuXHR9XG59XG5mdW5jdGlvbiByZWFkQnJlYWsoKSB7XG5cdGlmIChwb3NpdGlvbiQxIDwgc3JjRW5kICYmIHNyY1twb3NpdGlvbiQxXSA9PT0gMjU1KSB7XG5cdFx0cG9zaXRpb24kMSsrO1xuXHRcdHJldHVybiB0cnVlO1xuXHR9XG5cdHJldHVybiBmYWxzZTtcbn1cbmZ1bmN0aW9uIGVuZE9mQ0JPUkVycm9yKG5lZWRlZEVuZCkge1xuXHRsZXQgZXJyb3IgPSAvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiVW5leHBlY3RlZCBlbmQgb2YgQ0JPUiBkYXRhXCIpO1xuXHRlcnJvci5pbmNvbXBsZXRlID0gdHJ1ZTtcblx0aWYgKG5lZWRlZEVuZCkgZXJyb3IubmVlZGVkRW5kID0gbmVlZGVkRW5kO1xuXHRyZXR1cm4gZXJyb3I7XG59XG5mdW5jdGlvbiByZWFkKCkge1xuXHRpZiAoIShwb3NpdGlvbiQxIDwgc3JjRW5kKSkgdGhyb3cgZW5kT2ZDQk9SRXJyb3IoKTtcblx0bGV0IHRva2VuID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdGxldCBtYWpvclR5cGUgPSB0b2tlbiA+PiA1O1xuXHR0b2tlbiA9IHRva2VuICYgMzE7XG5cdGlmICh0b2tlbiA+IDIzKSBzd2l0Y2ggKHRva2VuKSB7XG5cdFx0Y2FzZSAyNDpcblx0XHRcdGlmIChwb3NpdGlvbiQxID49IHNyY0VuZCkgdGhyb3cgZW5kT2ZDQk9SRXJyb3IoKTtcblx0XHRcdHRva2VuID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdFx0XHRicmVhaztcblx0XHRjYXNlIDI1OlxuXHRcdFx0aWYgKG1ham9yVHlwZSA9PSA3KSByZXR1cm4gZ2V0RmxvYXQxNigpO1xuXHRcdFx0dG9rZW4gPSBkYXRhVmlldy5nZXRVaW50MTYocG9zaXRpb24kMSk7XG5cdFx0XHRwb3NpdGlvbiQxICs9IDI7XG5cdFx0XHRicmVhaztcblx0XHRjYXNlIDI2OlxuXHRcdFx0aWYgKG1ham9yVHlwZSA9PSA3KSB7XG5cdFx0XHRcdGxldCB2YWx1ZSA9IGRhdGFWaWV3LmdldEZsb2F0MzIocG9zaXRpb24kMSk7XG5cdFx0XHRcdGlmIChjdXJyZW50RGVjb2Rlci51c2VGbG9hdDMyID4gMikge1xuXHRcdFx0XHRcdGxldCBtdWx0aXBsaWVyID0gbXVsdDEwWyhzcmNbcG9zaXRpb24kMV0gJiAxMjcpIDw8IDEgfCBzcmNbcG9zaXRpb24kMSArIDFdID4+IDddO1xuXHRcdFx0XHRcdHBvc2l0aW9uJDEgKz0gNDtcblx0XHRcdFx0XHRyZXR1cm4gKG11bHRpcGxpZXIgKiB2YWx1ZSArICh2YWx1ZSA+IDAgPyAuNSA6IC0uNSkgPj4gMCkgLyBtdWx0aXBsaWVyO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHBvc2l0aW9uJDEgKz0gNDtcblx0XHRcdFx0cmV0dXJuIHZhbHVlO1xuXHRcdFx0fVxuXHRcdFx0dG9rZW4gPSBkYXRhVmlldy5nZXRVaW50MzIocG9zaXRpb24kMSk7XG5cdFx0XHRwb3NpdGlvbiQxICs9IDQ7XG5cdFx0XHRpZiAobWFqb3JUeXBlID09PSAxKSByZXR1cm4gLTEgLSB0b2tlbjtcblx0XHRcdGJyZWFrO1xuXHRcdGNhc2UgMjc6XG5cdFx0XHRpZiAobWFqb3JUeXBlID09IDcpIHtcblx0XHRcdFx0bGV0IHZhbHVlID0gZGF0YVZpZXcuZ2V0RmxvYXQ2NChwb3NpdGlvbiQxKTtcblx0XHRcdFx0cG9zaXRpb24kMSArPSA4O1xuXHRcdFx0XHRyZXR1cm4gdmFsdWU7XG5cdFx0XHR9XG5cdFx0XHRpZiAobWFqb3JUeXBlID4gMSkge1xuXHRcdFx0XHRpZiAoZGF0YVZpZXcuZ2V0VWludDMyKHBvc2l0aW9uJDEpID4gMCkgdGhyb3cgbmV3IEVycm9yKFwiSmF2YVNjcmlwdCBkb2VzIG5vdCBzdXBwb3J0IGFycmF5cywgbWFwcywgb3Igc3RyaW5ncyB3aXRoIGxlbmd0aCBvdmVyIDQyOTQ5NjcyOTVcIik7XG5cdFx0XHRcdHRva2VuID0gZGF0YVZpZXcuZ2V0VWludDMyKHBvc2l0aW9uJDEgKyA0KTtcblx0XHRcdH0gZWxzZSBpZiAoY3VycmVudERlY29kZXIuaW50NjRBc051bWJlcikge1xuXHRcdFx0XHR0b2tlbiA9IGRhdGFWaWV3LmdldFVpbnQzMihwb3NpdGlvbiQxKSAqIDQyOTQ5NjcyOTY7XG5cdFx0XHRcdHRva2VuICs9IGRhdGFWaWV3LmdldFVpbnQzMihwb3NpdGlvbiQxICsgNCk7XG5cdFx0XHRcdHBvc2l0aW9uJDEgKz0gODtcblx0XHRcdFx0aWYgKG1ham9yVHlwZSA9PT0gMSkgcmV0dXJuIC0xIC0gdG9rZW47XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0fSBlbHNlIHRva2VuID0gZGF0YVZpZXcuZ2V0QmlnVWludDY0KHBvc2l0aW9uJDEpO1xuXHRcdFx0cG9zaXRpb24kMSArPSA4O1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAzMTogc3dpdGNoIChtYWpvclR5cGUpIHtcblx0XHRcdGNhc2UgMjpcblx0XHRcdGNhc2UgMzogdGhyb3cgbmV3IEVycm9yKFwiSW5kZWZpbml0ZSBsZW5ndGggbm90IHN1cHBvcnRlZCBmb3IgYnl0ZSBvciB0ZXh0IHN0cmluZ3NcIik7XG5cdFx0XHRjYXNlIDQ6XG5cdFx0XHRcdGxldCBhcnJheSA9IFtdO1xuXHRcdFx0XHRsZXQgaSA9IDA7XG5cdFx0XHRcdHdoaWxlICghcmVhZEJyZWFrKCkpIHtcblx0XHRcdFx0XHRpZiAoaSA+PSBtYXhBcnJheVNpemUpIHRocm93IG5ldyBFcnJvcihgQXJyYXkgbGVuZ3RoIGV4Y2VlZHMgJHttYXhBcnJheVNpemV9YCk7XG5cdFx0XHRcdFx0YXJyYXlbaSsrXSA9IHJlYWQoKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gbWFqb3JUeXBlID09IDQgPyBhcnJheSA6IG1ham9yVHlwZSA9PSAzID8gYXJyYXkuam9pbihcIlwiKSA6IEJ1ZmZlci5jb25jYXQoYXJyYXkpO1xuXHRcdFx0Y2FzZSA1OlxuXHRcdFx0XHRsZXQga2V5O1xuXHRcdFx0XHRpZiAoY3VycmVudERlY29kZXIubWFwc0FzT2JqZWN0cykge1xuXHRcdFx0XHRcdGxldCBvYmplY3QgPSB7fTtcblx0XHRcdFx0XHRsZXQgaSA9IDA7XG5cdFx0XHRcdFx0aWYgKGN1cnJlbnREZWNvZGVyLmtleU1hcCkgd2hpbGUgKCFyZWFkQnJlYWsoKSkge1xuXHRcdFx0XHRcdFx0a2V5ID0gcmVhZCgpO1xuXHRcdFx0XHRcdFx0aWYgKGkrKyA+PSBvYmplY3RTaXplTGltaXQpIHRocm93IG5ldyBFcnJvcihgUHJvcGVydHkgY291bnQgZXhjZWVkcyAke29iamVjdFNpemVMaW1pdH1gKTtcblx0XHRcdFx0XHRcdG9iamVjdFtzYWZlS2V5KGN1cnJlbnREZWNvZGVyLmRlY29kZUtleShrZXkpKV0gPSByZWFkKCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdGVsc2Ugd2hpbGUgKCFyZWFkQnJlYWsoKSkge1xuXHRcdFx0XHRcdFx0a2V5ID0gcmVhZCgpO1xuXHRcdFx0XHRcdFx0aWYgKGkrKyA+PSBvYmplY3RTaXplTGltaXQpIHRocm93IG5ldyBFcnJvcihgUHJvcGVydHkgY291bnQgZXhjZWVkcyAke29iamVjdFNpemVMaW1pdH1gKTtcblx0XHRcdFx0XHRcdG9iamVjdFtzYWZlS2V5KGtleSldID0gcmVhZCgpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRyZXR1cm4gb2JqZWN0O1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdGlmIChyZXN0b3JlTWFwc0FzT2JqZWN0KSB7XG5cdFx0XHRcdFx0XHRjdXJyZW50RGVjb2Rlci5tYXBzQXNPYmplY3RzID0gdHJ1ZTtcblx0XHRcdFx0XHRcdHJlc3RvcmVNYXBzQXNPYmplY3QgPSBmYWxzZTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0bGV0IG1hcCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0XHRcdFx0aWYgKGN1cnJlbnREZWNvZGVyLmtleU1hcCkge1xuXHRcdFx0XHRcdFx0bGV0IGkgPSAwO1xuXHRcdFx0XHRcdFx0d2hpbGUgKCFyZWFkQnJlYWsoKSkge1xuXHRcdFx0XHRcdFx0XHRrZXkgPSByZWFkKCk7XG5cdFx0XHRcdFx0XHRcdGlmIChpKysgPj0gbWF4TWFwU2l6ZSkgdGhyb3cgbmV3IEVycm9yKGBNYXAgc2l6ZSBleGNlZWRzICR7bWF4TWFwU2l6ZX1gKTtcblx0XHRcdFx0XHRcdFx0bWFwLnNldChjdXJyZW50RGVjb2Rlci5kZWNvZGVLZXkoa2V5KSwgcmVhZCgpKTtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdFx0bGV0IGkgPSAwO1xuXHRcdFx0XHRcdFx0d2hpbGUgKCFyZWFkQnJlYWsoKSkge1xuXHRcdFx0XHRcdFx0XHRrZXkgPSByZWFkKCk7XG5cdFx0XHRcdFx0XHRcdGlmIChpKysgPj0gbWF4TWFwU2l6ZSkgdGhyb3cgbmV3IEVycm9yKGBNYXAgc2l6ZSBleGNlZWRzICR7bWF4TWFwU2l6ZX1gKTtcblx0XHRcdFx0XHRcdFx0bWFwLnNldChrZXksIHJlYWQoKSk7XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHJldHVybiBtYXA7XG5cdFx0XHRcdH1cblx0XHRcdGNhc2UgNzogdGhyb3cgbmV3IEVycm9yKFwiVW5leHBlY3RlZCBicmVhayBzdG9wIGNvZGUgb3V0c2lkZSBvZiBhbiBpbmRlZmluaXRlLWxlbmd0aCBpdGVtXCIpO1xuXHRcdFx0ZGVmYXVsdDogdGhyb3cgbmV3IEVycm9yKFwiSW52YWxpZCBtYWpvciB0eXBlIGZvciBpbmRlZmluaXRlIGxlbmd0aCBcIiArIG1ham9yVHlwZSk7XG5cdFx0fVxuXHRcdGRlZmF1bHQ6IHRocm93IG5ldyBFcnJvcihcIlVua25vd24gdG9rZW4gXCIgKyB0b2tlbik7XG5cdH1cblx0c3dpdGNoIChtYWpvclR5cGUpIHtcblx0XHRjYXNlIDA6IHJldHVybiB0b2tlbjtcblx0XHRjYXNlIDE6IHJldHVybiB+dG9rZW47XG5cdFx0Y2FzZSAyOlxuXHRcdFx0aWYgKHRva2VuID4gc3JjRW5kIC0gcG9zaXRpb24kMSkgdGhyb3cgZW5kT2ZDQk9SRXJyb3IocG9zaXRpb24kMSArIHRva2VuKTtcblx0XHRcdHJldHVybiByZWFkQmluKHRva2VuKTtcblx0XHRjYXNlIDM6XG5cdFx0XHRpZiAoc3JjU3RyaW5nRW5kID49IHBvc2l0aW9uJDEpIHJldHVybiBzcmNTdHJpbmcuc2xpY2UocG9zaXRpb24kMSAtIHNyY1N0cmluZ1N0YXJ0LCAocG9zaXRpb24kMSArPSB0b2tlbikgLSBzcmNTdHJpbmdTdGFydCk7XG5cdFx0XHRpZiAodG9rZW4gPiBzcmNFbmQgLSBwb3NpdGlvbiQxKSB0aHJvdyBlbmRPZkNCT1JFcnJvcihwb3NpdGlvbiQxICsgdG9rZW4pO1xuXHRcdFx0aWYgKHNyY1N0cmluZ0VuZCA9PSAwICYmIHNyY0VuZCA8IDE0MCAmJiB0b2tlbiA8IDMyKSB7XG5cdFx0XHRcdGxldCBzdHJpbmcgPSB0b2tlbiA8IDE2ID8gc2hvcnRTdHJpbmdJbkpTKHRva2VuKSA6IGxvbmdTdHJpbmdJbkpTKHRva2VuKTtcblx0XHRcdFx0aWYgKHN0cmluZyAhPSBudWxsKSByZXR1cm4gc3RyaW5nO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHJlYWRGaXhlZFN0cmluZyh0b2tlbik7XG5cdFx0Y2FzZSA0OlxuXHRcdFx0aWYgKHRva2VuID4gbWF4QXJyYXlTaXplKSB0aHJvdyBuZXcgRXJyb3IoYEFycmF5IGxlbmd0aCBleGNlZWRzICR7bWF4QXJyYXlTaXplfWApO1xuXHRcdFx0aWYgKHRva2VuID4gc3JjRW5kIC0gcG9zaXRpb24kMSB8fCAoYXJyYXlBbGxvY2F0aW9uQnVkZ2V0IC09IHRva2VuKSA8IDApIHRocm93IGVuZE9mQ0JPUkVycm9yKHBvc2l0aW9uJDEgKyB0b2tlbik7XG5cdFx0XHRsZXQgYXJyYXkgPSBuZXcgQXJyYXkodG9rZW4pO1xuXHRcdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCB0b2tlbjsgaSsrKSBhcnJheVtpXSA9IHJlYWQoKTtcblx0XHRcdHJldHVybiBhcnJheTtcblx0XHRjYXNlIDU6IGlmIChjdXJyZW50RGVjb2Rlci5tYXBzQXNPYmplY3RzKSB7XG5cdFx0XHRpZiAodG9rZW4gPiBvYmplY3RTaXplTGltaXQpIHRocm93IG5ldyBFcnJvcihgUHJvcGVydHkgY291bnQgZXhjZWVkcyAke29iamVjdFNpemVMaW1pdH1gKTtcblx0XHRcdGlmICh0b2tlbiA+IChzcmNFbmQgLSBwb3NpdGlvbiQxKSAvIDIpIHRocm93IGVuZE9mQ0JPUkVycm9yKHBvc2l0aW9uJDEgKyAyICogdG9rZW4pO1xuXHRcdFx0bGV0IG9iamVjdCA9IHt9O1xuXHRcdFx0aWYgKGN1cnJlbnREZWNvZGVyLmtleU1hcCkgZm9yIChsZXQgaSA9IDA7IGkgPCB0b2tlbjsgaSsrKSBvYmplY3Rbc2FmZUtleShjdXJyZW50RGVjb2Rlci5kZWNvZGVLZXkocmVhZCgpKSldID0gcmVhZCgpO1xuXHRcdFx0ZWxzZSBmb3IgKGxldCBpID0gMDsgaSA8IHRva2VuOyBpKyspIG9iamVjdFtzYWZlS2V5KHJlYWQoKSldID0gcmVhZCgpO1xuXHRcdFx0cmV0dXJuIG9iamVjdDtcblx0XHR9IGVsc2Uge1xuXHRcdFx0aWYgKHJlc3RvcmVNYXBzQXNPYmplY3QpIHtcblx0XHRcdFx0Y3VycmVudERlY29kZXIubWFwc0FzT2JqZWN0cyA9IHRydWU7XG5cdFx0XHRcdHJlc3RvcmVNYXBzQXNPYmplY3QgPSBmYWxzZTtcblx0XHRcdH1cblx0XHRcdGlmICh0b2tlbiA+IG1heE1hcFNpemUpIHRocm93IG5ldyBFcnJvcihgTWFwIHNpemUgZXhjZWVkcyAke21heE1hcFNpemV9YCk7XG5cdFx0XHRpZiAodG9rZW4gPiAoc3JjRW5kIC0gcG9zaXRpb24kMSkgLyAyKSB0aHJvdyBlbmRPZkNCT1JFcnJvcihwb3NpdGlvbiQxICsgMiAqIHRva2VuKTtcblx0XHRcdGxldCBtYXAgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdFx0aWYgKGN1cnJlbnREZWNvZGVyLmtleU1hcCkgZm9yIChsZXQgaSA9IDA7IGkgPCB0b2tlbjsgaSsrKSBtYXAuc2V0KGN1cnJlbnREZWNvZGVyLmRlY29kZUtleShyZWFkKCkpLCByZWFkKCkpO1xuXHRcdFx0ZWxzZSBmb3IgKGxldCBpID0gMDsgaSA8IHRva2VuOyBpKyspIG1hcC5zZXQocmVhZCgpLCByZWFkKCkpO1xuXHRcdFx0cmV0dXJuIG1hcDtcblx0XHR9XG5cdFx0Y2FzZSA2OlxuXHRcdFx0aWYgKHRva2VuID49IEJVTkRMRURfU1RSSU5HU19JRCkge1xuXHRcdFx0XHRsZXQgc3RydWN0dXJlID0gY3VycmVudFN0cnVjdHVyZXNbdG9rZW4gJiA4MTkxXTtcblx0XHRcdFx0aWYgKHN0cnVjdHVyZSkge1xuXHRcdFx0XHRcdGlmICghc3RydWN0dXJlLnJlYWQpIHN0cnVjdHVyZS5yZWFkID0gY3JlYXRlU3RydWN0dXJlUmVhZGVyKHN0cnVjdHVyZSk7XG5cdFx0XHRcdFx0cmV0dXJuIHN0cnVjdHVyZS5yZWFkKCk7XG5cdFx0XHRcdH1cblx0XHRcdFx0aWYgKHRva2VuIDwgNjU1MzYpIHtcblx0XHRcdFx0XHRpZiAodG9rZW4gPT0gUkVDT1JEX0lOTElORV9JRCkge1xuXHRcdFx0XHRcdFx0bGV0IGxlbmd0aCA9IHJlYWRKdXN0TGVuZ3RoKCk7XG5cdFx0XHRcdFx0XHRsZXQgaWQgPSByZWFkKCk7XG5cdFx0XHRcdFx0XHRsZXQgc3RydWN0dXJlID0gcmVhZCgpO1xuXHRcdFx0XHRcdFx0cmVjb3JkRGVmaW5pdGlvbihpZCwgc3RydWN0dXJlKTtcblx0XHRcdFx0XHRcdGxldCBvYmplY3QgPSB7fTtcblx0XHRcdFx0XHRcdGlmIChjdXJyZW50RGVjb2Rlci5rZXlNYXApIGZvciAobGV0IGkgPSAyOyBpIDwgbGVuZ3RoOyBpKyspIHtcblx0XHRcdFx0XHRcdFx0bGV0IGtleSA9IGN1cnJlbnREZWNvZGVyLmRlY29kZUtleShzdHJ1Y3R1cmVbaSAtIDJdKTtcblx0XHRcdFx0XHRcdFx0b2JqZWN0W3NhZmVLZXkoa2V5KV0gPSByZWFkKCk7XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRlbHNlIGZvciAobGV0IGkgPSAyOyBpIDwgbGVuZ3RoOyBpKyspIHtcblx0XHRcdFx0XHRcdFx0bGV0IGtleSA9IHN0cnVjdHVyZVtpIC0gMl07XG5cdFx0XHRcdFx0XHRcdG9iamVjdFtzYWZlS2V5KGtleSldID0gcmVhZCgpO1xuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0cmV0dXJuIG9iamVjdDtcblx0XHRcdFx0XHR9IGVsc2UgaWYgKHRva2VuID09IFJFQ09SRF9ERUZJTklUSU9OU19JRCkge1xuXHRcdFx0XHRcdFx0bGV0IGxlbmd0aCA9IHJlYWRKdXN0TGVuZ3RoKCk7XG5cdFx0XHRcdFx0XHRsZXQgaWQgPSByZWFkKCk7XG5cdFx0XHRcdFx0XHRmb3IgKGxldCBpID0gMjsgaSA8IGxlbmd0aDsgaSsrKSByZWNvcmREZWZpbml0aW9uKGlkKyssIHJlYWQoKSk7XG5cdFx0XHRcdFx0XHRyZXR1cm4gcmVhZCgpO1xuXHRcdFx0XHRcdH0gZWxzZSBpZiAodG9rZW4gPT0gQlVORExFRF9TVFJJTkdTX0lEKSByZXR1cm4gcmVhZEJ1bmRsZUV4dCgpO1xuXHRcdFx0XHRcdGlmIChjdXJyZW50RGVjb2Rlci5nZXRTaGFyZWQpIHtcblx0XHRcdFx0XHRcdGxvYWRTaGFyZWQoKTtcblx0XHRcdFx0XHRcdHN0cnVjdHVyZSA9IGN1cnJlbnRTdHJ1Y3R1cmVzW3Rva2VuICYgODE5MV07XG5cdFx0XHRcdFx0XHRpZiAoc3RydWN0dXJlKSB7XG5cdFx0XHRcdFx0XHRcdGlmICghc3RydWN0dXJlLnJlYWQpIHN0cnVjdHVyZS5yZWFkID0gY3JlYXRlU3RydWN0dXJlUmVhZGVyKHN0cnVjdHVyZSk7XG5cdFx0XHRcdFx0XHRcdHJldHVybiBzdHJ1Y3R1cmUucmVhZCgpO1xuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0bGV0IGV4dGVuc2lvbiA9IGN1cnJlbnRFeHRlbnNpb25zW3Rva2VuXTtcblx0XHRcdGlmIChleHRlbnNpb24pIHtcblx0XHRcdFx0aWYgKGV4dGVuc2lvbi5oYW5kbGVzUmVhZCkgcmV0dXJuIGV4dGVuc2lvbihyZWFkKTtcblx0XHRcdFx0ZWxzZSByZXR1cm4gZXh0ZW5zaW9uKHJlYWQoKSk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRsZXQgaW5wdXQgPSByZWFkKCk7XG5cdFx0XHRcdGZvciAobGV0IGkgPSAwOyBpIDwgY3VycmVudEV4dGVuc2lvblJhbmdlcy5sZW5ndGg7IGkrKykge1xuXHRcdFx0XHRcdGxldCB2YWx1ZSA9IGN1cnJlbnRFeHRlbnNpb25SYW5nZXNbaV0odG9rZW4sIGlucHV0KTtcblx0XHRcdFx0XHRpZiAodmFsdWUgIT09IHZvaWQgMCkgcmV0dXJuIHZhbHVlO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiBuZXcgVGFnKGlucHV0LCB0b2tlbik7XG5cdFx0XHR9XG5cdFx0Y2FzZSA3OiBzd2l0Y2ggKHRva2VuKSB7XG5cdFx0XHRjYXNlIDIwOiByZXR1cm4gZmFsc2U7XG5cdFx0XHRjYXNlIDIxOiByZXR1cm4gdHJ1ZTtcblx0XHRcdGNhc2UgMjI6IHJldHVybiBudWxsO1xuXHRcdFx0Y2FzZSAyMzogcmV0dXJuO1xuXHRcdFx0ZGVmYXVsdDpcblx0XHRcdFx0bGV0IHBhY2tlZFZhbHVlID0gKHBhY2tlZFZhbHVlcyB8fCBnZXRQYWNrZWRWYWx1ZXMoKSlbdG9rZW5dO1xuXHRcdFx0XHRpZiAocGFja2VkVmFsdWUgIT09IHZvaWQgMCkgcmV0dXJuIHBhY2tlZFZhbHVlO1xuXHRcdFx0XHR0aHJvdyBuZXcgRXJyb3IoXCJVbmtub3duIHRva2VuIFwiICsgdG9rZW4pO1xuXHRcdH1cblx0XHRkZWZhdWx0OlxuXHRcdFx0aWYgKGlzTmFOKHRva2VuKSkgdGhyb3cgZW5kT2ZDQk9SRXJyb3IoKTtcblx0XHRcdHRocm93IG5ldyBFcnJvcihcIlVua25vd24gQ0JPUiB0b2tlbiBcIiArIHRva2VuKTtcblx0fVxufVxudmFyIHZhbGlkTmFtZSA9IC9eW2EtekEtWl8kXVthLXpBLVpcXGRfJF0qJC87XG5mdW5jdGlvbiBjcmVhdGVTdHJ1Y3R1cmVSZWFkZXIoc3RydWN0dXJlKSB7XG5cdGlmICghc3RydWN0dXJlKSB0aHJvdyBuZXcgRXJyb3IoXCJTdHJ1Y3R1cmUgaXMgcmVxdWlyZWQgaW4gcmVjb3JkIGRlZmluaXRpb25cIik7XG5cdGZ1bmN0aW9uIHJlYWRPYmplY3QoKSB7XG5cdFx0bGV0IGxlbmd0aCA9IHNyY1twb3NpdGlvbiQxKytdO1xuXHRcdGxlbmd0aCA9IGxlbmd0aCAmIDMxO1xuXHRcdGlmIChsZW5ndGggPiAyMykgc3dpdGNoIChsZW5ndGgpIHtcblx0XHRcdGNhc2UgMjQ6XG5cdFx0XHRcdGxlbmd0aCA9IHNyY1twb3NpdGlvbiQxKytdO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdGNhc2UgMjU6XG5cdFx0XHRcdGxlbmd0aCA9IGRhdGFWaWV3LmdldFVpbnQxNihwb3NpdGlvbiQxKTtcblx0XHRcdFx0cG9zaXRpb24kMSArPSAyO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdGNhc2UgMjY6XG5cdFx0XHRcdGxlbmd0aCA9IGRhdGFWaWV3LmdldFVpbnQzMihwb3NpdGlvbiQxKTtcblx0XHRcdFx0cG9zaXRpb24kMSArPSA0O1xuXHRcdFx0XHRicmVhaztcblx0XHRcdGRlZmF1bHQ6IHRocm93IG5ldyBFcnJvcihcIkV4cGVjdGVkIGFycmF5IGhlYWRlciwgYnV0IGdvdCBcIiArIHNyY1twb3NpdGlvbiQxIC0gMV0pO1xuXHRcdH1cblx0XHRsZXQgY29tcGlsZWRSZWFkZXIgPSB0aGlzLmNvbXBpbGVkUmVhZGVyO1xuXHRcdHdoaWxlIChjb21waWxlZFJlYWRlcikge1xuXHRcdFx0aWYgKGNvbXBpbGVkUmVhZGVyLnByb3BlcnR5Q291bnQgPT09IGxlbmd0aCkgcmV0dXJuIGNvbXBpbGVkUmVhZGVyKHJlYWQpO1xuXHRcdFx0Y29tcGlsZWRSZWFkZXIgPSBjb21waWxlZFJlYWRlci5uZXh0O1xuXHRcdH1cblx0XHRpZiAodGhpcy5zbG93UmVhZHMrKyA+PSBpbmxpbmVPYmplY3RSZWFkVGhyZXNob2xkKSB7XG5cdFx0XHRsZXQgYXJyYXkgPSB0aGlzLmxlbmd0aCA9PSBsZW5ndGggPyB0aGlzIDogdGhpcy5zbGljZSgwLCBsZW5ndGgpO1xuXHRcdFx0Y29tcGlsZWRSZWFkZXIgPSBjdXJyZW50RGVjb2Rlci5rZXlNYXAgPyBuZXcgRnVuY3Rpb24oXCJyXCIsIFwicmV0dXJuIHtcIiArIGFycmF5Lm1hcCgoaykgPT4gY3VycmVudERlY29kZXIuZGVjb2RlS2V5KGspKS5tYXAoKGspID0+IHZhbGlkTmFtZS50ZXN0KGspID8gc2FmZUtleShrKSArIFwiOnIoKVwiIDogXCJbXCIgKyBKU09OLnN0cmluZ2lmeShrKSArIFwiXTpyKClcIikuam9pbihcIixcIikgKyBcIn1cIikgOiBuZXcgRnVuY3Rpb24oXCJyXCIsIFwicmV0dXJuIHtcIiArIGFycmF5Lm1hcCgoa2V5KSA9PiB2YWxpZE5hbWUudGVzdChrZXkpID8gc2FmZUtleShrZXkpICsgXCI6cigpXCIgOiBcIltcIiArIEpTT04uc3RyaW5naWZ5KGtleSkgKyBcIl06cigpXCIpLmpvaW4oXCIsXCIpICsgXCJ9XCIpO1xuXHRcdFx0aWYgKHRoaXMuY29tcGlsZWRSZWFkZXIpIGNvbXBpbGVkUmVhZGVyLm5leHQgPSB0aGlzLmNvbXBpbGVkUmVhZGVyO1xuXHRcdFx0Y29tcGlsZWRSZWFkZXIucHJvcGVydHlDb3VudCA9IGxlbmd0aDtcblx0XHRcdHRoaXMuY29tcGlsZWRSZWFkZXIgPSBjb21waWxlZFJlYWRlcjtcblx0XHRcdHJldHVybiBjb21waWxlZFJlYWRlcihyZWFkKTtcblx0XHR9XG5cdFx0bGV0IG9iamVjdCA9IHt9O1xuXHRcdGlmIChjdXJyZW50RGVjb2Rlci5rZXlNYXApIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIG9iamVjdFtzYWZlS2V5KGN1cnJlbnREZWNvZGVyLmRlY29kZUtleSh0aGlzW2ldKSldID0gcmVhZCgpO1xuXHRcdGVsc2UgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykgb2JqZWN0W3NhZmVLZXkodGhpc1tpXSldID0gcmVhZCgpO1xuXHRcdHJldHVybiBvYmplY3Q7XG5cdH1cblx0c3RydWN0dXJlLnNsb3dSZWFkcyA9IDA7XG5cdHJldHVybiByZWFkT2JqZWN0O1xufVxuZnVuY3Rpb24gc2FmZUtleShrZXkpIHtcblx0aWYgKHR5cGVvZiBrZXkgPT09IFwic3RyaW5nXCIpIHJldHVybiBrZXkgPT09IFwiX19wcm90b19fXCIgPyBcIl9fcHJvdG9fXCIgOiBrZXk7XG5cdGlmICh0eXBlb2Yga2V5ID09PSBcIm51bWJlclwiIHx8IHR5cGVvZiBrZXkgPT09IFwiYm9vbGVhblwiIHx8IHR5cGVvZiBrZXkgPT09IFwiYmlnaW50XCIpIHJldHVybiBrZXkudG9TdHJpbmcoKTtcblx0aWYgKGtleSA9PSBudWxsKSByZXR1cm4ga2V5ICsgXCJcIjtcblx0dGhyb3cgbmV3IEVycm9yKFwiSW52YWxpZCBwcm9wZXJ0eSBuYW1lIHR5cGUgXCIgKyB0eXBlb2Yga2V5KTtcbn1cbnZhciByZWFkRml4ZWRTdHJpbmcgPSByZWFkU3RyaW5nSlM7XG52YXIgaXNOYXRpdmVBY2NlbGVyYXRpb25FbmFibGVkID0gZmFsc2U7XG5mdW5jdGlvbiByZWFkU3RyaW5nSlMobGVuZ3RoKSB7XG5cdGxldCByZXN1bHQ7XG5cdGlmIChsZW5ndGggPCAxNikge1xuXHRcdGlmIChyZXN1bHQgPSBzaG9ydFN0cmluZ0luSlMobGVuZ3RoKSkgcmV0dXJuIHJlc3VsdDtcblx0fVxuXHRpZiAobGVuZ3RoID4gNjQgJiYgZGVjb2RlcikgcmV0dXJuIGRlY29kZXIuZGVjb2RlKHNyYy5zdWJhcnJheShwb3NpdGlvbiQxLCBwb3NpdGlvbiQxICs9IGxlbmd0aCkpO1xuXHRjb25zdCBlbmQgPSBwb3NpdGlvbiQxICsgbGVuZ3RoO1xuXHRjb25zdCB1bml0cyA9IFtdO1xuXHRyZXN1bHQgPSBcIlwiO1xuXHR3aGlsZSAocG9zaXRpb24kMSA8IGVuZCkge1xuXHRcdGNvbnN0IGJ5dGUxID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdFx0aWYgKChieXRlMSAmIDEyOCkgPT09IDApIHVuaXRzLnB1c2goYnl0ZTEpO1xuXHRcdGVsc2UgaWYgKChieXRlMSAmIDIyNCkgPT09IDE5Mikge1xuXHRcdFx0aWYgKGJ5dGUxIDwgMTk0IHx8IHBvc2l0aW9uJDEgPj0gZW5kIHx8IChzcmNbcG9zaXRpb24kMV0gJiAxOTIpICE9PSAxMjgpIHVuaXRzLnB1c2goNjU1MzMpO1xuXHRcdFx0ZWxzZSB7XG5cdFx0XHRcdGNvbnN0IGJ5dGUyID0gc3JjW3Bvc2l0aW9uJDErK10gJiA2Mztcblx0XHRcdFx0dW5pdHMucHVzaCgoYnl0ZTEgJiAzMSkgPDwgNiB8IGJ5dGUyKTtcblx0XHRcdH1cblx0XHR9IGVsc2UgaWYgKChieXRlMSAmIDI0MCkgPT09IDIyNCkge1xuXHRcdFx0Y29uc3QgYnl0ZTIgPSBwb3NpdGlvbiQxIDwgZW5kID8gc3JjW3Bvc2l0aW9uJDFdIDogMDtcblx0XHRcdGlmIChwb3NpdGlvbiQxID49IGVuZCB8fCAoYnl0ZTIgJiAxOTIpICE9PSAxMjggfHwgYnl0ZTEgPT09IDIyNCAmJiBieXRlMiA8IDE2MCB8fCBieXRlMSA9PT0gMjM3ICYmIGJ5dGUyID49IDE2MCkgdW5pdHMucHVzaCg2NTUzMyk7XG5cdFx0XHRlbHNlIHtcblx0XHRcdFx0cG9zaXRpb24kMSsrO1xuXHRcdFx0XHRpZiAocG9zaXRpb24kMSA+PSBlbmQgfHwgKHNyY1twb3NpdGlvbiQxXSAmIDE5MikgIT09IDEyOCkgdW5pdHMucHVzaCg2NTUzMyk7XG5cdFx0XHRcdGVsc2Uge1xuXHRcdFx0XHRcdGNvbnN0IGJ5dGUzID0gc3JjW3Bvc2l0aW9uJDErK10gJiA2Mztcblx0XHRcdFx0XHR1bml0cy5wdXNoKChieXRlMSAmIDMxKSA8PCAxMiB8IChieXRlMiAmIDYzKSA8PCA2IHwgYnl0ZTMpO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fSBlbHNlIGlmICgoYnl0ZTEgJiAyNDgpID09PSAyNDApIHtcblx0XHRcdGNvbnN0IGJ5dGUyID0gcG9zaXRpb24kMSA8IGVuZCA/IHNyY1twb3NpdGlvbiQxXSA6IDA7XG5cdFx0XHRpZiAoYnl0ZTEgPiAyNDQgfHwgcG9zaXRpb24kMSA+PSBlbmQgfHwgKGJ5dGUyICYgMTkyKSAhPT0gMTI4IHx8IGJ5dGUxID09PSAyNDAgJiYgYnl0ZTIgPCAxNDQgfHwgYnl0ZTEgPT09IDI0NCAmJiBieXRlMiA+PSAxNDQpIHVuaXRzLnB1c2goNjU1MzMpO1xuXHRcdFx0ZWxzZSB7XG5cdFx0XHRcdHBvc2l0aW9uJDErKztcblx0XHRcdFx0aWYgKHBvc2l0aW9uJDEgPj0gZW5kIHx8IChzcmNbcG9zaXRpb24kMV0gJiAxOTIpICE9PSAxMjgpIHVuaXRzLnB1c2goNjU1MzMpO1xuXHRcdFx0XHRlbHNlIHtcblx0XHRcdFx0XHRjb25zdCBieXRlMyA9IHNyY1twb3NpdGlvbiQxKytdICYgNjM7XG5cdFx0XHRcdFx0aWYgKHBvc2l0aW9uJDEgPj0gZW5kIHx8IChzcmNbcG9zaXRpb24kMV0gJiAxOTIpICE9PSAxMjgpIHVuaXRzLnB1c2goNjU1MzMpO1xuXHRcdFx0XHRcdGVsc2Uge1xuXHRcdFx0XHRcdFx0Y29uc3QgYnl0ZTQgPSBzcmNbcG9zaXRpb24kMSsrXSAmIDYzO1xuXHRcdFx0XHRcdFx0bGV0IHVuaXQgPSAoYnl0ZTEgJiA3KSA8PCAxOCB8IChieXRlMiAmIDYzKSA8PCAxMiB8IGJ5dGUzIDw8IDYgfCBieXRlNDtcblx0XHRcdFx0XHRcdHVuaXQgLT0gNjU1MzY7XG5cdFx0XHRcdFx0XHR1bml0cy5wdXNoKHVuaXQgPj4+IDEwICYgMTAyMyB8IDU1Mjk2KTtcblx0XHRcdFx0XHRcdHVuaXRzLnB1c2goNTYzMjAgfCB1bml0ICYgMTAyMyk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fSBlbHNlIHVuaXRzLnB1c2goNjU1MzMpO1xuXHRcdGlmICh1bml0cy5sZW5ndGggPj0gNDA5Nikge1xuXHRcdFx0cmVzdWx0ICs9IGZyb21DaGFyQ29kZS5hcHBseShTdHJpbmcsIHVuaXRzKTtcblx0XHRcdHVuaXRzLmxlbmd0aCA9IDA7XG5cdFx0fVxuXHR9XG5cdGlmICh1bml0cy5sZW5ndGggPiAwKSByZXN1bHQgKz0gZnJvbUNoYXJDb2RlLmFwcGx5KFN0cmluZywgdW5pdHMpO1xuXHRyZXR1cm4gcmVzdWx0O1xufVxudmFyIGZyb21DaGFyQ29kZSA9IFN0cmluZy5mcm9tQ2hhckNvZGU7XG5mdW5jdGlvbiBsb25nU3RyaW5nSW5KUyhsZW5ndGgpIHtcblx0bGV0IHN0YXJ0ID0gcG9zaXRpb24kMTtcblx0bGV0IGJ5dGVzID0gbmV3IEFycmF5KGxlbmd0aCk7XG5cdGZvciAobGV0IGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcblx0XHRjb25zdCBieXRlID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdFx0aWYgKChieXRlICYgMTI4KSA+IDApIHtcblx0XHRcdHBvc2l0aW9uJDEgPSBzdGFydDtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0Ynl0ZXNbaV0gPSBieXRlO1xuXHR9XG5cdHJldHVybiBmcm9tQ2hhckNvZGUuYXBwbHkoU3RyaW5nLCBieXRlcyk7XG59XG5mdW5jdGlvbiBzaG9ydFN0cmluZ0luSlMobGVuZ3RoKSB7XG5cdGlmIChsZW5ndGggPCA0KSB7XG5cdFx0aWYgKGxlbmd0aCA8IDIpIHtcblx0XHRcdGlmIChsZW5ndGggPT09IDApIHJldHVybiBcIlwiO1xuXHRcdFx0ZWxzZSB7XG5cdFx0XHRcdGxldCBhID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdFx0XHRcdGlmICgoYSAmIDEyOCkgPiAxKSB7XG5cdFx0XHRcdFx0cG9zaXRpb24kMSAtPSAxO1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gZnJvbUNoYXJDb2RlKGEpO1xuXHRcdFx0fVxuXHRcdH0gZWxzZSB7XG5cdFx0XHRsZXQgYSA9IHNyY1twb3NpdGlvbiQxKytdO1xuXHRcdFx0bGV0IGIgPSBzcmNbcG9zaXRpb24kMSsrXTtcblx0XHRcdGlmICgoYSAmIDEyOCkgPiAwIHx8IChiICYgMTI4KSA+IDApIHtcblx0XHRcdFx0cG9zaXRpb24kMSAtPSAyO1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRpZiAobGVuZ3RoIDwgMykgcmV0dXJuIGZyb21DaGFyQ29kZShhLCBiKTtcblx0XHRcdGxldCBjID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdFx0XHRpZiAoKGMgJiAxMjgpID4gMCkge1xuXHRcdFx0XHRwb3NpdGlvbiQxIC09IDM7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdHJldHVybiBmcm9tQ2hhckNvZGUoYSwgYiwgYyk7XG5cdFx0fVxuXHR9IGVsc2Uge1xuXHRcdGxldCBhID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdFx0bGV0IGIgPSBzcmNbcG9zaXRpb24kMSsrXTtcblx0XHRsZXQgYyA9IHNyY1twb3NpdGlvbiQxKytdO1xuXHRcdGxldCBkID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdFx0aWYgKChhICYgMTI4KSA+IDAgfHwgKGIgJiAxMjgpID4gMCB8fCAoYyAmIDEyOCkgPiAwIHx8IChkICYgMTI4KSA+IDApIHtcblx0XHRcdHBvc2l0aW9uJDEgLT0gNDtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0aWYgKGxlbmd0aCA8IDYpIHtcblx0XHRcdGlmIChsZW5ndGggPT09IDQpIHJldHVybiBmcm9tQ2hhckNvZGUoYSwgYiwgYywgZCk7XG5cdFx0XHRlbHNlIHtcblx0XHRcdFx0bGV0IGUgPSBzcmNbcG9zaXRpb24kMSsrXTtcblx0XHRcdFx0aWYgKChlICYgMTI4KSA+IDApIHtcblx0XHRcdFx0XHRwb3NpdGlvbiQxIC09IDU7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiBmcm9tQ2hhckNvZGUoYSwgYiwgYywgZCwgZSk7XG5cdFx0XHR9XG5cdFx0fSBlbHNlIGlmIChsZW5ndGggPCA4KSB7XG5cdFx0XHRsZXQgZSA9IHNyY1twb3NpdGlvbiQxKytdO1xuXHRcdFx0bGV0IGYgPSBzcmNbcG9zaXRpb24kMSsrXTtcblx0XHRcdGlmICgoZSAmIDEyOCkgPiAwIHx8IChmICYgMTI4KSA+IDApIHtcblx0XHRcdFx0cG9zaXRpb24kMSAtPSA2O1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRpZiAobGVuZ3RoIDwgNykgcmV0dXJuIGZyb21DaGFyQ29kZShhLCBiLCBjLCBkLCBlLCBmKTtcblx0XHRcdGxldCBnID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdFx0XHRpZiAoKGcgJiAxMjgpID4gMCkge1xuXHRcdFx0XHRwb3NpdGlvbiQxIC09IDc7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdHJldHVybiBmcm9tQ2hhckNvZGUoYSwgYiwgYywgZCwgZSwgZiwgZyk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGxldCBlID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdFx0XHRsZXQgZiA9IHNyY1twb3NpdGlvbiQxKytdO1xuXHRcdFx0bGV0IGcgPSBzcmNbcG9zaXRpb24kMSsrXTtcblx0XHRcdGxldCBoID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdFx0XHRpZiAoKGUgJiAxMjgpID4gMCB8fCAoZiAmIDEyOCkgPiAwIHx8IChnICYgMTI4KSA+IDAgfHwgKGggJiAxMjgpID4gMCkge1xuXHRcdFx0XHRwb3NpdGlvbiQxIC09IDg7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdGlmIChsZW5ndGggPCAxMCkge1xuXHRcdFx0XHRpZiAobGVuZ3RoID09PSA4KSByZXR1cm4gZnJvbUNoYXJDb2RlKGEsIGIsIGMsIGQsIGUsIGYsIGcsIGgpO1xuXHRcdFx0XHRlbHNlIHtcblx0XHRcdFx0XHRsZXQgaSA9IHNyY1twb3NpdGlvbiQxKytdO1xuXHRcdFx0XHRcdGlmICgoaSAmIDEyOCkgPiAwKSB7XG5cdFx0XHRcdFx0XHRwb3NpdGlvbiQxIC09IDk7XG5cdFx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHJldHVybiBmcm9tQ2hhckNvZGUoYSwgYiwgYywgZCwgZSwgZiwgZywgaCwgaSk7XG5cdFx0XHRcdH1cblx0XHRcdH0gZWxzZSBpZiAobGVuZ3RoIDwgMTIpIHtcblx0XHRcdFx0bGV0IGkgPSBzcmNbcG9zaXRpb24kMSsrXTtcblx0XHRcdFx0bGV0IGogPSBzcmNbcG9zaXRpb24kMSsrXTtcblx0XHRcdFx0aWYgKChpICYgMTI4KSA+IDAgfHwgKGogJiAxMjgpID4gMCkge1xuXHRcdFx0XHRcdHBvc2l0aW9uJDEgLT0gMTA7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmIChsZW5ndGggPCAxMSkgcmV0dXJuIGZyb21DaGFyQ29kZShhLCBiLCBjLCBkLCBlLCBmLCBnLCBoLCBpLCBqKTtcblx0XHRcdFx0bGV0IGsgPSBzcmNbcG9zaXRpb24kMSsrXTtcblx0XHRcdFx0aWYgKChrICYgMTI4KSA+IDApIHtcblx0XHRcdFx0XHRwb3NpdGlvbiQxIC09IDExO1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gZnJvbUNoYXJDb2RlKGEsIGIsIGMsIGQsIGUsIGYsIGcsIGgsIGksIGosIGspO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0bGV0IGkgPSBzcmNbcG9zaXRpb24kMSsrXTtcblx0XHRcdFx0bGV0IGogPSBzcmNbcG9zaXRpb24kMSsrXTtcblx0XHRcdFx0bGV0IGsgPSBzcmNbcG9zaXRpb24kMSsrXTtcblx0XHRcdFx0bGV0IGwgPSBzcmNbcG9zaXRpb24kMSsrXTtcblx0XHRcdFx0aWYgKChpICYgMTI4KSA+IDAgfHwgKGogJiAxMjgpID4gMCB8fCAoayAmIDEyOCkgPiAwIHx8IChsICYgMTI4KSA+IDApIHtcblx0XHRcdFx0XHRwb3NpdGlvbiQxIC09IDEyO1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0XHRpZiAobGVuZ3RoIDwgMTQpIHtcblx0XHRcdFx0XHRpZiAobGVuZ3RoID09PSAxMikgcmV0dXJuIGZyb21DaGFyQ29kZShhLCBiLCBjLCBkLCBlLCBmLCBnLCBoLCBpLCBqLCBrLCBsKTtcblx0XHRcdFx0XHRlbHNlIHtcblx0XHRcdFx0XHRcdGxldCBtID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdFx0XHRcdFx0XHRpZiAoKG0gJiAxMjgpID4gMCkge1xuXHRcdFx0XHRcdFx0XHRwb3NpdGlvbiQxIC09IDEzO1xuXHRcdFx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRyZXR1cm4gZnJvbUNoYXJDb2RlKGEsIGIsIGMsIGQsIGUsIGYsIGcsIGgsIGksIGosIGssIGwsIG0pO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRsZXQgbSA9IHNyY1twb3NpdGlvbiQxKytdO1xuXHRcdFx0XHRcdGxldCBuID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdFx0XHRcdFx0aWYgKChtICYgMTI4KSA+IDAgfHwgKG4gJiAxMjgpID4gMCkge1xuXHRcdFx0XHRcdFx0cG9zaXRpb24kMSAtPSAxNDtcblx0XHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0aWYgKGxlbmd0aCA8IDE1KSByZXR1cm4gZnJvbUNoYXJDb2RlKGEsIGIsIGMsIGQsIGUsIGYsIGcsIGgsIGksIGosIGssIGwsIG0sIG4pO1xuXHRcdFx0XHRcdGxldCBvID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdFx0XHRcdFx0aWYgKChvICYgMTI4KSA+IDApIHtcblx0XHRcdFx0XHRcdHBvc2l0aW9uJDEgLT0gMTU7XG5cdFx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHJldHVybiBmcm9tQ2hhckNvZGUoYSwgYiwgYywgZCwgZSwgZiwgZywgaCwgaSwgaiwgaywgbCwgbSwgbiwgbyk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cdH1cbn1cbmZ1bmN0aW9uIHJlYWRCaW4obGVuZ3RoKSB7XG5cdHJldHVybiBjdXJyZW50RGVjb2Rlci5jb3B5QnVmZmVycyA/IFVpbnQ4QXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoc3JjLCBwb3NpdGlvbiQxLCBwb3NpdGlvbiQxICs9IGxlbmd0aCkgOiBzcmMuc3ViYXJyYXkocG9zaXRpb24kMSwgcG9zaXRpb24kMSArPSBsZW5ndGgpO1xufVxudmFyIGYzMkFycmF5ID0gLyogQF9fUFVSRV9fICovIG5ldyBGbG9hdDMyQXJyYXkoMSk7XG52YXIgdThBcnJheSA9IG5ldyBVaW50OEFycmF5KGYzMkFycmF5LmJ1ZmZlciwgMCwgNCk7XG5mdW5jdGlvbiBnZXRGbG9hdDE2KCkge1xuXHRsZXQgYnl0ZTAgPSBzcmNbcG9zaXRpb24kMSsrXTtcblx0bGV0IGJ5dGUxID0gc3JjW3Bvc2l0aW9uJDErK107XG5cdGxldCBleHBvbmVudCA9IChieXRlMCAmIDEyNykgPj4gMjtcblx0aWYgKGV4cG9uZW50ID09PSAzMSkge1xuXHRcdGlmIChieXRlMSB8fCBieXRlMCAmIDMpIHJldHVybiBOYU47XG5cdFx0cmV0dXJuIGJ5dGUwICYgMTI4ID8gLUluZmluaXR5IDogSW5maW5pdHk7XG5cdH1cblx0aWYgKGV4cG9uZW50ID09PSAwKSB7XG5cdFx0bGV0IGFicyA9ICgoYnl0ZTAgJiAzKSA8PCA4IHwgYnl0ZTEpIC8gKDEgPDwgMjQpO1xuXHRcdHJldHVybiBieXRlMCAmIDEyOCA/IC1hYnMgOiBhYnM7XG5cdH1cblx0dThBcnJheVszXSA9IGJ5dGUwICYgMTI4IHwgKGV4cG9uZW50ID4+IDEpICsgNTY7XG5cdHU4QXJyYXlbMl0gPSAoYnl0ZTAgJiA3KSA8PCA1IHwgYnl0ZTEgPj4gMztcblx0dThBcnJheVsxXSA9IGJ5dGUxIDw8IDU7XG5cdHU4QXJyYXlbMF0gPSAwO1xuXHRyZXR1cm4gZjMyQXJyYXlbMF07XG59XG5uZXcgQXJyYXkoNDA5Nik7XG52YXIgVGFnID0gY2xhc3Mge1xuXHRjb25zdHJ1Y3Rvcih2YWx1ZSwgdGFnKSB7XG5cdFx0dGhpcy52YWx1ZSA9IHZhbHVlO1xuXHRcdHRoaXMudGFnID0gdGFnO1xuXHR9XG59O1xuY3VycmVudEV4dGVuc2lvbnNbMF0gPSAoZGF0ZVN0cmluZykgPT4ge1xuXHRyZXR1cm4gbmV3IERhdGUoZGF0ZVN0cmluZyk7XG59O1xuY3VycmVudEV4dGVuc2lvbnNbMV0gPSAoZXBvY2hTZWMpID0+IHtcblx0cmV0dXJuIG5ldyBEYXRlKE1hdGgucm91bmQoZXBvY2hTZWMgKiAxZTMpKTtcbn07XG5jdXJyZW50RXh0ZW5zaW9uc1syXSA9IChidWZmZXIpID0+IHtcblx0bGV0IHZhbHVlID0gQmlnSW50KDApO1xuXHRmb3IgKGxldCBpID0gMCwgbCA9IGJ1ZmZlci5ieXRlTGVuZ3RoOyBpIDwgbDsgaSsrKSB2YWx1ZSA9IEJpZ0ludChidWZmZXJbaV0pICsgKHZhbHVlIDw8IEJpZ0ludCg4KSk7XG5cdHJldHVybiB2YWx1ZTtcbn07XG5jdXJyZW50RXh0ZW5zaW9uc1szXSA9IChidWZmZXIpID0+IHtcblx0cmV0dXJuIEJpZ0ludCgtMSkgLSBjdXJyZW50RXh0ZW5zaW9uc1syXShidWZmZXIpO1xufTtcbmN1cnJlbnRFeHRlbnNpb25zWzRdID0gKGZyYWN0aW9uKSA9PiB7XG5cdHJldHVybiArKGZyYWN0aW9uWzFdICsgXCJlXCIgKyBmcmFjdGlvblswXSk7XG59O1xuY3VycmVudEV4dGVuc2lvbnNbNV0gPSAoZnJhY3Rpb24pID0+IHtcblx0cmV0dXJuIGZyYWN0aW9uWzFdICogTWF0aC5leHAoZnJhY3Rpb25bMF0gKiBNYXRoLmxvZygyKSk7XG59O1xudmFyIHJlY29yZERlZmluaXRpb24gPSAoaWQsIHN0cnVjdHVyZSkgPT4ge1xuXHRpZCA9IGlkIC0gNTczNDQ7XG5cdGxldCBleGlzdGluZ1N0cnVjdHVyZSA9IGN1cnJlbnRTdHJ1Y3R1cmVzW2lkXTtcblx0aWYgKGV4aXN0aW5nU3RydWN0dXJlICYmIGV4aXN0aW5nU3RydWN0dXJlLmlzU2hhcmVkKSAoY3VycmVudFN0cnVjdHVyZXMucmVzdG9yZVN0cnVjdHVyZXMgfHwgKGN1cnJlbnRTdHJ1Y3R1cmVzLnJlc3RvcmVTdHJ1Y3R1cmVzID0gW10pKVtpZF0gPSBleGlzdGluZ1N0cnVjdHVyZTtcblx0Y3VycmVudFN0cnVjdHVyZXNbaWRdID0gc3RydWN0dXJlO1xuXHRzdHJ1Y3R1cmUucmVhZCA9IGNyZWF0ZVN0cnVjdHVyZVJlYWRlcihzdHJ1Y3R1cmUpO1xufTtcbmN1cnJlbnRFeHRlbnNpb25zW0xFR0FDWV9SRUNPUkRfSU5MSU5FX0lEXSA9IChkYXRhKSA9PiB7XG5cdGxldCBsZW5ndGggPSBkYXRhLmxlbmd0aDtcblx0bGV0IHN0cnVjdHVyZSA9IGRhdGFbMV07XG5cdHJlY29yZERlZmluaXRpb24oZGF0YVswXSwgc3RydWN0dXJlKTtcblx0bGV0IG9iamVjdCA9IHt9O1xuXHRmb3IgKGxldCBpID0gMjsgaSA8IGxlbmd0aDsgaSsrKSB7XG5cdFx0bGV0IGtleSA9IHN0cnVjdHVyZVtpIC0gMl07XG5cdFx0b2JqZWN0W3NhZmVLZXkoa2V5KV0gPSBkYXRhW2ldO1xuXHR9XG5cdHJldHVybiBvYmplY3Q7XG59O1xudmFyIGxlZ2FjeVJlY29yZERlZmluaXRpb24gPSBjdXJyZW50RXh0ZW5zaW9uc1tMRUdBQ1lfUkVDT1JEX0lOTElORV9JRF07XG5jdXJyZW50RXh0ZW5zaW9uc1sxNF0gPSAodmFsdWUpID0+IHtcblx0aWYgKGJ1bmRsZWRTdHJpbmdzJDEpIHJldHVybiBidW5kbGVkU3RyaW5ncyQxWzBdLnNsaWNlKGJ1bmRsZWRTdHJpbmdzJDEucG9zaXRpb24wLCBidW5kbGVkU3RyaW5ncyQxLnBvc2l0aW9uMCArPSB2YWx1ZSk7XG5cdHJldHVybiBuZXcgVGFnKHZhbHVlLCAxNCk7XG59O1xuY3VycmVudEV4dGVuc2lvbnNbMTVdID0gKHZhbHVlKSA9PiB7XG5cdGlmIChidW5kbGVkU3RyaW5ncyQxKSByZXR1cm4gYnVuZGxlZFN0cmluZ3MkMVsxXS5zbGljZShidW5kbGVkU3RyaW5ncyQxLnBvc2l0aW9uMSwgYnVuZGxlZFN0cmluZ3MkMS5wb3NpdGlvbjEgKz0gdmFsdWUpO1xuXHRyZXR1cm4gbmV3IFRhZyh2YWx1ZSwgMTUpO1xufTtcbnZhciBnbGJsID0ge1xuXHRFcnJvcixcblx0UmVnRXhwXG59O1xuY3VycmVudEV4dGVuc2lvbnNbMjddID0gKGRhdGEpID0+IHtcblx0cmV0dXJuIChnbGJsW2RhdGFbMF1dIHx8IEVycm9yKShkYXRhWzFdLCBkYXRhWzJdKTtcbn07XG52YXIgcGFja2VkVGFibGUgPSAocmVhZCkgPT4ge1xuXHRpZiAoIShwb3NpdGlvbiQxIDwgc3JjRW5kKSkgdGhyb3cgZW5kT2ZDQk9SRXJyb3IoKTtcblx0aWYgKHNyY1twb3NpdGlvbiQxKytdICE9IDEzMikgdGhyb3cgbmV3IEVycm9yKFwiUGFja2VkIHZhbHVlcyBzdHJ1Y3R1cmUgbXVzdCBiZSBmb2xsb3dlZCBieSBhIDQgZWxlbWVudCBhcnJheVwiKTtcblx0bGV0IG5ld1BhY2tlZFZhbHVlcyA9IHJlYWQoKTtcblx0aWYgKCFBcnJheS5pc0FycmF5KG5ld1BhY2tlZFZhbHVlcykgfHwgIW5ld1BhY2tlZFZhbHVlcy5sZW5ndGgpIHRocm93IG5ldyBFcnJvcihcIlBhY2tlZCB2YWx1ZXMgc3RydWN0dXJlIG11c3QgYmUgZm9sbG93ZWQgYnkgYSA0IGVsZW1lbnQgYXJyYXlcIik7XG5cdHBhY2tlZFZhbHVlcyA9IHBhY2tlZFZhbHVlcyA/IG5ld1BhY2tlZFZhbHVlcy5jb25jYXQocGFja2VkVmFsdWVzLnNsaWNlKG5ld1BhY2tlZFZhbHVlcy5sZW5ndGgpKSA6IG5ld1BhY2tlZFZhbHVlcztcblx0cGFja2VkVmFsdWVzLnByZWZpeGVzID0gcmVhZCgpO1xuXHRwYWNrZWRWYWx1ZXMuc3VmZml4ZXMgPSByZWFkKCk7XG5cdHJldHVybiByZWFkKCk7XG59O1xucGFja2VkVGFibGUuaGFuZGxlc1JlYWQgPSB0cnVlO1xuY3VycmVudEV4dGVuc2lvbnNbNTFdID0gcGFja2VkVGFibGU7XG5jdXJyZW50RXh0ZW5zaW9uc1tQQUNLRURfUkVGRVJFTkNFX1RBR19JRF0gPSAoZGF0YSkgPT4ge1xuXHRpZiAoIXBhY2tlZFZhbHVlcykge1xuXHRcdGlmIChjdXJyZW50RGVjb2Rlci5nZXRTaGFyZWQpIGxvYWRTaGFyZWQoKTtcblx0XHRlbHNlIHJldHVybiBuZXcgVGFnKGRhdGEsIFBBQ0tFRF9SRUZFUkVOQ0VfVEFHX0lEKTtcblx0fVxuXHRpZiAodHlwZW9mIGRhdGEgPT0gXCJudW1iZXJcIikgcmV0dXJuIHBhY2tlZFZhbHVlc1sxNiArIChkYXRhID49IDAgPyAyICogZGF0YSA6IC0yICogZGF0YSAtIDEpXTtcblx0dGhyb3cgbmV3IEVycm9yKFwiTm8gc3VwcG9ydCBmb3Igbm9uLWludGVnZXIgcGFja2VkIHJlZmVyZW5jZXMgeWV0XCIpO1xufTtcbmN1cnJlbnRFeHRlbnNpb25zWzI4XSA9IChyZWFkKSA9PiB7XG5cdGlmICghcmVmZXJlbmNlTWFwKSB7XG5cdFx0cmVmZXJlbmNlTWFwID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRyZWZlcmVuY2VNYXAuaWQgPSAwO1xuXHR9XG5cdGxldCBpZCA9IHJlZmVyZW5jZU1hcC5pZCsrO1xuXHRsZXQgc3RhcnRpbmdQb3NpdGlvbiA9IHBvc2l0aW9uJDE7XG5cdGxldCB0b2tlbiA9IHNyY1twb3NpdGlvbiQxXTtcblx0bGV0IHRhcmdldDtcblx0aWYgKHRva2VuID4+IDUgPT0gNCkgdGFyZ2V0ID0gW107XG5cdGVsc2UgdGFyZ2V0ID0ge307XG5cdGxldCByZWZFbnRyeSA9IHsgdGFyZ2V0IH07XG5cdHJlZmVyZW5jZU1hcC5zZXQoaWQsIHJlZkVudHJ5KTtcblx0bGV0IHRhcmdldFByb3BlcnRpZXMgPSByZWFkKCk7XG5cdGlmIChyZWZFbnRyeS51c2VkKSB7XG5cdFx0aWYgKE9iamVjdC5nZXRQcm90b3R5cGVPZih0YXJnZXQpICE9PSBPYmplY3QuZ2V0UHJvdG90eXBlT2YodGFyZ2V0UHJvcGVydGllcykpIHtcblx0XHRcdHBvc2l0aW9uJDEgPSBzdGFydGluZ1Bvc2l0aW9uO1xuXHRcdFx0dGFyZ2V0ID0gdGFyZ2V0UHJvcGVydGllcztcblx0XHRcdHJlZmVyZW5jZU1hcC5zZXQoaWQsIHsgdGFyZ2V0IH0pO1xuXHRcdFx0dGFyZ2V0UHJvcGVydGllcyA9IHJlYWQoKTtcblx0XHR9XG5cdFx0cmV0dXJuIE9iamVjdC5hc3NpZ24odGFyZ2V0LCB0YXJnZXRQcm9wZXJ0aWVzKTtcblx0fVxuXHRyZWZFbnRyeS50YXJnZXQgPSB0YXJnZXRQcm9wZXJ0aWVzO1xuXHRyZXR1cm4gdGFyZ2V0UHJvcGVydGllcztcbn07XG5jdXJyZW50RXh0ZW5zaW9uc1syOF0uaGFuZGxlc1JlYWQgPSB0cnVlO1xuY3VycmVudEV4dGVuc2lvbnNbMjldID0gKGlkKSA9PiB7XG5cdGxldCByZWZFbnRyeSA9IHJlZmVyZW5jZU1hcC5nZXQoaWQpO1xuXHRyZWZFbnRyeS51c2VkID0gdHJ1ZTtcblx0cmV0dXJuIHJlZkVudHJ5LnRhcmdldDtcbn07XG5jdXJyZW50RXh0ZW5zaW9uc1syNThdID0gKGFycmF5KSA9PiBuZXcgU2V0KGFycmF5KTtcbihjdXJyZW50RXh0ZW5zaW9uc1syNTldID0gKHJlYWQpID0+IHtcblx0bGV0IGRlY29kZXIgPSBjdXJyZW50RGVjb2Rlcjtcblx0aWYgKGRlY29kZXIubWFwc0FzT2JqZWN0cykge1xuXHRcdGRlY29kZXIubWFwc0FzT2JqZWN0cyA9IGZhbHNlO1xuXHRcdHJlc3RvcmVNYXBzQXNPYmplY3QgPSB0cnVlO1xuXHRcdHRyeSB7XG5cdFx0XHRyZXR1cm4gcmVhZCgpO1xuXHRcdH0gZmluYWxseSB7XG5cdFx0XHRpZiAocmVzdG9yZU1hcHNBc09iamVjdCkge1xuXHRcdFx0XHRkZWNvZGVyLm1hcHNBc09iamVjdHMgPSB0cnVlO1xuXHRcdFx0XHRyZXN0b3JlTWFwc0FzT2JqZWN0ID0gZmFsc2U7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdHJldHVybiByZWFkKCk7XG59KS5oYW5kbGVzUmVhZCA9IHRydWU7XG5mdW5jdGlvbiBjb21iaW5lKGEsIGIpIHtcblx0aWYgKHR5cGVvZiBhID09PSBcInN0cmluZ1wiKSByZXR1cm4gYSArIGI7XG5cdGlmIChhIGluc3RhbmNlb2YgQXJyYXkpIHJldHVybiBhLmNvbmNhdChiKTtcblx0cmV0dXJuIE9iamVjdC5hc3NpZ24oe30sIGEsIGIpO1xufVxuZnVuY3Rpb24gZ2V0UGFja2VkVmFsdWVzKCkge1xuXHRpZiAoIXBhY2tlZFZhbHVlcykge1xuXHRcdGlmIChjdXJyZW50RGVjb2Rlci5nZXRTaGFyZWQpIGxvYWRTaGFyZWQoKTtcblx0XHRlbHNlIHRocm93IG5ldyBFcnJvcihcIk5vIHBhY2tlZCB2YWx1ZXMgYXZhaWxhYmxlXCIpO1xuXHR9XG5cdHJldHVybiBwYWNrZWRWYWx1ZXM7XG59XG52YXIgU0hBUkVEX0RBVEFfVEFHX0lEID0gMTM5OTM1Mzk1NjtcbmN1cnJlbnRFeHRlbnNpb25SYW5nZXMucHVzaCgodGFnLCBpbnB1dCkgPT4ge1xuXHRpZiAodGFnID49IDIyNSAmJiB0YWcgPD0gMjU1KSByZXR1cm4gY29tYmluZShnZXRQYWNrZWRWYWx1ZXMoKS5wcmVmaXhlc1t0YWcgLSAyMjRdLCBpbnB1dCk7XG5cdGlmICh0YWcgPj0gMjg3MDQgJiYgdGFnIDw9IDMyNzY3KSByZXR1cm4gY29tYmluZShnZXRQYWNrZWRWYWx1ZXMoKS5wcmVmaXhlc1t0YWcgLSAyODY3Ml0sIGlucHV0KTtcblx0aWYgKHRhZyA+PSAxODc5MDUyMjg4ICYmIHRhZyA8PSAyMTQ3NDgzNjQ3KSByZXR1cm4gY29tYmluZShnZXRQYWNrZWRWYWx1ZXMoKS5wcmVmaXhlc1t0YWcgLSAxODc5MDQ4MTkyXSwgaW5wdXQpO1xuXHRpZiAodGFnID49IDIxNiAmJiB0YWcgPD0gMjIzKSByZXR1cm4gY29tYmluZShpbnB1dCwgZ2V0UGFja2VkVmFsdWVzKCkuc3VmZml4ZXNbdGFnIC0gMjE2XSk7XG5cdGlmICh0YWcgPj0gMjc2NDcgJiYgdGFnIDw9IDI4NjcxKSByZXR1cm4gY29tYmluZShpbnB1dCwgZ2V0UGFja2VkVmFsdWVzKCkuc3VmZml4ZXNbdGFnIC0gMjc2MzldKTtcblx0aWYgKHRhZyA+PSAxODExOTQwMzUyICYmIHRhZyA8PSAxODc5MDQ4MTkxKSByZXR1cm4gY29tYmluZShpbnB1dCwgZ2V0UGFja2VkVmFsdWVzKCkuc3VmZml4ZXNbdGFnIC0gMTgxMTkzOTMyOF0pO1xuXHRpZiAodGFnID09IFNIQVJFRF9EQVRBX1RBR19JRCkgcmV0dXJuIHtcblx0XHRwYWNrZWRWYWx1ZXMsXG5cdFx0c3RydWN0dXJlczogY3VycmVudFN0cnVjdHVyZXMuc2xpY2UoMCksXG5cdFx0dmVyc2lvbjogaW5wdXRcblx0fTtcblx0aWYgKHRhZyA9PSA1NTc5OSkgcmV0dXJuIGlucHV0O1xufSk7XG52YXIgaXNMaXR0bGVFbmRpYW5NYWNoaW5lJDEgPSBuZXcgVWludDhBcnJheShuZXcgVWludDE2QXJyYXkoWzFdKS5idWZmZXIpWzBdID09IDE7XG52YXIgdHlwZWRBcnJheXMgPSBbXG5cdFVpbnQ4QXJyYXksXG5cdFVpbnQ4Q2xhbXBlZEFycmF5LFxuXHRVaW50MTZBcnJheSxcblx0VWludDMyQXJyYXksXG5cdHR5cGVvZiBCaWdVaW50NjRBcnJheSA9PSBcInVuZGVmaW5lZFwiID8geyBuYW1lOiBcIkJpZ1VpbnQ2NEFycmF5XCIgfSA6IEJpZ1VpbnQ2NEFycmF5LFxuXHRJbnQ4QXJyYXksXG5cdEludDE2QXJyYXksXG5cdEludDMyQXJyYXksXG5cdHR5cGVvZiBCaWdJbnQ2NEFycmF5ID09IFwidW5kZWZpbmVkXCIgPyB7IG5hbWU6IFwiQmlnSW50NjRBcnJheVwiIH0gOiBCaWdJbnQ2NEFycmF5LFxuXHRGbG9hdDMyQXJyYXksXG5cdEZsb2F0NjRBcnJheVxuXTtcbnZhciB0eXBlZEFycmF5VGFncyA9IFtcblx0NjQsXG5cdDY4LFxuXHQ2OSxcblx0NzAsXG5cdDcxLFxuXHQ3Mixcblx0NzcsXG5cdDc4LFxuXHQ3OSxcblx0ODUsXG5cdDg2XG5dO1xuZm9yIChsZXQgaSA9IDA7IGkgPCB0eXBlZEFycmF5cy5sZW5ndGg7IGkrKykgcmVnaXN0ZXJUeXBlZEFycmF5KHR5cGVkQXJyYXlzW2ldLCB0eXBlZEFycmF5VGFnc1tpXSk7XG5mdW5jdGlvbiByZWdpc3RlclR5cGVkQXJyYXkoVHlwZWRBcnJheSwgdGFnKSB7XG5cdGxldCBkdk1ldGhvZCA9IFwiZ2V0XCIgKyBUeXBlZEFycmF5Lm5hbWUuc2xpY2UoMCwgLTUpO1xuXHRsZXQgYnl0ZXNQZXJFbGVtZW50O1xuXHRpZiAodHlwZW9mIFR5cGVkQXJyYXkgPT09IFwiZnVuY3Rpb25cIikgYnl0ZXNQZXJFbGVtZW50ID0gVHlwZWRBcnJheS5CWVRFU19QRVJfRUxFTUVOVDtcblx0ZWxzZSBUeXBlZEFycmF5ID0gbnVsbDtcblx0Zm9yIChsZXQgbGl0dGxlRW5kaWFuID0gMDsgbGl0dGxlRW5kaWFuIDwgMjsgbGl0dGxlRW5kaWFuKyspIHtcblx0XHRpZiAoIWxpdHRsZUVuZGlhbiAmJiBieXRlc1BlckVsZW1lbnQgPT0gMSkgY29udGludWU7XG5cdFx0bGV0IHNpemVTaGlmdCA9IGJ5dGVzUGVyRWxlbWVudCA9PSAyID8gMSA6IGJ5dGVzUGVyRWxlbWVudCA9PSA0ID8gMiA6IGJ5dGVzUGVyRWxlbWVudCA9PSA4ID8gMyA6IDA7XG5cdFx0Y3VycmVudEV4dGVuc2lvbnNbbGl0dGxlRW5kaWFuID8gdGFnIDogdGFnIC0gNF0gPSBieXRlc1BlckVsZW1lbnQgPT0gMSB8fCBsaXR0bGVFbmRpYW4gPT0gaXNMaXR0bGVFbmRpYW5NYWNoaW5lJDEgPyAoYnVmZmVyKSA9PiB7XG5cdFx0XHRpZiAoIVR5cGVkQXJyYXkpIHRocm93IG5ldyBFcnJvcihcIkNvdWxkIG5vdCBmaW5kIHR5cGVkIGFycmF5IGZvciBjb2RlIFwiICsgdGFnKTtcblx0XHRcdGlmICghY3VycmVudERlY29kZXIuY29weUJ1ZmZlcnMpIHtcblx0XHRcdFx0aWYgKGJ5dGVzUGVyRWxlbWVudCA9PT0gMSB8fCBieXRlc1BlckVsZW1lbnQgPT09IDIgJiYgIShidWZmZXIuYnl0ZU9mZnNldCAmIDEpIHx8IGJ5dGVzUGVyRWxlbWVudCA9PT0gNCAmJiAhKGJ1ZmZlci5ieXRlT2Zmc2V0ICYgMykgfHwgYnl0ZXNQZXJFbGVtZW50ID09PSA4ICYmICEoYnVmZmVyLmJ5dGVPZmZzZXQgJiA3KSkgcmV0dXJuIG5ldyBUeXBlZEFycmF5KGJ1ZmZlci5idWZmZXIsIGJ1ZmZlci5ieXRlT2Zmc2V0LCBidWZmZXIuYnl0ZUxlbmd0aCA+PiBzaXplU2hpZnQpO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIG5ldyBUeXBlZEFycmF5KFVpbnQ4QXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoYnVmZmVyLCAwKS5idWZmZXIpO1xuXHRcdH0gOiAoYnVmZmVyKSA9PiB7XG5cdFx0XHRpZiAoIVR5cGVkQXJyYXkpIHRocm93IG5ldyBFcnJvcihcIkNvdWxkIG5vdCBmaW5kIHR5cGVkIGFycmF5IGZvciBjb2RlIFwiICsgdGFnKTtcblx0XHRcdGxldCBkdiA9IG5ldyBEYXRhVmlldyhidWZmZXIuYnVmZmVyLCBidWZmZXIuYnl0ZU9mZnNldCwgYnVmZmVyLmJ5dGVMZW5ndGgpO1xuXHRcdFx0bGV0IGVsZW1lbnRzID0gYnVmZmVyLmxlbmd0aCA+PiBzaXplU2hpZnQ7XG5cdFx0XHRsZXQgdGEgPSBuZXcgVHlwZWRBcnJheShlbGVtZW50cyk7XG5cdFx0XHRsZXQgbWV0aG9kID0gZHZbZHZNZXRob2RdO1xuXHRcdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCBlbGVtZW50czsgaSsrKSB0YVtpXSA9IG1ldGhvZC5jYWxsKGR2LCBpIDw8IHNpemVTaGlmdCwgbGl0dGxlRW5kaWFuKTtcblx0XHRcdHJldHVybiB0YTtcblx0XHR9O1xuXHR9XG59XG5mdW5jdGlvbiByZWFkQnVuZGxlRXh0KCkge1xuXHRsZXQgbGVuZ3RoID0gcmVhZEp1c3RMZW5ndGgoKTtcblx0bGV0IGJ1bmRsZVBvc2l0aW9uID0gcG9zaXRpb24kMSArIHJlYWQoKTtcblx0Zm9yIChsZXQgaSA9IDI7IGkgPCBsZW5ndGg7IGkrKykge1xuXHRcdGxldCBidW5kbGVMZW5ndGggPSByZWFkSnVzdExlbmd0aCgpO1xuXHRcdHBvc2l0aW9uJDEgKz0gYnVuZGxlTGVuZ3RoO1xuXHR9XG5cdGxldCBkYXRhUG9zaXRpb24gPSBwb3NpdGlvbiQxO1xuXHRwb3NpdGlvbiQxID0gYnVuZGxlUG9zaXRpb247XG5cdGJ1bmRsZWRTdHJpbmdzJDEgPSBbcmVhZFN0cmluZ0pTKHJlYWRKdXN0TGVuZ3RoKCkpLCByZWFkU3RyaW5nSlMocmVhZEp1c3RMZW5ndGgoKSldO1xuXHRidW5kbGVkU3RyaW5ncyQxLnBvc2l0aW9uMCA9IDA7XG5cdGJ1bmRsZWRTdHJpbmdzJDEucG9zaXRpb24xID0gMDtcblx0YnVuZGxlZFN0cmluZ3MkMS5wb3N0QnVuZGxlUG9zaXRpb24gPSBwb3NpdGlvbiQxO1xuXHRwb3NpdGlvbiQxID0gZGF0YVBvc2l0aW9uO1xuXHRyZXR1cm4gcmVhZCgpO1xufVxuZnVuY3Rpb24gcmVhZEp1c3RMZW5ndGgoKSB7XG5cdGlmICghKHBvc2l0aW9uJDEgPCBzcmNFbmQpKSB0aHJvdyBlbmRPZkNCT1JFcnJvcigpO1xuXHRsZXQgdG9rZW4gPSBzcmNbcG9zaXRpb24kMSsrXSAmIDMxO1xuXHRpZiAodG9rZW4gPiAyMykgc3dpdGNoICh0b2tlbikge1xuXHRcdGNhc2UgMjQ6XG5cdFx0XHRpZiAocG9zaXRpb24kMSA+PSBzcmNFbmQpIHRocm93IGVuZE9mQ0JPUkVycm9yKCk7XG5cdFx0XHR0b2tlbiA9IHNyY1twb3NpdGlvbiQxKytdO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAyNTpcblx0XHRcdGlmIChwb3NpdGlvbiQxICsgMiA+IHNyY0VuZCkgdGhyb3cgZW5kT2ZDQk9SRXJyb3IoKTtcblx0XHRcdHRva2VuID0gZGF0YVZpZXcuZ2V0VWludDE2KHBvc2l0aW9uJDEpO1xuXHRcdFx0cG9zaXRpb24kMSArPSAyO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAyNjpcblx0XHRcdGlmIChwb3NpdGlvbiQxICsgNCA+IHNyY0VuZCkgdGhyb3cgZW5kT2ZDQk9SRXJyb3IoKTtcblx0XHRcdHRva2VuID0gZGF0YVZpZXcuZ2V0VWludDMyKHBvc2l0aW9uJDEpO1xuXHRcdFx0cG9zaXRpb24kMSArPSA0O1xuXHR9XG5cdHJldHVybiB0b2tlbjtcbn1cbmZ1bmN0aW9uIGxvYWRTaGFyZWQoKSB7XG5cdGlmIChjdXJyZW50RGVjb2Rlci5nZXRTaGFyZWQpIHtcblx0XHRsZXQgc2hhcmVkRGF0YSA9IHNhdmVTdGF0ZSgoKSA9PiB7XG5cdFx0XHRzcmMgPSBudWxsO1xuXHRcdFx0cmV0dXJuIGN1cnJlbnREZWNvZGVyLmdldFNoYXJlZCgpO1xuXHRcdH0pIHx8IHt9O1xuXHRcdGxldCB1cGRhdGVkU3RydWN0dXJlcyA9IHNoYXJlZERhdGEuc3RydWN0dXJlcyB8fCBbXTtcblx0XHRjdXJyZW50RGVjb2Rlci5zaGFyZWRWZXJzaW9uID0gc2hhcmVkRGF0YS52ZXJzaW9uO1xuXHRcdHBhY2tlZFZhbHVlcyA9IGN1cnJlbnREZWNvZGVyLnNoYXJlZFZhbHVlcyA9IHNoYXJlZERhdGEucGFja2VkVmFsdWVzO1xuXHRcdGlmIChjdXJyZW50U3RydWN0dXJlcyA9PT0gdHJ1ZSkgY3VycmVudERlY29kZXIuc3RydWN0dXJlcyA9IGN1cnJlbnRTdHJ1Y3R1cmVzID0gdXBkYXRlZFN0cnVjdHVyZXM7XG5cdFx0ZWxzZSBjdXJyZW50U3RydWN0dXJlcy5zcGxpY2UuYXBwbHkoY3VycmVudFN0cnVjdHVyZXMsIFswLCB1cGRhdGVkU3RydWN0dXJlcy5sZW5ndGhdLmNvbmNhdCh1cGRhdGVkU3RydWN0dXJlcykpO1xuXHR9XG59XG5mdW5jdGlvbiBzYXZlU3RhdGUoY2FsbGJhY2spIHtcblx0bGV0IHNhdmVkRnJhZ21lbnRFbmQgPSBmcmFnbWVudEVuZDtcblx0bGV0IHNhdmVkRnJhZ21lbnRSZWFkZXIgPSBmcmFnbWVudFJlYWRTdHJpbmc7XG5cdGxldCBzYXZlZFJlYWRGaXhlZFN0cmluZyA9IHJlYWRGaXhlZFN0cmluZztcblx0bGV0IHNhdmVkU3JjRW5kID0gc3JjRW5kO1xuXHRsZXQgc2F2ZWRQb3NpdGlvbiA9IHBvc2l0aW9uJDE7XG5cdGxldCBzYXZlZFN0cmluZ1Bvc2l0aW9uID0gc3RyaW5nUG9zaXRpb247XG5cdGxldCBzYXZlZFNyY1N0cmluZ1N0YXJ0ID0gc3JjU3RyaW5nU3RhcnQ7XG5cdGxldCBzYXZlZFNyY1N0cmluZ0VuZCA9IHNyY1N0cmluZ0VuZDtcblx0bGV0IHNhdmVkU3JjU3RyaW5nID0gc3JjU3RyaW5nO1xuXHRsZXQgc2F2ZWRTdHJpbmdzID0gc3RyaW5ncztcblx0bGV0IHNhdmVkUmVmZXJlbmNlTWFwID0gcmVmZXJlbmNlTWFwO1xuXHRsZXQgc2F2ZWRCdW5kbGVkU3RyaW5ncyA9IGJ1bmRsZWRTdHJpbmdzJDE7XG5cdGxldCBzYXZlZFBhY2tlZFZhbHVlcyA9IHBhY2tlZFZhbHVlcztcblx0bGV0IHNhdmVkU3JjID0gbmV3IFVpbnQ4QXJyYXkoc3JjLnNsaWNlKDAsIHNyY0VuZCkpO1xuXHRsZXQgc2F2ZWRTdHJ1Y3R1cmVzID0gY3VycmVudFN0cnVjdHVyZXM7XG5cdGxldCBzYXZlZERlY29kZXIgPSBjdXJyZW50RGVjb2Rlcjtcblx0bGV0IHNhdmVkU2VxdWVudGlhbE1vZGUgPSBzZXF1ZW50aWFsTW9kZTtcblx0bGV0IHNhdmVkUmVzdG9yZU1hcHNBc09iamVjdCA9IHJlc3RvcmVNYXBzQXNPYmplY3Q7XG5cdGxldCBzYXZlZEFycmF5QWxsb2NhdGlvbkJ1ZGdldCA9IGFycmF5QWxsb2NhdGlvbkJ1ZGdldDtcblx0ZnJhZ21lbnRFbmQgPSAwO1xuXHRpZiAoZnJhZ21lbnRSZWFkU3RyaW5nKSByZWFkRml4ZWRTdHJpbmcgPSBmcmFnbWVudFJlYWRTdHJpbmc7XG5cdGZyYWdtZW50UmVhZFN0cmluZyA9IG51bGw7XG5cdHJlc3RvcmVNYXBzQXNPYmplY3QgPSBmYWxzZTtcblx0dHJ5IHtcblx0XHRyZXR1cm4gY2FsbGJhY2soKTtcblx0fSBjYXRjaCAoZXJyb3IpIHtcblx0XHRpZiAoZXJyb3IgJiYgKHR5cGVvZiBlcnJvciA9PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBlcnJvciA9PSBcImZ1bmN0aW9uXCIpKSBuZXN0ZWREZWNvZGVFcnJvcnMuYWRkKGVycm9yKTtcblx0XHR0aHJvdyBlcnJvcjtcblx0fSBmaW5hbGx5IHtcblx0XHRmcmFnbWVudEVuZCA9IHNhdmVkRnJhZ21lbnRFbmQ7XG5cdFx0ZnJhZ21lbnRSZWFkU3RyaW5nID0gc2F2ZWRGcmFnbWVudFJlYWRlcjtcblx0XHRyZWFkRml4ZWRTdHJpbmcgPSBzYXZlZFJlYWRGaXhlZFN0cmluZztcblx0XHRzcmNFbmQgPSBzYXZlZFNyY0VuZDtcblx0XHRwb3NpdGlvbiQxID0gc2F2ZWRQb3NpdGlvbjtcblx0XHRzdHJpbmdQb3NpdGlvbiA9IHNhdmVkU3RyaW5nUG9zaXRpb247XG5cdFx0c3JjU3RyaW5nU3RhcnQgPSBzYXZlZFNyY1N0cmluZ1N0YXJ0O1xuXHRcdHNyY1N0cmluZ0VuZCA9IHNhdmVkU3JjU3RyaW5nRW5kO1xuXHRcdHNyY1N0cmluZyA9IHNhdmVkU3JjU3RyaW5nO1xuXHRcdHN0cmluZ3MgPSBzYXZlZFN0cmluZ3M7XG5cdFx0cmVmZXJlbmNlTWFwID0gc2F2ZWRSZWZlcmVuY2VNYXA7XG5cdFx0YnVuZGxlZFN0cmluZ3MkMSA9IHNhdmVkQnVuZGxlZFN0cmluZ3M7XG5cdFx0cGFja2VkVmFsdWVzID0gc2F2ZWRQYWNrZWRWYWx1ZXM7XG5cdFx0c3JjID0gc2F2ZWRTcmM7XG5cdFx0c2VxdWVudGlhbE1vZGUgPSBzYXZlZFNlcXVlbnRpYWxNb2RlO1xuXHRcdGN1cnJlbnRTdHJ1Y3R1cmVzID0gc2F2ZWRTdHJ1Y3R1cmVzO1xuXHRcdGN1cnJlbnREZWNvZGVyID0gc2F2ZWREZWNvZGVyO1xuXHRcdHJlc3RvcmVNYXBzQXNPYmplY3QgPSBzYXZlZFJlc3RvcmVNYXBzQXNPYmplY3Q7XG5cdFx0YXJyYXlBbGxvY2F0aW9uQnVkZ2V0ID0gc2F2ZWRBcnJheUFsbG9jYXRpb25CdWRnZXQ7XG5cdFx0ZGF0YVZpZXcgPSBuZXcgRGF0YVZpZXcoc3JjLmJ1ZmZlciwgc3JjLmJ5dGVPZmZzZXQsIHNyYy5ieXRlTGVuZ3RoKTtcblx0fVxufVxuZnVuY3Rpb24gY2xlYXJTb3VyY2UoKSB7XG5cdHNyYyA9IG51bGw7XG5cdHJlZmVyZW5jZU1hcCA9IG51bGw7XG5cdGN1cnJlbnRTdHJ1Y3R1cmVzID0gbnVsbDtcbn1cbnZhciByZWdpc3RlcmVkRXh0ZW5zaW9ucyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG52YXIgZnJhZ21lbnRFbmQgPSAwO1xudmFyIGZyYWdtZW50UmVhZFN0cmluZztcbnZhciBidWlsdGluU2NhblRhZ3MgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcChbW0xFR0FDWV9SRUNPUkRfSU5MSU5FX0lELCBsZWdhY3lSZWNvcmREZWZpbml0aW9uXSwgWzI1OSwgY3VycmVudEV4dGVuc2lvbnNbMjU5XV1dKTtcbmZ1bmN0aW9uIGlzQnVpbHRpblNjYW5UYWcodGFnKSB7XG5cdHJldHVybiBidWlsdGluU2NhblRhZ3MuaGFzKHRhZykgJiYgY3VycmVudEV4dGVuc2lvbnNbdGFnXSA9PT0gYnVpbHRpblNjYW5UYWdzLmdldCh0YWcpO1xufVxuZnVuY3Rpb24gZ2V0U2NhblRhZyh0YWcsIGRlY29kZXIpIHtcblx0cmV0dXJuIHRhZyA+PSBCVU5ETEVEX1NUUklOR1NfSUQgJiYgZGVjb2Rlci5zdHJ1Y3R1cmVzICYmIGRlY29kZXIuc3RydWN0dXJlc1t0YWcgJiA4MTkxXTtcbn1cbmZ1bmN0aW9uIGNoZWNrU2NhbkNvbnRhaW5lcihtYWpvciwgbGVuZ3RoLCBtYXBzQXNPYmplY3RzKSB7XG5cdGlmIChtYWpvciA9PT0gNCkge1xuXHRcdGlmIChsZW5ndGggPiBtYXhBcnJheVNpemUpIHRocm93IG5ldyBFcnJvcihgQXJyYXkgbGVuZ3RoIGV4Y2VlZHMgJHttYXhBcnJheVNpemV9YCk7XG5cdH0gZWxzZSBpZiAobWFwc0FzT2JqZWN0cykge1xuXHRcdGlmIChsZW5ndGggPiBvYmplY3RTaXplTGltaXQpIHRocm93IG5ldyBFcnJvcihgUHJvcGVydHkgY291bnQgZXhjZWVkcyAke29iamVjdFNpemVMaW1pdH1gKTtcblx0fSBlbHNlIGlmIChsZW5ndGggPiBtYXhNYXBTaXplKSB0aHJvdyBuZXcgRXJyb3IoYE1hcCBzaXplIGV4Y2VlZHMgJHttYXhNYXBTaXplfWApO1xufVxuZnVuY3Rpb24gZGVjb2RlU2Nhbm5lZChkZWNvZGVyLCBzb3VyY2UsIGVuZCkge1xuXHRjb25zdCBib3VuZFN0cmluZ3MgPSBpc05hdGl2ZUFjY2VsZXJhdGlvbkVuYWJsZWQgJiYgZW5kIDwgc291cmNlLmxlbmd0aDtcblx0aWYgKCFyZWdpc3RlcmVkRXh0ZW5zaW9ucy5zaXplICYmICFib3VuZFN0cmluZ3MpIHJldHVybiBkZWNvZGVyLmRlY29kZU11bHRpcGxlKHNvdXJjZSk7XG5cdGNvbnN0IHNhdmVkRW5kID0gZnJhZ21lbnRFbmQ7XG5cdGNvbnN0IHNhdmVkUmVhZGVyID0gcmVhZEZpeGVkU3RyaW5nO1xuXHRjb25zdCBzYXZlZEZyYWdtZW50UmVhZGVyID0gZnJhZ21lbnRSZWFkU3RyaW5nO1xuXHRjb25zdCBvcmlnaW5hbHMgPSBbXTtcblx0ZnJhZ21lbnRFbmQgPSBlbmQ7XG5cdGZyYWdtZW50UmVhZFN0cmluZyA9IHNhdmVkUmVhZGVyO1xuXHR0cnkge1xuXHRcdGlmIChib3VuZFN0cmluZ3MpIHJlYWRGaXhlZFN0cmluZyA9IChsZW5ndGgpID0+IHtcblx0XHRcdGlmICghZnJhZ21lbnRFbmQgfHwgcG9zaXRpb24kMSA+PSBmcmFnbWVudEVuZCkgcmV0dXJuIHNhdmVkUmVhZGVyKGxlbmd0aCk7XG5cdFx0XHRjb25zdCBzYXZlZFNyY0VuZCA9IHNyY0VuZDtcblx0XHRcdHNyY0VuZCA9IGZyYWdtZW50RW5kO1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0cmV0dXJuIHNhdmVkUmVhZGVyKGxlbmd0aCk7XG5cdFx0XHR9IGZpbmFsbHkge1xuXHRcdFx0XHRzcmNFbmQgPSBzYXZlZFNyY0VuZDtcblx0XHRcdH1cblx0XHR9O1xuXHRcdGZvciAoY29uc3QgW3RhZywgZXh0ZW5zaW9uXSBvZiByZWdpc3RlcmVkRXh0ZW5zaW9ucykge1xuXHRcdFx0aWYgKCFleHRlbnNpb24uaGFuZGxlc1JlYWQpIGNvbnRpbnVlO1xuXHRcdFx0Y29uc3Qgb3JpZ2luYWwgPSBjdXJyZW50RXh0ZW5zaW9uc1t0YWddO1xuXHRcdFx0Y29uc3QgZ3VhcmRlZCA9IChyZWFkKSA9PiB7XG5cdFx0XHRcdGlmICghZnJhZ21lbnRFbmQgfHwgcG9zaXRpb24kMSA+PSBmcmFnbWVudEVuZCkgcmV0dXJuIGV4dGVuc2lvbihyZWFkKTtcblx0XHRcdFx0bGV0IGNhbGxzID0gMCwgZnJhbWluZ0Vycm9yO1xuXHRcdFx0XHRjb25zdCB2YWx1ZSA9IGV4dGVuc2lvbigoKSA9PiB7XG5cdFx0XHRcdFx0aWYgKGNhbGxzKyspIHtcblx0XHRcdFx0XHRcdGZyYW1pbmdFcnJvciA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJUYWcgXCIgKyB0YWcgKyBcIjogZnJhZ21lbnRlZCBkZWNvZGluZyBjYW5ub3QgZnJhbWUgbXVsdGktaXRlbSBoYW5kbGVzUmVhZCBleHRlbnNpb25zXCIpO1xuXHRcdFx0XHRcdFx0dGhyb3cgZnJhbWluZ0Vycm9yO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRyZXR1cm4gcmVhZCgpO1xuXHRcdFx0XHR9KTtcblx0XHRcdFx0aWYgKGZyYW1pbmdFcnJvcikgdGhyb3cgZnJhbWluZ0Vycm9yO1xuXHRcdFx0XHRyZXR1cm4gdmFsdWU7XG5cdFx0XHR9O1xuXHRcdFx0Z3VhcmRlZC5oYW5kbGVzUmVhZCA9IHRydWU7XG5cdFx0XHRvcmlnaW5hbHMucHVzaChbXG5cdFx0XHRcdHRhZyxcblx0XHRcdFx0b3JpZ2luYWwsXG5cdFx0XHRcdGd1YXJkZWRcblx0XHRcdF0pO1xuXHRcdFx0Y3VycmVudEV4dGVuc2lvbnNbdGFnXSA9IGd1YXJkZWQ7XG5cdFx0fVxuXHRcdHJldHVybiBkZWNvZGVyLmRlY29kZU11bHRpcGxlKHNvdXJjZSk7XG5cdH0gZmluYWxseSB7XG5cdFx0ZnJhZ21lbnRFbmQgPSBzYXZlZEVuZDtcblx0XHRmcmFnbWVudFJlYWRTdHJpbmcgPSBzYXZlZEZyYWdtZW50UmVhZGVyO1xuXHRcdHJlYWRGaXhlZFN0cmluZyA9IHNhdmVkUmVhZGVyO1xuXHRcdGZvciAoY29uc3QgW3RhZywgb3JpZ2luYWwsIGd1YXJkZWRdIG9mIG9yaWdpbmFscykgaWYgKGN1cnJlbnRFeHRlbnNpb25zW3RhZ10gPT09IGd1YXJkZWQpIGN1cnJlbnRFeHRlbnNpb25zW3RhZ10gPSBvcmlnaW5hbDtcblx0fVxufVxudmFyIF9zdHJlYW0gPSB7XG5cdGdldFRhZzogZ2V0U2NhblRhZyxcblx0aXNCdWlsdGluVGFnOiBpc0J1aWx0aW5TY2FuVGFnLFxuXHRjaGVja0NvbnRhaW5lcjogY2hlY2tTY2FuQ29udGFpbmVyLFxuXHRkZWNvZGU6IGRlY29kZVNjYW5uZWQsXG5cdGdldCByZWFkVGhyZXNob2xkKCkge1xuXHRcdHJldHVybiBpbmxpbmVPYmplY3RSZWFkVGhyZXNob2xkO1xuXHR9XG59O1xuZnVuY3Rpb24gYWRkRXh0ZW5zaW9uJDEoZXh0ZW5zaW9uKSB7XG5cdGN1cnJlbnRFeHRlbnNpb25zW2V4dGVuc2lvbi50YWddID0gZXh0ZW5zaW9uLmRlY29kZTtcblx0aWYgKHR5cGVvZiBleHRlbnNpb24uZGVjb2RlID09PSBcImZ1bmN0aW9uXCIpIHJlZ2lzdGVyZWRFeHRlbnNpb25zLnNldChleHRlbnNpb24udGFnLCBleHRlbnNpb24uZGVjb2RlKTtcblx0ZWxzZSByZWdpc3RlcmVkRXh0ZW5zaW9ucy5kZWxldGUoZXh0ZW5zaW9uLnRhZyk7XG59XG5mdW5jdGlvbiBzZXRTaXplTGltaXRzKGxpbWl0cykge1xuXHRpZiAobGltaXRzLm1heE1hcFNpemUpIG1heE1hcFNpemUgPSBsaW1pdHMubWF4TWFwU2l6ZTtcblx0aWYgKGxpbWl0cy5tYXhBcnJheVNpemUpIG1heEFycmF5U2l6ZSA9IGxpbWl0cy5tYXhBcnJheVNpemU7XG5cdGlmIChsaW1pdHMubWF4T2JqZWN0U2l6ZSkgbWF4T2JqZWN0U2l6ZSA9IGxpbWl0cy5tYXhPYmplY3RTaXplO1xuXHRvYmplY3RTaXplTGltaXQgPSBNYXRoLm1pbihtYXhPYmplY3RTaXplLCBtYXhNYXBTaXplKTtcbn1cbnZhciBtdWx0MTAgPSBuZXcgQXJyYXkoMTQ3KTtcbmZvciAobGV0IGkgPSAwOyBpIDwgMjU2OyBpKyspIG11bHQxMFtpXSA9ICsoXCIxZVwiICsgTWF0aC5mbG9vcig0NS4xNSAtIGkgKiAuMzAxMDMpKTtcbnZhciBkZWZhdWx0RGVjb2RlciA9IG5ldyBEZWNvZGVyKHsgdXNlUmVjb3JkczogZmFsc2UgfSk7XG52YXIgZGVjb2RlID0gZGVmYXVsdERlY29kZXIuZGVjb2RlO1xudmFyIGRlY29kZU11bHRpcGxlID0gZGVmYXVsdERlY29kZXIuZGVjb2RlTXVsdGlwbGU7XG52YXIgRkxPQVQzMl9PUFRJT05TID0ge1xuXHRORVZFUjogMCxcblx0QUxXQVlTOiAxLFxuXHRERUNJTUFMX1JPVU5EOiAzLFxuXHRERUNJTUFMX0ZJVDogNFxufTtcbmZ1bmN0aW9uIHJvdW5kRmxvYXQzMihmbG9hdDMyTnVtYmVyKSB7XG5cdGYzMkFycmF5WzBdID0gZmxvYXQzMk51bWJlcjtcblx0bGV0IG11bHRpcGxpZXIgPSBtdWx0MTBbKHU4QXJyYXlbM10gJiAxMjcpIDw8IDEgfCB1OEFycmF5WzJdID4+IDddO1xuXHRyZXR1cm4gKG11bHRpcGxpZXIgKiBmbG9hdDMyTnVtYmVyICsgKGZsb2F0MzJOdW1iZXIgPiAwID8gLjUgOiAtLjUpID4+IDApIC8gbXVsdGlwbGllcjtcbn1cblxuLy8gLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2Nib3IteC9lbmNvZGUuanNcbnZhciB0ZXh0RW5jb2RlcjtcbnRyeSB7XG5cdHRleHRFbmNvZGVyID0gbmV3IFRleHRFbmNvZGVyKCk7XG59IGNhdGNoIChlcnJvcikge31cbnZhciBleHRlbnNpb25zO1xudmFyIGV4dGVuc2lvbkNsYXNzZXM7XG52YXIgQnVmZmVyJDEgPSB0eXBlb2YgZ2xvYmFsVGhpcyA9PT0gXCJvYmplY3RcIiAmJiBnbG9iYWxUaGlzLkJ1ZmZlcjtcbnZhciBoYXNOb2RlQnVmZmVyID0gdHlwZW9mIEJ1ZmZlciQxICE9PSBcInVuZGVmaW5lZFwiO1xudmFyIEJ5dGVBcnJheUFsbG9jYXRlID0gaGFzTm9kZUJ1ZmZlciA/IEJ1ZmZlciQxLmFsbG9jVW5zYWZlU2xvdyA6IFVpbnQ4QXJyYXk7XG52YXIgQnl0ZUFycmF5ID0gaGFzTm9kZUJ1ZmZlciA/IEJ1ZmZlciQxIDogVWludDhBcnJheTtcbnZhciBNQVhfU1RSVUNUVVJFUyA9IDI1NjtcbnZhciBNQVhfQlVGRkVSX1NJWkUgPSBoYXNOb2RlQnVmZmVyID8gNDI5NDk2NzI5NiA6IDIxNDQzMzc5MjA7XG52YXIgdGhyb3dPbkl0ZXJhYmxlO1xudmFyIHRhcmdldDtcbnZhciB0YXJnZXRWaWV3O1xudmFyIHBvc2l0aW9uID0gMDtcbnZhciBzYWZlRW5kO1xudmFyIGJ1bmRsZWRTdHJpbmdzID0gbnVsbDtcbnZhciBNQVhfQlVORExFX1NJWkUgPSA2MTQ0MDtcbnZhciBoYXNOb25MYXRpbiA9IC9bXFx1MDA4MC1cXHVGRkZGXS87XG52YXIgUkVDT1JEX1NZTUJPTCA9IFN5bWJvbChcInJlY29yZC1pZFwiKTtcbnZhciBFbmNvZGVyID0gY2xhc3MgZXh0ZW5kcyBEZWNvZGVyIHtcblx0Y29uc3RydWN0b3Iob3B0aW9ucykge1xuXHRcdHN1cGVyKG9wdGlvbnMpO1xuXHRcdHRoaXMub2Zmc2V0ID0gMDtcblx0XHRsZXQgc3RhcnQ7XG5cdFx0bGV0IHNoYXJlZFN0cnVjdHVyZXM7XG5cdFx0bGV0IGhhc1NoYXJlZFVwZGF0ZTtcblx0XHRsZXQgc3RydWN0dXJlcztcblx0XHRsZXQgcmVmZXJlbmNlTWFwO1xuXHRcdG9wdGlvbnMgPSBvcHRpb25zIHx8IHt9O1xuXHRcdGxldCBlbmNvZGVVdGY4ID0gQnl0ZUFycmF5LnByb3RvdHlwZS51dGY4V3JpdGUgPyBmdW5jdGlvbihzdHJpbmcsIHBvc2l0aW9uKSB7XG5cdFx0XHRyZXR1cm4gdGFyZ2V0LnV0ZjhXcml0ZShzdHJpbmcsIHBvc2l0aW9uLCB0YXJnZXQuYnl0ZUxlbmd0aCAtIHBvc2l0aW9uKTtcblx0XHR9IDogdGV4dEVuY29kZXIgJiYgdGV4dEVuY29kZXIuZW5jb2RlSW50byA/IGZ1bmN0aW9uKHN0cmluZywgcG9zaXRpb24pIHtcblx0XHRcdHJldHVybiB0ZXh0RW5jb2Rlci5lbmNvZGVJbnRvKHN0cmluZywgdGFyZ2V0LnN1YmFycmF5KHBvc2l0aW9uKSkud3JpdHRlbjtcblx0XHR9IDogZmFsc2U7XG5cdFx0bGV0IGVuY29kZXIgPSB0aGlzO1xuXHRcdGxldCBoYXNTaGFyZWRTdHJ1Y3R1cmVzID0gb3B0aW9ucy5zdHJ1Y3R1cmVzIHx8IG9wdGlvbnMuc2F2ZVN0cnVjdHVyZXM7XG5cdFx0bGV0IG1heFNoYXJlZFN0cnVjdHVyZXMgPSBvcHRpb25zLm1heFNoYXJlZFN0cnVjdHVyZXM7XG5cdFx0aWYgKG1heFNoYXJlZFN0cnVjdHVyZXMgPT0gbnVsbCkgbWF4U2hhcmVkU3RydWN0dXJlcyA9IGhhc1NoYXJlZFN0cnVjdHVyZXMgPyAxMjggOiAwO1xuXHRcdGlmIChtYXhTaGFyZWRTdHJ1Y3R1cmVzID4gODE5MCkgdGhyb3cgbmV3IEVycm9yKFwiTWF4aW11bSBtYXhTaGFyZWRTdHJ1Y3R1cmUgaXMgODE5MFwiKTtcblx0XHRsZXQgaXNTZXF1ZW50aWFsID0gb3B0aW9ucy5zZXF1ZW50aWFsO1xuXHRcdGlmIChpc1NlcXVlbnRpYWwpIG1heFNoYXJlZFN0cnVjdHVyZXMgPSAwO1xuXHRcdGlmICghdGhpcy5zdHJ1Y3R1cmVzKSB0aGlzLnN0cnVjdHVyZXMgPSBbXTtcblx0XHRpZiAodGhpcy5zYXZlU3RydWN0dXJlcykgdGhpcy5zYXZlU2hhcmVkID0gdGhpcy5zYXZlU3RydWN0dXJlcztcblx0XHRsZXQgc2FtcGxpbmdQYWNrZWRWYWx1ZXMsIHBhY2tlZE9iamVjdE1hcCwgc2hhcmVkVmFsdWVzID0gb3B0aW9ucy5zaGFyZWRWYWx1ZXM7XG5cdFx0bGV0IHNoYXJlZFBhY2tlZE9iamVjdE1hcDtcblx0XHRpZiAoc2hhcmVkVmFsdWVzKSB7XG5cdFx0XHRzaGFyZWRQYWNrZWRPYmplY3RNYXAgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXHRcdFx0Zm9yIChsZXQgaSA9IDAsIGwgPSBzaGFyZWRWYWx1ZXMubGVuZ3RoOyBpIDwgbDsgaSsrKSBzaGFyZWRQYWNrZWRPYmplY3RNYXBbc2hhcmVkVmFsdWVzW2ldXSA9IGk7XG5cdFx0fVxuXHRcdGxldCByZWNvcmRJZHNUb1JlbW92ZSA9IFtdO1xuXHRcdGxldCB0cmFuc2l0aW9uc0NvdW50ID0gMDtcblx0XHRsZXQgc2VyaWFsaXphdGlvbnNTaW5jZVRyYW5zaXRpb25SZWJ1aWxkID0gMDtcblx0XHR0aGlzLm1hcEVuY29kZSA9IGZ1bmN0aW9uKHZhbHVlLCBlbmNvZGVPcHRpb25zKSB7XG5cdFx0XHRpZiAodGhpcy5fa2V5TWFwICYmICF0aGlzLl9tYXBwZWQpIHN3aXRjaCAodmFsdWUuY29uc3RydWN0b3IubmFtZSkge1xuXHRcdFx0XHRjYXNlIFwiQXJyYXlcIjogdmFsdWUgPSB2YWx1ZS5tYXAoKHIpID0+IHRoaXMuZW5jb2RlS2V5cyhyKSk7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gdGhpcy5lbmNvZGUodmFsdWUsIGVuY29kZU9wdGlvbnMpO1xuXHRcdH07XG5cdFx0dGhpcy5lbmNvZGUgPSBmdW5jdGlvbih2YWx1ZSwgZW5jb2RlT3B0aW9ucykge1xuXHRcdFx0aWYgKCF0YXJnZXQpIHtcblx0XHRcdFx0dGFyZ2V0ID0gbmV3IEJ5dGVBcnJheUFsbG9jYXRlKDgxOTIpO1xuXHRcdFx0XHR0YXJnZXRWaWV3ID0gbmV3IERhdGFWaWV3KHRhcmdldC5idWZmZXIsIDAsIDgxOTIpO1xuXHRcdFx0XHRwb3NpdGlvbiA9IDA7XG5cdFx0XHR9XG5cdFx0XHRzYWZlRW5kID0gdGFyZ2V0Lmxlbmd0aCAtIDEwO1xuXHRcdFx0aWYgKHNhZmVFbmQgLSBwb3NpdGlvbiA8IDIwNDgpIHtcblx0XHRcdFx0dGFyZ2V0ID0gbmV3IEJ5dGVBcnJheUFsbG9jYXRlKHRhcmdldC5sZW5ndGgpO1xuXHRcdFx0XHR0YXJnZXRWaWV3ID0gbmV3IERhdGFWaWV3KHRhcmdldC5idWZmZXIsIDAsIHRhcmdldC5sZW5ndGgpO1xuXHRcdFx0XHRzYWZlRW5kID0gdGFyZ2V0Lmxlbmd0aCAtIDEwO1xuXHRcdFx0XHRwb3NpdGlvbiA9IDA7XG5cdFx0XHR9IGVsc2UgaWYgKGVuY29kZU9wdGlvbnMgPT09IDUxMikgcG9zaXRpb24gPSBwb3NpdGlvbiArIDcgJiAyMTQ3NDgzNjQwO1xuXHRcdFx0c3RhcnQgPSBwb3NpdGlvbjtcblx0XHRcdGlmIChlbmNvZGVyLnVzZVNlbGZEZXNjcmliZWRIZWFkZXIpIHtcblx0XHRcdFx0dGFyZ2V0Vmlldy5zZXRVaW50MzIocG9zaXRpb24sIDM2NTQ5NDA0MTYpO1xuXHRcdFx0XHRwb3NpdGlvbiArPSAzO1xuXHRcdFx0fVxuXHRcdFx0cmVmZXJlbmNlTWFwID0gZW5jb2Rlci5zdHJ1Y3R1cmVkQ2xvbmUgPyAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpIDogbnVsbDtcblx0XHRcdGlmIChlbmNvZGVyLmJ1bmRsZVN0cmluZ3MgJiYgdHlwZW9mIHZhbHVlICE9PSBcInN0cmluZ1wiKSB7XG5cdFx0XHRcdGJ1bmRsZWRTdHJpbmdzID0gW107XG5cdFx0XHRcdGJ1bmRsZWRTdHJpbmdzLnNpemUgPSBJbmZpbml0eTtcblx0XHRcdH0gZWxzZSBidW5kbGVkU3RyaW5ncyA9IG51bGw7XG5cdFx0XHRzaGFyZWRTdHJ1Y3R1cmVzID0gZW5jb2Rlci5zdHJ1Y3R1cmVzO1xuXHRcdFx0aWYgKHNoYXJlZFN0cnVjdHVyZXMpIHtcblx0XHRcdFx0aWYgKHNoYXJlZFN0cnVjdHVyZXMudW5pbml0aWFsaXplZCkge1xuXHRcdFx0XHRcdGxldCBzaGFyZWREYXRhID0gZW5jb2Rlci5nZXRTaGFyZWQoKSB8fCB7fTtcblx0XHRcdFx0XHRlbmNvZGVyLnN0cnVjdHVyZXMgPSBzaGFyZWRTdHJ1Y3R1cmVzID0gc2hhcmVkRGF0YS5zdHJ1Y3R1cmVzIHx8IFtdO1xuXHRcdFx0XHRcdGVuY29kZXIuc2hhcmVkVmVyc2lvbiA9IHNoYXJlZERhdGEudmVyc2lvbjtcblx0XHRcdFx0XHRsZXQgc2hhcmVkVmFsdWVzID0gZW5jb2Rlci5zaGFyZWRWYWx1ZXMgPSBzaGFyZWREYXRhLnBhY2tlZFZhbHVlcztcblx0XHRcdFx0XHRpZiAoc2hhcmVkVmFsdWVzKSB7XG5cdFx0XHRcdFx0XHRzaGFyZWRQYWNrZWRPYmplY3RNYXAgPSB7fTtcblx0XHRcdFx0XHRcdGZvciAobGV0IGkgPSAwLCBsID0gc2hhcmVkVmFsdWVzLmxlbmd0aDsgaSA8IGw7IGkrKykgc2hhcmVkUGFja2VkT2JqZWN0TWFwW3NoYXJlZFZhbHVlc1tpXV0gPSBpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHRsZXQgc2hhcmVkU3RydWN0dXJlc0xlbmd0aCA9IHNoYXJlZFN0cnVjdHVyZXMubGVuZ3RoO1xuXHRcdFx0XHRpZiAoc2hhcmVkU3RydWN0dXJlc0xlbmd0aCA+IG1heFNoYXJlZFN0cnVjdHVyZXMgJiYgIWlzU2VxdWVudGlhbCkgc2hhcmVkU3RydWN0dXJlc0xlbmd0aCA9IG1heFNoYXJlZFN0cnVjdHVyZXM7XG5cdFx0XHRcdGlmICghc2hhcmVkU3RydWN0dXJlcy50cmFuc2l0aW9ucykge1xuXHRcdFx0XHRcdHNoYXJlZFN0cnVjdHVyZXMudHJhbnNpdGlvbnMgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXHRcdFx0XHRcdGZvciAobGV0IGkgPSAwOyBpIDwgc2hhcmVkU3RydWN0dXJlc0xlbmd0aDsgaSsrKSB7XG5cdFx0XHRcdFx0XHRsZXQga2V5cyA9IHNoYXJlZFN0cnVjdHVyZXNbaV07XG5cdFx0XHRcdFx0XHRpZiAoIWtleXMpIGNvbnRpbnVlO1xuXHRcdFx0XHRcdFx0bGV0IG5leHRUcmFuc2l0aW9uLCB0cmFuc2l0aW9uID0gc2hhcmVkU3RydWN0dXJlcy50cmFuc2l0aW9ucztcblx0XHRcdFx0XHRcdGZvciAobGV0IGogPSAwLCBsID0ga2V5cy5sZW5ndGg7IGogPCBsOyBqKyspIHtcblx0XHRcdFx0XHRcdFx0aWYgKHRyYW5zaXRpb25bUkVDT1JEX1NZTUJPTF0gPT09IHZvaWQgMCkgdHJhbnNpdGlvbltSRUNPUkRfU1lNQk9MXSA9IGk7XG5cdFx0XHRcdFx0XHRcdGxldCBrZXkgPSBrZXlzW2pdO1xuXHRcdFx0XHRcdFx0XHRuZXh0VHJhbnNpdGlvbiA9IHRyYW5zaXRpb25ba2V5XTtcblx0XHRcdFx0XHRcdFx0aWYgKCFuZXh0VHJhbnNpdGlvbikgbmV4dFRyYW5zaXRpb24gPSB0cmFuc2l0aW9uW2tleV0gPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXHRcdFx0XHRcdFx0XHR0cmFuc2l0aW9uID0gbmV4dFRyYW5zaXRpb247XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHR0cmFuc2l0aW9uW1JFQ09SRF9TWU1CT0xdID0gaSB8IDEwNDg1NzY7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHRcdGlmICghaXNTZXF1ZW50aWFsKSBzaGFyZWRTdHJ1Y3R1cmVzLm5leHRJZCA9IHNoYXJlZFN0cnVjdHVyZXNMZW5ndGg7XG5cdFx0XHR9XG5cdFx0XHRpZiAoaGFzU2hhcmVkVXBkYXRlKSBoYXNTaGFyZWRVcGRhdGUgPSBmYWxzZTtcblx0XHRcdHN0cnVjdHVyZXMgPSBzaGFyZWRTdHJ1Y3R1cmVzIHx8IFtdO1xuXHRcdFx0cGFja2VkT2JqZWN0TWFwID0gc2hhcmVkUGFja2VkT2JqZWN0TWFwO1xuXHRcdFx0aWYgKG9wdGlvbnMucGFjaykge1xuXHRcdFx0XHRsZXQgcGFja2VkVmFsdWVzID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRcdFx0cGFja2VkVmFsdWVzLnZhbHVlcyA9IFtdO1xuXHRcdFx0XHRwYWNrZWRWYWx1ZXMuZW5jb2RlciA9IGVuY29kZXI7XG5cdFx0XHRcdHBhY2tlZFZhbHVlcy5tYXhWYWx1ZXMgPSBvcHRpb25zLm1heFByaXZhdGVQYWNrZWRWYWx1ZXMgfHwgKHNoYXJlZFBhY2tlZE9iamVjdE1hcCA/IDE2IDogSW5maW5pdHkpO1xuXHRcdFx0XHRwYWNrZWRWYWx1ZXMub2JqZWN0TWFwID0gc2hhcmVkUGFja2VkT2JqZWN0TWFwIHx8IGZhbHNlO1xuXHRcdFx0XHRwYWNrZWRWYWx1ZXMuc2FtcGxpbmdQYWNrZWRWYWx1ZXMgPSBzYW1wbGluZ1BhY2tlZFZhbHVlcztcblx0XHRcdFx0ZmluZFJlcGV0aXRpdmVTdHJpbmdzKHZhbHVlLCBwYWNrZWRWYWx1ZXMpO1xuXHRcdFx0XHRpZiAocGFja2VkVmFsdWVzLnZhbHVlcy5sZW5ndGggPiAwKSB7XG5cdFx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMjE2O1xuXHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDUxO1xuXHRcdFx0XHRcdHdyaXRlQXJyYXlIZWFkZXIoNCk7XG5cdFx0XHRcdFx0bGV0IHZhbHVlc0FycmF5ID0gcGFja2VkVmFsdWVzLnZhbHVlcztcblx0XHRcdFx0XHRlbmNvZGUodmFsdWVzQXJyYXkpO1xuXHRcdFx0XHRcdHdyaXRlQXJyYXlIZWFkZXIoMCk7XG5cdFx0XHRcdFx0d3JpdGVBcnJheUhlYWRlcigwKTtcblx0XHRcdFx0XHRwYWNrZWRPYmplY3RNYXAgPSBPYmplY3QuY3JlYXRlKHNoYXJlZFBhY2tlZE9iamVjdE1hcCB8fCBudWxsKTtcblx0XHRcdFx0XHRmb3IgKGxldCBpID0gMCwgbCA9IHZhbHVlc0FycmF5Lmxlbmd0aDsgaSA8IGw7IGkrKykgcGFja2VkT2JqZWN0TWFwW3ZhbHVlc0FycmF5W2ldXSA9IGk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdHRocm93T25JdGVyYWJsZSA9IGVuY29kZU9wdGlvbnMgJiBUSFJPV19PTl9JVEVSQUJMRTtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGlmICh0aHJvd09uSXRlcmFibGUpIHJldHVybjtcblx0XHRcdFx0ZW5jb2RlKHZhbHVlKTtcblx0XHRcdFx0aWYgKGJ1bmRsZWRTdHJpbmdzICYmIGJ1bmRsZWRTdHJpbmdzLnBvc2l0aW9uKSB3cml0ZUJ1bmRsZXMoc3RhcnQsIGVuY29kZSk7XG5cdFx0XHRcdGVuY29kZXIub2Zmc2V0ID0gcG9zaXRpb247XG5cdFx0XHRcdGlmIChyZWZlcmVuY2VNYXAgJiYgcmVmZXJlbmNlTWFwLmlkc1RvSW5zZXJ0KSB7XG5cdFx0XHRcdFx0cG9zaXRpb24gKz0gcmVmZXJlbmNlTWFwLmlkc1RvSW5zZXJ0Lmxlbmd0aCAqIDI7XG5cdFx0XHRcdFx0aWYgKHBvc2l0aW9uID4gc2FmZUVuZCkgbWFrZVJvb20ocG9zaXRpb24pO1xuXHRcdFx0XHRcdGVuY29kZXIub2Zmc2V0ID0gcG9zaXRpb247XG5cdFx0XHRcdFx0bGV0IHNlcmlhbGl6ZWQgPSBpbnNlcnRJZHModGFyZ2V0LnN1YmFycmF5KHN0YXJ0LCBwb3NpdGlvbiksIHJlZmVyZW5jZU1hcC5pZHNUb0luc2VydCk7XG5cdFx0XHRcdFx0cmVmZXJlbmNlTWFwID0gbnVsbDtcblx0XHRcdFx0XHRyZXR1cm4gc2VyaWFsaXplZDtcblx0XHRcdFx0fVxuXHRcdFx0XHRpZiAoZW5jb2RlT3B0aW9ucyAmIDUxMikge1xuXHRcdFx0XHRcdHRhcmdldC5zdGFydCA9IHN0YXJ0O1xuXHRcdFx0XHRcdHRhcmdldC5lbmQgPSBwb3NpdGlvbjtcblx0XHRcdFx0XHRyZXR1cm4gdGFyZ2V0O1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiB0YXJnZXQuc3ViYXJyYXkoc3RhcnQsIHBvc2l0aW9uKTtcblx0XHRcdH0gZmluYWxseSB7XG5cdFx0XHRcdGlmIChzaGFyZWRTdHJ1Y3R1cmVzKSB7XG5cdFx0XHRcdFx0aWYgKHNlcmlhbGl6YXRpb25zU2luY2VUcmFuc2l0aW9uUmVidWlsZCA8IDEwKSBzZXJpYWxpemF0aW9uc1NpbmNlVHJhbnNpdGlvblJlYnVpbGQrKztcblx0XHRcdFx0XHRpZiAoc2hhcmVkU3RydWN0dXJlcy5sZW5ndGggPiBtYXhTaGFyZWRTdHJ1Y3R1cmVzKSBzaGFyZWRTdHJ1Y3R1cmVzLmxlbmd0aCA9IG1heFNoYXJlZFN0cnVjdHVyZXM7XG5cdFx0XHRcdFx0aWYgKHRyYW5zaXRpb25zQ291bnQgPiAxZTQpIHtcblx0XHRcdFx0XHRcdHNoYXJlZFN0cnVjdHVyZXMudHJhbnNpdGlvbnMgPSBudWxsO1xuXHRcdFx0XHRcdFx0c2VyaWFsaXphdGlvbnNTaW5jZVRyYW5zaXRpb25SZWJ1aWxkID0gMDtcblx0XHRcdFx0XHRcdHRyYW5zaXRpb25zQ291bnQgPSAwO1xuXHRcdFx0XHRcdFx0aWYgKHJlY29yZElkc1RvUmVtb3ZlLmxlbmd0aCA+IDApIHJlY29yZElkc1RvUmVtb3ZlID0gW107XG5cdFx0XHRcdFx0fSBlbHNlIGlmIChyZWNvcmRJZHNUb1JlbW92ZS5sZW5ndGggPiAwICYmICFpc1NlcXVlbnRpYWwpIHtcblx0XHRcdFx0XHRcdGZvciAobGV0IGkgPSAwLCBsID0gcmVjb3JkSWRzVG9SZW1vdmUubGVuZ3RoOyBpIDwgbDsgaSsrKSByZWNvcmRJZHNUb1JlbW92ZVtpXVtSRUNPUkRfU1lNQk9MXSA9IHZvaWQgMDtcblx0XHRcdFx0XHRcdHJlY29yZElkc1RvUmVtb3ZlID0gW107XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHRcdGlmIChoYXNTaGFyZWRVcGRhdGUgJiYgZW5jb2Rlci5zYXZlU2hhcmVkKSB7XG5cdFx0XHRcdFx0aWYgKGVuY29kZXIuc3RydWN0dXJlcy5sZW5ndGggPiBtYXhTaGFyZWRTdHJ1Y3R1cmVzKSBlbmNvZGVyLnN0cnVjdHVyZXMgPSBlbmNvZGVyLnN0cnVjdHVyZXMuc2xpY2UoMCwgbWF4U2hhcmVkU3RydWN0dXJlcyk7XG5cdFx0XHRcdFx0bGV0IHJldHVybkJ1ZmZlciA9IHRhcmdldC5zdWJhcnJheShzdGFydCwgcG9zaXRpb24pO1xuXHRcdFx0XHRcdGlmIChlbmNvZGVyLnVwZGF0ZVNoYXJlZERhdGEoKSA9PT0gZmFsc2UpIHJldHVybiBlbmNvZGVyLmVuY29kZSh2YWx1ZSk7XG5cdFx0XHRcdFx0cmV0dXJuIHJldHVybkJ1ZmZlcjtcblx0XHRcdFx0fVxuXHRcdFx0XHRpZiAoZW5jb2RlT3B0aW9ucyAmIDEwMjQpIHBvc2l0aW9uID0gc3RhcnQ7XG5cdFx0XHR9XG5cdFx0fTtcblx0XHR0aGlzLmZpbmRDb21tb25TdHJpbmdzVG9QYWNrID0gKCkgPT4ge1xuXHRcdFx0c2FtcGxpbmdQYWNrZWRWYWx1ZXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdFx0aWYgKCFzaGFyZWRQYWNrZWRPYmplY3RNYXApIHNoYXJlZFBhY2tlZE9iamVjdE1hcCA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cdFx0XHRyZXR1cm4gKG9wdGlvbnMpID0+IHtcblx0XHRcdFx0bGV0IHRocmVzaG9sZCA9IG9wdGlvbnMgJiYgb3B0aW9ucy50aHJlc2hvbGQgfHwgNDtcblx0XHRcdFx0bGV0IHBvc2l0aW9uID0gdGhpcy5wYWNrID8gb3B0aW9ucy5tYXhQcml2YXRlUGFja2VkVmFsdWVzIHx8IDE2IDogMDtcblx0XHRcdFx0aWYgKCFzaGFyZWRWYWx1ZXMpIHNoYXJlZFZhbHVlcyA9IHRoaXMuc2hhcmVkVmFsdWVzID0gW107XG5cdFx0XHRcdGZvciAobGV0IFtrZXksIHN0YXR1c10gb2Ygc2FtcGxpbmdQYWNrZWRWYWx1ZXMpIGlmIChzdGF0dXMuY291bnQgPiB0aHJlc2hvbGQpIHtcblx0XHRcdFx0XHRzaGFyZWRQYWNrZWRPYmplY3RNYXBba2V5XSA9IHBvc2l0aW9uKys7XG5cdFx0XHRcdFx0c2hhcmVkVmFsdWVzLnB1c2goa2V5KTtcblx0XHRcdFx0XHRoYXNTaGFyZWRVcGRhdGUgPSB0cnVlO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHdoaWxlICh0aGlzLnNhdmVTaGFyZWQgJiYgdGhpcy51cGRhdGVTaGFyZWREYXRhKCkgPT09IGZhbHNlKTtcblx0XHRcdFx0c2FtcGxpbmdQYWNrZWRWYWx1ZXMgPSBudWxsO1xuXHRcdFx0fTtcblx0XHR9O1xuXHRcdGNvbnN0IGVuY29kZSA9ICh2YWx1ZSkgPT4ge1xuXHRcdFx0aWYgKHBvc2l0aW9uID4gc2FmZUVuZCkgdGFyZ2V0ID0gbWFrZVJvb20ocG9zaXRpb24pO1xuXHRcdFx0dmFyIHR5cGUgPSB0eXBlb2YgdmFsdWU7XG5cdFx0XHR2YXIgbGVuZ3RoO1xuXHRcdFx0aWYgKHR5cGUgPT09IFwic3RyaW5nXCIpIHtcblx0XHRcdFx0aWYgKHBhY2tlZE9iamVjdE1hcCkge1xuXHRcdFx0XHRcdGxldCBwYWNrZWRQb3NpdGlvbiA9IHBhY2tlZE9iamVjdE1hcFt2YWx1ZV07XG5cdFx0XHRcdFx0aWYgKHBhY2tlZFBvc2l0aW9uID49IDApIHtcblx0XHRcdFx0XHRcdGlmIChwYWNrZWRQb3NpdGlvbiA8IDE2KSB0YXJnZXRbcG9zaXRpb24rK10gPSBwYWNrZWRQb3NpdGlvbiArIDIyNDtcblx0XHRcdFx0XHRcdGVsc2Uge1xuXHRcdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAxOTg7XG5cdFx0XHRcdFx0XHRcdGlmIChwYWNrZWRQb3NpdGlvbiAmIDEpIGVuY29kZSgxNSAtIHBhY2tlZFBvc2l0aW9uID4+IDEpO1xuXHRcdFx0XHRcdFx0XHRlbHNlIGVuY29kZShwYWNrZWRQb3NpdGlvbiAtIDE2ID4+IDEpO1xuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHRcdH0gZWxzZSBpZiAoc2FtcGxpbmdQYWNrZWRWYWx1ZXMgJiYgIW9wdGlvbnMucGFjaykge1xuXHRcdFx0XHRcdFx0bGV0IHN0YXR1cyA9IHNhbXBsaW5nUGFja2VkVmFsdWVzLmdldCh2YWx1ZSk7XG5cdFx0XHRcdFx0XHRpZiAoc3RhdHVzKSBzdGF0dXMuY291bnQrKztcblx0XHRcdFx0XHRcdGVsc2Ugc2FtcGxpbmdQYWNrZWRWYWx1ZXMuc2V0KHZhbHVlLCB7IGNvdW50OiAxIH0pO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHRsZXQgc3RyTGVuZ3RoID0gdmFsdWUubGVuZ3RoO1xuXHRcdFx0XHRpZiAoYnVuZGxlZFN0cmluZ3MgJiYgc3RyTGVuZ3RoID49IDQgJiYgc3RyTGVuZ3RoIDwgMTAyNCkge1xuXHRcdFx0XHRcdGlmICgoYnVuZGxlZFN0cmluZ3Muc2l6ZSArPSBzdHJMZW5ndGgpID4gTUFYX0JVTkRMRV9TSVpFKSB7XG5cdFx0XHRcdFx0XHRsZXQgZXh0U3RhcnQ7XG5cdFx0XHRcdFx0XHRsZXQgbWF4Qnl0ZXMgPSAoYnVuZGxlZFN0cmluZ3NbMF0gPyBidW5kbGVkU3RyaW5nc1swXS5sZW5ndGggKiAzICsgYnVuZGxlZFN0cmluZ3NbMV0ubGVuZ3RoIDogMCkgKyAxMDtcblx0XHRcdFx0XHRcdGlmIChwb3NpdGlvbiArIG1heEJ5dGVzID4gc2FmZUVuZCkgdGFyZ2V0ID0gbWFrZVJvb20ocG9zaXRpb24gKyBtYXhCeXRlcyk7XG5cdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAyMTc7XG5cdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAyMjM7XG5cdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAyNDk7XG5cdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSBidW5kbGVkU3RyaW5ncy5wb3NpdGlvbiA/IDEzMiA6IDEzMDtcblx0XHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDI2O1xuXHRcdFx0XHRcdFx0ZXh0U3RhcnQgPSBwb3NpdGlvbiAtIHN0YXJ0O1xuXHRcdFx0XHRcdFx0cG9zaXRpb24gKz0gNDtcblx0XHRcdFx0XHRcdGlmIChidW5kbGVkU3RyaW5ncy5wb3NpdGlvbikgd3JpdGVCdW5kbGVzKHN0YXJ0LCBlbmNvZGUpO1xuXHRcdFx0XHRcdFx0YnVuZGxlZFN0cmluZ3MgPSBbXCJcIiwgXCJcIl07XG5cdFx0XHRcdFx0XHRidW5kbGVkU3RyaW5ncy5zaXplID0gMDtcblx0XHRcdFx0XHRcdGJ1bmRsZWRTdHJpbmdzLnBvc2l0aW9uID0gZXh0U3RhcnQ7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdGxldCB0d29CeXRlID0gaGFzTm9uTGF0aW4udGVzdCh2YWx1ZSk7XG5cdFx0XHRcdFx0YnVuZGxlZFN0cmluZ3NbdHdvQnl0ZSA/IDAgOiAxXSArPSB2YWx1ZTtcblx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSB0d29CeXRlID8gMjA2IDogMjA3O1xuXHRcdFx0XHRcdGVuY29kZShzdHJMZW5ndGgpO1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0XHRsZXQgaGVhZGVyU2l6ZTtcblx0XHRcdFx0aWYgKHN0ckxlbmd0aCA8IDMyKSBoZWFkZXJTaXplID0gMTtcblx0XHRcdFx0ZWxzZSBpZiAoc3RyTGVuZ3RoIDwgMjU2KSBoZWFkZXJTaXplID0gMjtcblx0XHRcdFx0ZWxzZSBpZiAoc3RyTGVuZ3RoIDwgNjU1MzYpIGhlYWRlclNpemUgPSAzO1xuXHRcdFx0XHRlbHNlIGhlYWRlclNpemUgPSA1O1xuXHRcdFx0XHRsZXQgbWF4Qnl0ZXMgPSBzdHJMZW5ndGggKiAzO1xuXHRcdFx0XHRpZiAocG9zaXRpb24gKyBtYXhCeXRlcyA+IHNhZmVFbmQpIHRhcmdldCA9IG1ha2VSb29tKHBvc2l0aW9uICsgbWF4Qnl0ZXMpO1xuXHRcdFx0XHRpZiAoc3RyTGVuZ3RoIDwgNjQgfHwgIWVuY29kZVV0ZjgpIHtcblx0XHRcdFx0XHRsZXQgaSwgYzEsIGMyLCBzdHJQb3NpdGlvbiA9IHBvc2l0aW9uICsgaGVhZGVyU2l6ZTtcblx0XHRcdFx0XHRmb3IgKGkgPSAwOyBpIDwgc3RyTGVuZ3RoOyBpKyspIHtcblx0XHRcdFx0XHRcdGMxID0gdmFsdWUuY2hhckNvZGVBdChpKTtcblx0XHRcdFx0XHRcdGlmIChjMSA8IDEyOCkgdGFyZ2V0W3N0clBvc2l0aW9uKytdID0gYzE7XG5cdFx0XHRcdFx0XHRlbHNlIGlmIChjMSA8IDIwNDgpIHtcblx0XHRcdFx0XHRcdFx0dGFyZ2V0W3N0clBvc2l0aW9uKytdID0gYzEgPj4gNiB8IDE5Mjtcblx0XHRcdFx0XHRcdFx0dGFyZ2V0W3N0clBvc2l0aW9uKytdID0gYzEgJiA2MyB8IDEyODtcblx0XHRcdFx0XHRcdH0gZWxzZSBpZiAoKGMxICYgNjQ1MTIpID09PSA1NTI5NiAmJiAoKGMyID0gdmFsdWUuY2hhckNvZGVBdChpICsgMSkpICYgNjQ1MTIpID09PSA1NjMyMCkge1xuXHRcdFx0XHRcdFx0XHRjMSA9IDY1NTM2ICsgKChjMSAmIDEwMjMpIDw8IDEwKSArIChjMiAmIDEwMjMpO1xuXHRcdFx0XHRcdFx0XHRpKys7XG5cdFx0XHRcdFx0XHRcdHRhcmdldFtzdHJQb3NpdGlvbisrXSA9IGMxID4+IDE4IHwgMjQwO1xuXHRcdFx0XHRcdFx0XHR0YXJnZXRbc3RyUG9zaXRpb24rK10gPSBjMSA+PiAxMiAmIDYzIHwgMTI4O1xuXHRcdFx0XHRcdFx0XHR0YXJnZXRbc3RyUG9zaXRpb24rK10gPSBjMSA+PiA2ICYgNjMgfCAxMjg7XG5cdFx0XHRcdFx0XHRcdHRhcmdldFtzdHJQb3NpdGlvbisrXSA9IGMxICYgNjMgfCAxMjg7XG5cdFx0XHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdFx0XHR0YXJnZXRbc3RyUG9zaXRpb24rK10gPSBjMSA+PiAxMiB8IDIyNDtcblx0XHRcdFx0XHRcdFx0dGFyZ2V0W3N0clBvc2l0aW9uKytdID0gYzEgPj4gNiAmIDYzIHwgMTI4O1xuXHRcdFx0XHRcdFx0XHR0YXJnZXRbc3RyUG9zaXRpb24rK10gPSBjMSAmIDYzIHwgMTI4O1xuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRsZW5ndGggPSBzdHJQb3NpdGlvbiAtIHBvc2l0aW9uIC0gaGVhZGVyU2l6ZTtcblx0XHRcdFx0fSBlbHNlIGxlbmd0aCA9IGVuY29kZVV0ZjgodmFsdWUsIHBvc2l0aW9uICsgaGVhZGVyU2l6ZSwgbWF4Qnl0ZXMpO1xuXHRcdFx0XHRpZiAobGVuZ3RoIDwgMjQpIHRhcmdldFtwb3NpdGlvbisrXSA9IDk2IHwgbGVuZ3RoO1xuXHRcdFx0XHRlbHNlIGlmIChsZW5ndGggPCAyNTYpIHtcblx0XHRcdFx0XHRpZiAoaGVhZGVyU2l6ZSA8IDIpIHRhcmdldC5jb3B5V2l0aGluKHBvc2l0aW9uICsgMiwgcG9zaXRpb24gKyAxLCBwb3NpdGlvbiArIDEgKyBsZW5ndGgpO1xuXHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDEyMDtcblx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSBsZW5ndGg7XG5cdFx0XHRcdH0gZWxzZSBpZiAobGVuZ3RoIDwgNjU1MzYpIHtcblx0XHRcdFx0XHRpZiAoaGVhZGVyU2l6ZSA8IDMpIHRhcmdldC5jb3B5V2l0aGluKHBvc2l0aW9uICsgMywgcG9zaXRpb24gKyAyLCBwb3NpdGlvbiArIDIgKyBsZW5ndGgpO1xuXHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDEyMTtcblx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSBsZW5ndGggPj4gODtcblx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSBsZW5ndGggJiAyNTU7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0aWYgKGhlYWRlclNpemUgPCA1KSB0YXJnZXQuY29weVdpdGhpbihwb3NpdGlvbiArIDUsIHBvc2l0aW9uICsgMywgcG9zaXRpb24gKyAzICsgbGVuZ3RoKTtcblx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAxMjI7XG5cdFx0XHRcdFx0dGFyZ2V0Vmlldy5zZXRVaW50MzIocG9zaXRpb24sIGxlbmd0aCk7XG5cdFx0XHRcdFx0cG9zaXRpb24gKz0gNDtcblx0XHRcdFx0fVxuXHRcdFx0XHRwb3NpdGlvbiArPSBsZW5ndGg7XG5cdFx0XHR9IGVsc2UgaWYgKHR5cGUgPT09IFwibnVtYmVyXCIpIHtcblx0XHRcdFx0aWYgKCF0aGlzLmFsd2F5c1VzZUZsb2F0ICYmIHZhbHVlID4+PiAwID09PSB2YWx1ZSkge1xuXHRcdFx0XHRcdGlmICh2YWx1ZSA8IDI0KSB0YXJnZXRbcG9zaXRpb24rK10gPSB2YWx1ZTtcblx0XHRcdFx0XHRlbHNlIGlmICh2YWx1ZSA8IDI1Nikge1xuXHRcdFx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMjQ7XG5cdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSB2YWx1ZTtcblx0XHRcdFx0XHR9IGVsc2UgaWYgKHZhbHVlIDwgNjU1MzYpIHtcblx0XHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDI1O1xuXHRcdFx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gdmFsdWUgPj4gODtcblx0XHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IHZhbHVlICYgMjU1O1xuXHRcdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAyNjtcblx0XHRcdFx0XHRcdHRhcmdldFZpZXcuc2V0VWludDMyKHBvc2l0aW9uLCB2YWx1ZSk7XG5cdFx0XHRcdFx0XHRwb3NpdGlvbiArPSA0O1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSBlbHNlIGlmICghdGhpcy5hbHdheXNVc2VGbG9hdCAmJiB2YWx1ZSA+PiAwID09PSB2YWx1ZSkge1xuXHRcdFx0XHRcdGlmICh2YWx1ZSA+PSAtMjQpIHRhcmdldFtwb3NpdGlvbisrXSA9IDMxIC0gdmFsdWU7XG5cdFx0XHRcdFx0ZWxzZSBpZiAodmFsdWUgPj0gLTI1Nikge1xuXHRcdFx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gNTY7XG5cdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSB+dmFsdWU7XG5cdFx0XHRcdFx0fSBlbHNlIGlmICh2YWx1ZSA+PSAtNjU1MzYpIHtcblx0XHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDU3O1xuXHRcdFx0XHRcdFx0dGFyZ2V0Vmlldy5zZXRVaW50MTYocG9zaXRpb24sIH52YWx1ZSk7XG5cdFx0XHRcdFx0XHRwb3NpdGlvbiArPSAyO1xuXHRcdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSA1ODtcblx0XHRcdFx0XHRcdHRhcmdldFZpZXcuc2V0VWludDMyKHBvc2l0aW9uLCB+dmFsdWUpO1xuXHRcdFx0XHRcdFx0cG9zaXRpb24gKz0gNDtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH0gZWxzZSBpZiAoIXRoaXMuYWx3YXlzVXNlRmxvYXQgJiYgdmFsdWUgPCAwICYmIHZhbHVlID49IC00Mjk0OTY3Mjk2ICYmIE1hdGguZmxvb3IodmFsdWUpID09PSB2YWx1ZSkge1xuXHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDU4O1xuXHRcdFx0XHRcdHRhcmdldFZpZXcuc2V0VWludDMyKHBvc2l0aW9uLCAtMSAtIHZhbHVlKTtcblx0XHRcdFx0XHRwb3NpdGlvbiArPSA0O1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdGxldCB1c2VGbG9hdDMyO1xuXHRcdFx0XHRcdGlmICgodXNlRmxvYXQzMiA9IHRoaXMudXNlRmxvYXQzMikgPiAwICYmIHZhbHVlIDwgNDI5NDk2NzI5NiAmJiB2YWx1ZSA+PSAtMjE0NzQ4MzY0OCkge1xuXHRcdFx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMjUwO1xuXHRcdFx0XHRcdFx0dGFyZ2V0Vmlldy5zZXRGbG9hdDMyKHBvc2l0aW9uLCB2YWx1ZSk7XG5cdFx0XHRcdFx0XHRsZXQgeFNoaWZ0ZWQ7XG5cdFx0XHRcdFx0XHRpZiAodXNlRmxvYXQzMiA8IDQgfHwgKHhTaGlmdGVkID0gdmFsdWUgKiBtdWx0MTBbKHRhcmdldFtwb3NpdGlvbl0gJiAxMjcpIDw8IDEgfCB0YXJnZXRbcG9zaXRpb24gKyAxXSA+PiA3XSkgPj4gMCA9PT0geFNoaWZ0ZWQpIHtcblx0XHRcdFx0XHRcdFx0cG9zaXRpb24gKz0gNDtcblx0XHRcdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHRcdFx0fSBlbHNlIHBvc2l0aW9uLS07XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDI1MTtcblx0XHRcdFx0XHR0YXJnZXRWaWV3LnNldEZsb2F0NjQocG9zaXRpb24sIHZhbHVlKTtcblx0XHRcdFx0XHRwb3NpdGlvbiArPSA4O1xuXHRcdFx0XHR9XG5cdFx0XHR9IGVsc2UgaWYgKHR5cGUgPT09IFwib2JqZWN0XCIpIHtcblx0XHRcdFx0aWYgKCF2YWx1ZSkgdGFyZ2V0W3Bvc2l0aW9uKytdID0gMjQ2O1xuXHRcdFx0XHRlbHNlIHtcblx0XHRcdFx0XHRpZiAocmVmZXJlbmNlTWFwKSB7XG5cdFx0XHRcdFx0XHRsZXQgcmVmZXJlZSA9IHJlZmVyZW5jZU1hcC5nZXQodmFsdWUpO1xuXHRcdFx0XHRcdFx0aWYgKHJlZmVyZWUpIHtcblx0XHRcdFx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMjE2O1xuXHRcdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAyOTtcblx0XHRcdFx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMjU7XG5cdFx0XHRcdFx0XHRcdGlmICghcmVmZXJlZS5yZWZlcmVuY2VzKSB7XG5cdFx0XHRcdFx0XHRcdFx0bGV0IGlkc1RvSW5zZXJ0ID0gcmVmZXJlbmNlTWFwLmlkc1RvSW5zZXJ0IHx8IChyZWZlcmVuY2VNYXAuaWRzVG9JbnNlcnQgPSBbXSk7XG5cdFx0XHRcdFx0XHRcdFx0cmVmZXJlZS5yZWZlcmVuY2VzID0gW107XG5cdFx0XHRcdFx0XHRcdFx0aWRzVG9JbnNlcnQucHVzaChyZWZlcmVlKTtcblx0XHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0XHRyZWZlcmVlLnJlZmVyZW5jZXMucHVzaChwb3NpdGlvbiAtIHN0YXJ0KTtcblx0XHRcdFx0XHRcdFx0cG9zaXRpb24gKz0gMjtcblx0XHRcdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHRcdFx0fSBlbHNlIHJlZmVyZW5jZU1hcC5zZXQodmFsdWUsIHsgb2Zmc2V0OiBwb3NpdGlvbiAtIHN0YXJ0IH0pO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRsZXQgY29uc3RydWN0b3IgPSB2YWx1ZS5jb25zdHJ1Y3Rvcjtcblx0XHRcdFx0XHRpZiAoY29uc3RydWN0b3IgPT09IE9iamVjdCkge1xuXHRcdFx0XHRcdFx0aWYgKHRoaXMuc2tpcEZ1bmN0aW9uID09PSB0cnVlKSB2YWx1ZSA9IE9iamVjdC5mcm9tRW50cmllcyhbLi4uT2JqZWN0LmtleXModmFsdWUpLmZpbHRlcigoeCkgPT4gdHlwZW9mIHZhbHVlW3hdICE9PSBcImZ1bmN0aW9uXCIpLm1hcCgoeCkgPT4gW3gsIHZhbHVlW3hdXSldKTtcblx0XHRcdFx0XHRcdHdyaXRlT2JqZWN0KHZhbHVlKTtcblx0XHRcdFx0XHR9IGVsc2UgaWYgKGNvbnN0cnVjdG9yID09PSBBcnJheSkge1xuXHRcdFx0XHRcdFx0bGVuZ3RoID0gdmFsdWUubGVuZ3RoO1xuXHRcdFx0XHRcdFx0aWYgKGxlbmd0aCA8IDI0KSB0YXJnZXRbcG9zaXRpb24rK10gPSAxMjggfCBsZW5ndGg7XG5cdFx0XHRcdFx0XHRlbHNlIHdyaXRlQXJyYXlIZWFkZXIobGVuZ3RoKTtcblx0XHRcdFx0XHRcdGZvciAobGV0IGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIGVuY29kZSh2YWx1ZVtpXSk7XG5cdFx0XHRcdFx0fSBlbHNlIGlmIChjb25zdHJ1Y3RvciA9PT0gTWFwKSB7XG5cdFx0XHRcdFx0XHRpZiAodGhpcy5tYXBzQXNPYmplY3RzID8gdGhpcy51c2VUYWcyNTlGb3JNYXBzICE9PSBmYWxzZSA6IHRoaXMudXNlVGFnMjU5Rm9yTWFwcykge1xuXHRcdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAyMTc7XG5cdFx0XHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDE7XG5cdFx0XHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDM7XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRsZW5ndGggPSB2YWx1ZS5zaXplO1xuXHRcdFx0XHRcdFx0aWYgKGxlbmd0aCA8IDI0KSB0YXJnZXRbcG9zaXRpb24rK10gPSAxNjAgfCBsZW5ndGg7XG5cdFx0XHRcdFx0XHRlbHNlIGlmIChsZW5ndGggPCAyNTYpIHtcblx0XHRcdFx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMTg0O1xuXHRcdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSBsZW5ndGg7XG5cdFx0XHRcdFx0XHR9IGVsc2UgaWYgKGxlbmd0aCA8IDY1NTM2KSB7XG5cdFx0XHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDE4NTtcblx0XHRcdFx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gbGVuZ3RoID4+IDg7XG5cdFx0XHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IGxlbmd0aCAmIDI1NTtcblx0XHRcdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDE4Njtcblx0XHRcdFx0XHRcdFx0dGFyZ2V0Vmlldy5zZXRVaW50MzIocG9zaXRpb24sIGxlbmd0aCk7XG5cdFx0XHRcdFx0XHRcdHBvc2l0aW9uICs9IDQ7XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRpZiAoZW5jb2Rlci5rZXlNYXApIGZvciAobGV0IFtrZXksIGVudHJ5VmFsdWVdIG9mIHZhbHVlKSB7XG5cdFx0XHRcdFx0XHRcdGVuY29kZShlbmNvZGVyLmVuY29kZUtleShrZXkpKTtcblx0XHRcdFx0XHRcdFx0ZW5jb2RlKGVudHJ5VmFsdWUpO1xuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0ZWxzZSBmb3IgKGxldCBba2V5LCBlbnRyeVZhbHVlXSBvZiB2YWx1ZSkge1xuXHRcdFx0XHRcdFx0XHRlbmNvZGUoa2V5KTtcblx0XHRcdFx0XHRcdFx0ZW5jb2RlKGVudHJ5VmFsdWUpO1xuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0XHRmb3IgKGxldCBpID0gMCwgbCA9IGV4dGVuc2lvbnMubGVuZ3RoOyBpIDwgbDsgaSsrKSB7XG5cdFx0XHRcdFx0XHRcdGxldCBleHRlbnNpb25DbGFzcyA9IGV4dGVuc2lvbkNsYXNzZXNbaV07XG5cdFx0XHRcdFx0XHRcdGlmICh2YWx1ZSBpbnN0YW5jZW9mIGV4dGVuc2lvbkNsYXNzKSB7XG5cdFx0XHRcdFx0XHRcdFx0bGV0IGV4dGVuc2lvbiA9IGV4dGVuc2lvbnNbaV07XG5cdFx0XHRcdFx0XHRcdFx0bGV0IHRhZyA9IGV4dGVuc2lvbi50YWc7XG5cdFx0XHRcdFx0XHRcdFx0aWYgKHRhZyA9PSB2b2lkIDApIHRhZyA9IGV4dGVuc2lvbi5nZXRUYWcgJiYgZXh0ZW5zaW9uLmdldFRhZy5jYWxsKHRoaXMsIHZhbHVlKTtcblx0XHRcdFx0XHRcdFx0XHRpZiAodGFnIDwgMjQpIHRhcmdldFtwb3NpdGlvbisrXSA9IDE5MiB8IHRhZztcblx0XHRcdFx0XHRcdFx0XHRlbHNlIGlmICh0YWcgPCAyNTYpIHtcblx0XHRcdFx0XHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDIxNjtcblx0XHRcdFx0XHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IHRhZztcblx0XHRcdFx0XHRcdFx0XHR9IGVsc2UgaWYgKHRhZyA8IDY1NTM2KSB7XG5cdFx0XHRcdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAyMTc7XG5cdFx0XHRcdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSB0YWcgPj4gODtcblx0XHRcdFx0XHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IHRhZyAmIDI1NTtcblx0XHRcdFx0XHRcdFx0XHR9IGVsc2UgaWYgKHRhZyA+IC0xKSB7XG5cdFx0XHRcdFx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAyMTg7XG5cdFx0XHRcdFx0XHRcdFx0XHR0YXJnZXRWaWV3LnNldFVpbnQzMihwb3NpdGlvbiwgdGFnKTtcblx0XHRcdFx0XHRcdFx0XHRcdHBvc2l0aW9uICs9IDQ7XG5cdFx0XHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0XHRcdGV4dGVuc2lvbi5lbmNvZGUuY2FsbCh0aGlzLCB2YWx1ZSwgZW5jb2RlLCBtYWtlUm9vbSk7XG5cdFx0XHRcdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRpZiAodmFsdWVbU3ltYm9sLml0ZXJhdG9yXSkge1xuXHRcdFx0XHRcdFx0XHRpZiAodGhyb3dPbkl0ZXJhYmxlKSB7XG5cdFx0XHRcdFx0XHRcdFx0bGV0IGVycm9yID0gLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkl0ZXJhYmxlIHNob3VsZCBiZSBzZXJpYWxpemVkIGFzIGl0ZXJhdG9yXCIpO1xuXHRcdFx0XHRcdFx0XHRcdGVycm9yLml0ZXJhdG9yTm90SGFuZGxlZCA9IHRydWU7XG5cdFx0XHRcdFx0XHRcdFx0dGhyb3cgZXJyb3I7XG5cdFx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMTU5O1xuXHRcdFx0XHRcdFx0XHRmb3IgKGxldCBlbnRyeSBvZiB2YWx1ZSkgZW5jb2RlKGVudHJ5KTtcblx0XHRcdFx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMjU1O1xuXHRcdFx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRpZiAodmFsdWVbU3ltYm9sLmFzeW5jSXRlcmF0b3JdIHx8IGlzQmxvYih2YWx1ZSkpIHtcblx0XHRcdFx0XHRcdFx0bGV0IGVycm9yID0gLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkl0ZXJhYmxlL2Jsb2Igc2hvdWxkIGJlIHNlcmlhbGl6ZWQgYXMgaXRlcmF0b3JcIik7XG5cdFx0XHRcdFx0XHRcdGVycm9yLml0ZXJhdG9yTm90SGFuZGxlZCA9IHRydWU7XG5cdFx0XHRcdFx0XHRcdHRocm93IGVycm9yO1xuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0aWYgKHRoaXMudXNlVG9KU09OICYmIHZhbHVlLnRvSlNPTikge1xuXHRcdFx0XHRcdFx0XHRjb25zdCBqc29uID0gdmFsdWUudG9KU09OKCk7XG5cdFx0XHRcdFx0XHRcdGlmIChqc29uICE9PSB2YWx1ZSkgcmV0dXJuIGVuY29kZShqc29uKTtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHRcdGlmIChjb25zdHJ1Y3RvciA9PT0gRGF0YVZpZXcpIHtcblx0XHRcdFx0XHRcdFx0d3JpdGVCdWZmZXIobmV3IFVpbnQ4QXJyYXkodmFsdWUuYnVmZmVyLCB2YWx1ZS5ieXRlT2Zmc2V0LCB2YWx1ZS5ieXRlTGVuZ3RoKSwgbWFrZVJvb20pO1xuXHRcdFx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHR3cml0ZU9iamVjdCh2YWx1ZSk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHR9IGVsc2UgaWYgKHR5cGUgPT09IFwiYm9vbGVhblwiKSB0YXJnZXRbcG9zaXRpb24rK10gPSB2YWx1ZSA/IDI0NSA6IDI0NDtcblx0XHRcdGVsc2UgaWYgKHR5cGUgPT09IFwiYmlnaW50XCIpIHtcblx0XHRcdFx0aWYgKHZhbHVlIDwgQmlnSW50KDEpIDw8IEJpZ0ludCg2NCkgJiYgdmFsdWUgPj0gMCkge1xuXHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDI3O1xuXHRcdFx0XHRcdHRhcmdldFZpZXcuc2V0QmlnVWludDY0KHBvc2l0aW9uLCB2YWx1ZSk7XG5cdFx0XHRcdH0gZWxzZSBpZiAodmFsdWUgPiAtKEJpZ0ludCgxKSA8PCBCaWdJbnQoNjQpKSAmJiB2YWx1ZSA8IDApIHtcblx0XHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSA1OTtcblx0XHRcdFx0XHR0YXJnZXRWaWV3LnNldEJpZ1VpbnQ2NChwb3NpdGlvbiwgLXZhbHVlIC0gQmlnSW50KDEpKTtcblx0XHRcdFx0fSBlbHNlIGlmICh0aGlzLmxhcmdlQmlnSW50VG9GbG9hdCkge1xuXHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDI1MTtcblx0XHRcdFx0XHR0YXJnZXRWaWV3LnNldEZsb2F0NjQocG9zaXRpb24sIE51bWJlcih2YWx1ZSkpO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdGlmICh2YWx1ZSA+PSBCaWdJbnQoMCkpIHRhcmdldFtwb3NpdGlvbisrXSA9IDE5NDtcblx0XHRcdFx0XHRlbHNlIHtcblx0XHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDE5NTtcblx0XHRcdFx0XHRcdHZhbHVlID0gQmlnSW50KC0xKSAtIHZhbHVlO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRsZXQgYnl0ZXMgPSBbXTtcblx0XHRcdFx0XHR3aGlsZSAodmFsdWUpIHtcblx0XHRcdFx0XHRcdGJ5dGVzLnB1c2goTnVtYmVyKHZhbHVlICYgQmlnSW50KDI1NSkpKTtcblx0XHRcdFx0XHRcdHZhbHVlID4+PSBCaWdJbnQoOCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHdyaXRlQnVmZmVyKG5ldyBVaW50OEFycmF5KGJ5dGVzLnJldmVyc2UoKSksIG1ha2VSb29tKTtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH1cblx0XHRcdFx0cG9zaXRpb24gKz0gODtcblx0XHRcdH0gZWxzZSBpZiAodHlwZSA9PT0gXCJ1bmRlZmluZWRcIikgdGFyZ2V0W3Bvc2l0aW9uKytdID0gMjQ3O1xuXHRcdFx0ZWxzZSB0aHJvdyBuZXcgRXJyb3IoXCJVbmtub3duIHR5cGU6IFwiICsgdHlwZSk7XG5cdFx0fTtcblx0XHRjb25zdCB3cml0ZU9iamVjdCA9IHRoaXMudXNlUmVjb3JkcyA9PT0gZmFsc2UgPyB0aGlzLnZhcmlhYmxlTWFwU2l6ZSA/IChvYmplY3QpID0+IHtcblx0XHRcdGxldCBrZXlzID0gT2JqZWN0LmtleXMob2JqZWN0KTtcblx0XHRcdGxldCB2YWxzID0gT2JqZWN0LnZhbHVlcyhvYmplY3QpO1xuXHRcdFx0bGV0IGxlbmd0aCA9IGtleXMubGVuZ3RoO1xuXHRcdFx0aWYgKGxlbmd0aCA8IDI0KSB0YXJnZXRbcG9zaXRpb24rK10gPSAxNjAgfCBsZW5ndGg7XG5cdFx0XHRlbHNlIGlmIChsZW5ndGggPCAyNTYpIHtcblx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMTg0O1xuXHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSBsZW5ndGg7XG5cdFx0XHR9IGVsc2UgaWYgKGxlbmd0aCA8IDY1NTM2KSB7XG5cdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDE4NTtcblx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gbGVuZ3RoID4+IDg7XG5cdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IGxlbmd0aCAmIDI1NTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDE4Njtcblx0XHRcdFx0dGFyZ2V0Vmlldy5zZXRVaW50MzIocG9zaXRpb24sIGxlbmd0aCk7XG5cdFx0XHRcdHBvc2l0aW9uICs9IDQ7XG5cdFx0XHR9XG5cdFx0XHRpZiAoZW5jb2Rlci5rZXlNYXApIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcblx0XHRcdFx0ZW5jb2RlKGVuY29kZXIuZW5jb2RlS2V5KGtleXNbaV0pKTtcblx0XHRcdFx0ZW5jb2RlKHZhbHNbaV0pO1xuXHRcdFx0fVxuXHRcdFx0ZWxzZSBmb3IgKGxldCBpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG5cdFx0XHRcdGVuY29kZShrZXlzW2ldKTtcblx0XHRcdFx0ZW5jb2RlKHZhbHNbaV0pO1xuXHRcdFx0fVxuXHRcdH0gOiAob2JqZWN0KSA9PiB7XG5cdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAxODU7XG5cdFx0XHRsZXQgb2JqZWN0T2Zmc2V0ID0gcG9zaXRpb24gLSBzdGFydDtcblx0XHRcdHBvc2l0aW9uICs9IDI7XG5cdFx0XHRsZXQgc2l6ZSA9IDA7XG5cdFx0XHRpZiAoZW5jb2Rlci5rZXlNYXApIHtcblx0XHRcdFx0Zm9yIChsZXQga2V5IGluIG9iamVjdCkgaWYgKHR5cGVvZiBvYmplY3QuaGFzT3duUHJvcGVydHkgIT09IFwiZnVuY3Rpb25cIiB8fCBvYmplY3QuaGFzT3duUHJvcGVydHkoa2V5KSkge1xuXHRcdFx0XHRcdGVuY29kZShlbmNvZGVyLmVuY29kZUtleShrZXkpKTtcblx0XHRcdFx0XHRlbmNvZGUob2JqZWN0W2tleV0pO1xuXHRcdFx0XHRcdHNpemUrKztcblx0XHRcdFx0fVxuXHRcdFx0fSBlbHNlIGZvciAobGV0IGtleSBpbiBvYmplY3QpIGlmICh0eXBlb2Ygb2JqZWN0Lmhhc093blByb3BlcnR5ICE9PSBcImZ1bmN0aW9uXCIgfHwgb2JqZWN0Lmhhc093blByb3BlcnR5KGtleSkpIHtcblx0XHRcdFx0ZW5jb2RlKGtleSk7XG5cdFx0XHRcdGVuY29kZShvYmplY3Rba2V5XSk7XG5cdFx0XHRcdHNpemUrKztcblx0XHRcdH1cblx0XHRcdGlmIChzaXplIDwgNjU1MzYpIHtcblx0XHRcdFx0dGFyZ2V0W29iamVjdE9mZnNldCsrICsgc3RhcnRdID0gc2l6ZSA+PiA4O1xuXHRcdFx0XHR0YXJnZXRbb2JqZWN0T2Zmc2V0ICsgc3RhcnRdID0gc2l6ZSAmIDI1NTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGlmIChwb3NpdGlvbiArIDIgPiBzYWZlRW5kKSBtYWtlUm9vbShwb3NpdGlvbiArIDIpO1xuXHRcdFx0XHRsZXQgaGVhZGVyUG9zaXRpb24gPSBvYmplY3RPZmZzZXQgKyBzdGFydDtcblx0XHRcdFx0dGFyZ2V0LmNvcHlXaXRoaW4oaGVhZGVyUG9zaXRpb24gKyA0LCBoZWFkZXJQb3NpdGlvbiArIDIsIHBvc2l0aW9uKTtcblx0XHRcdFx0cG9zaXRpb24gKz0gMjtcblx0XHRcdFx0dGFyZ2V0W2hlYWRlclBvc2l0aW9uIC0gMV0gPSAxODY7XG5cdFx0XHRcdHRhcmdldFZpZXcuc2V0VWludDMyKGhlYWRlclBvc2l0aW9uLCBzaXplKTtcblx0XHRcdH1cblx0XHR9IDogKG9iamVjdCwgc2tpcFZhbHVlcykgPT4ge1xuXHRcdFx0bGV0IG5leHRUcmFuc2l0aW9uLCB0cmFuc2l0aW9uID0gc3RydWN0dXJlcy50cmFuc2l0aW9ucyB8fCAoc3RydWN0dXJlcy50cmFuc2l0aW9ucyA9IE9iamVjdC5jcmVhdGUobnVsbCkpO1xuXHRcdFx0bGV0IG5ld1RyYW5zaXRpb25zID0gMDtcblx0XHRcdGxldCBsZW5ndGggPSAwO1xuXHRcdFx0bGV0IHBhcmVudFJlY29yZElkO1xuXHRcdFx0bGV0IGtleXM7XG5cdFx0XHRpZiAodGhpcy5rZXlNYXApIHtcblx0XHRcdFx0a2V5cyA9IE9iamVjdC5rZXlzKG9iamVjdCkubWFwKChrKSA9PiB0aGlzLmVuY29kZUtleShrKSk7XG5cdFx0XHRcdGxlbmd0aCA9IGtleXMubGVuZ3RoO1xuXHRcdFx0XHRmb3IgKGxldCBpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG5cdFx0XHRcdFx0bGV0IGtleSA9IGtleXNbaV07XG5cdFx0XHRcdFx0bmV4dFRyYW5zaXRpb24gPSB0cmFuc2l0aW9uW2tleV07XG5cdFx0XHRcdFx0aWYgKCFuZXh0VHJhbnNpdGlvbikge1xuXHRcdFx0XHRcdFx0bmV4dFRyYW5zaXRpb24gPSB0cmFuc2l0aW9uW2tleV0gPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXHRcdFx0XHRcdFx0bmV3VHJhbnNpdGlvbnMrKztcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0dHJhbnNpdGlvbiA9IG5leHRUcmFuc2l0aW9uO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGVsc2UgZm9yIChsZXQga2V5IGluIG9iamVjdCkgaWYgKHR5cGVvZiBvYmplY3QuaGFzT3duUHJvcGVydHkgIT09IFwiZnVuY3Rpb25cIiB8fCBvYmplY3QuaGFzT3duUHJvcGVydHkoa2V5KSkge1xuXHRcdFx0XHRuZXh0VHJhbnNpdGlvbiA9IHRyYW5zaXRpb25ba2V5XTtcblx0XHRcdFx0aWYgKCFuZXh0VHJhbnNpdGlvbikge1xuXHRcdFx0XHRcdGlmICh0cmFuc2l0aW9uW1JFQ09SRF9TWU1CT0xdICYgMTA0ODU3NikgcGFyZW50UmVjb3JkSWQgPSB0cmFuc2l0aW9uW1JFQ09SRF9TWU1CT0xdICYgNjU1MzU7XG5cdFx0XHRcdFx0bmV4dFRyYW5zaXRpb24gPSB0cmFuc2l0aW9uW2tleV0gPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXHRcdFx0XHRcdG5ld1RyYW5zaXRpb25zKys7XG5cdFx0XHRcdH1cblx0XHRcdFx0dHJhbnNpdGlvbiA9IG5leHRUcmFuc2l0aW9uO1xuXHRcdFx0XHRsZW5ndGgrKztcblx0XHRcdH1cblx0XHRcdGxldCByZWNvcmRJZCA9IHRyYW5zaXRpb25bUkVDT1JEX1NZTUJPTF07XG5cdFx0XHRpZiAocmVjb3JkSWQgIT09IHZvaWQgMCkge1xuXHRcdFx0XHRyZWNvcmRJZCAmPSA2NTUzNTtcblx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMjE3O1xuXHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSByZWNvcmRJZCA+PiA4IHwgMjI0O1xuXHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSByZWNvcmRJZCAmIDI1NTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGlmICgha2V5cykga2V5cyA9IHRyYW5zaXRpb24uX19rZXlzX18gfHwgKHRyYW5zaXRpb24uX19rZXlzX18gPSBPYmplY3Qua2V5cyhvYmplY3QpKTtcblx0XHRcdFx0aWYgKHBhcmVudFJlY29yZElkID09PSB2b2lkIDApIHtcblx0XHRcdFx0XHRyZWNvcmRJZCA9IHN0cnVjdHVyZXMubmV4dElkKys7XG5cdFx0XHRcdFx0aWYgKCFyZWNvcmRJZCkge1xuXHRcdFx0XHRcdFx0cmVjb3JkSWQgPSAwO1xuXHRcdFx0XHRcdFx0c3RydWN0dXJlcy5uZXh0SWQgPSAxO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRpZiAocmVjb3JkSWQgPj0gTUFYX1NUUlVDVFVSRVMpIHN0cnVjdHVyZXMubmV4dElkID0gKHJlY29yZElkID0gbWF4U2hhcmVkU3RydWN0dXJlcykgKyAxO1xuXHRcdFx0XHR9IGVsc2UgcmVjb3JkSWQgPSBwYXJlbnRSZWNvcmRJZDtcblx0XHRcdFx0c3RydWN0dXJlc1tyZWNvcmRJZF0gPSBrZXlzO1xuXHRcdFx0XHRpZiAocmVjb3JkSWQgPCBtYXhTaGFyZWRTdHJ1Y3R1cmVzKSB7XG5cdFx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMjE3O1xuXHRcdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IHJlY29yZElkID4+IDggfCAyMjQ7XG5cdFx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gcmVjb3JkSWQgJiAyNTU7XG5cdFx0XHRcdFx0dHJhbnNpdGlvbiA9IHN0cnVjdHVyZXMudHJhbnNpdGlvbnM7XG5cdFx0XHRcdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuXHRcdFx0XHRcdFx0aWYgKHRyYW5zaXRpb25bUkVDT1JEX1NZTUJPTF0gPT09IHZvaWQgMCB8fCB0cmFuc2l0aW9uW1JFQ09SRF9TWU1CT0xdICYgMTA0ODU3NikgdHJhbnNpdGlvbltSRUNPUkRfU1lNQk9MXSA9IHJlY29yZElkO1xuXHRcdFx0XHRcdFx0dHJhbnNpdGlvbiA9IHRyYW5zaXRpb25ba2V5c1tpXV07XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHRyYW5zaXRpb25bUkVDT1JEX1NZTUJPTF0gPSByZWNvcmRJZCB8IDEwNDg1NzY7XG5cdFx0XHRcdFx0aGFzU2hhcmVkVXBkYXRlID0gdHJ1ZTtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHR0cmFuc2l0aW9uW1JFQ09SRF9TWU1CT0xdID0gcmVjb3JkSWQ7XG5cdFx0XHRcdFx0dGFyZ2V0Vmlldy5zZXRVaW50MzIocG9zaXRpb24sIDM2NTUzMzU2ODApO1xuXHRcdFx0XHRcdHBvc2l0aW9uICs9IDM7XG5cdFx0XHRcdFx0aWYgKG5ld1RyYW5zaXRpb25zKSB0cmFuc2l0aW9uc0NvdW50ICs9IHNlcmlhbGl6YXRpb25zU2luY2VUcmFuc2l0aW9uUmVidWlsZCAqIG5ld1RyYW5zaXRpb25zO1xuXHRcdFx0XHRcdGlmIChyZWNvcmRJZHNUb1JlbW92ZS5sZW5ndGggPj0gTUFYX1NUUlVDVFVSRVMgLSBtYXhTaGFyZWRTdHJ1Y3R1cmVzKSByZWNvcmRJZHNUb1JlbW92ZS5zaGlmdCgpW1JFQ09SRF9TWU1CT0xdID0gdm9pZCAwO1xuXHRcdFx0XHRcdHJlY29yZElkc1RvUmVtb3ZlLnB1c2godHJhbnNpdGlvbik7XG5cdFx0XHRcdFx0d3JpdGVBcnJheUhlYWRlcihsZW5ndGggKyAyKTtcblx0XHRcdFx0XHRlbmNvZGUoNTczNDQgKyByZWNvcmRJZCk7XG5cdFx0XHRcdFx0ZW5jb2RlKGtleXMpO1xuXHRcdFx0XHRcdGlmIChza2lwVmFsdWVzKSByZXR1cm47XG5cdFx0XHRcdFx0Zm9yIChsZXQga2V5IGluIG9iamVjdCkgaWYgKHR5cGVvZiBvYmplY3QuaGFzT3duUHJvcGVydHkgIT09IFwiZnVuY3Rpb25cIiB8fCBvYmplY3QuaGFzT3duUHJvcGVydHkoa2V5KSkgZW5jb2RlKG9iamVjdFtrZXldKTtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdGlmIChsZW5ndGggPCAyNCkgdGFyZ2V0W3Bvc2l0aW9uKytdID0gMTI4IHwgbGVuZ3RoO1xuXHRcdFx0ZWxzZSB3cml0ZUFycmF5SGVhZGVyKGxlbmd0aCk7XG5cdFx0XHRpZiAoc2tpcFZhbHVlcykgcmV0dXJuO1xuXHRcdFx0Zm9yIChsZXQga2V5IGluIG9iamVjdCkgaWYgKHR5cGVvZiBvYmplY3QuaGFzT3duUHJvcGVydHkgIT09IFwiZnVuY3Rpb25cIiB8fCBvYmplY3QuaGFzT3duUHJvcGVydHkoa2V5KSkgZW5jb2RlKG9iamVjdFtrZXldKTtcblx0XHR9O1xuXHRcdGNvbnN0IG1ha2VSb29tID0gKGVuZCkgPT4ge1xuXHRcdFx0bGV0IG5ld1NpemU7XG5cdFx0XHRpZiAoZW5kID4gMTY3NzcyMTYpIHtcblx0XHRcdFx0aWYgKGVuZCAtIHN0YXJ0ID4gTUFYX0JVRkZFUl9TSVpFKSB0aHJvdyBuZXcgRXJyb3IoXCJFbmNvZGVkIGJ1ZmZlciB3b3VsZCBiZSBsYXJnZXIgdGhhbiBtYXhpbXVtIGJ1ZmZlciBzaXplXCIpO1xuXHRcdFx0XHRuZXdTaXplID0gTWF0aC5taW4oTUFYX0JVRkZFUl9TSVpFLCBNYXRoLnJvdW5kKE1hdGgubWF4KChlbmQgLSBzdGFydCkgKiAoZW5kID4gNjcxMDg4NjQgPyAxLjI1IDogMiksIDQxOTQzMDQpIC8gNDA5NikgKiA0MDk2KTtcblx0XHRcdH0gZWxzZSBuZXdTaXplID0gKE1hdGgubWF4KGVuZCAtIHN0YXJ0IDw8IDIsIHRhcmdldC5sZW5ndGggLSAxKSA+PiAxMikgKyAxIDw8IDEyO1xuXHRcdFx0bGV0IG5ld0J1ZmZlciA9IG5ldyBCeXRlQXJyYXlBbGxvY2F0ZShuZXdTaXplKTtcblx0XHRcdHRhcmdldFZpZXcgPSBuZXcgRGF0YVZpZXcobmV3QnVmZmVyLmJ1ZmZlciwgMCwgbmV3U2l6ZSk7XG5cdFx0XHRpZiAodGFyZ2V0LmNvcHkpIHRhcmdldC5jb3B5KG5ld0J1ZmZlciwgMCwgc3RhcnQsIGVuZCk7XG5cdFx0XHRlbHNlIG5ld0J1ZmZlci5zZXQodGFyZ2V0LnNsaWNlKHN0YXJ0LCBlbmQpKTtcblx0XHRcdHBvc2l0aW9uIC09IHN0YXJ0O1xuXHRcdFx0c3RhcnQgPSAwO1xuXHRcdFx0c2FmZUVuZCA9IG5ld0J1ZmZlci5sZW5ndGggLSAxMDtcblx0XHRcdHJldHVybiB0YXJnZXQgPSBuZXdCdWZmZXI7XG5cdFx0fTtcblx0XHRsZXQgY2h1bmtUaHJlc2hvbGQgPSAxMDA7XG5cdFx0bGV0IGNvbnRpbnVlZENodW5rVGhyZXNob2xkID0gMWUzO1xuXHRcdHRoaXMuZW5jb2RlQXNJdGVyYWJsZSA9IGZ1bmN0aW9uKHZhbHVlLCBvcHRpb25zKSB7XG5cdFx0XHRyZXR1cm4gc3RhcnRFbmNvZGluZyh2YWx1ZSwgb3B0aW9ucywgZW5jb2RlT2JqZWN0QXNJdGVyYWJsZSk7XG5cdFx0fTtcblx0XHR0aGlzLmVuY29kZUFzQXN5bmNJdGVyYWJsZSA9IGZ1bmN0aW9uKHZhbHVlLCBvcHRpb25zKSB7XG5cdFx0XHRyZXR1cm4gc3RhcnRFbmNvZGluZyh2YWx1ZSwgb3B0aW9ucywgZW5jb2RlT2JqZWN0QXNBc3luY0l0ZXJhYmxlKTtcblx0XHR9O1xuXHRcdGZ1bmN0aW9uKiBlbmNvZGVPYmplY3RBc0l0ZXJhYmxlKG9iamVjdCwgaXRlcmF0ZVByb3BlcnRpZXMsIGZpbmFsSXRlcmFibGUpIHtcblx0XHRcdGxldCBjb25zdHJ1Y3RvciA9IG9iamVjdC5jb25zdHJ1Y3Rvcjtcblx0XHRcdGlmIChjb25zdHJ1Y3RvciA9PT0gT2JqZWN0KSB7XG5cdFx0XHRcdGxldCB1c2VSZWNvcmRzID0gZW5jb2Rlci51c2VSZWNvcmRzICE9PSBmYWxzZTtcblx0XHRcdFx0aWYgKHVzZVJlY29yZHMpIHdyaXRlT2JqZWN0KG9iamVjdCwgdHJ1ZSk7XG5cdFx0XHRcdGVsc2Ugd3JpdGVFbnRpdHlMZW5ndGgoT2JqZWN0LmtleXMob2JqZWN0KS5sZW5ndGgsIDE2MCk7XG5cdFx0XHRcdGZvciAobGV0IGtleSBpbiBvYmplY3QpIHtcblx0XHRcdFx0XHRsZXQgdmFsdWUgPSBvYmplY3Rba2V5XTtcblx0XHRcdFx0XHRpZiAoIXVzZVJlY29yZHMpIGVuY29kZShrZXkpO1xuXHRcdFx0XHRcdGlmICh2YWx1ZSAmJiB0eXBlb2YgdmFsdWUgPT09IFwib2JqZWN0XCIpIHtcblx0XHRcdFx0XHRcdGlmIChpdGVyYXRlUHJvcGVydGllc1trZXldKSB5aWVsZCogZW5jb2RlT2JqZWN0QXNJdGVyYWJsZSh2YWx1ZSwgaXRlcmF0ZVByb3BlcnRpZXNba2V5XSk7XG5cdFx0XHRcdFx0XHRlbHNlIHlpZWxkKiB0cnlFbmNvZGUodmFsdWUsIGl0ZXJhdGVQcm9wZXJ0aWVzLCBrZXkpO1xuXHRcdFx0XHRcdH0gZWxzZSBlbmNvZGUodmFsdWUpO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGVsc2UgaWYgKGNvbnN0cnVjdG9yID09PSBBcnJheSkge1xuXHRcdFx0XHRsZXQgbGVuZ3RoID0gb2JqZWN0Lmxlbmd0aDtcblx0XHRcdFx0d3JpdGVBcnJheUhlYWRlcihsZW5ndGgpO1xuXHRcdFx0XHRmb3IgKGxldCBpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG5cdFx0XHRcdFx0bGV0IHZhbHVlID0gb2JqZWN0W2ldO1xuXHRcdFx0XHRcdGlmICh2YWx1ZSAmJiAodHlwZW9mIHZhbHVlID09PSBcIm9iamVjdFwiIHx8IHBvc2l0aW9uIC0gc3RhcnQgPiBjaHVua1RocmVzaG9sZCkpIHtcblx0XHRcdFx0XHRcdGlmIChpdGVyYXRlUHJvcGVydGllcy5lbGVtZW50KSB5aWVsZCogZW5jb2RlT2JqZWN0QXNJdGVyYWJsZSh2YWx1ZSwgaXRlcmF0ZVByb3BlcnRpZXMuZWxlbWVudCk7XG5cdFx0XHRcdFx0XHRlbHNlIHlpZWxkKiB0cnlFbmNvZGUodmFsdWUsIGl0ZXJhdGVQcm9wZXJ0aWVzLCBcImVsZW1lbnRcIik7XG5cdFx0XHRcdFx0fSBlbHNlIGVuY29kZSh2YWx1ZSk7XG5cdFx0XHRcdH1cblx0XHRcdH0gZWxzZSBpZiAob2JqZWN0W1N5bWJvbC5pdGVyYXRvcl0gJiYgIW9iamVjdC5idWZmZXIpIHtcblx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMTU5O1xuXHRcdFx0XHRmb3IgKGxldCB2YWx1ZSBvZiBvYmplY3QpIGlmICh2YWx1ZSAmJiAodHlwZW9mIHZhbHVlID09PSBcIm9iamVjdFwiIHx8IHBvc2l0aW9uIC0gc3RhcnQgPiBjaHVua1RocmVzaG9sZCkpIHtcblx0XHRcdFx0XHRpZiAoaXRlcmF0ZVByb3BlcnRpZXMuZWxlbWVudCkgeWllbGQqIGVuY29kZU9iamVjdEFzSXRlcmFibGUodmFsdWUsIGl0ZXJhdGVQcm9wZXJ0aWVzLmVsZW1lbnQpO1xuXHRcdFx0XHRcdGVsc2UgeWllbGQqIHRyeUVuY29kZSh2YWx1ZSwgaXRlcmF0ZVByb3BlcnRpZXMsIFwiZWxlbWVudFwiKTtcblx0XHRcdFx0fSBlbHNlIGVuY29kZSh2YWx1ZSk7XG5cdFx0XHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDI1NTtcblx0XHRcdH0gZWxzZSBpZiAoaXNCbG9iKG9iamVjdCkpIHtcblx0XHRcdFx0d3JpdGVFbnRpdHlMZW5ndGgob2JqZWN0LnNpemUsIDY0KTtcblx0XHRcdFx0eWllbGQgdGFyZ2V0LnN1YmFycmF5KHN0YXJ0LCBwb3NpdGlvbik7XG5cdFx0XHRcdHlpZWxkIG9iamVjdDtcblx0XHRcdFx0cmVzdGFydEVuY29kaW5nKCk7XG5cdFx0XHR9IGVsc2UgaWYgKG9iamVjdFtTeW1ib2wuYXN5bmNJdGVyYXRvcl0pIHtcblx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMTU5O1xuXHRcdFx0XHR5aWVsZCB0YXJnZXQuc3ViYXJyYXkoc3RhcnQsIHBvc2l0aW9uKTtcblx0XHRcdFx0eWllbGQgb2JqZWN0O1xuXHRcdFx0XHRyZXN0YXJ0RW5jb2RpbmcoKTtcblx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMjU1O1xuXHRcdFx0fSBlbHNlIGVuY29kZShvYmplY3QpO1xuXHRcdFx0aWYgKGZpbmFsSXRlcmFibGUgJiYgcG9zaXRpb24gPiBzdGFydCkgeWllbGQgdGFyZ2V0LnN1YmFycmF5KHN0YXJ0LCBwb3NpdGlvbik7XG5cdFx0XHRlbHNlIGlmIChwb3NpdGlvbiAtIHN0YXJ0ID4gY2h1bmtUaHJlc2hvbGQpIHtcblx0XHRcdFx0eWllbGQgdGFyZ2V0LnN1YmFycmF5KHN0YXJ0LCBwb3NpdGlvbik7XG5cdFx0XHRcdHJlc3RhcnRFbmNvZGluZygpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRmdW5jdGlvbiogdHJ5RW5jb2RlKHZhbHVlLCBpdGVyYXRlUHJvcGVydGllcywga2V5KSB7XG5cdFx0XHRsZXQgcmVzdGFydCA9IHBvc2l0aW9uIC0gc3RhcnQ7XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRlbmNvZGUodmFsdWUpO1xuXHRcdFx0XHRpZiAocG9zaXRpb24gLSBzdGFydCA+IGNodW5rVGhyZXNob2xkKSB7XG5cdFx0XHRcdFx0eWllbGQgdGFyZ2V0LnN1YmFycmF5KHN0YXJ0LCBwb3NpdGlvbik7XG5cdFx0XHRcdFx0cmVzdGFydEVuY29kaW5nKCk7XG5cdFx0XHRcdH1cblx0XHRcdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0XHRcdGlmIChlcnJvci5pdGVyYXRvck5vdEhhbmRsZWQpIHtcblx0XHRcdFx0XHRpdGVyYXRlUHJvcGVydGllc1trZXldID0ge307XG5cdFx0XHRcdFx0cG9zaXRpb24gPSBzdGFydCArIHJlc3RhcnQ7XG5cdFx0XHRcdFx0eWllbGQqIGVuY29kZU9iamVjdEFzSXRlcmFibGUuY2FsbCh0aGlzLCB2YWx1ZSwgaXRlcmF0ZVByb3BlcnRpZXNba2V5XSk7XG5cdFx0XHRcdH0gZWxzZSB0aHJvdyBlcnJvcjtcblx0XHRcdH1cblx0XHR9XG5cdFx0ZnVuY3Rpb24gcmVzdGFydEVuY29kaW5nKCkge1xuXHRcdFx0Y2h1bmtUaHJlc2hvbGQgPSBjb250aW51ZWRDaHVua1RocmVzaG9sZDtcblx0XHRcdGVuY29kZXIuZW5jb2RlKG51bGwsIFRIUk9XX09OX0lURVJBQkxFKTtcblx0XHR9XG5cdFx0ZnVuY3Rpb24gc3RhcnRFbmNvZGluZyh2YWx1ZSwgb3B0aW9ucywgZW5jb2RlSXRlcmFibGUpIHtcblx0XHRcdGlmIChvcHRpb25zICYmIG9wdGlvbnMuY2h1bmtUaHJlc2hvbGQpIGNodW5rVGhyZXNob2xkID0gY29udGludWVkQ2h1bmtUaHJlc2hvbGQgPSBvcHRpb25zLmNodW5rVGhyZXNob2xkO1xuXHRcdFx0ZWxzZSBjaHVua1RocmVzaG9sZCA9IDEwMDtcblx0XHRcdGlmICh2YWx1ZSAmJiB0eXBlb2YgdmFsdWUgPT09IFwib2JqZWN0XCIpIHtcblx0XHRcdFx0ZW5jb2Rlci5lbmNvZGUobnVsbCwgVEhST1dfT05fSVRFUkFCTEUpO1xuXHRcdFx0XHRyZXR1cm4gZW5jb2RlSXRlcmFibGUodmFsdWUsIGVuY29kZXIuaXRlcmF0ZVByb3BlcnRpZXMgfHwgKGVuY29kZXIuaXRlcmF0ZVByb3BlcnRpZXMgPSB7fSksIHRydWUpO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIFtlbmNvZGVyLmVuY29kZSh2YWx1ZSldO1xuXHRcdH1cblx0XHRhc3luYyBmdW5jdGlvbiogZW5jb2RlT2JqZWN0QXNBc3luY0l0ZXJhYmxlKHZhbHVlLCBpdGVyYXRlUHJvcGVydGllcykge1xuXHRcdFx0Zm9yIChsZXQgZW5jb2RlZFZhbHVlIG9mIGVuY29kZU9iamVjdEFzSXRlcmFibGUodmFsdWUsIGl0ZXJhdGVQcm9wZXJ0aWVzLCB0cnVlKSkge1xuXHRcdFx0XHRsZXQgY29uc3RydWN0b3IgPSBlbmNvZGVkVmFsdWUuY29uc3RydWN0b3I7XG5cdFx0XHRcdGlmIChjb25zdHJ1Y3RvciA9PT0gQnl0ZUFycmF5IHx8IGNvbnN0cnVjdG9yID09PSBVaW50OEFycmF5KSB5aWVsZCBlbmNvZGVkVmFsdWU7XG5cdFx0XHRcdGVsc2UgaWYgKGlzQmxvYihlbmNvZGVkVmFsdWUpKSB7XG5cdFx0XHRcdFx0bGV0IHJlYWRlciA9IGVuY29kZWRWYWx1ZS5zdHJlYW0oKS5nZXRSZWFkZXIoKTtcblx0XHRcdFx0XHRsZXQgbmV4dDtcblx0XHRcdFx0XHR3aGlsZSAoIShuZXh0ID0gYXdhaXQgcmVhZGVyLnJlYWQoKSkuZG9uZSkgeWllbGQgbmV4dC52YWx1ZTtcblx0XHRcdFx0fSBlbHNlIGlmIChlbmNvZGVkVmFsdWVbU3ltYm9sLmFzeW5jSXRlcmF0b3JdKSBmb3IgYXdhaXQgKGxldCBhc3luY1ZhbHVlIG9mIGVuY29kZWRWYWx1ZSkge1xuXHRcdFx0XHRcdHJlc3RhcnRFbmNvZGluZygpO1xuXHRcdFx0XHRcdGlmIChhc3luY1ZhbHVlKSB5aWVsZCogZW5jb2RlT2JqZWN0QXNBc3luY0l0ZXJhYmxlKGFzeW5jVmFsdWUsIGl0ZXJhdGVQcm9wZXJ0aWVzLmFzeW5jIHx8IChpdGVyYXRlUHJvcGVydGllcy5hc3luYyA9IHt9KSk7XG5cdFx0XHRcdFx0ZWxzZSB5aWVsZCBlbmNvZGVyLmVuY29kZShhc3luY1ZhbHVlKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRlbHNlIHlpZWxkIGVuY29kZWRWYWx1ZTtcblx0XHRcdH1cblx0XHR9XG5cdH1cblx0dXNlQnVmZmVyKGJ1ZmZlcikge1xuXHRcdHRhcmdldCA9IGJ1ZmZlcjtcblx0XHR0YXJnZXRWaWV3ID0gbmV3IERhdGFWaWV3KHRhcmdldC5idWZmZXIsIHRhcmdldC5ieXRlT2Zmc2V0LCB0YXJnZXQuYnl0ZUxlbmd0aCk7XG5cdFx0cG9zaXRpb24gPSAwO1xuXHR9XG5cdGNsZWFyU2hhcmVkRGF0YSgpIHtcblx0XHRpZiAodGhpcy5zdHJ1Y3R1cmVzKSB0aGlzLnN0cnVjdHVyZXMgPSBbXTtcblx0XHRpZiAodGhpcy5zaGFyZWRWYWx1ZXMpIHRoaXMuc2hhcmVkVmFsdWVzID0gdm9pZCAwO1xuXHR9XG5cdHVwZGF0ZVNoYXJlZERhdGEoKSB7XG5cdFx0bGV0IGxhc3RWZXJzaW9uID0gdGhpcy5zaGFyZWRWZXJzaW9uIHx8IDA7XG5cdFx0dGhpcy5zaGFyZWRWZXJzaW9uID0gbGFzdFZlcnNpb24gKyAxO1xuXHRcdGxldCBzdHJ1Y3R1cmVzQ29weSA9IHRoaXMuc3RydWN0dXJlcy5zbGljZSgwKTtcblx0XHRsZXQgc2hhcmVkRGF0YSA9IG5ldyBTaGFyZWREYXRhKHN0cnVjdHVyZXNDb3B5LCB0aGlzLnNoYXJlZFZhbHVlcywgdGhpcy5zaGFyZWRWZXJzaW9uKTtcblx0XHRsZXQgc2F2ZVJlc3VsdHMgPSB0aGlzLnNhdmVTaGFyZWQoc2hhcmVkRGF0YSwgKGV4aXN0aW5nU2hhcmVkKSA9PiAoZXhpc3RpbmdTaGFyZWQgJiYgZXhpc3RpbmdTaGFyZWQudmVyc2lvbiB8fCAwKSA9PSBsYXN0VmVyc2lvbik7XG5cdFx0aWYgKHNhdmVSZXN1bHRzID09PSBmYWxzZSkge1xuXHRcdFx0c2hhcmVkRGF0YSA9IHRoaXMuZ2V0U2hhcmVkKCkgfHwge307XG5cdFx0XHR0aGlzLnN0cnVjdHVyZXMgPSBzaGFyZWREYXRhLnN0cnVjdHVyZXMgfHwgW107XG5cdFx0XHR0aGlzLnNoYXJlZFZhbHVlcyA9IHNoYXJlZERhdGEucGFja2VkVmFsdWVzO1xuXHRcdFx0dGhpcy5zaGFyZWRWZXJzaW9uID0gc2hhcmVkRGF0YS52ZXJzaW9uO1xuXHRcdFx0dGhpcy5zdHJ1Y3R1cmVzLm5leHRJZCA9IHRoaXMuc3RydWN0dXJlcy5sZW5ndGg7XG5cdFx0fSBlbHNlIHN0cnVjdHVyZXNDb3B5LmZvckVhY2goKHN0cnVjdHVyZSwgaSkgPT4gdGhpcy5zdHJ1Y3R1cmVzW2ldID0gc3RydWN0dXJlKTtcblx0XHRyZXR1cm4gc2F2ZVJlc3VsdHM7XG5cdH1cbn07XG5mdW5jdGlvbiB3cml0ZUVudGl0eUxlbmd0aChsZW5ndGgsIG1ham9yVmFsdWUpIHtcblx0aWYgKGxlbmd0aCA8IDI0KSB0YXJnZXRbcG9zaXRpb24rK10gPSBtYWpvclZhbHVlIHwgbGVuZ3RoO1xuXHRlbHNlIGlmIChsZW5ndGggPCAyNTYpIHtcblx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSBtYWpvclZhbHVlIHwgMjQ7XG5cdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gbGVuZ3RoO1xuXHR9IGVsc2UgaWYgKGxlbmd0aCA8IDY1NTM2KSB7XG5cdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gbWFqb3JWYWx1ZSB8IDI1O1xuXHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IGxlbmd0aCA+PiA4O1xuXHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IGxlbmd0aCAmIDI1NTtcblx0fSBlbHNlIHtcblx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSBtYWpvclZhbHVlIHwgMjY7XG5cdFx0dGFyZ2V0Vmlldy5zZXRVaW50MzIocG9zaXRpb24sIGxlbmd0aCk7XG5cdFx0cG9zaXRpb24gKz0gNDtcblx0fVxufVxudmFyIFNoYXJlZERhdGEgPSBjbGFzcyB7XG5cdGNvbnN0cnVjdG9yKHN0cnVjdHVyZXMsIHZhbHVlcywgdmVyc2lvbikge1xuXHRcdHRoaXMuc3RydWN0dXJlcyA9IHN0cnVjdHVyZXM7XG5cdFx0dGhpcy5wYWNrZWRWYWx1ZXMgPSB2YWx1ZXM7XG5cdFx0dGhpcy52ZXJzaW9uID0gdmVyc2lvbjtcblx0fVxufTtcbmZ1bmN0aW9uIHdyaXRlQXJyYXlIZWFkZXIobGVuZ3RoKSB7XG5cdGlmIChsZW5ndGggPCAyNCkgdGFyZ2V0W3Bvc2l0aW9uKytdID0gMTI4IHwgbGVuZ3RoO1xuXHRlbHNlIGlmIChsZW5ndGggPCAyNTYpIHtcblx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAxNTI7XG5cdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gbGVuZ3RoO1xuXHR9IGVsc2UgaWYgKGxlbmd0aCA8IDY1NTM2KSB7XG5cdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMTUzO1xuXHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IGxlbmd0aCA+PiA4O1xuXHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IGxlbmd0aCAmIDI1NTtcblx0fSBlbHNlIHtcblx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAxNTQ7XG5cdFx0dGFyZ2V0Vmlldy5zZXRVaW50MzIocG9zaXRpb24sIGxlbmd0aCk7XG5cdFx0cG9zaXRpb24gKz0gNDtcblx0fVxufVxudmFyIEJsb2JDb25zdHJ1Y3RvciA9IHR5cGVvZiBCbG9iID09PSBcInVuZGVmaW5lZFwiID8gZnVuY3Rpb24oKSB7fSA6IEJsb2I7XG5mdW5jdGlvbiBpc0Jsb2Iob2JqZWN0KSB7XG5cdGlmIChvYmplY3QgaW5zdGFuY2VvZiBCbG9iQ29uc3RydWN0b3IpIHJldHVybiB0cnVlO1xuXHRsZXQgdGFnID0gb2JqZWN0W1N5bWJvbC50b1N0cmluZ1RhZ107XG5cdHJldHVybiB0YWcgPT09IFwiQmxvYlwiIHx8IHRhZyA9PT0gXCJGaWxlXCI7XG59XG5mdW5jdGlvbiBmaW5kUmVwZXRpdGl2ZVN0cmluZ3ModmFsdWUsIHBhY2tlZFZhbHVlcykge1xuXHRzd2l0Y2ggKHR5cGVvZiB2YWx1ZSkge1xuXHRcdGNhc2UgXCJzdHJpbmdcIjpcblx0XHRcdGlmICh2YWx1ZS5sZW5ndGggPiAzKSB7XG5cdFx0XHRcdGlmIChwYWNrZWRWYWx1ZXMub2JqZWN0TWFwW3ZhbHVlXSA+IC0xIHx8IHBhY2tlZFZhbHVlcy52YWx1ZXMubGVuZ3RoID49IHBhY2tlZFZhbHVlcy5tYXhWYWx1ZXMpIHJldHVybjtcblx0XHRcdFx0bGV0IHBhY2tlZFN0YXR1cyA9IHBhY2tlZFZhbHVlcy5nZXQodmFsdWUpO1xuXHRcdFx0XHRpZiAocGFja2VkU3RhdHVzKSB7XG5cdFx0XHRcdFx0aWYgKCsrcGFja2VkU3RhdHVzLmNvdW50ID09IDIpIHBhY2tlZFZhbHVlcy52YWx1ZXMucHVzaCh2YWx1ZSk7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0cGFja2VkVmFsdWVzLnNldCh2YWx1ZSwgeyBjb3VudDogMSB9KTtcblx0XHRcdFx0XHRpZiAocGFja2VkVmFsdWVzLnNhbXBsaW5nUGFja2VkVmFsdWVzKSB7XG5cdFx0XHRcdFx0XHRsZXQgc3RhdHVzID0gcGFja2VkVmFsdWVzLnNhbXBsaW5nUGFja2VkVmFsdWVzLmdldCh2YWx1ZSk7XG5cdFx0XHRcdFx0XHRpZiAoc3RhdHVzKSBzdGF0dXMuY291bnQrKztcblx0XHRcdFx0XHRcdGVsc2UgcGFja2VkVmFsdWVzLnNhbXBsaW5nUGFja2VkVmFsdWVzLnNldCh2YWx1ZSwgeyBjb3VudDogMSB9KTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdGJyZWFrO1xuXHRcdGNhc2UgXCJvYmplY3RcIjpcblx0XHRcdGlmICh2YWx1ZSkge1xuXHRcdFx0XHRpZiAodmFsdWUgaW5zdGFuY2VvZiBBcnJheSkgZm9yIChsZXQgaSA9IDAsIGwgPSB2YWx1ZS5sZW5ndGg7IGkgPCBsOyBpKyspIGZpbmRSZXBldGl0aXZlU3RyaW5ncyh2YWx1ZVtpXSwgcGFja2VkVmFsdWVzKTtcblx0XHRcdFx0ZWxzZSB7XG5cdFx0XHRcdFx0bGV0IGluY2x1ZGVLZXlzID0gIXBhY2tlZFZhbHVlcy5lbmNvZGVyLnVzZVJlY29yZHM7XG5cdFx0XHRcdFx0Zm9yICh2YXIga2V5IGluIHZhbHVlKSBpZiAodmFsdWUuaGFzT3duUHJvcGVydHkoa2V5KSkge1xuXHRcdFx0XHRcdFx0aWYgKGluY2x1ZGVLZXlzKSBmaW5kUmVwZXRpdGl2ZVN0cmluZ3Moa2V5LCBwYWNrZWRWYWx1ZXMpO1xuXHRcdFx0XHRcdFx0ZmluZFJlcGV0aXRpdmVTdHJpbmdzKHZhbHVlW2tleV0sIHBhY2tlZFZhbHVlcyk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRicmVhaztcblx0XHRjYXNlIFwiZnVuY3Rpb25cIjogY29uc29sZS5sb2codmFsdWUpO1xuXHR9XG59XG52YXIgaXNMaXR0bGVFbmRpYW5NYWNoaW5lID0gbmV3IFVpbnQ4QXJyYXkobmV3IFVpbnQxNkFycmF5KFsxXSkuYnVmZmVyKVswXSA9PSAxO1xuZXh0ZW5zaW9uQ2xhc3NlcyA9IFtcblx0RGF0ZSxcblx0U2V0LFxuXHRFcnJvcixcblx0UmVnRXhwLFxuXHRUYWcsXG5cdEFycmF5QnVmZmVyLFxuXHRVaW50OEFycmF5LFxuXHRVaW50OENsYW1wZWRBcnJheSxcblx0VWludDE2QXJyYXksXG5cdFVpbnQzMkFycmF5LFxuXHR0eXBlb2YgQmlnVWludDY0QXJyYXkgPT0gXCJ1bmRlZmluZWRcIiA/IGZ1bmN0aW9uKCkge30gOiBCaWdVaW50NjRBcnJheSxcblx0SW50OEFycmF5LFxuXHRJbnQxNkFycmF5LFxuXHRJbnQzMkFycmF5LFxuXHR0eXBlb2YgQmlnSW50NjRBcnJheSA9PSBcInVuZGVmaW5lZFwiID8gZnVuY3Rpb24oKSB7fSA6IEJpZ0ludDY0QXJyYXksXG5cdEZsb2F0MzJBcnJheSxcblx0RmxvYXQ2NEFycmF5LFxuXHRTaGFyZWREYXRhXG5dO1xuZXh0ZW5zaW9ucyA9IFtcblx0e1xuXHRcdHRhZzogMSxcblx0XHRlbmNvZGUoZGF0ZSwgZW5jb2RlKSB7XG5cdFx0XHRsZXQgc2Vjb25kcyA9IGRhdGUuZ2V0VGltZSgpIC8gMWUzO1xuXHRcdFx0aWYgKCh0aGlzLnVzZVRpbWVzdGFtcDMyIHx8IGRhdGUuZ2V0TWlsbGlzZWNvbmRzKCkgPT09IDApICYmIHNlY29uZHMgPj0gMCAmJiBzZWNvbmRzIDwgNDI5NDk2NzI5Nikge1xuXHRcdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAyNjtcblx0XHRcdFx0dGFyZ2V0Vmlldy5zZXRVaW50MzIocG9zaXRpb24sIHNlY29uZHMpO1xuXHRcdFx0XHRwb3NpdGlvbiArPSA0O1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0dGFyZ2V0W3Bvc2l0aW9uKytdID0gMjUxO1xuXHRcdFx0XHR0YXJnZXRWaWV3LnNldEZsb2F0NjQocG9zaXRpb24sIHNlY29uZHMpO1xuXHRcdFx0XHRwb3NpdGlvbiArPSA4O1xuXHRcdFx0fVxuXHRcdH1cblx0fSxcblx0e1xuXHRcdHRhZzogMjU4LFxuXHRcdGVuY29kZShzZXQsIGVuY29kZSkge1xuXHRcdFx0ZW5jb2RlKEFycmF5LmZyb20oc2V0KSk7XG5cdFx0fVxuXHR9LFxuXHR7XG5cdFx0dGFnOiAyNyxcblx0XHRlbmNvZGUoZXJyb3IsIGVuY29kZSkge1xuXHRcdFx0ZW5jb2RlKFtlcnJvci5uYW1lLCBlcnJvci5tZXNzYWdlXSk7XG5cdFx0fVxuXHR9LFxuXHR7XG5cdFx0dGFnOiAyNyxcblx0XHRlbmNvZGUocmVnZXgsIGVuY29kZSkge1xuXHRcdFx0ZW5jb2RlKFtcblx0XHRcdFx0XCJSZWdFeHBcIixcblx0XHRcdFx0cmVnZXguc291cmNlLFxuXHRcdFx0XHRyZWdleC5mbGFnc1xuXHRcdFx0XSk7XG5cdFx0fVxuXHR9LFxuXHR7XG5cdFx0Z2V0VGFnKHRhZykge1xuXHRcdFx0cmV0dXJuIHRhZy50YWc7XG5cdFx0fSxcblx0XHRlbmNvZGUodGFnLCBlbmNvZGUpIHtcblx0XHRcdGVuY29kZSh0YWcudmFsdWUpO1xuXHRcdH1cblx0fSxcblx0eyBlbmNvZGUoYXJyYXlCdWZmZXIsIGVuY29kZSwgbWFrZVJvb20pIHtcblx0XHR3cml0ZUJ1ZmZlcihhcnJheUJ1ZmZlciwgbWFrZVJvb20pO1xuXHR9IH0sXG5cdHtcblx0XHRnZXRUYWcodHlwZWRBcnJheSkge1xuXHRcdFx0aWYgKHR5cGVkQXJyYXkuY29uc3RydWN0b3IgPT09IFVpbnQ4QXJyYXkpIHtcblx0XHRcdFx0aWYgKHRoaXMudGFnVWludDhBcnJheSB8fCBoYXNOb2RlQnVmZmVyICYmIHRoaXMudGFnVWludDhBcnJheSAhPT0gZmFsc2UpIHJldHVybiA2NDtcblx0XHRcdH1cblx0XHR9LFxuXHRcdGVuY29kZSh0eXBlZEFycmF5LCBlbmNvZGUsIG1ha2VSb29tKSB7XG5cdFx0XHR3cml0ZUJ1ZmZlcih0eXBlZEFycmF5LCBtYWtlUm9vbSk7XG5cdFx0fVxuXHR9LFxuXHR0eXBlZEFycmF5RW5jb2Rlcig2OCwgMSksXG5cdHR5cGVkQXJyYXlFbmNvZGVyKDY5LCAyKSxcblx0dHlwZWRBcnJheUVuY29kZXIoNzAsIDQpLFxuXHR0eXBlZEFycmF5RW5jb2Rlcig3MSwgOCksXG5cdHR5cGVkQXJyYXlFbmNvZGVyKDcyLCAxKSxcblx0dHlwZWRBcnJheUVuY29kZXIoNzcsIDIpLFxuXHR0eXBlZEFycmF5RW5jb2Rlcig3OCwgNCksXG5cdHR5cGVkQXJyYXlFbmNvZGVyKDc5LCA4KSxcblx0dHlwZWRBcnJheUVuY29kZXIoODUsIDQpLFxuXHR0eXBlZEFycmF5RW5jb2Rlcig4NiwgOCksXG5cdHsgZW5jb2RlKHNoYXJlZERhdGEsIGVuY29kZSkge1xuXHRcdGxldCBwYWNrZWRWYWx1ZXMgPSBzaGFyZWREYXRhLnBhY2tlZFZhbHVlcyB8fCBbXTtcblx0XHRsZXQgc2hhcmVkU3RydWN0dXJlcyA9IHNoYXJlZERhdGEuc3RydWN0dXJlcyB8fCBbXTtcblx0XHRpZiAocGFja2VkVmFsdWVzLnZhbHVlcy5sZW5ndGggPiAwKSB7XG5cdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSAyMTY7XG5cdFx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSA1MTtcblx0XHRcdHdyaXRlQXJyYXlIZWFkZXIoNCk7XG5cdFx0XHRsZXQgdmFsdWVzQXJyYXkgPSBwYWNrZWRWYWx1ZXMudmFsdWVzO1xuXHRcdFx0ZW5jb2RlKHZhbHVlc0FycmF5KTtcblx0XHRcdHdyaXRlQXJyYXlIZWFkZXIoMCk7XG5cdFx0XHR3cml0ZUFycmF5SGVhZGVyKDApO1xuXHRcdFx0cGFja2VkT2JqZWN0TWFwID0gT2JqZWN0LmNyZWF0ZShzaGFyZWRQYWNrZWRPYmplY3RNYXAgfHwgbnVsbCk7XG5cdFx0XHRmb3IgKGxldCBpID0gMCwgbCA9IHZhbHVlc0FycmF5Lmxlbmd0aDsgaSA8IGw7IGkrKykgcGFja2VkT2JqZWN0TWFwW3ZhbHVlc0FycmF5W2ldXSA9IGk7XG5cdFx0fVxuXHRcdGlmIChzaGFyZWRTdHJ1Y3R1cmVzKSB7XG5cdFx0XHR0YXJnZXRWaWV3LnNldFVpbnQzMihwb3NpdGlvbiwgMzY1NTMzNTQyNCk7XG5cdFx0XHRwb3NpdGlvbiArPSAzO1xuXHRcdFx0bGV0IGRlZmluaXRpb25zID0gc2hhcmVkU3RydWN0dXJlcy5zbGljZSgwKTtcblx0XHRcdGRlZmluaXRpb25zLnVuc2hpZnQoNTczNDQpO1xuXHRcdFx0ZGVmaW5pdGlvbnMucHVzaChuZXcgVGFnKHNoYXJlZERhdGEudmVyc2lvbiwgMTM5OTM1Mzk1NikpO1xuXHRcdFx0ZW5jb2RlKGRlZmluaXRpb25zKTtcblx0XHR9IGVsc2UgZW5jb2RlKG5ldyBUYWcoc2hhcmVkRGF0YS52ZXJzaW9uLCAxMzk5MzUzOTU2KSk7XG5cdH0gfVxuXTtcbmZ1bmN0aW9uIHR5cGVkQXJyYXlFbmNvZGVyKHRhZywgc2l6ZSkge1xuXHRpZiAoIWlzTGl0dGxlRW5kaWFuTWFjaGluZSAmJiBzaXplID4gMSkgdGFnIC09IDQ7XG5cdHJldHVybiB7XG5cdFx0dGFnLFxuXHRcdGVuY29kZTogZnVuY3Rpb24gd3JpdGVFeHRCdWZmZXIodHlwZWRBcnJheSwgZW5jb2RlKSB7XG5cdFx0XHRsZXQgbGVuZ3RoID0gdHlwZWRBcnJheS5ieXRlTGVuZ3RoO1xuXHRcdFx0bGV0IG9mZnNldCA9IHR5cGVkQXJyYXkuYnl0ZU9mZnNldCB8fCAwO1xuXHRcdFx0bGV0IGJ1ZmZlciA9IHR5cGVkQXJyYXkuYnVmZmVyIHx8IHR5cGVkQXJyYXk7XG5cdFx0XHRlbmNvZGUoaGFzTm9kZUJ1ZmZlciA/IEJ1ZmZlciQxLmZyb20oYnVmZmVyLCBvZmZzZXQsIGxlbmd0aCkgOiBuZXcgVWludDhBcnJheShidWZmZXIsIG9mZnNldCwgbGVuZ3RoKSk7XG5cdFx0fVxuXHR9O1xufVxuZnVuY3Rpb24gd3JpdGVCdWZmZXIoYnVmZmVyLCBtYWtlUm9vbSkge1xuXHRsZXQgbGVuZ3RoID0gYnVmZmVyLmJ5dGVMZW5ndGg7XG5cdGlmIChsZW5ndGggPCAyNCkgdGFyZ2V0W3Bvc2l0aW9uKytdID0gNjQgKyBsZW5ndGg7XG5cdGVsc2UgaWYgKGxlbmd0aCA8IDI1Nikge1xuXHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDg4O1xuXHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IGxlbmd0aDtcblx0fSBlbHNlIGlmIChsZW5ndGggPCA2NTUzNikge1xuXHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IDg5O1xuXHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IGxlbmd0aCA+PiA4O1xuXHRcdHRhcmdldFtwb3NpdGlvbisrXSA9IGxlbmd0aCAmIDI1NTtcblx0fSBlbHNlIHtcblx0XHR0YXJnZXRbcG9zaXRpb24rK10gPSA5MDtcblx0XHR0YXJnZXRWaWV3LnNldFVpbnQzMihwb3NpdGlvbiwgbGVuZ3RoKTtcblx0XHRwb3NpdGlvbiArPSA0O1xuXHR9XG5cdGlmIChwb3NpdGlvbiArIGxlbmd0aCA+PSB0YXJnZXQubGVuZ3RoKSBtYWtlUm9vbShwb3NpdGlvbiArIGxlbmd0aCk7XG5cdHRhcmdldC5zZXQoYnVmZmVyLmJ1ZmZlciA/IGJ1ZmZlciA6IG5ldyBVaW50OEFycmF5KGJ1ZmZlciksIHBvc2l0aW9uKTtcblx0cG9zaXRpb24gKz0gbGVuZ3RoO1xufVxuZnVuY3Rpb24gaW5zZXJ0SWRzKHNlcmlhbGl6ZWQsIGlkc1RvSW5zZXJ0KSB7XG5cdGxldCBuZXh0SWQ7XG5cdGxldCBkaXN0YW5jZVRvTW92ZSA9IGlkc1RvSW5zZXJ0Lmxlbmd0aCAqIDI7XG5cdGxldCBsYXN0RW5kID0gc2VyaWFsaXplZC5sZW5ndGggLSBkaXN0YW5jZVRvTW92ZTtcblx0aWRzVG9JbnNlcnQuc29ydCgoYSwgYikgPT4gYS5vZmZzZXQgPiBiLm9mZnNldCA/IDEgOiAtMSk7XG5cdGZvciAobGV0IGlkID0gMDsgaWQgPCBpZHNUb0luc2VydC5sZW5ndGg7IGlkKyspIHtcblx0XHRsZXQgcmVmZXJlZSA9IGlkc1RvSW5zZXJ0W2lkXTtcblx0XHRyZWZlcmVlLmlkID0gaWQ7XG5cdFx0Zm9yIChsZXQgcG9zaXRpb24gb2YgcmVmZXJlZS5yZWZlcmVuY2VzKSB7XG5cdFx0XHRzZXJpYWxpemVkW3Bvc2l0aW9uKytdID0gaWQgPj4gODtcblx0XHRcdHNlcmlhbGl6ZWRbcG9zaXRpb25dID0gaWQgJiAyNTU7XG5cdFx0fVxuXHR9XG5cdHdoaWxlIChuZXh0SWQgPSBpZHNUb0luc2VydC5wb3AoKSkge1xuXHRcdGxldCBvZmZzZXQgPSBuZXh0SWQub2Zmc2V0O1xuXHRcdHNlcmlhbGl6ZWQuY29weVdpdGhpbihvZmZzZXQgKyBkaXN0YW5jZVRvTW92ZSwgb2Zmc2V0LCBsYXN0RW5kKTtcblx0XHRkaXN0YW5jZVRvTW92ZSAtPSAyO1xuXHRcdGxldCBwb3NpdGlvbiA9IG9mZnNldCArIGRpc3RhbmNlVG9Nb3ZlO1xuXHRcdHNlcmlhbGl6ZWRbcG9zaXRpb24rK10gPSAyMTY7XG5cdFx0c2VyaWFsaXplZFtwb3NpdGlvbisrXSA9IDI4O1xuXHRcdGxhc3RFbmQgPSBvZmZzZXQ7XG5cdH1cblx0cmV0dXJuIHNlcmlhbGl6ZWQ7XG59XG5mdW5jdGlvbiB3cml0ZUJ1bmRsZXMoc3RhcnQsIGVuY29kZSkge1xuXHR0YXJnZXRWaWV3LnNldFVpbnQzMihidW5kbGVkU3RyaW5ncy5wb3NpdGlvbiArIHN0YXJ0LCBwb3NpdGlvbiAtIGJ1bmRsZWRTdHJpbmdzLnBvc2l0aW9uIC0gc3RhcnQgKyAxKTtcblx0bGV0IHdyaXRlU3RyaW5ncyA9IGJ1bmRsZWRTdHJpbmdzO1xuXHRidW5kbGVkU3RyaW5ncyA9IG51bGw7XG5cdGVuY29kZSh3cml0ZVN0cmluZ3NbMF0pO1xuXHRlbmNvZGUod3JpdGVTdHJpbmdzWzFdKTtcbn1cbmZ1bmN0aW9uIGFkZEV4dGVuc2lvbihleHRlbnNpb24pIHtcblx0aWYgKGV4dGVuc2lvbi5DbGFzcykge1xuXHRcdGlmICghZXh0ZW5zaW9uLmVuY29kZSkgdGhyb3cgbmV3IEVycm9yKFwiRXh0ZW5zaW9uIGhhcyBubyBlbmNvZGUgZnVuY3Rpb25cIik7XG5cdFx0ZXh0ZW5zaW9uQ2xhc3Nlcy51bnNoaWZ0KGV4dGVuc2lvbi5DbGFzcyk7XG5cdFx0ZXh0ZW5zaW9ucy51bnNoaWZ0KGV4dGVuc2lvbik7XG5cdH1cblx0YWRkRXh0ZW5zaW9uJDEoZXh0ZW5zaW9uKTtcbn1cbnZhciBkZWZhdWx0RW5jb2RlciA9IG5ldyBFbmNvZGVyKHsgdXNlUmVjb3JkczogZmFsc2UgfSk7XG52YXIgZW5jb2RlID0gZGVmYXVsdEVuY29kZXIuZW5jb2RlO1xudmFyIGVuY29kZUFzSXRlcmFibGUgPSBkZWZhdWx0RW5jb2Rlci5lbmNvZGVBc0l0ZXJhYmxlO1xudmFyIGVuY29kZUFzQXN5bmNJdGVyYWJsZSA9IGRlZmF1bHRFbmNvZGVyLmVuY29kZUFzQXN5bmNJdGVyYWJsZTtcbnZhciB7IE5FVkVSLCBBTFdBWVMsIERFQ0lNQUxfUk9VTkQsIERFQ0lNQUxfRklUIH0gPSBGTE9BVDMyX09QVElPTlM7XG52YXIgUkVVU0VfQlVGRkVSX01PREUgPSA1MTI7XG52YXIgUkVTRVRfQlVGRkVSX01PREUgPSAxMDI0O1xudmFyIFRIUk9XX09OX0lURVJBQkxFID0gMjA0ODtcblxuLy8gLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2Nib3IteC9zY2FuLmpzXG52YXIgU3RydWN0dXJlU2Nhbm5lciA9IGNsYXNzIHtcblx0Y29uc3RydWN0b3IoZGVjb2Rlcikge1xuXHRcdHRoaXMuZGVjb2RlciA9IGRlY29kZXI7XG5cdFx0dGhpcy5mcmFtZXMgPSBbXTtcblx0XHR0aGlzLnJlY29yZHMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdHRoaXMucmVhZGVycyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0dGhpcy5yZXNldCgpO1xuXHR9XG5cdHJlc2V0KCkge1xuXHRcdHRoaXMucG9zaXRpb24gPSAwO1xuXHRcdHRoaXMuZGVwdGggPSAwO1xuXHRcdHRoaXMubmVlZGVkTGVuZ3RoID0gMDtcblx0XHR0aGlzLnBvc3RCdW5kbGVQb3NpdGlvbiA9IDA7XG5cdFx0dGhpcy5oZWFkZXJzID0gMDtcblx0XHR0aGlzLm1hcHNBc09iamVjdHMgPSAhIXRoaXMuZGVjb2Rlci5tYXBzQXNPYmplY3RzO1xuXHRcdHRoaXMucmVzdG9yZU1hcCA9IGZhbHNlO1xuXHRcdHRoaXMucmVjb3Jkcy5jbGVhcigpO1xuXHRcdHRoaXMucmVhZGVycy5jbGVhcigpO1xuXHRcdHRoaXMucHVzaChcIml0ZW1zXCIsIDEpO1xuXHR9XG5cdHB1c2goa2luZCwgcmVtYWluaW5nKSB7XG5cdFx0aWYgKHRoaXMuZGVwdGggPT09IDE2Mzg0KSB0aHJvdyBuZXcgUmFuZ2VFcnJvcihcIk1heGltdW0gQ0JPUiBuZXN0aW5nIGRlcHRoIGV4Y2VlZGVkXCIpO1xuXHRcdGNvbnN0IGZyYW1lID0gdGhpcy5mcmFtZXNbdGhpcy5kZXB0aF0gfHwgKHRoaXMuZnJhbWVzW3RoaXMuZGVwdGhdID0ge30pO1xuXHRcdGZyYW1lLmtpbmQgPSBraW5kO1xuXHRcdGZyYW1lLnJlbWFpbmluZyA9IHJlbWFpbmluZztcblx0XHRmcmFtZS5zdGFnZSA9IDA7XG5cdFx0ZnJhbWUuaWQgPSB2b2lkIDA7XG5cdFx0ZnJhbWUucmVzdG9yZU1hcCA9IGZhbHNlO1xuXHRcdGZyYW1lLmxlZ2FjeSA9IGZhbHNlO1xuXHRcdGZyYW1lLmRlZmluaXRpb24gPSB2b2lkIDA7XG5cdFx0ZnJhbWUubGltaXRNYWpvciA9IDA7XG5cdFx0ZnJhbWUuY291bnQgPSAwO1xuXHRcdHRoaXMuZGVwdGgrKztcblx0XHRyZXR1cm4gZnJhbWU7XG5cdH1cblx0aGVhZGVyKHNvdXJjZSwgZW5kLCBsZW5ndGhPbmx5ID0gZmFsc2UpIHtcblx0XHRjb25zdCBzdGFydCA9IHRoaXMucG9zaXRpb247XG5cdFx0aWYgKHN0YXJ0ID49IGVuZCkge1xuXHRcdFx0dGhpcy5uZWVkZWRMZW5ndGggPSBzdGFydCArIDE7XG5cdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0fVxuXHRcdGNvbnN0IGJ5dGUgPSBzb3VyY2Vbc3RhcnRdO1xuXHRcdGNvbnN0IG1ham9yID0gYnl0ZSA+PiA1O1xuXHRcdGNvbnN0IGluZm8gPSBieXRlICYgMzE7XG5cdFx0Y29uc3Qgd2lkdGggPSBpbmZvIDwgMjQgfHwgbGVuZ3RoT25seSAmJiBpbmZvID4gMjYgPyAwIDogaW5mbyA9PT0gMjQgPyAxIDogaW5mbyA9PT0gMjUgPyAyIDogaW5mbyA9PT0gMjYgPyA0IDogaW5mbyA9PT0gMjcgPyA4IDogMDtcblx0XHRpZiAoIWxlbmd0aE9ubHkgJiYgaW5mbyA+PSAyOCAmJiBpbmZvIDw9IDMwKSB0aHJvdyBuZXcgRXJyb3IoXCJVbmtub3duIHRva2VuIFwiICsgaW5mbyk7XG5cdFx0aWYgKHN0YXJ0ICsgMSArIHdpZHRoID4gZW5kKSB7XG5cdFx0XHR0aGlzLm5lZWRlZExlbmd0aCA9IHN0YXJ0ICsgMSArIHdpZHRoO1xuXHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdH1cblx0XHRsZXQgdmFsdWUgPSBpbmZvO1xuXHRcdGlmICh3aWR0aCkge1xuXHRcdFx0dmFsdWUgPSAwO1xuXHRcdFx0Zm9yIChsZXQgaSA9IHN0YXJ0ICsgMTsgaSA8PSBzdGFydCArIHdpZHRoOyBpKyspIHZhbHVlID0gdmFsdWUgKiAyNTYgKyBzb3VyY2VbaV07XG5cdFx0XHRpZiAod2lkdGggPT09IDggJiYgbWFqb3IgPiAxICYmIG1ham9yICE9PSA3ICYmIHZhbHVlID4gNDI5NDk2NzI5NSkgdGhyb3cgbmV3IEVycm9yKFwiSmF2YVNjcmlwdCBkb2VzIG5vdCBzdXBwb3J0IGFycmF5cywgbWFwcywgb3Igc3RyaW5ncyB3aXRoIGxlbmd0aCBvdmVyIDQyOTQ5NjcyOTVcIik7XG5cdFx0fVxuXHRcdHRoaXMubWFqb3IgPSBtYWpvcjtcblx0XHR0aGlzLmluZm8gPSBpbmZvO1xuXHRcdHRoaXMuYXJndW1lbnQgPSB2YWx1ZTtcblx0XHR0aGlzLnBvc2l0aW9uID0gc3RhcnQgKyAxICsgd2lkdGg7XG5cdFx0dGhpcy5oZWFkZXJzKys7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cblx0c2Nhbihzb3VyY2UsIGVuZCkge1xuXHRcdHdoaWxlICh0aGlzLmRlcHRoKSB7XG5cdFx0XHRpZiAodGhpcy5wb3NpdGlvbiA+IGVuZCkge1xuXHRcdFx0XHR0aGlzLm5lZWRlZExlbmd0aCA9IHRoaXMucG9zaXRpb247XG5cdFx0XHRcdHJldHVybiBmYWxzZTtcblx0XHRcdH1cblx0XHRcdGNvbnN0IGZyYW1lID0gdGhpcy5mcmFtZXNbdGhpcy5kZXB0aCAtIDFdO1xuXHRcdFx0aWYgKGZyYW1lLmtpbmQgPT09IFwiYnVuZGxlXCIpIHtcblx0XHRcdFx0aWYgKGZyYW1lLnN0YWdlID09PSAwKSB7XG5cdFx0XHRcdFx0aWYgKCF0aGlzLmhlYWRlcihzb3VyY2UsIGVuZCwgdHJ1ZSkpIHJldHVybiBmYWxzZTtcblx0XHRcdFx0XHRmcmFtZS5yZW1haW5pbmcgPSBNYXRoLm1heCgwLCB0aGlzLmFyZ3VtZW50IC0gMik7XG5cdFx0XHRcdFx0ZnJhbWUuc3RhZ2UgPSAxO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmIChmcmFtZS5zdGFnZSA9PT0gMSkge1xuXHRcdFx0XHRcdGNvbnN0IG9mZnNldFN0YXJ0ID0gdGhpcy5wb3NpdGlvbjtcblx0XHRcdFx0XHRpZiAoIXRoaXMuaGVhZGVyKHNvdXJjZSwgZW5kKSkgcmV0dXJuIGZhbHNlO1xuXHRcdFx0XHRcdGlmICh0aGlzLm1ham9yID4gMSB8fCB0aGlzLmluZm8gPT09IDMxKSB0aHJvdyBuZXcgRXJyb3IoXCJJbnZhbGlkIGJ1bmRsZWQgc3RyaW5nIG9mZnNldFwiKTtcblx0XHRcdFx0XHRmcmFtZS50YXJnZXQgPSBvZmZzZXRTdGFydCArICh0aGlzLm1ham9yID09PSAxID8gLTEgLSB0aGlzLmFyZ3VtZW50IDogdGhpcy5hcmd1bWVudCk7XG5cdFx0XHRcdFx0aWYgKCFOdW1iZXIuaXNTYWZlSW50ZWdlcihmcmFtZS50YXJnZXQpIHx8IGZyYW1lLnRhcmdldCA8IDApIHRocm93IG5ldyBFcnJvcihcIkludmFsaWQgYnVuZGxlZCBzdHJpbmcgb2Zmc2V0XCIpO1xuXHRcdFx0XHRcdGZyYW1lLnN0YWdlID0gMjtcblx0XHRcdFx0fVxuXHRcdFx0XHRpZiAoZnJhbWUuc3RhZ2UgPT09IDIpIHtcblx0XHRcdFx0XHRpZiAoZnJhbWUucmVtYWluaW5nKSB7XG5cdFx0XHRcdFx0XHRpZiAoIXRoaXMuaGVhZGVyKHNvdXJjZSwgZW5kLCB0cnVlKSkgcmV0dXJuIGZhbHNlO1xuXHRcdFx0XHRcdFx0dGhpcy5wb3NpdGlvbiArPSB0aGlzLmFyZ3VtZW50O1xuXHRcdFx0XHRcdFx0ZnJhbWUucmVtYWluaW5nLS07XG5cdFx0XHRcdFx0XHRjb250aW51ZTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0ZnJhbWUucmVzdW1lID0gdGhpcy5wb3NpdGlvbjtcblx0XHRcdFx0XHR0aGlzLnBvc2l0aW9uID0gZnJhbWUudGFyZ2V0O1xuXHRcdFx0XHRcdGZyYW1lLnJlbWFpbmluZyA9IDI7XG5cdFx0XHRcdFx0ZnJhbWUuc3RhZ2UgPSAzO1xuXHRcdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmIChmcmFtZS5zdGFnZSA9PT0gMykge1xuXHRcdFx0XHRcdGlmIChmcmFtZS5yZW1haW5pbmcpIHtcblx0XHRcdFx0XHRcdGlmICghdGhpcy5oZWFkZXIoc291cmNlLCBlbmQsIHRydWUpKSByZXR1cm4gZmFsc2U7XG5cdFx0XHRcdFx0XHR0aGlzLnBvc2l0aW9uICs9IHRoaXMuYXJndW1lbnQ7XG5cdFx0XHRcdFx0XHRmcmFtZS5yZW1haW5pbmctLTtcblx0XHRcdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHR0aGlzLnBvc3RCdW5kbGVQb3NpdGlvbiA9IHRoaXMucG9zaXRpb247XG5cdFx0XHRcdFx0dGhpcy5wb3NpdGlvbiA9IGZyYW1lLnJlc3VtZTtcblx0XHRcdFx0XHRmcmFtZS5raW5kID0gXCJpdGVtc1wiO1xuXHRcdFx0XHRcdGZyYW1lLnJlbWFpbmluZyA9IDE7XG5cdFx0XHRcdFx0Y29udGludWU7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdGlmIChmcmFtZS5raW5kID09PSBcInJlY29yZFwiKSB7XG5cdFx0XHRcdGlmICghdGhpcy5oZWFkZXIoc291cmNlLCBlbmQsIHRydWUpKSByZXR1cm4gZmFsc2U7XG5cdFx0XHRcdGlmICh0aGlzLmluZm8gPiAyNikgdGhyb3cgbmV3IEVycm9yKFwiRXhwZWN0ZWQgYXJyYXkgaGVhZGVyLCBidXQgZ290IFwiICsgc291cmNlW3RoaXMucG9zaXRpb24gLSAxXSk7XG5cdFx0XHRcdGZyYW1lLmtpbmQgPSBcIml0ZW1zXCI7XG5cdFx0XHRcdGZyYW1lLnJlbWFpbmluZyA9IHRoaXMuYXJndW1lbnQ7XG5cdFx0XHRcdGNvbnN0IHJlYWRlciA9IGZyYW1lLnJlYWRlcjtcblx0XHRcdFx0aWYgKHJlYWRlci5jb21waWxlZC5oYXModGhpcy5hcmd1bWVudCkpIGZyYW1lLnJlbWFpbmluZyA9IE1hdGgubWluKHRoaXMuYXJndW1lbnQsIHJlYWRlci5sZW5ndGgpO1xuXHRcdFx0XHRlbHNlIGlmIChyZWFkZXIuc2xvd1JlYWRzKysgPj0gX3N0cmVhbS5yZWFkVGhyZXNob2xkKSB7XG5cdFx0XHRcdFx0cmVhZGVyLmNvbXBpbGVkLmFkZCh0aGlzLmFyZ3VtZW50KTtcblx0XHRcdFx0XHRmcmFtZS5yZW1haW5pbmcgPSBNYXRoLm1pbih0aGlzLmFyZ3VtZW50LCByZWFkZXIubGVuZ3RoKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblx0XHRcdGlmIChmcmFtZS5raW5kID09PSBcImRlZmluaXRpb25cIiAmJiBmcmFtZS5zdGFnZSA9PT0gMCkge1xuXHRcdFx0XHRjb25zdCBzdGFydCA9IHRoaXMucG9zaXRpb247XG5cdFx0XHRcdGlmICghdGhpcy5oZWFkZXIoc291cmNlLCBlbmQsICFmcmFtZS5sZWdhY3kpKSByZXR1cm4gZmFsc2U7XG5cdFx0XHRcdGlmIChmcmFtZS5sZWdhY3kgJiYgdGhpcy5tYWpvciAhPT0gNCkge1xuXHRcdFx0XHRcdHRoaXMucG9zaXRpb24gPSBzdGFydDtcblx0XHRcdFx0XHR0aGlzLmhlYWRlcnMtLTtcblx0XHRcdFx0XHRmcmFtZS5raW5kID0gXCJpdGVtc1wiO1xuXHRcdFx0XHRcdGZyYW1lLnJlbWFpbmluZyA9IDE7XG5cdFx0XHRcdFx0Y29udGludWU7XG5cdFx0XHRcdH1cblx0XHRcdFx0ZnJhbWUucmVtYWluaW5nID0gZnJhbWUubGVnYWN5ID8gdGhpcy5pbmZvID09PSAzMSA/IC0xIDogdGhpcy5hcmd1bWVudCA6IE1hdGgubWF4KDIsIHRoaXMuYXJndW1lbnQpO1xuXHRcdFx0XHRpZiAoZnJhbWUubGVnYWN5KSB7XG5cdFx0XHRcdFx0aWYgKGZyYW1lLnJlbWFpbmluZyA+PSAwKSBfc3RyZWFtLmNoZWNrQ29udGFpbmVyKDQsIGZyYW1lLnJlbWFpbmluZyk7XG5cdFx0XHRcdFx0ZWxzZSBmcmFtZS5saW1pdE1ham9yID0gNDtcblx0XHRcdFx0XHRmcmFtZS5pbmRleCA9IDA7XG5cdFx0XHRcdH1cblx0XHRcdFx0ZnJhbWUudG90YWwgPSBmcmFtZS5yZW1haW5pbmc7XG5cdFx0XHRcdGZyYW1lLnN0YWdlID0gMTtcblx0XHRcdFx0Y29udGludWU7XG5cdFx0XHR9XG5cdFx0XHRpZiAoZnJhbWUucmVtYWluaW5nID09PSAwKSB7XG5cdFx0XHRcdGlmIChmcmFtZS5kZWZpbml0aW9uKSB0aGlzLnJlY29yZHMuc2V0KGZyYW1lLmlkIC0gNTczNDQsIGZyYW1lLmRlZmluaXRpb24pO1xuXHRcdFx0XHRpZiAoZnJhbWUucmVzdG9yZU1hcCAmJiB0aGlzLnJlc3RvcmVNYXApIHtcblx0XHRcdFx0XHR0aGlzLm1hcHNBc09iamVjdHMgPSB0cnVlO1xuXHRcdFx0XHRcdHRoaXMucmVzdG9yZU1hcCA9IGZhbHNlO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHRoaXMuZGVwdGgtLTtcblx0XHRcdFx0Y29udGludWU7XG5cdFx0XHR9XG5cdFx0XHRpZiAoIXRoaXMuaGVhZGVyKHNvdXJjZSwgZW5kKSkgcmV0dXJuIGZhbHNlO1xuXHRcdFx0bGV0IHsgbWFqb3IsIGFyZ3VtZW50LCBpbmZvIH0gPSB0aGlzO1xuXHRcdFx0aWYgKGZyYW1lLmtpbmQgPT09IFwiZGVmaW5pdGlvblwiKSB7XG5cdFx0XHRcdGNvbnN0IGluZGV4ID0gZnJhbWUubGVnYWN5ID8gZnJhbWUuaW5kZXgrKyA6IGZyYW1lLnRvdGFsIC0gZnJhbWUucmVtYWluaW5nO1xuXHRcdFx0XHRpZiAoaW5kZXggPT09IDAgJiYgbWFqb3IgPT09IDApIGZyYW1lLmlkID0gYXJndW1lbnQ7XG5cdFx0XHRcdGlmICgoZnJhbWUubXVsdGlwbGUgPyBpbmRleCA+PSAxICYmIGluZGV4IDwgZnJhbWUudG90YWwgLSAxIDogaW5kZXggPT09IDEpICYmIG1ham9yID09PSA0ICYmIGluZm8gIT09IDMxICYmIGZyYW1lLmlkICE9PSB2b2lkIDApIHtcblx0XHRcdFx0XHRjb25zdCBkZWZpbml0aW9uID0ge1xuXHRcdFx0XHRcdFx0bGVuZ3RoOiBhcmd1bWVudCxcblx0XHRcdFx0XHRcdHNsb3dSZWFkczogMCxcblx0XHRcdFx0XHRcdGNvbXBpbGVkOiAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpXG5cdFx0XHRcdFx0fTtcblx0XHRcdFx0XHRpZiAoZnJhbWUubGVnYWN5KSBmcmFtZS5kZWZpbml0aW9uID0gZGVmaW5pdGlvbjtcblx0XHRcdFx0XHRlbHNlIHRoaXMucmVjb3Jkcy5zZXQoZnJhbWUuaWQgLSA1NzM0NCArIChmcmFtZS5tdWx0aXBsZSA/IGluZGV4IC0gMSA6IDApLCBkZWZpbml0aW9uKTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0aWYgKG1ham9yID09PSA3ICYmIGluZm8gPT09IDMxICYmIChmcmFtZS5yZW1haW5pbmcgPT09IC0xIHx8IGZyYW1lLnJlbWFpbmluZyA9PT0gLTIpKSB7XG5cdFx0XHRcdGlmIChmcmFtZS5kZWZpbml0aW9uKSB0aGlzLnJlY29yZHMuc2V0KGZyYW1lLmlkIC0gNTczNDQsIGZyYW1lLmRlZmluaXRpb24pO1xuXHRcdFx0XHR0aGlzLmRlcHRoLS07XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXHRcdFx0aWYgKGZyYW1lLmxpbWl0TWFqb3IgJiYgKGZyYW1lLnJlbWFpbmluZyA9PT0gLTEgfHwgZnJhbWUucmVtYWluaW5nID09PSAtMikpIF9zdHJlYW0uY2hlY2tDb250YWluZXIoZnJhbWUubGltaXRNYWpvciwgKytmcmFtZS5jb3VudCwgZnJhbWUubWFwc0FzT2JqZWN0cyk7XG5cdFx0XHRpZiAoZnJhbWUucmVtYWluaW5nID4gMCkgZnJhbWUucmVtYWluaW5nLS07XG5cdFx0XHRlbHNlIGlmIChmcmFtZS5yZW1haW5pbmcgPT09IC0yKSBmcmFtZS5yZW1haW5pbmcgPSAtMztcblx0XHRcdGVsc2UgaWYgKGZyYW1lLnJlbWFpbmluZyA9PT0gLTMpIGZyYW1lLnJlbWFpbmluZyA9IC0yO1xuXHRcdFx0aWYgKGluZm8gPT09IDMxKSB7XG5cdFx0XHRcdGlmIChtYWpvciA9PT0gMiB8fCBtYWpvciA9PT0gMykgdGhyb3cgbmV3IEVycm9yKFwiSW5kZWZpbml0ZSBsZW5ndGggbm90IHN1cHBvcnRlZCBmb3IgYnl0ZSBvciB0ZXh0IHN0cmluZ3NcIik7XG5cdFx0XHRcdGlmIChtYWpvciA9PT0gNCB8fCBtYWpvciA9PT0gNSkge1xuXHRcdFx0XHRcdGNvbnN0IGNvbnRhaW5lciA9IHRoaXMucHVzaChcIml0ZW1zXCIsIG1ham9yID09PSA0ID8gLTEgOiAtMik7XG5cdFx0XHRcdFx0Y29udGFpbmVyLmxpbWl0TWFqb3IgPSBtYWpvcjtcblx0XHRcdFx0XHRjb250YWluZXIubWFwc0FzT2JqZWN0cyA9IHRoaXMubWFwc0FzT2JqZWN0cztcblx0XHRcdFx0XHRpZiAobWFqb3IgPT09IDUgJiYgdGhpcy5yZXN0b3JlTWFwKSB7XG5cdFx0XHRcdFx0XHR0aGlzLm1hcHNBc09iamVjdHMgPSB0cnVlO1xuXHRcdFx0XHRcdFx0dGhpcy5yZXN0b3JlTWFwID0gZmFsc2U7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9IGVsc2UgaWYgKG1ham9yID09PSA3KSB0aHJvdyBuZXcgRXJyb3IoXCJVbmV4cGVjdGVkIGJyZWFrIHN0b3AgY29kZSBvdXRzaWRlIG9mIGFuIGluZGVmaW5pdGUtbGVuZ3RoIGl0ZW1cIik7XG5cdFx0XHRcdGVsc2UgdGhyb3cgbmV3IEVycm9yKFwiSW52YWxpZCBtYWpvciB0eXBlIGZvciBpbmRlZmluaXRlIGxlbmd0aCBcIiArIG1ham9yKTtcblx0XHRcdFx0Y29udGludWU7XG5cdFx0XHR9XG5cdFx0XHRzd2l0Y2ggKG1ham9yKSB7XG5cdFx0XHRcdGNhc2UgMjpcblx0XHRcdFx0Y2FzZSAzOlxuXHRcdFx0XHRcdHRoaXMucG9zaXRpb24gKz0gYXJndW1lbnQ7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgNDpcblx0XHRcdFx0Y2FzZSA1OlxuXHRcdFx0XHRcdF9zdHJlYW0uY2hlY2tDb250YWluZXIobWFqb3IsIGFyZ3VtZW50LCB0aGlzLm1hcHNBc09iamVjdHMpO1xuXHRcdFx0XHRcdGlmIChtYWpvciA9PT0gNSAmJiB0aGlzLnJlc3RvcmVNYXApIHtcblx0XHRcdFx0XHRcdHRoaXMubWFwc0FzT2JqZWN0cyA9IHRydWU7XG5cdFx0XHRcdFx0XHR0aGlzLnJlc3RvcmVNYXAgPSBmYWxzZTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0aWYgKGFyZ3VtZW50KSB0aGlzLnB1c2goXCJpdGVtc1wiLCBtYWpvciA9PT0gNSA/IGFyZ3VtZW50ICogMiA6IGFyZ3VtZW50KTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSA2OiB7XG5cdFx0XHRcdFx0Y29uc3Qgc3RydWN0dXJlID0gX3N0cmVhbS5nZXRUYWcoYXJndW1lbnQsIHRoaXMuZGVjb2Rlcik7XG5cdFx0XHRcdFx0bGV0IHJlYWRlciA9IHRoaXMucmVjb3Jkcy5nZXQoYXJndW1lbnQgJiA4MTkxKTtcblx0XHRcdFx0XHRpZiAoYXJndW1lbnQgPj0gNTczMzcgJiYgKHN0cnVjdHVyZSB8fCByZWFkZXIpKSB7XG5cdFx0XHRcdFx0XHRpZiAoIXJlYWRlcikge1xuXHRcdFx0XHRcdFx0XHRyZWFkZXIgPSB0aGlzLnJlYWRlcnMuZ2V0KHN0cnVjdHVyZSk7XG5cdFx0XHRcdFx0XHRcdGlmICghcmVhZGVyKSB7XG5cdFx0XHRcdFx0XHRcdFx0cmVhZGVyID0ge1xuXHRcdFx0XHRcdFx0XHRcdFx0bGVuZ3RoOiBzdHJ1Y3R1cmUubGVuZ3RoLFxuXHRcdFx0XHRcdFx0XHRcdFx0c2xvd1JlYWRzOiBzdHJ1Y3R1cmUuc2xvd1JlYWRzIHx8IDAsXG5cdFx0XHRcdFx0XHRcdFx0XHRjb21waWxlZDogLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKVxuXHRcdFx0XHRcdFx0XHRcdH07XG5cdFx0XHRcdFx0XHRcdFx0Zm9yIChsZXQgY29tcGlsZWQgPSBzdHJ1Y3R1cmUuY29tcGlsZWRSZWFkZXI7IGNvbXBpbGVkOyBjb21waWxlZCA9IGNvbXBpbGVkLm5leHQpIHJlYWRlci5jb21waWxlZC5hZGQoY29tcGlsZWQucHJvcGVydHlDb3VudCk7XG5cdFx0XHRcdFx0XHRcdFx0dGhpcy5yZWFkZXJzLnNldChzdHJ1Y3R1cmUsIHJlYWRlcik7XG5cdFx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHRcdHRoaXMucHVzaChcInJlY29yZFwiKS5yZWFkZXIgPSByZWFkZXI7XG5cdFx0XHRcdFx0fSBlbHNlIGlmIChhcmd1bWVudCA9PT0gNTczMzcpIHRoaXMucHVzaChcImJ1bmRsZVwiKTtcblx0XHRcdFx0XHRlbHNlIGlmIChhcmd1bWVudCA9PT0gNTczNDMgfHwgYXJndW1lbnQgPT09IDU3MzQyKSB0aGlzLnB1c2goXCJkZWZpbml0aW9uXCIpLm11bHRpcGxlID0gYXJndW1lbnQgPT09IDU3MzQyO1xuXHRcdFx0XHRcdGVsc2UgaWYgKGFyZ3VtZW50ID09PSAyNTkgJiYgX3N0cmVhbS5pc0J1aWx0aW5UYWcoYXJndW1lbnQpICYmIHRoaXMubWFwc0FzT2JqZWN0cykge1xuXHRcdFx0XHRcdFx0dGhpcy5wdXNoKFwiaXRlbXNcIiwgMSkucmVzdG9yZU1hcCA9IHRydWU7XG5cdFx0XHRcdFx0XHR0aGlzLm1hcHNBc09iamVjdHMgPSBmYWxzZTtcblx0XHRcdFx0XHRcdHRoaXMucmVzdG9yZU1hcCA9IHRydWU7XG5cdFx0XHRcdFx0fSBlbHNlIGlmIChhcmd1bWVudCA9PT0gMTA1ICYmIF9zdHJlYW0uaXNCdWlsdGluVGFnKGFyZ3VtZW50KSkge1xuXHRcdFx0XHRcdFx0Y29uc3QgZGVmaW5pdGlvbiA9IHRoaXMucHVzaChcImRlZmluaXRpb25cIik7XG5cdFx0XHRcdFx0XHRkZWZpbml0aW9uLm11bHRpcGxlID0gZmFsc2U7XG5cdFx0XHRcdFx0XHRkZWZpbml0aW9uLmxlZ2FjeSA9IHRydWU7XG5cdFx0XHRcdFx0fSBlbHNlIHRoaXMucHVzaChcIml0ZW1zXCIsIDEpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGlmICh0aGlzLnBvc3RCdW5kbGVQb3NpdGlvbikge1xuXHRcdFx0aWYgKHRoaXMucG9zaXRpb24gPj0gdGhpcy5wb3N0QnVuZGxlUG9zaXRpb24pIHRocm93IG5ldyBFcnJvcihcIlVuZXhwZWN0ZWQgYnVuZGxlIHBvc2l0aW9uXCIpO1xuXHRcdFx0dGhpcy5wb3NpdGlvbiA9IHRoaXMucG9zdEJ1bmRsZVBvc2l0aW9uO1xuXHRcdH1cblx0XHRpZiAodGhpcy5mcmFtZXMubGVuZ3RoID4gMjU2KSB0aGlzLmZyYW1lcy5sZW5ndGggPSAyNTY7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH1cbn07XG5cbi8vIC4uLy4uLy4uL25vZGVfbW9kdWxlcy9jYm9yLXgvaXRlcmF0b3JzLmpzXG5mdW5jdGlvbiBlbmNvZGVJdGVyKG9iamVjdEl0ZXJhdG9yLCBvcHRpb25zID0ge30pIHtcblx0aWYgKCFvYmplY3RJdGVyYXRvciB8fCB0eXBlb2Ygb2JqZWN0SXRlcmF0b3IgIT09IFwib2JqZWN0XCIpIHRocm93IG5ldyBFcnJvcihcImZpcnN0IGFyZ3VtZW50IG11c3QgYmUgYW4gSXRlcmFibGUsIEFzeW5jIEl0ZXJhYmxlLCBvciBhIFByb21pc2UgZm9yIGFuIEFzeW5jIEl0ZXJhYmxlXCIpO1xuXHRlbHNlIGlmICh0eXBlb2Ygb2JqZWN0SXRlcmF0b3JbU3ltYm9sLml0ZXJhdG9yXSA9PT0gXCJmdW5jdGlvblwiKSByZXR1cm4gZW5jb2RlSXRlclN5bmMob2JqZWN0SXRlcmF0b3IsIG9wdGlvbnMpO1xuXHRlbHNlIGlmICh0eXBlb2Ygb2JqZWN0SXRlcmF0b3IudGhlbiA9PT0gXCJmdW5jdGlvblwiIHx8IHR5cGVvZiBvYmplY3RJdGVyYXRvcltTeW1ib2wuYXN5bmNJdGVyYXRvcl0gPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIGVuY29kZUl0ZXJBc3luYyhvYmplY3RJdGVyYXRvciwgb3B0aW9ucyk7XG5cdGVsc2UgdGhyb3cgbmV3IEVycm9yKFwiZmlyc3QgYXJndW1lbnQgbXVzdCBiZSBhbiBJdGVyYWJsZSwgQXN5bmMgSXRlcmFibGUsIEl0ZXJhdG9yLCBBc3luYyBJdGVyYXRvciwgb3IgYSBQcm9taXNlXCIpO1xufVxuZnVuY3Rpb24qIGVuY29kZUl0ZXJTeW5jKG9iamVjdEl0ZXJhdG9yLCBvcHRpb25zKSB7XG5cdGNvbnN0IGVuY29kZXIgPSBuZXcgRW5jb2RlcihvcHRpb25zKTtcblx0Zm9yIChjb25zdCB2YWx1ZSBvZiBvYmplY3RJdGVyYXRvcikgeWllbGQgZW5jb2Rlci5lbmNvZGUodmFsdWUpO1xufVxuYXN5bmMgZnVuY3Rpb24qIGVuY29kZUl0ZXJBc3luYyhvYmplY3RJdGVyYXRvciwgb3B0aW9ucykge1xuXHRjb25zdCBlbmNvZGVyID0gbmV3IEVuY29kZXIob3B0aW9ucyk7XG5cdGZvciBhd2FpdCAoY29uc3QgdmFsdWUgb2Ygb2JqZWN0SXRlcmF0b3IpIHlpZWxkIGVuY29kZXIuZW5jb2RlKHZhbHVlKTtcbn1cbmZ1bmN0aW9uIGRlY29kZUl0ZXIoYnVmZmVySXRlcmF0b3IsIG9wdGlvbnMgPSB7fSkge1xuXHRpZiAoIWJ1ZmZlckl0ZXJhdG9yIHx8IHR5cGVvZiBidWZmZXJJdGVyYXRvciAhPT0gXCJvYmplY3RcIikgdGhyb3cgbmV3IEVycm9yKFwiZmlyc3QgYXJndW1lbnQgbXVzdCBiZSBhbiBJdGVyYWJsZSwgQXN5bmMgSXRlcmFibGUsIEl0ZXJhdG9yLCBBc3luYyBJdGVyYXRvciwgb3IgYSBwcm9taXNlXCIpO1xuXHRjb25zdCBkZWNvZGVyID0gbmV3IERlY29kZXIob3B0aW9ucyk7XG5cdGNvbnN0IGNodW5rRGVjb2RlciA9IG5ldyBDaHVua0RlY29kZXIoZGVjb2Rlciwgb3B0aW9ucy5tYXhJbmNvbXBsZXRlQnVmZmVyU2l6ZSk7XG5cdGxldCBmYXRhbEVycm9yO1xuXHRjb25zdCBwYXJzZXIgPSAoY2h1bmspID0+IHtcblx0XHR0cnkge1xuXHRcdFx0cmV0dXJuIGNodW5rRGVjb2Rlci5idWZmZXIgPyBjaHVua0RlY29kZXIuZGVjb2RlQWZ0ZXJJbmNvbXBsZXRlKGNodW5rKSA6IGRlY29kZXIuZGVjb2RlTXVsdGlwbGUoY2h1bmspO1xuXHRcdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0XHRmYXRhbEVycm9yID0gY2h1bmtEZWNvZGVyLmtlZXBJbmNvbXBsZXRlKGVycm9yLCBjaHVuayk7XG5cdFx0XHRyZXR1cm4gZXJyb3IgJiYgZXJyb3IudmFsdWVzIHx8IFtdO1xuXHRcdH1cblx0fTtcblx0aWYgKHR5cGVvZiBidWZmZXJJdGVyYXRvcltTeW1ib2wuaXRlcmF0b3JdID09PSBcImZ1bmN0aW9uXCIpIHJldHVybiAoZnVuY3Rpb24qIGl0ZXIoKSB7XG5cdFx0Zm9yIChjb25zdCB2YWx1ZSBvZiBidWZmZXJJdGVyYXRvcikge1xuXHRcdFx0eWllbGQqIHBhcnNlcih2YWx1ZSk7XG5cdFx0XHRpZiAoZmF0YWxFcnJvcikgdGhyb3cgZmF0YWxFcnJvcjtcblx0XHR9XG5cdFx0Y29uc3QgZW5kRXJyb3IgPSBjaHVua0RlY29kZXIuZW5kKCk7XG5cdFx0aWYgKGVuZEVycm9yKSB0aHJvdyBlbmRFcnJvcjtcblx0fSkoKTtcblx0ZWxzZSBpZiAodHlwZW9mIGJ1ZmZlckl0ZXJhdG9yW1N5bWJvbC5hc3luY0l0ZXJhdG9yXSA9PT0gXCJmdW5jdGlvblwiKSByZXR1cm4gKGFzeW5jIGZ1bmN0aW9uKiBpdGVyKCkge1xuXHRcdGZvciBhd2FpdCAoY29uc3QgdmFsdWUgb2YgYnVmZmVySXRlcmF0b3IpIHtcblx0XHRcdHlpZWxkKiBwYXJzZXIodmFsdWUpO1xuXHRcdFx0aWYgKGZhdGFsRXJyb3IpIHRocm93IGZhdGFsRXJyb3I7XG5cdFx0fVxuXHRcdGNvbnN0IGVuZEVycm9yID0gY2h1bmtEZWNvZGVyLmVuZCgpO1xuXHRcdGlmIChlbmRFcnJvcikgdGhyb3cgZW5kRXJyb3I7XG5cdH0pKCk7XG59XG52YXIgQ2h1bmtEZWNvZGVyID0gY2xhc3Mge1xuXHRjb25zdHJ1Y3RvcihkZWNvZGVyLCBtYXhJbmNvbXBsZXRlQnVmZmVyU2l6ZSkge1xuXHRcdHRoaXMuZGVjb2RlciA9IGRlY29kZXI7XG5cdFx0aWYgKG1heEluY29tcGxldGVCdWZmZXJTaXplID09PSB2b2lkIDApIG1heEluY29tcGxldGVCdWZmZXJTaXplID0gNjcxMDg4NjQ7XG5cdFx0aWYgKHR5cGVvZiBtYXhJbmNvbXBsZXRlQnVmZmVyU2l6ZSAhPT0gXCJudW1iZXJcIiB8fCAhKG1heEluY29tcGxldGVCdWZmZXJTaXplID49IDApKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwibWF4SW5jb21wbGV0ZUJ1ZmZlclNpemUgbXVzdCBiZSBhIG5vbi1uZWdhdGl2ZSBudW1iZXJcIik7XG5cdFx0dGhpcy5tYXhJbmNvbXBsZXRlQnVmZmVyU2l6ZSA9IE1hdGguZmxvb3IobWF4SW5jb21wbGV0ZUJ1ZmZlclNpemUpO1xuXHRcdHRoaXMuYnVmZmVyID0gbnVsbDtcblx0XHR0aGlzLmJ1ZmZlckVuZCA9IDA7XG5cdFx0dGhpcy5hcHBlbmRzID0gMDtcblx0XHR0aGlzLnNjYW5uZXIgPSBudWxsO1xuXHRcdHRoaXMuc2Nhbm5lZCA9IGZhbHNlO1xuXHRcdHRoaXMucmVzZXRTY2FubmVyID0gZmFsc2U7XG5cdFx0dGhpcy5uZWVkZWRMZW5ndGggPSAwO1xuXHR9XG5cdGRlY29kZUFmdGVySW5jb21wbGV0ZShjaHVuaykge1xuXHRcdGlmICghKEFycmF5QnVmZmVyLmlzVmlldyhjaHVuaykgJiYgY2h1bmsuQllURVNfUEVSX0VMRU1FTlQgPT09IDEpKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiU291cmNlIG11c3QgYmUgYSBVaW50OEFycmF5IG9yIEJ1ZmZlclwiKTtcblx0XHRjb25zdCBsZW5ndGggPSB0aGlzLmJ1ZmZlckVuZCArIGNodW5rLmxlbmd0aDtcblx0XHRpZiAobGVuZ3RoIDwgdGhpcy5uZWVkZWRMZW5ndGggJiYgbGVuZ3RoID4gdGhpcy5tYXhJbmNvbXBsZXRlQnVmZmVyU2l6ZSkgdGhyb3cgbWF4SW5jb21wbGV0ZUJ1ZmZlclNpemVFcnJvcigpO1xuXHRcdGlmIChsZW5ndGggPiB0aGlzLmJ1ZmZlci5sZW5ndGgpIHtcblx0XHRcdGNvbnN0IHNpemUgPSB0aGlzLmFwcGVuZHMgPCAyID8gbGVuZ3RoIDogTWF0aC5tYXgobGVuZ3RoLCBNYXRoLm1pbihsZW5ndGggKyB0aGlzLmJ1ZmZlckVuZCwgdGhpcy5tYXhJbmNvbXBsZXRlQnVmZmVyU2l6ZSkpO1xuXHRcdFx0Y29uc3QgYnVmZmVyID0gQnVmZmVyLmFsbG9jVW5zYWZlKHNpemUpO1xuXHRcdFx0aWYgKHNpemUgPiBsZW5ndGgpIGJ1ZmZlci5maWxsKDAsIGxlbmd0aCk7XG5cdFx0XHRidWZmZXIuc2V0KHRoaXMuYnVmZmVyLnN1YmFycmF5KDAsIHRoaXMuYnVmZmVyRW5kKSk7XG5cdFx0XHR0aGlzLmJ1ZmZlciA9IGJ1ZmZlcjtcblx0XHR9XG5cdFx0dGhpcy5idWZmZXIuc2V0KGNodW5rLCB0aGlzLmJ1ZmZlckVuZCk7XG5cdFx0dGhpcy5idWZmZXJFbmQgPSBsZW5ndGg7XG5cdFx0dGhpcy5hcHBlbmRzKys7XG5cdFx0aWYgKGxlbmd0aCA8IHRoaXMubmVlZGVkTGVuZ3RoKSByZXR1cm4gW107XG5cdFx0aWYgKCF0aGlzLnNjYW5uZXIpIHRoaXMuc2Nhbm5lciA9IG5ldyBTdHJ1Y3R1cmVTY2FubmVyKHRoaXMuZGVjb2Rlcik7XG5cdFx0aWYgKHRoaXMucmVzZXRTY2FubmVyKSB7XG5cdFx0XHR0aGlzLnNjYW5uZXIucmVzZXQoKTtcblx0XHRcdHRoaXMucmVzZXRTY2FubmVyID0gZmFsc2U7XG5cdFx0fVxuXHRcdGlmICghdGhpcy5zY2FubmVyLnNjYW4odGhpcy5idWZmZXIsIGxlbmd0aCkpIHtcblx0XHRcdHRoaXMubmVlZGVkTGVuZ3RoID0gdGhpcy5zY2FubmVyLm5lZWRlZExlbmd0aDtcblx0XHRcdGlmIChsZW5ndGggPiB0aGlzLm1heEluY29tcGxldGVCdWZmZXJTaXplKSB0aHJvdyBtYXhJbmNvbXBsZXRlQnVmZmVyU2l6ZUVycm9yKCk7XG5cdFx0XHRyZXR1cm4gW107XG5cdFx0fVxuXHRcdHRoaXMuc2Nhbm5lZCA9IHRydWU7XG5cdFx0Y29uc3QgdmFsdWVzID0gX3N0cmVhbS5kZWNvZGUodGhpcy5kZWNvZGVyLCB0aGlzLmJ1ZmZlci5zdWJhcnJheSgwLCBsZW5ndGgpLCB0aGlzLnNjYW5uZXIucG9zaXRpb24pO1xuXHRcdHRoaXMuc2Nhbm5lZCA9IGZhbHNlO1xuXHRcdHRoaXMuYnVmZmVyID0gbnVsbDtcblx0XHRyZXR1cm4gdmFsdWVzO1xuXHR9XG5cdGtlZXBJbmNvbXBsZXRlKGVycm9yLCBjaHVuaykge1xuXHRcdGlmICghZXJyb3IpIHJldHVybiB0aGlzLmZhaWwoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkRlY29kaW5nIGZhaWxlZDogXCIgKyBlcnJvcikpO1xuXHRcdGlmICghZXJyb3IuaW5jb21wbGV0ZSkgcmV0dXJuIHRoaXMuZmFpbChlcnJvcik7XG5cdFx0aWYgKHRoaXMuc2Nhbm5lZCAmJiBlcnJvci5sYXN0UG9zaXRpb24gPT09IDApIHtcblx0XHRcdGVycm9yLmluY29tcGxldGUgPSBmYWxzZTtcblx0XHRcdHJldHVybiB0aGlzLmZhaWwoZXJyb3IpO1xuXHRcdH1cblx0XHRjb25zdCBzb3VyY2UgPSB0aGlzLmJ1ZmZlciA/IHRoaXMuYnVmZmVyLnN1YmFycmF5KDAsIHRoaXMuYnVmZmVyRW5kKSA6IGNodW5rO1xuXHRcdGNvbnN0IGxlbmd0aCA9IHNvdXJjZS5sZW5ndGggLSBlcnJvci5sYXN0UG9zaXRpb247XG5cdFx0aWYgKGxlbmd0aCA+IHRoaXMubWF4SW5jb21wbGV0ZUJ1ZmZlclNpemUpIHJldHVybiB0aGlzLmZhaWwobWF4SW5jb21wbGV0ZUJ1ZmZlclNpemVFcnJvcigpKTtcblx0XHRpZiAoIXRoaXMuYnVmZmVyIHx8IGVycm9yLmxhc3RQb3NpdGlvbiA+IDApIHtcblx0XHRcdGlmIChsZW5ndGggPT09IDApIHJldHVybjtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdHRoaXMuYnVmZmVyID0gQnVmZmVyLmZyb20oc291cmNlLnN1YmFycmF5KGVycm9yLmxhc3RQb3NpdGlvbikpO1xuXHRcdFx0fSBjYXRjaCAoY29weUVycm9yKSB7XG5cdFx0XHRcdHJldHVybiB0aGlzLmZhaWwoY29weUVycm9yKTtcblx0XHRcdH1cblx0XHRcdHRoaXMuYnVmZmVyRW5kID0gbGVuZ3RoO1xuXHRcdFx0dGhpcy5hcHBlbmRzID0gMDtcblx0XHR9XG5cdFx0dGhpcy5zY2FubmVkID0gZmFsc2U7XG5cdFx0dGhpcy5yZXNldFNjYW5uZXIgPSB0cnVlO1xuXHRcdHRoaXMubmVlZGVkTGVuZ3RoID0gTWF0aC5tYXgobGVuZ3RoICsgMSwgZXJyb3IubmVlZGVkRW5kID8gZXJyb3IubmVlZGVkRW5kIC0gZXJyb3IubGFzdFBvc2l0aW9uIDogMCk7XG5cdH1cblx0ZW5kKCkge1xuXHRcdGlmICh0aGlzLmJ1ZmZlcikge1xuXHRcdFx0Y29uc3QgZXJyb3IgPSB0aGlzLmZhaWwoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIlVuZXhwZWN0ZWQgZW5kIG9mIENCT1IgZGF0YVwiKSk7XG5cdFx0XHRlcnJvci5pbmNvbXBsZXRlID0gdHJ1ZTtcblx0XHRcdHJldHVybiBlcnJvcjtcblx0XHR9XG5cdH1cblx0ZmFpbChlcnJvcikge1xuXHRcdHRoaXMuYnVmZmVyID0gbnVsbDtcblx0XHR0aGlzLnNjYW5uZXIgPSBudWxsO1xuXHRcdHRoaXMuc2Nhbm5lZCA9IGZhbHNlO1xuXHRcdHRoaXMucmVzZXRTY2FubmVyID0gZmFsc2U7XG5cdFx0cmV0dXJuIGVycm9yO1xuXHR9XG59O1xuZnVuY3Rpb24gbWF4SW5jb21wbGV0ZUJ1ZmZlclNpemVFcnJvcigpIHtcblx0cmV0dXJuIC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJNYXhpbXVtIGluY29tcGxldGUgYnVmZmVyIHNpemUgZXhjZWVkZWRcIik7XG59XG5cbmV4cG9ydCB7IEFMV0FZUywgREVDSU1BTF9GSVQsIERFQ0lNQUxfUk9VTkQsIERlY29kZXIsIEVuY29kZXIsIEZMT0FUMzJfT1BUSU9OUywgTkVWRVIsIFJFVVNFX0JVRkZFUl9NT0RFLCBUYWcsIGFkZEV4dGVuc2lvbiwgY2xlYXJTb3VyY2UsIGRlY29kZSwgZGVjb2RlSXRlciwgZGVjb2RlTXVsdGlwbGUsIGVuY29kZSwgZW5jb2RlQXNBc3luY0l0ZXJhYmxlLCBlbmNvZGVBc0l0ZXJhYmxlLCBlbmNvZGVJdGVyLCBpc05hdGl2ZUFjY2VsZXJhdGlvbkVuYWJsZWQsIHJvdW5kRmxvYXQzMiwgc2V0U2l6ZUxpbWl0cyB9OyJdLAogICJtYXBwaW5ncyI6ICJBQUNBLElBQUlBO0FBQ0osSUFBSTtBQUNILEVBQUFBLEtBQVUsSUFBSSxZQUFZO0FBQzNCLFFBQWdCO0FBQUM7QUFDakIsSUFBSUMsR0FDQUMsR0FDQUMsSUFBYSxHQUNiQyxLQUFjLENBQUMsR0FDZkMsS0FBMEIsS0FDMUJDLEtBQXdCLE9BQ3hCQyxLQUFtQixPQUNuQkMsS0FBcUIsT0FDckJDLEtBQTBCLEdBQzFCQyxLQUFlLFNBQ2ZDLElBQWEsUUFDYkMsS0FBZ0IsUUFDaEJDLElBQWtCRCxJQUNsQkUsS0FBVVYsSUFDVlcsS0FBaUIsR0FDakJDLElBQWlCLENBQUMsR0FDbEJDLEdBQ0FDLElBQ0FDLEtBQWlCLEdBQ2pCQyxLQUFlLEdBQ2ZDLEdBQ0FDLEdBQ0FDLElBQW9CLENBQUMsR0FDckJDLEtBQXlCLENBQUMsR0FDMUJDLEdBQ0FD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QUksTUFBTSx5Q0FBeUM7QUFDM0U7IiwKICAibmFtZXMiOiBbImRlY29kZXIiLCAic3JjIiwgInNyY0VuZCIsICJwb3NpdGlvbiQxIiwgIkVNUFRZX0FSUkFZIiwgIkxFR0FDWV9SRUNPUkRfSU5MSU5FX0lEIiwgIlJFQ09SRF9ERUZJTklUSU9OU19JRCIsICJSRUNPUkRfSU5MSU5FX0lEIiwgIkJVTkRMRURfU1RSSU5HU19JRCIsICJQQUNLRURfUkVGRVJFTkNFX1RBR19JRCIsICJtYXhBcnJheVNpemUiLCAibWF4TWFwU2l6ZSIsICJtYXhPYmplY3RTaXplIiwgIm9iamVjdFNpemVMaW1pdCIsICJzdHJpbmdzIiwgInN0cmluZ1Bvc2l0aW9uIiwgImN1cnJlbnREZWNvZGVyIiwgImN1cnJlbnRTdHJ1Y3R1cmVzIiwgInNyY1N0cmluZyIsICJzcmNTdHJpbmdTdGFydCIsICJzcmNTdHJpbmdFbmQiLCAiYnVuZGxlZFN0cmluZ3MkMSIsICJyZWZlcmVuY2VNYXAiLCAiY3VycmVudEV4dGVuc2lvbnMiLCAiY3VycmVudEV4dGVuc2lvblJhbmdlcyIsICJwYWNrZWRWYWx1ZXMiLCAiZGF0YVZpZXciLCAicmVzdG9yZU1hcHNBc09iamVjdCIsICJkZWZhdWx0T3B0aW9ucyIsICJzZXF1ZW50aWFsTW9kZSIsICJpbmxpbmVPYmplY3RSZWFkVGhyZXNob2xkIiwgIkRlY29kZXIiLCAib3B0aW9ucyIsICJrIiwgInYiLCAia2V5IiwgInJlYyIsICJtYXAiLCAicmVzIiwgInNhZmVLZXkiLCAic291cmNlIiwgImVuZCIsICJyIiwgInNhdmVTdGF0ZSIsICJjbGVhclNvdXJjZSIsICJlcnJvciIsICJjaGVja2VkUmVhZCIsICJmb3JFYWNoIiwgImRlZmF1bHREZWNvZGVyIiwgInZhbHVlcyIsICJsYXN0UG9zaXRpb24iLCAic2l6ZSIsICJ2YWx1ZSIsICJuZXN0ZWREZWNvZGVFcnJvcnMiLCAiYXJyYXlBbGxvY2F0aW9uQnVkZ2V0IiwgInJlc3VsdCIsICJyZWFkIiwgInJlYWRCcmVhayIsICJlbmRPZkNCT1JFcnJvciIsICJuZWVkZWRFbmQiLCAidG9rZW4iLCAibWFqb3JUeXBlIiwgImdldEZsb2F0MTYiLCAibXVsdGlwbGllciIsICJtdWx0MTAiLCAiYXJyYXkiLCAiaSIsICJvYmplY3QiLCAicmVhZEJpbiIsICJzdHJpbmciLCAic2hvcnRTdHJpbmdJbkpTIiwgImxvbmdTdHJpbmdJbkpTIiwgInJlYWRGaXhlZFN0cmluZyIsICJzdHJ1Y3R1cmUiLCAiY3JlYXRlU3RydWN0dXJlUmVhZGVyIiwgImxlbmd0aCIsICJyZWFkSnVzdExlbmd0aCIsICJpZCIsICJyZWNvcmREZWZpbml0aW9uIiwgInJlYWRCdW5kbGVFeHQiLCAibG9hZFNoYXJlZCIsICJleHRlbnNpb24iLCAiaW5wdXQiLCAiVGFnIiwgInBhY2tlZFZhbHVlIiwgImdldFBhY2tlZFZhbHVlcyIsICJ2YWxpZE5hbWUiLCAicmVhZE9iamVjdCIsICJjb21waWxlZFJlYWRlciIsICJyZWFkU3RyaW5nSlMiLCAiaXNOYXRpdmVBY2NlbGVyYXRpb25FbmFibGVkIiwgInVuaXRzIiwgImJ5dGUxIiwgImJ5dGUyIiwgImJ5dGUzIiwgImJ5dGU0IiwgInVuaXQiLCAiZnJvbUNoYXJDb2RlIiwgInN0YXJ0IiwgImJ5dGVzIiwgImJ5dGUiLCAiYSIsICJiIiwgImMiLCAiZCIsICJlIiwgImYiLCAiZyIsICJoIiwgImoiLCAibCIsICJtIiwgIm4iLCAibyIsICJmMzJBcnJheSIsICJ1OEFycmF5IiwgImJ5dGUwIiwgImV4cG9uZW50IiwgImFicyIsICJ0YWciLCAiZGF0ZVN0cmluZyIsICJlcG9jaFNlYyIsICJidWZmZXIiLCAiZnJhY3Rpb24iLCAiZXhpc3RpbmdTdHJ1Y3R1cmUiLCAiZGF0YSIsICJsZWdhY3lSZWNvcmREZWZpbml0aW9uIiwgImdsYmwiLCAicGFja2VkVGFibGUiLCAibmV3UGFja2VkVmFsdWVzIiwgInN0YXJ0aW5nUG9zaXRpb24iLCAidGFyZ2V0IiwgInJlZkVudHJ5IiwgInRhcmdldFByb3BlcnRpZXMiLCAiY29tYmluZSIsICJTSEFSRURfREFUQV9UQUdfSUQiLCAiaXNMaXR0bGVFbmRpYW5NYWNoaW5lJDEiLCAidHlwZWRBcnJheXMiLCAidHlwZWRBcnJheVRhZ3MiLCAicmVnaXN0ZXJUeXBlZEFycmF5IiwgIlR5cGVkQXJyYXkiLCAiZHZNZXRob2QiLCAiYnl0ZXNQZXJFbGVtZW50IiwgImxpdHRsZUVuZGlhbiIsICJzaXplU2hpZnQiLCAiZHYiLCAiZWxlbWVudHMiLCAidGEiLCAibWV0aG9kIiwgImJ1bmRsZVBvc2l0aW9uIiwgImJ1bmRsZUxlbmd0aCIsICJkYXRhUG9zaXRpb24iLCAic2hhcmVkRGF0YSIsICJ1cGRhdGVkU3RydWN0dXJlcyIsICJjYWxsYmFjayIsICJzYXZlZEZyYWdtZW50RW5kIiwgImZyYWdtZW50RW5kIiwgInNhdmVkRnJhZ21lbnRSZWFkZXIiLCAiZnJhZ21lbnRSZWFkU3RyaW5nIiwgInNhdmVkUmVhZEZpeGVkU3RyaW5nIiwgInNhdmVkU3JjRW5kIiwgInNhdmVkUG9zaXRpb24iLCAic2F2ZWRTdHJpbmdQb3NpdGlvbiIsICJzYXZlZFNyY1N0cmluZ1N0YXJ0IiwgInNhdmVkU3JjU3RyaW5nRW5kIiwgInNhdmVkU3JjU3RyaW5nIiwgInNhdmVkU3RyaW5ncyIsICJzYXZlZFJlZmVyZW5jZU1hcCIsICJzYXZlZEJ1bmRsZWRTdHJpbmdzIiwgInNhdmVkUGFja2VkVmFsdWVzIiwgInNhdmVkU3JjIiwgInNhdmVkU3RydWN0dXJlcyIsICJzYXZlZERlY29kZXIiLCAic2F2ZWRTZXF1ZW50aWFsTW9kZSIsICJzYXZlZFJlc3RvcmVNYXBzQXNPYmplY3QiLCAic2F2ZWRBcnJheUFsbG9jYXRpb25CdWRnZXQiLCAicmVnaXN0ZXJlZEV4dGVuc2lvbnMiLCAiYnVpbHRpblNjYW5UYWdzIiwgImlzQnVpbHRpblNjYW5UYWciLCAiZ2V0U2NhblRhZyIsICJjaGVja1NjYW5Db250YWluZXIiLCAibWFqb3IiLCAibWFwc0FzT2JqZWN0cyIsICJkZWNvZGVTY2FubmVkIiwgImJvdW5kU3RyaW5ncyIsICJzYXZlZEVuZCIsICJzYXZlZFJlYWRlciIsICJvcmlnaW5hbHMiLCAib3JpZ2luYWwiLCAiZ3VhcmRlZCIsICJjYWxscyIsICJmcmFtaW5nRXJyb3IiLCAiX3N0cmVhbSIsICJhZGRFeHRlbnNpb24kMSIsICJzZXRTaXplTGltaXRzIiwgImxpbWl0cyIsICJkZWNvZGUiLCAiZGVjb2RlTXVsdGlwbGUiLCAiRkxPQVQzMl9PUFRJT05TIiwgInJvdW5kRmxvYXQzMiIsICJmbG9hdDMyTnVtYmVyIiwgInRleHRFbmNvZGVyIiwgImV4dGVuc2lvbnMiLCAiZXh0ZW5zaW9uQ2xhc3NlcyIsICJCdWZmZXIkMSIsICJoYXNOb2RlQnVmZmVyIiwgIkJ5dGVBcnJheUFsbG9jYXRlIiwgIkJ5dGVBcnJheSIsICJNQVhfU1RSVUNUVVJFUyIsICJNQVhfQlVGRkVSX1NJWkUiLCAidGhyb3dPbkl0ZXJhYmxlIiwgInRhcmdldFZpZXciLCAicG9zaXRpb24iLCAic2FmZUVuZCIsICJidW5kbGVkU3RyaW5ncyIsICJNQVhfQlVORExFX1NJWkUiLCAiaGFzTm9uTGF0aW4iLCAiUkVDT1JEX1NZTUJPTCIsICJFbmNvZGVyIiwgInNoYXJlZFN0cnVjdHVyZXMiLCAiaGFzU2hhcmVkVXBkYXRlIiwgInN0cnVjdHVyZXMiLCAiZW5jb2RlVXRmOCIsICJlbmNvZGVyIiwgImhhc1NoYXJlZFN0cnVjdHVyZXMiLCAibWF4U2hhcmVkU3RydWN0dXJlcyIsICJpc1NlcXVlbnRpYWwiLCAic2FtcGxpbmdQYWNrZWRWYWx1ZXMiLCAicGFja2VkT2JqZWN0TWFwIiwgInNoYXJlZFZhbHVlcyIsICJzaGFyZWRQYWNrZWRPYmplY3RNYXAiLCAicmVjb3JkSWRzVG9SZW1vdmUiLCAidHJhbnNpdGlvbnNDb3VudCIsICJzZXJpYWxpemF0aW9uc1NpbmNlVHJhbnNpdGlvblJlYnVpbGQiLCAiZW5jb2RlT3B0aW9ucyIsICJzaGFyZWRTdHJ1Y3R1cmVzTGVuZ3RoIiwgImtleXMiLCAibmV4dFRyYW5zaXRpb24iLCAidHJhbnNpdGlvbiIsICJmaW5kUmVwZXRpdGl2ZVN0cmluZ3MiLCAid3JpdGVBcnJheUhlYWRlciIsICJ2YWx1ZXNBcnJheSIsICJlbmNvZGUiLCAiVEhST1dfT05fSVRFUkFCTEUiLCAid3JpdGVCdW5kbGVzIiwgIm1ha2VSb29tIiwgInNlcmlhbGl6ZWQiLCAiaW5zZXJ0SWRzIiwgInJldHVybkJ1ZmZlciIsICJ0aHJlc2hvbGQiLCAic3RhdHVzIiwgInR5cGUiLCAicGFja2VkUG9zaXRpb24iLCAic3RyTGVuZ3RoIiwgImV4dFN0YXJ0IiwgIm1heEJ5dGVzIiwgInR3b0J5dGUiLCAiaGVhZGVyU2l6ZSIsICJjMSIsICJjMiIsICJzdHJQb3NpdGlvbiIsICJ1c2VGbG9hdDMyIiwgInhTaGlmdGVkIiwgInJlZmVyZWUiLCAiaWRzVG9JbnNlcnQiLCAiY29uc3RydWN0b3IiLCAieCIsICJ3cml0ZU9iamVjdCIsICJlbnRyeVZhbHVlIiwgImV4dGVuc2lvbkNsYXNzIiwgImVudHJ5IiwgImlzQmxvYiIsICJqc29uIiwgIndyaXRlQnVmZmVyIiwgInZhbHMiLCAib2JqZWN0T2Zmc2V0IiwgImhlYWRlclBvc2l0aW9uIiwgInNraXBWYWx1ZXMiLCAibmV3VHJhbnNpdGlvbnMiLCAicGFyZW50UmVjb3JkSWQiLCAicmVjb3JkSWQiLCAibmV3U2l6ZSIsICJuZXdCdWZmZXIiLCAiY2h1bmtUaHJlc2hvbGQiLCAiY29udGludWVkQ2h1bmtUaHJlc2hvbGQiLCAic3RhcnRFbmNvZGluZyIsICJlbmNvZGVPYmplY3RBc0l0ZXJhYmxlIiwgImVuY29kZU9iamVjdEFzQXN5bmNJdGVyYWJsZSIsICJpdGVyYXRlUHJvcGVydGllcyIsICJmaW5hbEl0ZXJhYmxlIiwgInVzZVJlY29yZHMiLCAid3JpdGVFbnRpdHlMZW5ndGgiLCAidHJ5RW5jb2RlIiwgInJlc3RhcnRFbmNvZGluZyIsICJyZXN0YXJ0IiwgImVuY29kZUl0ZXJhYmxlIiwgImVuY29kZWRWYWx1ZSIsICJyZWFkZXIiLCAibmV4dCIsICJhc3luY1ZhbHVlIiwgImxhc3RWZXJzaW9uIiwgInN0cnVjdHVyZXNDb3B5IiwgIlNoYXJlZERhdGEiLCAic2F2ZVJlc3VsdHMiLCAiZXhpc3RpbmdTaGFyZWQiLCAibWFqb3JWYWx1ZSIsICJ2ZXJzaW9uIiwgIkJsb2JDb25zdHJ1Y3RvciIsICJwYWNrZWRTdGF0dXMiLCAiaW5jbHVkZUtleXMiLCAiaXNMaXR0bGVFbmRpYW5NYWNoaW5lIiwgImRhdGUiLCAic2Vjb25kcyIsICJzZXQiLCAicmVnZXgiLCAiYXJyYXlCdWZmZXIiLCAidHlwZWRBcnJheSIsICJ0eXBlZEFycmF5RW5jb2RlciIsICJkZWZpbml0aW9ucyIsICJvZmZzZXQiLCAibmV4dElkIiwgImRpc3RhbmNlVG9Nb3ZlIiwgImxhc3RFbmQiLCAid3JpdGVTdHJpbmdzIiwgImFkZEV4dGVuc2lvbiIsICJkZWZhdWx0RW5jb2RlciIsICJlbmNvZGVBc0l0ZXJhYmxlIiwgImVuY29kZUFzQXN5bmNJdGVyYWJsZSIsICJORVZFUiIsICJBTFdBWVMiLCAiREVDSU1BTF9ST1VORCIsICJERUNJTUFMX0ZJVCIsICJSRVVTRV9CVUZGRVJfTU9ERSIsICJUSFJPV19PTl9JVEVSQUJMRSIsICJTdHJ1Y3R1cmVTY2FubmVyIiwgImRlY29kZXIiLCAia2luZCIsICJyZW1haW5pbmciLCAiZnJhbWUiLCAic291cmNlIiwgImVuZCIsICJsZW5ndGhPbmx5IiwgInN0YXJ0IiwgImJ5dGUiLCAibWFqb3IiLCAiaW5mbyIsICJ3aWR0aCIsICJ2YWx1ZSIsICJpIiwgIm9mZnNldFN0YXJ0IiwgInJlYWRlciIsICJfc3RyZWFtIiwgImFyZ3VtZW50IiwgImluZGV4IiwgImRlZmluaXRpb24iLCAiY29udGFpbmVyIiwgInN0cnVjdHVyZSIsICJjb21waWxlZCIsICJlbmNvZGVJdGVyIiwgIm9iamVjdEl0ZXJhdG9yIiwgIm9wdGlvbnMiLCAiZW5jb2RlSXRlclN5bmMiLCAiZW5jb2RlSXRlckFzeW5jIiwgImVuY29kZXIiLCAiRW5jb2RlciIsICJkZWNvZGVJdGVyIiwgImJ1ZmZlckl0ZXJhdG9yIiwgIkRlY29kZXIiLCAiY2h1bmtEZWNvZGVyIiwgIkNodW5rRGVjb2RlciIsICJmYXRhbEVycm9yIiwgInBhcnNlciIsICJjaHVuayIsICJlcnJvciIsICJlbmRFcnJvciIsICJtYXhJbmNvbXBsZXRlQnVmZmVyU2l6ZSIsICJsZW5ndGgiLCAibWF4SW5jb21wbGV0ZUJ1ZmZlclNpemVFcnJvciIsICJzaXplIiwgImJ1ZmZlciIsICJ2YWx1ZXMiLCAiY29weUVycm9yIl0KfQo=
