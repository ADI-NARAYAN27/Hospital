import {
  D as ri,
  E as ce,
  r as R,
  R as T,
  G as Ga,
  d as Ka,
  j as H,
  H as dw,
  o as vw,
  I as yw,
  J as mw,
  m as gw,
  A as bw,
  L as wh,
} from "./index-CYbVq9Hr.js";
function ob(e) {
  var t,
    r,
    n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var i = e.length;
      for (t = 0; t < i; t++)
        e[t] && (r = ob(e[t])) && (n && (n += " "), (n += r));
    } else for (r in e) e[r] && (n && (n += " "), (n += r));
  return n;
}
function te() {
  for (var e, t, r = 0, n = "", i = arguments.length; r < i; r++)
    (e = arguments[r]) && (t = ob(e)) && (n && (n += " "), (n += t));
  return n;
}
var Va, Oh;
function Ne() {
  if (Oh) return Va;
  Oh = 1;
  var e = Array.isArray;
  return ((Va = e), Va);
}
var Xa, _h;
function ub() {
  if (_h) return Xa;
  _h = 1;
  var e = typeof ri == "object" && ri && ri.Object === Object && ri;
  return ((Xa = e), Xa);
}
var Ya, Sh;
function ct() {
  if (Sh) return Ya;
  Sh = 1;
  var e = ub(),
    t = typeof self == "object" && self && self.Object === Object && self,
    r = e || t || Function("return this")();
  return ((Ya = r), Ya);
}
var Za, Ah;
function Hn() {
  if (Ah) return Za;
  Ah = 1;
  var e = ct(),
    t = e.Symbol;
  return ((Za = t), Za);
}
var Ja, Ph;
function xw() {
  if (Ph) return Ja;
  Ph = 1;
  var e = Hn(),
    t = Object.prototype,
    r = t.hasOwnProperty,
    n = t.toString,
    i = e ? e.toStringTag : void 0;
  function a(o) {
    var u = r.call(o, i),
      c = o[i];
    try {
      o[i] = void 0;
      var s = !0;
    } catch {}
    var f = n.call(o);
    return (s && (u ? (o[i] = c) : delete o[i]), f);
  }
  return ((Ja = a), Ja);
}
var Qa, Th;
function ww() {
  if (Th) return Qa;
  Th = 1;
  var e = Object.prototype,
    t = e.toString;
  function r(n) {
    return t.call(n);
  }
  return ((Qa = r), Qa);
}
var eo, Eh;
function xt() {
  if (Eh) return eo;
  Eh = 1;
  var e = Hn(),
    t = xw(),
    r = ww(),
    n = "[object Null]",
    i = "[object Undefined]",
    a = e ? e.toStringTag : void 0;
  function o(u) {
    return u == null
      ? u === void 0
        ? i
        : n
      : a && a in Object(u)
        ? t(u)
        : r(u);
  }
  return ((eo = o), eo);
}
var to, jh;
function wt() {
  if (jh) return to;
  jh = 1;
  function e(t) {
    return t != null && typeof t == "object";
  }
  return ((to = e), to);
}
var ro, Mh;
function qr() {
  if (Mh) return ro;
  Mh = 1;
  var e = xt(),
    t = wt(),
    r = "[object Symbol]";
  function n(i) {
    return typeof i == "symbol" || (t(i) && e(i) == r);
  }
  return ((ro = n), ro);
}
var no, Ch;
function vf() {
  if (Ch) return no;
  Ch = 1;
  var e = Ne(),
    t = qr(),
    r = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
    n = /^\w*$/;
  function i(a, o) {
    if (e(a)) return !1;
    var u = typeof a;
    return u == "number" || u == "symbol" || u == "boolean" || a == null || t(a)
      ? !0
      : n.test(a) || !r.test(a) || (o != null && a in Object(o));
  }
  return ((no = i), no);
}
var io, $h;
function jt() {
  if ($h) return io;
  $h = 1;
  function e(t) {
    var r = typeof t;
    return t != null && (r == "object" || r == "function");
  }
  return ((io = e), io);
}
var ao, Ih;
function yf() {
  if (Ih) return ao;
  Ih = 1;
  var e = xt(),
    t = jt(),
    r = "[object AsyncFunction]",
    n = "[object Function]",
    i = "[object GeneratorFunction]",
    a = "[object Proxy]";
  function o(u) {
    if (!t(u)) return !1;
    var c = e(u);
    return c == n || c == i || c == r || c == a;
  }
  return ((ao = o), ao);
}
var oo, kh;
function Ow() {
  if (kh) return oo;
  kh = 1;
  var e = ct(),
    t = e["__core-js_shared__"];
  return ((oo = t), oo);
}
var uo, Nh;
function _w() {
  if (Nh) return uo;
  Nh = 1;
  var e = Ow(),
    t = (function () {
      var n = /[^.]+$/.exec((e && e.keys && e.keys.IE_PROTO) || "");
      return n ? "Symbol(src)_1." + n : "";
    })();
  function r(n) {
    return !!t && t in n;
  }
  return ((uo = r), uo);
}
var co, Dh;
function cb() {
  if (Dh) return co;
  Dh = 1;
  var e = Function.prototype,
    t = e.toString;
  function r(n) {
    if (n != null) {
      try {
        return t.call(n);
      } catch {}
      try {
        return n + "";
      } catch {}
    }
    return "";
  }
  return ((co = r), co);
}
var so, Rh;
function Sw() {
  if (Rh) return so;
  Rh = 1;
  var e = yf(),
    t = _w(),
    r = jt(),
    n = cb(),
    i = /[\\^$.*+?()[\]{}|]/g,
    a = /^\[object .+?Constructor\]$/,
    o = Function.prototype,
    u = Object.prototype,
    c = o.toString,
    s = u.hasOwnProperty,
    f = RegExp(
      "^" +
        c
          .call(s)
          .replace(i, "\\$&")
          .replace(
            /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
            "$1.*?",
          ) +
        "$",
    );
  function l(h) {
    if (!r(h) || t(h)) return !1;
    var d = e(h) ? f : a;
    return d.test(n(h));
  }
  return ((so = l), so);
}
var lo, qh;
function Aw() {
  if (qh) return lo;
  qh = 1;
  function e(t, r) {
    return t == null ? void 0 : t[r];
  }
  return ((lo = e), lo);
}
var fo, Lh;
function Zt() {
  if (Lh) return fo;
  Lh = 1;
  var e = Sw(),
    t = Aw();
  function r(n, i) {
    var a = t(n, i);
    return e(a) ? a : void 0;
  }
  return ((fo = r), fo);
}
var ho, Bh;
function da() {
  if (Bh) return ho;
  Bh = 1;
  var e = Zt(),
    t = e(Object, "create");
  return ((ho = t), ho);
}
var po, Fh;
function Pw() {
  if (Fh) return po;
  Fh = 1;
  var e = da();
  function t() {
    ((this.__data__ = e ? e(null) : {}), (this.size = 0));
  }
  return ((po = t), po);
}
var vo, Uh;
function Tw() {
  if (Uh) return vo;
  Uh = 1;
  function e(t) {
    var r = this.has(t) && delete this.__data__[t];
    return ((this.size -= r ? 1 : 0), r);
  }
  return ((vo = e), vo);
}
var yo, Wh;
function Ew() {
  if (Wh) return yo;
  Wh = 1;
  var e = da(),
    t = "__lodash_hash_undefined__",
    r = Object.prototype,
    n = r.hasOwnProperty;
  function i(a) {
    var o = this.__data__;
    if (e) {
      var u = o[a];
      return u === t ? void 0 : u;
    }
    return n.call(o, a) ? o[a] : void 0;
  }
  return ((yo = i), yo);
}
var mo, zh;
function jw() {
  if (zh) return mo;
  zh = 1;
  var e = da(),
    t = Object.prototype,
    r = t.hasOwnProperty;
  function n(i) {
    var a = this.__data__;
    return e ? a[i] !== void 0 : r.call(a, i);
  }
  return ((mo = n), mo);
}
var go, Hh;
function Mw() {
  if (Hh) return go;
  Hh = 1;
  var e = da(),
    t = "__lodash_hash_undefined__";
  function r(n, i) {
    var a = this.__data__;
    return (
      (this.size += this.has(n) ? 0 : 1),
      (a[n] = e && i === void 0 ? t : i),
      this
    );
  }
  return ((go = r), go);
}
var bo, Gh;
function Cw() {
  if (Gh) return bo;
  Gh = 1;
  var e = Pw(),
    t = Tw(),
    r = Ew(),
    n = jw(),
    i = Mw();
  function a(o) {
    var u = -1,
      c = o == null ? 0 : o.length;
    for (this.clear(); ++u < c; ) {
      var s = o[u];
      this.set(s[0], s[1]);
    }
  }
  return (
    (a.prototype.clear = e),
    (a.prototype.delete = t),
    (a.prototype.get = r),
    (a.prototype.has = n),
    (a.prototype.set = i),
    (bo = a),
    bo
  );
}
var xo, Kh;
function $w() {
  if (Kh) return xo;
  Kh = 1;
  function e() {
    ((this.__data__ = []), (this.size = 0));
  }
  return ((xo = e), xo);
}
var wo, Vh;
function mf() {
  if (Vh) return wo;
  Vh = 1;
  function e(t, r) {
    return t === r || (t !== t && r !== r);
  }
  return ((wo = e), wo);
}
var Oo, Xh;
function va() {
  if (Xh) return Oo;
  Xh = 1;
  var e = mf();
  function t(r, n) {
    for (var i = r.length; i--; ) if (e(r[i][0], n)) return i;
    return -1;
  }
  return ((Oo = t), Oo);
}
var _o, Yh;
function Iw() {
  if (Yh) return _o;
  Yh = 1;
  var e = va(),
    t = Array.prototype,
    r = t.splice;
  function n(i) {
    var a = this.__data__,
      o = e(a, i);
    if (o < 0) return !1;
    var u = a.length - 1;
    return (o == u ? a.pop() : r.call(a, o, 1), --this.size, !0);
  }
  return ((_o = n), _o);
}
var So, Zh;
function kw() {
  if (Zh) return So;
  Zh = 1;
  var e = va();
  function t(r) {
    var n = this.__data__,
      i = e(n, r);
    return i < 0 ? void 0 : n[i][1];
  }
  return ((So = t), So);
}
var Ao, Jh;
function Nw() {
  if (Jh) return Ao;
  Jh = 1;
  var e = va();
  function t(r) {
    return e(this.__data__, r) > -1;
  }
  return ((Ao = t), Ao);
}
var Po, Qh;
function Dw() {
  if (Qh) return Po;
  Qh = 1;
  var e = va();
  function t(r, n) {
    var i = this.__data__,
      a = e(i, r);
    return (a < 0 ? (++this.size, i.push([r, n])) : (i[a][1] = n), this);
  }
  return ((Po = t), Po);
}
var To, ep;
function ya() {
  if (ep) return To;
  ep = 1;
  var e = $w(),
    t = Iw(),
    r = kw(),
    n = Nw(),
    i = Dw();
  function a(o) {
    var u = -1,
      c = o == null ? 0 : o.length;
    for (this.clear(); ++u < c; ) {
      var s = o[u];
      this.set(s[0], s[1]);
    }
  }
  return (
    (a.prototype.clear = e),
    (a.prototype.delete = t),
    (a.prototype.get = r),
    (a.prototype.has = n),
    (a.prototype.set = i),
    (To = a),
    To
  );
}
var Eo, tp;
function gf() {
  if (tp) return Eo;
  tp = 1;
  var e = Zt(),
    t = ct(),
    r = e(t, "Map");
  return ((Eo = r), Eo);
}
var jo, rp;
function Rw() {
  if (rp) return jo;
  rp = 1;
  var e = Cw(),
    t = ya(),
    r = gf();
  function n() {
    ((this.size = 0),
      (this.__data__ = {
        hash: new e(),
        map: new (r || t)(),
        string: new e(),
      }));
  }
  return ((jo = n), jo);
}
var Mo, np;
function qw() {
  if (np) return Mo;
  np = 1;
  function e(t) {
    var r = typeof t;
    return r == "string" || r == "number" || r == "symbol" || r == "boolean"
      ? t !== "__proto__"
      : t === null;
  }
  return ((Mo = e), Mo);
}
var Co, ip;
function ma() {
  if (ip) return Co;
  ip = 1;
  var e = qw();
  function t(r, n) {
    var i = r.__data__;
    return e(n) ? i[typeof n == "string" ? "string" : "hash"] : i.map;
  }
  return ((Co = t), Co);
}
var $o, ap;
function Lw() {
  if (ap) return $o;
  ap = 1;
  var e = ma();
  function t(r) {
    var n = e(this, r).delete(r);
    return ((this.size -= n ? 1 : 0), n);
  }
  return (($o = t), $o);
}
var Io, op;
function Bw() {
  if (op) return Io;
  op = 1;
  var e = ma();
  function t(r) {
    return e(this, r).get(r);
  }
  return ((Io = t), Io);
}
var ko, up;
function Fw() {
  if (up) return ko;
  up = 1;
  var e = ma();
  function t(r) {
    return e(this, r).has(r);
  }
  return ((ko = t), ko);
}
var No, cp;
function Uw() {
  if (cp) return No;
  cp = 1;
  var e = ma();
  function t(r, n) {
    var i = e(this, r),
      a = i.size;
    return (i.set(r, n), (this.size += i.size == a ? 0 : 1), this);
  }
  return ((No = t), No);
}
var Do, sp;
function bf() {
  if (sp) return Do;
  sp = 1;
  var e = Rw(),
    t = Lw(),
    r = Bw(),
    n = Fw(),
    i = Uw();
  function a(o) {
    var u = -1,
      c = o == null ? 0 : o.length;
    for (this.clear(); ++u < c; ) {
      var s = o[u];
      this.set(s[0], s[1]);
    }
  }
  return (
    (a.prototype.clear = e),
    (a.prototype.delete = t),
    (a.prototype.get = r),
    (a.prototype.has = n),
    (a.prototype.set = i),
    (Do = a),
    Do
  );
}
var Ro, lp;
function sb() {
  if (lp) return Ro;
  lp = 1;
  var e = bf(),
    t = "Expected a function";
  function r(n, i) {
    if (typeof n != "function" || (i != null && typeof i != "function"))
      throw new TypeError(t);
    var a = function () {
      var o = arguments,
        u = i ? i.apply(this, o) : o[0],
        c = a.cache;
      if (c.has(u)) return c.get(u);
      var s = n.apply(this, o);
      return ((a.cache = c.set(u, s) || c), s);
    };
    return ((a.cache = new (r.Cache || e)()), a);
  }
  return ((r.Cache = e), (Ro = r), Ro);
}
var qo, fp;
function Ww() {
  if (fp) return qo;
  fp = 1;
  var e = sb(),
    t = 500;
  function r(n) {
    var i = e(n, function (o) {
        return (a.size === t && a.clear(), o);
      }),
      a = i.cache;
    return i;
  }
  return ((qo = r), qo);
}
var Lo, hp;
function zw() {
  if (hp) return Lo;
  hp = 1;
  var e = Ww(),
    t =
      /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
    r = /\\(\\)?/g,
    n = e(function (i) {
      var a = [];
      return (
        i.charCodeAt(0) === 46 && a.push(""),
        i.replace(t, function (o, u, c, s) {
          a.push(c ? s.replace(r, "$1") : u || o);
        }),
        a
      );
    });
  return ((Lo = n), Lo);
}
var Bo, pp;
function xf() {
  if (pp) return Bo;
  pp = 1;
  function e(t, r) {
    for (var n = -1, i = t == null ? 0 : t.length, a = Array(i); ++n < i; )
      a[n] = r(t[n], n, t);
    return a;
  }
  return ((Bo = e), Bo);
}
var Fo, dp;
function Hw() {
  if (dp) return Fo;
  dp = 1;
  var e = Hn(),
    t = xf(),
    r = Ne(),
    n = qr(),
    i = e ? e.prototype : void 0,
    a = i ? i.toString : void 0;
  function o(u) {
    if (typeof u == "string") return u;
    if (r(u)) return t(u, o) + "";
    if (n(u)) return a ? a.call(u) : "";
    var c = u + "";
    return c == "0" && 1 / u == -1 / 0 ? "-0" : c;
  }
  return ((Fo = o), Fo);
}
var Uo, vp;
function lb() {
  if (vp) return Uo;
  vp = 1;
  var e = Hw();
  function t(r) {
    return r == null ? "" : e(r);
  }
  return ((Uo = t), Uo);
}
var Wo, yp;
function fb() {
  if (yp) return Wo;
  yp = 1;
  var e = Ne(),
    t = vf(),
    r = zw(),
    n = lb();
  function i(a, o) {
    return e(a) ? a : t(a, o) ? [a] : r(n(a));
  }
  return ((Wo = i), Wo);
}
var zo, mp;
function ga() {
  if (mp) return zo;
  mp = 1;
  var e = qr();
  function t(r) {
    if (typeof r == "string" || e(r)) return r;
    var n = r + "";
    return n == "0" && 1 / r == -1 / 0 ? "-0" : n;
  }
  return ((zo = t), zo);
}
var Ho, gp;
function wf() {
  if (gp) return Ho;
  gp = 1;
  var e = fb(),
    t = ga();
  function r(n, i) {
    i = e(i, n);
    for (var a = 0, o = i.length; n != null && a < o; ) n = n[t(i[a++])];
    return a && a == o ? n : void 0;
  }
  return ((Ho = r), Ho);
}
var Go, bp;
function hb() {
  if (bp) return Go;
  bp = 1;
  var e = wf();
  function t(r, n, i) {
    var a = r == null ? void 0 : e(r, n);
    return a === void 0 ? i : a;
  }
  return ((Go = t), Go);
}
var Gw = hb();
const Ge = ce(Gw);
var Ko, xp;
function Kw() {
  if (xp) return Ko;
  xp = 1;
  function e(t) {
    return t == null;
  }
  return ((Ko = e), Ko);
}
var Vw = Kw();
const J = ce(Vw);
var Vo, wp;
function Xw() {
  if (wp) return Vo;
  wp = 1;
  var e = xt(),
    t = Ne(),
    r = wt(),
    n = "[object String]";
  function i(a) {
    return typeof a == "string" || (!t(a) && r(a) && e(a) == n);
  }
  return ((Vo = i), Vo);
}
var Yw = Xw();
const Gt = ce(Yw);
var Zw = yf();
const Z = ce(Zw);
var Jw = jt();
const Lr = ce(Jw);
var Xo = { exports: {} },
  ne = {};
/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Op;
function Qw() {
  if (Op) return ne;
  Op = 1;
  var e = Symbol.for("react.element"),
    t = Symbol.for("react.portal"),
    r = Symbol.for("react.fragment"),
    n = Symbol.for("react.strict_mode"),
    i = Symbol.for("react.profiler"),
    a = Symbol.for("react.provider"),
    o = Symbol.for("react.context"),
    u = Symbol.for("react.server_context"),
    c = Symbol.for("react.forward_ref"),
    s = Symbol.for("react.suspense"),
    f = Symbol.for("react.suspense_list"),
    l = Symbol.for("react.memo"),
    h = Symbol.for("react.lazy"),
    d = Symbol.for("react.offscreen"),
    y;
  y = Symbol.for("react.module.reference");
  function v(p) {
    if (typeof p == "object" && p !== null) {
      var b = p.$$typeof;
      switch (b) {
        case e:
          switch (((p = p.type), p)) {
            case r:
            case i:
            case n:
            case s:
            case f:
              return p;
            default:
              switch (((p = p && p.$$typeof), p)) {
                case u:
                case o:
                case c:
                case h:
                case l:
                case a:
                  return p;
                default:
                  return b;
              }
          }
        case t:
          return b;
      }
    }
  }
  return (
    (ne.ContextConsumer = o),
    (ne.ContextProvider = a),
    (ne.Element = e),
    (ne.ForwardRef = c),
    (ne.Fragment = r),
    (ne.Lazy = h),
    (ne.Memo = l),
    (ne.Portal = t),
    (ne.Profiler = i),
    (ne.StrictMode = n),
    (ne.Suspense = s),
    (ne.SuspenseList = f),
    (ne.isAsyncMode = function () {
      return !1;
    }),
    (ne.isConcurrentMode = function () {
      return !1;
    }),
    (ne.isContextConsumer = function (p) {
      return v(p) === o;
    }),
    (ne.isContextProvider = function (p) {
      return v(p) === a;
    }),
    (ne.isElement = function (p) {
      return typeof p == "object" && p !== null && p.$$typeof === e;
    }),
    (ne.isForwardRef = function (p) {
      return v(p) === c;
    }),
    (ne.isFragment = function (p) {
      return v(p) === r;
    }),
    (ne.isLazy = function (p) {
      return v(p) === h;
    }),
    (ne.isMemo = function (p) {
      return v(p) === l;
    }),
    (ne.isPortal = function (p) {
      return v(p) === t;
    }),
    (ne.isProfiler = function (p) {
      return v(p) === i;
    }),
    (ne.isStrictMode = function (p) {
      return v(p) === n;
    }),
    (ne.isSuspense = function (p) {
      return v(p) === s;
    }),
    (ne.isSuspenseList = function (p) {
      return v(p) === f;
    }),
    (ne.isValidElementType = function (p) {
      return (
        typeof p == "string" ||
        typeof p == "function" ||
        p === r ||
        p === i ||
        p === n ||
        p === s ||
        p === f ||
        p === d ||
        (typeof p == "object" &&
          p !== null &&
          (p.$$typeof === h ||
            p.$$typeof === l ||
            p.$$typeof === a ||
            p.$$typeof === o ||
            p.$$typeof === c ||
            p.$$typeof === y ||
            p.getModuleId !== void 0))
      );
    }),
    (ne.typeOf = v),
    ne
  );
}
var _p;
function eO() {
  return (_p || ((_p = 1), (Xo.exports = Qw())), Xo.exports);
}
var tO = eO(),
  Yo,
  Sp;
function pb() {
  if (Sp) return Yo;
  Sp = 1;
  var e = xt(),
    t = wt(),
    r = "[object Number]";
  function n(i) {
    return typeof i == "number" || (t(i) && e(i) == r);
  }
  return ((Yo = n), Yo);
}
var Zo, Ap;
function rO() {
  if (Ap) return Zo;
  Ap = 1;
  var e = pb();
  function t(r) {
    return e(r) && r != +r;
  }
  return ((Zo = t), Zo);
}
var nO = rO();
const Gn = ce(nO);
var iO = pb();
const aO = ce(iO);
var rt = function (t) {
    return t === 0 ? 0 : t > 0 ? 1 : -1;
  },
  Bt = function (t) {
    return Gt(t) && t.indexOf("%") === t.length - 1;
  },
  q = function (t) {
    return aO(t) && !Gn(t);
  },
  oO = function (t) {
    return J(t);
  },
  Oe = function (t) {
    return q(t) || Gt(t);
  },
  uO = 0,
  Kn = function (t) {
    var r = ++uO;
    return "".concat(t || "").concat(r);
  },
  Kt = function (t, r) {
    var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0,
      i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
    if (!q(t) && !Gt(t)) return n;
    var a;
    if (Bt(t)) {
      var o = t.indexOf("%");
      a = (r * parseFloat(t.slice(0, o))) / 100;
    } else a = +t;
    return (Gn(a) && (a = n), i && a > r && (a = r), a);
  },
  At = function (t) {
    if (!t) return null;
    var r = Object.keys(t);
    return r && r.length ? t[r[0]] : null;
  },
  cO = function (t) {
    if (!Array.isArray(t)) return !1;
    for (var r = t.length, n = {}, i = 0; i < r; i++)
      if (!n[t[i]]) n[t[i]] = !0;
      else return !0;
    return !1;
  },
  et = function (t, r) {
    return q(t) && q(r)
      ? function (n) {
          return t + n * (r - t);
        }
      : function () {
          return r;
        };
  };
function yi(e, t, r) {
  return !e || !e.length
    ? null
    : e.find(function (n) {
        return n && (typeof t == "function" ? t(n) : Ge(n, t)) === r;
      });
}
var sO = function (t, r) {
  return q(t) && q(r)
    ? t - r
    : Gt(t) && Gt(r)
      ? t.localeCompare(r)
      : t instanceof Date && r instanceof Date
        ? t.getTime() - r.getTime()
        : String(t).localeCompare(String(r));
};
function lr(e, t) {
  for (var r in e)
    if (
      {}.hasOwnProperty.call(e, r) &&
      (!{}.hasOwnProperty.call(t, r) || e[r] !== t[r])
    )
      return !1;
  for (var n in t)
    if ({}.hasOwnProperty.call(t, n) && !{}.hasOwnProperty.call(e, n))
      return !1;
  return !0;
}
function Xs(e) {
  "@babel/helpers - typeof";
  return (
    (Xs =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Xs(e)
  );
}
var lO = ["viewBox", "children"],
  fO = [
    "aria-activedescendant",
    "aria-atomic",
    "aria-autocomplete",
    "aria-busy",
    "aria-checked",
    "aria-colcount",
    "aria-colindex",
    "aria-colspan",
    "aria-controls",
    "aria-current",
    "aria-describedby",
    "aria-details",
    "aria-disabled",
    "aria-errormessage",
    "aria-expanded",
    "aria-flowto",
    "aria-haspopup",
    "aria-hidden",
    "aria-invalid",
    "aria-keyshortcuts",
    "aria-label",
    "aria-labelledby",
    "aria-level",
    "aria-live",
    "aria-modal",
    "aria-multiline",
    "aria-multiselectable",
    "aria-orientation",
    "aria-owns",
    "aria-placeholder",
    "aria-posinset",
    "aria-pressed",
    "aria-readonly",
    "aria-relevant",
    "aria-required",
    "aria-roledescription",
    "aria-rowcount",
    "aria-rowindex",
    "aria-rowspan",
    "aria-selected",
    "aria-setsize",
    "aria-sort",
    "aria-valuemax",
    "aria-valuemin",
    "aria-valuenow",
    "aria-valuetext",
    "className",
    "color",
    "height",
    "id",
    "lang",
    "max",
    "media",
    "method",
    "min",
    "name",
    "style",
    "target",
    "width",
    "role",
    "tabIndex",
    "accentHeight",
    "accumulate",
    "additive",
    "alignmentBaseline",
    "allowReorder",
    "alphabetic",
    "amplitude",
    "arabicForm",
    "ascent",
    "attributeName",
    "attributeType",
    "autoReverse",
    "azimuth",
    "baseFrequency",
    "baselineShift",
    "baseProfile",
    "bbox",
    "begin",
    "bias",
    "by",
    "calcMode",
    "capHeight",
    "clip",
    "clipPath",
    "clipPathUnits",
    "clipRule",
    "colorInterpolation",
    "colorInterpolationFilters",
    "colorProfile",
    "colorRendering",
    "contentScriptType",
    "contentStyleType",
    "cursor",
    "cx",
    "cy",
    "d",
    "decelerate",
    "descent",
    "diffuseConstant",
    "direction",
    "display",
    "divisor",
    "dominantBaseline",
    "dur",
    "dx",
    "dy",
    "edgeMode",
    "elevation",
    "enableBackground",
    "end",
    "exponent",
    "externalResourcesRequired",
    "fill",
    "fillOpacity",
    "fillRule",
    "filter",
    "filterRes",
    "filterUnits",
    "floodColor",
    "floodOpacity",
    "focusable",
    "fontFamily",
    "fontSize",
    "fontSizeAdjust",
    "fontStretch",
    "fontStyle",
    "fontVariant",
    "fontWeight",
    "format",
    "from",
    "fx",
    "fy",
    "g1",
    "g2",
    "glyphName",
    "glyphOrientationHorizontal",
    "glyphOrientationVertical",
    "glyphRef",
    "gradientTransform",
    "gradientUnits",
    "hanging",
    "horizAdvX",
    "horizOriginX",
    "href",
    "ideographic",
    "imageRendering",
    "in2",
    "in",
    "intercept",
    "k1",
    "k2",
    "k3",
    "k4",
    "k",
    "kernelMatrix",
    "kernelUnitLength",
    "kerning",
    "keyPoints",
    "keySplines",
    "keyTimes",
    "lengthAdjust",
    "letterSpacing",
    "lightingColor",
    "limitingConeAngle",
    "local",
    "markerEnd",
    "markerHeight",
    "markerMid",
    "markerStart",
    "markerUnits",
    "markerWidth",
    "mask",
    "maskContentUnits",
    "maskUnits",
    "mathematical",
    "mode",
    "numOctaves",
    "offset",
    "opacity",
    "operator",
    "order",
    "orient",
    "orientation",
    "origin",
    "overflow",
    "overlinePosition",
    "overlineThickness",
    "paintOrder",
    "panose1",
    "pathLength",
    "patternContentUnits",
    "patternTransform",
    "patternUnits",
    "pointerEvents",
    "pointsAtX",
    "pointsAtY",
    "pointsAtZ",
    "preserveAlpha",
    "preserveAspectRatio",
    "primitiveUnits",
    "r",
    "radius",
    "refX",
    "refY",
    "renderingIntent",
    "repeatCount",
    "repeatDur",
    "requiredExtensions",
    "requiredFeatures",
    "restart",
    "result",
    "rotate",
    "rx",
    "ry",
    "seed",
    "shapeRendering",
    "slope",
    "spacing",
    "specularConstant",
    "specularExponent",
    "speed",
    "spreadMethod",
    "startOffset",
    "stdDeviation",
    "stemh",
    "stemv",
    "stitchTiles",
    "stopColor",
    "stopOpacity",
    "strikethroughPosition",
    "strikethroughThickness",
    "string",
    "stroke",
    "strokeDasharray",
    "strokeDashoffset",
    "strokeLinecap",
    "strokeLinejoin",
    "strokeMiterlimit",
    "strokeOpacity",
    "strokeWidth",
    "surfaceScale",
    "systemLanguage",
    "tableValues",
    "targetX",
    "targetY",
    "textAnchor",
    "textDecoration",
    "textLength",
    "textRendering",
    "to",
    "transform",
    "u1",
    "u2",
    "underlinePosition",
    "underlineThickness",
    "unicode",
    "unicodeBidi",
    "unicodeRange",
    "unitsPerEm",
    "vAlphabetic",
    "values",
    "vectorEffect",
    "version",
    "vertAdvY",
    "vertOriginX",
    "vertOriginY",
    "vHanging",
    "vIdeographic",
    "viewTarget",
    "visibility",
    "vMathematical",
    "widths",
    "wordSpacing",
    "writingMode",
    "x1",
    "x2",
    "x",
    "xChannelSelector",
    "xHeight",
    "xlinkActuate",
    "xlinkArcrole",
    "xlinkHref",
    "xlinkRole",
    "xlinkShow",
    "xlinkTitle",
    "xlinkType",
    "xmlBase",
    "xmlLang",
    "xmlns",
    "xmlnsXlink",
    "xmlSpace",
    "y1",
    "y2",
    "y",
    "yChannelSelector",
    "z",
    "zoomAndPan",
    "ref",
    "key",
    "angle",
  ],
  Pp = ["points", "pathLength"],
  Jo = { svg: lO, polygon: Pp, polyline: Pp },
  Of = [
    "dangerouslySetInnerHTML",
    "onCopy",
    "onCopyCapture",
    "onCut",
    "onCutCapture",
    "onPaste",
    "onPasteCapture",
    "onCompositionEnd",
    "onCompositionEndCapture",
    "onCompositionStart",
    "onCompositionStartCapture",
    "onCompositionUpdate",
    "onCompositionUpdateCapture",
    "onFocus",
    "onFocusCapture",
    "onBlur",
    "onBlurCapture",
    "onChange",
    "onChangeCapture",
    "onBeforeInput",
    "onBeforeInputCapture",
    "onInput",
    "onInputCapture",
    "onReset",
    "onResetCapture",
    "onSubmit",
    "onSubmitCapture",
    "onInvalid",
    "onInvalidCapture",
    "onLoad",
    "onLoadCapture",
    "onError",
    "onErrorCapture",
    "onKeyDown",
    "onKeyDownCapture",
    "onKeyPress",
    "onKeyPressCapture",
    "onKeyUp",
    "onKeyUpCapture",
    "onAbort",
    "onAbortCapture",
    "onCanPlay",
    "onCanPlayCapture",
    "onCanPlayThrough",
    "onCanPlayThroughCapture",
    "onDurationChange",
    "onDurationChangeCapture",
    "onEmptied",
    "onEmptiedCapture",
    "onEncrypted",
    "onEncryptedCapture",
    "onEnded",
    "onEndedCapture",
    "onLoadedData",
    "onLoadedDataCapture",
    "onLoadedMetadata",
    "onLoadedMetadataCapture",
    "onLoadStart",
    "onLoadStartCapture",
    "onPause",
    "onPauseCapture",
    "onPlay",
    "onPlayCapture",
    "onPlaying",
    "onPlayingCapture",
    "onProgress",
    "onProgressCapture",
    "onRateChange",
    "onRateChangeCapture",
    "onSeeked",
    "onSeekedCapture",
    "onSeeking",
    "onSeekingCapture",
    "onStalled",
    "onStalledCapture",
    "onSuspend",
    "onSuspendCapture",
    "onTimeUpdate",
    "onTimeUpdateCapture",
    "onVolumeChange",
    "onVolumeChangeCapture",
    "onWaiting",
    "onWaitingCapture",
    "onAuxClick",
    "onAuxClickCapture",
    "onClick",
    "onClickCapture",
    "onContextMenu",
    "onContextMenuCapture",
    "onDoubleClick",
    "onDoubleClickCapture",
    "onDrag",
    "onDragCapture",
    "onDragEnd",
    "onDragEndCapture",
    "onDragEnter",
    "onDragEnterCapture",
    "onDragExit",
    "onDragExitCapture",
    "onDragLeave",
    "onDragLeaveCapture",
    "onDragOver",
    "onDragOverCapture",
    "onDragStart",
    "onDragStartCapture",
    "onDrop",
    "onDropCapture",
    "onMouseDown",
    "onMouseDownCapture",
    "onMouseEnter",
    "onMouseLeave",
    "onMouseMove",
    "onMouseMoveCapture",
    "onMouseOut",
    "onMouseOutCapture",
    "onMouseOver",
    "onMouseOverCapture",
    "onMouseUp",
    "onMouseUpCapture",
    "onSelect",
    "onSelectCapture",
    "onTouchCancel",
    "onTouchCancelCapture",
    "onTouchEnd",
    "onTouchEndCapture",
    "onTouchMove",
    "onTouchMoveCapture",
    "onTouchStart",
    "onTouchStartCapture",
    "onPointerDown",
    "onPointerDownCapture",
    "onPointerMove",
    "onPointerMoveCapture",
    "onPointerUp",
    "onPointerUpCapture",
    "onPointerCancel",
    "onPointerCancelCapture",
    "onPointerEnter",
    "onPointerEnterCapture",
    "onPointerLeave",
    "onPointerLeaveCapture",
    "onPointerOver",
    "onPointerOverCapture",
    "onPointerOut",
    "onPointerOutCapture",
    "onGotPointerCapture",
    "onGotPointerCaptureCapture",
    "onLostPointerCapture",
    "onLostPointerCaptureCapture",
    "onScroll",
    "onScrollCapture",
    "onWheel",
    "onWheelCapture",
    "onAnimationStart",
    "onAnimationStartCapture",
    "onAnimationEnd",
    "onAnimationEndCapture",
    "onAnimationIteration",
    "onAnimationIterationCapture",
    "onTransitionEnd",
    "onTransitionEndCapture",
  ],
  mi = function (t, r) {
    if (!t || typeof t == "function" || typeof t == "boolean") return null;
    var n = t;
    if ((R.isValidElement(t) && (n = t.props), !Lr(n))) return null;
    var i = {};
    return (
      Object.keys(n).forEach(function (a) {
        Of.includes(a) &&
          (i[a] =
            r ||
            function (o) {
              return n[a](n, o);
            });
      }),
      i
    );
  },
  hO = function (t, r, n) {
    return function (i) {
      return (t(r, n, i), null);
    };
  },
  gi = function (t, r, n) {
    if (!Lr(t) || Xs(t) !== "object") return null;
    var i = null;
    return (
      Object.keys(t).forEach(function (a) {
        var o = t[a];
        Of.includes(a) &&
          typeof o == "function" &&
          (i || (i = {}), (i[a] = hO(o, r, n)));
      }),
      i
    );
  },
  pO = ["children"],
  dO = ["children"];
function Tp(e, t) {
  if (e == null) return {};
  var r = vO(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function vO(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function Ys(e) {
  "@babel/helpers - typeof";
  return (
    (Ys =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Ys(e)
  );
}
var Ep = {
    click: "onClick",
    mousedown: "onMouseDown",
    mouseup: "onMouseUp",
    mouseover: "onMouseOver",
    mousemove: "onMouseMove",
    mouseout: "onMouseOut",
    mouseenter: "onMouseEnter",
    mouseleave: "onMouseLeave",
    touchcancel: "onTouchCancel",
    touchend: "onTouchEnd",
    touchmove: "onTouchMove",
    touchstart: "onTouchStart",
    contextmenu: "onContextMenu",
    dblclick: "onDoubleClick",
  },
  pt = function (t) {
    return typeof t == "string"
      ? t
      : t
        ? t.displayName || t.name || "Component"
        : "";
  },
  jp = null,
  Qo = null,
  _f = function e(t) {
    if (t === jp && Array.isArray(Qo)) return Qo;
    var r = [];
    return (
      R.Children.forEach(t, function (n) {
        J(n) ||
          (tO.isFragment(n) ? (r = r.concat(e(n.props.children))) : r.push(n));
      }),
      (Qo = r),
      (jp = t),
      r
    );
  };
function Ke(e, t) {
  var r = [],
    n = [];
  return (
    Array.isArray(t)
      ? (n = t.map(function (i) {
          return pt(i);
        }))
      : (n = [pt(t)]),
    _f(e).forEach(function (i) {
      var a = Ge(i, "type.displayName") || Ge(i, "type.name");
      n.indexOf(a) !== -1 && r.push(i);
    }),
    r
  );
}
function Le(e, t) {
  var r = Ke(e, t);
  return r && r[0];
}
var Mp = function (t) {
    if (!t || !t.props) return !1;
    var r = t.props,
      n = r.width,
      i = r.height;
    return !(!q(n) || n <= 0 || !q(i) || i <= 0);
  },
  yO = [
    "a",
    "altGlyph",
    "altGlyphDef",
    "altGlyphItem",
    "animate",
    "animateColor",
    "animateMotion",
    "animateTransform",
    "circle",
    "clipPath",
    "color-profile",
    "cursor",
    "defs",
    "desc",
    "ellipse",
    "feBlend",
    "feColormatrix",
    "feComponentTransfer",
    "feComposite",
    "feConvolveMatrix",
    "feDiffuseLighting",
    "feDisplacementMap",
    "feDistantLight",
    "feFlood",
    "feFuncA",
    "feFuncB",
    "feFuncG",
    "feFuncR",
    "feGaussianBlur",
    "feImage",
    "feMerge",
    "feMergeNode",
    "feMorphology",
    "feOffset",
    "fePointLight",
    "feSpecularLighting",
    "feSpotLight",
    "feTile",
    "feTurbulence",
    "filter",
    "font",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-url",
    "foreignObject",
    "g",
    "glyph",
    "glyphRef",
    "hkern",
    "image",
    "line",
    "lineGradient",
    "marker",
    "mask",
    "metadata",
    "missing-glyph",
    "mpath",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "radialGradient",
    "rect",
    "script",
    "set",
    "stop",
    "style",
    "svg",
    "switch",
    "symbol",
    "text",
    "textPath",
    "title",
    "tref",
    "tspan",
    "use",
    "view",
    "vkern",
  ],
  mO = function (t) {
    return t && t.type && Gt(t.type) && yO.indexOf(t.type) >= 0;
  },
  gO = function (t) {
    return t && Ys(t) === "object" && "clipDot" in t;
  },
  bO = function (t, r, n, i) {
    var a,
      o = (a = Jo == null ? void 0 : Jo[i]) !== null && a !== void 0 ? a : [];
    return (
      r.startsWith("data-") ||
      (!Z(t) && ((i && o.includes(r)) || fO.includes(r))) ||
      (n && Of.includes(r))
    );
  },
  Q = function (t, r, n) {
    if (!t || typeof t == "function" || typeof t == "boolean") return null;
    var i = t;
    if ((R.isValidElement(t) && (i = t.props), !Lr(i))) return null;
    var a = {};
    return (
      Object.keys(i).forEach(function (o) {
        var u;
        bO((u = i) === null || u === void 0 ? void 0 : u[o], o, r, n) &&
          (a[o] = i[o]);
      }),
      a
    );
  },
  Zs = function e(t, r) {
    if (t === r) return !0;
    var n = R.Children.count(t);
    if (n !== R.Children.count(r)) return !1;
    if (n === 0) return !0;
    if (n === 1)
      return Cp(Array.isArray(t) ? t[0] : t, Array.isArray(r) ? r[0] : r);
    for (var i = 0; i < n; i++) {
      var a = t[i],
        o = r[i];
      if (Array.isArray(a) || Array.isArray(o)) {
        if (!e(a, o)) return !1;
      } else if (!Cp(a, o)) return !1;
    }
    return !0;
  },
  Cp = function (t, r) {
    if (J(t) && J(r)) return !0;
    if (!J(t) && !J(r)) {
      var n = t.props || {},
        i = n.children,
        a = Tp(n, pO),
        o = r.props || {},
        u = o.children,
        c = Tp(o, dO);
      return i && u ? lr(a, c) && Zs(i, u) : !i && !u ? lr(a, c) : !1;
    }
    return !1;
  },
  $p = function (t, r) {
    var n = [],
      i = {};
    return (
      _f(t).forEach(function (a, o) {
        if (mO(a)) n.push(a);
        else if (a) {
          var u = pt(a.type),
            c = r[u] || {},
            s = c.handler,
            f = c.once;
          if (s && (!f || !i[u])) {
            var l = s(a, u, o);
            (n.push(l), (i[u] = !0));
          }
        }
      }),
      n
    );
  },
  xO = function (t) {
    var r = t && t.type;
    return r && Ep[r] ? Ep[r] : null;
  },
  wO = function (t, r) {
    return _f(r).indexOf(t);
  },
  OO = [
    "children",
    "width",
    "height",
    "viewBox",
    "className",
    "style",
    "title",
    "desc",
  ];
function Js() {
  return (
    (Js = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Js.apply(this, arguments)
  );
}
function _O(e, t) {
  if (e == null) return {};
  var r = SO(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function SO(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function Qs(e) {
  var t = e.children,
    r = e.width,
    n = e.height,
    i = e.viewBox,
    a = e.className,
    o = e.style,
    u = e.title,
    c = e.desc,
    s = _O(e, OO),
    f = i || { width: r, height: n, x: 0, y: 0 },
    l = te("recharts-surface", a);
  return T.createElement(
    "svg",
    Js({}, Q(s, !0, "svg"), {
      className: l,
      width: r,
      height: n,
      style: o,
      viewBox: ""
        .concat(f.x, " ")
        .concat(f.y, " ")
        .concat(f.width, " ")
        .concat(f.height),
    }),
    T.createElement("title", null, u),
    T.createElement("desc", null, c),
    t,
  );
}
var AO = ["children", "className"];
function el() {
  return (
    (el = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    el.apply(this, arguments)
  );
}
function PO(e, t) {
  if (e == null) return {};
  var r = TO(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function TO(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var de = T.forwardRef(function (e, t) {
    var r = e.children,
      n = e.className,
      i = PO(e, AO),
      a = te("recharts-layer", n);
    return T.createElement("g", el({ className: a }, Q(i, !0), { ref: t }), r);
  }),
  dt = function (t, r) {
    for (
      var n = arguments.length, i = new Array(n > 2 ? n - 2 : 0), a = 2;
      a < n;
      a++
    )
      i[a - 2] = arguments[a];
  },
  eu,
  Ip;
function EO() {
  if (Ip) return eu;
  Ip = 1;
  function e(t, r, n) {
    var i = -1,
      a = t.length;
    (r < 0 && (r = -r > a ? 0 : a + r),
      (n = n > a ? a : n),
      n < 0 && (n += a),
      (a = r > n ? 0 : (n - r) >>> 0),
      (r >>>= 0));
    for (var o = Array(a); ++i < a; ) o[i] = t[i + r];
    return o;
  }
  return ((eu = e), eu);
}
var tu, kp;
function jO() {
  if (kp) return tu;
  kp = 1;
  var e = EO();
  function t(r, n, i) {
    var a = r.length;
    return ((i = i === void 0 ? a : i), !n && i >= a ? r : e(r, n, i));
  }
  return ((tu = t), tu);
}
var ru, Np;
function db() {
  if (Np) return ru;
  Np = 1;
  var e = "\\ud800-\\udfff",
    t = "\\u0300-\\u036f",
    r = "\\ufe20-\\ufe2f",
    n = "\\u20d0-\\u20ff",
    i = t + r + n,
    a = "\\ufe0e\\ufe0f",
    o = "\\u200d",
    u = RegExp("[" + o + e + i + a + "]");
  function c(s) {
    return u.test(s);
  }
  return ((ru = c), ru);
}
var nu, Dp;
function MO() {
  if (Dp) return nu;
  Dp = 1;
  function e(t) {
    return t.split("");
  }
  return ((nu = e), nu);
}
var iu, Rp;
function CO() {
  if (Rp) return iu;
  Rp = 1;
  var e = "\\ud800-\\udfff",
    t = "\\u0300-\\u036f",
    r = "\\ufe20-\\ufe2f",
    n = "\\u20d0-\\u20ff",
    i = t + r + n,
    a = "\\ufe0e\\ufe0f",
    o = "[" + e + "]",
    u = "[" + i + "]",
    c = "\\ud83c[\\udffb-\\udfff]",
    s = "(?:" + u + "|" + c + ")",
    f = "[^" + e + "]",
    l = "(?:\\ud83c[\\udde6-\\uddff]){2}",
    h = "[\\ud800-\\udbff][\\udc00-\\udfff]",
    d = "\\u200d",
    y = s + "?",
    v = "[" + a + "]?",
    p = "(?:" + d + "(?:" + [f, l, h].join("|") + ")" + v + y + ")*",
    b = v + y + p,
    x = "(?:" + [f + u + "?", u, l, h, o].join("|") + ")",
    w = RegExp(c + "(?=" + c + ")|" + x + b, "g");
  function O(m) {
    return m.match(w) || [];
  }
  return ((iu = O), iu);
}
var au, qp;
function $O() {
  if (qp) return au;
  qp = 1;
  var e = MO(),
    t = db(),
    r = CO();
  function n(i) {
    return t(i) ? r(i) : e(i);
  }
  return ((au = n), au);
}
var ou, Lp;
function IO() {
  if (Lp) return ou;
  Lp = 1;
  var e = jO(),
    t = db(),
    r = $O(),
    n = lb();
  function i(a) {
    return function (o) {
      o = n(o);
      var u = t(o) ? r(o) : void 0,
        c = u ? u[0] : o.charAt(0),
        s = u ? e(u, 1).join("") : o.slice(1);
      return c[a]() + s;
    };
  }
  return ((ou = i), ou);
}
var uu, Bp;
function kO() {
  if (Bp) return uu;
  Bp = 1;
  var e = IO(),
    t = e("toUpperCase");
  return ((uu = t), uu);
}
var NO = kO();
const ba = ce(NO);
function ue(e) {
  return function () {
    return e;
  };
}
const vb = Math.cos,
  bi = Math.sin,
  nt = Math.sqrt,
  xi = Math.PI,
  xa = 2 * xi,
  tl = Math.PI,
  rl = 2 * tl,
  qt = 1e-6,
  DO = rl - qt;
function yb(e) {
  this._ += e[0];
  for (let t = 1, r = e.length; t < r; ++t) this._ += arguments[t] + e[t];
}
function RO(e) {
  let t = Math.floor(e);
  if (!(t >= 0)) throw new Error(`invalid digits: ${e}`);
  if (t > 15) return yb;
  const r = 10 ** t;
  return function (n) {
    this._ += n[0];
    for (let i = 1, a = n.length; i < a; ++i)
      this._ += Math.round(arguments[i] * r) / r + n[i];
  };
}
class qO {
  constructor(t) {
    ((this._x0 = this._y0 = this._x1 = this._y1 = null),
      (this._ = ""),
      (this._append = t == null ? yb : RO(t)));
  }
  moveTo(t, r) {
    this._append`M${(this._x0 = this._x1 = +t)},${(this._y0 = this._y1 = +r)}`;
  }
  closePath() {
    this._x1 !== null &&
      ((this._x1 = this._x0), (this._y1 = this._y0), this._append`Z`);
  }
  lineTo(t, r) {
    this._append`L${(this._x1 = +t)},${(this._y1 = +r)}`;
  }
  quadraticCurveTo(t, r, n, i) {
    this._append`Q${+t},${+r},${(this._x1 = +n)},${(this._y1 = +i)}`;
  }
  bezierCurveTo(t, r, n, i, a, o) {
    this
      ._append`C${+t},${+r},${+n},${+i},${(this._x1 = +a)},${(this._y1 = +o)}`;
  }
  arcTo(t, r, n, i, a) {
    if (((t = +t), (r = +r), (n = +n), (i = +i), (a = +a), a < 0))
      throw new Error(`negative radius: ${a}`);
    let o = this._x1,
      u = this._y1,
      c = n - t,
      s = i - r,
      f = o - t,
      l = u - r,
      h = f * f + l * l;
    if (this._x1 === null) this._append`M${(this._x1 = t)},${(this._y1 = r)}`;
    else if (h > qt)
      if (!(Math.abs(l * c - s * f) > qt) || !a)
        this._append`L${(this._x1 = t)},${(this._y1 = r)}`;
      else {
        let d = n - o,
          y = i - u,
          v = c * c + s * s,
          p = d * d + y * y,
          b = Math.sqrt(v),
          x = Math.sqrt(h),
          w = a * Math.tan((tl - Math.acos((v + h - p) / (2 * b * x))) / 2),
          O = w / x,
          m = w / b;
        (Math.abs(O - 1) > qt && this._append`L${t + O * f},${r + O * l}`,
          this
            ._append`A${a},${a},0,0,${+(l * d > f * y)},${(this._x1 = t + m * c)},${(this._y1 = r + m * s)}`);
      }
  }
  arc(t, r, n, i, a, o) {
    if (((t = +t), (r = +r), (n = +n), (o = !!o), n < 0))
      throw new Error(`negative radius: ${n}`);
    let u = n * Math.cos(i),
      c = n * Math.sin(i),
      s = t + u,
      f = r + c,
      l = 1 ^ o,
      h = o ? i - a : a - i;
    (this._x1 === null
      ? this._append`M${s},${f}`
      : (Math.abs(this._x1 - s) > qt || Math.abs(this._y1 - f) > qt) &&
        this._append`L${s},${f}`,
      n &&
        (h < 0 && (h = (h % rl) + rl),
        h > DO
          ? this
              ._append`A${n},${n},0,1,${l},${t - u},${r - c}A${n},${n},0,1,${l},${(this._x1 = s)},${(this._y1 = f)}`
          : h > qt &&
            this
              ._append`A${n},${n},0,${+(h >= tl)},${l},${(this._x1 = t + n * Math.cos(a))},${(this._y1 = r + n * Math.sin(a))}`));
  }
  rect(t, r, n, i) {
    this
      ._append`M${(this._x0 = this._x1 = +t)},${(this._y0 = this._y1 = +r)}h${(n = +n)}v${+i}h${-n}Z`;
  }
  toString() {
    return this._;
  }
}
function Sf(e) {
  let t = 3;
  return (
    (e.digits = function (r) {
      if (!arguments.length) return t;
      if (r == null) t = null;
      else {
        const n = Math.floor(r);
        if (!(n >= 0)) throw new RangeError(`invalid digits: ${r}`);
        t = n;
      }
      return e;
    }),
    () => new qO(t)
  );
}
function Af(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function mb(e) {
  this._context = e;
}
mb.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    this._point = 0;
  },
  lineEnd: function () {
    ((this._line || (this._line !== 0 && this._point === 1)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        ((this._point = 1),
          this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
        break;
      case 1:
        this._point = 2;
      default:
        this._context.lineTo(e, t);
        break;
    }
  },
};
function wa(e) {
  return new mb(e);
}
function gb(e) {
  return e[0];
}
function bb(e) {
  return e[1];
}
function xb(e, t) {
  var r = ue(!0),
    n = null,
    i = wa,
    a = null,
    o = Sf(u);
  ((e = typeof e == "function" ? e : e === void 0 ? gb : ue(e)),
    (t = typeof t == "function" ? t : t === void 0 ? bb : ue(t)));
  function u(c) {
    var s,
      f = (c = Af(c)).length,
      l,
      h = !1,
      d;
    for (n == null && (a = i((d = o()))), s = 0; s <= f; ++s)
      (!(s < f && r((l = c[s]), s, c)) === h &&
        ((h = !h) ? a.lineStart() : a.lineEnd()),
        h && a.point(+e(l, s, c), +t(l, s, c)));
    if (d) return ((a = null), d + "" || null);
  }
  return (
    (u.x = function (c) {
      return arguments.length
        ? ((e = typeof c == "function" ? c : ue(+c)), u)
        : e;
    }),
    (u.y = function (c) {
      return arguments.length
        ? ((t = typeof c == "function" ? c : ue(+c)), u)
        : t;
    }),
    (u.defined = function (c) {
      return arguments.length
        ? ((r = typeof c == "function" ? c : ue(!!c)), u)
        : r;
    }),
    (u.curve = function (c) {
      return arguments.length ? ((i = c), n != null && (a = i(n)), u) : i;
    }),
    (u.context = function (c) {
      return arguments.length
        ? (c == null ? (n = a = null) : (a = i((n = c))), u)
        : n;
    }),
    u
  );
}
function ni(e, t, r) {
  var n = null,
    i = ue(!0),
    a = null,
    o = wa,
    u = null,
    c = Sf(s);
  ((e = typeof e == "function" ? e : e === void 0 ? gb : ue(+e)),
    (t = typeof t == "function" ? t : ue(t === void 0 ? 0 : +t)),
    (r = typeof r == "function" ? r : r === void 0 ? bb : ue(+r)));
  function s(l) {
    var h,
      d,
      y,
      v = (l = Af(l)).length,
      p,
      b = !1,
      x,
      w = new Array(v),
      O = new Array(v);
    for (a == null && (u = o((x = c()))), h = 0; h <= v; ++h) {
      if (!(h < v && i((p = l[h]), h, l)) === b)
        if ((b = !b)) ((d = h), u.areaStart(), u.lineStart());
        else {
          for (u.lineEnd(), u.lineStart(), y = h - 1; y >= d; --y)
            u.point(w[y], O[y]);
          (u.lineEnd(), u.areaEnd());
        }
      b &&
        ((w[h] = +e(p, h, l)),
        (O[h] = +t(p, h, l)),
        u.point(n ? +n(p, h, l) : w[h], r ? +r(p, h, l) : O[h]));
    }
    if (x) return ((u = null), x + "" || null);
  }
  function f() {
    return xb().defined(i).curve(o).context(a);
  }
  return (
    (s.x = function (l) {
      return arguments.length
        ? ((e = typeof l == "function" ? l : ue(+l)), (n = null), s)
        : e;
    }),
    (s.x0 = function (l) {
      return arguments.length
        ? ((e = typeof l == "function" ? l : ue(+l)), s)
        : e;
    }),
    (s.x1 = function (l) {
      return arguments.length
        ? ((n = l == null ? null : typeof l == "function" ? l : ue(+l)), s)
        : n;
    }),
    (s.y = function (l) {
      return arguments.length
        ? ((t = typeof l == "function" ? l : ue(+l)), (r = null), s)
        : t;
    }),
    (s.y0 = function (l) {
      return arguments.length
        ? ((t = typeof l == "function" ? l : ue(+l)), s)
        : t;
    }),
    (s.y1 = function (l) {
      return arguments.length
        ? ((r = l == null ? null : typeof l == "function" ? l : ue(+l)), s)
        : r;
    }),
    (s.lineX0 = s.lineY0 =
      function () {
        return f().x(e).y(t);
      }),
    (s.lineY1 = function () {
      return f().x(e).y(r);
    }),
    (s.lineX1 = function () {
      return f().x(n).y(t);
    }),
    (s.defined = function (l) {
      return arguments.length
        ? ((i = typeof l == "function" ? l : ue(!!l)), s)
        : i;
    }),
    (s.curve = function (l) {
      return arguments.length ? ((o = l), a != null && (u = o(a)), s) : o;
    }),
    (s.context = function (l) {
      return arguments.length
        ? (l == null ? (a = u = null) : (u = o((a = l))), s)
        : a;
    }),
    s
  );
}
class wb {
  constructor(t, r) {
    ((this._context = t), (this._x = r));
  }
  areaStart() {
    this._line = 0;
  }
  areaEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    ((this._line || (this._line !== 0 && this._point === 1)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  }
  point(t, r) {
    switch (((t = +t), (r = +r), this._point)) {
      case 0: {
        ((this._point = 1),
          this._line ? this._context.lineTo(t, r) : this._context.moveTo(t, r));
        break;
      }
      case 1:
        this._point = 2;
      default: {
        this._x
          ? this._context.bezierCurveTo(
              (this._x0 = (this._x0 + t) / 2),
              this._y0,
              this._x0,
              r,
              t,
              r,
            )
          : this._context.bezierCurveTo(
              this._x0,
              (this._y0 = (this._y0 + r) / 2),
              t,
              this._y0,
              t,
              r,
            );
        break;
      }
    }
    ((this._x0 = t), (this._y0 = r));
  }
}
function LO(e) {
  return new wb(e, !0);
}
function BO(e) {
  return new wb(e, !1);
}
const Pf = {
    draw(e, t) {
      const r = nt(t / xi);
      (e.moveTo(r, 0), e.arc(0, 0, r, 0, xa));
    },
  },
  FO = {
    draw(e, t) {
      const r = nt(t / 5) / 2;
      (e.moveTo(-3 * r, -r),
        e.lineTo(-r, -r),
        e.lineTo(-r, -3 * r),
        e.lineTo(r, -3 * r),
        e.lineTo(r, -r),
        e.lineTo(3 * r, -r),
        e.lineTo(3 * r, r),
        e.lineTo(r, r),
        e.lineTo(r, 3 * r),
        e.lineTo(-r, 3 * r),
        e.lineTo(-r, r),
        e.lineTo(-3 * r, r),
        e.closePath());
    },
  },
  Ob = nt(1 / 3),
  UO = Ob * 2,
  WO = {
    draw(e, t) {
      const r = nt(t / UO),
        n = r * Ob;
      (e.moveTo(0, -r),
        e.lineTo(n, 0),
        e.lineTo(0, r),
        e.lineTo(-n, 0),
        e.closePath());
    },
  },
  zO = {
    draw(e, t) {
      const r = nt(t),
        n = -r / 2;
      e.rect(n, n, r, r);
    },
  },
  HO = 0.8908130915292852,
  _b = bi(xi / 10) / bi((7 * xi) / 10),
  GO = bi(xa / 10) * _b,
  KO = -vb(xa / 10) * _b,
  VO = {
    draw(e, t) {
      const r = nt(t * HO),
        n = GO * r,
        i = KO * r;
      (e.moveTo(0, -r), e.lineTo(n, i));
      for (let a = 1; a < 5; ++a) {
        const o = (xa * a) / 5,
          u = vb(o),
          c = bi(o);
        (e.lineTo(c * r, -u * r), e.lineTo(u * n - c * i, c * n + u * i));
      }
      e.closePath();
    },
  },
  cu = nt(3),
  XO = {
    draw(e, t) {
      const r = -nt(t / (cu * 3));
      (e.moveTo(0, r * 2),
        e.lineTo(-cu * r, -r),
        e.lineTo(cu * r, -r),
        e.closePath());
    },
  },
  Ue = -0.5,
  We = nt(3) / 2,
  nl = 1 / nt(12),
  YO = (nl / 2 + 1) * 3,
  ZO = {
    draw(e, t) {
      const r = nt(t / YO),
        n = r / 2,
        i = r * nl,
        a = n,
        o = r * nl + r,
        u = -a,
        c = o;
      (e.moveTo(n, i),
        e.lineTo(a, o),
        e.lineTo(u, c),
        e.lineTo(Ue * n - We * i, We * n + Ue * i),
        e.lineTo(Ue * a - We * o, We * a + Ue * o),
        e.lineTo(Ue * u - We * c, We * u + Ue * c),
        e.lineTo(Ue * n + We * i, Ue * i - We * n),
        e.lineTo(Ue * a + We * o, Ue * o - We * a),
        e.lineTo(Ue * u + We * c, Ue * c - We * u),
        e.closePath());
    },
  };
function JO(e, t) {
  let r = null,
    n = Sf(i);
  ((e = typeof e == "function" ? e : ue(e || Pf)),
    (t = typeof t == "function" ? t : ue(t === void 0 ? 64 : +t)));
  function i() {
    let a;
    if (
      (r || (r = a = n()),
      e.apply(this, arguments).draw(r, +t.apply(this, arguments)),
      a)
    )
      return ((r = null), a + "" || null);
  }
  return (
    (i.type = function (a) {
      return arguments.length
        ? ((e = typeof a == "function" ? a : ue(a)), i)
        : e;
    }),
    (i.size = function (a) {
      return arguments.length
        ? ((t = typeof a == "function" ? a : ue(+a)), i)
        : t;
    }),
    (i.context = function (a) {
      return arguments.length ? ((r = a ?? null), i) : r;
    }),
    i
  );
}
function wi() {}
function Oi(e, t, r) {
  e._context.bezierCurveTo(
    (2 * e._x0 + e._x1) / 3,
    (2 * e._y0 + e._y1) / 3,
    (e._x0 + 2 * e._x1) / 3,
    (e._y0 + 2 * e._y1) / 3,
    (e._x0 + 4 * e._x1 + t) / 6,
    (e._y0 + 4 * e._y1 + r) / 6,
  );
}
function Sb(e) {
  this._context = e;
}
Sb.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x0 = this._x1 = this._y0 = this._y1 = NaN), (this._point = 0));
  },
  lineEnd: function () {
    switch (this._point) {
      case 3:
        Oi(this, this._x1, this._y1);
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
    }
    ((this._line || (this._line !== 0 && this._point === 1)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        ((this._point = 1),
          this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        ((this._point = 3),
          this._context.lineTo(
            (5 * this._x0 + this._x1) / 6,
            (5 * this._y0 + this._y1) / 6,
          ));
      default:
        Oi(this, e, t);
        break;
    }
    ((this._x0 = this._x1),
      (this._x1 = e),
      (this._y0 = this._y1),
      (this._y1 = t));
  },
};
function QO(e) {
  return new Sb(e);
}
function Ab(e) {
  this._context = e;
}
Ab.prototype = {
  areaStart: wi,
  areaEnd: wi,
  lineStart: function () {
    ((this._x0 =
      this._x1 =
      this._x2 =
      this._x3 =
      this._x4 =
      this._y0 =
      this._y1 =
      this._y2 =
      this._y3 =
      this._y4 =
        NaN),
      (this._point = 0));
  },
  lineEnd: function () {
    switch (this._point) {
      case 1: {
        (this._context.moveTo(this._x2, this._y2), this._context.closePath());
        break;
      }
      case 2: {
        (this._context.moveTo(
          (this._x2 + 2 * this._x3) / 3,
          (this._y2 + 2 * this._y3) / 3,
        ),
          this._context.lineTo(
            (this._x3 + 2 * this._x2) / 3,
            (this._y3 + 2 * this._y2) / 3,
          ),
          this._context.closePath());
        break;
      }
      case 3: {
        (this.point(this._x2, this._y2),
          this.point(this._x3, this._y3),
          this.point(this._x4, this._y4));
        break;
      }
    }
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        ((this._point = 1), (this._x2 = e), (this._y2 = t));
        break;
      case 1:
        ((this._point = 2), (this._x3 = e), (this._y3 = t));
        break;
      case 2:
        ((this._point = 3),
          (this._x4 = e),
          (this._y4 = t),
          this._context.moveTo(
            (this._x0 + 4 * this._x1 + e) / 6,
            (this._y0 + 4 * this._y1 + t) / 6,
          ));
        break;
      default:
        Oi(this, e, t);
        break;
    }
    ((this._x0 = this._x1),
      (this._x1 = e),
      (this._y0 = this._y1),
      (this._y1 = t));
  },
};
function e1(e) {
  return new Ab(e);
}
function Pb(e) {
  this._context = e;
}
Pb.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x0 = this._x1 = this._y0 = this._y1 = NaN), (this._point = 0));
  },
  lineEnd: function () {
    ((this._line || (this._line !== 0 && this._point === 3)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        var r = (this._x0 + 4 * this._x1 + e) / 6,
          n = (this._y0 + 4 * this._y1 + t) / 6;
        this._line ? this._context.lineTo(r, n) : this._context.moveTo(r, n);
        break;
      case 3:
        this._point = 4;
      default:
        Oi(this, e, t);
        break;
    }
    ((this._x0 = this._x1),
      (this._x1 = e),
      (this._y0 = this._y1),
      (this._y1 = t));
  },
};
function t1(e) {
  return new Pb(e);
}
function Tb(e) {
  this._context = e;
}
Tb.prototype = {
  areaStart: wi,
  areaEnd: wi,
  lineStart: function () {
    this._point = 0;
  },
  lineEnd: function () {
    this._point && this._context.closePath();
  },
  point: function (e, t) {
    ((e = +e),
      (t = +t),
      this._point
        ? this._context.lineTo(e, t)
        : ((this._point = 1), this._context.moveTo(e, t)));
  },
};
function r1(e) {
  return new Tb(e);
}
function Fp(e) {
  return e < 0 ? -1 : 1;
}
function Up(e, t, r) {
  var n = e._x1 - e._x0,
    i = t - e._x1,
    a = (e._y1 - e._y0) / (n || (i < 0 && -0)),
    o = (r - e._y1) / (i || (n < 0 && -0)),
    u = (a * i + o * n) / (n + i);
  return (
    (Fp(a) + Fp(o)) * Math.min(Math.abs(a), Math.abs(o), 0.5 * Math.abs(u)) || 0
  );
}
function Wp(e, t) {
  var r = e._x1 - e._x0;
  return r ? ((3 * (e._y1 - e._y0)) / r - t) / 2 : t;
}
function su(e, t, r) {
  var n = e._x0,
    i = e._y0,
    a = e._x1,
    o = e._y1,
    u = (a - n) / 3;
  e._context.bezierCurveTo(n + u, i + u * t, a - u, o - u * r, a, o);
}
function _i(e) {
  this._context = e;
}
_i.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN),
      (this._point = 0));
  },
  lineEnd: function () {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
      case 3:
        su(this, this._t0, Wp(this, this._t0));
        break;
    }
    ((this._line || (this._line !== 0 && this._point === 1)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  },
  point: function (e, t) {
    var r = NaN;
    if (((e = +e), (t = +t), !(e === this._x1 && t === this._y1))) {
      switch (this._point) {
        case 0:
          ((this._point = 1),
            this._line
              ? this._context.lineTo(e, t)
              : this._context.moveTo(e, t));
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          ((this._point = 3), su(this, Wp(this, (r = Up(this, e, t))), r));
          break;
        default:
          su(this, this._t0, (r = Up(this, e, t)));
          break;
      }
      ((this._x0 = this._x1),
        (this._x1 = e),
        (this._y0 = this._y1),
        (this._y1 = t),
        (this._t0 = r));
    }
  },
};
function Eb(e) {
  this._context = new jb(e);
}
(Eb.prototype = Object.create(_i.prototype)).point = function (e, t) {
  _i.prototype.point.call(this, t, e);
};
function jb(e) {
  this._context = e;
}
jb.prototype = {
  moveTo: function (e, t) {
    this._context.moveTo(t, e);
  },
  closePath: function () {
    this._context.closePath();
  },
  lineTo: function (e, t) {
    this._context.lineTo(t, e);
  },
  bezierCurveTo: function (e, t, r, n, i, a) {
    this._context.bezierCurveTo(t, e, n, r, a, i);
  },
};
function n1(e) {
  return new _i(e);
}
function i1(e) {
  return new Eb(e);
}
function Mb(e) {
  this._context = e;
}
Mb.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x = []), (this._y = []));
  },
  lineEnd: function () {
    var e = this._x,
      t = this._y,
      r = e.length;
    if (r)
      if (
        (this._line
          ? this._context.lineTo(e[0], t[0])
          : this._context.moveTo(e[0], t[0]),
        r === 2)
      )
        this._context.lineTo(e[1], t[1]);
      else
        for (var n = zp(e), i = zp(t), a = 0, o = 1; o < r; ++a, ++o)
          this._context.bezierCurveTo(
            n[0][a],
            i[0][a],
            n[1][a],
            i[1][a],
            e[o],
            t[o],
          );
    ((this._line || (this._line !== 0 && r === 1)) && this._context.closePath(),
      (this._line = 1 - this._line),
      (this._x = this._y = null));
  },
  point: function (e, t) {
    (this._x.push(+e), this._y.push(+t));
  },
};
function zp(e) {
  var t,
    r = e.length - 1,
    n,
    i = new Array(r),
    a = new Array(r),
    o = new Array(r);
  for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < r - 1; ++t)
    ((i[t] = 1), (a[t] = 4), (o[t] = 4 * e[t] + 2 * e[t + 1]));
  for (
    i[r - 1] = 2, a[r - 1] = 7, o[r - 1] = 8 * e[r - 1] + e[r], t = 1;
    t < r;
    ++t
  )
    ((n = i[t] / a[t - 1]), (a[t] -= n), (o[t] -= n * o[t - 1]));
  for (i[r - 1] = o[r - 1] / a[r - 1], t = r - 2; t >= 0; --t)
    i[t] = (o[t] - i[t + 1]) / a[t];
  for (a[r - 1] = (e[r] + i[r - 1]) / 2, t = 0; t < r - 1; ++t)
    a[t] = 2 * e[t + 1] - i[t + 1];
  return [i, a];
}
function a1(e) {
  return new Mb(e);
}
function Oa(e, t) {
  ((this._context = e), (this._t = t));
}
Oa.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x = this._y = NaN), (this._point = 0));
  },
  lineEnd: function () {
    (0 < this._t &&
      this._t < 1 &&
      this._point === 2 &&
      this._context.lineTo(this._x, this._y),
      (this._line || (this._line !== 0 && this._point === 1)) &&
        this._context.closePath(),
      this._line >= 0 &&
        ((this._t = 1 - this._t), (this._line = 1 - this._line)));
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        ((this._point = 1),
          this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
        break;
      case 1:
        this._point = 2;
      default: {
        if (this._t <= 0)
          (this._context.lineTo(this._x, t), this._context.lineTo(e, t));
        else {
          var r = this._x * (1 - this._t) + e * this._t;
          (this._context.lineTo(r, this._y), this._context.lineTo(r, t));
        }
        break;
      }
    }
    ((this._x = e), (this._y = t));
  },
};
function o1(e) {
  return new Oa(e, 0.5);
}
function u1(e) {
  return new Oa(e, 0);
}
function c1(e) {
  return new Oa(e, 1);
}
function dr(e, t) {
  if ((o = e.length) > 1)
    for (var r = 1, n, i, a = e[t[0]], o, u = a.length; r < o; ++r)
      for (i = a, a = e[t[r]], n = 0; n < u; ++n)
        a[n][1] += a[n][0] = isNaN(i[n][1]) ? i[n][0] : i[n][1];
}
function il(e) {
  for (var t = e.length, r = new Array(t); --t >= 0; ) r[t] = t;
  return r;
}
function s1(e, t) {
  return e[t];
}
function l1(e) {
  const t = [];
  return ((t.key = e), t);
}
function f1() {
  var e = ue([]),
    t = il,
    r = dr,
    n = s1;
  function i(a) {
    var o = Array.from(e.apply(this, arguments), l1),
      u,
      c = o.length,
      s = -1,
      f;
    for (const l of a)
      for (u = 0, ++s; u < c; ++u)
        (o[u][s] = [0, +n(l, o[u].key, s, a)]).data = l;
    for (u = 0, f = Af(t(o)); u < c; ++u) o[f[u]].index = u;
    return (r(o, f), o);
  }
  return (
    (i.keys = function (a) {
      return arguments.length
        ? ((e = typeof a == "function" ? a : ue(Array.from(a))), i)
        : e;
    }),
    (i.value = function (a) {
      return arguments.length
        ? ((n = typeof a == "function" ? a : ue(+a)), i)
        : n;
    }),
    (i.order = function (a) {
      return arguments.length
        ? ((t =
            a == null ? il : typeof a == "function" ? a : ue(Array.from(a))),
          i)
        : t;
    }),
    (i.offset = function (a) {
      return arguments.length ? ((r = a ?? dr), i) : r;
    }),
    i
  );
}
function h1(e, t) {
  if ((n = e.length) > 0) {
    for (var r, n, i = 0, a = e[0].length, o; i < a; ++i) {
      for (o = r = 0; r < n; ++r) o += e[r][i][1] || 0;
      if (o) for (r = 0; r < n; ++r) e[r][i][1] /= o;
    }
    dr(e, t);
  }
}
function p1(e, t) {
  if ((i = e.length) > 0) {
    for (var r = 0, n = e[t[0]], i, a = n.length; r < a; ++r) {
      for (var o = 0, u = 0; o < i; ++o) u += e[o][r][1] || 0;
      n[r][1] += n[r][0] = -u / 2;
    }
    dr(e, t);
  }
}
function d1(e, t) {
  if (!(!((o = e.length) > 0) || !((a = (i = e[t[0]]).length) > 0))) {
    for (var r = 0, n = 1, i, a, o; n < a; ++n) {
      for (var u = 0, c = 0, s = 0; u < o; ++u) {
        for (
          var f = e[t[u]],
            l = f[n][1] || 0,
            h = f[n - 1][1] || 0,
            d = (l - h) / 2,
            y = 0;
          y < u;
          ++y
        ) {
          var v = e[t[y]],
            p = v[n][1] || 0,
            b = v[n - 1][1] || 0;
          d += p - b;
        }
        ((c += l), (s += d * l));
      }
      ((i[n - 1][1] += i[n - 1][0] = r), c && (r -= s / c));
    }
    ((i[n - 1][1] += i[n - 1][0] = r), dr(e, t));
  }
}
function ln(e) {
  "@babel/helpers - typeof";
  return (
    (ln =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    ln(e)
  );
}
var v1 = ["type", "size", "sizeType"];
function al() {
  return (
    (al = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    al.apply(this, arguments)
  );
}
function Hp(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Gp(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Hp(Object(r), !0).forEach(function (n) {
          y1(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Hp(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function y1(e, t, r) {
  return (
    (t = m1(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function m1(e) {
  var t = g1(e, "string");
  return ln(t) == "symbol" ? t : t + "";
}
function g1(e, t) {
  if (ln(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ln(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function b1(e, t) {
  if (e == null) return {};
  var r = x1(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function x1(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var Cb = {
    symbolCircle: Pf,
    symbolCross: FO,
    symbolDiamond: WO,
    symbolSquare: zO,
    symbolStar: VO,
    symbolTriangle: XO,
    symbolWye: ZO,
  },
  w1 = Math.PI / 180,
  O1 = function (t) {
    var r = "symbol".concat(ba(t));
    return Cb[r] || Pf;
  },
  _1 = function (t, r, n) {
    if (r === "area") return t;
    switch (n) {
      case "cross":
        return (5 * t * t) / 9;
      case "diamond":
        return (0.5 * t * t) / Math.sqrt(3);
      case "square":
        return t * t;
      case "star": {
        var i = 18 * w1;
        return (
          1.25 *
          t *
          t *
          (Math.tan(i) - Math.tan(i * 2) * Math.pow(Math.tan(i), 2))
        );
      }
      case "triangle":
        return (Math.sqrt(3) * t * t) / 4;
      case "wye":
        return ((21 - 10 * Math.sqrt(3)) * t * t) / 8;
      default:
        return (Math.PI * t * t) / 4;
    }
  },
  S1 = function (t, r) {
    Cb["symbol".concat(ba(t))] = r;
  },
  Tf = function (t) {
    var r = t.type,
      n = r === void 0 ? "circle" : r,
      i = t.size,
      a = i === void 0 ? 64 : i,
      o = t.sizeType,
      u = o === void 0 ? "area" : o,
      c = b1(t, v1),
      s = Gp(Gp({}, c), {}, { type: n, size: a, sizeType: u }),
      f = function () {
        var p = O1(n),
          b = JO()
            .type(p)
            .size(_1(a, u, n));
        return b();
      },
      l = s.className,
      h = s.cx,
      d = s.cy,
      y = Q(s, !0);
    return h === +h && d === +d && a === +a
      ? T.createElement(
          "path",
          al({}, y, {
            className: te("recharts-symbols", l),
            transform: "translate(".concat(h, ", ").concat(d, ")"),
            d: f(),
          }),
        )
      : null;
  };
Tf.registerSymbol = S1;
function vr(e) {
  "@babel/helpers - typeof";
  return (
    (vr =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    vr(e)
  );
}
function ol() {
  return (
    (ol = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    ol.apply(this, arguments)
  );
}
function Kp(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function A1(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Kp(Object(r), !0).forEach(function (n) {
          fn(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Kp(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function P1(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function T1(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, Ib(n.key), n));
  }
}
function E1(e, t, r) {
  return (
    t && T1(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function j1(e, t, r) {
  return (
    (t = Si(t)),
    M1(
      e,
      $b() ? Reflect.construct(t, r || [], Si(e).constructor) : t.apply(e, r),
    )
  );
}
function M1(e, t) {
  if (t && (vr(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return C1(e);
}
function C1(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function $b() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return ($b = function () {
    return !!e;
  })();
}
function Si(e) {
  return (
    (Si = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    Si(e)
  );
}
function $1(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && ul(e, t));
}
function ul(e, t) {
  return (
    (ul = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    ul(e, t)
  );
}
function fn(e, t, r) {
  return (
    (t = Ib(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Ib(e) {
  var t = I1(e, "string");
  return vr(t) == "symbol" ? t : t + "";
}
function I1(e, t) {
  if (vr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (vr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var ze = 32,
  Ef = (function (e) {
    function t() {
      return (P1(this, t), j1(this, t, arguments));
    }
    return (
      $1(t, e),
      E1(t, [
        {
          key: "renderIcon",
          value: function (n) {
            var i = this.props.inactiveColor,
              a = ze / 2,
              o = ze / 6,
              u = ze / 3,
              c = n.inactive ? i : n.color;
            if (n.type === "plainline")
              return T.createElement("line", {
                strokeWidth: 4,
                fill: "none",
                stroke: c,
                strokeDasharray: n.payload.strokeDasharray,
                x1: 0,
                y1: a,
                x2: ze,
                y2: a,
                className: "recharts-legend-icon",
              });
            if (n.type === "line")
              return T.createElement("path", {
                strokeWidth: 4,
                fill: "none",
                stroke: c,
                d: "M0,"
                  .concat(a, "h")
                  .concat(
                    u,
                    `
            A`,
                  )
                  .concat(o, ",")
                  .concat(o, ",0,1,1,")
                  .concat(2 * u, ",")
                  .concat(
                    a,
                    `
            H`,
                  )
                  .concat(ze, "M")
                  .concat(2 * u, ",")
                  .concat(
                    a,
                    `
            A`,
                  )
                  .concat(o, ",")
                  .concat(o, ",0,1,1,")
                  .concat(u, ",")
                  .concat(a),
                className: "recharts-legend-icon",
              });
            if (n.type === "rect")
              return T.createElement("path", {
                stroke: "none",
                fill: c,
                d: "M0,"
                  .concat(ze / 8, "h")
                  .concat(ze, "v")
                  .concat((ze * 3) / 4, "h")
                  .concat(-ze, "z"),
                className: "recharts-legend-icon",
              });
            if (T.isValidElement(n.legendIcon)) {
              var s = A1({}, n);
              return (delete s.legendIcon, T.cloneElement(n.legendIcon, s));
            }
            return T.createElement(Tf, {
              fill: c,
              cx: a,
              cy: a,
              size: ze,
              sizeType: "diameter",
              type: n.type,
            });
          },
        },
        {
          key: "renderItems",
          value: function () {
            var n = this,
              i = this.props,
              a = i.payload,
              o = i.iconSize,
              u = i.layout,
              c = i.formatter,
              s = i.inactiveColor,
              f = { x: 0, y: 0, width: ze, height: ze },
              l = {
                display: u === "horizontal" ? "inline-block" : "block",
                marginRight: 10,
              },
              h = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4,
              };
            return a.map(function (d, y) {
              var v = d.formatter || c,
                p = te(
                  fn(
                    fn(
                      { "recharts-legend-item": !0 },
                      "legend-item-".concat(y),
                      !0,
                    ),
                    "inactive",
                    d.inactive,
                  ),
                );
              if (d.type === "none") return null;
              var b = Z(d.value) ? null : d.value;
              dt(
                !Z(d.value),
                `The name property is also required when using a function for the dataKey of a chart's cartesian components. Ex: <Bar name="Name of my Data"/>`,
              );
              var x = d.inactive ? s : d.color;
              return T.createElement(
                "li",
                ol(
                  { className: p, style: l, key: "legend-item-".concat(y) },
                  gi(n.props, d, y),
                ),
                T.createElement(
                  Qs,
                  { width: o, height: o, viewBox: f, style: h },
                  n.renderIcon(d),
                ),
                T.createElement(
                  "span",
                  {
                    className: "recharts-legend-item-text",
                    style: { color: x },
                  },
                  v ? v(b, d, y) : b,
                ),
              );
            });
          },
        },
        {
          key: "render",
          value: function () {
            var n = this.props,
              i = n.payload,
              a = n.layout,
              o = n.align;
            if (!i || !i.length) return null;
            var u = {
              padding: 0,
              margin: 0,
              textAlign: a === "horizontal" ? o : "left",
            };
            return T.createElement(
              "ul",
              { className: "recharts-default-legend", style: u },
              this.renderItems(),
            );
          },
        },
      ])
    );
  })(R.PureComponent);
fn(Ef, "displayName", "Legend");
fn(Ef, "defaultProps", {
  iconSize: 14,
  layout: "horizontal",
  align: "center",
  verticalAlign: "middle",
  inactiveColor: "#ccc",
});
var lu, Vp;
function k1() {
  if (Vp) return lu;
  Vp = 1;
  var e = ya();
  function t() {
    ((this.__data__ = new e()), (this.size = 0));
  }
  return ((lu = t), lu);
}
var fu, Xp;
function N1() {
  if (Xp) return fu;
  Xp = 1;
  function e(t) {
    var r = this.__data__,
      n = r.delete(t);
    return ((this.size = r.size), n);
  }
  return ((fu = e), fu);
}
var hu, Yp;
function D1() {
  if (Yp) return hu;
  Yp = 1;
  function e(t) {
    return this.__data__.get(t);
  }
  return ((hu = e), hu);
}
var pu, Zp;
function R1() {
  if (Zp) return pu;
  Zp = 1;
  function e(t) {
    return this.__data__.has(t);
  }
  return ((pu = e), pu);
}
var du, Jp;
function q1() {
  if (Jp) return du;
  Jp = 1;
  var e = ya(),
    t = gf(),
    r = bf(),
    n = 200;
  function i(a, o) {
    var u = this.__data__;
    if (u instanceof e) {
      var c = u.__data__;
      if (!t || c.length < n - 1)
        return (c.push([a, o]), (this.size = ++u.size), this);
      u = this.__data__ = new r(c);
    }
    return (u.set(a, o), (this.size = u.size), this);
  }
  return ((du = i), du);
}
var vu, Qp;
function kb() {
  if (Qp) return vu;
  Qp = 1;
  var e = ya(),
    t = k1(),
    r = N1(),
    n = D1(),
    i = R1(),
    a = q1();
  function o(u) {
    var c = (this.__data__ = new e(u));
    this.size = c.size;
  }
  return (
    (o.prototype.clear = t),
    (o.prototype.delete = r),
    (o.prototype.get = n),
    (o.prototype.has = i),
    (o.prototype.set = a),
    (vu = o),
    vu
  );
}
var yu, ed;
function L1() {
  if (ed) return yu;
  ed = 1;
  var e = "__lodash_hash_undefined__";
  function t(r) {
    return (this.__data__.set(r, e), this);
  }
  return ((yu = t), yu);
}
var mu, td;
function B1() {
  if (td) return mu;
  td = 1;
  function e(t) {
    return this.__data__.has(t);
  }
  return ((mu = e), mu);
}
var gu, rd;
function Nb() {
  if (rd) return gu;
  rd = 1;
  var e = bf(),
    t = L1(),
    r = B1();
  function n(i) {
    var a = -1,
      o = i == null ? 0 : i.length;
    for (this.__data__ = new e(); ++a < o; ) this.add(i[a]);
  }
  return (
    (n.prototype.add = n.prototype.push = t),
    (n.prototype.has = r),
    (gu = n),
    gu
  );
}
var bu, nd;
function Db() {
  if (nd) return bu;
  nd = 1;
  function e(t, r) {
    for (var n = -1, i = t == null ? 0 : t.length; ++n < i; )
      if (r(t[n], n, t)) return !0;
    return !1;
  }
  return ((bu = e), bu);
}
var xu, id;
function Rb() {
  if (id) return xu;
  id = 1;
  function e(t, r) {
    return t.has(r);
  }
  return ((xu = e), xu);
}
var wu, ad;
function qb() {
  if (ad) return wu;
  ad = 1;
  var e = Nb(),
    t = Db(),
    r = Rb(),
    n = 1,
    i = 2;
  function a(o, u, c, s, f, l) {
    var h = c & n,
      d = o.length,
      y = u.length;
    if (d != y && !(h && y > d)) return !1;
    var v = l.get(o),
      p = l.get(u);
    if (v && p) return v == u && p == o;
    var b = -1,
      x = !0,
      w = c & i ? new e() : void 0;
    for (l.set(o, u), l.set(u, o); ++b < d; ) {
      var O = o[b],
        m = u[b];
      if (s) var g = h ? s(m, O, b, u, o, l) : s(O, m, b, o, u, l);
      if (g !== void 0) {
        if (g) continue;
        x = !1;
        break;
      }
      if (w) {
        if (
          !t(u, function (_, S) {
            if (!r(w, S) && (O === _ || f(O, _, c, s, l))) return w.push(S);
          })
        ) {
          x = !1;
          break;
        }
      } else if (!(O === m || f(O, m, c, s, l))) {
        x = !1;
        break;
      }
    }
    return (l.delete(o), l.delete(u), x);
  }
  return ((wu = a), wu);
}
var Ou, od;
function F1() {
  if (od) return Ou;
  od = 1;
  var e = ct(),
    t = e.Uint8Array;
  return ((Ou = t), Ou);
}
var _u, ud;
function U1() {
  if (ud) return _u;
  ud = 1;
  function e(t) {
    var r = -1,
      n = Array(t.size);
    return (
      t.forEach(function (i, a) {
        n[++r] = [a, i];
      }),
      n
    );
  }
  return ((_u = e), _u);
}
var Su, cd;
function jf() {
  if (cd) return Su;
  cd = 1;
  function e(t) {
    var r = -1,
      n = Array(t.size);
    return (
      t.forEach(function (i) {
        n[++r] = i;
      }),
      n
    );
  }
  return ((Su = e), Su);
}
var Au, sd;
function W1() {
  if (sd) return Au;
  sd = 1;
  var e = Hn(),
    t = F1(),
    r = mf(),
    n = qb(),
    i = U1(),
    a = jf(),
    o = 1,
    u = 2,
    c = "[object Boolean]",
    s = "[object Date]",
    f = "[object Error]",
    l = "[object Map]",
    h = "[object Number]",
    d = "[object RegExp]",
    y = "[object Set]",
    v = "[object String]",
    p = "[object Symbol]",
    b = "[object ArrayBuffer]",
    x = "[object DataView]",
    w = e ? e.prototype : void 0,
    O = w ? w.valueOf : void 0;
  function m(g, _, S, A, $, E, P) {
    switch (S) {
      case x:
        if (g.byteLength != _.byteLength || g.byteOffset != _.byteOffset)
          return !1;
        ((g = g.buffer), (_ = _.buffer));
      case b:
        return !(g.byteLength != _.byteLength || !E(new t(g), new t(_)));
      case c:
      case s:
      case h:
        return r(+g, +_);
      case f:
        return g.name == _.name && g.message == _.message;
      case d:
      case v:
        return g == _ + "";
      case l:
        var j = i;
      case y:
        var C = A & o;
        if ((j || (j = a), g.size != _.size && !C)) return !1;
        var M = P.get(g);
        if (M) return M == _;
        ((A |= u), P.set(g, _));
        var k = n(j(g), j(_), A, $, E, P);
        return (P.delete(g), k);
      case p:
        if (O) return O.call(g) == O.call(_);
    }
    return !1;
  }
  return ((Au = m), Au);
}
var Pu, ld;
function Lb() {
  if (ld) return Pu;
  ld = 1;
  function e(t, r) {
    for (var n = -1, i = r.length, a = t.length; ++n < i; ) t[a + n] = r[n];
    return t;
  }
  return ((Pu = e), Pu);
}
var Tu, fd;
function z1() {
  if (fd) return Tu;
  fd = 1;
  var e = Lb(),
    t = Ne();
  function r(n, i, a) {
    var o = i(n);
    return t(n) ? o : e(o, a(n));
  }
  return ((Tu = r), Tu);
}
var Eu, hd;
function H1() {
  if (hd) return Eu;
  hd = 1;
  function e(t, r) {
    for (var n = -1, i = t == null ? 0 : t.length, a = 0, o = []; ++n < i; ) {
      var u = t[n];
      r(u, n, t) && (o[a++] = u);
    }
    return o;
  }
  return ((Eu = e), Eu);
}
var ju, pd;
function G1() {
  if (pd) return ju;
  pd = 1;
  function e() {
    return [];
  }
  return ((ju = e), ju);
}
var Mu, dd;
function K1() {
  if (dd) return Mu;
  dd = 1;
  var e = H1(),
    t = G1(),
    r = Object.prototype,
    n = r.propertyIsEnumerable,
    i = Object.getOwnPropertySymbols,
    a = i
      ? function (o) {
          return o == null
            ? []
            : ((o = Object(o)),
              e(i(o), function (u) {
                return n.call(o, u);
              }));
        }
      : t;
  return ((Mu = a), Mu);
}
var Cu, vd;
function V1() {
  if (vd) return Cu;
  vd = 1;
  function e(t, r) {
    for (var n = -1, i = Array(t); ++n < t; ) i[n] = r(n);
    return i;
  }
  return ((Cu = e), Cu);
}
var $u, yd;
function X1() {
  if (yd) return $u;
  yd = 1;
  var e = xt(),
    t = wt(),
    r = "[object Arguments]";
  function n(i) {
    return t(i) && e(i) == r;
  }
  return (($u = n), $u);
}
var Iu, md;
function Mf() {
  if (md) return Iu;
  md = 1;
  var e = X1(),
    t = wt(),
    r = Object.prototype,
    n = r.hasOwnProperty,
    i = r.propertyIsEnumerable,
    a = e(
      (function () {
        return arguments;
      })(),
    )
      ? e
      : function (o) {
          return t(o) && n.call(o, "callee") && !i.call(o, "callee");
        };
  return ((Iu = a), Iu);
}
var tn = { exports: {} },
  ku,
  gd;
function Y1() {
  if (gd) return ku;
  gd = 1;
  function e() {
    return !1;
  }
  return ((ku = e), ku);
}
tn.exports;
var bd;
function Bb() {
  return (
    bd ||
      ((bd = 1),
      (function (e, t) {
        var r = ct(),
          n = Y1(),
          i = t && !t.nodeType && t,
          a = i && !0 && e && !e.nodeType && e,
          o = a && a.exports === i,
          u = o ? r.Buffer : void 0,
          c = u ? u.isBuffer : void 0,
          s = c || n;
        e.exports = s;
      })(tn, tn.exports)),
    tn.exports
  );
}
var Nu, xd;
function Cf() {
  if (xd) return Nu;
  xd = 1;
  var e = 9007199254740991,
    t = /^(?:0|[1-9]\d*)$/;
  function r(n, i) {
    var a = typeof n;
    return (
      (i = i ?? e),
      !!i &&
        (a == "number" || (a != "symbol" && t.test(n))) &&
        n > -1 &&
        n % 1 == 0 &&
        n < i
    );
  }
  return ((Nu = r), Nu);
}
var Du, wd;
function $f() {
  if (wd) return Du;
  wd = 1;
  var e = 9007199254740991;
  function t(r) {
    return typeof r == "number" && r > -1 && r % 1 == 0 && r <= e;
  }
  return ((Du = t), Du);
}
var Ru, Od;
function Z1() {
  if (Od) return Ru;
  Od = 1;
  var e = xt(),
    t = $f(),
    r = wt(),
    n = "[object Arguments]",
    i = "[object Array]",
    a = "[object Boolean]",
    o = "[object Date]",
    u = "[object Error]",
    c = "[object Function]",
    s = "[object Map]",
    f = "[object Number]",
    l = "[object Object]",
    h = "[object RegExp]",
    d = "[object Set]",
    y = "[object String]",
    v = "[object WeakMap]",
    p = "[object ArrayBuffer]",
    b = "[object DataView]",
    x = "[object Float32Array]",
    w = "[object Float64Array]",
    O = "[object Int8Array]",
    m = "[object Int16Array]",
    g = "[object Int32Array]",
    _ = "[object Uint8Array]",
    S = "[object Uint8ClampedArray]",
    A = "[object Uint16Array]",
    $ = "[object Uint32Array]",
    E = {};
  ((E[x] = E[w] = E[O] = E[m] = E[g] = E[_] = E[S] = E[A] = E[$] = !0),
    (E[n] =
      E[i] =
      E[p] =
      E[a] =
      E[b] =
      E[o] =
      E[u] =
      E[c] =
      E[s] =
      E[f] =
      E[l] =
      E[h] =
      E[d] =
      E[y] =
      E[v] =
        !1));
  function P(j) {
    return r(j) && t(j.length) && !!E[e(j)];
  }
  return ((Ru = P), Ru);
}
var qu, _d;
function Fb() {
  if (_d) return qu;
  _d = 1;
  function e(t) {
    return function (r) {
      return t(r);
    };
  }
  return ((qu = e), qu);
}
var rn = { exports: {} };
rn.exports;
var Sd;
function J1() {
  return (
    Sd ||
      ((Sd = 1),
      (function (e, t) {
        var r = ub(),
          n = t && !t.nodeType && t,
          i = n && !0 && e && !e.nodeType && e,
          a = i && i.exports === n,
          o = a && r.process,
          u = (function () {
            try {
              var c = i && i.require && i.require("util").types;
              return c || (o && o.binding && o.binding("util"));
            } catch {}
          })();
        e.exports = u;
      })(rn, rn.exports)),
    rn.exports
  );
}
var Lu, Ad;
function Ub() {
  if (Ad) return Lu;
  Ad = 1;
  var e = Z1(),
    t = Fb(),
    r = J1(),
    n = r && r.isTypedArray,
    i = n ? t(n) : e;
  return ((Lu = i), Lu);
}
var Bu, Pd;
function Q1() {
  if (Pd) return Bu;
  Pd = 1;
  var e = V1(),
    t = Mf(),
    r = Ne(),
    n = Bb(),
    i = Cf(),
    a = Ub(),
    o = Object.prototype,
    u = o.hasOwnProperty;
  function c(s, f) {
    var l = r(s),
      h = !l && t(s),
      d = !l && !h && n(s),
      y = !l && !h && !d && a(s),
      v = l || h || d || y,
      p = v ? e(s.length, String) : [],
      b = p.length;
    for (var x in s)
      (f || u.call(s, x)) &&
        !(
          v &&
          (x == "length" ||
            (d && (x == "offset" || x == "parent")) ||
            (y && (x == "buffer" || x == "byteLength" || x == "byteOffset")) ||
            i(x, b))
        ) &&
        p.push(x);
    return p;
  }
  return ((Bu = c), Bu);
}
var Fu, Td;
function e_() {
  if (Td) return Fu;
  Td = 1;
  var e = Object.prototype;
  function t(r) {
    var n = r && r.constructor,
      i = (typeof n == "function" && n.prototype) || e;
    return r === i;
  }
  return ((Fu = t), Fu);
}
var Uu, Ed;
function Wb() {
  if (Ed) return Uu;
  Ed = 1;
  function e(t, r) {
    return function (n) {
      return t(r(n));
    };
  }
  return ((Uu = e), Uu);
}
var Wu, jd;
function t_() {
  if (jd) return Wu;
  jd = 1;
  var e = Wb(),
    t = e(Object.keys, Object);
  return ((Wu = t), Wu);
}
var zu, Md;
function r_() {
  if (Md) return zu;
  Md = 1;
  var e = e_(),
    t = t_(),
    r = Object.prototype,
    n = r.hasOwnProperty;
  function i(a) {
    if (!e(a)) return t(a);
    var o = [];
    for (var u in Object(a)) n.call(a, u) && u != "constructor" && o.push(u);
    return o;
  }
  return ((zu = i), zu);
}
var Hu, Cd;
function Vn() {
  if (Cd) return Hu;
  Cd = 1;
  var e = yf(),
    t = $f();
  function r(n) {
    return n != null && t(n.length) && !e(n);
  }
  return ((Hu = r), Hu);
}
var Gu, $d;
function _a() {
  if ($d) return Gu;
  $d = 1;
  var e = Q1(),
    t = r_(),
    r = Vn();
  function n(i) {
    return r(i) ? e(i) : t(i);
  }
  return ((Gu = n), Gu);
}
var Ku, Id;
function n_() {
  if (Id) return Ku;
  Id = 1;
  var e = z1(),
    t = K1(),
    r = _a();
  function n(i) {
    return e(i, r, t);
  }
  return ((Ku = n), Ku);
}
var Vu, kd;
function i_() {
  if (kd) return Vu;
  kd = 1;
  var e = n_(),
    t = 1,
    r = Object.prototype,
    n = r.hasOwnProperty;
  function i(a, o, u, c, s, f) {
    var l = u & t,
      h = e(a),
      d = h.length,
      y = e(o),
      v = y.length;
    if (d != v && !l) return !1;
    for (var p = d; p--; ) {
      var b = h[p];
      if (!(l ? b in o : n.call(o, b))) return !1;
    }
    var x = f.get(a),
      w = f.get(o);
    if (x && w) return x == o && w == a;
    var O = !0;
    (f.set(a, o), f.set(o, a));
    for (var m = l; ++p < d; ) {
      b = h[p];
      var g = a[b],
        _ = o[b];
      if (c) var S = l ? c(_, g, b, o, a, f) : c(g, _, b, a, o, f);
      if (!(S === void 0 ? g === _ || s(g, _, u, c, f) : S)) {
        O = !1;
        break;
      }
      m || (m = b == "constructor");
    }
    if (O && !m) {
      var A = a.constructor,
        $ = o.constructor;
      A != $ &&
        "constructor" in a &&
        "constructor" in o &&
        !(
          typeof A == "function" &&
          A instanceof A &&
          typeof $ == "function" &&
          $ instanceof $
        ) &&
        (O = !1);
    }
    return (f.delete(a), f.delete(o), O);
  }
  return ((Vu = i), Vu);
}
var Xu, Nd;
function a_() {
  if (Nd) return Xu;
  Nd = 1;
  var e = Zt(),
    t = ct(),
    r = e(t, "DataView");
  return ((Xu = r), Xu);
}
var Yu, Dd;
function o_() {
  if (Dd) return Yu;
  Dd = 1;
  var e = Zt(),
    t = ct(),
    r = e(t, "Promise");
  return ((Yu = r), Yu);
}
var Zu, Rd;
function zb() {
  if (Rd) return Zu;
  Rd = 1;
  var e = Zt(),
    t = ct(),
    r = e(t, "Set");
  return ((Zu = r), Zu);
}
var Ju, qd;
function u_() {
  if (qd) return Ju;
  qd = 1;
  var e = Zt(),
    t = ct(),
    r = e(t, "WeakMap");
  return ((Ju = r), Ju);
}
var Qu, Ld;
function c_() {
  if (Ld) return Qu;
  Ld = 1;
  var e = a_(),
    t = gf(),
    r = o_(),
    n = zb(),
    i = u_(),
    a = xt(),
    o = cb(),
    u = "[object Map]",
    c = "[object Object]",
    s = "[object Promise]",
    f = "[object Set]",
    l = "[object WeakMap]",
    h = "[object DataView]",
    d = o(e),
    y = o(t),
    v = o(r),
    p = o(n),
    b = o(i),
    x = a;
  return (
    ((e && x(new e(new ArrayBuffer(1))) != h) ||
      (t && x(new t()) != u) ||
      (r && x(r.resolve()) != s) ||
      (n && x(new n()) != f) ||
      (i && x(new i()) != l)) &&
      (x = function (w) {
        var O = a(w),
          m = O == c ? w.constructor : void 0,
          g = m ? o(m) : "";
        if (g)
          switch (g) {
            case d:
              return h;
            case y:
              return u;
            case v:
              return s;
            case p:
              return f;
            case b:
              return l;
          }
        return O;
      }),
    (Qu = x),
    Qu
  );
}
var ec, Bd;
function s_() {
  if (Bd) return ec;
  Bd = 1;
  var e = kb(),
    t = qb(),
    r = W1(),
    n = i_(),
    i = c_(),
    a = Ne(),
    o = Bb(),
    u = Ub(),
    c = 1,
    s = "[object Arguments]",
    f = "[object Array]",
    l = "[object Object]",
    h = Object.prototype,
    d = h.hasOwnProperty;
  function y(v, p, b, x, w, O) {
    var m = a(v),
      g = a(p),
      _ = m ? f : i(v),
      S = g ? f : i(p);
    ((_ = _ == s ? l : _), (S = S == s ? l : S));
    var A = _ == l,
      $ = S == l,
      E = _ == S;
    if (E && o(v)) {
      if (!o(p)) return !1;
      ((m = !0), (A = !1));
    }
    if (E && !A)
      return (
        O || (O = new e()),
        m || u(v) ? t(v, p, b, x, w, O) : r(v, p, _, b, x, w, O)
      );
    if (!(b & c)) {
      var P = A && d.call(v, "__wrapped__"),
        j = $ && d.call(p, "__wrapped__");
      if (P || j) {
        var C = P ? v.value() : v,
          M = j ? p.value() : p;
        return (O || (O = new e()), w(C, M, b, x, O));
      }
    }
    return E ? (O || (O = new e()), n(v, p, b, x, w, O)) : !1;
  }
  return ((ec = y), ec);
}
var tc, Fd;
function If() {
  if (Fd) return tc;
  Fd = 1;
  var e = s_(),
    t = wt();
  function r(n, i, a, o, u) {
    return n === i
      ? !0
      : n == null || i == null || (!t(n) && !t(i))
        ? n !== n && i !== i
        : e(n, i, a, o, r, u);
  }
  return ((tc = r), tc);
}
var rc, Ud;
function l_() {
  if (Ud) return rc;
  Ud = 1;
  var e = kb(),
    t = If(),
    r = 1,
    n = 2;
  function i(a, o, u, c) {
    var s = u.length,
      f = s,
      l = !c;
    if (a == null) return !f;
    for (a = Object(a); s--; ) {
      var h = u[s];
      if (l && h[2] ? h[1] !== a[h[0]] : !(h[0] in a)) return !1;
    }
    for (; ++s < f; ) {
      h = u[s];
      var d = h[0],
        y = a[d],
        v = h[1];
      if (l && h[2]) {
        if (y === void 0 && !(d in a)) return !1;
      } else {
        var p = new e();
        if (c) var b = c(y, v, d, a, o, p);
        if (!(b === void 0 ? t(v, y, r | n, c, p) : b)) return !1;
      }
    }
    return !0;
  }
  return ((rc = i), rc);
}
var nc, Wd;
function Hb() {
  if (Wd) return nc;
  Wd = 1;
  var e = jt();
  function t(r) {
    return r === r && !e(r);
  }
  return ((nc = t), nc);
}
var ic, zd;
function f_() {
  if (zd) return ic;
  zd = 1;
  var e = Hb(),
    t = _a();
  function r(n) {
    for (var i = t(n), a = i.length; a--; ) {
      var o = i[a],
        u = n[o];
      i[a] = [o, u, e(u)];
    }
    return i;
  }
  return ((ic = r), ic);
}
var ac, Hd;
function Gb() {
  if (Hd) return ac;
  Hd = 1;
  function e(t, r) {
    return function (n) {
      return n == null ? !1 : n[t] === r && (r !== void 0 || t in Object(n));
    };
  }
  return ((ac = e), ac);
}
var oc, Gd;
function h_() {
  if (Gd) return oc;
  Gd = 1;
  var e = l_(),
    t = f_(),
    r = Gb();
  function n(i) {
    var a = t(i);
    return a.length == 1 && a[0][2]
      ? r(a[0][0], a[0][1])
      : function (o) {
          return o === i || e(o, i, a);
        };
  }
  return ((oc = n), oc);
}
var uc, Kd;
function p_() {
  if (Kd) return uc;
  Kd = 1;
  function e(t, r) {
    return t != null && r in Object(t);
  }
  return ((uc = e), uc);
}
var cc, Vd;
function d_() {
  if (Vd) return cc;
  Vd = 1;
  var e = fb(),
    t = Mf(),
    r = Ne(),
    n = Cf(),
    i = $f(),
    a = ga();
  function o(u, c, s) {
    c = e(c, u);
    for (var f = -1, l = c.length, h = !1; ++f < l; ) {
      var d = a(c[f]);
      if (!(h = u != null && s(u, d))) break;
      u = u[d];
    }
    return h || ++f != l
      ? h
      : ((l = u == null ? 0 : u.length),
        !!l && i(l) && n(d, l) && (r(u) || t(u)));
  }
  return ((cc = o), cc);
}
var sc, Xd;
function v_() {
  if (Xd) return sc;
  Xd = 1;
  var e = p_(),
    t = d_();
  function r(n, i) {
    return n != null && t(n, i, e);
  }
  return ((sc = r), sc);
}
var lc, Yd;
function y_() {
  if (Yd) return lc;
  Yd = 1;
  var e = If(),
    t = hb(),
    r = v_(),
    n = vf(),
    i = Hb(),
    a = Gb(),
    o = ga(),
    u = 1,
    c = 2;
  function s(f, l) {
    return n(f) && i(l)
      ? a(o(f), l)
      : function (h) {
          var d = t(h, f);
          return d === void 0 && d === l ? r(h, f) : e(l, d, u | c);
        };
  }
  return ((lc = s), lc);
}
var fc, Zd;
function Br() {
  if (Zd) return fc;
  Zd = 1;
  function e(t) {
    return t;
  }
  return ((fc = e), fc);
}
var hc, Jd;
function m_() {
  if (Jd) return hc;
  Jd = 1;
  function e(t) {
    return function (r) {
      return r == null ? void 0 : r[t];
    };
  }
  return ((hc = e), hc);
}
var pc, Qd;
function g_() {
  if (Qd) return pc;
  Qd = 1;
  var e = wf();
  function t(r) {
    return function (n) {
      return e(n, r);
    };
  }
  return ((pc = t), pc);
}
var dc, ev;
function b_() {
  if (ev) return dc;
  ev = 1;
  var e = m_(),
    t = g_(),
    r = vf(),
    n = ga();
  function i(a) {
    return r(a) ? e(n(a)) : t(a);
  }
  return ((dc = i), dc);
}
var vc, tv;
function Mt() {
  if (tv) return vc;
  tv = 1;
  var e = h_(),
    t = y_(),
    r = Br(),
    n = Ne(),
    i = b_();
  function a(o) {
    return typeof o == "function"
      ? o
      : o == null
        ? r
        : typeof o == "object"
          ? n(o)
            ? t(o[0], o[1])
            : e(o)
          : i(o);
  }
  return ((vc = a), vc);
}
var yc, rv;
function Kb() {
  if (rv) return yc;
  rv = 1;
  function e(t, r, n, i) {
    for (var a = t.length, o = n + (i ? 1 : -1); i ? o-- : ++o < a; )
      if (r(t[o], o, t)) return o;
    return -1;
  }
  return ((yc = e), yc);
}
var mc, nv;
function x_() {
  if (nv) return mc;
  nv = 1;
  function e(t) {
    return t !== t;
  }
  return ((mc = e), mc);
}
var gc, iv;
function w_() {
  if (iv) return gc;
  iv = 1;
  function e(t, r, n) {
    for (var i = n - 1, a = t.length; ++i < a; ) if (t[i] === r) return i;
    return -1;
  }
  return ((gc = e), gc);
}
var bc, av;
function O_() {
  if (av) return bc;
  av = 1;
  var e = Kb(),
    t = x_(),
    r = w_();
  function n(i, a, o) {
    return a === a ? r(i, a, o) : e(i, t, o);
  }
  return ((bc = n), bc);
}
var xc, ov;
function __() {
  if (ov) return xc;
  ov = 1;
  var e = O_();
  function t(r, n) {
    var i = r == null ? 0 : r.length;
    return !!i && e(r, n, 0) > -1;
  }
  return ((xc = t), xc);
}
var wc, uv;
function S_() {
  if (uv) return wc;
  uv = 1;
  function e(t, r, n) {
    for (var i = -1, a = t == null ? 0 : t.length; ++i < a; )
      if (n(r, t[i])) return !0;
    return !1;
  }
  return ((wc = e), wc);
}
var Oc, cv;
function A_() {
  if (cv) return Oc;
  cv = 1;
  function e() {}
  return ((Oc = e), Oc);
}
var _c, sv;
function P_() {
  if (sv) return _c;
  sv = 1;
  var e = zb(),
    t = A_(),
    r = jf(),
    n = 1 / 0,
    i =
      e && 1 / r(new e([, -0]))[1] == n
        ? function (a) {
            return new e(a);
          }
        : t;
  return ((_c = i), _c);
}
var Sc, lv;
function T_() {
  if (lv) return Sc;
  lv = 1;
  var e = Nb(),
    t = __(),
    r = S_(),
    n = Rb(),
    i = P_(),
    a = jf(),
    o = 200;
  function u(c, s, f) {
    var l = -1,
      h = t,
      d = c.length,
      y = !0,
      v = [],
      p = v;
    if (f) ((y = !1), (h = r));
    else if (d >= o) {
      var b = s ? null : i(c);
      if (b) return a(b);
      ((y = !1), (h = n), (p = new e()));
    } else p = s ? [] : v;
    e: for (; ++l < d; ) {
      var x = c[l],
        w = s ? s(x) : x;
      if (((x = f || x !== 0 ? x : 0), y && w === w)) {
        for (var O = p.length; O--; ) if (p[O] === w) continue e;
        (s && p.push(w), v.push(x));
      } else h(p, w, f) || (p !== v && p.push(w), v.push(x));
    }
    return v;
  }
  return ((Sc = u), Sc);
}
var Ac, fv;
function E_() {
  if (fv) return Ac;
  fv = 1;
  var e = Mt(),
    t = T_();
  function r(n, i) {
    return n && n.length ? t(n, e(i, 2)) : [];
  }
  return ((Ac = r), Ac);
}
var j_ = E_();
const hv = ce(j_);
function Vb(e, t, r) {
  return t === !0 ? hv(e, r) : Z(t) ? hv(e, t) : e;
}
function yr(e) {
  "@babel/helpers - typeof";
  return (
    (yr =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    yr(e)
  );
}
var M_ = ["ref"];
function pv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function st(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? pv(Object(r), !0).forEach(function (n) {
          Sa(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : pv(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function C_(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function dv(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, Yb(n.key), n));
  }
}
function $_(e, t, r) {
  return (
    t && dv(e.prototype, t),
    r && dv(e, r),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function I_(e, t, r) {
  return (
    (t = Ai(t)),
    k_(
      e,
      Xb() ? Reflect.construct(t, r || [], Ai(e).constructor) : t.apply(e, r),
    )
  );
}
function k_(e, t) {
  if (t && (yr(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return N_(e);
}
function N_(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function Xb() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (Xb = function () {
    return !!e;
  })();
}
function Ai(e) {
  return (
    (Ai = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    Ai(e)
  );
}
function D_(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && cl(e, t));
}
function cl(e, t) {
  return (
    (cl = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    cl(e, t)
  );
}
function Sa(e, t, r) {
  return (
    (t = Yb(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Yb(e) {
  var t = R_(e, "string");
  return yr(t) == "symbol" ? t : t + "";
}
function R_(e, t) {
  if (yr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (yr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function q_(e, t) {
  if (e == null) return {};
  var r = L_(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function L_(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function B_(e) {
  return e.value;
}
function F_(e, t) {
  if (T.isValidElement(e)) return T.cloneElement(e, t);
  if (typeof e == "function") return T.createElement(e, t);
  t.ref;
  var r = q_(t, M_);
  return T.createElement(Ef, r);
}
var vv = 1,
  fr = (function (e) {
    function t() {
      var r;
      C_(this, t);
      for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++)
        i[a] = arguments[a];
      return (
        (r = I_(this, t, [].concat(i))),
        Sa(r, "lastBoundingBox", { width: -1, height: -1 }),
        r
      );
    }
    return (
      D_(t, e),
      $_(
        t,
        [
          {
            key: "componentDidMount",
            value: function () {
              this.updateBBox();
            },
          },
          {
            key: "componentDidUpdate",
            value: function () {
              this.updateBBox();
            },
          },
          {
            key: "getBBox",
            value: function () {
              if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
                var n = this.wrapperNode.getBoundingClientRect();
                return (
                  (n.height = this.wrapperNode.offsetHeight),
                  (n.width = this.wrapperNode.offsetWidth),
                  n
                );
              }
              return null;
            },
          },
          {
            key: "updateBBox",
            value: function () {
              var n = this.props.onBBoxUpdate,
                i = this.getBBox();
              i
                ? (Math.abs(i.width - this.lastBoundingBox.width) > vv ||
                    Math.abs(i.height - this.lastBoundingBox.height) > vv) &&
                  ((this.lastBoundingBox.width = i.width),
                  (this.lastBoundingBox.height = i.height),
                  n && n(i))
                : (this.lastBoundingBox.width !== -1 ||
                    this.lastBoundingBox.height !== -1) &&
                  ((this.lastBoundingBox.width = -1),
                  (this.lastBoundingBox.height = -1),
                  n && n(null));
            },
          },
          {
            key: "getBBoxSnapshot",
            value: function () {
              return this.lastBoundingBox.width >= 0 &&
                this.lastBoundingBox.height >= 0
                ? st({}, this.lastBoundingBox)
                : { width: 0, height: 0 };
            },
          },
          {
            key: "getDefaultPosition",
            value: function (n) {
              var i = this.props,
                a = i.layout,
                o = i.align,
                u = i.verticalAlign,
                c = i.margin,
                s = i.chartWidth,
                f = i.chartHeight,
                l,
                h;
              if (
                !n ||
                ((n.left === void 0 || n.left === null) &&
                  (n.right === void 0 || n.right === null))
              )
                if (o === "center" && a === "vertical") {
                  var d = this.getBBoxSnapshot();
                  l = { left: ((s || 0) - d.width) / 2 };
                } else
                  l =
                    o === "right"
                      ? { right: (c && c.right) || 0 }
                      : { left: (c && c.left) || 0 };
              if (
                !n ||
                ((n.top === void 0 || n.top === null) &&
                  (n.bottom === void 0 || n.bottom === null))
              )
                if (u === "middle") {
                  var y = this.getBBoxSnapshot();
                  h = { top: ((f || 0) - y.height) / 2 };
                } else
                  h =
                    u === "bottom"
                      ? { bottom: (c && c.bottom) || 0 }
                      : { top: (c && c.top) || 0 };
              return st(st({}, l), h);
            },
          },
          {
            key: "render",
            value: function () {
              var n = this,
                i = this.props,
                a = i.content,
                o = i.width,
                u = i.height,
                c = i.wrapperStyle,
                s = i.payloadUniqBy,
                f = i.payload,
                l = st(
                  st(
                    {
                      position: "absolute",
                      width: o || "auto",
                      height: u || "auto",
                    },
                    this.getDefaultPosition(c),
                  ),
                  c,
                );
              return T.createElement(
                "div",
                {
                  className: "recharts-legend-wrapper",
                  style: l,
                  ref: function (d) {
                    n.wrapperNode = d;
                  },
                },
                F_(a, st(st({}, this.props), {}, { payload: Vb(f, s, B_) })),
              );
            },
          },
        ],
        [
          {
            key: "getWithHeight",
            value: function (n, i) {
              var a = st(st({}, this.defaultProps), n.props),
                o = a.layout;
              return o === "vertical" && q(n.props.height)
                ? { height: n.props.height }
                : o === "horizontal"
                  ? { width: n.props.width || i }
                  : null;
            },
          },
        ],
      )
    );
  })(R.PureComponent);
Sa(fr, "displayName", "Legend");
Sa(fr, "defaultProps", {
  iconSize: 14,
  layout: "horizontal",
  align: "center",
  verticalAlign: "bottom",
});
var Pc, yv;
function U_() {
  if (yv) return Pc;
  yv = 1;
  var e = Hn(),
    t = Mf(),
    r = Ne(),
    n = e ? e.isConcatSpreadable : void 0;
  function i(a) {
    return r(a) || t(a) || !!(n && a && a[n]);
  }
  return ((Pc = i), Pc);
}
var Tc, mv;
function Zb() {
  if (mv) return Tc;
  mv = 1;
  var e = Lb(),
    t = U_();
  function r(n, i, a, o, u) {
    var c = -1,
      s = n.length;
    for (a || (a = t), u || (u = []); ++c < s; ) {
      var f = n[c];
      i > 0 && a(f)
        ? i > 1
          ? r(f, i - 1, a, o, u)
          : e(u, f)
        : o || (u[u.length] = f);
    }
    return u;
  }
  return ((Tc = r), Tc);
}
var Ec, gv;
function W_() {
  if (gv) return Ec;
  gv = 1;
  function e(t) {
    return function (r, n, i) {
      for (var a = -1, o = Object(r), u = i(r), c = u.length; c--; ) {
        var s = u[t ? c : ++a];
        if (n(o[s], s, o) === !1) break;
      }
      return r;
    };
  }
  return ((Ec = e), Ec);
}
var jc, bv;
function z_() {
  if (bv) return jc;
  bv = 1;
  var e = W_(),
    t = e();
  return ((jc = t), jc);
}
var Mc, xv;
function Jb() {
  if (xv) return Mc;
  xv = 1;
  var e = z_(),
    t = _a();
  function r(n, i) {
    return n && e(n, i, t);
  }
  return ((Mc = r), Mc);
}
var Cc, wv;
function H_() {
  if (wv) return Cc;
  wv = 1;
  var e = Vn();
  function t(r, n) {
    return function (i, a) {
      if (i == null) return i;
      if (!e(i)) return r(i, a);
      for (
        var o = i.length, u = n ? o : -1, c = Object(i);
        (n ? u-- : ++u < o) && a(c[u], u, c) !== !1;
      );
      return i;
    };
  }
  return ((Cc = t), Cc);
}
var $c, Ov;
function kf() {
  if (Ov) return $c;
  Ov = 1;
  var e = Jb(),
    t = H_(),
    r = t(e);
  return (($c = r), $c);
}
var Ic, _v;
function Qb() {
  if (_v) return Ic;
  _v = 1;
  var e = kf(),
    t = Vn();
  function r(n, i) {
    var a = -1,
      o = t(n) ? Array(n.length) : [];
    return (
      e(n, function (u, c, s) {
        o[++a] = i(u, c, s);
      }),
      o
    );
  }
  return ((Ic = r), Ic);
}
var kc, Sv;
function G_() {
  if (Sv) return kc;
  Sv = 1;
  function e(t, r) {
    var n = t.length;
    for (t.sort(r); n--; ) t[n] = t[n].value;
    return t;
  }
  return ((kc = e), kc);
}
var Nc, Av;
function K_() {
  if (Av) return Nc;
  Av = 1;
  var e = qr();
  function t(r, n) {
    if (r !== n) {
      var i = r !== void 0,
        a = r === null,
        o = r === r,
        u = e(r),
        c = n !== void 0,
        s = n === null,
        f = n === n,
        l = e(n);
      if (
        (!s && !l && !u && r > n) ||
        (u && c && f && !s && !l) ||
        (a && c && f) ||
        (!i && f) ||
        !o
      )
        return 1;
      if (
        (!a && !u && !l && r < n) ||
        (l && i && o && !a && !u) ||
        (s && i && o) ||
        (!c && o) ||
        !f
      )
        return -1;
    }
    return 0;
  }
  return ((Nc = t), Nc);
}
var Dc, Pv;
function V_() {
  if (Pv) return Dc;
  Pv = 1;
  var e = K_();
  function t(r, n, i) {
    for (
      var a = -1, o = r.criteria, u = n.criteria, c = o.length, s = i.length;
      ++a < c;
    ) {
      var f = e(o[a], u[a]);
      if (f) {
        if (a >= s) return f;
        var l = i[a];
        return f * (l == "desc" ? -1 : 1);
      }
    }
    return r.index - n.index;
  }
  return ((Dc = t), Dc);
}
var Rc, Tv;
function X_() {
  if (Tv) return Rc;
  Tv = 1;
  var e = xf(),
    t = wf(),
    r = Mt(),
    n = Qb(),
    i = G_(),
    a = Fb(),
    o = V_(),
    u = Br(),
    c = Ne();
  function s(f, l, h) {
    l.length
      ? (l = e(l, function (v) {
          return c(v)
            ? function (p) {
                return t(p, v.length === 1 ? v[0] : v);
              }
            : v;
        }))
      : (l = [u]);
    var d = -1;
    l = e(l, a(r));
    var y = n(f, function (v, p, b) {
      var x = e(l, function (w) {
        return w(v);
      });
      return { criteria: x, index: ++d, value: v };
    });
    return i(y, function (v, p) {
      return o(v, p, h);
    });
  }
  return ((Rc = s), Rc);
}
var qc, Ev;
function Y_() {
  if (Ev) return qc;
  Ev = 1;
  function e(t, r, n) {
    switch (n.length) {
      case 0:
        return t.call(r);
      case 1:
        return t.call(r, n[0]);
      case 2:
        return t.call(r, n[0], n[1]);
      case 3:
        return t.call(r, n[0], n[1], n[2]);
    }
    return t.apply(r, n);
  }
  return ((qc = e), qc);
}
var Lc, jv;
function Z_() {
  if (jv) return Lc;
  jv = 1;
  var e = Y_(),
    t = Math.max;
  function r(n, i, a) {
    return (
      (i = t(i === void 0 ? n.length - 1 : i, 0)),
      function () {
        for (
          var o = arguments, u = -1, c = t(o.length - i, 0), s = Array(c);
          ++u < c;
        )
          s[u] = o[i + u];
        u = -1;
        for (var f = Array(i + 1); ++u < i; ) f[u] = o[u];
        return ((f[i] = a(s)), e(n, this, f));
      }
    );
  }
  return ((Lc = r), Lc);
}
var Bc, Mv;
function J_() {
  if (Mv) return Bc;
  Mv = 1;
  function e(t) {
    return function () {
      return t;
    };
  }
  return ((Bc = e), Bc);
}
var Fc, Cv;
function e0() {
  if (Cv) return Fc;
  Cv = 1;
  var e = Zt(),
    t = (function () {
      try {
        var r = e(Object, "defineProperty");
        return (r({}, "", {}), r);
      } catch {}
    })();
  return ((Fc = t), Fc);
}
var Uc, $v;
function Q_() {
  if ($v) return Uc;
  $v = 1;
  var e = J_(),
    t = e0(),
    r = Br(),
    n = t
      ? function (i, a) {
          return t(i, "toString", {
            configurable: !0,
            enumerable: !1,
            value: e(a),
            writable: !0,
          });
        }
      : r;
  return ((Uc = n), Uc);
}
var Wc, Iv;
function eS() {
  if (Iv) return Wc;
  Iv = 1;
  var e = 800,
    t = 16,
    r = Date.now;
  function n(i) {
    var a = 0,
      o = 0;
    return function () {
      var u = r(),
        c = t - (u - o);
      if (((o = u), c > 0)) {
        if (++a >= e) return arguments[0];
      } else a = 0;
      return i.apply(void 0, arguments);
    };
  }
  return ((Wc = n), Wc);
}
var zc, kv;
function tS() {
  if (kv) return zc;
  kv = 1;
  var e = Q_(),
    t = eS(),
    r = t(e);
  return ((zc = r), zc);
}
var Hc, Nv;
function rS() {
  if (Nv) return Hc;
  Nv = 1;
  var e = Br(),
    t = Z_(),
    r = tS();
  function n(i, a) {
    return r(t(i, a, e), i + "");
  }
  return ((Hc = n), Hc);
}
var Gc, Dv;
function Aa() {
  if (Dv) return Gc;
  Dv = 1;
  var e = mf(),
    t = Vn(),
    r = Cf(),
    n = jt();
  function i(a, o, u) {
    if (!n(u)) return !1;
    var c = typeof o;
    return (c == "number" ? t(u) && r(o, u.length) : c == "string" && o in u)
      ? e(u[o], a)
      : !1;
  }
  return ((Gc = i), Gc);
}
var Kc, Rv;
function nS() {
  if (Rv) return Kc;
  Rv = 1;
  var e = Zb(),
    t = X_(),
    r = rS(),
    n = Aa(),
    i = r(function (a, o) {
      if (a == null) return [];
      var u = o.length;
      return (
        u > 1 && n(a, o[0], o[1])
          ? (o = [])
          : u > 2 && n(o[0], o[1], o[2]) && (o = [o[0]]),
        t(a, e(o, 1), [])
      );
    });
  return ((Kc = i), Kc);
}
var iS = nS();
const Nf = ce(iS);
function hn(e) {
  "@babel/helpers - typeof";
  return (
    (hn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    hn(e)
  );
}
function sl() {
  return (
    (sl = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    sl.apply(this, arguments)
  );
}
function aS(e, t) {
  return sS(e) || cS(e, t) || uS(e, t) || oS();
}
function oS() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function uS(e, t) {
  if (e) {
    if (typeof e == "string") return qv(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return qv(e, t);
  }
}
function qv(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function cS(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      i,
      a,
      o,
      u = [],
      c = !0,
      s = !1;
    try {
      if (((a = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t);
          c = !0
        );
    } catch (f) {
      ((s = !0), (i = f));
    } finally {
      try {
        if (!c && r.return != null && ((o = r.return()), Object(o) !== o))
          return;
      } finally {
        if (s) throw i;
      }
    }
    return u;
  }
}
function sS(e) {
  if (Array.isArray(e)) return e;
}
function Lv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Vc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Lv(Object(r), !0).forEach(function (n) {
          lS(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Lv(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function lS(e, t, r) {
  return (
    (t = fS(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function fS(e) {
  var t = hS(e, "string");
  return hn(t) == "symbol" ? t : t + "";
}
function hS(e, t) {
  if (hn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (hn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function pS(e) {
  return Array.isArray(e) && Oe(e[0]) && Oe(e[1]) ? e.join(" ~ ") : e;
}
var dS = function (t) {
  var r = t.separator,
    n = r === void 0 ? " : " : r,
    i = t.contentStyle,
    a = i === void 0 ? {} : i,
    o = t.itemStyle,
    u = o === void 0 ? {} : o,
    c = t.labelStyle,
    s = c === void 0 ? {} : c,
    f = t.payload,
    l = t.formatter,
    h = t.itemSorter,
    d = t.wrapperClassName,
    y = t.labelClassName,
    v = t.label,
    p = t.labelFormatter,
    b = t.accessibilityLayer,
    x = b === void 0 ? !1 : b,
    w = function () {
      if (f && f.length) {
        var P = { padding: 0, margin: 0 },
          j = (h ? Nf(f, h) : f).map(function (C, M) {
            if (C.type === "none") return null;
            var k = Vc(
                {
                  display: "block",
                  paddingTop: 4,
                  paddingBottom: 4,
                  color: C.color || "#000",
                },
                u,
              ),
              N = C.formatter || l || pS,
              L = C.value,
              B = C.name,
              z = L,
              K = B;
            if (N && z != null && K != null) {
              var U = N(L, B, C, M, f);
              if (Array.isArray(U)) {
                var V = aS(U, 2);
                ((z = V[0]), (K = V[1]));
              } else z = U;
            }
            return T.createElement(
              "li",
              {
                className: "recharts-tooltip-item",
                key: "tooltip-item-".concat(M),
                style: k,
              },
              Oe(K)
                ? T.createElement(
                    "span",
                    { className: "recharts-tooltip-item-name" },
                    K,
                  )
                : null,
              Oe(K)
                ? T.createElement(
                    "span",
                    { className: "recharts-tooltip-item-separator" },
                    n,
                  )
                : null,
              T.createElement(
                "span",
                { className: "recharts-tooltip-item-value" },
                z,
              ),
              T.createElement(
                "span",
                { className: "recharts-tooltip-item-unit" },
                C.unit || "",
              ),
            );
          });
        return T.createElement(
          "ul",
          { className: "recharts-tooltip-item-list", style: P },
          j,
        );
      }
      return null;
    },
    O = Vc(
      {
        margin: 0,
        padding: 10,
        backgroundColor: "#fff",
        border: "1px solid #ccc",
        whiteSpace: "nowrap",
      },
      a,
    ),
    m = Vc({ margin: 0 }, s),
    g = !J(v),
    _ = g ? v : "",
    S = te("recharts-default-tooltip", d),
    A = te("recharts-tooltip-label", y);
  g && p && f !== void 0 && f !== null && (_ = p(v, f));
  var $ = x ? { role: "status", "aria-live": "assertive" } : {};
  return T.createElement(
    "div",
    sl({ className: S, style: O }, $),
    T.createElement(
      "p",
      { className: A, style: m },
      T.isValidElement(_) ? _ : "".concat(_),
    ),
    w(),
  );
};
function pn(e) {
  "@babel/helpers - typeof";
  return (
    (pn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    pn(e)
  );
}
function ii(e, t, r) {
  return (
    (t = vS(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function vS(e) {
  var t = yS(e, "string");
  return pn(t) == "symbol" ? t : t + "";
}
function yS(e, t) {
  if (pn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (pn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Gr = "recharts-tooltip-wrapper",
  mS = { visibility: "hidden" };
function gS(e) {
  var t = e.coordinate,
    r = e.translateX,
    n = e.translateY;
  return te(
    Gr,
    ii(
      ii(
        ii(
          ii({}, "".concat(Gr, "-right"), q(r) && t && q(t.x) && r >= t.x),
          "".concat(Gr, "-left"),
          q(r) && t && q(t.x) && r < t.x,
        ),
        "".concat(Gr, "-bottom"),
        q(n) && t && q(t.y) && n >= t.y,
      ),
      "".concat(Gr, "-top"),
      q(n) && t && q(t.y) && n < t.y,
    ),
  );
}
function Bv(e) {
  var t = e.allowEscapeViewBox,
    r = e.coordinate,
    n = e.key,
    i = e.offsetTopLeft,
    a = e.position,
    o = e.reverseDirection,
    u = e.tooltipDimension,
    c = e.viewBox,
    s = e.viewBoxDimension;
  if (a && q(a[n])) return a[n];
  var f = r[n] - u - i,
    l = r[n] + i;
  if (t[n]) return o[n] ? f : l;
  if (o[n]) {
    var h = f,
      d = c[n];
    return h < d ? Math.max(l, c[n]) : Math.max(f, c[n]);
  }
  var y = l + u,
    v = c[n] + s;
  return y > v ? Math.max(f, c[n]) : Math.max(l, c[n]);
}
function bS(e) {
  var t = e.translateX,
    r = e.translateY,
    n = e.useTranslate3d;
  return {
    transform: n
      ? "translate3d(".concat(t, "px, ").concat(r, "px, 0)")
      : "translate(".concat(t, "px, ").concat(r, "px)"),
  };
}
function xS(e) {
  var t = e.allowEscapeViewBox,
    r = e.coordinate,
    n = e.offsetTopLeft,
    i = e.position,
    a = e.reverseDirection,
    o = e.tooltipBox,
    u = e.useTranslate3d,
    c = e.viewBox,
    s,
    f,
    l;
  return (
    o.height > 0 && o.width > 0 && r
      ? ((f = Bv({
          allowEscapeViewBox: t,
          coordinate: r,
          key: "x",
          offsetTopLeft: n,
          position: i,
          reverseDirection: a,
          tooltipDimension: o.width,
          viewBox: c,
          viewBoxDimension: c.width,
        })),
        (l = Bv({
          allowEscapeViewBox: t,
          coordinate: r,
          key: "y",
          offsetTopLeft: n,
          position: i,
          reverseDirection: a,
          tooltipDimension: o.height,
          viewBox: c,
          viewBoxDimension: c.height,
        })),
        (s = bS({ translateX: f, translateY: l, useTranslate3d: u })))
      : (s = mS),
    {
      cssProperties: s,
      cssClasses: gS({ translateX: f, translateY: l, coordinate: r }),
    }
  );
}
function mr(e) {
  "@babel/helpers - typeof";
  return (
    (mr =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    mr(e)
  );
}
function Fv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Uv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Fv(Object(r), !0).forEach(function (n) {
          fl(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Fv(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function wS(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function OS(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, r0(n.key), n));
  }
}
function _S(e, t, r) {
  return (
    t && OS(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function SS(e, t, r) {
  return (
    (t = Pi(t)),
    AS(
      e,
      t0() ? Reflect.construct(t, r || [], Pi(e).constructor) : t.apply(e, r),
    )
  );
}
function AS(e, t) {
  if (t && (mr(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return PS(e);
}
function PS(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function t0() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (t0 = function () {
    return !!e;
  })();
}
function Pi(e) {
  return (
    (Pi = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    Pi(e)
  );
}
function TS(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && ll(e, t));
}
function ll(e, t) {
  return (
    (ll = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    ll(e, t)
  );
}
function fl(e, t, r) {
  return (
    (t = r0(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function r0(e) {
  var t = ES(e, "string");
  return mr(t) == "symbol" ? t : t + "";
}
function ES(e, t) {
  if (mr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (mr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var Wv = 1,
  jS = (function (e) {
    function t() {
      var r;
      wS(this, t);
      for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++)
        i[a] = arguments[a];
      return (
        (r = SS(this, t, [].concat(i))),
        fl(r, "state", {
          dismissed: !1,
          dismissedAtCoordinate: { x: 0, y: 0 },
          lastBoundingBox: { width: -1, height: -1 },
        }),
        fl(r, "handleKeyDown", function (o) {
          if (o.key === "Escape") {
            var u, c, s, f;
            r.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x:
                  (u =
                    (c = r.props.coordinate) === null || c === void 0
                      ? void 0
                      : c.x) !== null && u !== void 0
                    ? u
                    : 0,
                y:
                  (s =
                    (f = r.props.coordinate) === null || f === void 0
                      ? void 0
                      : f.y) !== null && s !== void 0
                    ? s
                    : 0,
              },
            });
          }
        }),
        r
      );
    }
    return (
      TS(t, e),
      _S(t, [
        {
          key: "updateBBox",
          value: function () {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var n = this.wrapperNode.getBoundingClientRect();
              (Math.abs(n.width - this.state.lastBoundingBox.width) > Wv ||
                Math.abs(n.height - this.state.lastBoundingBox.height) > Wv) &&
                this.setState({
                  lastBoundingBox: { width: n.width, height: n.height },
                });
            } else
              (this.state.lastBoundingBox.width !== -1 ||
                this.state.lastBoundingBox.height !== -1) &&
                this.setState({ lastBoundingBox: { width: -1, height: -1 } });
          },
        },
        {
          key: "componentDidMount",
          value: function () {
            (document.addEventListener("keydown", this.handleKeyDown),
              this.updateBBox());
          },
        },
        {
          key: "componentWillUnmount",
          value: function () {
            document.removeEventListener("keydown", this.handleKeyDown);
          },
        },
        {
          key: "componentDidUpdate",
          value: function () {
            var n, i;
            (this.props.active && this.updateBBox(),
              this.state.dismissed &&
                (((n = this.props.coordinate) === null || n === void 0
                  ? void 0
                  : n.x) !== this.state.dismissedAtCoordinate.x ||
                  ((i = this.props.coordinate) === null || i === void 0
                    ? void 0
                    : i.y) !== this.state.dismissedAtCoordinate.y) &&
                (this.state.dismissed = !1));
          },
        },
        {
          key: "render",
          value: function () {
            var n = this,
              i = this.props,
              a = i.active,
              o = i.allowEscapeViewBox,
              u = i.animationDuration,
              c = i.animationEasing,
              s = i.children,
              f = i.coordinate,
              l = i.hasPayload,
              h = i.isAnimationActive,
              d = i.offset,
              y = i.position,
              v = i.reverseDirection,
              p = i.useTranslate3d,
              b = i.viewBox,
              x = i.wrapperStyle,
              w = xS({
                allowEscapeViewBox: o,
                coordinate: f,
                offsetTopLeft: d,
                position: y,
                reverseDirection: v,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: p,
                viewBox: b,
              }),
              O = w.cssClasses,
              m = w.cssProperties,
              g = Uv(
                Uv(
                  {
                    transition:
                      h && a ? "transform ".concat(u, "ms ").concat(c) : void 0,
                  },
                  m,
                ),
                {},
                {
                  pointerEvents: "none",
                  visibility:
                    !this.state.dismissed && a && l ? "visible" : "hidden",
                  position: "absolute",
                  top: 0,
                  left: 0,
                },
                x,
              );
            return T.createElement(
              "div",
              {
                tabIndex: -1,
                className: O,
                style: g,
                ref: function (S) {
                  n.wrapperNode = S;
                },
              },
              s,
            );
          },
        },
      ])
    );
  })(R.PureComponent),
  MS = function () {
    return !(
      typeof window < "u" &&
      window.document &&
      window.document.createElement &&
      window.setTimeout
    );
  },
  Fr = { isSsr: MS() };
function gr(e) {
  "@babel/helpers - typeof";
  return (
    (gr =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    gr(e)
  );
}
function zv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Hv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? zv(Object(r), !0).forEach(function (n) {
          Df(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : zv(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function CS(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function $S(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, i0(n.key), n));
  }
}
function IS(e, t, r) {
  return (
    t && $S(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function kS(e, t, r) {
  return (
    (t = Ti(t)),
    NS(
      e,
      n0() ? Reflect.construct(t, r || [], Ti(e).constructor) : t.apply(e, r),
    )
  );
}
function NS(e, t) {
  if (t && (gr(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return DS(e);
}
function DS(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function n0() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (n0 = function () {
    return !!e;
  })();
}
function Ti(e) {
  return (
    (Ti = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    Ti(e)
  );
}
function RS(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && hl(e, t));
}
function hl(e, t) {
  return (
    (hl = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    hl(e, t)
  );
}
function Df(e, t, r) {
  return (
    (t = i0(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function i0(e) {
  var t = qS(e, "string");
  return gr(t) == "symbol" ? t : t + "";
}
function qS(e, t) {
  if (gr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (gr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function LS(e) {
  return e.dataKey;
}
function BS(e, t) {
  return T.isValidElement(e)
    ? T.cloneElement(e, t)
    : typeof e == "function"
      ? T.createElement(e, t)
      : T.createElement(dS, t);
}
var Ze = (function (e) {
  function t() {
    return (CS(this, t), kS(this, t, arguments));
  }
  return (
    RS(t, e),
    IS(t, [
      {
        key: "render",
        value: function () {
          var n = this,
            i = this.props,
            a = i.active,
            o = i.allowEscapeViewBox,
            u = i.animationDuration,
            c = i.animationEasing,
            s = i.content,
            f = i.coordinate,
            l = i.filterNull,
            h = i.isAnimationActive,
            d = i.offset,
            y = i.payload,
            v = i.payloadUniqBy,
            p = i.position,
            b = i.reverseDirection,
            x = i.useTranslate3d,
            w = i.viewBox,
            O = i.wrapperStyle,
            m = y ?? [];
          l &&
            m.length &&
            (m = Vb(
              y.filter(function (_) {
                return (
                  _.value != null && (_.hide !== !0 || n.props.includeHidden)
                );
              }),
              v,
              LS,
            ));
          var g = m.length > 0;
          return T.createElement(
            jS,
            {
              allowEscapeViewBox: o,
              animationDuration: u,
              animationEasing: c,
              isAnimationActive: h,
              active: a,
              coordinate: f,
              hasPayload: g,
              offset: d,
              position: p,
              reverseDirection: b,
              useTranslate3d: x,
              viewBox: w,
              wrapperStyle: O,
            },
            BS(s, Hv(Hv({}, this.props), {}, { payload: m })),
          );
        },
      },
    ])
  );
})(R.PureComponent);
Df(Ze, "displayName", "Tooltip");
Df(Ze, "defaultProps", {
  accessibilityLayer: !1,
  allowEscapeViewBox: { x: !1, y: !1 },
  animationDuration: 400,
  animationEasing: "ease",
  contentStyle: {},
  coordinate: { x: 0, y: 0 },
  cursor: !0,
  cursorStyle: {},
  filterNull: !0,
  isAnimationActive: !Fr.isSsr,
  itemStyle: {},
  labelStyle: {},
  offset: 10,
  reverseDirection: { x: !1, y: !1 },
  separator: " : ",
  trigger: "hover",
  useTranslate3d: !1,
  viewBox: { x: 0, y: 0, height: 0, width: 0 },
  wrapperStyle: {},
});
var Xc, Gv;
function FS() {
  if (Gv) return Xc;
  Gv = 1;
  var e = ct(),
    t = function () {
      return e.Date.now();
    };
  return ((Xc = t), Xc);
}
var Yc, Kv;
function US() {
  if (Kv) return Yc;
  Kv = 1;
  var e = /\s/;
  function t(r) {
    for (var n = r.length; n-- && e.test(r.charAt(n)); );
    return n;
  }
  return ((Yc = t), Yc);
}
var Zc, Vv;
function WS() {
  if (Vv) return Zc;
  Vv = 1;
  var e = US(),
    t = /^\s+/;
  function r(n) {
    return n && n.slice(0, e(n) + 1).replace(t, "");
  }
  return ((Zc = r), Zc);
}
var Jc, Xv;
function a0() {
  if (Xv) return Jc;
  Xv = 1;
  var e = WS(),
    t = jt(),
    r = qr(),
    n = NaN,
    i = /^[-+]0x[0-9a-f]+$/i,
    a = /^0b[01]+$/i,
    o = /^0o[0-7]+$/i,
    u = parseInt;
  function c(s) {
    if (typeof s == "number") return s;
    if (r(s)) return n;
    if (t(s)) {
      var f = typeof s.valueOf == "function" ? s.valueOf() : s;
      s = t(f) ? f + "" : f;
    }
    if (typeof s != "string") return s === 0 ? s : +s;
    s = e(s);
    var l = a.test(s);
    return l || o.test(s) ? u(s.slice(2), l ? 2 : 8) : i.test(s) ? n : +s;
  }
  return ((Jc = c), Jc);
}
var Qc, Yv;
function zS() {
  if (Yv) return Qc;
  Yv = 1;
  var e = jt(),
    t = FS(),
    r = a0(),
    n = "Expected a function",
    i = Math.max,
    a = Math.min;
  function o(u, c, s) {
    var f,
      l,
      h,
      d,
      y,
      v,
      p = 0,
      b = !1,
      x = !1,
      w = !0;
    if (typeof u != "function") throw new TypeError(n);
    ((c = r(c) || 0),
      e(s) &&
        ((b = !!s.leading),
        (x = "maxWait" in s),
        (h = x ? i(r(s.maxWait) || 0, c) : h),
        (w = "trailing" in s ? !!s.trailing : w)));
    function O(j) {
      var C = f,
        M = l;
      return ((f = l = void 0), (p = j), (d = u.apply(M, C)), d);
    }
    function m(j) {
      return ((p = j), (y = setTimeout(S, c)), b ? O(j) : d);
    }
    function g(j) {
      var C = j - v,
        M = j - p,
        k = c - C;
      return x ? a(k, h - M) : k;
    }
    function _(j) {
      var C = j - v,
        M = j - p;
      return v === void 0 || C >= c || C < 0 || (x && M >= h);
    }
    function S() {
      var j = t();
      if (_(j)) return A(j);
      y = setTimeout(S, g(j));
    }
    function A(j) {
      return ((y = void 0), w && f ? O(j) : ((f = l = void 0), d));
    }
    function $() {
      (y !== void 0 && clearTimeout(y), (p = 0), (f = v = l = y = void 0));
    }
    function E() {
      return y === void 0 ? d : A(t());
    }
    function P() {
      var j = t(),
        C = _(j);
      if (((f = arguments), (l = this), (v = j), C)) {
        if (y === void 0) return m(v);
        if (x) return (clearTimeout(y), (y = setTimeout(S, c)), O(v));
      }
      return (y === void 0 && (y = setTimeout(S, c)), d);
    }
    return ((P.cancel = $), (P.flush = E), P);
  }
  return ((Qc = o), Qc);
}
var es, Zv;
function HS() {
  if (Zv) return es;
  Zv = 1;
  var e = zS(),
    t = jt(),
    r = "Expected a function";
  function n(i, a, o) {
    var u = !0,
      c = !0;
    if (typeof i != "function") throw new TypeError(r);
    return (
      t(o) &&
        ((u = "leading" in o ? !!o.leading : u),
        (c = "trailing" in o ? !!o.trailing : c)),
      e(i, a, { leading: u, maxWait: a, trailing: c })
    );
  }
  return ((es = n), es);
}
var GS = HS();
const o0 = ce(GS);
function dn(e) {
  "@babel/helpers - typeof";
  return (
    (dn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    dn(e)
  );
}
function Jv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function ai(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Jv(Object(r), !0).forEach(function (n) {
          KS(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Jv(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function KS(e, t, r) {
  return (
    (t = VS(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function VS(e) {
  var t = XS(e, "string");
  return dn(t) == "symbol" ? t : t + "";
}
function XS(e, t) {
  if (dn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (dn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function YS(e, t) {
  return eA(e) || QS(e, t) || JS(e, t) || ZS();
}
function ZS() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function JS(e, t) {
  if (e) {
    if (typeof e == "string") return Qv(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return Qv(e, t);
  }
}
function Qv(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function QS(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      i,
      a,
      o,
      u = [],
      c = !0,
      s = !1;
    try {
      if (((a = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t);
          c = !0
        );
    } catch (f) {
      ((s = !0), (i = f));
    } finally {
      try {
        if (!c && r.return != null && ((o = r.return()), Object(o) !== o))
          return;
      } finally {
        if (s) throw i;
      }
    }
    return u;
  }
}
function eA(e) {
  if (Array.isArray(e)) return e;
}
var ey = R.forwardRef(function (e, t) {
    var r = e.aspect,
      n = e.initialDimension,
      i = n === void 0 ? { width: -1, height: -1 } : n,
      a = e.width,
      o = a === void 0 ? "100%" : a,
      u = e.height,
      c = u === void 0 ? "100%" : u,
      s = e.minWidth,
      f = s === void 0 ? 0 : s,
      l = e.minHeight,
      h = e.maxHeight,
      d = e.children,
      y = e.debounce,
      v = y === void 0 ? 0 : y,
      p = e.id,
      b = e.className,
      x = e.onResize,
      w = e.style,
      O = w === void 0 ? {} : w,
      m = R.useRef(null),
      g = R.useRef();
    ((g.current = x),
      R.useImperativeHandle(t, function () {
        return Object.defineProperty(m.current, "current", {
          get: function () {
            return (
              console.warn(
                "The usage of ref.current.current is deprecated and will no longer be supported.",
              ),
              m.current
            );
          },
          configurable: !0,
        });
      }));
    var _ = R.useState({ containerWidth: i.width, containerHeight: i.height }),
      S = YS(_, 2),
      A = S[0],
      $ = S[1],
      E = R.useCallback(function (j, C) {
        $(function (M) {
          var k = Math.round(j),
            N = Math.round(C);
          return M.containerWidth === k && M.containerHeight === N
            ? M
            : { containerWidth: k, containerHeight: N };
        });
      }, []);
    R.useEffect(
      function () {
        var j = function (B) {
          var z,
            K = B[0].contentRect,
            U = K.width,
            V = K.height;
          (E(U, V),
            (z = g.current) === null || z === void 0 || z.call(g, U, V));
        };
        v > 0 && (j = o0(j, v, { trailing: !0, leading: !1 }));
        var C = new ResizeObserver(j),
          M = m.current.getBoundingClientRect(),
          k = M.width,
          N = M.height;
        return (
          E(k, N),
          C.observe(m.current),
          function () {
            C.disconnect();
          }
        );
      },
      [E, v],
    );
    var P = R.useMemo(
      function () {
        var j = A.containerWidth,
          C = A.containerHeight;
        if (j < 0 || C < 0) return null;
        (dt(
          Bt(o) || Bt(c),
          `The width(%s) and height(%s) are both fixed numbers,
       maybe you don't need to use a ResponsiveContainer.`,
          o,
          c,
        ),
          dt(!r || r > 0, "The aspect(%s) must be greater than zero.", r));
        var M = Bt(o) ? j : o,
          k = Bt(c) ? C : c;
        (r &&
          r > 0 &&
          (M ? (k = M / r) : k && (M = k * r), h && k > h && (k = h)),
          dt(
            M > 0 || k > 0,
            `The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`,
            M,
            k,
            o,
            c,
            f,
            l,
            r,
          ));
        var N = !Array.isArray(d) && pt(d.type).endsWith("Chart");
        return T.Children.map(d, function (L) {
          return T.isValidElement(L)
            ? R.cloneElement(
                L,
                ai(
                  { width: M, height: k },
                  N
                    ? {
                        style: ai(
                          {
                            height: "100%",
                            width: "100%",
                            maxHeight: k,
                            maxWidth: M,
                          },
                          L.props.style,
                        ),
                      }
                    : {},
                ),
              )
            : L;
        });
      },
      [r, d, c, h, l, f, A, o],
    );
    return T.createElement(
      "div",
      {
        id: p ? "".concat(p) : void 0,
        className: te("recharts-responsive-container", b),
        style: ai(
          ai({}, O),
          {},
          { width: o, height: c, minWidth: f, minHeight: l, maxHeight: h },
        ),
        ref: m,
      },
      P,
    );
  }),
  u0 = function (t) {
    return null;
  };
u0.displayName = "Cell";
function vn(e) {
  "@babel/helpers - typeof";
  return (
    (vn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    vn(e)
  );
}
function ty(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function pl(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? ty(Object(r), !0).forEach(function (n) {
          tA(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : ty(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function tA(e, t, r) {
  return (
    (t = rA(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function rA(e) {
  var t = nA(e, "string");
  return vn(t) == "symbol" ? t : t + "";
}
function nA(e, t) {
  if (vn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (vn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var nr = { widthCache: {}, cacheCount: 0 },
  iA = 2e3,
  aA = {
    position: "absolute",
    top: "-20000px",
    left: 0,
    padding: 0,
    margin: 0,
    border: "none",
    whiteSpace: "pre",
  },
  ry = "recharts_measurement_span";
function oA(e) {
  var t = pl({}, e);
  return (
    Object.keys(t).forEach(function (r) {
      t[r] || delete t[r];
    }),
    t
  );
}
var an = function (t) {
    var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (t == null || Fr.isSsr) return { width: 0, height: 0 };
    var n = oA(r),
      i = JSON.stringify({ text: t, copyStyle: n });
    if (nr.widthCache[i]) return nr.widthCache[i];
    try {
      var a = document.getElementById(ry);
      a ||
        ((a = document.createElement("span")),
        a.setAttribute("id", ry),
        a.setAttribute("aria-hidden", "true"),
        document.body.appendChild(a));
      var o = pl(pl({}, aA), n);
      (Object.assign(a.style, o), (a.textContent = "".concat(t)));
      var u = a.getBoundingClientRect(),
        c = { width: u.width, height: u.height };
      return (
        (nr.widthCache[i] = c),
        ++nr.cacheCount > iA && ((nr.cacheCount = 0), (nr.widthCache = {})),
        c
      );
    } catch {
      return { width: 0, height: 0 };
    }
  },
  uA = function (t) {
    return {
      top: t.top + window.scrollY - document.documentElement.clientTop,
      left: t.left + window.scrollX - document.documentElement.clientLeft,
    };
  };
function yn(e) {
  "@babel/helpers - typeof";
  return (
    (yn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    yn(e)
  );
}
function Ei(e, t) {
  return fA(e) || lA(e, t) || sA(e, t) || cA();
}
function cA() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function sA(e, t) {
  if (e) {
    if (typeof e == "string") return ny(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return ny(e, t);
  }
}
function ny(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function lA(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      i,
      a,
      o,
      u = [],
      c = !0,
      s = !1;
    try {
      if (((a = (r = r.call(e)).next), t === 0)) {
        if (Object(r) !== r) return;
        c = !1;
      } else
        for (
          ;
          !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t);
          c = !0
        );
    } catch (f) {
      ((s = !0), (i = f));
    } finally {
      try {
        if (!c && r.return != null && ((o = r.return()), Object(o) !== o))
          return;
      } finally {
        if (s) throw i;
      }
    }
    return u;
  }
}
function fA(e) {
  if (Array.isArray(e)) return e;
}
function hA(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function iy(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, dA(n.key), n));
  }
}
function pA(e, t, r) {
  return (
    t && iy(e.prototype, t),
    r && iy(e, r),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function dA(e) {
  var t = vA(e, "string");
  return yn(t) == "symbol" ? t : t + "";
}
function vA(e, t) {
  if (yn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (yn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var ay = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
  oy = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
  yA = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
  mA = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
  c0 = {
    cm: 96 / 2.54,
    mm: 96 / 25.4,
    pt: 96 / 72,
    pc: 96 / 6,
    in: 96,
    Q: 96 / (2.54 * 40),
    px: 1,
  },
  gA = Object.keys(c0),
  ur = "NaN";
function bA(e, t) {
  return e * c0[t];
}
var oi = (function () {
  function e(t, r) {
    (hA(this, e),
      (this.num = t),
      (this.unit = r),
      (this.num = t),
      (this.unit = r),
      Number.isNaN(t) && (this.unit = ""),
      r !== "" && !yA.test(r) && ((this.num = NaN), (this.unit = "")),
      gA.includes(r) && ((this.num = bA(t, r)), (this.unit = "px")));
  }
  return pA(
    e,
    [
      {
        key: "add",
        value: function (r) {
          return this.unit !== r.unit
            ? new e(NaN, "")
            : new e(this.num + r.num, this.unit);
        },
      },
      {
        key: "subtract",
        value: function (r) {
          return this.unit !== r.unit
            ? new e(NaN, "")
            : new e(this.num - r.num, this.unit);
        },
      },
      {
        key: "multiply",
        value: function (r) {
          return this.unit !== "" && r.unit !== "" && this.unit !== r.unit
            ? new e(NaN, "")
            : new e(this.num * r.num, this.unit || r.unit);
        },
      },
      {
        key: "divide",
        value: function (r) {
          return this.unit !== "" && r.unit !== "" && this.unit !== r.unit
            ? new e(NaN, "")
            : new e(this.num / r.num, this.unit || r.unit);
        },
      },
      {
        key: "toString",
        value: function () {
          return "".concat(this.num).concat(this.unit);
        },
      },
      {
        key: "isNaN",
        value: function () {
          return Number.isNaN(this.num);
        },
      },
    ],
    [
      {
        key: "parse",
        value: function (r) {
          var n,
            i = (n = mA.exec(r)) !== null && n !== void 0 ? n : [],
            a = Ei(i, 3),
            o = a[1],
            u = a[2];
          return new e(parseFloat(o), u ?? "");
        },
      },
    ],
  );
})();
function s0(e) {
  if (e.includes(ur)) return ur;
  for (var t = e; t.includes("*") || t.includes("/"); ) {
    var r,
      n = (r = ay.exec(t)) !== null && r !== void 0 ? r : [],
      i = Ei(n, 4),
      a = i[1],
      o = i[2],
      u = i[3],
      c = oi.parse(a ?? ""),
      s = oi.parse(u ?? ""),
      f = o === "*" ? c.multiply(s) : c.divide(s);
    if (f.isNaN()) return ur;
    t = t.replace(ay, f.toString());
  }
  for (; t.includes("+") || /.-\d+(?:\.\d+)?/.test(t); ) {
    var l,
      h = (l = oy.exec(t)) !== null && l !== void 0 ? l : [],
      d = Ei(h, 4),
      y = d[1],
      v = d[2],
      p = d[3],
      b = oi.parse(y ?? ""),
      x = oi.parse(p ?? ""),
      w = v === "+" ? b.add(x) : b.subtract(x);
    if (w.isNaN()) return ur;
    t = t.replace(oy, w.toString());
  }
  return t;
}
var uy = /\(([^()]*)\)/;
function xA(e) {
  for (var t = e; t.includes("("); ) {
    var r = uy.exec(t),
      n = Ei(r, 2),
      i = n[1];
    t = t.replace(uy, s0(i));
  }
  return t;
}
function wA(e) {
  var t = e.replace(/\s+/g, "");
  return ((t = xA(t)), (t = s0(t)), t);
}
function OA(e) {
  try {
    return wA(e);
  } catch {
    return ur;
  }
}
function ts(e) {
  var t = OA(e.slice(5, -1));
  return t === ur ? "" : t;
}
var _A = [
    "x",
    "y",
    "lineHeight",
    "capHeight",
    "scaleToFit",
    "textAnchor",
    "verticalAnchor",
    "fill",
  ],
  SA = ["dx", "dy", "angle", "className", "breakAll"];
function dl() {
  return (
    (dl = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    dl.apply(this, arguments)
  );
}
function cy(e, t) {
  if (e == null) return {};
  var r = AA(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function AA(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function sy(e, t) {
  return jA(e) || EA(e, t) || TA(e, t) || PA();
}
function PA() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function TA(e, t) {
  if (e) {
    if (typeof e == "string") return ly(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return ly(e, t);
  }
}
function ly(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function EA(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      i,
      a,
      o,
      u = [],
      c = !0,
      s = !1;
    try {
      if (((a = (r = r.call(e)).next), t === 0)) {
        if (Object(r) !== r) return;
        c = !1;
      } else
        for (
          ;
          !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t);
          c = !0
        );
    } catch (f) {
      ((s = !0), (i = f));
    } finally {
      try {
        if (!c && r.return != null && ((o = r.return()), Object(o) !== o))
          return;
      } finally {
        if (s) throw i;
      }
    }
    return u;
  }
}
function jA(e) {
  if (Array.isArray(e)) return e;
}
var l0 = /[ \f\n\r\t\v\u2028\u2029]+/,
  f0 = function (t) {
    var r = t.children,
      n = t.breakAll,
      i = t.style;
    try {
      var a = [];
      J(r) || (n ? (a = r.toString().split("")) : (a = r.toString().split(l0)));
      var o = a.map(function (c) {
          return { word: c, width: an(c, i).width };
        }),
        u = n ? 0 : an(" ", i).width;
      return { wordsWithComputedWidth: o, spaceWidth: u };
    } catch {
      return null;
    }
  },
  MA = function (t, r, n, i, a) {
    var o = t.maxLines,
      u = t.children,
      c = t.style,
      s = t.breakAll,
      f = q(o),
      l = u,
      h = function () {
        var M =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
        return M.reduce(function (k, N) {
          var L = N.word,
            B = N.width,
            z = k[k.length - 1];
          if (z && (i == null || a || z.width + B + n < Number(i)))
            (z.words.push(L), (z.width += B + n));
          else {
            var K = { words: [L], width: B };
            k.push(K);
          }
          return k;
        }, []);
      },
      d = h(r),
      y = function (M) {
        return M.reduce(function (k, N) {
          return k.width > N.width ? k : N;
        });
      };
    if (!f) return d;
    for (
      var v = "…",
        p = function (M) {
          var k = l.slice(0, M),
            N = f0({
              breakAll: s,
              style: c,
              children: k + v,
            }).wordsWithComputedWidth,
            L = h(N),
            B = L.length > o || y(L).width > Number(i);
          return [B, L];
        },
        b = 0,
        x = l.length - 1,
        w = 0,
        O;
      b <= x && w <= l.length - 1;
    ) {
      var m = Math.floor((b + x) / 2),
        g = m - 1,
        _ = p(g),
        S = sy(_, 2),
        A = S[0],
        $ = S[1],
        E = p(m),
        P = sy(E, 1),
        j = P[0];
      if ((!A && !j && (b = m + 1), A && j && (x = m - 1), !A && j)) {
        O = $;
        break;
      }
      w++;
    }
    return O || d;
  },
  fy = function (t) {
    var r = J(t) ? [] : t.toString().split(l0);
    return [{ words: r }];
  },
  CA = function (t) {
    var r = t.width,
      n = t.scaleToFit,
      i = t.children,
      a = t.style,
      o = t.breakAll,
      u = t.maxLines;
    if ((r || n) && !Fr.isSsr) {
      var c,
        s,
        f = f0({ breakAll: o, children: i, style: a });
      if (f) {
        var l = f.wordsWithComputedWidth,
          h = f.spaceWidth;
        ((c = l), (s = h));
      } else return fy(i);
      return MA(
        { breakAll: o, children: i, maxLines: u, style: a },
        c,
        s,
        r,
        n,
      );
    }
    return fy(i);
  },
  hy = "#808080",
  ji = function (t) {
    var r = t.x,
      n = r === void 0 ? 0 : r,
      i = t.y,
      a = i === void 0 ? 0 : i,
      o = t.lineHeight,
      u = o === void 0 ? "1em" : o,
      c = t.capHeight,
      s = c === void 0 ? "0.71em" : c,
      f = t.scaleToFit,
      l = f === void 0 ? !1 : f,
      h = t.textAnchor,
      d = h === void 0 ? "start" : h,
      y = t.verticalAnchor,
      v = y === void 0 ? "end" : y,
      p = t.fill,
      b = p === void 0 ? hy : p,
      x = cy(t, _A),
      w = R.useMemo(
        function () {
          return CA({
            breakAll: x.breakAll,
            children: x.children,
            maxLines: x.maxLines,
            scaleToFit: l,
            style: x.style,
            width: x.width,
          });
        },
        [x.breakAll, x.children, x.maxLines, l, x.style, x.width],
      ),
      O = x.dx,
      m = x.dy,
      g = x.angle,
      _ = x.className,
      S = x.breakAll,
      A = cy(x, SA);
    if (!Oe(n) || !Oe(a)) return null;
    var $ = n + (q(O) ? O : 0),
      E = a + (q(m) ? m : 0),
      P;
    switch (v) {
      case "start":
        P = ts("calc(".concat(s, ")"));
        break;
      case "middle":
        P = ts(
          "calc("
            .concat((w.length - 1) / 2, " * -")
            .concat(u, " + (")
            .concat(s, " / 2))"),
        );
        break;
      default:
        P = ts("calc(".concat(w.length - 1, " * -").concat(u, ")"));
        break;
    }
    var j = [];
    if (l) {
      var C = w[0].width,
        M = x.width;
      j.push("scale(".concat((q(M) ? M / C : 1) / C, ")"));
    }
    return (
      g && j.push("rotate(".concat(g, ", ").concat($, ", ").concat(E, ")")),
      j.length && (A.transform = j.join(" ")),
      T.createElement(
        "text",
        dl({}, Q(A, !0), {
          x: $,
          y: E,
          className: te("recharts-text", _),
          textAnchor: d,
          fill: b.includes("url") ? hy : b,
        }),
        w.map(function (k, N) {
          var L = k.words.join(S ? "" : " ");
          return T.createElement(
            "tspan",
            { x: $, dy: N === 0 ? P : u, key: "".concat(L, "-").concat(N) },
            L,
          );
        }),
      )
    );
  };
function Tt(e, t) {
  return e == null || t == null
    ? NaN
    : e < t
      ? -1
      : e > t
        ? 1
        : e >= t
          ? 0
          : NaN;
}
function $A(e, t) {
  return e == null || t == null
    ? NaN
    : t < e
      ? -1
      : t > e
        ? 1
        : t >= e
          ? 0
          : NaN;
}
function Rf(e) {
  let t, r, n;
  e.length !== 2
    ? ((t = Tt), (r = (u, c) => Tt(e(u), c)), (n = (u, c) => e(u) - c))
    : ((t = e === Tt || e === $A ? e : IA), (r = e), (n = e));
  function i(u, c, s = 0, f = u.length) {
    if (s < f) {
      if (t(c, c) !== 0) return f;
      do {
        const l = (s + f) >>> 1;
        r(u[l], c) < 0 ? (s = l + 1) : (f = l);
      } while (s < f);
    }
    return s;
  }
  function a(u, c, s = 0, f = u.length) {
    if (s < f) {
      if (t(c, c) !== 0) return f;
      do {
        const l = (s + f) >>> 1;
        r(u[l], c) <= 0 ? (s = l + 1) : (f = l);
      } while (s < f);
    }
    return s;
  }
  function o(u, c, s = 0, f = u.length) {
    const l = i(u, c, s, f - 1);
    return l > s && n(u[l - 1], c) > -n(u[l], c) ? l - 1 : l;
  }
  return { left: i, center: o, right: a };
}
function IA() {
  return 0;
}
function h0(e) {
  return e === null ? NaN : +e;
}
function* kA(e, t) {
  for (let r of e) r != null && (r = +r) >= r && (yield r);
}
const NA = Rf(Tt),
  Xn = NA.right;
Rf(h0).center;
class py extends Map {
  constructor(t, r = qA) {
    if (
      (super(),
      Object.defineProperties(this, {
        _intern: { value: new Map() },
        _key: { value: r },
      }),
      t != null)
    )
      for (const [n, i] of t) this.set(n, i);
  }
  get(t) {
    return super.get(dy(this, t));
  }
  has(t) {
    return super.has(dy(this, t));
  }
  set(t, r) {
    return super.set(DA(this, t), r);
  }
  delete(t) {
    return super.delete(RA(this, t));
  }
}
function dy({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) ? e.get(n) : r;
}
function DA({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) ? e.get(n) : (e.set(n, r), r);
}
function RA({ _intern: e, _key: t }, r) {
  const n = t(r);
  return (e.has(n) && ((r = e.get(n)), e.delete(n)), r);
}
function qA(e) {
  return e !== null && typeof e == "object" ? e.valueOf() : e;
}
function LA(e = Tt) {
  if (e === Tt) return p0;
  if (typeof e != "function") throw new TypeError("compare is not a function");
  return (t, r) => {
    const n = e(t, r);
    return n || n === 0 ? n : (e(r, r) === 0) - (e(t, t) === 0);
  };
}
function p0(e, t) {
  return (
    (e == null || !(e >= e)) - (t == null || !(t >= t)) ||
    (e < t ? -1 : e > t ? 1 : 0)
  );
}
const BA = Math.sqrt(50),
  FA = Math.sqrt(10),
  UA = Math.sqrt(2);
function Mi(e, t, r) {
  const n = (t - e) / Math.max(0, r),
    i = Math.floor(Math.log10(n)),
    a = n / Math.pow(10, i),
    o = a >= BA ? 10 : a >= FA ? 5 : a >= UA ? 2 : 1;
  let u, c, s;
  return (
    i < 0
      ? ((s = Math.pow(10, -i) / o),
        (u = Math.round(e * s)),
        (c = Math.round(t * s)),
        u / s < e && ++u,
        c / s > t && --c,
        (s = -s))
      : ((s = Math.pow(10, i) * o),
        (u = Math.round(e / s)),
        (c = Math.round(t / s)),
        u * s < e && ++u,
        c * s > t && --c),
    c < u && 0.5 <= r && r < 2 ? Mi(e, t, r * 2) : [u, c, s]
  );
}
function vl(e, t, r) {
  if (((t = +t), (e = +e), (r = +r), !(r > 0))) return [];
  if (e === t) return [e];
  const n = t < e,
    [i, a, o] = n ? Mi(t, e, r) : Mi(e, t, r);
  if (!(a >= i)) return [];
  const u = a - i + 1,
    c = new Array(u);
  if (n)
    if (o < 0) for (let s = 0; s < u; ++s) c[s] = (a - s) / -o;
    else for (let s = 0; s < u; ++s) c[s] = (a - s) * o;
  else if (o < 0) for (let s = 0; s < u; ++s) c[s] = (i + s) / -o;
  else for (let s = 0; s < u; ++s) c[s] = (i + s) * o;
  return c;
}
function yl(e, t, r) {
  return ((t = +t), (e = +e), (r = +r), Mi(e, t, r)[2]);
}
function ml(e, t, r) {
  ((t = +t), (e = +e), (r = +r));
  const n = t < e,
    i = n ? yl(t, e, r) : yl(e, t, r);
  return (n ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function vy(e, t) {
  let r;
  for (const n of e)
    n != null && (r < n || (r === void 0 && n >= n)) && (r = n);
  return r;
}
function yy(e, t) {
  let r;
  for (const n of e)
    n != null && (r > n || (r === void 0 && n >= n)) && (r = n);
  return r;
}
function d0(e, t, r = 0, n = 1 / 0, i) {
  if (
    ((t = Math.floor(t)),
    (r = Math.floor(Math.max(0, r))),
    (n = Math.floor(Math.min(e.length - 1, n))),
    !(r <= t && t <= n))
  )
    return e;
  for (i = i === void 0 ? p0 : LA(i); n > r; ) {
    if (n - r > 600) {
      const c = n - r + 1,
        s = t - r + 1,
        f = Math.log(c),
        l = 0.5 * Math.exp((2 * f) / 3),
        h = 0.5 * Math.sqrt((f * l * (c - l)) / c) * (s - c / 2 < 0 ? -1 : 1),
        d = Math.max(r, Math.floor(t - (s * l) / c + h)),
        y = Math.min(n, Math.floor(t + ((c - s) * l) / c + h));
      d0(e, t, d, y, i);
    }
    const a = e[t];
    let o = r,
      u = n;
    for (Kr(e, r, t), i(e[n], a) > 0 && Kr(e, r, n); o < u; ) {
      for (Kr(e, o, u), ++o, --u; i(e[o], a) < 0; ) ++o;
      for (; i(e[u], a) > 0; ) --u;
    }
    (i(e[r], a) === 0 ? Kr(e, r, u) : (++u, Kr(e, u, n)),
      u <= t && (r = u + 1),
      t <= u && (n = u - 1));
  }
  return e;
}
function Kr(e, t, r) {
  const n = e[t];
  ((e[t] = e[r]), (e[r] = n));
}
function WA(e, t, r) {
  if (((e = Float64Array.from(kA(e))), !(!(n = e.length) || isNaN((t = +t))))) {
    if (t <= 0 || n < 2) return yy(e);
    if (t >= 1) return vy(e);
    var n,
      i = (n - 1) * t,
      a = Math.floor(i),
      o = vy(d0(e, a).subarray(0, a + 1)),
      u = yy(e.subarray(a + 1));
    return o + (u - o) * (i - a);
  }
}
function zA(e, t, r = h0) {
  if (!(!(n = e.length) || isNaN((t = +t)))) {
    if (t <= 0 || n < 2) return +r(e[0], 0, e);
    if (t >= 1) return +r(e[n - 1], n - 1, e);
    var n,
      i = (n - 1) * t,
      a = Math.floor(i),
      o = +r(e[a], a, e),
      u = +r(e[a + 1], a + 1, e);
    return o + (u - o) * (i - a);
  }
}
function HA(e, t, r) {
  ((e = +e),
    (t = +t),
    (r = (i = arguments.length) < 2 ? ((t = e), (e = 0), 1) : i < 3 ? 1 : +r));
  for (
    var n = -1, i = Math.max(0, Math.ceil((t - e) / r)) | 0, a = new Array(i);
    ++n < i;
  )
    a[n] = e + n * r;
  return a;
}
function Xe(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(e);
      break;
    default:
      this.range(t).domain(e);
      break;
  }
  return this;
}
function Ot(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1: {
      typeof e == "function" ? this.interpolator(e) : this.range(e);
      break;
    }
    default: {
      (this.domain(e),
        typeof t == "function" ? this.interpolator(t) : this.range(t));
      break;
    }
  }
  return this;
}
const gl = Symbol("implicit");
function qf() {
  var e = new py(),
    t = [],
    r = [],
    n = gl;
  function i(a) {
    let o = e.get(a);
    if (o === void 0) {
      if (n !== gl) return n;
      e.set(a, (o = t.push(a) - 1));
    }
    return r[o % r.length];
  }
  return (
    (i.domain = function (a) {
      if (!arguments.length) return t.slice();
      ((t = []), (e = new py()));
      for (const o of a) e.has(o) || e.set(o, t.push(o) - 1);
      return i;
    }),
    (i.range = function (a) {
      return arguments.length ? ((r = Array.from(a)), i) : r.slice();
    }),
    (i.unknown = function (a) {
      return arguments.length ? ((n = a), i) : n;
    }),
    (i.copy = function () {
      return qf(t, r).unknown(n);
    }),
    Xe.apply(i, arguments),
    i
  );
}
function mn() {
  var e = qf().unknown(void 0),
    t = e.domain,
    r = e.range,
    n = 0,
    i = 1,
    a,
    o,
    u = !1,
    c = 0,
    s = 0,
    f = 0.5;
  delete e.unknown;
  function l() {
    var h = t().length,
      d = i < n,
      y = d ? i : n,
      v = d ? n : i;
    ((a = (v - y) / Math.max(1, h - c + s * 2)),
      u && (a = Math.floor(a)),
      (y += (v - y - a * (h - c)) * f),
      (o = a * (1 - c)),
      u && ((y = Math.round(y)), (o = Math.round(o))));
    var p = HA(h).map(function (b) {
      return y + a * b;
    });
    return r(d ? p.reverse() : p);
  }
  return (
    (e.domain = function (h) {
      return arguments.length ? (t(h), l()) : t();
    }),
    (e.range = function (h) {
      return arguments.length
        ? (([n, i] = h), (n = +n), (i = +i), l())
        : [n, i];
    }),
    (e.rangeRound = function (h) {
      return (([n, i] = h), (n = +n), (i = +i), (u = !0), l());
    }),
    (e.bandwidth = function () {
      return o;
    }),
    (e.step = function () {
      return a;
    }),
    (e.round = function (h) {
      return arguments.length ? ((u = !!h), l()) : u;
    }),
    (e.padding = function (h) {
      return arguments.length ? ((c = Math.min(1, (s = +h))), l()) : c;
    }),
    (e.paddingInner = function (h) {
      return arguments.length ? ((c = Math.min(1, h)), l()) : c;
    }),
    (e.paddingOuter = function (h) {
      return arguments.length ? ((s = +h), l()) : s;
    }),
    (e.align = function (h) {
      return arguments.length ? ((f = Math.max(0, Math.min(1, h))), l()) : f;
    }),
    (e.copy = function () {
      return mn(t(), [n, i]).round(u).paddingInner(c).paddingOuter(s).align(f);
    }),
    Xe.apply(l(), arguments)
  );
}
function v0(e) {
  var t = e.copy;
  return (
    (e.padding = e.paddingOuter),
    delete e.paddingInner,
    delete e.paddingOuter,
    (e.copy = function () {
      return v0(t());
    }),
    e
  );
}
function on() {
  return v0(mn.apply(null, arguments).paddingInner(1));
}
function Lf(e, t, r) {
  ((e.prototype = t.prototype = r), (r.constructor = e));
}
function y0(e, t) {
  var r = Object.create(e.prototype);
  for (var n in t) r[n] = t[n];
  return r;
}
function Yn() {}
var gn = 0.7,
  Ci = 1 / gn,
  hr = "\\s*([+-]?\\d+)\\s*",
  bn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
  at = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
  GA = /^#([0-9a-f]{3,8})$/,
  KA = new RegExp(`^rgb\\(${hr},${hr},${hr}\\)$`),
  VA = new RegExp(`^rgb\\(${at},${at},${at}\\)$`),
  XA = new RegExp(`^rgba\\(${hr},${hr},${hr},${bn}\\)$`),
  YA = new RegExp(`^rgba\\(${at},${at},${at},${bn}\\)$`),
  ZA = new RegExp(`^hsl\\(${bn},${at},${at}\\)$`),
  JA = new RegExp(`^hsla\\(${bn},${at},${at},${bn}\\)$`),
  my = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  };
Lf(Yn, xn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: gy,
  formatHex: gy,
  formatHex8: QA,
  formatHsl: eP,
  formatRgb: by,
  toString: by,
});
function gy() {
  return this.rgb().formatHex();
}
function QA() {
  return this.rgb().formatHex8();
}
function eP() {
  return m0(this).formatHsl();
}
function by() {
  return this.rgb().formatRgb();
}
function xn(e) {
  var t, r;
  return (
    (e = (e + "").trim().toLowerCase()),
    (t = GA.exec(e))
      ? ((r = t[1].length),
        (t = parseInt(t[1], 16)),
        r === 6
          ? xy(t)
          : r === 3
            ? new ke(
                ((t >> 8) & 15) | ((t >> 4) & 240),
                ((t >> 4) & 15) | (t & 240),
                ((t & 15) << 4) | (t & 15),
                1,
              )
            : r === 8
              ? ui(
                  (t >> 24) & 255,
                  (t >> 16) & 255,
                  (t >> 8) & 255,
                  (t & 255) / 255,
                )
              : r === 4
                ? ui(
                    ((t >> 12) & 15) | ((t >> 8) & 240),
                    ((t >> 8) & 15) | ((t >> 4) & 240),
                    ((t >> 4) & 15) | (t & 240),
                    (((t & 15) << 4) | (t & 15)) / 255,
                  )
                : null)
      : (t = KA.exec(e))
        ? new ke(t[1], t[2], t[3], 1)
        : (t = VA.exec(e))
          ? new ke(
              (t[1] * 255) / 100,
              (t[2] * 255) / 100,
              (t[3] * 255) / 100,
              1,
            )
          : (t = XA.exec(e))
            ? ui(t[1], t[2], t[3], t[4])
            : (t = YA.exec(e))
              ? ui(
                  (t[1] * 255) / 100,
                  (t[2] * 255) / 100,
                  (t[3] * 255) / 100,
                  t[4],
                )
              : (t = ZA.exec(e))
                ? _y(t[1], t[2] / 100, t[3] / 100, 1)
                : (t = JA.exec(e))
                  ? _y(t[1], t[2] / 100, t[3] / 100, t[4])
                  : my.hasOwnProperty(e)
                    ? xy(my[e])
                    : e === "transparent"
                      ? new ke(NaN, NaN, NaN, 0)
                      : null
  );
}
function xy(e) {
  return new ke((e >> 16) & 255, (e >> 8) & 255, e & 255, 1);
}
function ui(e, t, r, n) {
  return (n <= 0 && (e = t = r = NaN), new ke(e, t, r, n));
}
function tP(e) {
  return (
    e instanceof Yn || (e = xn(e)),
    e ? ((e = e.rgb()), new ke(e.r, e.g, e.b, e.opacity)) : new ke()
  );
}
function bl(e, t, r, n) {
  return arguments.length === 1 ? tP(e) : new ke(e, t, r, n ?? 1);
}
function ke(e, t, r, n) {
  ((this.r = +e), (this.g = +t), (this.b = +r), (this.opacity = +n));
}
Lf(
  ke,
  bl,
  y0(Yn, {
    brighter(e) {
      return (
        (e = e == null ? Ci : Math.pow(Ci, e)),
        new ke(this.r * e, this.g * e, this.b * e, this.opacity)
      );
    },
    darker(e) {
      return (
        (e = e == null ? gn : Math.pow(gn, e)),
        new ke(this.r * e, this.g * e, this.b * e, this.opacity)
      );
    },
    rgb() {
      return this;
    },
    clamp() {
      return new ke(zt(this.r), zt(this.g), zt(this.b), $i(this.opacity));
    },
    displayable() {
      return (
        -0.5 <= this.r &&
        this.r < 255.5 &&
        -0.5 <= this.g &&
        this.g < 255.5 &&
        -0.5 <= this.b &&
        this.b < 255.5 &&
        0 <= this.opacity &&
        this.opacity <= 1
      );
    },
    hex: wy,
    formatHex: wy,
    formatHex8: rP,
    formatRgb: Oy,
    toString: Oy,
  }),
);
function wy() {
  return `#${Ft(this.r)}${Ft(this.g)}${Ft(this.b)}`;
}
function rP() {
  return `#${Ft(this.r)}${Ft(this.g)}${Ft(this.b)}${Ft((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Oy() {
  const e = $i(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${zt(this.r)}, ${zt(this.g)}, ${zt(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function $i(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function zt(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Ft(e) {
  return ((e = zt(e)), (e < 16 ? "0" : "") + e.toString(16));
}
function _y(e, t, r, n) {
  return (
    n <= 0
      ? (e = t = r = NaN)
      : r <= 0 || r >= 1
        ? (e = t = NaN)
        : t <= 0 && (e = NaN),
    new tt(e, t, r, n)
  );
}
function m0(e) {
  if (e instanceof tt) return new tt(e.h, e.s, e.l, e.opacity);
  if ((e instanceof Yn || (e = xn(e)), !e)) return new tt();
  if (e instanceof tt) return e;
  e = e.rgb();
  var t = e.r / 255,
    r = e.g / 255,
    n = e.b / 255,
    i = Math.min(t, r, n),
    a = Math.max(t, r, n),
    o = NaN,
    u = a - i,
    c = (a + i) / 2;
  return (
    u
      ? (t === a
          ? (o = (r - n) / u + (r < n) * 6)
          : r === a
            ? (o = (n - t) / u + 2)
            : (o = (t - r) / u + 4),
        (u /= c < 0.5 ? a + i : 2 - a - i),
        (o *= 60))
      : (u = c > 0 && c < 1 ? 0 : o),
    new tt(o, u, c, e.opacity)
  );
}
function nP(e, t, r, n) {
  return arguments.length === 1 ? m0(e) : new tt(e, t, r, n ?? 1);
}
function tt(e, t, r, n) {
  ((this.h = +e), (this.s = +t), (this.l = +r), (this.opacity = +n));
}
Lf(
  tt,
  nP,
  y0(Yn, {
    brighter(e) {
      return (
        (e = e == null ? Ci : Math.pow(Ci, e)),
        new tt(this.h, this.s, this.l * e, this.opacity)
      );
    },
    darker(e) {
      return (
        (e = e == null ? gn : Math.pow(gn, e)),
        new tt(this.h, this.s, this.l * e, this.opacity)
      );
    },
    rgb() {
      var e = (this.h % 360) + (this.h < 0) * 360,
        t = isNaN(e) || isNaN(this.s) ? 0 : this.s,
        r = this.l,
        n = r + (r < 0.5 ? r : 1 - r) * t,
        i = 2 * r - n;
      return new ke(
        rs(e >= 240 ? e - 240 : e + 120, i, n),
        rs(e, i, n),
        rs(e < 120 ? e + 240 : e - 120, i, n),
        this.opacity,
      );
    },
    clamp() {
      return new tt(Sy(this.h), ci(this.s), ci(this.l), $i(this.opacity));
    },
    displayable() {
      return (
        ((0 <= this.s && this.s <= 1) || isNaN(this.s)) &&
        0 <= this.l &&
        this.l <= 1 &&
        0 <= this.opacity &&
        this.opacity <= 1
      );
    },
    formatHsl() {
      const e = $i(this.opacity);
      return `${e === 1 ? "hsl(" : "hsla("}${Sy(this.h)}, ${ci(this.s) * 100}%, ${ci(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
    },
  }),
);
function Sy(e) {
  return ((e = (e || 0) % 360), e < 0 ? e + 360 : e);
}
function ci(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function rs(e, t, r) {
  return (
    (e < 60
      ? t + ((r - t) * e) / 60
      : e < 180
        ? r
        : e < 240
          ? t + ((r - t) * (240 - e)) / 60
          : t) * 255
  );
}
const Bf = (e) => () => e;
function iP(e, t) {
  return function (r) {
    return e + r * t;
  };
}
function aP(e, t, r) {
  return (
    (e = Math.pow(e, r)),
    (t = Math.pow(t, r) - e),
    (r = 1 / r),
    function (n) {
      return Math.pow(e + n * t, r);
    }
  );
}
function oP(e) {
  return (e = +e) == 1
    ? g0
    : function (t, r) {
        return r - t ? aP(t, r, e) : Bf(isNaN(t) ? r : t);
      };
}
function g0(e, t) {
  var r = t - e;
  return r ? iP(e, r) : Bf(isNaN(e) ? t : e);
}
const Ay = (function e(t) {
  var r = oP(t);
  function n(i, a) {
    var o = r((i = bl(i)).r, (a = bl(a)).r),
      u = r(i.g, a.g),
      c = r(i.b, a.b),
      s = g0(i.opacity, a.opacity);
    return function (f) {
      return (
        (i.r = o(f)),
        (i.g = u(f)),
        (i.b = c(f)),
        (i.opacity = s(f)),
        i + ""
      );
    };
  }
  return ((n.gamma = e), n);
})(1);
function uP(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0,
    n = t.slice(),
    i;
  return function (a) {
    for (i = 0; i < r; ++i) n[i] = e[i] * (1 - a) + t[i] * a;
    return n;
  };
}
function cP(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function sP(e, t) {
  var r = t ? t.length : 0,
    n = e ? Math.min(r, e.length) : 0,
    i = new Array(n),
    a = new Array(r),
    o;
  for (o = 0; o < n; ++o) i[o] = Ur(e[o], t[o]);
  for (; o < r; ++o) a[o] = t[o];
  return function (u) {
    for (o = 0; o < n; ++o) a[o] = i[o](u);
    return a;
  };
}
function lP(e, t) {
  var r = new Date();
  return (
    (e = +e),
    (t = +t),
    function (n) {
      return (r.setTime(e * (1 - n) + t * n), r);
    }
  );
}
function Ii(e, t) {
  return (
    (e = +e),
    (t = +t),
    function (r) {
      return e * (1 - r) + t * r;
    }
  );
}
function fP(e, t) {
  var r = {},
    n = {},
    i;
  ((e === null || typeof e != "object") && (e = {}),
    (t === null || typeof t != "object") && (t = {}));
  for (i in t) i in e ? (r[i] = Ur(e[i], t[i])) : (n[i] = t[i]);
  return function (a) {
    for (i in r) n[i] = r[i](a);
    return n;
  };
}
var xl = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
  ns = new RegExp(xl.source, "g");
function hP(e) {
  return function () {
    return e;
  };
}
function pP(e) {
  return function (t) {
    return e(t) + "";
  };
}
function dP(e, t) {
  var r = (xl.lastIndex = ns.lastIndex = 0),
    n,
    i,
    a,
    o = -1,
    u = [],
    c = [];
  for (e = e + "", t = t + ""; (n = xl.exec(e)) && (i = ns.exec(t)); )
    ((a = i.index) > r &&
      ((a = t.slice(r, a)), u[o] ? (u[o] += a) : (u[++o] = a)),
      (n = n[0]) === (i = i[0])
        ? u[o]
          ? (u[o] += i)
          : (u[++o] = i)
        : ((u[++o] = null), c.push({ i: o, x: Ii(n, i) })),
      (r = ns.lastIndex));
  return (
    r < t.length && ((a = t.slice(r)), u[o] ? (u[o] += a) : (u[++o] = a)),
    u.length < 2
      ? c[0]
        ? pP(c[0].x)
        : hP(t)
      : ((t = c.length),
        function (s) {
          for (var f = 0, l; f < t; ++f) u[(l = c[f]).i] = l.x(s);
          return u.join("");
        })
  );
}
function Ur(e, t) {
  var r = typeof t,
    n;
  return t == null || r === "boolean"
    ? Bf(t)
    : (r === "number"
        ? Ii
        : r === "string"
          ? (n = xn(t))
            ? ((t = n), Ay)
            : dP
          : t instanceof xn
            ? Ay
            : t instanceof Date
              ? lP
              : cP(t)
                ? uP
                : Array.isArray(t)
                  ? sP
                  : (typeof t.valueOf != "function" &&
                        typeof t.toString != "function") ||
                      isNaN(t)
                    ? fP
                    : Ii)(e, t);
}
function Ff(e, t) {
  return (
    (e = +e),
    (t = +t),
    function (r) {
      return Math.round(e * (1 - r) + t * r);
    }
  );
}
function vP(e, t) {
  t === void 0 && ((t = e), (e = Ur));
  for (
    var r = 0, n = t.length - 1, i = t[0], a = new Array(n < 0 ? 0 : n);
    r < n;
  )
    a[r] = e(i, (i = t[++r]));
  return function (o) {
    var u = Math.max(0, Math.min(n - 1, Math.floor((o *= n))));
    return a[u](o - u);
  };
}
function yP(e) {
  return function () {
    return e;
  };
}
function ki(e) {
  return +e;
}
var Py = [0, 1];
function Ce(e) {
  return e;
}
function wl(e, t) {
  return (t -= e = +e)
    ? function (r) {
        return (r - e) / t;
      }
    : yP(isNaN(t) ? NaN : 0.5);
}
function mP(e, t) {
  var r;
  return (
    e > t && ((r = e), (e = t), (t = r)),
    function (n) {
      return Math.max(e, Math.min(t, n));
    }
  );
}
function gP(e, t, r) {
  var n = e[0],
    i = e[1],
    a = t[0],
    o = t[1];
  return (
    i < n ? ((n = wl(i, n)), (a = r(o, a))) : ((n = wl(n, i)), (a = r(a, o))),
    function (u) {
      return a(n(u));
    }
  );
}
function bP(e, t, r) {
  var n = Math.min(e.length, t.length) - 1,
    i = new Array(n),
    a = new Array(n),
    o = -1;
  for (
    e[n] < e[0] && ((e = e.slice().reverse()), (t = t.slice().reverse()));
    ++o < n;
  )
    ((i[o] = wl(e[o], e[o + 1])), (a[o] = r(t[o], t[o + 1])));
  return function (u) {
    var c = Xn(e, u, 1, n) - 1;
    return a[c](i[c](u));
  };
}
function Zn(e, t) {
  return t
    .domain(e.domain())
    .range(e.range())
    .interpolate(e.interpolate())
    .clamp(e.clamp())
    .unknown(e.unknown());
}
function Pa() {
  var e = Py,
    t = Py,
    r = Ur,
    n,
    i,
    a,
    o = Ce,
    u,
    c,
    s;
  function f() {
    var h = Math.min(e.length, t.length);
    return (
      o !== Ce && (o = mP(e[0], e[h - 1])),
      (u = h > 2 ? bP : gP),
      (c = s = null),
      l
    );
  }
  function l(h) {
    return h == null || isNaN((h = +h))
      ? a
      : (c || (c = u(e.map(n), t, r)))(n(o(h)));
  }
  return (
    (l.invert = function (h) {
      return o(i((s || (s = u(t, e.map(n), Ii)))(h)));
    }),
    (l.domain = function (h) {
      return arguments.length ? ((e = Array.from(h, ki)), f()) : e.slice();
    }),
    (l.range = function (h) {
      return arguments.length ? ((t = Array.from(h)), f()) : t.slice();
    }),
    (l.rangeRound = function (h) {
      return ((t = Array.from(h)), (r = Ff), f());
    }),
    (l.clamp = function (h) {
      return arguments.length ? ((o = h ? !0 : Ce), f()) : o !== Ce;
    }),
    (l.interpolate = function (h) {
      return arguments.length ? ((r = h), f()) : r;
    }),
    (l.unknown = function (h) {
      return arguments.length ? ((a = h), l) : a;
    }),
    function (h, d) {
      return ((n = h), (i = d), f());
    }
  );
}
function Uf() {
  return Pa()(Ce, Ce);
}
function xP(e) {
  return Math.abs((e = Math.round(e))) >= 1e21
    ? e.toLocaleString("en").replace(/,/g, "")
    : e.toString(10);
}
function Ni(e, t) {
  if (!isFinite(e) || e === 0) return null;
  var r = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e"),
    n = e.slice(0, r);
  return [n.length > 1 ? n[0] + n.slice(2) : n, +e.slice(r + 1)];
}
function br(e) {
  return ((e = Ni(Math.abs(e))), e ? e[1] : NaN);
}
function wP(e, t) {
  return function (r, n) {
    for (
      var i = r.length, a = [], o = 0, u = e[0], c = 0;
      i > 0 &&
      u > 0 &&
      (c + u + 1 > n && (u = Math.max(1, n - c)),
      a.push(r.substring((i -= u), i + u)),
      !((c += u + 1) > n));
    )
      u = e[(o = (o + 1) % e.length)];
    return a.reverse().join(t);
  };
}
function OP(e) {
  return function (t) {
    return t.replace(/[0-9]/g, function (r) {
      return e[+r];
    });
  };
}
var _P =
  /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function wn(e) {
  if (!(t = _P.exec(e))) throw new Error("invalid format: " + e);
  var t;
  return new Wf({
    fill: t[1],
    align: t[2],
    sign: t[3],
    symbol: t[4],
    zero: t[5],
    width: t[6],
    comma: t[7],
    precision: t[8] && t[8].slice(1),
    trim: t[9],
    type: t[10],
  });
}
wn.prototype = Wf.prototype;
function Wf(e) {
  ((this.fill = e.fill === void 0 ? " " : e.fill + ""),
    (this.align = e.align === void 0 ? ">" : e.align + ""),
    (this.sign = e.sign === void 0 ? "-" : e.sign + ""),
    (this.symbol = e.symbol === void 0 ? "" : e.symbol + ""),
    (this.zero = !!e.zero),
    (this.width = e.width === void 0 ? void 0 : +e.width),
    (this.comma = !!e.comma),
    (this.precision = e.precision === void 0 ? void 0 : +e.precision),
    (this.trim = !!e.trim),
    (this.type = e.type === void 0 ? "" : e.type + ""));
}
Wf.prototype.toString = function () {
  return (
    this.fill +
    this.align +
    this.sign +
    this.symbol +
    (this.zero ? "0" : "") +
    (this.width === void 0 ? "" : Math.max(1, this.width | 0)) +
    (this.comma ? "," : "") +
    (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) +
    (this.trim ? "~" : "") +
    this.type
  );
};
function SP(e) {
  e: for (var t = e.length, r = 1, n = -1, i; r < t; ++r)
    switch (e[r]) {
      case ".":
        n = i = r;
        break;
      case "0":
        (n === 0 && (n = r), (i = r));
        break;
      default:
        if (!+e[r]) break e;
        n > 0 && (n = 0);
        break;
    }
  return n > 0 ? e.slice(0, n) + e.slice(i + 1) : e;
}
var Di;
function AP(e, t) {
  var r = Ni(e, t);
  if (!r) return ((Di = void 0), e.toPrecision(t));
  var n = r[0],
    i = r[1],
    a = i - (Di = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1,
    o = n.length;
  return a === o
    ? n
    : a > o
      ? n + new Array(a - o + 1).join("0")
      : a > 0
        ? n.slice(0, a) + "." + n.slice(a)
        : "0." + new Array(1 - a).join("0") + Ni(e, Math.max(0, t + a - 1))[0];
}
function Ty(e, t) {
  var r = Ni(e, t);
  if (!r) return e + "";
  var n = r[0],
    i = r[1];
  return i < 0
    ? "0." + new Array(-i).join("0") + n
    : n.length > i + 1
      ? n.slice(0, i + 1) + "." + n.slice(i + 1)
      : n + new Array(i - n.length + 2).join("0");
}
const Ey = {
  "%": (e, t) => (e * 100).toFixed(t),
  b: (e) => Math.round(e).toString(2),
  c: (e) => e + "",
  d: xP,
  e: (e, t) => e.toExponential(t),
  f: (e, t) => e.toFixed(t),
  g: (e, t) => e.toPrecision(t),
  o: (e) => Math.round(e).toString(8),
  p: (e, t) => Ty(e * 100, t),
  r: Ty,
  s: AP,
  X: (e) => Math.round(e).toString(16).toUpperCase(),
  x: (e) => Math.round(e).toString(16),
};
function jy(e) {
  return e;
}
var My = Array.prototype.map,
  Cy = [
    "y",
    "z",
    "a",
    "f",
    "p",
    "n",
    "µ",
    "m",
    "",
    "k",
    "M",
    "G",
    "T",
    "P",
    "E",
    "Z",
    "Y",
  ];
function PP(e) {
  var t =
      e.grouping === void 0 || e.thousands === void 0
        ? jy
        : wP(My.call(e.grouping, Number), e.thousands + ""),
    r = e.currency === void 0 ? "" : e.currency[0] + "",
    n = e.currency === void 0 ? "" : e.currency[1] + "",
    i = e.decimal === void 0 ? "." : e.decimal + "",
    a = e.numerals === void 0 ? jy : OP(My.call(e.numerals, String)),
    o = e.percent === void 0 ? "%" : e.percent + "",
    u = e.minus === void 0 ? "−" : e.minus + "",
    c = e.nan === void 0 ? "NaN" : e.nan + "";
  function s(l, h) {
    l = wn(l);
    var d = l.fill,
      y = l.align,
      v = l.sign,
      p = l.symbol,
      b = l.zero,
      x = l.width,
      w = l.comma,
      O = l.precision,
      m = l.trim,
      g = l.type;
    (g === "n"
      ? ((w = !0), (g = "g"))
      : Ey[g] || (O === void 0 && (O = 12), (m = !0), (g = "g")),
      (b || (d === "0" && y === "=")) && ((b = !0), (d = "0"), (y = "=")));
    var _ =
        (h && h.prefix !== void 0 ? h.prefix : "") +
        (p === "$"
          ? r
          : p === "#" && /[boxX]/.test(g)
            ? "0" + g.toLowerCase()
            : ""),
      S =
        (p === "$" ? n : /[%p]/.test(g) ? o : "") +
        (h && h.suffix !== void 0 ? h.suffix : ""),
      A = Ey[g],
      $ = /[defgprs%]/.test(g);
    O =
      O === void 0
        ? 6
        : /[gprs]/.test(g)
          ? Math.max(1, Math.min(21, O))
          : Math.max(0, Math.min(20, O));
    function E(P) {
      var j = _,
        C = S,
        M,
        k,
        N;
      if (g === "c") ((C = A(P) + C), (P = ""));
      else {
        P = +P;
        var L = P < 0 || 1 / P < 0;
        if (
          ((P = isNaN(P) ? c : A(Math.abs(P), O)),
          m && (P = SP(P)),
          L && +P == 0 && v !== "+" && (L = !1),
          (j = (L ? (v === "(" ? v : u) : v === "-" || v === "(" ? "" : v) + j),
          (C =
            (g === "s" && !isNaN(P) && Di !== void 0 ? Cy[8 + Di / 3] : "") +
            C +
            (L && v === "(" ? ")" : "")),
          $)
        ) {
          for (M = -1, k = P.length; ++M < k; )
            if (((N = P.charCodeAt(M)), 48 > N || N > 57)) {
              ((C = (N === 46 ? i + P.slice(M + 1) : P.slice(M)) + C),
                (P = P.slice(0, M)));
              break;
            }
        }
      }
      w && !b && (P = t(P, 1 / 0));
      var B = j.length + P.length + C.length,
        z = B < x ? new Array(x - B + 1).join(d) : "";
      switch (
        (w && b && ((P = t(z + P, z.length ? x - C.length : 1 / 0)), (z = "")),
        y)
      ) {
        case "<":
          P = j + P + C + z;
          break;
        case "=":
          P = j + z + P + C;
          break;
        case "^":
          P = z.slice(0, (B = z.length >> 1)) + j + P + C + z.slice(B);
          break;
        default:
          P = z + j + P + C;
          break;
      }
      return a(P);
    }
    return (
      (E.toString = function () {
        return l + "";
      }),
      E
    );
  }
  function f(l, h) {
    var d = Math.max(-8, Math.min(8, Math.floor(br(h) / 3))) * 3,
      y = Math.pow(10, -d),
      v = s(((l = wn(l)), (l.type = "f"), l), { suffix: Cy[8 + d / 3] });
    return function (p) {
      return v(y * p);
    };
  }
  return { format: s, formatPrefix: f };
}
var si, zf, b0;
TP({ thousands: ",", grouping: [3], currency: ["$", ""] });
function TP(e) {
  return ((si = PP(e)), (zf = si.format), (b0 = si.formatPrefix), si);
}
function EP(e) {
  return Math.max(0, -br(Math.abs(e)));
}
function jP(e, t) {
  return Math.max(
    0,
    Math.max(-8, Math.min(8, Math.floor(br(t) / 3))) * 3 - br(Math.abs(e)),
  );
}
function MP(e, t) {
  return (
    (e = Math.abs(e)),
    (t = Math.abs(t) - e),
    Math.max(0, br(t) - br(e)) + 1
  );
}
function x0(e, t, r, n) {
  var i = ml(e, t, r),
    a;
  switch (((n = wn(n ?? ",f")), n.type)) {
    case "s": {
      var o = Math.max(Math.abs(e), Math.abs(t));
      return (
        n.precision == null && !isNaN((a = jP(i, o))) && (n.precision = a),
        b0(n, o)
      );
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      n.precision == null &&
        !isNaN((a = MP(i, Math.max(Math.abs(e), Math.abs(t))))) &&
        (n.precision = a - (n.type === "e"));
      break;
    }
    case "f":
    case "%": {
      n.precision == null &&
        !isNaN((a = EP(i))) &&
        (n.precision = a - (n.type === "%") * 2);
      break;
    }
  }
  return zf(n);
}
function Ct(e) {
  var t = e.domain;
  return (
    (e.ticks = function (r) {
      var n = t();
      return vl(n[0], n[n.length - 1], r ?? 10);
    }),
    (e.tickFormat = function (r, n) {
      var i = t();
      return x0(i[0], i[i.length - 1], r ?? 10, n);
    }),
    (e.nice = function (r) {
      r == null && (r = 10);
      var n = t(),
        i = 0,
        a = n.length - 1,
        o = n[i],
        u = n[a],
        c,
        s,
        f = 10;
      for (
        u < o && ((s = o), (o = u), (u = s), (s = i), (i = a), (a = s));
        f-- > 0;
      ) {
        if (((s = yl(o, u, r)), s === c)) return ((n[i] = o), (n[a] = u), t(n));
        if (s > 0) ((o = Math.floor(o / s) * s), (u = Math.ceil(u / s) * s));
        else if (s < 0)
          ((o = Math.ceil(o * s) / s), (u = Math.floor(u * s) / s));
        else break;
        c = s;
      }
      return e;
    }),
    e
  );
}
function Ri() {
  var e = Uf();
  return (
    (e.copy = function () {
      return Zn(e, Ri());
    }),
    Xe.apply(e, arguments),
    Ct(e)
  );
}
function w0(e) {
  var t;
  function r(n) {
    return n == null || isNaN((n = +n)) ? t : n;
  }
  return (
    (r.invert = r),
    (r.domain = r.range =
      function (n) {
        return arguments.length ? ((e = Array.from(n, ki)), r) : e.slice();
      }),
    (r.unknown = function (n) {
      return arguments.length ? ((t = n), r) : t;
    }),
    (r.copy = function () {
      return w0(e).unknown(t);
    }),
    (e = arguments.length ? Array.from(e, ki) : [0, 1]),
    Ct(r)
  );
}
function O0(e, t) {
  e = e.slice();
  var r = 0,
    n = e.length - 1,
    i = e[r],
    a = e[n],
    o;
  return (
    a < i && ((o = r), (r = n), (n = o), (o = i), (i = a), (a = o)),
    (e[r] = t.floor(i)),
    (e[n] = t.ceil(a)),
    e
  );
}
function $y(e) {
  return Math.log(e);
}
function Iy(e) {
  return Math.exp(e);
}
function CP(e) {
  return -Math.log(-e);
}
function $P(e) {
  return -Math.exp(-e);
}
function IP(e) {
  return isFinite(e) ? +("1e" + e) : e < 0 ? 0 : e;
}
function kP(e) {
  return e === 10 ? IP : e === Math.E ? Math.exp : (t) => Math.pow(e, t);
}
function NP(e) {
  return e === Math.E
    ? Math.log
    : (e === 10 && Math.log10) ||
        (e === 2 && Math.log2) ||
        ((e = Math.log(e)), (t) => Math.log(t) / e);
}
function ky(e) {
  return (t, r) => -e(-t, r);
}
function Hf(e) {
  const t = e($y, Iy),
    r = t.domain;
  let n = 10,
    i,
    a;
  function o() {
    return (
      (i = NP(n)),
      (a = kP(n)),
      r()[0] < 0 ? ((i = ky(i)), (a = ky(a)), e(CP, $P)) : e($y, Iy),
      t
    );
  }
  return (
    (t.base = function (u) {
      return arguments.length ? ((n = +u), o()) : n;
    }),
    (t.domain = function (u) {
      return arguments.length ? (r(u), o()) : r();
    }),
    (t.ticks = (u) => {
      const c = r();
      let s = c[0],
        f = c[c.length - 1];
      const l = f < s;
      l && ([s, f] = [f, s]);
      let h = i(s),
        d = i(f),
        y,
        v;
      const p = u == null ? 10 : +u;
      let b = [];
      if (!(n % 1) && d - h < p) {
        if (((h = Math.floor(h)), (d = Math.ceil(d)), s > 0)) {
          for (; h <= d; ++h)
            for (y = 1; y < n; ++y)
              if (((v = h < 0 ? y / a(-h) : y * a(h)), !(v < s))) {
                if (v > f) break;
                b.push(v);
              }
        } else
          for (; h <= d; ++h)
            for (y = n - 1; y >= 1; --y)
              if (((v = h > 0 ? y / a(-h) : y * a(h)), !(v < s))) {
                if (v > f) break;
                b.push(v);
              }
        b.length * 2 < p && (b = vl(s, f, p));
      } else b = vl(h, d, Math.min(d - h, p)).map(a);
      return l ? b.reverse() : b;
    }),
    (t.tickFormat = (u, c) => {
      if (
        (u == null && (u = 10),
        c == null && (c = n === 10 ? "s" : ","),
        typeof c != "function" &&
          (!(n % 1) && (c = wn(c)).precision == null && (c.trim = !0),
          (c = zf(c))),
        u === 1 / 0)
      )
        return c;
      const s = Math.max(1, (n * u) / t.ticks().length);
      return (f) => {
        let l = f / a(Math.round(i(f)));
        return (l * n < n - 0.5 && (l *= n), l <= s ? c(f) : "");
      };
    }),
    (t.nice = () =>
      r(
        O0(r(), {
          floor: (u) => a(Math.floor(i(u))),
          ceil: (u) => a(Math.ceil(i(u))),
        }),
      )),
    t
  );
}
function _0() {
  const e = Hf(Pa()).domain([1, 10]);
  return (
    (e.copy = () => Zn(e, _0()).base(e.base())),
    Xe.apply(e, arguments),
    e
  );
}
function Ny(e) {
  return function (t) {
    return Math.sign(t) * Math.log1p(Math.abs(t / e));
  };
}
function Dy(e) {
  return function (t) {
    return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
  };
}
function Gf(e) {
  var t = 1,
    r = e(Ny(t), Dy(t));
  return (
    (r.constant = function (n) {
      return arguments.length ? e(Ny((t = +n)), Dy(t)) : t;
    }),
    Ct(r)
  );
}
function S0() {
  var e = Gf(Pa());
  return (
    (e.copy = function () {
      return Zn(e, S0()).constant(e.constant());
    }),
    Xe.apply(e, arguments)
  );
}
function Ry(e) {
  return function (t) {
    return t < 0 ? -Math.pow(-t, e) : Math.pow(t, e);
  };
}
function DP(e) {
  return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function RP(e) {
  return e < 0 ? -e * e : e * e;
}
function Kf(e) {
  var t = e(Ce, Ce),
    r = 1;
  function n() {
    return r === 1 ? e(Ce, Ce) : r === 0.5 ? e(DP, RP) : e(Ry(r), Ry(1 / r));
  }
  return (
    (t.exponent = function (i) {
      return arguments.length ? ((r = +i), n()) : r;
    }),
    Ct(t)
  );
}
function Vf() {
  var e = Kf(Pa());
  return (
    (e.copy = function () {
      return Zn(e, Vf()).exponent(e.exponent());
    }),
    Xe.apply(e, arguments),
    e
  );
}
function qP() {
  return Vf.apply(null, arguments).exponent(0.5);
}
function qy(e) {
  return Math.sign(e) * e * e;
}
function LP(e) {
  return Math.sign(e) * Math.sqrt(Math.abs(e));
}
function A0() {
  var e = Uf(),
    t = [0, 1],
    r = !1,
    n;
  function i(a) {
    var o = LP(e(a));
    return isNaN(o) ? n : r ? Math.round(o) : o;
  }
  return (
    (i.invert = function (a) {
      return e.invert(qy(a));
    }),
    (i.domain = function (a) {
      return arguments.length ? (e.domain(a), i) : e.domain();
    }),
    (i.range = function (a) {
      return arguments.length
        ? (e.range((t = Array.from(a, ki)).map(qy)), i)
        : t.slice();
    }),
    (i.rangeRound = function (a) {
      return i.range(a).round(!0);
    }),
    (i.round = function (a) {
      return arguments.length ? ((r = !!a), i) : r;
    }),
    (i.clamp = function (a) {
      return arguments.length ? (e.clamp(a), i) : e.clamp();
    }),
    (i.unknown = function (a) {
      return arguments.length ? ((n = a), i) : n;
    }),
    (i.copy = function () {
      return A0(e.domain(), t).round(r).clamp(e.clamp()).unknown(n);
    }),
    Xe.apply(i, arguments),
    Ct(i)
  );
}
function P0() {
  var e = [],
    t = [],
    r = [],
    n;
  function i() {
    var o = 0,
      u = Math.max(1, t.length);
    for (r = new Array(u - 1); ++o < u; ) r[o - 1] = zA(e, o / u);
    return a;
  }
  function a(o) {
    return o == null || isNaN((o = +o)) ? n : t[Xn(r, o)];
  }
  return (
    (a.invertExtent = function (o) {
      var u = t.indexOf(o);
      return u < 0
        ? [NaN, NaN]
        : [u > 0 ? r[u - 1] : e[0], u < r.length ? r[u] : e[e.length - 1]];
    }),
    (a.domain = function (o) {
      if (!arguments.length) return e.slice();
      e = [];
      for (let u of o) u != null && !isNaN((u = +u)) && e.push(u);
      return (e.sort(Tt), i());
    }),
    (a.range = function (o) {
      return arguments.length ? ((t = Array.from(o)), i()) : t.slice();
    }),
    (a.unknown = function (o) {
      return arguments.length ? ((n = o), a) : n;
    }),
    (a.quantiles = function () {
      return r.slice();
    }),
    (a.copy = function () {
      return P0().domain(e).range(t).unknown(n);
    }),
    Xe.apply(a, arguments)
  );
}
function T0() {
  var e = 0,
    t = 1,
    r = 1,
    n = [0.5],
    i = [0, 1],
    a;
  function o(c) {
    return c != null && c <= c ? i[Xn(n, c, 0, r)] : a;
  }
  function u() {
    var c = -1;
    for (n = new Array(r); ++c < r; )
      n[c] = ((c + 1) * t - (c - r) * e) / (r + 1);
    return o;
  }
  return (
    (o.domain = function (c) {
      return arguments.length
        ? (([e, t] = c), (e = +e), (t = +t), u())
        : [e, t];
    }),
    (o.range = function (c) {
      return arguments.length
        ? ((r = (i = Array.from(c)).length - 1), u())
        : i.slice();
    }),
    (o.invertExtent = function (c) {
      var s = i.indexOf(c);
      return s < 0
        ? [NaN, NaN]
        : s < 1
          ? [e, n[0]]
          : s >= r
            ? [n[r - 1], t]
            : [n[s - 1], n[s]];
    }),
    (o.unknown = function (c) {
      return (arguments.length && (a = c), o);
    }),
    (o.thresholds = function () {
      return n.slice();
    }),
    (o.copy = function () {
      return T0().domain([e, t]).range(i).unknown(a);
    }),
    Xe.apply(Ct(o), arguments)
  );
}
function E0() {
  var e = [0.5],
    t = [0, 1],
    r,
    n = 1;
  function i(a) {
    return a != null && a <= a ? t[Xn(e, a, 0, n)] : r;
  }
  return (
    (i.domain = function (a) {
      return arguments.length
        ? ((e = Array.from(a)), (n = Math.min(e.length, t.length - 1)), i)
        : e.slice();
    }),
    (i.range = function (a) {
      return arguments.length
        ? ((t = Array.from(a)), (n = Math.min(e.length, t.length - 1)), i)
        : t.slice();
    }),
    (i.invertExtent = function (a) {
      var o = t.indexOf(a);
      return [e[o - 1], e[o]];
    }),
    (i.unknown = function (a) {
      return arguments.length ? ((r = a), i) : r;
    }),
    (i.copy = function () {
      return E0().domain(e).range(t).unknown(r);
    }),
    Xe.apply(i, arguments)
  );
}
const is = new Date(),
  as = new Date();
function _e(e, t, r, n) {
  function i(a) {
    return (e((a = arguments.length === 0 ? new Date() : new Date(+a))), a);
  }
  return (
    (i.floor = (a) => (e((a = new Date(+a))), a)),
    (i.ceil = (a) => (e((a = new Date(a - 1))), t(a, 1), e(a), a)),
    (i.round = (a) => {
      const o = i(a),
        u = i.ceil(a);
      return a - o < u - a ? o : u;
    }),
    (i.offset = (a, o) => (
      t((a = new Date(+a)), o == null ? 1 : Math.floor(o)),
      a
    )),
    (i.range = (a, o, u) => {
      const c = [];
      if (
        ((a = i.ceil(a)),
        (u = u == null ? 1 : Math.floor(u)),
        !(a < o) || !(u > 0))
      )
        return c;
      let s;
      do (c.push((s = new Date(+a))), t(a, u), e(a));
      while (s < a && a < o);
      return c;
    }),
    (i.filter = (a) =>
      _e(
        (o) => {
          if (o >= o) for (; e(o), !a(o); ) o.setTime(o - 1);
        },
        (o, u) => {
          if (o >= o)
            if (u < 0) for (; ++u <= 0; ) for (; t(o, -1), !a(o); );
            else for (; --u >= 0; ) for (; t(o, 1), !a(o); );
        },
      )),
    r &&
      ((i.count = (a, o) => (
        is.setTime(+a),
        as.setTime(+o),
        e(is),
        e(as),
        Math.floor(r(is, as))
      )),
      (i.every = (a) => (
        (a = Math.floor(a)),
        !isFinite(a) || !(a > 0)
          ? null
          : a > 1
            ? i.filter(
                n ? (o) => n(o) % a === 0 : (o) => i.count(0, o) % a === 0,
              )
            : i
      ))),
    i
  );
}
const qi = _e(
  () => {},
  (e, t) => {
    e.setTime(+e + t);
  },
  (e, t) => t - e,
);
qi.every = (e) => (
  (e = Math.floor(e)),
  !isFinite(e) || !(e > 0)
    ? null
    : e > 1
      ? _e(
          (t) => {
            t.setTime(Math.floor(t / e) * e);
          },
          (t, r) => {
            t.setTime(+t + r * e);
          },
          (t, r) => (r - t) / e,
        )
      : qi
);
qi.range;
const lt = 1e3,
  He = lt * 60,
  ft = He * 60,
  yt = ft * 24,
  Xf = yt * 7,
  Ly = yt * 30,
  os = yt * 365,
  Ut = _e(
    (e) => {
      e.setTime(e - e.getMilliseconds());
    },
    (e, t) => {
      e.setTime(+e + t * lt);
    },
    (e, t) => (t - e) / lt,
    (e) => e.getUTCSeconds(),
  );
Ut.range;
const Yf = _e(
  (e) => {
    e.setTime(e - e.getMilliseconds() - e.getSeconds() * lt);
  },
  (e, t) => {
    e.setTime(+e + t * He);
  },
  (e, t) => (t - e) / He,
  (e) => e.getMinutes(),
);
Yf.range;
const Zf = _e(
  (e) => {
    e.setUTCSeconds(0, 0);
  },
  (e, t) => {
    e.setTime(+e + t * He);
  },
  (e, t) => (t - e) / He,
  (e) => e.getUTCMinutes(),
);
Zf.range;
const Jf = _e(
  (e) => {
    e.setTime(
      e - e.getMilliseconds() - e.getSeconds() * lt - e.getMinutes() * He,
    );
  },
  (e, t) => {
    e.setTime(+e + t * ft);
  },
  (e, t) => (t - e) / ft,
  (e) => e.getHours(),
);
Jf.range;
const Qf = _e(
  (e) => {
    e.setUTCMinutes(0, 0, 0);
  },
  (e, t) => {
    e.setTime(+e + t * ft);
  },
  (e, t) => (t - e) / ft,
  (e) => e.getUTCHours(),
);
Qf.range;
const Jn = _e(
  (e) => e.setHours(0, 0, 0, 0),
  (e, t) => e.setDate(e.getDate() + t),
  (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * He) / yt,
  (e) => e.getDate() - 1,
);
Jn.range;
const Ta = _e(
  (e) => {
    e.setUTCHours(0, 0, 0, 0);
  },
  (e, t) => {
    e.setUTCDate(e.getUTCDate() + t);
  },
  (e, t) => (t - e) / yt,
  (e) => e.getUTCDate() - 1,
);
Ta.range;
const j0 = _e(
  (e) => {
    e.setUTCHours(0, 0, 0, 0);
  },
  (e, t) => {
    e.setUTCDate(e.getUTCDate() + t);
  },
  (e, t) => (t - e) / yt,
  (e) => Math.floor(e / yt),
);
j0.range;
function Jt(e) {
  return _e(
    (t) => {
      (t.setDate(t.getDate() - ((t.getDay() + 7 - e) % 7)),
        t.setHours(0, 0, 0, 0));
    },
    (t, r) => {
      t.setDate(t.getDate() + r * 7);
    },
    (t, r) =>
      (r - t - (r.getTimezoneOffset() - t.getTimezoneOffset()) * He) / Xf,
  );
}
const Ea = Jt(0),
  Li = Jt(1),
  BP = Jt(2),
  FP = Jt(3),
  xr = Jt(4),
  UP = Jt(5),
  WP = Jt(6);
Ea.range;
Li.range;
BP.range;
FP.range;
xr.range;
UP.range;
WP.range;
function Qt(e) {
  return _e(
    (t) => {
      (t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 7 - e) % 7)),
        t.setUTCHours(0, 0, 0, 0));
    },
    (t, r) => {
      t.setUTCDate(t.getUTCDate() + r * 7);
    },
    (t, r) => (r - t) / Xf,
  );
}
const ja = Qt(0),
  Bi = Qt(1),
  zP = Qt(2),
  HP = Qt(3),
  wr = Qt(4),
  GP = Qt(5),
  KP = Qt(6);
ja.range;
Bi.range;
zP.range;
HP.range;
wr.range;
GP.range;
KP.range;
const eh = _e(
  (e) => {
    (e.setDate(1), e.setHours(0, 0, 0, 0));
  },
  (e, t) => {
    e.setMonth(e.getMonth() + t);
  },
  (e, t) =>
    t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12,
  (e) => e.getMonth(),
);
eh.range;
const th = _e(
  (e) => {
    (e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0));
  },
  (e, t) => {
    e.setUTCMonth(e.getUTCMonth() + t);
  },
  (e, t) =>
    t.getUTCMonth() -
    e.getUTCMonth() +
    (t.getUTCFullYear() - e.getUTCFullYear()) * 12,
  (e) => e.getUTCMonth(),
);
th.range;
const mt = _e(
  (e) => {
    (e.setMonth(0, 1), e.setHours(0, 0, 0, 0));
  },
  (e, t) => {
    e.setFullYear(e.getFullYear() + t);
  },
  (e, t) => t.getFullYear() - e.getFullYear(),
  (e) => e.getFullYear(),
);
mt.every = (e) =>
  !isFinite((e = Math.floor(e))) || !(e > 0)
    ? null
    : _e(
        (t) => {
          (t.setFullYear(Math.floor(t.getFullYear() / e) * e),
            t.setMonth(0, 1),
            t.setHours(0, 0, 0, 0));
        },
        (t, r) => {
          t.setFullYear(t.getFullYear() + r * e);
        },
      );
mt.range;
const gt = _e(
  (e) => {
    (e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0));
  },
  (e, t) => {
    e.setUTCFullYear(e.getUTCFullYear() + t);
  },
  (e, t) => t.getUTCFullYear() - e.getUTCFullYear(),
  (e) => e.getUTCFullYear(),
);
gt.every = (e) =>
  !isFinite((e = Math.floor(e))) || !(e > 0)
    ? null
    : _e(
        (t) => {
          (t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e),
            t.setUTCMonth(0, 1),
            t.setUTCHours(0, 0, 0, 0));
        },
        (t, r) => {
          t.setUTCFullYear(t.getUTCFullYear() + r * e);
        },
      );
gt.range;
function M0(e, t, r, n, i, a) {
  const o = [
    [Ut, 1, lt],
    [Ut, 5, 5 * lt],
    [Ut, 15, 15 * lt],
    [Ut, 30, 30 * lt],
    [a, 1, He],
    [a, 5, 5 * He],
    [a, 15, 15 * He],
    [a, 30, 30 * He],
    [i, 1, ft],
    [i, 3, 3 * ft],
    [i, 6, 6 * ft],
    [i, 12, 12 * ft],
    [n, 1, yt],
    [n, 2, 2 * yt],
    [r, 1, Xf],
    [t, 1, Ly],
    [t, 3, 3 * Ly],
    [e, 1, os],
  ];
  function u(s, f, l) {
    const h = f < s;
    h && ([s, f] = [f, s]);
    const d = l && typeof l.range == "function" ? l : c(s, f, l),
      y = d ? d.range(s, +f + 1) : [];
    return h ? y.reverse() : y;
  }
  function c(s, f, l) {
    const h = Math.abs(f - s) / l,
      d = Rf(([, , p]) => p).right(o, h);
    if (d === o.length) return e.every(ml(s / os, f / os, l));
    if (d === 0) return qi.every(Math.max(ml(s, f, l), 1));
    const [y, v] = o[h / o[d - 1][2] < o[d][2] / h ? d - 1 : d];
    return y.every(v);
  }
  return [u, c];
}
const [VP, XP] = M0(gt, th, ja, j0, Qf, Zf),
  [YP, ZP] = M0(mt, eh, Ea, Jn, Jf, Yf);
function us(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
    return (t.setFullYear(e.y), t);
  }
  return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function cs(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
    return (t.setUTCFullYear(e.y), t);
  }
  return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function Vr(e, t, r) {
  return { y: e, m: t, d: r, H: 0, M: 0, S: 0, L: 0 };
}
function JP(e) {
  var t = e.dateTime,
    r = e.date,
    n = e.time,
    i = e.periods,
    a = e.days,
    o = e.shortDays,
    u = e.months,
    c = e.shortMonths,
    s = Xr(i),
    f = Yr(i),
    l = Xr(a),
    h = Yr(a),
    d = Xr(o),
    y = Yr(o),
    v = Xr(u),
    p = Yr(u),
    b = Xr(c),
    x = Yr(c),
    w = {
      a: N,
      A: L,
      b: B,
      B: z,
      c: null,
      d: Hy,
      e: Hy,
      f: wT,
      g: CT,
      G: IT,
      H: gT,
      I: bT,
      j: xT,
      L: C0,
      m: OT,
      M: _T,
      p: K,
      q: U,
      Q: Vy,
      s: Xy,
      S: ST,
      u: AT,
      U: PT,
      V: TT,
      w: ET,
      W: jT,
      x: null,
      X: null,
      y: MT,
      Y: $T,
      Z: kT,
      "%": Ky,
    },
    O = {
      a: V,
      A: se,
      b: ve,
      B: De,
      c: null,
      d: Gy,
      e: Gy,
      f: qT,
      g: VT,
      G: YT,
      H: NT,
      I: DT,
      j: RT,
      L: I0,
      m: LT,
      M: BT,
      p: kt,
      q: $e,
      Q: Vy,
      s: Xy,
      S: FT,
      u: UT,
      U: WT,
      V: zT,
      w: HT,
      W: GT,
      x: null,
      X: null,
      y: KT,
      Y: XT,
      Z: ZT,
      "%": Ky,
    },
    m = {
      a: $,
      A: E,
      b: P,
      B: j,
      c: C,
      d: Wy,
      e: Wy,
      f: dT,
      g: Uy,
      G: Fy,
      H: zy,
      I: zy,
      j: lT,
      L: pT,
      m: sT,
      M: fT,
      p: A,
      q: cT,
      Q: yT,
      s: mT,
      S: hT,
      u: nT,
      U: iT,
      V: aT,
      w: rT,
      W: oT,
      x: M,
      X: k,
      y: Uy,
      Y: Fy,
      Z: uT,
      "%": vT,
    };
  ((w.x = g(r, w)),
    (w.X = g(n, w)),
    (w.c = g(t, w)),
    (O.x = g(r, O)),
    (O.X = g(n, O)),
    (O.c = g(t, O)));
  function g(F, X) {
    return function (Y) {
      var D = [],
        he = -1,
        ee = 0,
        ge = F.length,
        be,
        Ie,
        _t;
      for (Y instanceof Date || (Y = new Date(+Y)); ++he < ge; )
        F.charCodeAt(he) === 37 &&
          (D.push(F.slice(ee, he)),
          (Ie = By[(be = F.charAt(++he))]) != null
            ? (be = F.charAt(++he))
            : (Ie = be === "e" ? " " : "0"),
          (_t = X[be]) && (be = _t(Y, Ie)),
          D.push(be),
          (ee = he + 1));
      return (D.push(F.slice(ee, he)), D.join(""));
    };
  }
  function _(F, X) {
    return function (Y) {
      var D = Vr(1900, void 0, 1),
        he = S(D, F, (Y += ""), 0),
        ee,
        ge;
      if (he != Y.length) return null;
      if ("Q" in D) return new Date(D.Q);
      if ("s" in D) return new Date(D.s * 1e3 + ("L" in D ? D.L : 0));
      if (
        (X && !("Z" in D) && (D.Z = 0),
        "p" in D && (D.H = (D.H % 12) + D.p * 12),
        D.m === void 0 && (D.m = "q" in D ? D.q : 0),
        "V" in D)
      ) {
        if (D.V < 1 || D.V > 53) return null;
        ("w" in D || (D.w = 1),
          "Z" in D
            ? ((ee = cs(Vr(D.y, 0, 1))),
              (ge = ee.getUTCDay()),
              (ee = ge > 4 || ge === 0 ? Bi.ceil(ee) : Bi(ee)),
              (ee = Ta.offset(ee, (D.V - 1) * 7)),
              (D.y = ee.getUTCFullYear()),
              (D.m = ee.getUTCMonth()),
              (D.d = ee.getUTCDate() + ((D.w + 6) % 7)))
            : ((ee = us(Vr(D.y, 0, 1))),
              (ge = ee.getDay()),
              (ee = ge > 4 || ge === 0 ? Li.ceil(ee) : Li(ee)),
              (ee = Jn.offset(ee, (D.V - 1) * 7)),
              (D.y = ee.getFullYear()),
              (D.m = ee.getMonth()),
              (D.d = ee.getDate() + ((D.w + 6) % 7))));
      } else
        ("W" in D || "U" in D) &&
          ("w" in D || (D.w = "u" in D ? D.u % 7 : "W" in D ? 1 : 0),
          (ge =
            "Z" in D
              ? cs(Vr(D.y, 0, 1)).getUTCDay()
              : us(Vr(D.y, 0, 1)).getDay()),
          (D.m = 0),
          (D.d =
            "W" in D
              ? ((D.w + 6) % 7) + D.W * 7 - ((ge + 5) % 7)
              : D.w + D.U * 7 - ((ge + 6) % 7)));
      return "Z" in D
        ? ((D.H += (D.Z / 100) | 0), (D.M += D.Z % 100), cs(D))
        : us(D);
    };
  }
  function S(F, X, Y, D) {
    for (var he = 0, ee = X.length, ge = Y.length, be, Ie; he < ee; ) {
      if (D >= ge) return -1;
      if (((be = X.charCodeAt(he++)), be === 37)) {
        if (
          ((be = X.charAt(he++)),
          (Ie = m[be in By ? X.charAt(he++) : be]),
          !Ie || (D = Ie(F, Y, D)) < 0)
        )
          return -1;
      } else if (be != Y.charCodeAt(D++)) return -1;
    }
    return D;
  }
  function A(F, X, Y) {
    var D = s.exec(X.slice(Y));
    return D ? ((F.p = f.get(D[0].toLowerCase())), Y + D[0].length) : -1;
  }
  function $(F, X, Y) {
    var D = d.exec(X.slice(Y));
    return D ? ((F.w = y.get(D[0].toLowerCase())), Y + D[0].length) : -1;
  }
  function E(F, X, Y) {
    var D = l.exec(X.slice(Y));
    return D ? ((F.w = h.get(D[0].toLowerCase())), Y + D[0].length) : -1;
  }
  function P(F, X, Y) {
    var D = b.exec(X.slice(Y));
    return D ? ((F.m = x.get(D[0].toLowerCase())), Y + D[0].length) : -1;
  }
  function j(F, X, Y) {
    var D = v.exec(X.slice(Y));
    return D ? ((F.m = p.get(D[0].toLowerCase())), Y + D[0].length) : -1;
  }
  function C(F, X, Y) {
    return S(F, t, X, Y);
  }
  function M(F, X, Y) {
    return S(F, r, X, Y);
  }
  function k(F, X, Y) {
    return S(F, n, X, Y);
  }
  function N(F) {
    return o[F.getDay()];
  }
  function L(F) {
    return a[F.getDay()];
  }
  function B(F) {
    return c[F.getMonth()];
  }
  function z(F) {
    return u[F.getMonth()];
  }
  function K(F) {
    return i[+(F.getHours() >= 12)];
  }
  function U(F) {
    return 1 + ~~(F.getMonth() / 3);
  }
  function V(F) {
    return o[F.getUTCDay()];
  }
  function se(F) {
    return a[F.getUTCDay()];
  }
  function ve(F) {
    return c[F.getUTCMonth()];
  }
  function De(F) {
    return u[F.getUTCMonth()];
  }
  function kt(F) {
    return i[+(F.getUTCHours() >= 12)];
  }
  function $e(F) {
    return 1 + ~~(F.getUTCMonth() / 3);
  }
  return {
    format: function (F) {
      var X = g((F += ""), w);
      return (
        (X.toString = function () {
          return F;
        }),
        X
      );
    },
    parse: function (F) {
      var X = _((F += ""), !1);
      return (
        (X.toString = function () {
          return F;
        }),
        X
      );
    },
    utcFormat: function (F) {
      var X = g((F += ""), O);
      return (
        (X.toString = function () {
          return F;
        }),
        X
      );
    },
    utcParse: function (F) {
      var X = _((F += ""), !0);
      return (
        (X.toString = function () {
          return F;
        }),
        X
      );
    },
  };
}
var By = { "-": "", _: " ", 0: "0" },
  Ae = /^\s*\d+/,
  QP = /^%/,
  eT = /[\\^$*+?|[\]().{}]/g;
function re(e, t, r) {
  var n = e < 0 ? "-" : "",
    i = (n ? -e : e) + "",
    a = i.length;
  return n + (a < r ? new Array(r - a + 1).join(t) + i : i);
}
function tT(e) {
  return e.replace(eT, "\\$&");
}
function Xr(e) {
  return new RegExp("^(?:" + e.map(tT).join("|") + ")", "i");
}
function Yr(e) {
  return new Map(e.map((t, r) => [t.toLowerCase(), r]));
}
function rT(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 1));
  return n ? ((e.w = +n[0]), r + n[0].length) : -1;
}
function nT(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 1));
  return n ? ((e.u = +n[0]), r + n[0].length) : -1;
}
function iT(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 2));
  return n ? ((e.U = +n[0]), r + n[0].length) : -1;
}
function aT(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 2));
  return n ? ((e.V = +n[0]), r + n[0].length) : -1;
}
function oT(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 2));
  return n ? ((e.W = +n[0]), r + n[0].length) : -1;
}
function Fy(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 4));
  return n ? ((e.y = +n[0]), r + n[0].length) : -1;
}
function Uy(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 2));
  return n ? ((e.y = +n[0] + (+n[0] > 68 ? 1900 : 2e3)), r + n[0].length) : -1;
}
function uT(e, t, r) {
  var n = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(r, r + 6));
  return n
    ? ((e.Z = n[1] ? 0 : -(n[2] + (n[3] || "00"))), r + n[0].length)
    : -1;
}
function cT(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 1));
  return n ? ((e.q = n[0] * 3 - 3), r + n[0].length) : -1;
}
function sT(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 2));
  return n ? ((e.m = n[0] - 1), r + n[0].length) : -1;
}
function Wy(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 2));
  return n ? ((e.d = +n[0]), r + n[0].length) : -1;
}
function lT(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 3));
  return n ? ((e.m = 0), (e.d = +n[0]), r + n[0].length) : -1;
}
function zy(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 2));
  return n ? ((e.H = +n[0]), r + n[0].length) : -1;
}
function fT(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 2));
  return n ? ((e.M = +n[0]), r + n[0].length) : -1;
}
function hT(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 2));
  return n ? ((e.S = +n[0]), r + n[0].length) : -1;
}
function pT(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 3));
  return n ? ((e.L = +n[0]), r + n[0].length) : -1;
}
function dT(e, t, r) {
  var n = Ae.exec(t.slice(r, r + 6));
  return n ? ((e.L = Math.floor(n[0] / 1e3)), r + n[0].length) : -1;
}
function vT(e, t, r) {
  var n = QP.exec(t.slice(r, r + 1));
  return n ? r + n[0].length : -1;
}
function yT(e, t, r) {
  var n = Ae.exec(t.slice(r));
  return n ? ((e.Q = +n[0]), r + n[0].length) : -1;
}
function mT(e, t, r) {
  var n = Ae.exec(t.slice(r));
  return n ? ((e.s = +n[0]), r + n[0].length) : -1;
}
function Hy(e, t) {
  return re(e.getDate(), t, 2);
}
function gT(e, t) {
  return re(e.getHours(), t, 2);
}
function bT(e, t) {
  return re(e.getHours() % 12 || 12, t, 2);
}
function xT(e, t) {
  return re(1 + Jn.count(mt(e), e), t, 3);
}
function C0(e, t) {
  return re(e.getMilliseconds(), t, 3);
}
function wT(e, t) {
  return C0(e, t) + "000";
}
function OT(e, t) {
  return re(e.getMonth() + 1, t, 2);
}
function _T(e, t) {
  return re(e.getMinutes(), t, 2);
}
function ST(e, t) {
  return re(e.getSeconds(), t, 2);
}
function AT(e) {
  var t = e.getDay();
  return t === 0 ? 7 : t;
}
function PT(e, t) {
  return re(Ea.count(mt(e) - 1, e), t, 2);
}
function $0(e) {
  var t = e.getDay();
  return t >= 4 || t === 0 ? xr(e) : xr.ceil(e);
}
function TT(e, t) {
  return ((e = $0(e)), re(xr.count(mt(e), e) + (mt(e).getDay() === 4), t, 2));
}
function ET(e) {
  return e.getDay();
}
function jT(e, t) {
  return re(Li.count(mt(e) - 1, e), t, 2);
}
function MT(e, t) {
  return re(e.getFullYear() % 100, t, 2);
}
function CT(e, t) {
  return ((e = $0(e)), re(e.getFullYear() % 100, t, 2));
}
function $T(e, t) {
  return re(e.getFullYear() % 1e4, t, 4);
}
function IT(e, t) {
  var r = e.getDay();
  return (
    (e = r >= 4 || r === 0 ? xr(e) : xr.ceil(e)),
    re(e.getFullYear() % 1e4, t, 4)
  );
}
function kT(e) {
  var t = e.getTimezoneOffset();
  return (
    (t > 0 ? "-" : ((t *= -1), "+")) +
    re((t / 60) | 0, "0", 2) +
    re(t % 60, "0", 2)
  );
}
function Gy(e, t) {
  return re(e.getUTCDate(), t, 2);
}
function NT(e, t) {
  return re(e.getUTCHours(), t, 2);
}
function DT(e, t) {
  return re(e.getUTCHours() % 12 || 12, t, 2);
}
function RT(e, t) {
  return re(1 + Ta.count(gt(e), e), t, 3);
}
function I0(e, t) {
  return re(e.getUTCMilliseconds(), t, 3);
}
function qT(e, t) {
  return I0(e, t) + "000";
}
function LT(e, t) {
  return re(e.getUTCMonth() + 1, t, 2);
}
function BT(e, t) {
  return re(e.getUTCMinutes(), t, 2);
}
function FT(e, t) {
  return re(e.getUTCSeconds(), t, 2);
}
function UT(e) {
  var t = e.getUTCDay();
  return t === 0 ? 7 : t;
}
function WT(e, t) {
  return re(ja.count(gt(e) - 1, e), t, 2);
}
function k0(e) {
  var t = e.getUTCDay();
  return t >= 4 || t === 0 ? wr(e) : wr.ceil(e);
}
function zT(e, t) {
  return (
    (e = k0(e)),
    re(wr.count(gt(e), e) + (gt(e).getUTCDay() === 4), t, 2)
  );
}
function HT(e) {
  return e.getUTCDay();
}
function GT(e, t) {
  return re(Bi.count(gt(e) - 1, e), t, 2);
}
function KT(e, t) {
  return re(e.getUTCFullYear() % 100, t, 2);
}
function VT(e, t) {
  return ((e = k0(e)), re(e.getUTCFullYear() % 100, t, 2));
}
function XT(e, t) {
  return re(e.getUTCFullYear() % 1e4, t, 4);
}
function YT(e, t) {
  var r = e.getUTCDay();
  return (
    (e = r >= 4 || r === 0 ? wr(e) : wr.ceil(e)),
    re(e.getUTCFullYear() % 1e4, t, 4)
  );
}
function ZT() {
  return "+0000";
}
function Ky() {
  return "%";
}
function Vy(e) {
  return +e;
}
function Xy(e) {
  return Math.floor(+e / 1e3);
}
var ir, N0, D0;
JT({
  dateTime: "%x, %X",
  date: "%-m/%-d/%Y",
  time: "%-I:%M:%S %p",
  periods: ["AM", "PM"],
  days: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
  shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  shortMonths: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
});
function JT(e) {
  return (
    (ir = JP(e)),
    (N0 = ir.format),
    ir.parse,
    (D0 = ir.utcFormat),
    ir.utcParse,
    ir
  );
}
function QT(e) {
  return new Date(e);
}
function eE(e) {
  return e instanceof Date ? +e : +new Date(+e);
}
function rh(e, t, r, n, i, a, o, u, c, s) {
  var f = Uf(),
    l = f.invert,
    h = f.domain,
    d = s(".%L"),
    y = s(":%S"),
    v = s("%I:%M"),
    p = s("%I %p"),
    b = s("%a %d"),
    x = s("%b %d"),
    w = s("%B"),
    O = s("%Y");
  function m(g) {
    return (
      c(g) < g
        ? d
        : u(g) < g
          ? y
          : o(g) < g
            ? v
            : a(g) < g
              ? p
              : n(g) < g
                ? i(g) < g
                  ? b
                  : x
                : r(g) < g
                  ? w
                  : O
    )(g);
  }
  return (
    (f.invert = function (g) {
      return new Date(l(g));
    }),
    (f.domain = function (g) {
      return arguments.length ? h(Array.from(g, eE)) : h().map(QT);
    }),
    (f.ticks = function (g) {
      var _ = h();
      return e(_[0], _[_.length - 1], g ?? 10);
    }),
    (f.tickFormat = function (g, _) {
      return _ == null ? m : s(_);
    }),
    (f.nice = function (g) {
      var _ = h();
      return (
        (!g || typeof g.range != "function") &&
          (g = t(_[0], _[_.length - 1], g ?? 10)),
        g ? h(O0(_, g)) : f
      );
    }),
    (f.copy = function () {
      return Zn(f, rh(e, t, r, n, i, a, o, u, c, s));
    }),
    f
  );
}
function tE() {
  return Xe.apply(
    rh(YP, ZP, mt, eh, Ea, Jn, Jf, Yf, Ut, N0).domain([
      new Date(2e3, 0, 1),
      new Date(2e3, 0, 2),
    ]),
    arguments,
  );
}
function rE() {
  return Xe.apply(
    rh(VP, XP, gt, th, ja, Ta, Qf, Zf, Ut, D0).domain([
      Date.UTC(2e3, 0, 1),
      Date.UTC(2e3, 0, 2),
    ]),
    arguments,
  );
}
function Ma() {
  var e = 0,
    t = 1,
    r,
    n,
    i,
    a,
    o = Ce,
    u = !1,
    c;
  function s(l) {
    return l == null || isNaN((l = +l))
      ? c
      : o(
          i === 0
            ? 0.5
            : ((l = (a(l) - r) * i), u ? Math.max(0, Math.min(1, l)) : l),
        );
  }
  ((s.domain = function (l) {
    return arguments.length
      ? (([e, t] = l),
        (r = a((e = +e))),
        (n = a((t = +t))),
        (i = r === n ? 0 : 1 / (n - r)),
        s)
      : [e, t];
  }),
    (s.clamp = function (l) {
      return arguments.length ? ((u = !!l), s) : u;
    }),
    (s.interpolator = function (l) {
      return arguments.length ? ((o = l), s) : o;
    }));
  function f(l) {
    return function (h) {
      var d, y;
      return arguments.length ? (([d, y] = h), (o = l(d, y)), s) : [o(0), o(1)];
    };
  }
  return (
    (s.range = f(Ur)),
    (s.rangeRound = f(Ff)),
    (s.unknown = function (l) {
      return arguments.length ? ((c = l), s) : c;
    }),
    function (l) {
      return (
        (a = l),
        (r = l(e)),
        (n = l(t)),
        (i = r === n ? 0 : 1 / (n - r)),
        s
      );
    }
  );
}
function $t(e, t) {
  return t
    .domain(e.domain())
    .interpolator(e.interpolator())
    .clamp(e.clamp())
    .unknown(e.unknown());
}
function R0() {
  var e = Ct(Ma()(Ce));
  return (
    (e.copy = function () {
      return $t(e, R0());
    }),
    Ot.apply(e, arguments)
  );
}
function q0() {
  var e = Hf(Ma()).domain([1, 10]);
  return (
    (e.copy = function () {
      return $t(e, q0()).base(e.base());
    }),
    Ot.apply(e, arguments)
  );
}
function L0() {
  var e = Gf(Ma());
  return (
    (e.copy = function () {
      return $t(e, L0()).constant(e.constant());
    }),
    Ot.apply(e, arguments)
  );
}
function nh() {
  var e = Kf(Ma());
  return (
    (e.copy = function () {
      return $t(e, nh()).exponent(e.exponent());
    }),
    Ot.apply(e, arguments)
  );
}
function nE() {
  return nh.apply(null, arguments).exponent(0.5);
}
function B0() {
  var e = [],
    t = Ce;
  function r(n) {
    if (n != null && !isNaN((n = +n)))
      return t((Xn(e, n, 1) - 1) / (e.length - 1));
  }
  return (
    (r.domain = function (n) {
      if (!arguments.length) return e.slice();
      e = [];
      for (let i of n) i != null && !isNaN((i = +i)) && e.push(i);
      return (e.sort(Tt), r);
    }),
    (r.interpolator = function (n) {
      return arguments.length ? ((t = n), r) : t;
    }),
    (r.range = function () {
      return e.map((n, i) => t(i / (e.length - 1)));
    }),
    (r.quantiles = function (n) {
      return Array.from({ length: n + 1 }, (i, a) => WA(e, a / n));
    }),
    (r.copy = function () {
      return B0(t).domain(e);
    }),
    Ot.apply(r, arguments)
  );
}
function Ca() {
  var e = 0,
    t = 0.5,
    r = 1,
    n = 1,
    i,
    a,
    o,
    u,
    c,
    s = Ce,
    f,
    l = !1,
    h;
  function d(v) {
    return isNaN((v = +v))
      ? h
      : ((v = 0.5 + ((v = +f(v)) - a) * (n * v < n * a ? u : c)),
        s(l ? Math.max(0, Math.min(1, v)) : v));
  }
  ((d.domain = function (v) {
    return arguments.length
      ? (([e, t, r] = v),
        (i = f((e = +e))),
        (a = f((t = +t))),
        (o = f((r = +r))),
        (u = i === a ? 0 : 0.5 / (a - i)),
        (c = a === o ? 0 : 0.5 / (o - a)),
        (n = a < i ? -1 : 1),
        d)
      : [e, t, r];
  }),
    (d.clamp = function (v) {
      return arguments.length ? ((l = !!v), d) : l;
    }),
    (d.interpolator = function (v) {
      return arguments.length ? ((s = v), d) : s;
    }));
  function y(v) {
    return function (p) {
      var b, x, w;
      return arguments.length
        ? (([b, x, w] = p), (s = vP(v, [b, x, w])), d)
        : [s(0), s(0.5), s(1)];
    };
  }
  return (
    (d.range = y(Ur)),
    (d.rangeRound = y(Ff)),
    (d.unknown = function (v) {
      return arguments.length ? ((h = v), d) : h;
    }),
    function (v) {
      return (
        (f = v),
        (i = v(e)),
        (a = v(t)),
        (o = v(r)),
        (u = i === a ? 0 : 0.5 / (a - i)),
        (c = a === o ? 0 : 0.5 / (o - a)),
        (n = a < i ? -1 : 1),
        d
      );
    }
  );
}
function F0() {
  var e = Ct(Ca()(Ce));
  return (
    (e.copy = function () {
      return $t(e, F0());
    }),
    Ot.apply(e, arguments)
  );
}
function U0() {
  var e = Hf(Ca()).domain([0.1, 1, 10]);
  return (
    (e.copy = function () {
      return $t(e, U0()).base(e.base());
    }),
    Ot.apply(e, arguments)
  );
}
function W0() {
  var e = Gf(Ca());
  return (
    (e.copy = function () {
      return $t(e, W0()).constant(e.constant());
    }),
    Ot.apply(e, arguments)
  );
}
function ih() {
  var e = Kf(Ca());
  return (
    (e.copy = function () {
      return $t(e, ih()).exponent(e.exponent());
    }),
    Ot.apply(e, arguments)
  );
}
function iE() {
  return ih.apply(null, arguments).exponent(0.5);
}
const Yy = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      scaleBand: mn,
      scaleDiverging: F0,
      scaleDivergingLog: U0,
      scaleDivergingPow: ih,
      scaleDivergingSqrt: iE,
      scaleDivergingSymlog: W0,
      scaleIdentity: w0,
      scaleImplicit: gl,
      scaleLinear: Ri,
      scaleLog: _0,
      scaleOrdinal: qf,
      scalePoint: on,
      scalePow: Vf,
      scaleQuantile: P0,
      scaleQuantize: T0,
      scaleRadial: A0,
      scaleSequential: R0,
      scaleSequentialLog: q0,
      scaleSequentialPow: nh,
      scaleSequentialQuantile: B0,
      scaleSequentialSqrt: nE,
      scaleSequentialSymlog: L0,
      scaleSqrt: qP,
      scaleSymlog: S0,
      scaleThreshold: E0,
      scaleTime: tE,
      scaleUtc: rE,
      tickFormat: x0,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
var ss, Zy;
function z0() {
  if (Zy) return ss;
  Zy = 1;
  var e = qr();
  function t(r, n, i) {
    for (var a = -1, o = r.length; ++a < o; ) {
      var u = r[a],
        c = n(u);
      if (c != null && (s === void 0 ? c === c && !e(c) : i(c, s)))
        var s = c,
          f = u;
    }
    return f;
  }
  return ((ss = t), ss);
}
var ls, Jy;
function aE() {
  if (Jy) return ls;
  Jy = 1;
  function e(t, r) {
    return t > r;
  }
  return ((ls = e), ls);
}
var fs, Qy;
function oE() {
  if (Qy) return fs;
  Qy = 1;
  var e = z0(),
    t = aE(),
    r = Br();
  function n(i) {
    return i && i.length ? e(i, r, t) : void 0;
  }
  return ((fs = n), fs);
}
var uE = oE();
const $a = ce(uE);
var hs, em;
function cE() {
  if (em) return hs;
  em = 1;
  function e(t, r) {
    return t < r;
  }
  return ((hs = e), hs);
}
var ps, tm;
function sE() {
  if (tm) return ps;
  tm = 1;
  var e = z0(),
    t = cE(),
    r = Br();
  function n(i) {
    return i && i.length ? e(i, r, t) : void 0;
  }
  return ((ps = n), ps);
}
var lE = sE();
const Ia = ce(lE);
var ds, rm;
function fE() {
  if (rm) return ds;
  rm = 1;
  var e = xf(),
    t = Mt(),
    r = Qb(),
    n = Ne();
  function i(a, o) {
    var u = n(a) ? e : r;
    return u(a, t(o, 3));
  }
  return ((ds = i), ds);
}
var vs, nm;
function hE() {
  if (nm) return vs;
  nm = 1;
  var e = Zb(),
    t = fE();
  function r(n, i) {
    return e(t(n, i), 1);
  }
  return ((vs = r), vs);
}
var pE = hE();
const dE = ce(pE);
var ys, im;
function vE() {
  if (im) return ys;
  im = 1;
  var e = If();
  function t(r, n) {
    return e(r, n);
  }
  return ((ys = t), ys);
}
var yE = vE();
const ka = ce(yE);
var Wr = 1e9,
  mE = {
    precision: 20,
    rounding: 4,
    toExpNeg: -7,
    toExpPos: 21,
    LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286",
  },
  oh,
  fe = !0,
  Ve = "[DecimalError] ",
  Ht = Ve + "Invalid argument: ",
  ah = Ve + "Exponent out of range: ",
  zr = Math.floor,
  Lt = Math.pow,
  gE = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
  Be,
  Se = 1e7,
  le = 7,
  H0 = 9007199254740991,
  Fi = zr(H0 / le),
  W = {};
W.absoluteValue = W.abs = function () {
  var e = new this.constructor(this);
  return (e.s && (e.s = 1), e);
};
W.comparedTo = W.cmp = function (e) {
  var t,
    r,
    n,
    i,
    a = this;
  if (((e = new a.constructor(e)), a.s !== e.s)) return a.s || -e.s;
  if (a.e !== e.e) return (a.e > e.e) ^ (a.s < 0) ? 1 : -1;
  for (n = a.d.length, i = e.d.length, t = 0, r = n < i ? n : i; t < r; ++t)
    if (a.d[t] !== e.d[t]) return (a.d[t] > e.d[t]) ^ (a.s < 0) ? 1 : -1;
  return n === i ? 0 : (n > i) ^ (a.s < 0) ? 1 : -1;
};
W.decimalPlaces = W.dp = function () {
  var e = this,
    t = e.d.length - 1,
    r = (t - e.e) * le;
  if (((t = e.d[t]), t)) for (; t % 10 == 0; t /= 10) r--;
  return r < 0 ? 0 : r;
};
W.dividedBy = W.div = function (e) {
  return vt(this, new this.constructor(e));
};
W.dividedToIntegerBy = W.idiv = function (e) {
  var t = this,
    r = t.constructor;
  return oe(vt(t, new r(e), 0, 1), r.precision);
};
W.equals = W.eq = function (e) {
  return !this.cmp(e);
};
W.exponent = function () {
  return me(this);
};
W.greaterThan = W.gt = function (e) {
  return this.cmp(e) > 0;
};
W.greaterThanOrEqualTo = W.gte = function (e) {
  return this.cmp(e) >= 0;
};
W.isInteger = W.isint = function () {
  return this.e > this.d.length - 2;
};
W.isNegative = W.isneg = function () {
  return this.s < 0;
};
W.isPositive = W.ispos = function () {
  return this.s > 0;
};
W.isZero = function () {
  return this.s === 0;
};
W.lessThan = W.lt = function (e) {
  return this.cmp(e) < 0;
};
W.lessThanOrEqualTo = W.lte = function (e) {
  return this.cmp(e) < 1;
};
W.logarithm = W.log = function (e) {
  var t,
    r = this,
    n = r.constructor,
    i = n.precision,
    a = i + 5;
  if (e === void 0) e = new n(10);
  else if (((e = new n(e)), e.s < 1 || e.eq(Be))) throw Error(Ve + "NaN");
  if (r.s < 1) throw Error(Ve + (r.s ? "NaN" : "-Infinity"));
  return r.eq(Be)
    ? new n(0)
    : ((fe = !1), (t = vt(On(r, a), On(e, a), a)), (fe = !0), oe(t, i));
};
W.minus = W.sub = function (e) {
  var t = this;
  return (
    (e = new t.constructor(e)),
    t.s == e.s ? V0(t, e) : G0(t, ((e.s = -e.s), e))
  );
};
W.modulo = W.mod = function (e) {
  var t,
    r = this,
    n = r.constructor,
    i = n.precision;
  if (((e = new n(e)), !e.s)) throw Error(Ve + "NaN");
  return r.s
    ? ((fe = !1), (t = vt(r, e, 0, 1).times(e)), (fe = !0), r.minus(t))
    : oe(new n(r), i);
};
W.naturalExponential = W.exp = function () {
  return K0(this);
};
W.naturalLogarithm = W.ln = function () {
  return On(this);
};
W.negated = W.neg = function () {
  var e = new this.constructor(this);
  return ((e.s = -e.s || 0), e);
};
W.plus = W.add = function (e) {
  var t = this;
  return (
    (e = new t.constructor(e)),
    t.s == e.s ? G0(t, e) : V0(t, ((e.s = -e.s), e))
  );
};
W.precision = W.sd = function (e) {
  var t,
    r,
    n,
    i = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Ht + e);
  if (
    ((t = me(i) + 1), (n = i.d.length - 1), (r = n * le + 1), (n = i.d[n]), n)
  ) {
    for (; n % 10 == 0; n /= 10) r--;
    for (n = i.d[0]; n >= 10; n /= 10) r++;
  }
  return e && t > r ? t : r;
};
W.squareRoot = W.sqrt = function () {
  var e,
    t,
    r,
    n,
    i,
    a,
    o,
    u = this,
    c = u.constructor;
  if (u.s < 1) {
    if (!u.s) return new c(0);
    throw Error(Ve + "NaN");
  }
  for (
    e = me(u),
      fe = !1,
      i = Math.sqrt(+u),
      i == 0 || i == 1 / 0
        ? ((t = it(u.d)),
          (t.length + e) % 2 == 0 && (t += "0"),
          (i = Math.sqrt(t)),
          (e = zr((e + 1) / 2) - (e < 0 || e % 2)),
          i == 1 / 0
            ? (t = "5e" + e)
            : ((t = i.toExponential()),
              (t = t.slice(0, t.indexOf("e") + 1) + e)),
          (n = new c(t)))
        : (n = new c(i.toString())),
      r = c.precision,
      i = o = r + 3;
    ;
  )
    if (
      ((a = n),
      (n = a.plus(vt(u, a, o + 2)).times(0.5)),
      it(a.d).slice(0, o) === (t = it(n.d)).slice(0, o))
    ) {
      if (((t = t.slice(o - 3, o + 1)), i == o && t == "4999")) {
        if ((oe(a, r + 1, 0), a.times(a).eq(u))) {
          n = a;
          break;
        }
      } else if (t != "9999") break;
      o += 4;
    }
  return ((fe = !0), oe(n, r));
};
W.times = W.mul = function (e) {
  var t,
    r,
    n,
    i,
    a,
    o,
    u,
    c,
    s,
    f = this,
    l = f.constructor,
    h = f.d,
    d = (e = new l(e)).d;
  if (!f.s || !e.s) return new l(0);
  for (
    e.s *= f.s,
      r = f.e + e.e,
      c = h.length,
      s = d.length,
      c < s && ((a = h), (h = d), (d = a), (o = c), (c = s), (s = o)),
      a = [],
      o = c + s,
      n = o;
    n--;
  )
    a.push(0);
  for (n = s; --n >= 0; ) {
    for (t = 0, i = c + n; i > n; )
      ((u = a[i] + d[n] * h[i - n - 1] + t),
        (a[i--] = (u % Se) | 0),
        (t = (u / Se) | 0));
    a[i] = ((a[i] + t) % Se) | 0;
  }
  for (; !a[--o]; ) a.pop();
  return (
    t ? ++r : a.shift(),
    (e.d = a),
    (e.e = r),
    fe ? oe(e, l.precision) : e
  );
};
W.toDecimalPlaces = W.todp = function (e, t) {
  var r = this,
    n = r.constructor;
  return (
    (r = new n(r)),
    e === void 0
      ? r
      : (ut(e, 0, Wr),
        t === void 0 ? (t = n.rounding) : ut(t, 0, 8),
        oe(r, e + me(r) + 1, t))
  );
};
W.toExponential = function (e, t) {
  var r,
    n = this,
    i = n.constructor;
  return (
    e === void 0
      ? (r = Vt(n, !0))
      : (ut(e, 0, Wr),
        t === void 0 ? (t = i.rounding) : ut(t, 0, 8),
        (n = oe(new i(n), e + 1, t)),
        (r = Vt(n, !0, e + 1))),
    r
  );
};
W.toFixed = function (e, t) {
  var r,
    n,
    i = this,
    a = i.constructor;
  return e === void 0
    ? Vt(i)
    : (ut(e, 0, Wr),
      t === void 0 ? (t = a.rounding) : ut(t, 0, 8),
      (n = oe(new a(i), e + me(i) + 1, t)),
      (r = Vt(n.abs(), !1, e + me(n) + 1)),
      i.isneg() && !i.isZero() ? "-" + r : r);
};
W.toInteger = W.toint = function () {
  var e = this,
    t = e.constructor;
  return oe(new t(e), me(e) + 1, t.rounding);
};
W.toNumber = function () {
  return +this;
};
W.toPower = W.pow = function (e) {
  var t,
    r,
    n,
    i,
    a,
    o,
    u = this,
    c = u.constructor,
    s = 12,
    f = +(e = new c(e));
  if (!e.s) return new c(Be);
  if (((u = new c(u)), !u.s)) {
    if (e.s < 1) throw Error(Ve + "Infinity");
    return u;
  }
  if (u.eq(Be)) return u;
  if (((n = c.precision), e.eq(Be))) return oe(u, n);
  if (((t = e.e), (r = e.d.length - 1), (o = t >= r), (a = u.s), o)) {
    if ((r = f < 0 ? -f : f) <= H0) {
      for (
        i = new c(Be), t = Math.ceil(n / le + 4), fe = !1;
        r % 2 && ((i = i.times(u)), om(i.d, t)), (r = zr(r / 2)), r !== 0;
      )
        ((u = u.times(u)), om(u.d, t));
      return ((fe = !0), e.s < 0 ? new c(Be).div(i) : oe(i, n));
    }
  } else if (a < 0) throw Error(Ve + "NaN");
  return (
    (a = a < 0 && e.d[Math.max(t, r)] & 1 ? -1 : 1),
    (u.s = 1),
    (fe = !1),
    (i = e.times(On(u, n + s))),
    (fe = !0),
    (i = K0(i)),
    (i.s = a),
    i
  );
};
W.toPrecision = function (e, t) {
  var r,
    n,
    i = this,
    a = i.constructor;
  return (
    e === void 0
      ? ((r = me(i)), (n = Vt(i, r <= a.toExpNeg || r >= a.toExpPos)))
      : (ut(e, 1, Wr),
        t === void 0 ? (t = a.rounding) : ut(t, 0, 8),
        (i = oe(new a(i), e, t)),
        (r = me(i)),
        (n = Vt(i, e <= r || r <= a.toExpNeg, e))),
    n
  );
};
W.toSignificantDigits = W.tosd = function (e, t) {
  var r = this,
    n = r.constructor;
  return (
    e === void 0
      ? ((e = n.precision), (t = n.rounding))
      : (ut(e, 1, Wr), t === void 0 ? (t = n.rounding) : ut(t, 0, 8)),
    oe(new n(r), e, t)
  );
};
W.toString =
  W.valueOf =
  W.val =
  W.toJSON =
  W[Symbol.for("nodejs.util.inspect.custom")] =
    function () {
      var e = this,
        t = me(e),
        r = e.constructor;
      return Vt(e, t <= r.toExpNeg || t >= r.toExpPos);
    };
function G0(e, t) {
  var r,
    n,
    i,
    a,
    o,
    u,
    c,
    s,
    f = e.constructor,
    l = f.precision;
  if (!e.s || !t.s) return (t.s || (t = new f(e)), fe ? oe(t, l) : t);
  if (
    ((c = e.d),
    (s = t.d),
    (o = e.e),
    (i = t.e),
    (c = c.slice()),
    (a = o - i),
    a)
  ) {
    for (
      a < 0
        ? ((n = c), (a = -a), (u = s.length))
        : ((n = s), (i = o), (u = c.length)),
        o = Math.ceil(l / le),
        u = o > u ? o + 1 : u + 1,
        a > u && ((a = u), (n.length = 1)),
        n.reverse();
      a--;
    )
      n.push(0);
    n.reverse();
  }
  for (
    u = c.length,
      a = s.length,
      u - a < 0 && ((a = u), (n = s), (s = c), (c = n)),
      r = 0;
    a;
  )
    ((r = ((c[--a] = c[a] + s[a] + r) / Se) | 0), (c[a] %= Se));
  for (r && (c.unshift(r), ++i), u = c.length; c[--u] == 0; ) c.pop();
  return ((t.d = c), (t.e = i), fe ? oe(t, l) : t);
}
function ut(e, t, r) {
  if (e !== ~~e || e < t || e > r) throw Error(Ht + e);
}
function it(e) {
  var t,
    r,
    n,
    i = e.length - 1,
    a = "",
    o = e[0];
  if (i > 0) {
    for (a += o, t = 1; t < i; t++)
      ((n = e[t] + ""), (r = le - n.length), r && (a += St(r)), (a += n));
    ((o = e[t]), (n = o + ""), (r = le - n.length), r && (a += St(r)));
  } else if (o === 0) return "0";
  for (; o % 10 === 0; ) o /= 10;
  return a + o;
}
var vt = (function () {
  function e(n, i) {
    var a,
      o = 0,
      u = n.length;
    for (n = n.slice(); u--; )
      ((a = n[u] * i + o), (n[u] = (a % Se) | 0), (o = (a / Se) | 0));
    return (o && n.unshift(o), n);
  }
  function t(n, i, a, o) {
    var u, c;
    if (a != o) c = a > o ? 1 : -1;
    else
      for (u = c = 0; u < a; u++)
        if (n[u] != i[u]) {
          c = n[u] > i[u] ? 1 : -1;
          break;
        }
    return c;
  }
  function r(n, i, a) {
    for (var o = 0; a--; )
      ((n[a] -= o), (o = n[a] < i[a] ? 1 : 0), (n[a] = o * Se + n[a] - i[a]));
    for (; !n[0] && n.length > 1; ) n.shift();
  }
  return function (n, i, a, o) {
    var u,
      c,
      s,
      f,
      l,
      h,
      d,
      y,
      v,
      p,
      b,
      x,
      w,
      O,
      m,
      g,
      _,
      S,
      A = n.constructor,
      $ = n.s == i.s ? 1 : -1,
      E = n.d,
      P = i.d;
    if (!n.s) return new A(n);
    if (!i.s) throw Error(Ve + "Division by zero");
    for (
      c = n.e - i.e,
        _ = P.length,
        m = E.length,
        d = new A($),
        y = d.d = [],
        s = 0;
      P[s] == (E[s] || 0);
    )
      ++s;
    if (
      (P[s] > (E[s] || 0) && --c,
      a == null
        ? (x = a = A.precision)
        : o
          ? (x = a + (me(n) - me(i)) + 1)
          : (x = a),
      x < 0)
    )
      return new A(0);
    if (((x = (x / le + 2) | 0), (s = 0), _ == 1))
      for (f = 0, P = P[0], x++; (s < m || f) && x--; s++)
        ((w = f * Se + (E[s] || 0)), (y[s] = (w / P) | 0), (f = (w % P) | 0));
    else {
      for (
        f = (Se / (P[0] + 1)) | 0,
          f > 1 &&
            ((P = e(P, f)), (E = e(E, f)), (_ = P.length), (m = E.length)),
          O = _,
          v = E.slice(0, _),
          p = v.length;
        p < _;
      )
        v[p++] = 0;
      ((S = P.slice()), S.unshift(0), (g = P[0]), P[1] >= Se / 2 && ++g);
      do
        ((f = 0),
          (u = t(P, v, _, p)),
          u < 0
            ? ((b = v[0]),
              _ != p && (b = b * Se + (v[1] || 0)),
              (f = (b / g) | 0),
              f > 1
                ? (f >= Se && (f = Se - 1),
                  (l = e(P, f)),
                  (h = l.length),
                  (p = v.length),
                  (u = t(l, v, h, p)),
                  u == 1 && (f--, r(l, _ < h ? S : P, h)))
                : (f == 0 && (u = f = 1), (l = P.slice())),
              (h = l.length),
              h < p && l.unshift(0),
              r(v, l, p),
              u == -1 &&
                ((p = v.length),
                (u = t(P, v, _, p)),
                u < 1 && (f++, r(v, _ < p ? S : P, p))),
              (p = v.length))
            : u === 0 && (f++, (v = [0])),
          (y[s++] = f),
          u && v[0] ? (v[p++] = E[O] || 0) : ((v = [E[O]]), (p = 1)));
      while ((O++ < m || v[0] !== void 0) && x--);
    }
    return (y[0] || y.shift(), (d.e = c), oe(d, o ? a + me(d) + 1 : a));
  };
})();
function K0(e, t) {
  var r,
    n,
    i,
    a,
    o,
    u,
    c = 0,
    s = 0,
    f = e.constructor,
    l = f.precision;
  if (me(e) > 16) throw Error(ah + me(e));
  if (!e.s) return new f(Be);
  for (fe = !1, u = l, o = new f(0.03125); e.abs().gte(0.1); )
    ((e = e.times(o)), (s += 5));
  for (
    n = ((Math.log(Lt(2, s)) / Math.LN10) * 2 + 5) | 0,
      u += n,
      r = i = a = new f(Be),
      f.precision = u;
    ;
  ) {
    if (
      ((i = oe(i.times(e), u)),
      (r = r.times(++c)),
      (o = a.plus(vt(i, r, u))),
      it(o.d).slice(0, u) === it(a.d).slice(0, u))
    ) {
      for (; s--; ) a = oe(a.times(a), u);
      return ((f.precision = l), t == null ? ((fe = !0), oe(a, l)) : a);
    }
    a = o;
  }
}
function me(e) {
  for (var t = e.e * le, r = e.d[0]; r >= 10; r /= 10) t++;
  return t;
}
function ms(e, t, r) {
  if (t > e.LN10.sd())
    throw (
      (fe = !0),
      r && (e.precision = r),
      Error(Ve + "LN10 precision limit exceeded")
    );
  return oe(new e(e.LN10), t);
}
function St(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function On(e, t) {
  var r,
    n,
    i,
    a,
    o,
    u,
    c,
    s,
    f,
    l = 1,
    h = 10,
    d = e,
    y = d.d,
    v = d.constructor,
    p = v.precision;
  if (d.s < 1) throw Error(Ve + (d.s ? "NaN" : "-Infinity"));
  if (d.eq(Be)) return new v(0);
  if ((t == null ? ((fe = !1), (s = p)) : (s = t), d.eq(10)))
    return (t == null && (fe = !0), ms(v, s));
  if (
    ((s += h),
    (v.precision = s),
    (r = it(y)),
    (n = r.charAt(0)),
    (a = me(d)),
    Math.abs(a) < 15e14)
  ) {
    for (; (n < 7 && n != 1) || (n == 1 && r.charAt(1) > 3); )
      ((d = d.times(e)), (r = it(d.d)), (n = r.charAt(0)), l++);
    ((a = me(d)),
      n > 1 ? ((d = new v("0." + r)), a++) : (d = new v(n + "." + r.slice(1))));
  } else
    return (
      (c = ms(v, s + 2, p).times(a + "")),
      (d = On(new v(n + "." + r.slice(1)), s - h).plus(c)),
      (v.precision = p),
      t == null ? ((fe = !0), oe(d, p)) : d
    );
  for (
    u = o = d = vt(d.minus(Be), d.plus(Be), s), f = oe(d.times(d), s), i = 3;
    ;
  ) {
    if (
      ((o = oe(o.times(f), s)),
      (c = u.plus(vt(o, new v(i), s))),
      it(c.d).slice(0, s) === it(u.d).slice(0, s))
    )
      return (
        (u = u.times(2)),
        a !== 0 && (u = u.plus(ms(v, s + 2, p).times(a + ""))),
        (u = vt(u, new v(l), s)),
        (v.precision = p),
        t == null ? ((fe = !0), oe(u, p)) : u
      );
    ((u = c), (i += 2));
  }
}
function am(e, t) {
  var r, n, i;
  for (
    (r = t.indexOf(".")) > -1 && (t = t.replace(".", "")),
      (n = t.search(/e/i)) > 0
        ? (r < 0 && (r = n), (r += +t.slice(n + 1)), (t = t.substring(0, n)))
        : r < 0 && (r = t.length),
      n = 0;
    t.charCodeAt(n) === 48;
  )
    ++n;
  for (i = t.length; t.charCodeAt(i - 1) === 48; ) --i;
  if (((t = t.slice(n, i)), t)) {
    if (
      ((i -= n),
      (r = r - n - 1),
      (e.e = zr(r / le)),
      (e.d = []),
      (n = (r + 1) % le),
      r < 0 && (n += le),
      n < i)
    ) {
      for (n && e.d.push(+t.slice(0, n)), i -= le; n < i; )
        e.d.push(+t.slice(n, (n += le)));
      ((t = t.slice(n)), (n = le - t.length));
    } else n -= i;
    for (; n--; ) t += "0";
    if ((e.d.push(+t), fe && (e.e > Fi || e.e < -Fi))) throw Error(ah + r);
  } else ((e.s = 0), (e.e = 0), (e.d = [0]));
  return e;
}
function oe(e, t, r) {
  var n,
    i,
    a,
    o,
    u,
    c,
    s,
    f,
    l = e.d;
  for (o = 1, a = l[0]; a >= 10; a /= 10) o++;
  if (((n = t - o), n < 0)) ((n += le), (i = t), (s = l[(f = 0)]));
  else {
    if (((f = Math.ceil((n + 1) / le)), (a = l.length), f >= a)) return e;
    for (s = a = l[f], o = 1; a >= 10; a /= 10) o++;
    ((n %= le), (i = n - le + o));
  }
  if (
    (r !== void 0 &&
      ((a = Lt(10, o - i - 1)),
      (u = ((s / a) % 10) | 0),
      (c = t < 0 || l[f + 1] !== void 0 || s % a),
      (c =
        r < 4
          ? (u || c) && (r == 0 || r == (e.s < 0 ? 3 : 2))
          : u > 5 ||
            (u == 5 &&
              (r == 4 ||
                c ||
                (r == 6 &&
                  ((n > 0 ? (i > 0 ? s / Lt(10, o - i) : 0) : l[f - 1]) % 10) &
                    1) ||
                r == (e.s < 0 ? 8 : 7))))),
    t < 1 || !l[0])
  )
    return (
      c
        ? ((a = me(e)),
          (l.length = 1),
          (t = t - a - 1),
          (l[0] = Lt(10, (le - (t % le)) % le)),
          (e.e = zr(-t / le) || 0))
        : ((l.length = 1), (l[0] = e.e = e.s = 0)),
      e
    );
  if (
    (n == 0
      ? ((l.length = f), (a = 1), f--)
      : ((l.length = f + 1),
        (a = Lt(10, le - n)),
        (l[f] = i > 0 ? (((s / Lt(10, o - i)) % Lt(10, i)) | 0) * a : 0)),
    c)
  )
    for (;;)
      if (f == 0) {
        (l[0] += a) == Se && ((l[0] = 1), ++e.e);
        break;
      } else {
        if (((l[f] += a), l[f] != Se)) break;
        ((l[f--] = 0), (a = 1));
      }
  for (n = l.length; l[--n] === 0; ) l.pop();
  if (fe && (e.e > Fi || e.e < -Fi)) throw Error(ah + me(e));
  return e;
}
function V0(e, t) {
  var r,
    n,
    i,
    a,
    o,
    u,
    c,
    s,
    f,
    l,
    h = e.constructor,
    d = h.precision;
  if (!e.s || !t.s)
    return (t.s ? (t.s = -t.s) : (t = new h(e)), fe ? oe(t, d) : t);
  if (
    ((c = e.d),
    (l = t.d),
    (n = t.e),
    (s = e.e),
    (c = c.slice()),
    (o = s - n),
    o)
  ) {
    for (
      f = o < 0,
        f
          ? ((r = c), (o = -o), (u = l.length))
          : ((r = l), (n = s), (u = c.length)),
        i = Math.max(Math.ceil(d / le), u) + 2,
        o > i && ((o = i), (r.length = 1)),
        r.reverse(),
        i = o;
      i--;
    )
      r.push(0);
    r.reverse();
  } else {
    for (i = c.length, u = l.length, f = i < u, f && (u = i), i = 0; i < u; i++)
      if (c[i] != l[i]) {
        f = c[i] < l[i];
        break;
      }
    o = 0;
  }
  for (
    f && ((r = c), (c = l), (l = r), (t.s = -t.s)),
      u = c.length,
      i = l.length - u;
    i > 0;
    --i
  )
    c[u++] = 0;
  for (i = l.length; i > o; ) {
    if (c[--i] < l[i]) {
      for (a = i; a && c[--a] === 0; ) c[a] = Se - 1;
      (--c[a], (c[i] += Se));
    }
    c[i] -= l[i];
  }
  for (; c[--u] === 0; ) c.pop();
  for (; c[0] === 0; c.shift()) --n;
  return c[0] ? ((t.d = c), (t.e = n), fe ? oe(t, d) : t) : new h(0);
}
function Vt(e, t, r) {
  var n,
    i = me(e),
    a = it(e.d),
    o = a.length;
  return (
    t
      ? (r && (n = r - o) > 0
          ? (a = a.charAt(0) + "." + a.slice(1) + St(n))
          : o > 1 && (a = a.charAt(0) + "." + a.slice(1)),
        (a = a + (i < 0 ? "e" : "e+") + i))
      : i < 0
        ? ((a = "0." + St(-i - 1) + a), r && (n = r - o) > 0 && (a += St(n)))
        : i >= o
          ? ((a += St(i + 1 - o)),
            r && (n = r - i - 1) > 0 && (a = a + "." + St(n)))
          : ((n = i + 1) < o && (a = a.slice(0, n) + "." + a.slice(n)),
            r && (n = r - o) > 0 && (i + 1 === o && (a += "."), (a += St(n)))),
    e.s < 0 ? "-" + a : a
  );
}
function om(e, t) {
  if (e.length > t) return ((e.length = t), !0);
}
function X0(e) {
  var t, r, n;
  function i(a) {
    var o = this;
    if (!(o instanceof i)) return new i(a);
    if (((o.constructor = i), a instanceof i)) {
      ((o.s = a.s), (o.e = a.e), (o.d = (a = a.d) ? a.slice() : a));
      return;
    }
    if (typeof a == "number") {
      if (a * 0 !== 0) throw Error(Ht + a);
      if (a > 0) o.s = 1;
      else if (a < 0) ((a = -a), (o.s = -1));
      else {
        ((o.s = 0), (o.e = 0), (o.d = [0]));
        return;
      }
      if (a === ~~a && a < 1e7) {
        ((o.e = 0), (o.d = [a]));
        return;
      }
      return am(o, a.toString());
    } else if (typeof a != "string") throw Error(Ht + a);
    if (
      (a.charCodeAt(0) === 45 ? ((a = a.slice(1)), (o.s = -1)) : (o.s = 1),
      gE.test(a))
    )
      am(o, a);
    else throw Error(Ht + a);
  }
  if (
    ((i.prototype = W),
    (i.ROUND_UP = 0),
    (i.ROUND_DOWN = 1),
    (i.ROUND_CEIL = 2),
    (i.ROUND_FLOOR = 3),
    (i.ROUND_HALF_UP = 4),
    (i.ROUND_HALF_DOWN = 5),
    (i.ROUND_HALF_EVEN = 6),
    (i.ROUND_HALF_CEIL = 7),
    (i.ROUND_HALF_FLOOR = 8),
    (i.clone = X0),
    (i.config = i.set = bE),
    e === void 0 && (e = {}),
    e)
  )
    for (
      n = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], t = 0;
      t < n.length;
    )
      e.hasOwnProperty((r = n[t++])) || (e[r] = this[r]);
  return (i.config(e), i);
}
function bE(e) {
  if (!e || typeof e != "object") throw Error(Ve + "Object expected");
  var t,
    r,
    n,
    i = [
      "precision",
      1,
      Wr,
      "rounding",
      0,
      8,
      "toExpNeg",
      -1 / 0,
      0,
      "toExpPos",
      0,
      1 / 0,
    ];
  for (t = 0; t < i.length; t += 3)
    if ((n = e[(r = i[t])]) !== void 0)
      if (zr(n) === n && n >= i[t + 1] && n <= i[t + 2]) this[r] = n;
      else throw Error(Ht + r + ": " + n);
  if ((n = e[(r = "LN10")]) !== void 0)
    if (n == Math.LN10) this[r] = new this(n);
    else throw Error(Ht + r + ": " + n);
  return this;
}
var oh = X0(mE);
Be = new oh(1);
const ae = oh;
function xE(e) {
  return SE(e) || _E(e) || OE(e) || wE();
}
function wE() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function OE(e, t) {
  if (e) {
    if (typeof e == "string") return Ol(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return Ol(e, t);
  }
}
function _E(e) {
  if (typeof Symbol < "u" && Symbol.iterator in Object(e)) return Array.from(e);
}
function SE(e) {
  if (Array.isArray(e)) return Ol(e);
}
function Ol(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
var AE = function (t) {
    return t;
  },
  Y0 = {},
  Z0 = function (t) {
    return t === Y0;
  },
  um = function (t) {
    return function r() {
      return arguments.length === 0 ||
        (arguments.length === 1 &&
          Z0(arguments.length <= 0 ? void 0 : arguments[0]))
        ? r
        : t.apply(void 0, arguments);
    };
  },
  PE = function e(t, r) {
    return t === 1
      ? r
      : um(function () {
          for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++)
            i[a] = arguments[a];
          var o = i.filter(function (u) {
            return u !== Y0;
          }).length;
          return o >= t
            ? r.apply(void 0, i)
            : e(
                t - o,
                um(function () {
                  for (
                    var u = arguments.length, c = new Array(u), s = 0;
                    s < u;
                    s++
                  )
                    c[s] = arguments[s];
                  var f = i.map(function (l) {
                    return Z0(l) ? c.shift() : l;
                  });
                  return r.apply(void 0, xE(f).concat(c));
                }),
              );
        });
  },
  Na = function (t) {
    return PE(t.length, t);
  },
  _l = function (t, r) {
    for (var n = [], i = t; i < r; ++i) n[i - t] = i;
    return n;
  },
  TE = Na(function (e, t) {
    return Array.isArray(t)
      ? t.map(e)
      : Object.keys(t)
          .map(function (r) {
            return t[r];
          })
          .map(e);
  }),
  EE = function () {
    for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
      r[n] = arguments[n];
    if (!r.length) return AE;
    var i = r.reverse(),
      a = i[0],
      o = i.slice(1);
    return function () {
      return o.reduce(
        function (u, c) {
          return c(u);
        },
        a.apply(void 0, arguments),
      );
    };
  },
  Sl = function (t) {
    return Array.isArray(t) ? t.reverse() : t.split("").reverse.join("");
  },
  J0 = function (t) {
    var r = null,
      n = null;
    return function () {
      for (var i = arguments.length, a = new Array(i), o = 0; o < i; o++)
        a[o] = arguments[o];
      return (
        (r &&
          a.every(function (u, c) {
            return u === r[c];
          })) ||
          ((r = a), (n = t.apply(void 0, a))),
        n
      );
    };
  };
function jE(e) {
  var t;
  return (
    e === 0
      ? (t = 1)
      : (t = Math.floor(new ae(e).abs().log(10).toNumber()) + 1),
    t
  );
}
function ME(e, t, r) {
  for (var n = new ae(e), i = 0, a = []; n.lt(t) && i < 1e5; )
    (a.push(n.toNumber()), (n = n.add(r)), i++);
  return a;
}
var CE = Na(function (e, t, r) {
    var n = +e,
      i = +t;
    return n + r * (i - n);
  }),
  $E = Na(function (e, t, r) {
    var n = t - +e;
    return ((n = n || 1 / 0), (r - e) / n);
  }),
  IE = Na(function (e, t, r) {
    var n = t - +e;
    return ((n = n || 1 / 0), Math.max(0, Math.min(1, (r - e) / n)));
  });
const Da = {
  rangeStep: ME,
  getDigitCount: jE,
  interpolateNumber: CE,
  uninterpolateNumber: $E,
  uninterpolateTruncation: IE,
};
function Al(e) {
  return DE(e) || NE(e) || Q0(e) || kE();
}
function kE() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function NE(e) {
  if (typeof Symbol < "u" && Symbol.iterator in Object(e)) return Array.from(e);
}
function DE(e) {
  if (Array.isArray(e)) return Pl(e);
}
function _n(e, t) {
  return LE(e) || qE(e, t) || Q0(e, t) || RE();
}
function RE() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Q0(e, t) {
  if (e) {
    if (typeof e == "string") return Pl(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return Pl(e, t);
  }
}
function Pl(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function qE(e, t) {
  if (!(typeof Symbol > "u" || !(Symbol.iterator in Object(e)))) {
    var r = [],
      n = !0,
      i = !1,
      a = void 0;
    try {
      for (
        var o = e[Symbol.iterator](), u;
        !(n = (u = o.next()).done) && (r.push(u.value), !(t && r.length === t));
        n = !0
      );
    } catch (c) {
      ((i = !0), (a = c));
    } finally {
      try {
        !n && o.return != null && o.return();
      } finally {
        if (i) throw a;
      }
    }
    return r;
  }
}
function LE(e) {
  if (Array.isArray(e)) return e;
}
function ex(e) {
  var t = _n(e, 2),
    r = t[0],
    n = t[1],
    i = r,
    a = n;
  return (r > n && ((i = n), (a = r)), [i, a]);
}
function tx(e, t, r) {
  if (e.lte(0)) return new ae(0);
  var n = Da.getDigitCount(e.toNumber()),
    i = new ae(10).pow(n),
    a = e.div(i),
    o = n !== 1 ? 0.05 : 0.1,
    u = new ae(Math.ceil(a.div(o).toNumber())).add(r).mul(o),
    c = u.mul(i);
  return t ? c : new ae(Math.ceil(c));
}
function BE(e, t, r) {
  var n = 1,
    i = new ae(e);
  if (!i.isint() && r) {
    var a = Math.abs(e);
    a < 1
      ? ((n = new ae(10).pow(Da.getDigitCount(e) - 1)),
        (i = new ae(Math.floor(i.div(n).toNumber())).mul(n)))
      : a > 1 && (i = new ae(Math.floor(e)));
  } else
    e === 0
      ? (i = new ae(Math.floor((t - 1) / 2)))
      : r || (i = new ae(Math.floor(e)));
  var o = Math.floor((t - 1) / 2),
    u = EE(
      TE(function (c) {
        return i.add(new ae(c - o).mul(n)).toNumber();
      }),
      _l,
    );
  return u(0, t);
}
function rx(e, t, r, n) {
  var i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0;
  if (!Number.isFinite((t - e) / (r - 1)))
    return { step: new ae(0), tickMin: new ae(0), tickMax: new ae(0) };
  var a = tx(new ae(t).sub(e).div(r - 1), n, i),
    o;
  e <= 0 && t >= 0
    ? (o = new ae(0))
    : ((o = new ae(e).add(t).div(2)), (o = o.sub(new ae(o).mod(a))));
  var u = Math.ceil(o.sub(e).div(a).toNumber()),
    c = Math.ceil(new ae(t).sub(o).div(a).toNumber()),
    s = u + c + 1;
  return s > r
    ? rx(e, t, r, n, i + 1)
    : (s < r && ((c = t > 0 ? c + (r - s) : c), (u = t > 0 ? u : u + (r - s))),
      {
        step: a,
        tickMin: o.sub(new ae(u).mul(a)),
        tickMax: o.add(new ae(c).mul(a)),
      });
}
function FE(e) {
  var t = _n(e, 2),
    r = t[0],
    n = t[1],
    i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6,
    a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0,
    o = Math.max(i, 2),
    u = ex([r, n]),
    c = _n(u, 2),
    s = c[0],
    f = c[1];
  if (s === -1 / 0 || f === 1 / 0) {
    var l =
      f === 1 / 0
        ? [s].concat(
            Al(
              _l(0, i - 1).map(function () {
                return 1 / 0;
              }),
            ),
          )
        : [].concat(
            Al(
              _l(0, i - 1).map(function () {
                return -1 / 0;
              }),
            ),
            [f],
          );
    return r > n ? Sl(l) : l;
  }
  if (s === f) return BE(s, i, a);
  var h = rx(s, f, o, a),
    d = h.step,
    y = h.tickMin,
    v = h.tickMax,
    p = Da.rangeStep(y, v.add(new ae(0.1).mul(d)), d);
  return r > n ? Sl(p) : p;
}
function UE(e, t) {
  var r = _n(e, 2),
    n = r[0],
    i = r[1],
    a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0,
    o = ex([n, i]),
    u = _n(o, 2),
    c = u[0],
    s = u[1];
  if (c === -1 / 0 || s === 1 / 0) return [n, i];
  if (c === s) return [c];
  var f = Math.max(t, 2),
    l = tx(new ae(s).sub(c).div(f - 1), a, 0),
    h = [].concat(
      Al(Da.rangeStep(new ae(c), new ae(s).sub(new ae(0.99).mul(l)), l)),
      [s],
    );
  return n > i ? Sl(h) : h;
}
var WE = J0(FE),
  zE = J0(UE),
  HE = "Invariant failed";
function Xt(e, t) {
  throw new Error(HE);
}
var GE = [
  "offset",
  "layout",
  "width",
  "dataKey",
  "data",
  "dataPointFormatter",
  "xAxis",
  "yAxis",
];
function Or(e) {
  "@babel/helpers - typeof";
  return (
    (Or =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Or(e)
  );
}
function Ui() {
  return (
    (Ui = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Ui.apply(this, arguments)
  );
}
function KE(e, t) {
  return ZE(e) || YE(e, t) || XE(e, t) || VE();
}
function VE() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function XE(e, t) {
  if (e) {
    if (typeof e == "string") return cm(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return cm(e, t);
  }
}
function cm(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function YE(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      i,
      a,
      o,
      u = [],
      c = !0,
      s = !1;
    try {
      if (((a = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t);
          c = !0
        );
    } catch (f) {
      ((s = !0), (i = f));
    } finally {
      try {
        if (!c && r.return != null && ((o = r.return()), Object(o) !== o))
          return;
      } finally {
        if (s) throw i;
      }
    }
    return u;
  }
}
function ZE(e) {
  if (Array.isArray(e)) return e;
}
function JE(e, t) {
  if (e == null) return {};
  var r = QE(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function QE(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function ej(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function tj(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, ax(n.key), n));
  }
}
function rj(e, t, r) {
  return (
    t && tj(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function nj(e, t, r) {
  return (
    (t = Wi(t)),
    ij(
      e,
      nx() ? Reflect.construct(t, r || [], Wi(e).constructor) : t.apply(e, r),
    )
  );
}
function ij(e, t) {
  if (t && (Or(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return aj(e);
}
function aj(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function nx() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (nx = function () {
    return !!e;
  })();
}
function Wi(e) {
  return (
    (Wi = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    Wi(e)
  );
}
function oj(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Tl(e, t));
}
function Tl(e, t) {
  return (
    (Tl = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    Tl(e, t)
  );
}
function ix(e, t, r) {
  return (
    (t = ax(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function ax(e) {
  var t = uj(e, "string");
  return Or(t) == "symbol" ? t : t + "";
}
function uj(e, t) {
  if (Or(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Or(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var Qn = (function (e) {
  function t() {
    return (ej(this, t), nj(this, t, arguments));
  }
  return (
    oj(t, e),
    rj(t, [
      {
        key: "render",
        value: function () {
          var n = this.props,
            i = n.offset,
            a = n.layout,
            o = n.width,
            u = n.dataKey,
            c = n.data,
            s = n.dataPointFormatter,
            f = n.xAxis,
            l = n.yAxis,
            h = JE(n, GE),
            d = Q(h, !1);
          this.props.direction === "x" && f.type !== "number" && Xt();
          var y = c.map(function (v) {
            var p = s(v, u),
              b = p.x,
              x = p.y,
              w = p.value,
              O = p.errorVal;
            if (!O) return null;
            var m = [],
              g,
              _;
            if (Array.isArray(O)) {
              var S = KE(O, 2);
              ((g = S[0]), (_ = S[1]));
            } else g = _ = O;
            if (a === "vertical") {
              var A = f.scale,
                $ = x + i,
                E = $ + o,
                P = $ - o,
                j = A(w - g),
                C = A(w + _);
              (m.push({ x1: C, y1: E, x2: C, y2: P }),
                m.push({ x1: j, y1: $, x2: C, y2: $ }),
                m.push({ x1: j, y1: E, x2: j, y2: P }));
            } else if (a === "horizontal") {
              var M = l.scale,
                k = b + i,
                N = k - o,
                L = k + o,
                B = M(w - g),
                z = M(w + _);
              (m.push({ x1: N, y1: z, x2: L, y2: z }),
                m.push({ x1: k, y1: B, x2: k, y2: z }),
                m.push({ x1: N, y1: B, x2: L, y2: B }));
            }
            return T.createElement(
              de,
              Ui(
                {
                  className: "recharts-errorBar",
                  key: "bar-".concat(
                    m.map(function (K) {
                      return ""
                        .concat(K.x1, "-")
                        .concat(K.x2, "-")
                        .concat(K.y1, "-")
                        .concat(K.y2);
                    }),
                  ),
                },
                d,
              ),
              m.map(function (K) {
                return T.createElement(
                  "line",
                  Ui({}, K, {
                    key: "line-"
                      .concat(K.x1, "-")
                      .concat(K.x2, "-")
                      .concat(K.y1, "-")
                      .concat(K.y2),
                  }),
                );
              }),
            );
          });
          return T.createElement(de, { className: "recharts-errorBars" }, y);
        },
      },
    ])
  );
})(T.Component);
ix(Qn, "defaultProps", {
  stroke: "black",
  strokeWidth: 1.5,
  width: 5,
  offset: 0,
  layout: "horizontal",
});
ix(Qn, "displayName", "ErrorBar");
function Sn(e) {
  "@babel/helpers - typeof";
  return (
    (Sn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Sn(e)
  );
}
function sm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Rt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? sm(Object(r), !0).forEach(function (n) {
          cj(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : sm(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function cj(e, t, r) {
  return (
    (t = sj(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function sj(e) {
  var t = lj(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function lj(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Sn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ox = function (t) {
  var r = t.children,
    n = t.formattedGraphicalItems,
    i = t.legendWidth,
    a = t.legendContent,
    o = Le(r, fr);
  if (!o) return null;
  var u = fr.defaultProps,
    c = u !== void 0 ? Rt(Rt({}, u), o.props) : {},
    s;
  return (
    o.props && o.props.payload
      ? (s = o.props && o.props.payload)
      : a === "children"
        ? (s = (n || []).reduce(function (f, l) {
            var h = l.item,
              d = l.props,
              y = d.sectors || d.data || [];
            return f.concat(
              y.map(function (v) {
                return {
                  type: o.props.iconType || h.props.legendType,
                  value: v.name,
                  color: v.fill,
                  payload: v,
                };
              }),
            );
          }, []))
        : (s = (n || []).map(function (f) {
            var l = f.item,
              h = l.type.defaultProps,
              d = h !== void 0 ? Rt(Rt({}, h), l.props) : {},
              y = d.dataKey,
              v = d.name,
              p = d.legendType,
              b = d.hide;
            return {
              inactive: b,
              dataKey: y,
              type: c.iconType || p || "square",
              color: uh(l),
              value: v || y,
              payload: d,
            };
          })),
    Rt(Rt(Rt({}, c), fr.getWithHeight(o, i)), {}, { payload: s, item: o })
  );
};
function An(e) {
  "@babel/helpers - typeof";
  return (
    (An =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    An(e)
  );
}
function lm(e) {
  return dj(e) || pj(e) || hj(e) || fj();
}
function fj() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hj(e, t) {
  if (e) {
    if (typeof e == "string") return El(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return El(e, t);
  }
}
function pj(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function dj(e) {
  if (Array.isArray(e)) return El(e);
}
function El(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function fm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function pe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? fm(Object(r), !0).forEach(function (n) {
          pr(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : fm(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function pr(e, t, r) {
  return (
    (t = vj(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function vj(e) {
  var t = yj(e, "string");
  return An(t) == "symbol" ? t : t + "";
}
function yj(e, t) {
  if (An(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (An(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Fe(e, t, r) {
  return J(e) || J(t) ? r : Oe(t) ? Ge(e, t, r) : Z(t) ? t(e) : r;
}
function un(e, t, r, n) {
  var i = dE(e, function (u) {
    return Fe(u, t);
  });
  if (r === "number") {
    var a = i.filter(function (u) {
      return q(u) || parseFloat(u);
    });
    return a.length ? [Ia(a), $a(a)] : [1 / 0, -1 / 0];
  }
  var o = n
    ? i.filter(function (u) {
        return !J(u);
      })
    : i;
  return o.map(function (u) {
    return Oe(u) || u instanceof Date ? u : "";
  });
}
var mj = function (t) {
    var r,
      n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [],
      i = arguments.length > 2 ? arguments[2] : void 0,
      a = arguments.length > 3 ? arguments[3] : void 0,
      o = -1,
      u = (r = n == null ? void 0 : n.length) !== null && r !== void 0 ? r : 0;
    if (u <= 1) return 0;
    if (
      a &&
      a.axisType === "angleAxis" &&
      Math.abs(Math.abs(a.range[1] - a.range[0]) - 360) <= 1e-6
    )
      for (var c = a.range, s = 0; s < u; s++) {
        var f = s > 0 ? i[s - 1].coordinate : i[u - 1].coordinate,
          l = i[s].coordinate,
          h = s >= u - 1 ? i[0].coordinate : i[s + 1].coordinate,
          d = void 0;
        if (rt(l - f) !== rt(h - l)) {
          var y = [];
          if (rt(h - l) === rt(c[1] - c[0])) {
            d = h;
            var v = l + c[1] - c[0];
            ((y[0] = Math.min(v, (v + f) / 2)),
              (y[1] = Math.max(v, (v + f) / 2)));
          } else {
            d = f;
            var p = h + c[1] - c[0];
            ((y[0] = Math.min(l, (p + l) / 2)),
              (y[1] = Math.max(l, (p + l) / 2)));
          }
          var b = [Math.min(l, (d + l) / 2), Math.max(l, (d + l) / 2)];
          if ((t > b[0] && t <= b[1]) || (t >= y[0] && t <= y[1])) {
            o = i[s].index;
            break;
          }
        } else {
          var x = Math.min(f, h),
            w = Math.max(f, h);
          if (t > (x + l) / 2 && t <= (w + l) / 2) {
            o = i[s].index;
            break;
          }
        }
      }
    else
      for (var O = 0; O < u; O++)
        if (
          (O === 0 && t <= (n[O].coordinate + n[O + 1].coordinate) / 2) ||
          (O > 0 &&
            O < u - 1 &&
            t > (n[O].coordinate + n[O - 1].coordinate) / 2 &&
            t <= (n[O].coordinate + n[O + 1].coordinate) / 2) ||
          (O === u - 1 && t > (n[O].coordinate + n[O - 1].coordinate) / 2)
        ) {
          o = n[O].index;
          break;
        }
    return o;
  },
  uh = function (t) {
    var r,
      n = t,
      i = n.type.displayName,
      a =
        (r = t.type) !== null && r !== void 0 && r.defaultProps
          ? pe(pe({}, t.type.defaultProps), t.props)
          : t.props,
      o = a.stroke,
      u = a.fill,
      c;
    switch (i) {
      case "Line":
        c = o;
        break;
      case "Area":
      case "Radar":
        c = o && o !== "none" ? o : u;
        break;
      default:
        c = u;
        break;
    }
    return c;
  },
  gj = function (t) {
    var r = t.barSize,
      n = t.totalSize,
      i = t.stackGroups,
      a = i === void 0 ? {} : i;
    if (!a) return {};
    for (var o = {}, u = Object.keys(a), c = 0, s = u.length; c < s; c++)
      for (
        var f = a[u[c]].stackGroups, l = Object.keys(f), h = 0, d = l.length;
        h < d;
        h++
      ) {
        var y = f[l[h]],
          v = y.items,
          p = y.cateAxisId,
          b = v.filter(function (_) {
            return pt(_.type).indexOf("Bar") >= 0;
          });
        if (b && b.length) {
          var x = b[0].type.defaultProps,
            w = x !== void 0 ? pe(pe({}, x), b[0].props) : b[0].props,
            O = w.barSize,
            m = w[p];
          o[m] || (o[m] = []);
          var g = J(O) ? r : O;
          o[m].push({
            item: b[0],
            stackList: b.slice(1),
            barSize: J(g) ? void 0 : Kt(g, n, 0),
          });
        }
      }
    return o;
  },
  bj = function (t) {
    var r = t.barGap,
      n = t.barCategoryGap,
      i = t.bandSize,
      a = t.sizeList,
      o = a === void 0 ? [] : a,
      u = t.maxBarSize,
      c = o.length;
    if (c < 1) return null;
    var s = Kt(r, i, 0, !0),
      f,
      l = [];
    if (o[0].barSize === +o[0].barSize) {
      var h = !1,
        d = i / c,
        y = o.reduce(function (O, m) {
          return O + m.barSize || 0;
        }, 0);
      ((y += (c - 1) * s),
        y >= i && ((y -= (c - 1) * s), (s = 0)),
        y >= i && d > 0 && ((h = !0), (d *= 0.9), (y = c * d)));
      var v = ((i - y) / 2) >> 0,
        p = { offset: v - s, size: 0 };
      f = o.reduce(function (O, m) {
        var g = {
            item: m.item,
            position: {
              offset: p.offset + p.size + s,
              size: h ? d : m.barSize,
            },
          },
          _ = [].concat(lm(O), [g]);
        return (
          (p = _[_.length - 1].position),
          m.stackList &&
            m.stackList.length &&
            m.stackList.forEach(function (S) {
              _.push({ item: S, position: p });
            }),
          _
        );
      }, l);
    } else {
      var b = Kt(n, i, 0, !0);
      i - 2 * b - (c - 1) * s <= 0 && (s = 0);
      var x = (i - 2 * b - (c - 1) * s) / c;
      x > 1 && (x >>= 0);
      var w = u === +u ? Math.min(x, u) : x;
      f = o.reduce(function (O, m, g) {
        var _ = [].concat(lm(O), [
          {
            item: m.item,
            position: { offset: b + (x + s) * g + (x - w) / 2, size: w },
          },
        ]);
        return (
          m.stackList &&
            m.stackList.length &&
            m.stackList.forEach(function (S) {
              _.push({ item: S, position: _[_.length - 1].position });
            }),
          _
        );
      }, l);
    }
    return f;
  },
  xj = function (t, r, n, i) {
    var a = n.children,
      o = n.width,
      u = n.margin,
      c = o - (u.left || 0) - (u.right || 0),
      s = ox({ children: a, legendWidth: c });
    if (s) {
      var f = i || {},
        l = f.width,
        h = f.height,
        d = s.align,
        y = s.verticalAlign,
        v = s.layout;
      if (
        (v === "vertical" || (v === "horizontal" && y === "middle")) &&
        d !== "center" &&
        q(t[d])
      )
        return pe(pe({}, t), {}, pr({}, d, t[d] + (l || 0)));
      if (
        (v === "horizontal" || (v === "vertical" && d === "center")) &&
        y !== "middle" &&
        q(t[y])
      )
        return pe(pe({}, t), {}, pr({}, y, t[y] + (h || 0)));
    }
    return t;
  },
  wj = function (t, r, n) {
    return J(r)
      ? !0
      : t === "horizontal"
        ? r === "yAxis"
        : t === "vertical" || n === "x"
          ? r === "xAxis"
          : n === "y"
            ? r === "yAxis"
            : !0;
  },
  ux = function (t, r, n, i, a) {
    var o = r.props.children,
      u = Ke(o, Qn).filter(function (s) {
        return wj(i, a, s.props.direction);
      });
    if (u && u.length) {
      var c = u.map(function (s) {
        return s.props.dataKey;
      });
      return t.reduce(
        function (s, f) {
          var l = Fe(f, n);
          if (J(l)) return s;
          var h = Array.isArray(l) ? [Ia(l), $a(l)] : [l, l],
            d = c.reduce(
              function (y, v) {
                var p = Fe(f, v, 0),
                  b = h[0] - Math.abs(Array.isArray(p) ? p[0] : p),
                  x = h[1] + Math.abs(Array.isArray(p) ? p[1] : p);
                return [Math.min(b, y[0]), Math.max(x, y[1])];
              },
              [1 / 0, -1 / 0],
            );
          return [Math.min(d[0], s[0]), Math.max(d[1], s[1])];
        },
        [1 / 0, -1 / 0],
      );
    }
    return null;
  },
  Oj = function (t, r, n, i, a) {
    var o = r
      .map(function (u) {
        return ux(t, u, n, a, i);
      })
      .filter(function (u) {
        return !J(u);
      });
    return o && o.length
      ? o.reduce(
          function (u, c) {
            return [Math.min(u[0], c[0]), Math.max(u[1], c[1])];
          },
          [1 / 0, -1 / 0],
        )
      : null;
  },
  cx = function (t, r, n, i, a) {
    var o = r.map(function (c) {
      var s = c.props.dataKey;
      return (n === "number" && s && ux(t, c, s, i)) || un(t, s, n, a);
    });
    if (n === "number")
      return o.reduce(
        function (c, s) {
          return [Math.min(c[0], s[0]), Math.max(c[1], s[1])];
        },
        [1 / 0, -1 / 0],
      );
    var u = {};
    return o.reduce(function (c, s) {
      for (var f = 0, l = s.length; f < l; f++)
        u[s[f]] || ((u[s[f]] = !0), c.push(s[f]));
      return c;
    }, []);
  },
  sx = function (t, r) {
    return (
      (t === "horizontal" && r === "xAxis") ||
      (t === "vertical" && r === "yAxis") ||
      (t === "centric" && r === "angleAxis") ||
      (t === "radial" && r === "radiusAxis")
    );
  },
  lx = function (t, r, n, i) {
    if (i)
      return t.map(function (c) {
        return c.coordinate;
      });
    var a,
      o,
      u = t.map(function (c) {
        return (
          c.coordinate === r && (a = !0),
          c.coordinate === n && (o = !0),
          c.coordinate
        );
      });
    return (a || u.push(r), o || u.push(n), u);
  },
  ht = function (t, r, n) {
    if (!t) return null;
    var i = t.scale,
      a = t.duplicateDomain,
      o = t.type,
      u = t.range,
      c = t.realScaleType === "scaleBand" ? i.bandwidth() / 2 : 2,
      s = (r || n) && o === "category" && i.bandwidth ? i.bandwidth() / c : 0;
    if (
      ((s =
        t.axisType === "angleAxis" && (u == null ? void 0 : u.length) >= 2
          ? rt(u[0] - u[1]) * 2 * s
          : s),
      r && (t.ticks || t.niceTicks))
    ) {
      var f = (t.ticks || t.niceTicks).map(function (l) {
        var h = a ? a.indexOf(l) : l;
        return { coordinate: i(h) + s, value: l, offset: s };
      });
      return f.filter(function (l) {
        return !Gn(l.coordinate);
      });
    }
    return t.isCategorical && t.categoricalDomain
      ? t.categoricalDomain.map(function (l, h) {
          return { coordinate: i(l) + s, value: l, index: h, offset: s };
        })
      : i.ticks && !n
        ? i.ticks(t.tickCount).map(function (l) {
            return { coordinate: i(l) + s, value: l, offset: s };
          })
        : i.domain().map(function (l, h) {
            return {
              coordinate: i(l) + s,
              value: a ? a[l] : l,
              index: h,
              offset: s,
            };
          });
  },
  gs = new WeakMap(),
  li = function (t, r) {
    if (typeof r != "function") return t;
    gs.has(t) || gs.set(t, new WeakMap());
    var n = gs.get(t);
    if (n.has(r)) return n.get(r);
    var i = function () {
      (t.apply(void 0, arguments), r.apply(void 0, arguments));
    };
    return (n.set(r, i), i);
  },
  _j = function (t, r, n) {
    var i = t.scale,
      a = t.type,
      o = t.layout,
      u = t.axisType;
    if (i === "auto")
      return o === "radial" && u === "radiusAxis"
        ? { scale: mn(), realScaleType: "band" }
        : o === "radial" && u === "angleAxis"
          ? { scale: Ri(), realScaleType: "linear" }
          : a === "category" &&
              r &&
              (r.indexOf("LineChart") >= 0 ||
                r.indexOf("AreaChart") >= 0 ||
                (r.indexOf("ComposedChart") >= 0 && !n))
            ? { scale: on(), realScaleType: "point" }
            : a === "category"
              ? { scale: mn(), realScaleType: "band" }
              : { scale: Ri(), realScaleType: "linear" };
    if (Gt(i)) {
      var c = "scale".concat(ba(i));
      return { scale: (Yy[c] || on)(), realScaleType: Yy[c] ? c : "point" };
    }
    return Z(i) ? { scale: i } : { scale: on(), realScaleType: "point" };
  },
  hm = 1e-4,
  Sj = function (t) {
    var r = t.domain();
    if (!(!r || r.length <= 2)) {
      var n = r.length,
        i = t.range(),
        a = Math.min(i[0], i[1]) - hm,
        o = Math.max(i[0], i[1]) + hm,
        u = t(r[0]),
        c = t(r[n - 1]);
      (u < a || u > o || c < a || c > o) && t.domain([r[0], r[n - 1]]);
    }
  },
  Aj = function (t, r) {
    if (!t) return null;
    for (var n = 0, i = t.length; n < i; n++)
      if (t[n].item === r) return t[n].position;
    return null;
  },
  Pj = function (t, r) {
    if (!r || r.length !== 2 || !q(r[0]) || !q(r[1])) return t;
    var n = Math.min(r[0], r[1]),
      i = Math.max(r[0], r[1]),
      a = [t[0], t[1]];
    return (
      (!q(t[0]) || t[0] < n) && (a[0] = n),
      (!q(t[1]) || t[1] > i) && (a[1] = i),
      a[0] > i && (a[0] = i),
      a[1] < n && (a[1] = n),
      a
    );
  },
  Tj = function (t) {
    var r = t.length;
    if (!(r <= 0))
      for (var n = 0, i = t[0].length; n < i; ++n)
        for (var a = 0, o = 0, u = 0; u < r; ++u) {
          var c = Gn(t[u][n][1]) ? t[u][n][0] : t[u][n][1];
          c >= 0
            ? ((t[u][n][0] = a), (t[u][n][1] = a + c), (a = t[u][n][1]))
            : ((t[u][n][0] = o), (t[u][n][1] = o + c), (o = t[u][n][1]));
        }
  },
  Ej = function (t) {
    var r = t.length;
    if (!(r <= 0))
      for (var n = 0, i = t[0].length; n < i; ++n)
        for (var a = 0, o = 0; o < r; ++o) {
          var u = Gn(t[o][n][1]) ? t[o][n][0] : t[o][n][1];
          u >= 0
            ? ((t[o][n][0] = a), (t[o][n][1] = a + u), (a = t[o][n][1]))
            : ((t[o][n][0] = 0), (t[o][n][1] = 0));
        }
  },
  jj = {
    sign: Tj,
    expand: h1,
    none: dr,
    silhouette: p1,
    wiggle: d1,
    positive: Ej,
  },
  Mj = function (t, r, n) {
    var i = r.map(function (u) {
        return u.props.dataKey;
      }),
      a = jj[n],
      o = f1()
        .keys(i)
        .value(function (u, c) {
          return +Fe(u, c, 0);
        })
        .order(il)
        .offset(a);
    return o(t);
  },
  Cj = function (t, r, n, i, a, o) {
    if (!t) return null;
    var u = o ? r.reverse() : r,
      c = {},
      s = u.reduce(function (l, h) {
        var d,
          y =
            (d = h.type) !== null && d !== void 0 && d.defaultProps
              ? pe(pe({}, h.type.defaultProps), h.props)
              : h.props,
          v = y.stackId,
          p = y.hide;
        if (p) return l;
        var b = y[n],
          x = l[b] || { hasStack: !1, stackGroups: {} };
        if (Oe(v)) {
          var w = x.stackGroups[v] || {
            numericAxisId: n,
            cateAxisId: i,
            items: [],
          };
          (w.items.push(h), (x.hasStack = !0), (x.stackGroups[v] = w));
        } else
          x.stackGroups[Kn("_stackId_")] = {
            numericAxisId: n,
            cateAxisId: i,
            items: [h],
          };
        return pe(pe({}, l), {}, pr({}, b, x));
      }, c),
      f = {};
    return Object.keys(s).reduce(function (l, h) {
      var d = s[h];
      if (d.hasStack) {
        var y = {};
        d.stackGroups = Object.keys(d.stackGroups).reduce(function (v, p) {
          var b = d.stackGroups[p];
          return pe(
            pe({}, v),
            {},
            pr({}, p, {
              numericAxisId: n,
              cateAxisId: i,
              items: b.items,
              stackedData: Mj(t, b.items, a),
            }),
          );
        }, y);
      }
      return pe(pe({}, l), {}, pr({}, h, d));
    }, f);
  },
  $j = function (t, r) {
    var n = r.realScaleType,
      i = r.type,
      a = r.tickCount,
      o = r.originalDomain,
      u = r.allowDecimals,
      c = n || r.scale;
    if (c !== "auto" && c !== "linear") return null;
    if (a && i === "number" && o && (o[0] === "auto" || o[1] === "auto")) {
      var s = t.domain();
      if (!s.length) return null;
      var f = WE(s, a, u);
      return (t.domain([Ia(f), $a(f)]), { niceTicks: f });
    }
    if (a && i === "number") {
      var l = t.domain(),
        h = zE(l, a, u);
      return { niceTicks: h };
    }
    return null;
  };
function pm(e) {
  var t = e.axis,
    r = e.ticks,
    n = e.bandSize,
    i = e.entry,
    a = e.index,
    o = e.dataKey;
  if (t.type === "category") {
    if (!t.allowDuplicatedCategory && t.dataKey && !J(i[t.dataKey])) {
      var u = yi(r, "value", i[t.dataKey]);
      if (u) return u.coordinate + n / 2;
    }
    return r[a] ? r[a].coordinate + n / 2 : null;
  }
  var c = Fe(i, J(o) ? t.dataKey : o);
  return J(c) ? null : t.scale(c);
}
var dm = function (t) {
    var r = t.axis,
      n = t.ticks,
      i = t.offset,
      a = t.bandSize,
      o = t.entry,
      u = t.index;
    if (r.type === "category") return n[u] ? n[u].coordinate + i : null;
    var c = Fe(o, r.dataKey, r.domain[u]);
    return J(c) ? null : r.scale(c) - a / 2 + i;
  },
  Ij = function (t) {
    var r = t.numericAxis,
      n = r.scale.domain();
    if (r.type === "number") {
      var i = Math.min(n[0], n[1]),
        a = Math.max(n[0], n[1]);
      return i <= 0 && a >= 0 ? 0 : a < 0 ? a : i;
    }
    return n[0];
  },
  kj = function (t, r) {
    var n,
      i =
        (n = t.type) !== null && n !== void 0 && n.defaultProps
          ? pe(pe({}, t.type.defaultProps), t.props)
          : t.props,
      a = i.stackId;
    if (Oe(a)) {
      var o = r[a];
      if (o) {
        var u = o.items.indexOf(t);
        return u >= 0 ? o.stackedData[u] : null;
      }
    }
    return null;
  },
  Nj = function (t) {
    return t.reduce(
      function (r, n) {
        return [Ia(n.concat([r[0]]).filter(q)), $a(n.concat([r[1]]).filter(q))];
      },
      [1 / 0, -1 / 0],
    );
  },
  fx = function (t, r, n) {
    return Object.keys(t)
      .reduce(
        function (i, a) {
          var o = t[a],
            u = o.stackedData,
            c = u.reduce(
              function (s, f) {
                var l = Nj(f.slice(r, n + 1));
                return [Math.min(s[0], l[0]), Math.max(s[1], l[1])];
              },
              [1 / 0, -1 / 0],
            );
          return [Math.min(c[0], i[0]), Math.max(c[1], i[1])];
        },
        [1 / 0, -1 / 0],
      )
      .map(function (i) {
        return i === 1 / 0 || i === -1 / 0 ? 0 : i;
      });
  },
  vm = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
  ym = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
  jl = function (t, r, n) {
    if (Z(t)) return t(r, n);
    if (!Array.isArray(t)) return r;
    var i = [];
    if (q(t[0])) i[0] = n ? t[0] : Math.min(t[0], r[0]);
    else if (vm.test(t[0])) {
      var a = +vm.exec(t[0])[1];
      i[0] = r[0] - a;
    } else Z(t[0]) ? (i[0] = t[0](r[0])) : (i[0] = r[0]);
    if (q(t[1])) i[1] = n ? t[1] : Math.max(t[1], r[1]);
    else if (ym.test(t[1])) {
      var o = +ym.exec(t[1])[1];
      i[1] = r[1] + o;
    } else Z(t[1]) ? (i[1] = t[1](r[1])) : (i[1] = r[1]);
    return i;
  },
  zi = function (t, r, n) {
    if (t && t.scale && t.scale.bandwidth) {
      var i = t.scale.bandwidth();
      if (!n || i > 0) return i;
    }
    if (t && r && r.length >= 2) {
      for (
        var a = Nf(r, function (l) {
            return l.coordinate;
          }),
          o = 1 / 0,
          u = 1,
          c = a.length;
        u < c;
        u++
      ) {
        var s = a[u],
          f = a[u - 1];
        o = Math.min((s.coordinate || 0) - (f.coordinate || 0), o);
      }
      return o === 1 / 0 ? 0 : o;
    }
    return n ? void 0 : 0;
  },
  mm = function (t, r, n) {
    return !t || !t.length || ka(t, Ge(n, "type.defaultProps.domain")) ? r : t;
  },
  hx = function (t, r) {
    var n = t.type.defaultProps
        ? pe(pe({}, t.type.defaultProps), t.props)
        : t.props,
      i = n.dataKey,
      a = n.name,
      o = n.unit,
      u = n.formatter,
      c = n.tooltipType,
      s = n.chartType,
      f = n.hide;
    return pe(
      pe({}, Q(t, !1)),
      {},
      {
        dataKey: i,
        unit: o,
        formatter: u,
        name: a || i,
        color: uh(t),
        value: Fe(r, i),
        type: c,
        payload: r,
        chartType: s,
        hide: f,
      },
    );
  };
function Pn(e) {
  "@babel/helpers - typeof";
  return (
    (Pn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Pn(e)
  );
}
function gm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function bm(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? gm(Object(r), !0).forEach(function (n) {
          Dj(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : gm(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function Dj(e, t, r) {
  return (
    (t = Rj(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Rj(e) {
  var t = qj(e, "string");
  return Pn(t) == "symbol" ? t : t + "";
}
function qj(e, t) {
  if (Pn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Pn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Hi = Math.PI / 180,
  Lj = function (t) {
    return (t * 180) / Math.PI;
  },
  Te = function (t, r, n, i) {
    return { x: t + Math.cos(-Hi * i) * n, y: r + Math.sin(-Hi * i) * n };
  },
  Bj = function (t, r) {
    var n = t.x,
      i = t.y,
      a = r.x,
      o = r.y;
    return Math.sqrt(Math.pow(n - a, 2) + Math.pow(i - o, 2));
  },
  Fj = function (t, r) {
    var n = t.x,
      i = t.y,
      a = r.cx,
      o = r.cy,
      u = Bj({ x: n, y: i }, { x: a, y: o });
    if (u <= 0) return { radius: u };
    var c = (n - a) / u,
      s = Math.acos(c);
    return (
      i > o && (s = 2 * Math.PI - s),
      { radius: u, angle: Lj(s), angleInRadian: s }
    );
  },
  Uj = function (t) {
    var r = t.startAngle,
      n = t.endAngle,
      i = Math.floor(r / 360),
      a = Math.floor(n / 360),
      o = Math.min(i, a);
    return { startAngle: r - o * 360, endAngle: n - o * 360 };
  },
  Wj = function (t, r) {
    var n = r.startAngle,
      i = r.endAngle,
      a = Math.floor(n / 360),
      o = Math.floor(i / 360),
      u = Math.min(a, o);
    return t + u * 360;
  },
  xm = function (t, r) {
    var n = t.x,
      i = t.y,
      a = Fj({ x: n, y: i }, r),
      o = a.radius,
      u = a.angle,
      c = r.innerRadius,
      s = r.outerRadius;
    if (o < c || o > s) return !1;
    if (o === 0) return !0;
    var f = Uj(r),
      l = f.startAngle,
      h = f.endAngle,
      d = u,
      y;
    if (l <= h) {
      for (; d > h; ) d -= 360;
      for (; d < l; ) d += 360;
      y = d >= l && d <= h;
    } else {
      for (; d > l; ) d -= 360;
      for (; d < h; ) d += 360;
      y = d >= h && d <= l;
    }
    return y ? bm(bm({}, r), {}, { radius: o, angle: Wj(d, r) }) : null;
  };
function Tn(e) {
  "@babel/helpers - typeof";
  return (
    (Tn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Tn(e)
  );
}
var zj = ["offset"];
function Hj(e) {
  return Xj(e) || Vj(e) || Kj(e) || Gj();
}
function Gj() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Kj(e, t) {
  if (e) {
    if (typeof e == "string") return Ml(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return Ml(e, t);
  }
}
function Vj(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function Xj(e) {
  if (Array.isArray(e)) return Ml(e);
}
function Ml(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function Yj(e, t) {
  if (e == null) return {};
  var r = Zj(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function Zj(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function wm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function we(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? wm(Object(r), !0).forEach(function (n) {
          Jj(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : wm(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function Jj(e, t, r) {
  return (
    (t = Qj(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Qj(e) {
  var t = eM(e, "string");
  return Tn(t) == "symbol" ? t : t + "";
}
function eM(e, t) {
  if (Tn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Tn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function En() {
  return (
    (En = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    En.apply(this, arguments)
  );
}
var tM = function (t) {
    var r = t.value,
      n = t.formatter,
      i = J(t.children) ? r : t.children;
    return Z(n) ? n(i) : i;
  },
  rM = function (t, r) {
    var n = rt(r - t),
      i = Math.min(Math.abs(r - t), 360);
    return n * i;
  },
  nM = function (t, r, n) {
    var i = t.position,
      a = t.viewBox,
      o = t.offset,
      u = t.className,
      c = a,
      s = c.cx,
      f = c.cy,
      l = c.innerRadius,
      h = c.outerRadius,
      d = c.startAngle,
      y = c.endAngle,
      v = c.clockWise,
      p = (l + h) / 2,
      b = rM(d, y),
      x = b >= 0 ? 1 : -1,
      w,
      O;
    (i === "insideStart"
      ? ((w = d + x * o), (O = v))
      : i === "insideEnd"
        ? ((w = y - x * o), (O = !v))
        : i === "end" && ((w = y + x * o), (O = v)),
      (O = b <= 0 ? O : !O));
    var m = Te(s, f, p, w),
      g = Te(s, f, p, w + (O ? 1 : -1) * 359),
      _ = "M"
        .concat(m.x, ",")
        .concat(
          m.y,
          `
    A`,
        )
        .concat(p, ",")
        .concat(p, ",0,1,")
        .concat(
          O ? 0 : 1,
          `,
    `,
        )
        .concat(g.x, ",")
        .concat(g.y),
      S = J(t.id) ? Kn("recharts-radial-line-") : t.id;
    return T.createElement(
      "text",
      En({}, n, {
        dominantBaseline: "central",
        className: te("recharts-radial-bar-label", u),
      }),
      T.createElement("defs", null, T.createElement("path", { id: S, d: _ })),
      T.createElement("textPath", { xlinkHref: "#".concat(S) }, r),
    );
  },
  iM = function (t) {
    var r = t.viewBox,
      n = t.offset,
      i = t.position,
      a = r,
      o = a.cx,
      u = a.cy,
      c = a.innerRadius,
      s = a.outerRadius,
      f = a.startAngle,
      l = a.endAngle,
      h = (f + l) / 2;
    if (i === "outside") {
      var d = Te(o, u, s + n, h),
        y = d.x,
        v = d.y;
      return {
        x: y,
        y: v,
        textAnchor: y >= o ? "start" : "end",
        verticalAnchor: "middle",
      };
    }
    if (i === "center")
      return { x: o, y: u, textAnchor: "middle", verticalAnchor: "middle" };
    if (i === "centerTop")
      return { x: o, y: u, textAnchor: "middle", verticalAnchor: "start" };
    if (i === "centerBottom")
      return { x: o, y: u, textAnchor: "middle", verticalAnchor: "end" };
    var p = (c + s) / 2,
      b = Te(o, u, p, h),
      x = b.x,
      w = b.y;
    return { x, y: w, textAnchor: "middle", verticalAnchor: "middle" };
  },
  aM = function (t) {
    var r = t.viewBox,
      n = t.parentViewBox,
      i = t.offset,
      a = t.position,
      o = r,
      u = o.x,
      c = o.y,
      s = o.width,
      f = o.height,
      l = f >= 0 ? 1 : -1,
      h = l * i,
      d = l > 0 ? "end" : "start",
      y = l > 0 ? "start" : "end",
      v = s >= 0 ? 1 : -1,
      p = v * i,
      b = v > 0 ? "end" : "start",
      x = v > 0 ? "start" : "end";
    if (a === "top") {
      var w = {
        x: u + s / 2,
        y: c - l * i,
        textAnchor: "middle",
        verticalAnchor: d,
      };
      return we(we({}, w), n ? { height: Math.max(c - n.y, 0), width: s } : {});
    }
    if (a === "bottom") {
      var O = {
        x: u + s / 2,
        y: c + f + h,
        textAnchor: "middle",
        verticalAnchor: y,
      };
      return we(
        we({}, O),
        n ? { height: Math.max(n.y + n.height - (c + f), 0), width: s } : {},
      );
    }
    if (a === "left") {
      var m = {
        x: u - p,
        y: c + f / 2,
        textAnchor: b,
        verticalAnchor: "middle",
      };
      return we(
        we({}, m),
        n ? { width: Math.max(m.x - n.x, 0), height: f } : {},
      );
    }
    if (a === "right") {
      var g = {
        x: u + s + p,
        y: c + f / 2,
        textAnchor: x,
        verticalAnchor: "middle",
      };
      return we(
        we({}, g),
        n ? { width: Math.max(n.x + n.width - g.x, 0), height: f } : {},
      );
    }
    var _ = n ? { width: s, height: f } : {};
    return a === "insideLeft"
      ? we(
          { x: u + p, y: c + f / 2, textAnchor: x, verticalAnchor: "middle" },
          _,
        )
      : a === "insideRight"
        ? we(
            {
              x: u + s - p,
              y: c + f / 2,
              textAnchor: b,
              verticalAnchor: "middle",
            },
            _,
          )
        : a === "insideTop"
          ? we(
              {
                x: u + s / 2,
                y: c + h,
                textAnchor: "middle",
                verticalAnchor: y,
              },
              _,
            )
          : a === "insideBottom"
            ? we(
                {
                  x: u + s / 2,
                  y: c + f - h,
                  textAnchor: "middle",
                  verticalAnchor: d,
                },
                _,
              )
            : a === "insideTopLeft"
              ? we({ x: u + p, y: c + h, textAnchor: x, verticalAnchor: y }, _)
              : a === "insideTopRight"
                ? we(
                    {
                      x: u + s - p,
                      y: c + h,
                      textAnchor: b,
                      verticalAnchor: y,
                    },
                    _,
                  )
                : a === "insideBottomLeft"
                  ? we(
                      {
                        x: u + p,
                        y: c + f - h,
                        textAnchor: x,
                        verticalAnchor: d,
                      },
                      _,
                    )
                  : a === "insideBottomRight"
                    ? we(
                        {
                          x: u + s - p,
                          y: c + f - h,
                          textAnchor: b,
                          verticalAnchor: d,
                        },
                        _,
                      )
                    : Lr(a) && (q(a.x) || Bt(a.x)) && (q(a.y) || Bt(a.y))
                      ? we(
                          {
                            x: u + Kt(a.x, s),
                            y: c + Kt(a.y, f),
                            textAnchor: "end",
                            verticalAnchor: "end",
                          },
                          _,
                        )
                      : we(
                          {
                            x: u + s / 2,
                            y: c + f / 2,
                            textAnchor: "middle",
                            verticalAnchor: "middle",
                          },
                          _,
                        );
  },
  oM = function (t) {
    return "cx" in t && q(t.cx);
  };
function je(e) {
  var t = e.offset,
    r = t === void 0 ? 5 : t,
    n = Yj(e, zj),
    i = we({ offset: r }, n),
    a = i.viewBox,
    o = i.position,
    u = i.value,
    c = i.children,
    s = i.content,
    f = i.className,
    l = f === void 0 ? "" : f,
    h = i.textBreakAll;
  if (!a || (J(u) && J(c) && !R.isValidElement(s) && !Z(s))) return null;
  if (R.isValidElement(s)) return R.cloneElement(s, i);
  var d;
  if (Z(s)) {
    if (((d = R.createElement(s, i)), R.isValidElement(d))) return d;
  } else d = tM(i);
  var y = oM(a),
    v = Q(i, !0);
  if (y && (o === "insideStart" || o === "insideEnd" || o === "end"))
    return nM(i, d, v);
  var p = y ? iM(i) : aM(i);
  return T.createElement(
    ji,
    En({ className: te("recharts-label", l) }, v, p, { breakAll: h }),
    d,
  );
}
je.displayName = "Label";
var px = function (t) {
    var r = t.cx,
      n = t.cy,
      i = t.angle,
      a = t.startAngle,
      o = t.endAngle,
      u = t.r,
      c = t.radius,
      s = t.innerRadius,
      f = t.outerRadius,
      l = t.x,
      h = t.y,
      d = t.top,
      y = t.left,
      v = t.width,
      p = t.height,
      b = t.clockWise,
      x = t.labelViewBox;
    if (x) return x;
    if (q(v) && q(p)) {
      if (q(l) && q(h)) return { x: l, y: h, width: v, height: p };
      if (q(d) && q(y)) return { x: d, y, width: v, height: p };
    }
    return q(l) && q(h)
      ? { x: l, y: h, width: 0, height: 0 }
      : q(r) && q(n)
        ? {
            cx: r,
            cy: n,
            startAngle: a || i || 0,
            endAngle: o || i || 0,
            innerRadius: s || 0,
            outerRadius: f || c || u || 0,
            clockWise: b,
          }
        : t.viewBox
          ? t.viewBox
          : {};
  },
  uM = function (t, r) {
    return t
      ? t === !0
        ? T.createElement(je, { key: "label-implicit", viewBox: r })
        : Oe(t)
          ? T.createElement(je, { key: "label-implicit", viewBox: r, value: t })
          : R.isValidElement(t)
            ? t.type === je
              ? R.cloneElement(t, { key: "label-implicit", viewBox: r })
              : T.createElement(je, {
                  key: "label-implicit",
                  content: t,
                  viewBox: r,
                })
            : Z(t)
              ? T.createElement(je, {
                  key: "label-implicit",
                  content: t,
                  viewBox: r,
                })
              : Lr(t)
                ? T.createElement(
                    je,
                    En({ viewBox: r }, t, { key: "label-implicit" }),
                  )
                : null
      : null;
  },
  cM = function (t, r) {
    var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
    if (!t || (!t.children && n && !t.label)) return null;
    var i = t.children,
      a = px(t),
      o = Ke(i, je).map(function (c, s) {
        return R.cloneElement(c, { viewBox: r || a, key: "label-".concat(s) });
      });
    if (!n) return o;
    var u = uM(t.label, r || a);
    return [u].concat(Hj(o));
  };
je.parseViewBox = px;
je.renderCallByParent = cM;
var bs, Om;
function sM() {
  if (Om) return bs;
  Om = 1;
  function e(t) {
    var r = t == null ? 0 : t.length;
    return r ? t[r - 1] : void 0;
  }
  return ((bs = e), bs);
}
var lM = sM();
const fM = ce(lM);
function jn(e) {
  "@babel/helpers - typeof";
  return (
    (jn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    jn(e)
  );
}
var hM = ["valueAccessor"],
  pM = ["data", "dataKey", "clockWise", "id", "textBreakAll"];
function dM(e) {
  return gM(e) || mM(e) || yM(e) || vM();
}
function vM() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function yM(e, t) {
  if (e) {
    if (typeof e == "string") return Cl(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return Cl(e, t);
  }
}
function mM(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function gM(e) {
  if (Array.isArray(e)) return Cl(e);
}
function Cl(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function Gi() {
  return (
    (Gi = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Gi.apply(this, arguments)
  );
}
function _m(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Sm(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? _m(Object(r), !0).forEach(function (n) {
          bM(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : _m(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function bM(e, t, r) {
  return (
    (t = xM(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function xM(e) {
  var t = wM(e, "string");
  return jn(t) == "symbol" ? t : t + "";
}
function wM(e, t) {
  if (jn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (jn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Am(e, t) {
  if (e == null) return {};
  var r = OM(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function OM(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var _M = function (t) {
  return Array.isArray(t.value) ? fM(t.value) : t.value;
};
function Et(e) {
  var t = e.valueAccessor,
    r = t === void 0 ? _M : t,
    n = Am(e, hM),
    i = n.data,
    a = n.dataKey,
    o = n.clockWise,
    u = n.id,
    c = n.textBreakAll,
    s = Am(n, pM);
  return !i || !i.length
    ? null
    : T.createElement(
        de,
        { className: "recharts-label-list" },
        i.map(function (f, l) {
          var h = J(a) ? r(f, l) : Fe(f && f.payload, a),
            d = J(u) ? {} : { id: "".concat(u, "-").concat(l) };
          return T.createElement(
            je,
            Gi({}, Q(f, !0), s, d, {
              parentViewBox: f.parentViewBox,
              value: h,
              textBreakAll: c,
              viewBox: je.parseViewBox(
                J(o) ? f : Sm(Sm({}, f), {}, { clockWise: o }),
              ),
              key: "label-".concat(l),
              index: l,
            }),
          );
        }),
      );
}
Et.displayName = "LabelList";
function SM(e, t) {
  return e
    ? e === !0
      ? T.createElement(Et, { key: "labelList-implicit", data: t })
      : T.isValidElement(e) || Z(e)
        ? T.createElement(Et, {
            key: "labelList-implicit",
            data: t,
            content: e,
          })
        : Lr(e)
          ? T.createElement(
              Et,
              Gi({ data: t }, e, { key: "labelList-implicit" }),
            )
          : null
    : null;
}
function AM(e, t) {
  var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  if (!e || (!e.children && r && !e.label)) return null;
  var n = e.children,
    i = Ke(n, Et).map(function (o, u) {
      return R.cloneElement(o, { data: t, key: "labelList-".concat(u) });
    });
  if (!r) return i;
  var a = SM(e.label, t);
  return [a].concat(dM(i));
}
Et.renderCallByParent = AM;
function Mn(e) {
  "@babel/helpers - typeof";
  return (
    (Mn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Mn(e)
  );
}
function $l() {
  return (
    ($l = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    $l.apply(this, arguments)
  );
}
function Pm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Tm(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Pm(Object(r), !0).forEach(function (n) {
          PM(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Pm(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function PM(e, t, r) {
  return (
    (t = TM(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function TM(e) {
  var t = EM(e, "string");
  return Mn(t) == "symbol" ? t : t + "";
}
function EM(e, t) {
  if (Mn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Mn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var jM = function (t, r) {
    var n = rt(r - t),
      i = Math.min(Math.abs(r - t), 359.999);
    return n * i;
  },
  fi = function (t) {
    var r = t.cx,
      n = t.cy,
      i = t.radius,
      a = t.angle,
      o = t.sign,
      u = t.isExternal,
      c = t.cornerRadius,
      s = t.cornerIsExternal,
      f = c * (u ? 1 : -1) + i,
      l = Math.asin(c / f) / Hi,
      h = s ? a : a + o * l,
      d = Te(r, n, f, h),
      y = Te(r, n, i, h),
      v = s ? a - o * l : a,
      p = Te(r, n, f * Math.cos(l * Hi), v);
    return { center: d, circleTangency: y, lineTangency: p, theta: l };
  },
  dx = function (t) {
    var r = t.cx,
      n = t.cy,
      i = t.innerRadius,
      a = t.outerRadius,
      o = t.startAngle,
      u = t.endAngle,
      c = jM(o, u),
      s = o + c,
      f = Te(r, n, a, o),
      l = Te(r, n, a, s),
      h = "M "
        .concat(f.x, ",")
        .concat(
          f.y,
          `
    A `,
        )
        .concat(a, ",")
        .concat(
          a,
          `,0,
    `,
        )
        .concat(+(Math.abs(c) > 180), ",")
        .concat(
          +(o > s),
          `,
    `,
        )
        .concat(l.x, ",")
        .concat(
          l.y,
          `
  `,
        );
    if (i > 0) {
      var d = Te(r, n, i, o),
        y = Te(r, n, i, s);
      h += "L "
        .concat(y.x, ",")
        .concat(
          y.y,
          `
            A `,
        )
        .concat(i, ",")
        .concat(
          i,
          `,0,
            `,
        )
        .concat(+(Math.abs(c) > 180), ",")
        .concat(
          +(o <= s),
          `,
            `,
        )
        .concat(d.x, ",")
        .concat(d.y, " Z");
    } else h += "L ".concat(r, ",").concat(n, " Z");
    return h;
  },
  MM = function (t) {
    var r = t.cx,
      n = t.cy,
      i = t.innerRadius,
      a = t.outerRadius,
      o = t.cornerRadius,
      u = t.forceCornerRadius,
      c = t.cornerIsExternal,
      s = t.startAngle,
      f = t.endAngle,
      l = rt(f - s),
      h = fi({
        cx: r,
        cy: n,
        radius: a,
        angle: s,
        sign: l,
        cornerRadius: o,
        cornerIsExternal: c,
      }),
      d = h.circleTangency,
      y = h.lineTangency,
      v = h.theta,
      p = fi({
        cx: r,
        cy: n,
        radius: a,
        angle: f,
        sign: -l,
        cornerRadius: o,
        cornerIsExternal: c,
      }),
      b = p.circleTangency,
      x = p.lineTangency,
      w = p.theta,
      O = c ? Math.abs(s - f) : Math.abs(s - f) - v - w;
    if (O < 0)
      return u
        ? "M "
            .concat(y.x, ",")
            .concat(
              y.y,
              `
        a`,
            )
            .concat(o, ",")
            .concat(o, ",0,0,1,")
            .concat(
              o * 2,
              `,0
        a`,
            )
            .concat(o, ",")
            .concat(o, ",0,0,1,")
            .concat(
              -o * 2,
              `,0
      `,
            )
        : dx({
            cx: r,
            cy: n,
            innerRadius: i,
            outerRadius: a,
            startAngle: s,
            endAngle: f,
          });
    var m = "M "
      .concat(y.x, ",")
      .concat(
        y.y,
        `
    A`,
      )
      .concat(o, ",")
      .concat(o, ",0,0,")
      .concat(+(l < 0), ",")
      .concat(d.x, ",")
      .concat(
        d.y,
        `
    A`,
      )
      .concat(a, ",")
      .concat(a, ",0,")
      .concat(+(O > 180), ",")
      .concat(+(l < 0), ",")
      .concat(b.x, ",")
      .concat(
        b.y,
        `
    A`,
      )
      .concat(o, ",")
      .concat(o, ",0,0,")
      .concat(+(l < 0), ",")
      .concat(x.x, ",")
      .concat(
        x.y,
        `
  `,
      );
    if (i > 0) {
      var g = fi({
          cx: r,
          cy: n,
          radius: i,
          angle: s,
          sign: l,
          isExternal: !0,
          cornerRadius: o,
          cornerIsExternal: c,
        }),
        _ = g.circleTangency,
        S = g.lineTangency,
        A = g.theta,
        $ = fi({
          cx: r,
          cy: n,
          radius: i,
          angle: f,
          sign: -l,
          isExternal: !0,
          cornerRadius: o,
          cornerIsExternal: c,
        }),
        E = $.circleTangency,
        P = $.lineTangency,
        j = $.theta,
        C = c ? Math.abs(s - f) : Math.abs(s - f) - A - j;
      if (C < 0 && o === 0)
        return "".concat(m, "L").concat(r, ",").concat(n, "Z");
      m += "L"
        .concat(P.x, ",")
        .concat(
          P.y,
          `
      A`,
        )
        .concat(o, ",")
        .concat(o, ",0,0,")
        .concat(+(l < 0), ",")
        .concat(E.x, ",")
        .concat(
          E.y,
          `
      A`,
        )
        .concat(i, ",")
        .concat(i, ",0,")
        .concat(+(C > 180), ",")
        .concat(+(l > 0), ",")
        .concat(_.x, ",")
        .concat(
          _.y,
          `
      A`,
        )
        .concat(o, ",")
        .concat(o, ",0,0,")
        .concat(+(l < 0), ",")
        .concat(S.x, ",")
        .concat(S.y, "Z");
    } else m += "L".concat(r, ",").concat(n, "Z");
    return m;
  },
  CM = {
    cx: 0,
    cy: 0,
    innerRadius: 0,
    outerRadius: 0,
    startAngle: 0,
    endAngle: 0,
    cornerRadius: 0,
    forceCornerRadius: !1,
    cornerIsExternal: !1,
  },
  vx = function (t) {
    var r = Tm(Tm({}, CM), t),
      n = r.cx,
      i = r.cy,
      a = r.innerRadius,
      o = r.outerRadius,
      u = r.cornerRadius,
      c = r.forceCornerRadius,
      s = r.cornerIsExternal,
      f = r.startAngle,
      l = r.endAngle,
      h = r.className;
    if (o < a || f === l) return null;
    var d = te("recharts-sector", h),
      y = o - a,
      v = Kt(u, y, 0, !0),
      p;
    return (
      v > 0 && Math.abs(f - l) < 360
        ? (p = MM({
            cx: n,
            cy: i,
            innerRadius: a,
            outerRadius: o,
            cornerRadius: Math.min(v, y / 2),
            forceCornerRadius: c,
            cornerIsExternal: s,
            startAngle: f,
            endAngle: l,
          }))
        : (p = dx({
            cx: n,
            cy: i,
            innerRadius: a,
            outerRadius: o,
            startAngle: f,
            endAngle: l,
          })),
      T.createElement(
        "path",
        $l({}, Q(r, !0), { className: d, d: p, role: "img" }),
      )
    );
  };
function Cn(e) {
  "@babel/helpers - typeof";
  return (
    (Cn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Cn(e)
  );
}
function Il() {
  return (
    (Il = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Il.apply(this, arguments)
  );
}
function Em(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function jm(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Em(Object(r), !0).forEach(function (n) {
          $M(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Em(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function $M(e, t, r) {
  return (
    (t = IM(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function IM(e) {
  var t = kM(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function kM(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Cn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Mm = {
    curveBasisClosed: e1,
    curveBasisOpen: t1,
    curveBasis: QO,
    curveBumpX: LO,
    curveBumpY: BO,
    curveLinearClosed: r1,
    curveLinear: wa,
    curveMonotoneX: n1,
    curveMonotoneY: i1,
    curveNatural: a1,
    curveStep: o1,
    curveStepAfter: c1,
    curveStepBefore: u1,
  },
  hi = function (t) {
    return t.x === +t.x && t.y === +t.y;
  },
  Zr = function (t) {
    return t.x;
  },
  Jr = function (t) {
    return t.y;
  },
  NM = function (t, r) {
    if (Z(t)) return t;
    var n = "curve".concat(ba(t));
    return (n === "curveMonotone" || n === "curveBump") && r
      ? Mm["".concat(n).concat(r === "vertical" ? "Y" : "X")]
      : Mm[n] || wa;
  },
  DM = function (t) {
    var r = t.type,
      n = r === void 0 ? "linear" : r,
      i = t.points,
      a = i === void 0 ? [] : i,
      o = t.baseLine,
      u = t.layout,
      c = t.connectNulls,
      s = c === void 0 ? !1 : c,
      f = NM(n, u),
      l = s
        ? a.filter(function (v) {
            return hi(v);
          })
        : a,
      h;
    if (Array.isArray(o)) {
      var d = s
          ? o.filter(function (v) {
              return hi(v);
            })
          : o,
        y = l.map(function (v, p) {
          return jm(jm({}, v), {}, { base: d[p] });
        });
      return (
        u === "vertical"
          ? (h = ni()
              .y(Jr)
              .x1(Zr)
              .x0(function (v) {
                return v.base.x;
              }))
          : (h = ni()
              .x(Zr)
              .y1(Jr)
              .y0(function (v) {
                return v.base.y;
              })),
        h.defined(hi).curve(f),
        h(y)
      );
    }
    return (
      u === "vertical" && q(o)
        ? (h = ni().y(Jr).x1(Zr).x0(o))
        : q(o)
          ? (h = ni().x(Zr).y1(Jr).y0(o))
          : (h = xb().x(Zr).y(Jr)),
      h.defined(hi).curve(f),
      h(l)
    );
  },
  kl = function (t) {
    var r = t.className,
      n = t.points,
      i = t.path,
      a = t.pathRef;
    if ((!n || !n.length) && !i) return null;
    var o = n && n.length ? DM(t) : i;
    return R.createElement(
      "path",
      Il({}, Q(t, !1), mi(t), {
        className: te("recharts-curve", r),
        d: o,
        ref: a,
      }),
    );
  },
  xs = { exports: {} },
  ws,
  Cm;
function RM() {
  if (Cm) return ws;
  Cm = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return ((ws = e), ws);
}
var Os, $m;
function qM() {
  if ($m) return Os;
  $m = 1;
  var e = RM();
  function t() {}
  function r() {}
  return (
    (r.resetWarningCache = t),
    (Os = function () {
      function n(o, u, c, s, f, l) {
        if (l !== e) {
          var h = new Error(
            "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types",
          );
          throw ((h.name = "Invariant Violation"), h);
        }
      }
      n.isRequired = n;
      function i() {
        return n;
      }
      var a = {
        array: n,
        bigint: n,
        bool: n,
        func: n,
        number: n,
        object: n,
        string: n,
        symbol: n,
        any: n,
        arrayOf: i,
        element: n,
        elementType: n,
        instanceOf: i,
        node: n,
        objectOf: i,
        oneOf: i,
        oneOfType: i,
        shape: i,
        exact: i,
        checkPropTypes: r,
        resetWarningCache: t,
      };
      return ((a.PropTypes = a), a);
    }),
    Os
  );
}
var Im;
function LM() {
  return (Im || ((Im = 1), (xs.exports = qM()())), xs.exports);
}
var BM = LM();
const ie = ce(BM),
  { getOwnPropertyNames: FM, getOwnPropertySymbols: UM } = Object,
  { hasOwnProperty: WM } = Object.prototype;
function _s(e, t) {
  return function (n, i, a) {
    return e(n, i, a) && t(n, i, a);
  };
}
function pi(e) {
  return function (r, n, i) {
    if (!r || !n || typeof r != "object" || typeof n != "object")
      return e(r, n, i);
    const { cache: a } = i,
      o = a.get(r),
      u = a.get(n);
    if (o && u) return o === n && u === r;
    (a.set(r, n), a.set(n, r));
    const c = e(r, n, i);
    return (a.delete(r), a.delete(n), c);
  };
}
function zM(e) {
  return e != null ? e[Symbol.toStringTag] : void 0;
}
function km(e) {
  return FM(e).concat(UM(e));
}
const HM = Object.hasOwn || ((e, t) => WM.call(e, t));
function er(e, t) {
  return e === t || (!e && !t && e !== e && t !== t);
}
const GM = "__v",
  KM = "__o",
  VM = "_owner",
  { getOwnPropertyDescriptor: Nm, keys: Dm } = Object;
function XM(e, t) {
  return (
    e.byteLength === t.byteLength && Ki(new Uint8Array(e), new Uint8Array(t))
  );
}
function YM(e, t, r) {
  let n = e.length;
  if (t.length !== n) return !1;
  for (; n-- > 0; ) if (!r.equals(e[n], t[n], n, n, e, t, r)) return !1;
  return !0;
}
function ZM(e, t) {
  return (
    e.byteLength === t.byteLength &&
    Ki(
      new Uint8Array(e.buffer, e.byteOffset, e.byteLength),
      new Uint8Array(t.buffer, t.byteOffset, t.byteLength),
    )
  );
}
function JM(e, t) {
  return er(e.getTime(), t.getTime());
}
function QM(e, t) {
  return (
    e.name === t.name &&
    e.message === t.message &&
    e.cause === t.cause &&
    e.stack === t.stack
  );
}
function eC(e, t) {
  return e === t;
}
function Rm(e, t, r) {
  const n = e.size;
  if (n !== t.size) return !1;
  if (!n) return !0;
  const i = new Array(n),
    a = e.entries();
  let o,
    u,
    c = 0;
  for (; (o = a.next()) && !o.done; ) {
    const s = t.entries();
    let f = !1,
      l = 0;
    for (; (u = s.next()) && !u.done; ) {
      if (i[l]) {
        l++;
        continue;
      }
      const h = o.value,
        d = u.value;
      if (
        r.equals(h[0], d[0], c, l, e, t, r) &&
        r.equals(h[1], d[1], h[0], d[0], e, t, r)
      ) {
        f = i[l] = !0;
        break;
      }
      l++;
    }
    if (!f) return !1;
    c++;
  }
  return !0;
}
const tC = er;
function rC(e, t, r) {
  const n = Dm(e);
  let i = n.length;
  if (Dm(t).length !== i) return !1;
  for (; i-- > 0; ) if (!yx(e, t, r, n[i])) return !1;
  return !0;
}
function Qr(e, t, r) {
  const n = km(e);
  let i = n.length;
  if (km(t).length !== i) return !1;
  let a, o, u;
  for (; i-- > 0; )
    if (
      ((a = n[i]),
      !yx(e, t, r, a) ||
        ((o = Nm(e, a)),
        (u = Nm(t, a)),
        (o || u) &&
          (!o ||
            !u ||
            o.configurable !== u.configurable ||
            o.enumerable !== u.enumerable ||
            o.writable !== u.writable)))
    )
      return !1;
  return !0;
}
function nC(e, t) {
  return er(e.valueOf(), t.valueOf());
}
function iC(e, t) {
  return e.source === t.source && e.flags === t.flags;
}
function qm(e, t, r) {
  const n = e.size;
  if (n !== t.size) return !1;
  if (!n) return !0;
  const i = new Array(n),
    a = e.values();
  let o, u;
  for (; (o = a.next()) && !o.done; ) {
    const c = t.values();
    let s = !1,
      f = 0;
    for (; (u = c.next()) && !u.done; ) {
      if (!i[f] && r.equals(o.value, u.value, o.value, u.value, e, t, r)) {
        s = i[f] = !0;
        break;
      }
      f++;
    }
    if (!s) return !1;
  }
  return !0;
}
function Ki(e, t) {
  let r = e.byteLength;
  if (t.byteLength !== r || e.byteOffset !== t.byteOffset) return !1;
  for (; r-- > 0; ) if (e[r] !== t[r]) return !1;
  return !0;
}
function aC(e, t) {
  return (
    e.hostname === t.hostname &&
    e.pathname === t.pathname &&
    e.protocol === t.protocol &&
    e.port === t.port &&
    e.hash === t.hash &&
    e.username === t.username &&
    e.password === t.password
  );
}
function yx(e, t, r, n) {
  return (n === VM || n === KM || n === GM) && (e.$$typeof || t.$$typeof)
    ? !0
    : HM(t, n) && r.equals(e[n], t[n], n, n, e, t, r);
}
const oC = "[object ArrayBuffer]",
  uC = "[object Arguments]",
  cC = "[object Boolean]",
  sC = "[object DataView]",
  lC = "[object Date]",
  fC = "[object Error]",
  hC = "[object Map]",
  pC = "[object Number]",
  dC = "[object Object]",
  vC = "[object RegExp]",
  yC = "[object Set]",
  mC = "[object String]",
  gC = {
    "[object Int8Array]": !0,
    "[object Uint8Array]": !0,
    "[object Uint8ClampedArray]": !0,
    "[object Int16Array]": !0,
    "[object Uint16Array]": !0,
    "[object Int32Array]": !0,
    "[object Uint32Array]": !0,
    "[object Float16Array]": !0,
    "[object Float32Array]": !0,
    "[object Float64Array]": !0,
    "[object BigInt64Array]": !0,
    "[object BigUint64Array]": !0,
  },
  bC = "[object URL]",
  xC = Object.prototype.toString;
function wC({
  areArrayBuffersEqual: e,
  areArraysEqual: t,
  areDataViewsEqual: r,
  areDatesEqual: n,
  areErrorsEqual: i,
  areFunctionsEqual: a,
  areMapsEqual: o,
  areNumbersEqual: u,
  areObjectsEqual: c,
  arePrimitiveWrappersEqual: s,
  areRegExpsEqual: f,
  areSetsEqual: l,
  areTypedArraysEqual: h,
  areUrlsEqual: d,
  unknownTagComparators: y,
}) {
  return function (p, b, x) {
    if (p === b) return !0;
    if (p == null || b == null) return !1;
    const w = typeof p;
    if (w !== typeof b) return !1;
    if (w !== "object")
      return w === "number" ? u(p, b, x) : w === "function" ? a(p, b, x) : !1;
    const O = p.constructor;
    if (O !== b.constructor) return !1;
    if (O === Object) return c(p, b, x);
    if (Array.isArray(p)) return t(p, b, x);
    if (O === Date) return n(p, b, x);
    if (O === RegExp) return f(p, b, x);
    if (O === Map) return o(p, b, x);
    if (O === Set) return l(p, b, x);
    const m = xC.call(p);
    if (m === lC) return n(p, b, x);
    if (m === vC) return f(p, b, x);
    if (m === hC) return o(p, b, x);
    if (m === yC) return l(p, b, x);
    if (m === dC)
      return (
        typeof p.then != "function" && typeof b.then != "function" && c(p, b, x)
      );
    if (m === bC) return d(p, b, x);
    if (m === fC) return i(p, b, x);
    if (m === uC) return c(p, b, x);
    if (gC[m]) return h(p, b, x);
    if (m === oC) return e(p, b, x);
    if (m === sC) return r(p, b, x);
    if (m === cC || m === pC || m === mC) return s(p, b, x);
    if (y) {
      let g = y[m];
      if (!g) {
        const _ = zM(p);
        _ && (g = y[_]);
      }
      if (g) return g(p, b, x);
    }
    return !1;
  };
}
function OC({ circular: e, createCustomConfig: t, strict: r }) {
  let n = {
    areArrayBuffersEqual: XM,
    areArraysEqual: r ? Qr : YM,
    areDataViewsEqual: ZM,
    areDatesEqual: JM,
    areErrorsEqual: QM,
    areFunctionsEqual: eC,
    areMapsEqual: r ? _s(Rm, Qr) : Rm,
    areNumbersEqual: tC,
    areObjectsEqual: r ? Qr : rC,
    arePrimitiveWrappersEqual: nC,
    areRegExpsEqual: iC,
    areSetsEqual: r ? _s(qm, Qr) : qm,
    areTypedArraysEqual: r ? _s(Ki, Qr) : Ki,
    areUrlsEqual: aC,
    unknownTagComparators: void 0,
  };
  if ((t && (n = Object.assign({}, n, t(n))), e)) {
    const i = pi(n.areArraysEqual),
      a = pi(n.areMapsEqual),
      o = pi(n.areObjectsEqual),
      u = pi(n.areSetsEqual);
    n = Object.assign({}, n, {
      areArraysEqual: i,
      areMapsEqual: a,
      areObjectsEqual: o,
      areSetsEqual: u,
    });
  }
  return n;
}
function _C(e) {
  return function (t, r, n, i, a, o, u) {
    return e(t, r, u);
  };
}
function SC({
  circular: e,
  comparator: t,
  createState: r,
  equals: n,
  strict: i,
}) {
  if (r)
    return function (u, c) {
      const { cache: s = e ? new WeakMap() : void 0, meta: f } = r();
      return t(u, c, { cache: s, equals: n, meta: f, strict: i });
    };
  if (e)
    return function (u, c) {
      return t(u, c, {
        cache: new WeakMap(),
        equals: n,
        meta: void 0,
        strict: i,
      });
    };
  const a = { cache: void 0, equals: n, meta: void 0, strict: i };
  return function (u, c) {
    return t(u, c, a);
  };
}
const AC = It();
It({ strict: !0 });
It({ circular: !0 });
It({ circular: !0, strict: !0 });
It({ createInternalComparator: () => er });
It({ strict: !0, createInternalComparator: () => er });
It({ circular: !0, createInternalComparator: () => er });
It({ circular: !0, createInternalComparator: () => er, strict: !0 });
function It(e = {}) {
  const {
      circular: t = !1,
      createInternalComparator: r,
      createState: n,
      strict: i = !1,
    } = e,
    a = OC(e),
    o = wC(a),
    u = r ? r(o) : _C(o);
  return SC({
    circular: t,
    comparator: o,
    createState: n,
    equals: u,
    strict: i,
  });
}
function PC(e) {
  typeof requestAnimationFrame < "u" && requestAnimationFrame(e);
}
function Lm(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
    r = -1,
    n = function i(a) {
      (r < 0 && (r = a), a - r > t ? (e(a), (r = -1)) : PC(i));
    };
  requestAnimationFrame(n);
}
function Nl(e) {
  "@babel/helpers - typeof";
  return (
    (Nl =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Nl(e)
  );
}
function TC(e) {
  return CC(e) || MC(e) || jC(e) || EC();
}
function EC() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function jC(e, t) {
  if (e) {
    if (typeof e == "string") return Bm(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return Bm(e, t);
  }
}
function Bm(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function MC(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function CC(e) {
  if (Array.isArray(e)) return e;
}
function $C() {
  var e = {},
    t = function () {
      return null;
    },
    r = !1,
    n = function i(a) {
      if (!r) {
        if (Array.isArray(a)) {
          if (!a.length) return;
          var o = a,
            u = TC(o),
            c = u[0],
            s = u.slice(1);
          if (typeof c == "number") {
            Lm(i.bind(null, s), c);
            return;
          }
          (i(c), Lm(i.bind(null, s)));
          return;
        }
        (Nl(a) === "object" && ((e = a), t(e)), typeof a == "function" && a());
      }
    };
  return {
    stop: function () {
      r = !0;
    },
    start: function (a) {
      ((r = !1), n(a));
    },
    subscribe: function (a) {
      return (
        (t = a),
        function () {
          t = function () {
            return null;
          };
        }
      );
    },
  };
}
function $n(e) {
  "@babel/helpers - typeof";
  return (
    ($n =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    $n(e)
  );
}
function Fm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Um(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Fm(Object(r), !0).forEach(function (n) {
          mx(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Fm(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function mx(e, t, r) {
  return (
    (t = IC(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function IC(e) {
  var t = kC(e, "string");
  return $n(t) === "symbol" ? t : String(t);
}
function kC(e, t) {
  if ($n(e) !== "object" || e === null) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if ($n(n) !== "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var NC = function (t, r) {
    return [Object.keys(t), Object.keys(r)].reduce(function (n, i) {
      return n.filter(function (a) {
        return i.includes(a);
      });
    });
  },
  DC = function (t) {
    return t;
  },
  RC = function (t) {
    return t.replace(/([A-Z])/g, function (r) {
      return "-".concat(r.toLowerCase());
    });
  },
  cn = function (t, r) {
    return Object.keys(r).reduce(function (n, i) {
      return Um(Um({}, n), {}, mx({}, i, t(i, r[i])));
    }, {});
  },
  Wm = function (t, r, n) {
    return t
      .map(function (i) {
        return "".concat(RC(i), " ").concat(r, "ms ").concat(n);
      })
      .join(",");
  };
function qC(e, t) {
  return FC(e) || BC(e, t) || gx(e, t) || LC();
}
function LC() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function BC(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      i,
      a,
      o,
      u = [],
      c = !0,
      s = !1;
    try {
      if (((a = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t);
          c = !0
        );
    } catch (f) {
      ((s = !0), (i = f));
    } finally {
      try {
        if (!c && r.return != null && ((o = r.return()), Object(o) !== o))
          return;
      } finally {
        if (s) throw i;
      }
    }
    return u;
  }
}
function FC(e) {
  if (Array.isArray(e)) return e;
}
function UC(e) {
  return HC(e) || zC(e) || gx(e) || WC();
}
function WC() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function gx(e, t) {
  if (e) {
    if (typeof e == "string") return Dl(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return Dl(e, t);
  }
}
function zC(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function HC(e) {
  if (Array.isArray(e)) return Dl(e);
}
function Dl(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
var Vi = 1e-4,
  bx = function (t, r) {
    return [0, 3 * t, 3 * r - 6 * t, 3 * t - 3 * r + 1];
  },
  xx = function (t, r) {
    return t
      .map(function (n, i) {
        return n * Math.pow(r, i);
      })
      .reduce(function (n, i) {
        return n + i;
      });
  },
  zm = function (t, r) {
    return function (n) {
      var i = bx(t, r);
      return xx(i, n);
    };
  },
  GC = function (t, r) {
    return function (n) {
      var i = bx(t, r),
        a = [].concat(
          UC(
            i
              .map(function (o, u) {
                return o * u;
              })
              .slice(1),
          ),
          [0],
        );
      return xx(a, n);
    };
  },
  Hm = function () {
    for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
      r[n] = arguments[n];
    var i = r[0],
      a = r[1],
      o = r[2],
      u = r[3];
    if (r.length === 1)
      switch (r[0]) {
        case "linear":
          ((i = 0), (a = 0), (o = 1), (u = 1));
          break;
        case "ease":
          ((i = 0.25), (a = 0.1), (o = 0.25), (u = 1));
          break;
        case "ease-in":
          ((i = 0.42), (a = 0), (o = 1), (u = 1));
          break;
        case "ease-out":
          ((i = 0.42), (a = 0), (o = 0.58), (u = 1));
          break;
        case "ease-in-out":
          ((i = 0), (a = 0), (o = 0.58), (u = 1));
          break;
        default: {
          var c = r[0].split("(");
          if (
            c[0] === "cubic-bezier" &&
            c[1].split(")")[0].split(",").length === 4
          ) {
            var s = c[1]
                .split(")")[0]
                .split(",")
                .map(function (p) {
                  return parseFloat(p);
                }),
              f = qC(s, 4);
            ((i = f[0]), (a = f[1]), (o = f[2]), (u = f[3]));
          }
        }
      }
    var l = zm(i, o),
      h = zm(a, u),
      d = GC(i, o),
      y = function (b) {
        return b > 1 ? 1 : b < 0 ? 0 : b;
      },
      v = function (b) {
        for (var x = b > 1 ? 1 : b, w = x, O = 0; O < 8; ++O) {
          var m = l(w) - x,
            g = d(w);
          if (Math.abs(m - x) < Vi || g < Vi) return h(w);
          w = y(w - m / g);
        }
        return h(w);
      };
    return ((v.isStepper = !1), v);
  },
  KC = function () {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
      r = t.stiff,
      n = r === void 0 ? 100 : r,
      i = t.damping,
      a = i === void 0 ? 8 : i,
      o = t.dt,
      u = o === void 0 ? 17 : o,
      c = function (f, l, h) {
        var d = -(f - l) * n,
          y = h * a,
          v = h + ((d - y) * u) / 1e3,
          p = (h * u) / 1e3 + f;
        return Math.abs(p - l) < Vi && Math.abs(v) < Vi ? [l, 0] : [p, v];
      };
    return ((c.isStepper = !0), (c.dt = u), c);
  },
  VC = function () {
    for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
      r[n] = arguments[n];
    var i = r[0];
    if (typeof i == "string")
      switch (i) {
        case "ease":
        case "ease-in-out":
        case "ease-out":
        case "ease-in":
        case "linear":
          return Hm(i);
        case "spring":
          return KC();
        default:
          if (i.split("(")[0] === "cubic-bezier") return Hm(i);
      }
    return typeof i == "function" ? i : null;
  };
function In(e) {
  "@babel/helpers - typeof";
  return (
    (In =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    In(e)
  );
}
function Gm(e) {
  return ZC(e) || YC(e) || wx(e) || XC();
}
function XC() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function YC(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function ZC(e) {
  if (Array.isArray(e)) return ql(e);
}
function Km(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Pe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Km(Object(r), !0).forEach(function (n) {
          Rl(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Km(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function Rl(e, t, r) {
  return (
    (t = JC(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function JC(e) {
  var t = QC(e, "string");
  return In(t) === "symbol" ? t : String(t);
}
function QC(e, t) {
  if (In(e) !== "object" || e === null) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (In(n) !== "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function e$(e, t) {
  return n$(e) || r$(e, t) || wx(e, t) || t$();
}
function t$() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function wx(e, t) {
  if (e) {
    if (typeof e == "string") return ql(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return ql(e, t);
  }
}
function ql(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function r$(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      i,
      a,
      o,
      u = [],
      c = !0,
      s = !1;
    try {
      if (((a = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t);
          c = !0
        );
    } catch (f) {
      ((s = !0), (i = f));
    } finally {
      try {
        if (!c && r.return != null && ((o = r.return()), Object(o) !== o))
          return;
      } finally {
        if (s) throw i;
      }
    }
    return u;
  }
}
function n$(e) {
  if (Array.isArray(e)) return e;
}
var Xi = function (t, r, n) {
    return t + (r - t) * n;
  },
  Ll = function (t) {
    var r = t.from,
      n = t.to;
    return r !== n;
  },
  i$ = function e(t, r, n) {
    var i = cn(function (a, o) {
      if (Ll(o)) {
        var u = t(o.from, o.to, o.velocity),
          c = e$(u, 2),
          s = c[0],
          f = c[1];
        return Pe(Pe({}, o), {}, { from: s, velocity: f });
      }
      return o;
    }, r);
    return n < 1
      ? cn(function (a, o) {
          return Ll(o)
            ? Pe(
                Pe({}, o),
                {},
                {
                  velocity: Xi(o.velocity, i[a].velocity, n),
                  from: Xi(o.from, i[a].from, n),
                },
              )
            : o;
        }, r)
      : e(t, i, n - 1);
  };
const a$ = function (e, t, r, n, i) {
  var a = NC(e, t),
    o = a.reduce(function (p, b) {
      return Pe(Pe({}, p), {}, Rl({}, b, [e[b], t[b]]));
    }, {}),
    u = a.reduce(function (p, b) {
      return Pe(
        Pe({}, p),
        {},
        Rl({}, b, { from: e[b], velocity: 0, to: t[b] }),
      );
    }, {}),
    c = -1,
    s,
    f,
    l = function () {
      return null;
    },
    h = function () {
      return cn(function (b, x) {
        return x.from;
      }, u);
    },
    d = function () {
      return !Object.values(u).filter(Ll).length;
    },
    y = function (b) {
      s || (s = b);
      var x = b - s,
        w = x / r.dt;
      ((u = i$(r, u, w)),
        i(Pe(Pe(Pe({}, e), t), h())),
        (s = b),
        d() || (c = requestAnimationFrame(l)));
    },
    v = function (b) {
      f || (f = b);
      var x = (b - f) / n,
        w = cn(function (m, g) {
          return Xi.apply(void 0, Gm(g).concat([r(x)]));
        }, o);
      if ((i(Pe(Pe(Pe({}, e), t), w)), x < 1)) c = requestAnimationFrame(l);
      else {
        var O = cn(function (m, g) {
          return Xi.apply(void 0, Gm(g).concat([r(1)]));
        }, o);
        i(Pe(Pe(Pe({}, e), t), O));
      }
    };
  return (
    (l = r.isStepper ? y : v),
    function () {
      return (
        requestAnimationFrame(l),
        function () {
          cancelAnimationFrame(c);
        }
      );
    }
  );
};
function _r(e) {
  "@babel/helpers - typeof";
  return (
    (_r =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    _r(e)
  );
}
var o$ = [
  "children",
  "begin",
  "duration",
  "attributeName",
  "easing",
  "isActive",
  "steps",
  "from",
  "to",
  "canBegin",
  "onAnimationEnd",
  "shouldReAnimate",
  "onAnimationReStart",
];
function u$(e, t) {
  if (e == null) return {};
  var r = c$(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function c$(e, t) {
  if (e == null) return {};
  var r = {},
    n = Object.keys(e),
    i,
    a;
  for (a = 0; a < n.length; a++)
    ((i = n[a]), !(t.indexOf(i) >= 0) && (r[i] = e[i]));
  return r;
}
function Ss(e) {
  return h$(e) || f$(e) || l$(e) || s$();
}
function s$() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function l$(e, t) {
  if (e) {
    if (typeof e == "string") return Bl(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return Bl(e, t);
  }
}
function f$(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function h$(e) {
  if (Array.isArray(e)) return Bl(e);
}
function Bl(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function Vm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Ye(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Vm(Object(r), !0).forEach(function (n) {
          nn(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Vm(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function nn(e, t, r) {
  return (
    (t = Ox(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function p$(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function d$(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, Ox(n.key), n));
  }
}
function v$(e, t, r) {
  return (
    t && d$(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function Ox(e) {
  var t = y$(e, "string");
  return _r(t) === "symbol" ? t : String(t);
}
function y$(e, t) {
  if (_r(e) !== "object" || e === null) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (_r(n) !== "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function m$(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Fl(e, t));
}
function Fl(e, t) {
  return (
    (Fl = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    Fl(e, t)
  );
}
function g$(e) {
  var t = b$();
  return function () {
    var n = Yi(e),
      i;
    if (t) {
      var a = Yi(this).constructor;
      i = Reflect.construct(n, arguments, a);
    } else i = n.apply(this, arguments);
    return Ul(this, i);
  };
}
function Ul(e, t) {
  if (t && (_r(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return Wl(e);
}
function Wl(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function b$() {
  if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham)
    return !1;
  if (typeof Proxy == "function") return !0;
  try {
    return (
      Boolean.prototype.valueOf.call(
        Reflect.construct(Boolean, [], function () {}),
      ),
      !0
    );
  } catch {
    return !1;
  }
}
function Yi(e) {
  return (
    (Yi = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    Yi(e)
  );
}
var bt = (function (e) {
  m$(r, e);
  var t = g$(r);
  function r(n, i) {
    var a;
    (p$(this, r), (a = t.call(this, n, i)));
    var o = a.props,
      u = o.isActive,
      c = o.attributeName,
      s = o.from,
      f = o.to,
      l = o.steps,
      h = o.children,
      d = o.duration;
    if (
      ((a.handleStyleChange = a.handleStyleChange.bind(Wl(a))),
      (a.changeStyle = a.changeStyle.bind(Wl(a))),
      !u || d <= 0)
    )
      return (
        (a.state = { style: {} }),
        typeof h == "function" && (a.state = { style: f }),
        Ul(a)
      );
    if (l && l.length) a.state = { style: l[0].style };
    else if (s) {
      if (typeof h == "function") return ((a.state = { style: s }), Ul(a));
      a.state = { style: c ? nn({}, c, s) : s };
    } else a.state = { style: {} };
    return a;
  }
  return (
    v$(r, [
      {
        key: "componentDidMount",
        value: function () {
          var i = this.props,
            a = i.isActive,
            o = i.canBegin;
          ((this.mounted = !0), !(!a || !o) && this.runAnimation(this.props));
        },
      },
      {
        key: "componentDidUpdate",
        value: function (i) {
          var a = this.props,
            o = a.isActive,
            u = a.canBegin,
            c = a.attributeName,
            s = a.shouldReAnimate,
            f = a.to,
            l = a.from,
            h = this.state.style;
          if (u) {
            if (!o) {
              var d = { style: c ? nn({}, c, f) : f };
              this.state &&
                h &&
                ((c && h[c] !== f) || (!c && h !== f)) &&
                this.setState(d);
              return;
            }
            if (!(AC(i.to, f) && i.canBegin && i.isActive)) {
              var y = !i.canBegin || !i.isActive;
              (this.manager && this.manager.stop(),
                this.stopJSAnimation && this.stopJSAnimation());
              var v = y || s ? l : i.to;
              if (this.state && h) {
                var p = { style: c ? nn({}, c, v) : v };
                ((c && h[c] !== v) || (!c && h !== v)) && this.setState(p);
              }
              this.runAnimation(
                Ye(Ye({}, this.props), {}, { from: v, begin: 0 }),
              );
            }
          }
        },
      },
      {
        key: "componentWillUnmount",
        value: function () {
          this.mounted = !1;
          var i = this.props.onAnimationEnd;
          (this.unSubscribe && this.unSubscribe(),
            this.manager && (this.manager.stop(), (this.manager = null)),
            this.stopJSAnimation && this.stopJSAnimation(),
            i && i());
        },
      },
      {
        key: "handleStyleChange",
        value: function (i) {
          this.changeStyle(i);
        },
      },
      {
        key: "changeStyle",
        value: function (i) {
          this.mounted && this.setState({ style: i });
        },
      },
      {
        key: "runJSAnimation",
        value: function (i) {
          var a = this,
            o = i.from,
            u = i.to,
            c = i.duration,
            s = i.easing,
            f = i.begin,
            l = i.onAnimationEnd,
            h = i.onAnimationStart,
            d = a$(o, u, VC(s), c, this.changeStyle),
            y = function () {
              a.stopJSAnimation = d();
            };
          this.manager.start([h, f, y, c, l]);
        },
      },
      {
        key: "runStepAnimation",
        value: function (i) {
          var a = this,
            o = i.steps,
            u = i.begin,
            c = i.onAnimationStart,
            s = o[0],
            f = s.style,
            l = s.duration,
            h = l === void 0 ? 0 : l,
            d = function (v, p, b) {
              if (b === 0) return v;
              var x = p.duration,
                w = p.easing,
                O = w === void 0 ? "ease" : w,
                m = p.style,
                g = p.properties,
                _ = p.onAnimationEnd,
                S = b > 0 ? o[b - 1] : p,
                A = g || Object.keys(m);
              if (typeof O == "function" || O === "spring")
                return [].concat(Ss(v), [
                  a.runJSAnimation.bind(a, {
                    from: S.style,
                    to: m,
                    duration: x,
                    easing: O,
                  }),
                  x,
                ]);
              var $ = Wm(A, x, O),
                E = Ye(Ye(Ye({}, S.style), m), {}, { transition: $ });
              return [].concat(Ss(v), [E, x, _]).filter(DC);
            };
          return this.manager.start(
            [c].concat(Ss(o.reduce(d, [f, Math.max(h, u)])), [
              i.onAnimationEnd,
            ]),
          );
        },
      },
      {
        key: "runAnimation",
        value: function (i) {
          this.manager || (this.manager = $C());
          var a = i.begin,
            o = i.duration,
            u = i.attributeName,
            c = i.to,
            s = i.easing,
            f = i.onAnimationStart,
            l = i.onAnimationEnd,
            h = i.steps,
            d = i.children,
            y = this.manager;
          if (
            ((this.unSubscribe = y.subscribe(this.handleStyleChange)),
            typeof s == "function" || typeof d == "function" || s === "spring")
          ) {
            this.runJSAnimation(i);
            return;
          }
          if (h.length > 1) {
            this.runStepAnimation(i);
            return;
          }
          var v = u ? nn({}, u, c) : c,
            p = Wm(Object.keys(v), o, s);
          y.start([f, a, Ye(Ye({}, v), {}, { transition: p }), o, l]);
        },
      },
      {
        key: "render",
        value: function () {
          var i = this.props,
            a = i.children;
          i.begin;
          var o = i.duration;
          (i.attributeName, i.easing);
          var u = i.isActive;
          (i.steps,
            i.from,
            i.to,
            i.canBegin,
            i.onAnimationEnd,
            i.shouldReAnimate,
            i.onAnimationReStart);
          var c = u$(i, o$),
            s = R.Children.count(a),
            f = this.state.style;
          if (typeof a == "function") return a(f);
          if (!u || s === 0 || o <= 0) return a;
          var l = function (d) {
            var y = d.props,
              v = y.style,
              p = v === void 0 ? {} : v,
              b = y.className,
              x = R.cloneElement(
                d,
                Ye(Ye({}, c), {}, { style: Ye(Ye({}, p), f), className: b }),
              );
            return x;
          };
          return s === 1
            ? l(R.Children.only(a))
            : T.createElement(
                "div",
                null,
                R.Children.map(a, function (h) {
                  return l(h);
                }),
              );
        },
      },
    ]),
    r
  );
})(R.PureComponent);
bt.displayName = "Animate";
bt.defaultProps = {
  begin: 0,
  duration: 1e3,
  from: "",
  to: "",
  attributeName: "",
  easing: "ease",
  isActive: !0,
  canBegin: !0,
  steps: [],
  onAnimationEnd: function () {},
  onAnimationStart: function () {},
};
bt.propTypes = {
  from: ie.oneOfType([ie.object, ie.string]),
  to: ie.oneOfType([ie.object, ie.string]),
  attributeName: ie.string,
  duration: ie.number,
  begin: ie.number,
  easing: ie.oneOfType([ie.string, ie.func]),
  steps: ie.arrayOf(
    ie.shape({
      duration: ie.number.isRequired,
      style: ie.object.isRequired,
      easing: ie.oneOfType([
        ie.oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]),
        ie.func,
      ]),
      properties: ie.arrayOf("string"),
      onAnimationEnd: ie.func,
    }),
  ),
  children: ie.oneOfType([ie.node, ie.func]),
  isActive: ie.bool,
  canBegin: ie.bool,
  onAnimationEnd: ie.func,
  shouldReAnimate: ie.bool,
  onAnimationStart: ie.func,
  onAnimationReStart: ie.func,
};
function kn(e) {
  "@babel/helpers - typeof";
  return (
    (kn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    kn(e)
  );
}
function Zi() {
  return (
    (Zi = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Zi.apply(this, arguments)
  );
}
function x$(e, t) {
  return S$(e) || _$(e, t) || O$(e, t) || w$();
}
function w$() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function O$(e, t) {
  if (e) {
    if (typeof e == "string") return Xm(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return Xm(e, t);
  }
}
function Xm(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function _$(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      i,
      a,
      o,
      u = [],
      c = !0,
      s = !1;
    try {
      if (((a = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t);
          c = !0
        );
    } catch (f) {
      ((s = !0), (i = f));
    } finally {
      try {
        if (!c && r.return != null && ((o = r.return()), Object(o) !== o))
          return;
      } finally {
        if (s) throw i;
      }
    }
    return u;
  }
}
function S$(e) {
  if (Array.isArray(e)) return e;
}
function Ym(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Zm(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Ym(Object(r), !0).forEach(function (n) {
          A$(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Ym(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function A$(e, t, r) {
  return (
    (t = P$(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function P$(e) {
  var t = T$(e, "string");
  return kn(t) == "symbol" ? t : t + "";
}
function T$(e, t) {
  if (kn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (kn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Jm = function (t, r, n, i, a) {
    var o = Math.min(Math.abs(n) / 2, Math.abs(i) / 2),
      u = i >= 0 ? 1 : -1,
      c = n >= 0 ? 1 : -1,
      s = (i >= 0 && n >= 0) || (i < 0 && n < 0) ? 1 : 0,
      f;
    if (o > 0 && a instanceof Array) {
      for (var l = [0, 0, 0, 0], h = 0, d = 4; h < d; h++)
        l[h] = a[h] > o ? o : a[h];
      ((f = "M".concat(t, ",").concat(r + u * l[0])),
        l[0] > 0 &&
          (f += "A "
            .concat(l[0], ",")
            .concat(l[0], ",0,0,")
            .concat(s, ",")
            .concat(t + c * l[0], ",")
            .concat(r)),
        (f += "L ".concat(t + n - c * l[1], ",").concat(r)),
        l[1] > 0 &&
          (f += "A "
            .concat(l[1], ",")
            .concat(l[1], ",0,0,")
            .concat(
              s,
              `,
        `,
            )
            .concat(t + n, ",")
            .concat(r + u * l[1])),
        (f += "L ".concat(t + n, ",").concat(r + i - u * l[2])),
        l[2] > 0 &&
          (f += "A "
            .concat(l[2], ",")
            .concat(l[2], ",0,0,")
            .concat(
              s,
              `,
        `,
            )
            .concat(t + n - c * l[2], ",")
            .concat(r + i)),
        (f += "L ".concat(t + c * l[3], ",").concat(r + i)),
        l[3] > 0 &&
          (f += "A "
            .concat(l[3], ",")
            .concat(l[3], ",0,0,")
            .concat(
              s,
              `,
        `,
            )
            .concat(t, ",")
            .concat(r + i - u * l[3])),
        (f += "Z"));
    } else if (o > 0 && a === +a && a > 0) {
      var y = Math.min(o, a);
      f = "M "
        .concat(t, ",")
        .concat(
          r + u * y,
          `
            A `,
        )
        .concat(y, ",")
        .concat(y, ",0,0,")
        .concat(s, ",")
        .concat(t + c * y, ",")
        .concat(
          r,
          `
            L `,
        )
        .concat(t + n - c * y, ",")
        .concat(
          r,
          `
            A `,
        )
        .concat(y, ",")
        .concat(y, ",0,0,")
        .concat(s, ",")
        .concat(t + n, ",")
        .concat(
          r + u * y,
          `
            L `,
        )
        .concat(t + n, ",")
        .concat(
          r + i - u * y,
          `
            A `,
        )
        .concat(y, ",")
        .concat(y, ",0,0,")
        .concat(s, ",")
        .concat(t + n - c * y, ",")
        .concat(
          r + i,
          `
            L `,
        )
        .concat(t + c * y, ",")
        .concat(
          r + i,
          `
            A `,
        )
        .concat(y, ",")
        .concat(y, ",0,0,")
        .concat(s, ",")
        .concat(t, ",")
        .concat(r + i - u * y, " Z");
    } else
      f = "M "
        .concat(t, ",")
        .concat(r, " h ")
        .concat(n, " v ")
        .concat(i, " h ")
        .concat(-n, " Z");
    return f;
  },
  E$ = function (t, r) {
    if (!t || !r) return !1;
    var n = t.x,
      i = t.y,
      a = r.x,
      o = r.y,
      u = r.width,
      c = r.height;
    if (Math.abs(u) > 0 && Math.abs(c) > 0) {
      var s = Math.min(a, a + u),
        f = Math.max(a, a + u),
        l = Math.min(o, o + c),
        h = Math.max(o, o + c);
      return n >= s && n <= f && i >= l && i <= h;
    }
    return !1;
  },
  j$ = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    radius: 0,
    isAnimationActive: !1,
    isUpdateAnimationActive: !1,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: "ease",
  },
  ch = function (t) {
    var r = Zm(Zm({}, j$), t),
      n = R.useRef(),
      i = R.useState(-1),
      a = x$(i, 2),
      o = a[0],
      u = a[1];
    R.useEffect(function () {
      if (n.current && n.current.getTotalLength)
        try {
          var O = n.current.getTotalLength();
          O && u(O);
        } catch {}
    }, []);
    var c = r.x,
      s = r.y,
      f = r.width,
      l = r.height,
      h = r.radius,
      d = r.className,
      y = r.animationEasing,
      v = r.animationDuration,
      p = r.animationBegin,
      b = r.isAnimationActive,
      x = r.isUpdateAnimationActive;
    if (c !== +c || s !== +s || f !== +f || l !== +l || f === 0 || l === 0)
      return null;
    var w = te("recharts-rectangle", d);
    return x
      ? T.createElement(
          bt,
          {
            canBegin: o > 0,
            from: { width: f, height: l, x: c, y: s },
            to: { width: f, height: l, x: c, y: s },
            duration: v,
            animationEasing: y,
            isActive: x,
          },
          function (O) {
            var m = O.width,
              g = O.height,
              _ = O.x,
              S = O.y;
            return T.createElement(
              bt,
              {
                canBegin: o > 0,
                from: "0px ".concat(o === -1 ? 1 : o, "px"),
                to: "".concat(o, "px 0px"),
                attributeName: "strokeDasharray",
                begin: p,
                duration: v,
                isActive: b,
                easing: y,
              },
              T.createElement(
                "path",
                Zi({}, Q(r, !0), {
                  className: w,
                  d: Jm(_, S, m, g, h),
                  ref: n,
                }),
              ),
            );
          },
        )
      : T.createElement(
          "path",
          Zi({}, Q(r, !0), { className: w, d: Jm(c, s, f, l, h) }),
        );
  };
function zl() {
  return (
    (zl = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    zl.apply(this, arguments)
  );
}
var sh = function (t) {
  var r = t.cx,
    n = t.cy,
    i = t.r,
    a = t.className,
    o = te("recharts-dot", a);
  return r === +r && n === +n && i === +i
    ? R.createElement(
        "circle",
        zl({}, Q(t, !1), mi(t), { className: o, cx: r, cy: n, r: i }),
      )
    : null;
};
function Nn(e) {
  "@babel/helpers - typeof";
  return (
    (Nn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Nn(e)
  );
}
var M$ = ["x", "y", "top", "left", "width", "height", "className"];
function Hl() {
  return (
    (Hl = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Hl.apply(this, arguments)
  );
}
function Qm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function C$(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Qm(Object(r), !0).forEach(function (n) {
          $$(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Qm(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function $$(e, t, r) {
  return (
    (t = I$(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function I$(e) {
  var t = k$(e, "string");
  return Nn(t) == "symbol" ? t : t + "";
}
function k$(e, t) {
  if (Nn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Nn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function N$(e, t) {
  if (e == null) return {};
  var r = D$(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function D$(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var R$ = function (t, r, n, i, a, o) {
    return "M"
      .concat(t, ",")
      .concat(a, "v")
      .concat(i, "M")
      .concat(o, ",")
      .concat(r, "h")
      .concat(n);
  },
  q$ = function (t) {
    var r = t.x,
      n = r === void 0 ? 0 : r,
      i = t.y,
      a = i === void 0 ? 0 : i,
      o = t.top,
      u = o === void 0 ? 0 : o,
      c = t.left,
      s = c === void 0 ? 0 : c,
      f = t.width,
      l = f === void 0 ? 0 : f,
      h = t.height,
      d = h === void 0 ? 0 : h,
      y = t.className,
      v = N$(t, M$),
      p = C$({ x: n, y: a, top: u, left: s, width: l, height: d }, v);
    return !q(n) || !q(a) || !q(l) || !q(d) || !q(u) || !q(s)
      ? null
      : T.createElement(
          "path",
          Hl({}, Q(p, !0), {
            className: te("recharts-cross", y),
            d: R$(n, a, l, d, u, s),
          }),
        );
  },
  As,
  eg;
function L$() {
  if (eg) return As;
  eg = 1;
  var e = Wb(),
    t = e(Object.getPrototypeOf, Object);
  return ((As = t), As);
}
var Ps, tg;
function B$() {
  if (tg) return Ps;
  tg = 1;
  var e = xt(),
    t = L$(),
    r = wt(),
    n = "[object Object]",
    i = Function.prototype,
    a = Object.prototype,
    o = i.toString,
    u = a.hasOwnProperty,
    c = o.call(Object);
  function s(f) {
    if (!r(f) || e(f) != n) return !1;
    var l = t(f);
    if (l === null) return !0;
    var h = u.call(l, "constructor") && l.constructor;
    return typeof h == "function" && h instanceof h && o.call(h) == c;
  }
  return ((Ps = s), Ps);
}
var F$ = B$();
const U$ = ce(F$);
var Ts, rg;
function W$() {
  if (rg) return Ts;
  rg = 1;
  var e = xt(),
    t = wt(),
    r = "[object Boolean]";
  function n(i) {
    return i === !0 || i === !1 || (t(i) && e(i) == r);
  }
  return ((Ts = n), Ts);
}
var z$ = W$();
const H$ = ce(z$);
function Dn(e) {
  "@babel/helpers - typeof";
  return (
    (Dn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Dn(e)
  );
}
function Ji() {
  return (
    (Ji = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Ji.apply(this, arguments)
  );
}
function G$(e, t) {
  return Y$(e) || X$(e, t) || V$(e, t) || K$();
}
function K$() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function V$(e, t) {
  if (e) {
    if (typeof e == "string") return ng(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return ng(e, t);
  }
}
function ng(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function X$(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      i,
      a,
      o,
      u = [],
      c = !0,
      s = !1;
    try {
      if (((a = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t);
          c = !0
        );
    } catch (f) {
      ((s = !0), (i = f));
    } finally {
      try {
        if (!c && r.return != null && ((o = r.return()), Object(o) !== o))
          return;
      } finally {
        if (s) throw i;
      }
    }
    return u;
  }
}
function Y$(e) {
  if (Array.isArray(e)) return e;
}
function ig(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function ag(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? ig(Object(r), !0).forEach(function (n) {
          Z$(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : ig(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function Z$(e, t, r) {
  return (
    (t = J$(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function J$(e) {
  var t = Q$(e, "string");
  return Dn(t) == "symbol" ? t : t + "";
}
function Q$(e, t) {
  if (Dn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Dn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var og = function (t, r, n, i, a) {
    var o = n - i,
      u;
    return (
      (u = "M ".concat(t, ",").concat(r)),
      (u += "L ".concat(t + n, ",").concat(r)),
      (u += "L ".concat(t + n - o / 2, ",").concat(r + a)),
      (u += "L ".concat(t + n - o / 2 - i, ",").concat(r + a)),
      (u += "L ".concat(t, ",").concat(r, " Z")),
      u
    );
  },
  eI = {
    x: 0,
    y: 0,
    upperWidth: 0,
    lowerWidth: 0,
    height: 0,
    isUpdateAnimationActive: !1,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: "ease",
  },
  tI = function (t) {
    var r = ag(ag({}, eI), t),
      n = R.useRef(),
      i = R.useState(-1),
      a = G$(i, 2),
      o = a[0],
      u = a[1];
    R.useEffect(function () {
      if (n.current && n.current.getTotalLength)
        try {
          var w = n.current.getTotalLength();
          w && u(w);
        } catch {}
    }, []);
    var c = r.x,
      s = r.y,
      f = r.upperWidth,
      l = r.lowerWidth,
      h = r.height,
      d = r.className,
      y = r.animationEasing,
      v = r.animationDuration,
      p = r.animationBegin,
      b = r.isUpdateAnimationActive;
    if (
      c !== +c ||
      s !== +s ||
      f !== +f ||
      l !== +l ||
      h !== +h ||
      (f === 0 && l === 0) ||
      h === 0
    )
      return null;
    var x = te("recharts-trapezoid", d);
    return b
      ? T.createElement(
          bt,
          {
            canBegin: o > 0,
            from: { upperWidth: 0, lowerWidth: 0, height: h, x: c, y: s },
            to: { upperWidth: f, lowerWidth: l, height: h, x: c, y: s },
            duration: v,
            animationEasing: y,
            isActive: b,
          },
          function (w) {
            var O = w.upperWidth,
              m = w.lowerWidth,
              g = w.height,
              _ = w.x,
              S = w.y;
            return T.createElement(
              bt,
              {
                canBegin: o > 0,
                from: "0px ".concat(o === -1 ? 1 : o, "px"),
                to: "".concat(o, "px 0px"),
                attributeName: "strokeDasharray",
                begin: p,
                duration: v,
                easing: y,
              },
              T.createElement(
                "path",
                Ji({}, Q(r, !0), {
                  className: x,
                  d: og(_, S, O, m, g),
                  ref: n,
                }),
              ),
            );
          },
        )
      : T.createElement(
          "g",
          null,
          T.createElement(
            "path",
            Ji({}, Q(r, !0), { className: x, d: og(c, s, f, l, h) }),
          ),
        );
  },
  rI = [
    "option",
    "shapeType",
    "propTransformer",
    "activeClassName",
    "isActive",
  ];
function Rn(e) {
  "@babel/helpers - typeof";
  return (
    (Rn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Rn(e)
  );
}
function nI(e, t) {
  if (e == null) return {};
  var r = iI(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function iI(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function ug(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Qi(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? ug(Object(r), !0).forEach(function (n) {
          aI(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : ug(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function aI(e, t, r) {
  return (
    (t = oI(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function oI(e) {
  var t = uI(e, "string");
  return Rn(t) == "symbol" ? t : t + "";
}
function uI(e, t) {
  if (Rn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Rn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function cI(e, t) {
  return Qi(Qi({}, t), e);
}
function sI(e, t) {
  return e === "symbols";
}
function cg(e) {
  var t = e.shapeType,
    r = e.elementProps;
  switch (t) {
    case "rectangle":
      return T.createElement(ch, r);
    case "trapezoid":
      return T.createElement(tI, r);
    case "sector":
      return T.createElement(vx, r);
    case "symbols":
      if (sI(t)) return T.createElement(Tf, r);
      break;
    default:
      return null;
  }
}
function lI(e) {
  return R.isValidElement(e) ? e.props : e;
}
function fI(e) {
  var t = e.option,
    r = e.shapeType,
    n = e.propTransformer,
    i = n === void 0 ? cI : n,
    a = e.activeClassName,
    o = a === void 0 ? "recharts-active-shape" : a,
    u = e.isActive,
    c = nI(e, rI),
    s;
  if (R.isValidElement(t)) s = R.cloneElement(t, Qi(Qi({}, c), lI(t)));
  else if (Z(t)) s = t(c);
  else if (U$(t) && !H$(t)) {
    var f = i(t, c);
    s = T.createElement(cg, { shapeType: r, elementProps: f });
  } else {
    var l = c;
    s = T.createElement(cg, { shapeType: r, elementProps: l });
  }
  return u ? T.createElement(de, { className: o }, s) : s;
}
function Ra(e, t) {
  return t != null && "trapezoids" in e.props;
}
function qa(e, t) {
  return t != null && "sectors" in e.props;
}
function qn(e, t) {
  return t != null && "points" in e.props;
}
function hI(e, t) {
  var r,
    n,
    i =
      e.x ===
        (t == null || (r = t.labelViewBox) === null || r === void 0
          ? void 0
          : r.x) || e.x === t.x,
    a =
      e.y ===
        (t == null || (n = t.labelViewBox) === null || n === void 0
          ? void 0
          : n.y) || e.y === t.y;
  return i && a;
}
function pI(e, t) {
  var r = e.endAngle === t.endAngle,
    n = e.startAngle === t.startAngle;
  return r && n;
}
function dI(e, t) {
  var r = e.x === t.x,
    n = e.y === t.y,
    i = e.z === t.z;
  return r && n && i;
}
function vI(e, t) {
  var r;
  return (Ra(e, t) ? (r = hI) : qa(e, t) ? (r = pI) : qn(e, t) && (r = dI), r);
}
function yI(e, t) {
  var r;
  return (
    Ra(e, t)
      ? (r = "trapezoids")
      : qa(e, t)
        ? (r = "sectors")
        : qn(e, t) && (r = "points"),
    r
  );
}
function mI(e, t) {
  if (Ra(e, t)) {
    var r;
    return (r = t.tooltipPayload) === null ||
      r === void 0 ||
      (r = r[0]) === null ||
      r === void 0 ||
      (r = r.payload) === null ||
      r === void 0
      ? void 0
      : r.payload;
  }
  if (qa(e, t)) {
    var n;
    return (n = t.tooltipPayload) === null ||
      n === void 0 ||
      (n = n[0]) === null ||
      n === void 0 ||
      (n = n.payload) === null ||
      n === void 0
      ? void 0
      : n.payload;
  }
  return qn(e, t) ? t.payload : {};
}
function gI(e) {
  var t = e.activeTooltipItem,
    r = e.graphicalItem,
    n = e.itemData,
    i = yI(r, t),
    a = mI(r, t),
    o = n.filter(function (c, s) {
      var f = ka(a, c),
        l = r.props[i].filter(function (y) {
          var v = vI(r, t);
          return v(y, t);
        }),
        h = r.props[i].indexOf(l[l.length - 1]),
        d = s === h;
      return f && d;
    }),
    u = n.indexOf(o[o.length - 1]);
  return u;
}
var Es, sg;
function bI() {
  if (sg) return Es;
  sg = 1;
  var e = Math.ceil,
    t = Math.max;
  function r(n, i, a, o) {
    for (var u = -1, c = t(e((i - n) / (a || 1)), 0), s = Array(c); c--; )
      ((s[o ? c : ++u] = n), (n += a));
    return s;
  }
  return ((Es = r), Es);
}
var js, lg;
function _x() {
  if (lg) return js;
  lg = 1;
  var e = a0(),
    t = 1 / 0,
    r = 17976931348623157e292;
  function n(i) {
    if (!i) return i === 0 ? i : 0;
    if (((i = e(i)), i === t || i === -t)) {
      var a = i < 0 ? -1 : 1;
      return a * r;
    }
    return i === i ? i : 0;
  }
  return ((js = n), js);
}
var Ms, fg;
function xI() {
  if (fg) return Ms;
  fg = 1;
  var e = bI(),
    t = Aa(),
    r = _x();
  function n(i) {
    return function (a, o, u) {
      return (
        u && typeof u != "number" && t(a, o, u) && (o = u = void 0),
        (a = r(a)),
        o === void 0 ? ((o = a), (a = 0)) : (o = r(o)),
        (u = u === void 0 ? (a < o ? 1 : -1) : r(u)),
        e(a, o, u, i)
      );
    };
  }
  return ((Ms = n), Ms);
}
var Cs, hg;
function wI() {
  if (hg) return Cs;
  hg = 1;
  var e = xI(),
    t = e();
  return ((Cs = t), Cs);
}
var OI = wI();
const ea = ce(OI);
function Ln(e) {
  "@babel/helpers - typeof";
  return (
    (Ln =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Ln(e)
  );
}
function pg(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function dg(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? pg(Object(r), !0).forEach(function (n) {
          Sx(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : pg(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function Sx(e, t, r) {
  return (
    (t = _I(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function _I(e) {
  var t = SI(e, "string");
  return Ln(t) == "symbol" ? t : t + "";
}
function SI(e, t) {
  if (Ln(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Ln(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var AI = ["Webkit", "Moz", "O", "ms"],
  PI = function (t, r) {
    var n = t.replace(/(\w)/, function (a) {
        return a.toUpperCase();
      }),
      i = AI.reduce(function (a, o) {
        return dg(dg({}, a), {}, Sx({}, o + n, r));
      }, {});
    return ((i[t] = r), i);
  };
function Sr(e) {
  "@babel/helpers - typeof";
  return (
    (Sr =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Sr(e)
  );
}
function ta() {
  return (
    (ta = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    ta.apply(this, arguments)
  );
}
function vg(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function $s(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? vg(Object(r), !0).forEach(function (n) {
          qe(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : vg(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function TI(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function yg(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, Px(n.key), n));
  }
}
function EI(e, t, r) {
  return (
    t && yg(e.prototype, t),
    r && yg(e, r),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function jI(e, t, r) {
  return (
    (t = ra(t)),
    MI(
      e,
      Ax() ? Reflect.construct(t, r || [], ra(e).constructor) : t.apply(e, r),
    )
  );
}
function MI(e, t) {
  if (t && (Sr(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return CI(e);
}
function CI(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function Ax() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (Ax = function () {
    return !!e;
  })();
}
function ra(e) {
  return (
    (ra = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    ra(e)
  );
}
function $I(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Gl(e, t));
}
function Gl(e, t) {
  return (
    (Gl = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    Gl(e, t)
  );
}
function qe(e, t, r) {
  return (
    (t = Px(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Px(e) {
  var t = II(e, "string");
  return Sr(t) == "symbol" ? t : t + "";
}
function II(e, t) {
  if (Sr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Sr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var kI = function (t) {
    var r = t.data,
      n = t.startIndex,
      i = t.endIndex,
      a = t.x,
      o = t.width,
      u = t.travellerWidth;
    if (!r || !r.length) return {};
    var c = r.length,
      s = on()
        .domain(ea(0, c))
        .range([a, a + o - u]),
      f = s.domain().map(function (l) {
        return s(l);
      });
    return {
      isTextActive: !1,
      isSlideMoving: !1,
      isTravellerMoving: !1,
      isTravellerFocused: !1,
      startX: s(n),
      endX: s(i),
      scale: s,
      scaleValues: f,
    };
  },
  mg = function (t) {
    return t.changedTouches && !!t.changedTouches.length;
  },
  Ar = (function (e) {
    function t(r) {
      var n;
      return (
        TI(this, t),
        (n = jI(this, t, [r])),
        qe(n, "handleDrag", function (i) {
          (n.leaveTimer && (clearTimeout(n.leaveTimer), (n.leaveTimer = null)),
            n.state.isTravellerMoving
              ? n.handleTravellerMove(i)
              : n.state.isSlideMoving && n.handleSlideDrag(i));
        }),
        qe(n, "handleTouchMove", function (i) {
          i.changedTouches != null &&
            i.changedTouches.length > 0 &&
            n.handleDrag(i.changedTouches[0]);
        }),
        qe(n, "handleDragEnd", function () {
          (n.setState(
            { isTravellerMoving: !1, isSlideMoving: !1 },
            function () {
              var i = n.props,
                a = i.endIndex,
                o = i.onDragEnd,
                u = i.startIndex;
              o == null || o({ endIndex: a, startIndex: u });
            },
          ),
            n.detachDragEndListener());
        }),
        qe(n, "handleLeaveWrapper", function () {
          (n.state.isTravellerMoving || n.state.isSlideMoving) &&
            (n.leaveTimer = window.setTimeout(
              n.handleDragEnd,
              n.props.leaveTimeOut,
            ));
        }),
        qe(n, "handleEnterSlideOrTraveller", function () {
          n.setState({ isTextActive: !0 });
        }),
        qe(n, "handleLeaveSlideOrTraveller", function () {
          n.setState({ isTextActive: !1 });
        }),
        qe(n, "handleSlideDragStart", function (i) {
          var a = mg(i) ? i.changedTouches[0] : i;
          (n.setState({
            isTravellerMoving: !1,
            isSlideMoving: !0,
            slideMoveStartX: a.pageX,
          }),
            n.attachDragEndListener());
        }),
        (n.travellerDragStartHandlers = {
          startX: n.handleTravellerDragStart.bind(n, "startX"),
          endX: n.handleTravellerDragStart.bind(n, "endX"),
        }),
        (n.state = {}),
        n
      );
    }
    return (
      $I(t, e),
      EI(
        t,
        [
          {
            key: "componentWillUnmount",
            value: function () {
              (this.leaveTimer &&
                (clearTimeout(this.leaveTimer), (this.leaveTimer = null)),
                this.detachDragEndListener());
            },
          },
          {
            key: "getIndex",
            value: function (n) {
              var i = n.startX,
                a = n.endX,
                o = this.state.scaleValues,
                u = this.props,
                c = u.gap,
                s = u.data,
                f = s.length - 1,
                l = Math.min(i, a),
                h = Math.max(i, a),
                d = t.getIndexInRange(o, l),
                y = t.getIndexInRange(o, h);
              return {
                startIndex: d - (d % c),
                endIndex: y === f ? f : y - (y % c),
              };
            },
          },
          {
            key: "getTextOfTick",
            value: function (n) {
              var i = this.props,
                a = i.data,
                o = i.tickFormatter,
                u = i.dataKey,
                c = Fe(a[n], u, n);
              return Z(o) ? o(c, n) : c;
            },
          },
          {
            key: "attachDragEndListener",
            value: function () {
              (window.addEventListener("mouseup", this.handleDragEnd, !0),
                window.addEventListener("touchend", this.handleDragEnd, !0),
                window.addEventListener("mousemove", this.handleDrag, !0));
            },
          },
          {
            key: "detachDragEndListener",
            value: function () {
              (window.removeEventListener("mouseup", this.handleDragEnd, !0),
                window.removeEventListener("touchend", this.handleDragEnd, !0),
                window.removeEventListener("mousemove", this.handleDrag, !0));
            },
          },
          {
            key: "handleSlideDrag",
            value: function (n) {
              var i = this.state,
                a = i.slideMoveStartX,
                o = i.startX,
                u = i.endX,
                c = this.props,
                s = c.x,
                f = c.width,
                l = c.travellerWidth,
                h = c.startIndex,
                d = c.endIndex,
                y = c.onChange,
                v = n.pageX - a;
              v > 0
                ? (v = Math.min(v, s + f - l - u, s + f - l - o))
                : v < 0 && (v = Math.max(v, s - o, s - u));
              var p = this.getIndex({ startX: o + v, endX: u + v });
              ((p.startIndex !== h || p.endIndex !== d) && y && y(p),
                this.setState({
                  startX: o + v,
                  endX: u + v,
                  slideMoveStartX: n.pageX,
                }));
            },
          },
          {
            key: "handleTravellerDragStart",
            value: function (n, i) {
              var a = mg(i) ? i.changedTouches[0] : i;
              (this.setState({
                isSlideMoving: !1,
                isTravellerMoving: !0,
                movingTravellerId: n,
                brushMoveStartX: a.pageX,
              }),
                this.attachDragEndListener());
            },
          },
          {
            key: "handleTravellerMove",
            value: function (n) {
              var i = this.state,
                a = i.brushMoveStartX,
                o = i.movingTravellerId,
                u = i.endX,
                c = i.startX,
                s = this.state[o],
                f = this.props,
                l = f.x,
                h = f.width,
                d = f.travellerWidth,
                y = f.onChange,
                v = f.gap,
                p = f.data,
                b = { startX: this.state.startX, endX: this.state.endX },
                x = n.pageX - a;
              (x > 0
                ? (x = Math.min(x, l + h - d - s))
                : x < 0 && (x = Math.max(x, l - s)),
                (b[o] = s + x));
              var w = this.getIndex(b),
                O = w.startIndex,
                m = w.endIndex,
                g = function () {
                  var S = p.length - 1;
                  return (
                    (o === "startX" && (u > c ? O % v === 0 : m % v === 0)) ||
                    (u < c && m === S) ||
                    (o === "endX" && (u > c ? m % v === 0 : O % v === 0)) ||
                    (u > c && m === S)
                  );
                };
              this.setState(
                qe(qe({}, o, s + x), "brushMoveStartX", n.pageX),
                function () {
                  y && g() && y(w);
                },
              );
            },
          },
          {
            key: "handleTravellerMoveKeyboard",
            value: function (n, i) {
              var a = this,
                o = this.state,
                u = o.scaleValues,
                c = o.startX,
                s = o.endX,
                f = this.state[i],
                l = u.indexOf(f);
              if (l !== -1) {
                var h = l + n;
                if (!(h === -1 || h >= u.length)) {
                  var d = u[h];
                  (i === "startX" && d >= s) ||
                    (i === "endX" && d <= c) ||
                    this.setState(qe({}, i, d), function () {
                      a.props.onChange(
                        a.getIndex({
                          startX: a.state.startX,
                          endX: a.state.endX,
                        }),
                      );
                    });
                }
              }
            },
          },
          {
            key: "renderBackground",
            value: function () {
              var n = this.props,
                i = n.x,
                a = n.y,
                o = n.width,
                u = n.height,
                c = n.fill,
                s = n.stroke;
              return T.createElement("rect", {
                stroke: s,
                fill: c,
                x: i,
                y: a,
                width: o,
                height: u,
              });
            },
          },
          {
            key: "renderPanorama",
            value: function () {
              var n = this.props,
                i = n.x,
                a = n.y,
                o = n.width,
                u = n.height,
                c = n.data,
                s = n.children,
                f = n.padding,
                l = R.Children.only(s);
              return l
                ? T.cloneElement(l, {
                    x: i,
                    y: a,
                    width: o,
                    height: u,
                    margin: f,
                    compact: !0,
                    data: c,
                  })
                : null;
            },
          },
          {
            key: "renderTravellerLayer",
            value: function (n, i) {
              var a,
                o,
                u = this,
                c = this.props,
                s = c.y,
                f = c.travellerWidth,
                l = c.height,
                h = c.traveller,
                d = c.ariaLabel,
                y = c.data,
                v = c.startIndex,
                p = c.endIndex,
                b = Math.max(n, this.props.x),
                x = $s(
                  $s({}, Q(this.props, !1)),
                  {},
                  { x: b, y: s, width: f, height: l },
                ),
                w =
                  d ||
                  "Min value: "
                    .concat(
                      (a = y[v]) === null || a === void 0 ? void 0 : a.name,
                      ", Max value: ",
                    )
                    .concat(
                      (o = y[p]) === null || o === void 0 ? void 0 : o.name,
                    );
              return T.createElement(
                de,
                {
                  tabIndex: 0,
                  role: "slider",
                  "aria-label": w,
                  "aria-valuenow": n,
                  className: "recharts-brush-traveller",
                  onMouseEnter: this.handleEnterSlideOrTraveller,
                  onMouseLeave: this.handleLeaveSlideOrTraveller,
                  onMouseDown: this.travellerDragStartHandlers[i],
                  onTouchStart: this.travellerDragStartHandlers[i],
                  onKeyDown: function (m) {
                    ["ArrowLeft", "ArrowRight"].includes(m.key) &&
                      (m.preventDefault(),
                      m.stopPropagation(),
                      u.handleTravellerMoveKeyboard(
                        m.key === "ArrowRight" ? 1 : -1,
                        i,
                      ));
                  },
                  onFocus: function () {
                    u.setState({ isTravellerFocused: !0 });
                  },
                  onBlur: function () {
                    u.setState({ isTravellerFocused: !1 });
                  },
                  style: { cursor: "col-resize" },
                },
                t.renderTraveller(h, x),
              );
            },
          },
          {
            key: "renderSlide",
            value: function (n, i) {
              var a = this.props,
                o = a.y,
                u = a.height,
                c = a.stroke,
                s = a.travellerWidth,
                f = Math.min(n, i) + s,
                l = Math.max(Math.abs(i - n) - s, 0);
              return T.createElement("rect", {
                className: "recharts-brush-slide",
                onMouseEnter: this.handleEnterSlideOrTraveller,
                onMouseLeave: this.handleLeaveSlideOrTraveller,
                onMouseDown: this.handleSlideDragStart,
                onTouchStart: this.handleSlideDragStart,
                style: { cursor: "move" },
                stroke: "none",
                fill: c,
                fillOpacity: 0.2,
                x: f,
                y: o,
                width: l,
                height: u,
              });
            },
          },
          {
            key: "renderText",
            value: function () {
              var n = this.props,
                i = n.startIndex,
                a = n.endIndex,
                o = n.y,
                u = n.height,
                c = n.travellerWidth,
                s = n.stroke,
                f = this.state,
                l = f.startX,
                h = f.endX,
                d = 5,
                y = { pointerEvents: "none", fill: s };
              return T.createElement(
                de,
                { className: "recharts-brush-texts" },
                T.createElement(
                  ji,
                  ta(
                    {
                      textAnchor: "end",
                      verticalAnchor: "middle",
                      x: Math.min(l, h) - d,
                      y: o + u / 2,
                    },
                    y,
                  ),
                  this.getTextOfTick(i),
                ),
                T.createElement(
                  ji,
                  ta(
                    {
                      textAnchor: "start",
                      verticalAnchor: "middle",
                      x: Math.max(l, h) + c + d,
                      y: o + u / 2,
                    },
                    y,
                  ),
                  this.getTextOfTick(a),
                ),
              );
            },
          },
          {
            key: "render",
            value: function () {
              var n = this.props,
                i = n.data,
                a = n.className,
                o = n.children,
                u = n.x,
                c = n.y,
                s = n.width,
                f = n.height,
                l = n.alwaysShowText,
                h = this.state,
                d = h.startX,
                y = h.endX,
                v = h.isTextActive,
                p = h.isSlideMoving,
                b = h.isTravellerMoving,
                x = h.isTravellerFocused;
              if (
                !i ||
                !i.length ||
                !q(u) ||
                !q(c) ||
                !q(s) ||
                !q(f) ||
                s <= 0 ||
                f <= 0
              )
                return null;
              var w = te("recharts-brush", a),
                O = T.Children.count(o) === 1,
                m = PI("userSelect", "none");
              return T.createElement(
                de,
                {
                  className: w,
                  onMouseLeave: this.handleLeaveWrapper,
                  onTouchMove: this.handleTouchMove,
                  style: m,
                },
                this.renderBackground(),
                O && this.renderPanorama(),
                this.renderSlide(d, y),
                this.renderTravellerLayer(d, "startX"),
                this.renderTravellerLayer(y, "endX"),
                (v || p || b || x || l) && this.renderText(),
              );
            },
          },
        ],
        [
          {
            key: "renderDefaultTraveller",
            value: function (n) {
              var i = n.x,
                a = n.y,
                o = n.width,
                u = n.height,
                c = n.stroke,
                s = Math.floor(a + u / 2) - 1;
              return T.createElement(
                T.Fragment,
                null,
                T.createElement("rect", {
                  x: i,
                  y: a,
                  width: o,
                  height: u,
                  fill: c,
                  stroke: "none",
                }),
                T.createElement("line", {
                  x1: i + 1,
                  y1: s,
                  x2: i + o - 1,
                  y2: s,
                  fill: "none",
                  stroke: "#fff",
                }),
                T.createElement("line", {
                  x1: i + 1,
                  y1: s + 2,
                  x2: i + o - 1,
                  y2: s + 2,
                  fill: "none",
                  stroke: "#fff",
                }),
              );
            },
          },
          {
            key: "renderTraveller",
            value: function (n, i) {
              var a;
              return (
                T.isValidElement(n)
                  ? (a = T.cloneElement(n, i))
                  : Z(n)
                    ? (a = n(i))
                    : (a = t.renderDefaultTraveller(i)),
                a
              );
            },
          },
          {
            key: "getDerivedStateFromProps",
            value: function (n, i) {
              var a = n.data,
                o = n.width,
                u = n.x,
                c = n.travellerWidth,
                s = n.updateId,
                f = n.startIndex,
                l = n.endIndex;
              if (a !== i.prevData || s !== i.prevUpdateId)
                return $s(
                  {
                    prevData: a,
                    prevTravellerWidth: c,
                    prevUpdateId: s,
                    prevX: u,
                    prevWidth: o,
                  },
                  a && a.length
                    ? kI({
                        data: a,
                        width: o,
                        x: u,
                        travellerWidth: c,
                        startIndex: f,
                        endIndex: l,
                      })
                    : { scale: null, scaleValues: null },
                );
              if (
                i.scale &&
                (o !== i.prevWidth ||
                  u !== i.prevX ||
                  c !== i.prevTravellerWidth)
              ) {
                i.scale.range([u, u + o - c]);
                var h = i.scale.domain().map(function (d) {
                  return i.scale(d);
                });
                return {
                  prevData: a,
                  prevTravellerWidth: c,
                  prevUpdateId: s,
                  prevX: u,
                  prevWidth: o,
                  startX: i.scale(n.startIndex),
                  endX: i.scale(n.endIndex),
                  scaleValues: h,
                };
              }
              return null;
            },
          },
          {
            key: "getIndexInRange",
            value: function (n, i) {
              for (var a = n.length, o = 0, u = a - 1; u - o > 1; ) {
                var c = Math.floor((o + u) / 2);
                n[c] > i ? (u = c) : (o = c);
              }
              return i >= n[u] ? u : o;
            },
          },
        ],
      )
    );
  })(R.PureComponent);
qe(Ar, "displayName", "Brush");
qe(Ar, "defaultProps", {
  height: 40,
  travellerWidth: 5,
  gap: 1,
  fill: "#fff",
  stroke: "#666",
  padding: { top: 1, right: 1, bottom: 1, left: 1 },
  leaveTimeOut: 1e3,
  alwaysShowText: !1,
});
var Is, gg;
function NI() {
  if (gg) return Is;
  gg = 1;
  var e = kf();
  function t(r, n) {
    var i;
    return (
      e(r, function (a, o, u) {
        return ((i = n(a, o, u)), !i);
      }),
      !!i
    );
  }
  return ((Is = t), Is);
}
var ks, bg;
function DI() {
  if (bg) return ks;
  bg = 1;
  var e = Db(),
    t = Mt(),
    r = NI(),
    n = Ne(),
    i = Aa();
  function a(o, u, c) {
    var s = n(o) ? e : r;
    return (c && i(o, u, c) && (u = void 0), s(o, t(u, 3)));
  }
  return ((ks = a), ks);
}
var RI = DI();
const qI = ce(RI);
var ot = function (t, r) {
    var n = t.alwaysShow,
      i = t.ifOverflow;
    return (n && (i = "extendDomain"), i === r);
  },
  Ns,
  xg;
function LI() {
  if (xg) return Ns;
  xg = 1;
  var e = e0();
  function t(r, n, i) {
    n == "__proto__" && e
      ? e(r, n, { configurable: !0, enumerable: !0, value: i, writable: !0 })
      : (r[n] = i);
  }
  return ((Ns = t), Ns);
}
var Ds, wg;
function BI() {
  if (wg) return Ds;
  wg = 1;
  var e = LI(),
    t = Jb(),
    r = Mt();
  function n(i, a) {
    var o = {};
    return (
      (a = r(a, 3)),
      t(i, function (u, c, s) {
        e(o, c, a(u, c, s));
      }),
      o
    );
  }
  return ((Ds = n), Ds);
}
var FI = BI();
const UI = ce(FI);
var Rs, Og;
function WI() {
  if (Og) return Rs;
  Og = 1;
  function e(t, r) {
    for (var n = -1, i = t == null ? 0 : t.length; ++n < i; )
      if (!r(t[n], n, t)) return !1;
    return !0;
  }
  return ((Rs = e), Rs);
}
var qs, _g;
function zI() {
  if (_g) return qs;
  _g = 1;
  var e = kf();
  function t(r, n) {
    var i = !0;
    return (
      e(r, function (a, o, u) {
        return ((i = !!n(a, o, u)), i);
      }),
      i
    );
  }
  return ((qs = t), qs);
}
var Ls, Sg;
function HI() {
  if (Sg) return Ls;
  Sg = 1;
  var e = WI(),
    t = zI(),
    r = Mt(),
    n = Ne(),
    i = Aa();
  function a(o, u, c) {
    var s = n(o) ? e : t;
    return (c && i(o, u, c) && (u = void 0), s(o, r(u, 3)));
  }
  return ((Ls = a), Ls);
}
var GI = HI();
const Tx = ce(GI);
var KI = ["x", "y"];
function Bn(e) {
  "@babel/helpers - typeof";
  return (
    (Bn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Bn(e)
  );
}
function Kl() {
  return (
    (Kl = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Kl.apply(this, arguments)
  );
}
function Ag(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function en(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Ag(Object(r), !0).forEach(function (n) {
          VI(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Ag(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function VI(e, t, r) {
  return (
    (t = XI(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function XI(e) {
  var t = YI(e, "string");
  return Bn(t) == "symbol" ? t : t + "";
}
function YI(e, t) {
  if (Bn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Bn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function ZI(e, t) {
  if (e == null) return {};
  var r = JI(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function JI(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function QI(e, t) {
  var r = e.x,
    n = e.y,
    i = ZI(e, KI),
    a = "".concat(r),
    o = parseInt(a, 10),
    u = "".concat(n),
    c = parseInt(u, 10),
    s = "".concat(t.height || i.height),
    f = parseInt(s, 10),
    l = "".concat(t.width || i.width),
    h = parseInt(l, 10);
  return en(
    en(en(en(en({}, t), i), o ? { x: o } : {}), c ? { y: c } : {}),
    {},
    { height: f, width: h, name: t.name, radius: t.radius },
  );
}
function Pg(e) {
  return T.createElement(
    fI,
    Kl(
      {
        shapeType: "rectangle",
        propTransformer: QI,
        activeClassName: "recharts-active-bar",
      },
      e,
    ),
  );
}
var ek = function (t) {
    var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
    return function (n, i) {
      if (typeof t == "number") return t;
      var a = q(n) || oO(n);
      return a ? t(n, i) : (a || Xt(), r);
    };
  },
  tk = ["value", "background"],
  Ex;
function Pr(e) {
  "@babel/helpers - typeof";
  return (
    (Pr =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Pr(e)
  );
}
function rk(e, t) {
  if (e == null) return {};
  var r = nk(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function nk(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function na() {
  return (
    (na = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    na.apply(this, arguments)
  );
}
function Tg(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function ye(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Tg(Object(r), !0).forEach(function (n) {
          Pt(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Tg(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function ik(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Eg(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, Mx(n.key), n));
  }
}
function ak(e, t, r) {
  return (
    t && Eg(e.prototype, t),
    r && Eg(e, r),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function ok(e, t, r) {
  return (
    (t = ia(t)),
    uk(
      e,
      jx() ? Reflect.construct(t, r || [], ia(e).constructor) : t.apply(e, r),
    )
  );
}
function uk(e, t) {
  if (t && (Pr(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return ck(e);
}
function ck(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function jx() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (jx = function () {
    return !!e;
  })();
}
function ia(e) {
  return (
    (ia = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    ia(e)
  );
}
function sk(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Vl(e, t));
}
function Vl(e, t) {
  return (
    (Vl = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    Vl(e, t)
  );
}
function Pt(e, t, r) {
  return (
    (t = Mx(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Mx(e) {
  var t = lk(e, "string");
  return Pr(t) == "symbol" ? t : t + "";
}
function lk(e, t) {
  if (Pr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Pr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var tr = (function (e) {
  function t() {
    var r;
    ik(this, t);
    for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++)
      i[a] = arguments[a];
    return (
      (r = ok(this, t, [].concat(i))),
      Pt(r, "state", { isAnimationFinished: !1 }),
      Pt(r, "id", Kn("recharts-bar-")),
      Pt(r, "handleAnimationEnd", function () {
        var o = r.props.onAnimationEnd;
        (r.setState({ isAnimationFinished: !0 }), o && o());
      }),
      Pt(r, "handleAnimationStart", function () {
        var o = r.props.onAnimationStart;
        (r.setState({ isAnimationFinished: !1 }), o && o());
      }),
      r
    );
  }
  return (
    sk(t, e),
    ak(
      t,
      [
        {
          key: "renderRectanglesStatically",
          value: function (n) {
            var i = this,
              a = this.props,
              o = a.shape,
              u = a.dataKey,
              c = a.activeIndex,
              s = a.activeBar,
              f = Q(this.props, !1);
            return (
              n &&
              n.map(function (l, h) {
                var d = h === c,
                  y = d ? s : o,
                  v = ye(
                    ye(ye({}, f), l),
                    {},
                    {
                      isActive: d,
                      option: y,
                      index: h,
                      dataKey: u,
                      onAnimationStart: i.handleAnimationStart,
                      onAnimationEnd: i.handleAnimationEnd,
                    },
                  );
                return T.createElement(
                  de,
                  na(
                    { className: "recharts-bar-rectangle" },
                    gi(i.props, l, h),
                    {
                      key: "rectangle-"
                        .concat(l == null ? void 0 : l.x, "-")
                        .concat(l == null ? void 0 : l.y, "-")
                        .concat(l == null ? void 0 : l.value, "-")
                        .concat(h),
                    },
                  ),
                  T.createElement(Pg, v),
                );
              })
            );
          },
        },
        {
          key: "renderRectanglesWithAnimation",
          value: function () {
            var n = this,
              i = this.props,
              a = i.data,
              o = i.layout,
              u = i.isAnimationActive,
              c = i.animationBegin,
              s = i.animationDuration,
              f = i.animationEasing,
              l = i.animationId,
              h = this.state.prevData;
            return T.createElement(
              bt,
              {
                begin: c,
                duration: s,
                isActive: u,
                easing: f,
                from: { t: 0 },
                to: { t: 1 },
                key: "bar-".concat(l),
                onAnimationEnd: this.handleAnimationEnd,
                onAnimationStart: this.handleAnimationStart,
              },
              function (d) {
                var y = d.t,
                  v = a.map(function (p, b) {
                    var x = h && h[b];
                    if (x) {
                      var w = et(x.x, p.x),
                        O = et(x.y, p.y),
                        m = et(x.width, p.width),
                        g = et(x.height, p.height);
                      return ye(
                        ye({}, p),
                        {},
                        { x: w(y), y: O(y), width: m(y), height: g(y) },
                      );
                    }
                    if (o === "horizontal") {
                      var _ = et(0, p.height),
                        S = _(y);
                      return ye(
                        ye({}, p),
                        {},
                        { y: p.y + p.height - S, height: S },
                      );
                    }
                    var A = et(0, p.width),
                      $ = A(y);
                    return ye(ye({}, p), {}, { width: $ });
                  });
                return T.createElement(
                  de,
                  null,
                  n.renderRectanglesStatically(v),
                );
              },
            );
          },
        },
        {
          key: "renderRectangles",
          value: function () {
            var n = this.props,
              i = n.data,
              a = n.isAnimationActive,
              o = this.state.prevData;
            return a && i && i.length && (!o || !ka(o, i))
              ? this.renderRectanglesWithAnimation()
              : this.renderRectanglesStatically(i);
          },
        },
        {
          key: "renderBackground",
          value: function () {
            var n = this,
              i = this.props,
              a = i.data,
              o = i.dataKey,
              u = i.activeIndex,
              c = Q(this.props.background, !1);
            return a.map(function (s, f) {
              s.value;
              var l = s.background,
                h = rk(s, tk);
              if (!l) return null;
              var d = ye(
                ye(
                  ye(ye(ye({}, h), {}, { fill: "#eee" }, l), c),
                  gi(n.props, s, f),
                ),
                {},
                {
                  onAnimationStart: n.handleAnimationStart,
                  onAnimationEnd: n.handleAnimationEnd,
                  dataKey: o,
                  index: f,
                  className: "recharts-bar-background-rectangle",
                },
              );
              return T.createElement(
                Pg,
                na(
                  {
                    key: "background-bar-".concat(f),
                    option: n.props.background,
                    isActive: f === u,
                  },
                  d,
                ),
              );
            });
          },
        },
        {
          key: "renderErrorBar",
          value: function (n, i) {
            if (this.props.isAnimationActive && !this.state.isAnimationFinished)
              return null;
            var a = this.props,
              o = a.data,
              u = a.xAxis,
              c = a.yAxis,
              s = a.layout,
              f = a.children,
              l = Ke(f, Qn);
            if (!l) return null;
            var h = s === "vertical" ? o[0].height / 2 : o[0].width / 2,
              d = function (p, b) {
                var x = Array.isArray(p.value) ? p.value[1] : p.value;
                return { x: p.x, y: p.y, value: x, errorVal: Fe(p, b) };
              },
              y = { clipPath: n ? "url(#clipPath-".concat(i, ")") : null };
            return T.createElement(
              de,
              y,
              l.map(function (v) {
                return T.cloneElement(v, {
                  key: "error-bar-".concat(i, "-").concat(v.props.dataKey),
                  data: o,
                  xAxis: u,
                  yAxis: c,
                  layout: s,
                  offset: h,
                  dataPointFormatter: d,
                });
              }),
            );
          },
        },
        {
          key: "render",
          value: function () {
            var n = this.props,
              i = n.hide,
              a = n.data,
              o = n.className,
              u = n.xAxis,
              c = n.yAxis,
              s = n.left,
              f = n.top,
              l = n.width,
              h = n.height,
              d = n.isAnimationActive,
              y = n.background,
              v = n.id;
            if (i || !a || !a.length) return null;
            var p = this.state.isAnimationFinished,
              b = te("recharts-bar", o),
              x = u && u.allowDataOverflow,
              w = c && c.allowDataOverflow,
              O = x || w,
              m = J(v) ? this.id : v;
            return T.createElement(
              de,
              { className: b },
              x || w
                ? T.createElement(
                    "defs",
                    null,
                    T.createElement(
                      "clipPath",
                      { id: "clipPath-".concat(m) },
                      T.createElement("rect", {
                        x: x ? s : s - l / 2,
                        y: w ? f : f - h / 2,
                        width: x ? l : l * 2,
                        height: w ? h : h * 2,
                      }),
                    ),
                  )
                : null,
              T.createElement(
                de,
                {
                  className: "recharts-bar-rectangles",
                  clipPath: O ? "url(#clipPath-".concat(m, ")") : null,
                },
                y ? this.renderBackground() : null,
                this.renderRectangles(),
              ),
              this.renderErrorBar(O, m),
              (!d || p) && Et.renderCallByParent(this.props, a),
            );
          },
        },
      ],
      [
        {
          key: "getDerivedStateFromProps",
          value: function (n, i) {
            return n.animationId !== i.prevAnimationId
              ? {
                  prevAnimationId: n.animationId,
                  curData: n.data,
                  prevData: i.curData,
                }
              : n.data !== i.curData
                ? { curData: n.data }
                : null;
          },
        },
      ],
    )
  );
})(R.PureComponent);
Ex = tr;
Pt(tr, "displayName", "Bar");
Pt(tr, "defaultProps", {
  xAxisId: 0,
  yAxisId: 0,
  legendType: "rect",
  minPointSize: 0,
  hide: !1,
  data: [],
  layout: "vertical",
  activeBar: !1,
  isAnimationActive: !Fr.isSsr,
  animationBegin: 0,
  animationDuration: 400,
  animationEasing: "ease",
});
Pt(tr, "getComposedData", function (e) {
  var t = e.props,
    r = e.item,
    n = e.barPosition,
    i = e.bandSize,
    a = e.xAxis,
    o = e.yAxis,
    u = e.xAxisTicks,
    c = e.yAxisTicks,
    s = e.stackedData,
    f = e.dataStartIndex,
    l = e.displayedData,
    h = e.offset,
    d = Aj(n, r);
  if (!d) return null;
  var y = t.layout,
    v = r.type.defaultProps,
    p = v !== void 0 ? ye(ye({}, v), r.props) : r.props,
    b = p.dataKey,
    x = p.children,
    w = p.minPointSize,
    O = y === "horizontal" ? o : a,
    m = s ? O.scale.domain() : null,
    g = Ij({ numericAxis: O }),
    _ = Ke(x, u0),
    S = l.map(function (A, $) {
      var E, P, j, C, M, k;
      s
        ? (E = Pj(s[f + $], m))
        : ((E = Fe(A, b)), Array.isArray(E) || (E = [g, E]));
      var N = ek(w, Ex.defaultProps.minPointSize)(E[1], $);
      if (y === "horizontal") {
        var L,
          B = [o.scale(E[0]), o.scale(E[1])],
          z = B[0],
          K = B[1];
        ((P = dm({
          axis: a,
          ticks: u,
          bandSize: i,
          offset: d.offset,
          entry: A,
          index: $,
        })),
          (j = (L = K ?? z) !== null && L !== void 0 ? L : void 0),
          (C = d.size));
        var U = z - K;
        if (
          ((M = Number.isNaN(U) ? 0 : U),
          (k = { x: P, y: o.y, width: C, height: o.height }),
          Math.abs(N) > 0 && Math.abs(M) < Math.abs(N))
        ) {
          var V = rt(M || N) * (Math.abs(N) - Math.abs(M));
          ((j -= V), (M += V));
        }
      } else {
        var se = [a.scale(E[0]), a.scale(E[1])],
          ve = se[0],
          De = se[1];
        if (
          ((P = ve),
          (j = dm({
            axis: o,
            ticks: c,
            bandSize: i,
            offset: d.offset,
            entry: A,
            index: $,
          })),
          (C = De - ve),
          (M = d.size),
          (k = { x: a.x, y: j, width: a.width, height: M }),
          Math.abs(N) > 0 && Math.abs(C) < Math.abs(N))
        ) {
          var kt = rt(C || N) * (Math.abs(N) - Math.abs(C));
          C += kt;
        }
      }
      return ye(
        ye(
          ye({}, A),
          {},
          {
            x: P,
            y: j,
            width: C,
            height: M,
            value: s ? E : E[1],
            payload: A,
            background: k,
          },
          _ && _[$] && _[$].props,
        ),
        {},
        {
          tooltipPayload: [hx(r, A)],
          tooltipPosition: { x: P + C / 2, y: j + M / 2 },
        },
      );
    });
  return ye({ data: S, layout: y }, h);
});
function Fn(e) {
  "@babel/helpers - typeof";
  return (
    (Fn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Fn(e)
  );
}
function fk(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function jg(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, Cx(n.key), n));
  }
}
function hk(e, t, r) {
  return (
    t && jg(e.prototype, t),
    r && jg(e, r),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function Mg(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Je(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Mg(Object(r), !0).forEach(function (n) {
          La(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Mg(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function La(e, t, r) {
  return (
    (t = Cx(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Cx(e) {
  var t = pk(e, "string");
  return Fn(t) == "symbol" ? t : t + "";
}
function pk(e, t) {
  if (Fn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Fn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var $x = function (t, r, n, i, a) {
    var o = t.width,
      u = t.height,
      c = t.layout,
      s = t.children,
      f = Object.keys(r),
      l = {
        left: n.left,
        leftMirror: n.left,
        right: o - n.right,
        rightMirror: o - n.right,
        top: n.top,
        topMirror: n.top,
        bottom: u - n.bottom,
        bottomMirror: u - n.bottom,
      },
      h = !!Le(s, tr);
    return f.reduce(function (d, y) {
      var v = r[y],
        p = v.orientation,
        b = v.domain,
        x = v.padding,
        w = x === void 0 ? {} : x,
        O = v.mirror,
        m = v.reversed,
        g = "".concat(p).concat(O ? "Mirror" : ""),
        _,
        S,
        A,
        $,
        E;
      if (
        v.type === "number" &&
        (v.padding === "gap" || v.padding === "no-gap")
      ) {
        var P = b[1] - b[0],
          j = 1 / 0,
          C = v.categoricalDomain.sort(sO);
        if (
          (C.forEach(function (se, ve) {
            ve > 0 && (j = Math.min((se || 0) - (C[ve - 1] || 0), j));
          }),
          Number.isFinite(j))
        ) {
          var M = j / P,
            k = v.layout === "vertical" ? n.height : n.width;
          if (
            (v.padding === "gap" && (_ = (M * k) / 2), v.padding === "no-gap")
          ) {
            var N = Kt(t.barCategoryGap, M * k),
              L = (M * k) / 2;
            _ = L - N - ((L - N) / k) * N;
          }
        }
      }
      (i === "xAxis"
        ? (S = [
            n.left + (w.left || 0) + (_ || 0),
            n.left + n.width - (w.right || 0) - (_ || 0),
          ])
        : i === "yAxis"
          ? (S =
              c === "horizontal"
                ? [n.top + n.height - (w.bottom || 0), n.top + (w.top || 0)]
                : [
                    n.top + (w.top || 0) + (_ || 0),
                    n.top + n.height - (w.bottom || 0) - (_ || 0),
                  ])
          : (S = v.range),
        m && (S = [S[1], S[0]]));
      var B = _j(v, a, h),
        z = B.scale,
        K = B.realScaleType;
      (z.domain(b).range(S), Sj(z));
      var U = $j(z, Je(Je({}, v), {}, { realScaleType: K }));
      i === "xAxis"
        ? ((E = (p === "top" && !O) || (p === "bottom" && O)),
          (A = n.left),
          ($ = l[g] - E * v.height))
        : i === "yAxis" &&
          ((E = (p === "left" && !O) || (p === "right" && O)),
          (A = l[g] - E * v.width),
          ($ = n.top));
      var V = Je(
        Je(Je({}, v), U),
        {},
        {
          realScaleType: K,
          x: A,
          y: $,
          scale: z,
          width: i === "xAxis" ? n.width : v.width,
          height: i === "yAxis" ? n.height : v.height,
        },
      );
      return (
        (V.bandSize = zi(V, U)),
        !v.hide && i === "xAxis"
          ? (l[g] += (E ? -1 : 1) * V.height)
          : v.hide || (l[g] += (E ? -1 : 1) * V.width),
        Je(Je({}, d), {}, La({}, y, V))
      );
    }, {});
  },
  Ix = function (t, r) {
    var n = t.x,
      i = t.y,
      a = r.x,
      o = r.y;
    return {
      x: Math.min(n, a),
      y: Math.min(i, o),
      width: Math.abs(a - n),
      height: Math.abs(o - i),
    };
  },
  dk = function (t) {
    var r = t.x1,
      n = t.y1,
      i = t.x2,
      a = t.y2;
    return Ix({ x: r, y: n }, { x: i, y: a });
  },
  kx = (function () {
    function e(t) {
      (fk(this, e), (this.scale = t));
    }
    return hk(
      e,
      [
        {
          key: "domain",
          get: function () {
            return this.scale.domain;
          },
        },
        {
          key: "range",
          get: function () {
            return this.scale.range;
          },
        },
        {
          key: "rangeMin",
          get: function () {
            return this.range()[0];
          },
        },
        {
          key: "rangeMax",
          get: function () {
            return this.range()[1];
          },
        },
        {
          key: "bandwidth",
          get: function () {
            return this.scale.bandwidth;
          },
        },
        {
          key: "apply",
          value: function (r) {
            var n =
                arguments.length > 1 && arguments[1] !== void 0
                  ? arguments[1]
                  : {},
              i = n.bandAware,
              a = n.position;
            if (r !== void 0) {
              if (a)
                switch (a) {
                  case "start":
                    return this.scale(r);
                  case "middle": {
                    var o = this.bandwidth ? this.bandwidth() / 2 : 0;
                    return this.scale(r) + o;
                  }
                  case "end": {
                    var u = this.bandwidth ? this.bandwidth() : 0;
                    return this.scale(r) + u;
                  }
                  default:
                    return this.scale(r);
                }
              if (i) {
                var c = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(r) + c;
              }
              return this.scale(r);
            }
          },
        },
        {
          key: "isInRange",
          value: function (r) {
            var n = this.range(),
              i = n[0],
              a = n[n.length - 1];
            return i <= a ? r >= i && r <= a : r >= a && r <= i;
          },
        },
      ],
      [
        {
          key: "create",
          value: function (r) {
            return new e(r);
          },
        },
      ],
    );
  })();
La(kx, "EPS", 1e-4);
var lh = function (t) {
  var r = Object.keys(t).reduce(function (n, i) {
    return Je(Je({}, n), {}, La({}, i, kx.create(t[i])));
  }, {});
  return Je(
    Je({}, r),
    {},
    {
      apply: function (i) {
        var a =
            arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
          o = a.bandAware,
          u = a.position;
        return UI(i, function (c, s) {
          return r[s].apply(c, { bandAware: o, position: u });
        });
      },
      isInRange: function (i) {
        return Tx(i, function (a, o) {
          return r[o].isInRange(a);
        });
      },
    },
  );
};
function vk(e) {
  return ((e % 180) + 180) % 180;
}
var yk = function (t) {
    var r = t.width,
      n = t.height,
      i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
      a = vk(i),
      o = (a * Math.PI) / 180,
      u = Math.atan(n / r),
      c = o > u && o < Math.PI - u ? n / Math.sin(o) : r / Math.cos(o);
    return Math.abs(c);
  },
  Bs,
  Cg;
function mk() {
  if (Cg) return Bs;
  Cg = 1;
  var e = Mt(),
    t = Vn(),
    r = _a();
  function n(i) {
    return function (a, o, u) {
      var c = Object(a);
      if (!t(a)) {
        var s = e(o, 3);
        ((a = r(a)),
          (o = function (l) {
            return s(c[l], l, c);
          }));
      }
      var f = i(a, o, u);
      return f > -1 ? c[s ? a[f] : f] : void 0;
    };
  }
  return ((Bs = n), Bs);
}
var Fs, $g;
function gk() {
  if ($g) return Fs;
  $g = 1;
  var e = _x();
  function t(r) {
    var n = e(r),
      i = n % 1;
    return n === n ? (i ? n - i : n) : 0;
  }
  return ((Fs = t), Fs);
}
var Us, Ig;
function bk() {
  if (Ig) return Us;
  Ig = 1;
  var e = Kb(),
    t = Mt(),
    r = gk(),
    n = Math.max;
  function i(a, o, u) {
    var c = a == null ? 0 : a.length;
    if (!c) return -1;
    var s = u == null ? 0 : r(u);
    return (s < 0 && (s = n(c + s, 0)), e(a, t(o, 3), s));
  }
  return ((Us = i), Us);
}
var Ws, kg;
function xk() {
  if (kg) return Ws;
  kg = 1;
  var e = mk(),
    t = bk(),
    r = e(t);
  return ((Ws = r), Ws);
}
var wk = xk();
const Ok = ce(wk);
var _k = sb();
const Sk = ce(_k);
var Ak = Sk(
    function (e) {
      return { x: e.left, y: e.top, width: e.width, height: e.height };
    },
    function (e) {
      return ["l", e.left, "t", e.top, "w", e.width, "h", e.height].join("");
    },
  ),
  fh = R.createContext(void 0),
  hh = R.createContext(void 0),
  Nx = R.createContext(void 0),
  Dx = R.createContext({}),
  Rx = R.createContext(void 0),
  qx = R.createContext(0),
  Lx = R.createContext(0),
  Ng = function (t) {
    var r = t.state,
      n = r.xAxisMap,
      i = r.yAxisMap,
      a = r.offset,
      o = t.clipPathId,
      u = t.children,
      c = t.width,
      s = t.height,
      f = Ak(a);
    return T.createElement(
      fh.Provider,
      { value: n },
      T.createElement(
        hh.Provider,
        { value: i },
        T.createElement(
          Dx.Provider,
          { value: a },
          T.createElement(
            Nx.Provider,
            { value: f },
            T.createElement(
              Rx.Provider,
              { value: o },
              T.createElement(
                qx.Provider,
                { value: s },
                T.createElement(Lx.Provider, { value: c }, u),
              ),
            ),
          ),
        ),
      ),
    );
  },
  Pk = function () {
    return R.useContext(Rx);
  },
  Bx = function (t) {
    var r = R.useContext(fh);
    r == null && Xt();
    var n = r[t];
    return (n == null && Xt(), n);
  },
  Tk = function () {
    var t = R.useContext(fh);
    return At(t);
  },
  Ek = function () {
    var t = R.useContext(hh),
      r = Ok(t, function (n) {
        return Tx(n.domain, Number.isFinite);
      });
    return r || At(t);
  },
  Fx = function (t) {
    var r = R.useContext(hh);
    r == null && Xt();
    var n = r[t];
    return (n == null && Xt(), n);
  },
  jk = function () {
    var t = R.useContext(Nx);
    return t;
  },
  Mk = function () {
    return R.useContext(Dx);
  },
  ph = function () {
    return R.useContext(Lx);
  },
  dh = function () {
    return R.useContext(qx);
  };
function Tr(e) {
  "@babel/helpers - typeof";
  return (
    (Tr =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Tr(e)
  );
}
function Ck(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function $k(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, Wx(n.key), n));
  }
}
function Ik(e, t, r) {
  return (
    t && $k(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function kk(e, t, r) {
  return (
    (t = aa(t)),
    Nk(
      e,
      Ux() ? Reflect.construct(t, r || [], aa(e).constructor) : t.apply(e, r),
    )
  );
}
function Nk(e, t) {
  if (t && (Tr(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return Dk(e);
}
function Dk(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function Ux() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (Ux = function () {
    return !!e;
  })();
}
function aa(e) {
  return (
    (aa = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    aa(e)
  );
}
function Rk(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Xl(e, t));
}
function Xl(e, t) {
  return (
    (Xl = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    Xl(e, t)
  );
}
function Dg(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Rg(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Dg(Object(r), !0).forEach(function (n) {
          vh(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Dg(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function vh(e, t, r) {
  return (
    (t = Wx(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Wx(e) {
  var t = qk(e, "string");
  return Tr(t) == "symbol" ? t : t + "";
}
function qk(e, t) {
  if (Tr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Tr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function Lk(e, t) {
  return Wk(e) || Uk(e, t) || Fk(e, t) || Bk();
}
function Bk() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Fk(e, t) {
  if (e) {
    if (typeof e == "string") return qg(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return qg(e, t);
  }
}
function qg(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function Uk(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      i,
      a,
      o,
      u = [],
      c = !0,
      s = !1;
    try {
      if (((a = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t);
          c = !0
        );
    } catch (f) {
      ((s = !0), (i = f));
    } finally {
      try {
        if (!c && r.return != null && ((o = r.return()), Object(o) !== o))
          return;
      } finally {
        if (s) throw i;
      }
    }
    return u;
  }
}
function Wk(e) {
  if (Array.isArray(e)) return e;
}
function Yl() {
  return (
    (Yl = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Yl.apply(this, arguments)
  );
}
var zk = function (t, r) {
    var n;
    return (
      T.isValidElement(t)
        ? (n = T.cloneElement(t, r))
        : Z(t)
          ? (n = t(r))
          : (n = T.createElement(
              "line",
              Yl({}, r, { className: "recharts-reference-line-line" }),
            )),
      n
    );
  },
  Hk = function (t, r, n, i, a, o, u, c, s) {
    var f = a.x,
      l = a.y,
      h = a.width,
      d = a.height;
    if (n) {
      var y = s.y,
        v = t.y.apply(y, { position: o });
      if (ot(s, "discard") && !t.y.isInRange(v)) return null;
      var p = [
        { x: f + h, y: v },
        { x: f, y: v },
      ];
      return c === "left" ? p.reverse() : p;
    }
    if (r) {
      var b = s.x,
        x = t.x.apply(b, { position: o });
      if (ot(s, "discard") && !t.x.isInRange(x)) return null;
      var w = [
        { x, y: l + d },
        { x, y: l },
      ];
      return u === "top" ? w.reverse() : w;
    }
    if (i) {
      var O = s.segment,
        m = O.map(function (g) {
          return t.apply(g, { position: o });
        });
      return ot(s, "discard") &&
        qI(m, function (g) {
          return !t.isInRange(g);
        })
        ? null
        : m;
    }
    return null;
  };
function Gk(e) {
  var t = e.x,
    r = e.y,
    n = e.segment,
    i = e.xAxisId,
    a = e.yAxisId,
    o = e.shape,
    u = e.className,
    c = e.alwaysShow,
    s = Pk(),
    f = Bx(i),
    l = Fx(a),
    h = jk();
  if (!s || !h) return null;
  dt(
    c === void 0,
    'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.',
  );
  var d = lh({ x: f.scale, y: l.scale }),
    y = Oe(t),
    v = Oe(r),
    p = n && n.length === 2,
    b = Hk(d, y, v, p, h, e.position, f.orientation, l.orientation, e);
  if (!b) return null;
  var x = Lk(b, 2),
    w = x[0],
    O = w.x,
    m = w.y,
    g = x[1],
    _ = g.x,
    S = g.y,
    A = ot(e, "hidden") ? "url(#".concat(s, ")") : void 0,
    $ = Rg(Rg({ clipPath: A }, Q(e, !0)), {}, { x1: O, y1: m, x2: _, y2: S });
  return T.createElement(
    de,
    { className: te("recharts-reference-line", u) },
    zk(o, $),
    je.renderCallByParent(e, dk({ x1: O, y1: m, x2: _, y2: S })),
  );
}
var yh = (function (e) {
  function t() {
    return (Ck(this, t), kk(this, t, arguments));
  }
  return (
    Rk(t, e),
    Ik(t, [
      {
        key: "render",
        value: function () {
          return T.createElement(Gk, this.props);
        },
      },
    ])
  );
})(T.Component);
vh(yh, "displayName", "ReferenceLine");
vh(yh, "defaultProps", {
  isFront: !1,
  ifOverflow: "discard",
  xAxisId: 0,
  yAxisId: 0,
  fill: "none",
  stroke: "#ccc",
  fillOpacity: 1,
  strokeWidth: 1,
  position: "middle",
});
function Zl() {
  return (
    (Zl = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Zl.apply(this, arguments)
  );
}
function Er(e) {
  "@babel/helpers - typeof";
  return (
    (Er =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Er(e)
  );
}
function Lg(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Bg(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Lg(Object(r), !0).forEach(function (n) {
          Ba(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Lg(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function Kk(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Vk(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, Hx(n.key), n));
  }
}
function Xk(e, t, r) {
  return (
    t && Vk(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function Yk(e, t, r) {
  return (
    (t = oa(t)),
    Zk(
      e,
      zx() ? Reflect.construct(t, r || [], oa(e).constructor) : t.apply(e, r),
    )
  );
}
function Zk(e, t) {
  if (t && (Er(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return Jk(e);
}
function Jk(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function zx() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (zx = function () {
    return !!e;
  })();
}
function oa(e) {
  return (
    (oa = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    oa(e)
  );
}
function Qk(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Jl(e, t));
}
function Jl(e, t) {
  return (
    (Jl = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    Jl(e, t)
  );
}
function Ba(e, t, r) {
  return (
    (t = Hx(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Hx(e) {
  var t = eN(e, "string");
  return Er(t) == "symbol" ? t : t + "";
}
function eN(e, t) {
  if (Er(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Er(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var tN = function (t) {
    var r = t.x,
      n = t.y,
      i = t.xAxis,
      a = t.yAxis,
      o = lh({ x: i.scale, y: a.scale }),
      u = o.apply({ x: r, y: n }, { bandAware: !0 });
    return ot(t, "discard") && !o.isInRange(u) ? null : u;
  },
  Fa = (function (e) {
    function t() {
      return (Kk(this, t), Yk(this, t, arguments));
    }
    return (
      Qk(t, e),
      Xk(t, [
        {
          key: "render",
          value: function () {
            var n = this.props,
              i = n.x,
              a = n.y,
              o = n.r,
              u = n.alwaysShow,
              c = n.clipPathId,
              s = Oe(i),
              f = Oe(a);
            if (
              (dt(
                u === void 0,
                'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.',
              ),
              !s || !f)
            )
              return null;
            var l = tN(this.props);
            if (!l) return null;
            var h = l.x,
              d = l.y,
              y = this.props,
              v = y.shape,
              p = y.className,
              b = ot(this.props, "hidden") ? "url(#".concat(c, ")") : void 0,
              x = Bg(
                Bg({ clipPath: b }, Q(this.props, !0)),
                {},
                { cx: h, cy: d },
              );
            return T.createElement(
              de,
              { className: te("recharts-reference-dot", p) },
              t.renderDot(v, x),
              je.renderCallByParent(this.props, {
                x: h - o,
                y: d - o,
                width: 2 * o,
                height: 2 * o,
              }),
            );
          },
        },
      ])
    );
  })(T.Component);
Ba(Fa, "displayName", "ReferenceDot");
Ba(Fa, "defaultProps", {
  isFront: !1,
  ifOverflow: "discard",
  xAxisId: 0,
  yAxisId: 0,
  r: 10,
  fill: "#fff",
  stroke: "#ccc",
  fillOpacity: 1,
  strokeWidth: 1,
});
Ba(Fa, "renderDot", function (e, t) {
  var r;
  return (
    T.isValidElement(e)
      ? (r = T.cloneElement(e, t))
      : Z(e)
        ? (r = e(t))
        : (r = T.createElement(
            sh,
            Zl({}, t, {
              cx: t.cx,
              cy: t.cy,
              className: "recharts-reference-dot-dot",
            }),
          )),
    r
  );
});
function Ql() {
  return (
    (Ql = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Ql.apply(this, arguments)
  );
}
function jr(e) {
  "@babel/helpers - typeof";
  return (
    (jr =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    jr(e)
  );
}
function Fg(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Ug(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Fg(Object(r), !0).forEach(function (n) {
          Ua(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Fg(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function rN(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function nN(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, Kx(n.key), n));
  }
}
function iN(e, t, r) {
  return (
    t && nN(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function aN(e, t, r) {
  return (
    (t = ua(t)),
    oN(
      e,
      Gx() ? Reflect.construct(t, r || [], ua(e).constructor) : t.apply(e, r),
    )
  );
}
function oN(e, t) {
  if (t && (jr(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return uN(e);
}
function uN(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function Gx() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (Gx = function () {
    return !!e;
  })();
}
function ua(e) {
  return (
    (ua = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    ua(e)
  );
}
function cN(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && ef(e, t));
}
function ef(e, t) {
  return (
    (ef = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    ef(e, t)
  );
}
function Ua(e, t, r) {
  return (
    (t = Kx(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Kx(e) {
  var t = sN(e, "string");
  return jr(t) == "symbol" ? t : t + "";
}
function sN(e, t) {
  if (jr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (jr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var lN = function (t, r, n, i, a) {
    var o = a.x1,
      u = a.x2,
      c = a.y1,
      s = a.y2,
      f = a.xAxis,
      l = a.yAxis;
    if (!f || !l) return null;
    var h = lh({ x: f.scale, y: l.scale }),
      d = {
        x: t ? h.x.apply(o, { position: "start" }) : h.x.rangeMin,
        y: n ? h.y.apply(c, { position: "start" }) : h.y.rangeMin,
      },
      y = {
        x: r ? h.x.apply(u, { position: "end" }) : h.x.rangeMax,
        y: i ? h.y.apply(s, { position: "end" }) : h.y.rangeMax,
      };
    return ot(a, "discard") && (!h.isInRange(d) || !h.isInRange(y))
      ? null
      : Ix(d, y);
  },
  Wa = (function (e) {
    function t() {
      return (rN(this, t), aN(this, t, arguments));
    }
    return (
      cN(t, e),
      iN(t, [
        {
          key: "render",
          value: function () {
            var n = this.props,
              i = n.x1,
              a = n.x2,
              o = n.y1,
              u = n.y2,
              c = n.className,
              s = n.alwaysShow,
              f = n.clipPathId;
            dt(
              s === void 0,
              'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.',
            );
            var l = Oe(i),
              h = Oe(a),
              d = Oe(o),
              y = Oe(u),
              v = this.props.shape;
            if (!l && !h && !d && !y && !v) return null;
            var p = lN(l, h, d, y, this.props);
            if (!p && !v) return null;
            var b = ot(this.props, "hidden") ? "url(#".concat(f, ")") : void 0;
            return T.createElement(
              de,
              { className: te("recharts-reference-area", c) },
              t.renderRect(v, Ug(Ug({ clipPath: b }, Q(this.props, !0)), p)),
              je.renderCallByParent(this.props, p),
            );
          },
        },
      ])
    );
  })(T.Component);
Ua(Wa, "displayName", "ReferenceArea");
Ua(Wa, "defaultProps", {
  isFront: !1,
  ifOverflow: "discard",
  xAxisId: 0,
  yAxisId: 0,
  r: 10,
  fill: "#ccc",
  fillOpacity: 0.5,
  stroke: "none",
  strokeWidth: 1,
});
Ua(Wa, "renderRect", function (e, t) {
  var r;
  return (
    T.isValidElement(e)
      ? (r = T.cloneElement(e, t))
      : Z(e)
        ? (r = e(t))
        : (r = T.createElement(
            ch,
            Ql({}, t, { className: "recharts-reference-area-rect" }),
          )),
    r
  );
});
function Vx(e, t, r) {
  if (t < 1) return [];
  if (t === 1 && r === void 0) return e;
  for (var n = [], i = 0; i < e.length; i += t) n.push(e[i]);
  return n;
}
function fN(e, t, r) {
  var n = { width: e.width + t.width, height: e.height + t.height };
  return yk(n, r);
}
function hN(e, t, r) {
  var n = r === "width",
    i = e.x,
    a = e.y,
    o = e.width,
    u = e.height;
  return t === 1
    ? { start: n ? i : a, end: n ? i + o : a + u }
    : { start: n ? i + o : a + u, end: n ? i : a };
}
function ca(e, t, r, n, i) {
  if (e * t < e * n || e * t > e * i) return !1;
  var a = r();
  return e * (t - (e * a) / 2 - n) >= 0 && e * (t + (e * a) / 2 - i) <= 0;
}
function pN(e, t) {
  return Vx(e, t + 1);
}
function dN(e, t, r, n, i) {
  for (
    var a = (n || []).slice(),
      o = t.start,
      u = t.end,
      c = 0,
      s = 1,
      f = o,
      l = function () {
        var y = n == null ? void 0 : n[c];
        if (y === void 0) return { v: Vx(n, s) };
        var v = c,
          p,
          b = function () {
            return (p === void 0 && (p = r(y, v)), p);
          },
          x = y.coordinate,
          w = c === 0 || ca(e, x, b, f, u);
        (w || ((c = 0), (f = o), (s += 1)),
          w && ((f = x + e * (b() / 2 + i)), (c += s)));
      },
      h;
    s <= a.length;
  )
    if (((h = l()), h)) return h.v;
  return [];
}
function Un(e) {
  "@babel/helpers - typeof";
  return (
    (Un =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Un(e)
  );
}
function Wg(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Ee(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Wg(Object(r), !0).forEach(function (n) {
          vN(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Wg(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function vN(e, t, r) {
  return (
    (t = yN(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function yN(e) {
  var t = mN(e, "string");
  return Un(t) == "symbol" ? t : t + "";
}
function mN(e, t) {
  if (Un(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Un(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function gN(e, t, r, n, i) {
  for (
    var a = (n || []).slice(),
      o = a.length,
      u = t.start,
      c = t.end,
      s = function (h) {
        var d = a[h],
          y,
          v = function () {
            return (y === void 0 && (y = r(d, h)), y);
          };
        if (h === o - 1) {
          var p = e * (d.coordinate + (e * v()) / 2 - c);
          a[h] = d = Ee(
            Ee({}, d),
            {},
            { tickCoord: p > 0 ? d.coordinate - p * e : d.coordinate },
          );
        } else a[h] = d = Ee(Ee({}, d), {}, { tickCoord: d.coordinate });
        var b = ca(e, d.tickCoord, v, u, c);
        b &&
          ((c = d.tickCoord - e * (v() / 2 + i)),
          (a[h] = Ee(Ee({}, d), {}, { isShow: !0 })));
      },
      f = o - 1;
    f >= 0;
    f--
  )
    s(f);
  return a;
}
function bN(e, t, r, n, i, a) {
  var o = (n || []).slice(),
    u = o.length,
    c = t.start,
    s = t.end;
  if (a) {
    var f = n[u - 1],
      l = r(f, u - 1),
      h = e * (f.coordinate + (e * l) / 2 - s);
    o[u - 1] = f = Ee(
      Ee({}, f),
      {},
      { tickCoord: h > 0 ? f.coordinate - h * e : f.coordinate },
    );
    var d = ca(
      e,
      f.tickCoord,
      function () {
        return l;
      },
      c,
      s,
    );
    d &&
      ((s = f.tickCoord - e * (l / 2 + i)),
      (o[u - 1] = Ee(Ee({}, f), {}, { isShow: !0 })));
  }
  for (
    var y = a ? u - 1 : u,
      v = function (x) {
        var w = o[x],
          O,
          m = function () {
            return (O === void 0 && (O = r(w, x)), O);
          };
        if (x === 0) {
          var g = e * (w.coordinate - (e * m()) / 2 - c);
          o[x] = w = Ee(
            Ee({}, w),
            {},
            { tickCoord: g < 0 ? w.coordinate - g * e : w.coordinate },
          );
        } else o[x] = w = Ee(Ee({}, w), {}, { tickCoord: w.coordinate });
        var _ = ca(e, w.tickCoord, m, c, s);
        _ &&
          ((c = w.tickCoord + e * (m() / 2 + i)),
          (o[x] = Ee(Ee({}, w), {}, { isShow: !0 })));
      },
      p = 0;
    p < y;
    p++
  )
    v(p);
  return o;
}
function mh(e, t, r) {
  var n = e.tick,
    i = e.ticks,
    a = e.viewBox,
    o = e.minTickGap,
    u = e.orientation,
    c = e.interval,
    s = e.tickFormatter,
    f = e.unit,
    l = e.angle;
  if (!i || !i.length || !n) return [];
  if (q(c) || Fr.isSsr) return pN(i, typeof c == "number" && q(c) ? c : 0);
  var h = [],
    d = u === "top" || u === "bottom" ? "width" : "height",
    y =
      f && d === "width"
        ? an(f, { fontSize: t, letterSpacing: r })
        : { width: 0, height: 0 },
    v = function (w, O) {
      var m = Z(s) ? s(w.value, O) : w.value;
      return d === "width"
        ? fN(an(m, { fontSize: t, letterSpacing: r }), y, l)
        : an(m, { fontSize: t, letterSpacing: r })[d];
    },
    p = i.length >= 2 ? rt(i[1].coordinate - i[0].coordinate) : 1,
    b = hN(a, p, d);
  return c === "equidistantPreserveStart"
    ? dN(p, b, v, i, o)
    : (c === "preserveStart" || c === "preserveStartEnd"
        ? (h = bN(p, b, v, i, o, c === "preserveStartEnd"))
        : (h = gN(p, b, v, i, o)),
      h.filter(function (x) {
        return x.isShow;
      }));
}
var xN = ["viewBox"],
  wN = ["viewBox"],
  ON = ["ticks"];
function Mr(e) {
  "@babel/helpers - typeof";
  return (
    (Mr =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Mr(e)
  );
}
function cr() {
  return (
    (cr = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    cr.apply(this, arguments)
  );
}
function zg(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function xe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? zg(Object(r), !0).forEach(function (n) {
          gh(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : zg(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function zs(e, t) {
  if (e == null) return {};
  var r = _N(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function _N(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function SN(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Hg(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, Yx(n.key), n));
  }
}
function AN(e, t, r) {
  return (
    t && Hg(e.prototype, t),
    r && Hg(e, r),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function PN(e, t, r) {
  return (
    (t = sa(t)),
    TN(
      e,
      Xx() ? Reflect.construct(t, r || [], sa(e).constructor) : t.apply(e, r),
    )
  );
}
function TN(e, t) {
  if (t && (Mr(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return EN(e);
}
function EN(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function Xx() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (Xx = function () {
    return !!e;
  })();
}
function sa(e) {
  return (
    (sa = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    sa(e)
  );
}
function jN(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && tf(e, t));
}
function tf(e, t) {
  return (
    (tf = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    tf(e, t)
  );
}
function gh(e, t, r) {
  return (
    (t = Yx(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Yx(e) {
  var t = MN(e, "string");
  return Mr(t) == "symbol" ? t : t + "";
}
function MN(e, t) {
  if (Mr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Mr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var Hr = (function (e) {
  function t(r) {
    var n;
    return (
      SN(this, t),
      (n = PN(this, t, [r])),
      (n.state = { fontSize: "", letterSpacing: "" }),
      n
    );
  }
  return (
    jN(t, e),
    AN(
      t,
      [
        {
          key: "shouldComponentUpdate",
          value: function (n, i) {
            var a = n.viewBox,
              o = zs(n, xN),
              u = this.props,
              c = u.viewBox,
              s = zs(u, wN);
            return !lr(a, c) || !lr(o, s) || !lr(i, this.state);
          },
        },
        {
          key: "componentDidMount",
          value: function () {
            var n = this.layerReference;
            if (n) {
              var i = n.getElementsByClassName(
                "recharts-cartesian-axis-tick-value",
              )[0];
              i &&
                this.setState({
                  fontSize: window.getComputedStyle(i).fontSize,
                  letterSpacing: window.getComputedStyle(i).letterSpacing,
                });
            }
          },
        },
        {
          key: "getTickLineCoord",
          value: function (n) {
            var i = this.props,
              a = i.x,
              o = i.y,
              u = i.width,
              c = i.height,
              s = i.orientation,
              f = i.tickSize,
              l = i.mirror,
              h = i.tickMargin,
              d,
              y,
              v,
              p,
              b,
              x,
              w = l ? -1 : 1,
              O = n.tickSize || f,
              m = q(n.tickCoord) ? n.tickCoord : n.coordinate;
            switch (s) {
              case "top":
                ((d = y = n.coordinate),
                  (p = o + +!l * c),
                  (v = p - w * O),
                  (x = v - w * h),
                  (b = m));
                break;
              case "left":
                ((v = p = n.coordinate),
                  (y = a + +!l * u),
                  (d = y - w * O),
                  (b = d - w * h),
                  (x = m));
                break;
              case "right":
                ((v = p = n.coordinate),
                  (y = a + +l * u),
                  (d = y + w * O),
                  (b = d + w * h),
                  (x = m));
                break;
              default:
                ((d = y = n.coordinate),
                  (p = o + +l * c),
                  (v = p + w * O),
                  (x = v + w * h),
                  (b = m));
                break;
            }
            return {
              line: { x1: d, y1: v, x2: y, y2: p },
              tick: { x: b, y: x },
            };
          },
        },
        {
          key: "getTickTextAnchor",
          value: function () {
            var n = this.props,
              i = n.orientation,
              a = n.mirror,
              o;
            switch (i) {
              case "left":
                o = a ? "start" : "end";
                break;
              case "right":
                o = a ? "end" : "start";
                break;
              default:
                o = "middle";
                break;
            }
            return o;
          },
        },
        {
          key: "getTickVerticalAnchor",
          value: function () {
            var n = this.props,
              i = n.orientation,
              a = n.mirror,
              o = "end";
            switch (i) {
              case "left":
              case "right":
                o = "middle";
                break;
              case "top":
                o = a ? "start" : "end";
                break;
              default:
                o = a ? "end" : "start";
                break;
            }
            return o;
          },
        },
        {
          key: "renderAxisLine",
          value: function () {
            var n = this.props,
              i = n.x,
              a = n.y,
              o = n.width,
              u = n.height,
              c = n.orientation,
              s = n.mirror,
              f = n.axisLine,
              l = xe(
                xe(xe({}, Q(this.props, !1)), Q(f, !1)),
                {},
                { fill: "none" },
              );
            if (c === "top" || c === "bottom") {
              var h = +((c === "top" && !s) || (c === "bottom" && s));
              l = xe(
                xe({}, l),
                {},
                { x1: i, y1: a + h * u, x2: i + o, y2: a + h * u },
              );
            } else {
              var d = +((c === "left" && !s) || (c === "right" && s));
              l = xe(
                xe({}, l),
                {},
                { x1: i + d * o, y1: a, x2: i + d * o, y2: a + u },
              );
            }
            return T.createElement(
              "line",
              cr({}, l, {
                className: te(
                  "recharts-cartesian-axis-line",
                  Ge(f, "className"),
                ),
              }),
            );
          },
        },
        {
          key: "renderTicks",
          value: function (n, i, a) {
            var o = this,
              u = this.props,
              c = u.tickLine,
              s = u.stroke,
              f = u.tick,
              l = u.tickFormatter,
              h = u.unit,
              d = mh(xe(xe({}, this.props), {}, { ticks: n }), i, a),
              y = this.getTickTextAnchor(),
              v = this.getTickVerticalAnchor(),
              p = Q(this.props, !1),
              b = Q(f, !1),
              x = xe(xe({}, p), {}, { fill: "none" }, Q(c, !1)),
              w = d.map(function (O, m) {
                var g = o.getTickLineCoord(O),
                  _ = g.line,
                  S = g.tick,
                  A = xe(
                    xe(
                      xe(
                        xe({ textAnchor: y, verticalAnchor: v }, p),
                        {},
                        { stroke: "none", fill: s },
                        b,
                      ),
                      S,
                    ),
                    {},
                    {
                      index: m,
                      payload: O,
                      visibleTicksCount: d.length,
                      tickFormatter: l,
                    },
                  );
                return T.createElement(
                  de,
                  cr(
                    {
                      className: "recharts-cartesian-axis-tick",
                      key: "tick-"
                        .concat(O.value, "-")
                        .concat(O.coordinate, "-")
                        .concat(O.tickCoord),
                    },
                    gi(o.props, O, m),
                  ),
                  c &&
                    T.createElement(
                      "line",
                      cr({}, x, _, {
                        className: te(
                          "recharts-cartesian-axis-tick-line",
                          Ge(c, "className"),
                        ),
                      }),
                    ),
                  f &&
                    t.renderTickItem(
                      f,
                      A,
                      "".concat(Z(l) ? l(O.value, m) : O.value).concat(h || ""),
                    ),
                );
              });
            return T.createElement(
              "g",
              { className: "recharts-cartesian-axis-ticks" },
              w,
            );
          },
        },
        {
          key: "render",
          value: function () {
            var n = this,
              i = this.props,
              a = i.axisLine,
              o = i.width,
              u = i.height,
              c = i.ticksGenerator,
              s = i.className,
              f = i.hide;
            if (f) return null;
            var l = this.props,
              h = l.ticks,
              d = zs(l, ON),
              y = h;
            return (
              Z(c) && (y = h && h.length > 0 ? c(this.props) : c(d)),
              o <= 0 || u <= 0 || !y || !y.length
                ? null
                : T.createElement(
                    de,
                    {
                      className: te("recharts-cartesian-axis", s),
                      ref: function (p) {
                        n.layerReference = p;
                      },
                    },
                    a && this.renderAxisLine(),
                    this.renderTicks(
                      y,
                      this.state.fontSize,
                      this.state.letterSpacing,
                    ),
                    je.renderCallByParent(this.props),
                  )
            );
          },
        },
      ],
      [
        {
          key: "renderTickItem",
          value: function (n, i, a) {
            var o,
              u = te(i.className, "recharts-cartesian-axis-tick-value");
            return (
              T.isValidElement(n)
                ? (o = T.cloneElement(n, xe(xe({}, i), {}, { className: u })))
                : Z(n)
                  ? (o = n(xe(xe({}, i), {}, { className: u })))
                  : (o = T.createElement(
                      ji,
                      cr({}, i, {
                        className: "recharts-cartesian-axis-tick-value",
                      }),
                      a,
                    )),
              o
            );
          },
        },
      ],
    )
  );
})(R.Component);
gh(Hr, "displayName", "CartesianAxis");
gh(Hr, "defaultProps", {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  viewBox: { x: 0, y: 0, width: 0, height: 0 },
  orientation: "bottom",
  ticks: [],
  stroke: "#666",
  tickLine: !0,
  axisLine: !0,
  tick: !0,
  mirror: !1,
  minTickGap: 5,
  tickSize: 6,
  tickMargin: 2,
  interval: "preserveEnd",
});
var CN = ["x1", "y1", "x2", "y2", "key"],
  $N = ["offset"];
function Yt(e) {
  "@babel/helpers - typeof";
  return (
    (Yt =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Yt(e)
  );
}
function Gg(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Me(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Gg(Object(r), !0).forEach(function (n) {
          IN(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Gg(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function IN(e, t, r) {
  return (
    (t = kN(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function kN(e) {
  var t = NN(e, "string");
  return Yt(t) == "symbol" ? t : t + "";
}
function NN(e, t) {
  if (Yt(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Yt(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Wt() {
  return (
    (Wt = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Wt.apply(this, arguments)
  );
}
function Kg(e, t) {
  if (e == null) return {};
  var r = DN(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function DN(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var RN = function (t) {
  var r = t.fill;
  if (!r || r === "none") return null;
  var n = t.fillOpacity,
    i = t.x,
    a = t.y,
    o = t.width,
    u = t.height,
    c = t.ry;
  return T.createElement("rect", {
    x: i,
    y: a,
    ry: c,
    width: o,
    height: u,
    stroke: "none",
    fill: r,
    fillOpacity: n,
    className: "recharts-cartesian-grid-bg",
  });
};
function Zx(e, t) {
  var r;
  if (T.isValidElement(e)) r = T.cloneElement(e, t);
  else if (Z(e)) r = e(t);
  else {
    var n = t.x1,
      i = t.y1,
      a = t.x2,
      o = t.y2,
      u = t.key,
      c = Kg(t, CN),
      s = Q(c, !1);
    s.offset;
    var f = Kg(s, $N);
    r = T.createElement(
      "line",
      Wt({}, f, { x1: n, y1: i, x2: a, y2: o, fill: "none", key: u }),
    );
  }
  return r;
}
function qN(e) {
  var t = e.x,
    r = e.width,
    n = e.horizontal,
    i = n === void 0 ? !0 : n,
    a = e.horizontalPoints;
  if (!i || !a || !a.length) return null;
  var o = a.map(function (u, c) {
    var s = Me(
      Me({}, e),
      {},
      { x1: t, y1: u, x2: t + r, y2: u, key: "line-".concat(c), index: c },
    );
    return Zx(i, s);
  });
  return T.createElement(
    "g",
    { className: "recharts-cartesian-grid-horizontal" },
    o,
  );
}
function LN(e) {
  var t = e.y,
    r = e.height,
    n = e.vertical,
    i = n === void 0 ? !0 : n,
    a = e.verticalPoints;
  if (!i || !a || !a.length) return null;
  var o = a.map(function (u, c) {
    var s = Me(
      Me({}, e),
      {},
      { x1: u, y1: t, x2: u, y2: t + r, key: "line-".concat(c), index: c },
    );
    return Zx(i, s);
  });
  return T.createElement(
    "g",
    { className: "recharts-cartesian-grid-vertical" },
    o,
  );
}
function BN(e) {
  var t = e.horizontalFill,
    r = e.fillOpacity,
    n = e.x,
    i = e.y,
    a = e.width,
    o = e.height,
    u = e.horizontalPoints,
    c = e.horizontal,
    s = c === void 0 ? !0 : c;
  if (!s || !t || !t.length) return null;
  var f = u
    .map(function (h) {
      return Math.round(h + i - i);
    })
    .sort(function (h, d) {
      return h - d;
    });
  i !== f[0] && f.unshift(0);
  var l = f.map(function (h, d) {
    var y = !f[d + 1],
      v = y ? i + o - h : f[d + 1] - h;
    if (v <= 0) return null;
    var p = d % t.length;
    return T.createElement("rect", {
      key: "react-".concat(d),
      y: h,
      x: n,
      height: v,
      width: a,
      stroke: "none",
      fill: t[p],
      fillOpacity: r,
      className: "recharts-cartesian-grid-bg",
    });
  });
  return T.createElement(
    "g",
    { className: "recharts-cartesian-gridstripes-horizontal" },
    l,
  );
}
function FN(e) {
  var t = e.vertical,
    r = t === void 0 ? !0 : t,
    n = e.verticalFill,
    i = e.fillOpacity,
    a = e.x,
    o = e.y,
    u = e.width,
    c = e.height,
    s = e.verticalPoints;
  if (!r || !n || !n.length) return null;
  var f = s
    .map(function (h) {
      return Math.round(h + a - a);
    })
    .sort(function (h, d) {
      return h - d;
    });
  a !== f[0] && f.unshift(0);
  var l = f.map(function (h, d) {
    var y = !f[d + 1],
      v = y ? a + u - h : f[d + 1] - h;
    if (v <= 0) return null;
    var p = d % n.length;
    return T.createElement("rect", {
      key: "react-".concat(d),
      x: h,
      y: o,
      width: v,
      height: c,
      stroke: "none",
      fill: n[p],
      fillOpacity: i,
      className: "recharts-cartesian-grid-bg",
    });
  });
  return T.createElement(
    "g",
    { className: "recharts-cartesian-gridstripes-vertical" },
    l,
  );
}
var UN = function (t, r) {
    var n = t.xAxis,
      i = t.width,
      a = t.height,
      o = t.offset;
    return lx(
      mh(
        Me(
          Me(Me({}, Hr.defaultProps), n),
          {},
          { ticks: ht(n, !0), viewBox: { x: 0, y: 0, width: i, height: a } },
        ),
      ),
      o.left,
      o.left + o.width,
      r,
    );
  },
  WN = function (t, r) {
    var n = t.yAxis,
      i = t.width,
      a = t.height,
      o = t.offset;
    return lx(
      mh(
        Me(
          Me(Me({}, Hr.defaultProps), n),
          {},
          { ticks: ht(n, !0), viewBox: { x: 0, y: 0, width: i, height: a } },
        ),
      ),
      o.top,
      o.top + o.height,
      r,
    );
  },
  ar = {
    horizontal: !0,
    vertical: !0,
    stroke: "#ccc",
    fill: "none",
    verticalFill: [],
    horizontalFill: [],
  };
function rf(e) {
  var t,
    r,
    n,
    i,
    a,
    o,
    u = ph(),
    c = dh(),
    s = Mk(),
    f = Me(
      Me({}, e),
      {},
      {
        stroke: (t = e.stroke) !== null && t !== void 0 ? t : ar.stroke,
        fill: (r = e.fill) !== null && r !== void 0 ? r : ar.fill,
        horizontal:
          (n = e.horizontal) !== null && n !== void 0 ? n : ar.horizontal,
        horizontalFill:
          (i = e.horizontalFill) !== null && i !== void 0
            ? i
            : ar.horizontalFill,
        vertical: (a = e.vertical) !== null && a !== void 0 ? a : ar.vertical,
        verticalFill:
          (o = e.verticalFill) !== null && o !== void 0 ? o : ar.verticalFill,
        x: q(e.x) ? e.x : s.left,
        y: q(e.y) ? e.y : s.top,
        width: q(e.width) ? e.width : s.width,
        height: q(e.height) ? e.height : s.height,
      },
    ),
    l = f.x,
    h = f.y,
    d = f.width,
    y = f.height,
    v = f.syncWithTicks,
    p = f.horizontalValues,
    b = f.verticalValues,
    x = Tk(),
    w = Ek();
  if (
    !q(d) ||
    d <= 0 ||
    !q(y) ||
    y <= 0 ||
    !q(l) ||
    l !== +l ||
    !q(h) ||
    h !== +h
  )
    return null;
  var O = f.verticalCoordinatesGenerator || UN,
    m = f.horizontalCoordinatesGenerator || WN,
    g = f.horizontalPoints,
    _ = f.verticalPoints;
  if ((!g || !g.length) && Z(m)) {
    var S = p && p.length,
      A = m(
        {
          yAxis: w ? Me(Me({}, w), {}, { ticks: S ? p : w.ticks }) : void 0,
          width: u,
          height: c,
          offset: s,
        },
        S ? !0 : v,
      );
    (dt(
      Array.isArray(A),
      "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(
        Yt(A),
        "]",
      ),
    ),
      Array.isArray(A) && (g = A));
  }
  if ((!_ || !_.length) && Z(O)) {
    var $ = b && b.length,
      E = O(
        {
          xAxis: x ? Me(Me({}, x), {}, { ticks: $ ? b : x.ticks }) : void 0,
          width: u,
          height: c,
          offset: s,
        },
        $ ? !0 : v,
      );
    (dt(
      Array.isArray(E),
      "verticalCoordinatesGenerator should return Array but instead it returned [".concat(
        Yt(E),
        "]",
      ),
    ),
      Array.isArray(E) && (_ = E));
  }
  return T.createElement(
    "g",
    { className: "recharts-cartesian-grid" },
    T.createElement(RN, {
      fill: f.fill,
      fillOpacity: f.fillOpacity,
      x: f.x,
      y: f.y,
      width: f.width,
      height: f.height,
      ry: f.ry,
    }),
    T.createElement(
      qN,
      Wt({}, f, { offset: s, horizontalPoints: g, xAxis: x, yAxis: w }),
    ),
    T.createElement(
      LN,
      Wt({}, f, { offset: s, verticalPoints: _, xAxis: x, yAxis: w }),
    ),
    T.createElement(BN, Wt({}, f, { horizontalPoints: g })),
    T.createElement(FN, Wt({}, f, { verticalPoints: _ })),
  );
}
rf.displayName = "CartesianGrid";
var zN = ["type", "layout", "connectNulls", "ref"],
  HN = ["key"];
function Cr(e) {
  "@babel/helpers - typeof";
  return (
    (Cr =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Cr(e)
  );
}
function Vg(e, t) {
  if (e == null) return {};
  var r = GN(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function GN(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function sn() {
  return (
    (sn = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    sn.apply(this, arguments)
  );
}
function Xg(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Re(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Xg(Object(r), !0).forEach(function (n) {
          Qe(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Xg(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function or(e) {
  return YN(e) || XN(e) || VN(e) || KN();
}
function KN() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function VN(e, t) {
  if (e) {
    if (typeof e == "string") return nf(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return nf(e, t);
  }
}
function XN(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function YN(e) {
  if (Array.isArray(e)) return nf(e);
}
function nf(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function ZN(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Yg(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, Qx(n.key), n));
  }
}
function JN(e, t, r) {
  return (
    t && Yg(e.prototype, t),
    r && Yg(e, r),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function QN(e, t, r) {
  return (
    (t = la(t)),
    eD(
      e,
      Jx() ? Reflect.construct(t, r || [], la(e).constructor) : t.apply(e, r),
    )
  );
}
function eD(e, t) {
  if (t && (Cr(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return tD(e);
}
function tD(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function Jx() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (Jx = function () {
    return !!e;
  })();
}
function la(e) {
  return (
    (la = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    la(e)
  );
}
function rD(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && af(e, t));
}
function af(e, t) {
  return (
    (af = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    af(e, t)
  );
}
function Qe(e, t, r) {
  return (
    (t = Qx(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Qx(e) {
  var t = nD(e, "string");
  return Cr(t) == "symbol" ? t : t + "";
}
function nD(e, t) {
  if (Cr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Cr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var ei = (function (e) {
  function t() {
    var r;
    ZN(this, t);
    for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++)
      i[a] = arguments[a];
    return (
      (r = QN(this, t, [].concat(i))),
      Qe(r, "state", { isAnimationFinished: !0, totalLength: 0 }),
      Qe(r, "generateSimpleStrokeDasharray", function (o, u) {
        return "".concat(u, "px ").concat(o - u, "px");
      }),
      Qe(r, "getStrokeDasharray", function (o, u, c) {
        var s = c.reduce(function (b, x) {
          return b + x;
        });
        if (!s) return r.generateSimpleStrokeDasharray(u, o);
        for (
          var f = Math.floor(o / s), l = o % s, h = u - o, d = [], y = 0, v = 0;
          y < c.length;
          v += c[y], ++y
        )
          if (v + c[y] > l) {
            d = [].concat(or(c.slice(0, y)), [l - v]);
            break;
          }
        var p = d.length % 2 === 0 ? [0, h] : [h];
        return []
          .concat(or(t.repeat(c, f)), or(d), p)
          .map(function (b) {
            return "".concat(b, "px");
          })
          .join(", ");
      }),
      Qe(r, "id", Kn("recharts-line-")),
      Qe(r, "pathRef", function (o) {
        r.mainCurve = o;
      }),
      Qe(r, "handleAnimationEnd", function () {
        (r.setState({ isAnimationFinished: !0 }),
          r.props.onAnimationEnd && r.props.onAnimationEnd());
      }),
      Qe(r, "handleAnimationStart", function () {
        (r.setState({ isAnimationFinished: !1 }),
          r.props.onAnimationStart && r.props.onAnimationStart());
      }),
      r
    );
  }
  return (
    rD(t, e),
    JN(
      t,
      [
        {
          key: "componentDidMount",
          value: function () {
            if (this.props.isAnimationActive) {
              var n = this.getTotalLength();
              this.setState({ totalLength: n });
            }
          },
        },
        {
          key: "componentDidUpdate",
          value: function () {
            if (this.props.isAnimationActive) {
              var n = this.getTotalLength();
              n !== this.state.totalLength && this.setState({ totalLength: n });
            }
          },
        },
        {
          key: "getTotalLength",
          value: function () {
            var n = this.mainCurve;
            try {
              return (n && n.getTotalLength && n.getTotalLength()) || 0;
            } catch {
              return 0;
            }
          },
        },
        {
          key: "renderErrorBar",
          value: function (n, i) {
            if (this.props.isAnimationActive && !this.state.isAnimationFinished)
              return null;
            var a = this.props,
              o = a.points,
              u = a.xAxis,
              c = a.yAxis,
              s = a.layout,
              f = a.children,
              l = Ke(f, Qn);
            if (!l) return null;
            var h = function (v, p) {
                return {
                  x: v.x,
                  y: v.y,
                  value: v.value,
                  errorVal: Fe(v.payload, p),
                };
              },
              d = { clipPath: n ? "url(#clipPath-".concat(i, ")") : null };
            return T.createElement(
              de,
              d,
              l.map(function (y) {
                return T.cloneElement(y, {
                  key: "bar-".concat(y.props.dataKey),
                  data: o,
                  xAxis: u,
                  yAxis: c,
                  layout: s,
                  dataPointFormatter: h,
                });
              }),
            );
          },
        },
        {
          key: "renderDots",
          value: function (n, i, a) {
            var o = this.props.isAnimationActive;
            if (o && !this.state.isAnimationFinished) return null;
            var u = this.props,
              c = u.dot,
              s = u.points,
              f = u.dataKey,
              l = Q(this.props, !1),
              h = Q(c, !0),
              d = s.map(function (v, p) {
                var b = Re(
                  Re(Re({ key: "dot-".concat(p), r: 3 }, l), h),
                  {},
                  {
                    index: p,
                    cx: v.x,
                    cy: v.y,
                    value: v.value,
                    dataKey: f,
                    payload: v.payload,
                    points: s,
                  },
                );
                return t.renderDotItem(c, b);
              }),
              y = {
                clipPath: n
                  ? "url(#clipPath-".concat(i ? "" : "dots-").concat(a, ")")
                  : null,
              };
            return T.createElement(
              de,
              sn({ className: "recharts-line-dots", key: "dots" }, y),
              d,
            );
          },
        },
        {
          key: "renderCurveStatically",
          value: function (n, i, a, o) {
            var u = this.props,
              c = u.type,
              s = u.layout,
              f = u.connectNulls;
            u.ref;
            var l = Vg(u, zN),
              h = Re(
                Re(
                  Re({}, Q(l, !0)),
                  {},
                  {
                    fill: "none",
                    className: "recharts-line-curve",
                    clipPath: i ? "url(#clipPath-".concat(a, ")") : null,
                    points: n,
                  },
                  o,
                ),
                {},
                { type: c, layout: s, connectNulls: f },
              );
            return T.createElement(kl, sn({}, h, { pathRef: this.pathRef }));
          },
        },
        {
          key: "renderCurveWithAnimation",
          value: function (n, i) {
            var a = this,
              o = this.props,
              u = o.points,
              c = o.strokeDasharray,
              s = o.isAnimationActive,
              f = o.animationBegin,
              l = o.animationDuration,
              h = o.animationEasing,
              d = o.animationId,
              y = o.animateNewValues,
              v = o.width,
              p = o.height,
              b = this.state,
              x = b.prevPoints,
              w = b.totalLength;
            return T.createElement(
              bt,
              {
                begin: f,
                duration: l,
                isActive: s,
                easing: h,
                from: { t: 0 },
                to: { t: 1 },
                key: "line-".concat(d),
                onAnimationEnd: this.handleAnimationEnd,
                onAnimationStart: this.handleAnimationStart,
              },
              function (O) {
                var m = O.t;
                if (x) {
                  var g = x.length / u.length,
                    _ = u.map(function (P, j) {
                      var C = Math.floor(j * g);
                      if (x[C]) {
                        var M = x[C],
                          k = et(M.x, P.x),
                          N = et(M.y, P.y);
                        return Re(Re({}, P), {}, { x: k(m), y: N(m) });
                      }
                      if (y) {
                        var L = et(v * 2, P.x),
                          B = et(p / 2, P.y);
                        return Re(Re({}, P), {}, { x: L(m), y: B(m) });
                      }
                      return Re(Re({}, P), {}, { x: P.x, y: P.y });
                    });
                  return a.renderCurveStatically(_, n, i);
                }
                var S = et(0, w),
                  A = S(m),
                  $;
                if (c) {
                  var E = ""
                    .concat(c)
                    .split(/[,\s]+/gim)
                    .map(function (P) {
                      return parseFloat(P);
                    });
                  $ = a.getStrokeDasharray(A, w, E);
                } else $ = a.generateSimpleStrokeDasharray(w, A);
                return a.renderCurveStatically(u, n, i, { strokeDasharray: $ });
              },
            );
          },
        },
        {
          key: "renderCurve",
          value: function (n, i) {
            var a = this.props,
              o = a.points,
              u = a.isAnimationActive,
              c = this.state,
              s = c.prevPoints,
              f = c.totalLength;
            return u && o && o.length && ((!s && f > 0) || !ka(s, o))
              ? this.renderCurveWithAnimation(n, i)
              : this.renderCurveStatically(o, n, i);
          },
        },
        {
          key: "render",
          value: function () {
            var n,
              i = this.props,
              a = i.hide,
              o = i.dot,
              u = i.points,
              c = i.className,
              s = i.xAxis,
              f = i.yAxis,
              l = i.top,
              h = i.left,
              d = i.width,
              y = i.height,
              v = i.isAnimationActive,
              p = i.id;
            if (a || !u || !u.length) return null;
            var b = this.state.isAnimationFinished,
              x = u.length === 1,
              w = te("recharts-line", c),
              O = s && s.allowDataOverflow,
              m = f && f.allowDataOverflow,
              g = O || m,
              _ = J(p) ? this.id : p,
              S =
                (n = Q(o, !1)) !== null && n !== void 0
                  ? n
                  : { r: 3, strokeWidth: 2 },
              A = S.r,
              $ = A === void 0 ? 3 : A,
              E = S.strokeWidth,
              P = E === void 0 ? 2 : E,
              j = gO(o) ? o : {},
              C = j.clipDot,
              M = C === void 0 ? !0 : C,
              k = $ * 2 + P;
            return T.createElement(
              de,
              { className: w },
              O || m
                ? T.createElement(
                    "defs",
                    null,
                    T.createElement(
                      "clipPath",
                      { id: "clipPath-".concat(_) },
                      T.createElement("rect", {
                        x: O ? h : h - d / 2,
                        y: m ? l : l - y / 2,
                        width: O ? d : d * 2,
                        height: m ? y : y * 2,
                      }),
                    ),
                    !M &&
                      T.createElement(
                        "clipPath",
                        { id: "clipPath-dots-".concat(_) },
                        T.createElement("rect", {
                          x: h - k / 2,
                          y: l - k / 2,
                          width: d + k,
                          height: y + k,
                        }),
                      ),
                  )
                : null,
              !x && this.renderCurve(g, _),
              this.renderErrorBar(g, _),
              (x || o) && this.renderDots(g, M, _),
              (!v || b) && Et.renderCallByParent(this.props, u),
            );
          },
        },
      ],
      [
        {
          key: "getDerivedStateFromProps",
          value: function (n, i) {
            return n.animationId !== i.prevAnimationId
              ? {
                  prevAnimationId: n.animationId,
                  curPoints: n.points,
                  prevPoints: i.curPoints,
                }
              : n.points !== i.curPoints
                ? { curPoints: n.points }
                : null;
          },
        },
        {
          key: "repeat",
          value: function (n, i) {
            for (
              var a = n.length % 2 !== 0 ? [].concat(or(n), [0]) : n,
                o = [],
                u = 0;
              u < i;
              ++u
            )
              o = [].concat(or(o), or(a));
            return o;
          },
        },
        {
          key: "renderDotItem",
          value: function (n, i) {
            var a;
            if (T.isValidElement(n)) a = T.cloneElement(n, i);
            else if (Z(n)) a = n(i);
            else {
              var o = i.key,
                u = Vg(i, HN),
                c = te(
                  "recharts-line-dot",
                  typeof n != "boolean" ? n.className : "",
                );
              a = T.createElement(sh, sn({ key: o }, u, { className: c }));
            }
            return a;
          },
        },
      ],
    )
  );
})(R.PureComponent);
Qe(ei, "displayName", "Line");
Qe(ei, "defaultProps", {
  xAxisId: 0,
  yAxisId: 0,
  connectNulls: !1,
  activeDot: !0,
  dot: !0,
  legendType: "line",
  stroke: "#3182bd",
  strokeWidth: 1,
  fill: "#fff",
  points: [],
  isAnimationActive: !Fr.isSsr,
  animateNewValues: !0,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease",
  hide: !1,
  label: !1,
});
Qe(ei, "getComposedData", function (e) {
  var t = e.props,
    r = e.xAxis,
    n = e.yAxis,
    i = e.xAxisTicks,
    a = e.yAxisTicks,
    o = e.dataKey,
    u = e.bandSize,
    c = e.displayedData,
    s = e.offset,
    f = t.layout,
    l = c.map(function (h, d) {
      var y = Fe(h, o);
      return f === "horizontal"
        ? {
            x: pm({ axis: r, ticks: i, bandSize: u, entry: h, index: d }),
            y: J(y) ? null : n.scale(y),
            value: y,
            payload: h,
          }
        : {
            x: J(y) ? null : r.scale(y),
            y: pm({ axis: n, ticks: a, bandSize: u, entry: h, index: d }),
            value: y,
            payload: h,
          };
    });
  return Re({ points: l, layout: f }, s);
});
function $r(e) {
  "@babel/helpers - typeof";
  return (
    ($r =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    $r(e)
  );
}
function iD(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function aD(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, rw(n.key), n));
  }
}
function oD(e, t, r) {
  return (
    t && aD(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function uD(e, t, r) {
  return (
    (t = fa(t)),
    cD(
      e,
      ew() ? Reflect.construct(t, r || [], fa(e).constructor) : t.apply(e, r),
    )
  );
}
function cD(e, t) {
  if (t && ($r(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return sD(e);
}
function sD(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function ew() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (ew = function () {
    return !!e;
  })();
}
function fa(e) {
  return (
    (fa = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    fa(e)
  );
}
function lD(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && of(e, t));
}
function of(e, t) {
  return (
    (of = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    of(e, t)
  );
}
function tw(e, t, r) {
  return (
    (t = rw(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function rw(e) {
  var t = fD(e, "string");
  return $r(t) == "symbol" ? t : t + "";
}
function fD(e, t) {
  if ($r(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if ($r(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function uf() {
  return (
    (uf = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    uf.apply(this, arguments)
  );
}
function hD(e) {
  var t = e.xAxisId,
    r = ph(),
    n = dh(),
    i = Bx(t);
  return i == null
    ? null
    : R.createElement(
        Hr,
        uf({}, i, {
          className: te(
            "recharts-".concat(i.axisType, " ").concat(i.axisType),
            i.className,
          ),
          viewBox: { x: 0, y: 0, width: r, height: n },
          ticksGenerator: function (o) {
            return ht(o, !0);
          },
        }),
      );
}
var Ir = (function (e) {
  function t() {
    return (iD(this, t), uD(this, t, arguments));
  }
  return (
    lD(t, e),
    oD(t, [
      {
        key: "render",
        value: function () {
          return R.createElement(hD, this.props);
        },
      },
    ])
  );
})(R.Component);
tw(Ir, "displayName", "XAxis");
tw(Ir, "defaultProps", {
  allowDecimals: !0,
  hide: !1,
  orientation: "bottom",
  width: 0,
  height: 30,
  mirror: !1,
  xAxisId: 0,
  tickCount: 5,
  type: "category",
  padding: { left: 0, right: 0 },
  allowDataOverflow: !1,
  scale: "auto",
  reversed: !1,
  allowDuplicatedCategory: !0,
});
function kr(e) {
  "@babel/helpers - typeof";
  return (
    (kr =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    kr(e)
  );
}
function pD(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function dD(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, aw(n.key), n));
  }
}
function vD(e, t, r) {
  return (
    t && dD(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function yD(e, t, r) {
  return (
    (t = ha(t)),
    mD(
      e,
      nw() ? Reflect.construct(t, r || [], ha(e).constructor) : t.apply(e, r),
    )
  );
}
function mD(e, t) {
  if (t && (kr(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return gD(e);
}
function gD(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function nw() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (nw = function () {
    return !!e;
  })();
}
function ha(e) {
  return (
    (ha = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    ha(e)
  );
}
function bD(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && cf(e, t));
}
function cf(e, t) {
  return (
    (cf = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    cf(e, t)
  );
}
function iw(e, t, r) {
  return (
    (t = aw(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function aw(e) {
  var t = xD(e, "string");
  return kr(t) == "symbol" ? t : t + "";
}
function xD(e, t) {
  if (kr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (kr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function sf() {
  return (
    (sf = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    sf.apply(this, arguments)
  );
}
var wD = function (t) {
    var r = t.yAxisId,
      n = ph(),
      i = dh(),
      a = Fx(r);
    return a == null
      ? null
      : R.createElement(
          Hr,
          sf({}, a, {
            className: te(
              "recharts-".concat(a.axisType, " ").concat(a.axisType),
              a.className,
            ),
            viewBox: { x: 0, y: 0, width: n, height: i },
            ticksGenerator: function (u) {
              return ht(u, !0);
            },
          }),
        );
  },
  Nr = (function (e) {
    function t() {
      return (pD(this, t), yD(this, t, arguments));
    }
    return (
      bD(t, e),
      vD(t, [
        {
          key: "render",
          value: function () {
            return R.createElement(wD, this.props);
          },
        },
      ])
    );
  })(R.Component);
iw(Nr, "displayName", "YAxis");
iw(Nr, "defaultProps", {
  allowDuplicatedCategory: !0,
  allowDecimals: !0,
  hide: !1,
  orientation: "left",
  width: 60,
  height: 0,
  mirror: !1,
  yAxisId: 0,
  tickCount: 5,
  type: "number",
  padding: { top: 0, bottom: 0 },
  allowDataOverflow: !1,
  scale: "auto",
  reversed: !1,
});
function Zg(e) {
  return AD(e) || SD(e) || _D(e) || OD();
}
function OD() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function _D(e, t) {
  if (e) {
    if (typeof e == "string") return lf(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return lf(e, t);
  }
}
function SD(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function AD(e) {
  if (Array.isArray(e)) return lf(e);
}
function lf(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
var ff = function (t, r, n, i, a) {
    var o = Ke(t, yh),
      u = Ke(t, Fa),
      c = [].concat(Zg(o), Zg(u)),
      s = Ke(t, Wa),
      f = "".concat(i, "Id"),
      l = i[0],
      h = r;
    if (
      (c.length &&
        (h = c.reduce(function (v, p) {
          if (
            p.props[f] === n &&
            ot(p.props, "extendDomain") &&
            q(p.props[l])
          ) {
            var b = p.props[l];
            return [Math.min(v[0], b), Math.max(v[1], b)];
          }
          return v;
        }, h)),
      s.length)
    ) {
      var d = "".concat(l, "1"),
        y = "".concat(l, "2");
      h = s.reduce(function (v, p) {
        if (
          p.props[f] === n &&
          ot(p.props, "extendDomain") &&
          q(p.props[d]) &&
          q(p.props[y])
        ) {
          var b = p.props[d],
            x = p.props[y];
          return [Math.min(v[0], b, x), Math.max(v[1], b, x)];
        }
        return v;
      }, h);
    }
    return (
      a &&
        a.length &&
        (h = a.reduce(function (v, p) {
          return q(p) ? [Math.min(v[0], p), Math.max(v[1], p)] : v;
        }, h)),
      h
    );
  },
  Hs = { exports: {} },
  Jg;
function PD() {
  return (
    Jg ||
      ((Jg = 1),
      (function (e) {
        var t = Object.prototype.hasOwnProperty,
          r = "~";
        function n() {}
        Object.create &&
          ((n.prototype = Object.create(null)), new n().__proto__ || (r = !1));
        function i(c, s, f) {
          ((this.fn = c), (this.context = s), (this.once = f || !1));
        }
        function a(c, s, f, l, h) {
          if (typeof f != "function")
            throw new TypeError("The listener must be a function");
          var d = new i(f, l || c, h),
            y = r ? r + s : s;
          return (
            c._events[y]
              ? c._events[y].fn
                ? (c._events[y] = [c._events[y], d])
                : c._events[y].push(d)
              : ((c._events[y] = d), c._eventsCount++),
            c
          );
        }
        function o(c, s) {
          --c._eventsCount === 0 ? (c._events = new n()) : delete c._events[s];
        }
        function u() {
          ((this._events = new n()), (this._eventsCount = 0));
        }
        ((u.prototype.eventNames = function () {
          var s = [],
            f,
            l;
          if (this._eventsCount === 0) return s;
          for (l in (f = this._events))
            t.call(f, l) && s.push(r ? l.slice(1) : l);
          return Object.getOwnPropertySymbols
            ? s.concat(Object.getOwnPropertySymbols(f))
            : s;
        }),
          (u.prototype.listeners = function (s) {
            var f = r ? r + s : s,
              l = this._events[f];
            if (!l) return [];
            if (l.fn) return [l.fn];
            for (var h = 0, d = l.length, y = new Array(d); h < d; h++)
              y[h] = l[h].fn;
            return y;
          }),
          (u.prototype.listenerCount = function (s) {
            var f = r ? r + s : s,
              l = this._events[f];
            return l ? (l.fn ? 1 : l.length) : 0;
          }),
          (u.prototype.emit = function (s, f, l, h, d, y) {
            var v = r ? r + s : s;
            if (!this._events[v]) return !1;
            var p = this._events[v],
              b = arguments.length,
              x,
              w;
            if (p.fn) {
              switch ((p.once && this.removeListener(s, p.fn, void 0, !0), b)) {
                case 1:
                  return (p.fn.call(p.context), !0);
                case 2:
                  return (p.fn.call(p.context, f), !0);
                case 3:
                  return (p.fn.call(p.context, f, l), !0);
                case 4:
                  return (p.fn.call(p.context, f, l, h), !0);
                case 5:
                  return (p.fn.call(p.context, f, l, h, d), !0);
                case 6:
                  return (p.fn.call(p.context, f, l, h, d, y), !0);
              }
              for (w = 1, x = new Array(b - 1); w < b; w++)
                x[w - 1] = arguments[w];
              p.fn.apply(p.context, x);
            } else {
              var O = p.length,
                m;
              for (w = 0; w < O; w++)
                switch (
                  (p[w].once && this.removeListener(s, p[w].fn, void 0, !0), b)
                ) {
                  case 1:
                    p[w].fn.call(p[w].context);
                    break;
                  case 2:
                    p[w].fn.call(p[w].context, f);
                    break;
                  case 3:
                    p[w].fn.call(p[w].context, f, l);
                    break;
                  case 4:
                    p[w].fn.call(p[w].context, f, l, h);
                    break;
                  default:
                    if (!x)
                      for (m = 1, x = new Array(b - 1); m < b; m++)
                        x[m - 1] = arguments[m];
                    p[w].fn.apply(p[w].context, x);
                }
            }
            return !0;
          }),
          (u.prototype.on = function (s, f, l) {
            return a(this, s, f, l, !1);
          }),
          (u.prototype.once = function (s, f, l) {
            return a(this, s, f, l, !0);
          }),
          (u.prototype.removeListener = function (s, f, l, h) {
            var d = r ? r + s : s;
            if (!this._events[d]) return this;
            if (!f) return (o(this, d), this);
            var y = this._events[d];
            if (y.fn)
              y.fn === f &&
                (!h || y.once) &&
                (!l || y.context === l) &&
                o(this, d);
            else {
              for (var v = 0, p = [], b = y.length; v < b; v++)
                (y[v].fn !== f ||
                  (h && !y[v].once) ||
                  (l && y[v].context !== l)) &&
                  p.push(y[v]);
              p.length
                ? (this._events[d] = p.length === 1 ? p[0] : p)
                : o(this, d);
            }
            return this;
          }),
          (u.prototype.removeAllListeners = function (s) {
            var f;
            return (
              s
                ? ((f = r ? r + s : s), this._events[f] && o(this, f))
                : ((this._events = new n()), (this._eventsCount = 0)),
              this
            );
          }),
          (u.prototype.off = u.prototype.removeListener),
          (u.prototype.addListener = u.prototype.on),
          (u.prefixed = r),
          (u.EventEmitter = u),
          (e.exports = u));
      })(Hs)),
    Hs.exports
  );
}
var TD = PD();
const ED = ce(TD);
var Gs = new ED(),
  Ks = "recharts.syncMouseEvents";
function Wn(e) {
  "@babel/helpers - typeof";
  return (
    (Wn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Wn(e)
  );
}
function jD(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function MD(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, ow(n.key), n));
  }
}
function CD(e, t, r) {
  return (
    t && MD(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function Vs(e, t, r) {
  return (
    (t = ow(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function ow(e) {
  var t = $D(e, "string");
  return Wn(t) == "symbol" ? t : t + "";
}
function $D(e, t) {
  if (Wn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Wn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var ID = (function () {
  function e() {
    (jD(this, e),
      Vs(this, "activeIndex", 0),
      Vs(this, "coordinateList", []),
      Vs(this, "layout", "horizontal"));
  }
  return CD(e, [
    {
      key: "setDetails",
      value: function (r) {
        var n,
          i = r.coordinateList,
          a = i === void 0 ? null : i,
          o = r.container,
          u = o === void 0 ? null : o,
          c = r.layout,
          s = c === void 0 ? null : c,
          f = r.offset,
          l = f === void 0 ? null : f,
          h = r.mouseHandlerCallback,
          d = h === void 0 ? null : h;
        ((this.coordinateList =
          (n = a ?? this.coordinateList) !== null && n !== void 0 ? n : []),
          (this.container = u ?? this.container),
          (this.layout = s ?? this.layout),
          (this.offset = l ?? this.offset),
          (this.mouseHandlerCallback = d ?? this.mouseHandlerCallback),
          (this.activeIndex = Math.min(
            Math.max(this.activeIndex, 0),
            this.coordinateList.length - 1,
          )));
      },
    },
    {
      key: "focus",
      value: function () {
        this.spoofMouse();
      },
    },
    {
      key: "keyboardEvent",
      value: function (r) {
        if (this.coordinateList.length !== 0)
          switch (r.key) {
            case "ArrowRight": {
              if (this.layout !== "horizontal") return;
              ((this.activeIndex = Math.min(
                this.activeIndex + 1,
                this.coordinateList.length - 1,
              )),
                this.spoofMouse());
              break;
            }
            case "ArrowLeft": {
              if (this.layout !== "horizontal") return;
              ((this.activeIndex = Math.max(this.activeIndex - 1, 0)),
                this.spoofMouse());
              break;
            }
          }
      },
    },
    {
      key: "setIndex",
      value: function (r) {
        this.activeIndex = r;
      },
    },
    {
      key: "spoofMouse",
      value: function () {
        var r, n;
        if (this.layout === "horizontal" && this.coordinateList.length !== 0) {
          var i = this.container.getBoundingClientRect(),
            a = i.x,
            o = i.y,
            u = i.height,
            c = this.coordinateList[this.activeIndex].coordinate,
            s =
              ((r = window) === null || r === void 0 ? void 0 : r.scrollX) || 0,
            f =
              ((n = window) === null || n === void 0 ? void 0 : n.scrollY) || 0,
            l = a + c + s,
            h = o + this.offset.top + u / 2 + f;
          this.mouseHandlerCallback({ pageX: l, pageY: h });
        }
      },
    },
  ]);
})();
function kD(e, t, r) {
  if (r === "number" && t === !0 && Array.isArray(e)) {
    var n = e == null ? void 0 : e[0],
      i = e == null ? void 0 : e[1];
    if (n && i && q(n) && q(i)) return !0;
  }
  return !1;
}
function ND(e, t, r, n) {
  var i = n / 2;
  return {
    stroke: "none",
    fill: "#ccc",
    x: e === "horizontal" ? t.x - i : r.left + 0.5,
    y: e === "horizontal" ? r.top + 0.5 : t.y - i,
    width: e === "horizontal" ? n : r.width - 1,
    height: e === "horizontal" ? r.height - 1 : n,
  };
}
function uw(e) {
  var t = e.cx,
    r = e.cy,
    n = e.radius,
    i = e.startAngle,
    a = e.endAngle,
    o = Te(t, r, n, i),
    u = Te(t, r, n, a);
  return {
    points: [o, u],
    cx: t,
    cy: r,
    radius: n,
    startAngle: i,
    endAngle: a,
  };
}
function DD(e, t, r) {
  var n, i, a, o;
  if (e === "horizontal")
    ((n = t.x), (a = n), (i = r.top), (o = r.top + r.height));
  else if (e === "vertical")
    ((i = t.y), (o = i), (n = r.left), (a = r.left + r.width));
  else if (t.cx != null && t.cy != null)
    if (e === "centric") {
      var u = t.cx,
        c = t.cy,
        s = t.innerRadius,
        f = t.outerRadius,
        l = t.angle,
        h = Te(u, c, s, l),
        d = Te(u, c, f, l);
      ((n = h.x), (i = h.y), (a = d.x), (o = d.y));
    } else return uw(t);
  return [
    { x: n, y: i },
    { x: a, y: o },
  ];
}
function zn(e) {
  "@babel/helpers - typeof";
  return (
    (zn =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    zn(e)
  );
}
function Qg(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function di(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Qg(Object(r), !0).forEach(function (n) {
          RD(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : Qg(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function RD(e, t, r) {
  return (
    (t = qD(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function qD(e) {
  var t = LD(e, "string");
  return zn(t) == "symbol" ? t : t + "";
}
function LD(e, t) {
  if (zn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (zn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function BD(e) {
  var t,
    r,
    n = e.element,
    i = e.tooltipEventType,
    a = e.isActive,
    o = e.activeCoordinate,
    u = e.activePayload,
    c = e.offset,
    s = e.activeTooltipIndex,
    f = e.tooltipAxisBandSize,
    l = e.layout,
    h = e.chartName,
    d =
      (t = n.props.cursor) !== null && t !== void 0
        ? t
        : (r = n.type.defaultProps) === null || r === void 0
          ? void 0
          : r.cursor;
  if (!n || !d || !a || !o || (h !== "ScatterChart" && i !== "axis"))
    return null;
  var y,
    v = kl;
  if (h === "ScatterChart") ((y = o), (v = q$));
  else if (h === "BarChart") ((y = ND(l, o, c, f)), (v = ch));
  else if (l === "radial") {
    var p = uw(o),
      b = p.cx,
      x = p.cy,
      w = p.radius,
      O = p.startAngle,
      m = p.endAngle;
    ((y = {
      cx: b,
      cy: x,
      startAngle: O,
      endAngle: m,
      innerRadius: w,
      outerRadius: w,
    }),
      (v = vx));
  } else ((y = { points: DD(l, o, c) }), (v = kl));
  var g = di(
    di(di(di({ stroke: "#ccc", pointerEvents: "none" }, c), y), Q(d, !1)),
    {},
    {
      payload: u,
      payloadIndex: s,
      className: te("recharts-tooltip-cursor", d.className),
    },
  );
  return R.isValidElement(d) ? R.cloneElement(d, g) : R.createElement(v, g);
}
var FD = ["item"],
  UD = [
    "children",
    "className",
    "width",
    "height",
    "style",
    "compact",
    "title",
    "desc",
  ];
function Dr(e) {
  "@babel/helpers - typeof";
  return (
    (Dr =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Dr(e)
  );
}
function sr() {
  return (
    (sr = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    sr.apply(this, arguments)
  );
}
function eb(e, t) {
  return HD(e) || zD(e, t) || sw(e, t) || WD();
}
function WD() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function zD(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      i,
      a,
      o,
      u = [],
      c = !0,
      s = !1;
    try {
      if (((a = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t);
          c = !0
        );
    } catch (f) {
      ((s = !0), (i = f));
    } finally {
      try {
        if (!c && r.return != null && ((o = r.return()), Object(o) !== o))
          return;
      } finally {
        if (s) throw i;
      }
    }
    return u;
  }
}
function HD(e) {
  if (Array.isArray(e)) return e;
}
function tb(e, t) {
  if (e == null) return {};
  var r = GD(e, t),
    n,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((n = a[i]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function GD(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function KD(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function VD(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, lw(n.key), n));
  }
}
function XD(e, t, r) {
  return (
    t && VD(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function YD(e, t, r) {
  return (
    (t = pa(t)),
    ZD(
      e,
      cw() ? Reflect.construct(t, r || [], pa(e).constructor) : t.apply(e, r),
    )
  );
}
function ZD(e, t) {
  if (t && (Dr(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return JD(e);
}
function JD(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function cw() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (cw = function () {
    return !!e;
  })();
}
function pa(e) {
  return (
    (pa = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    pa(e)
  );
}
function QD(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && hf(e, t));
}
function hf(e, t) {
  return (
    (hf = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, i) {
          return ((n.__proto__ = i), n);
        }),
    hf(e, t)
  );
}
function Rr(e) {
  return rR(e) || tR(e) || sw(e) || eR();
}
function eR() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function sw(e, t) {
  if (e) {
    if (typeof e == "string") return pf(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return pf(e, t);
  }
}
function tR(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function rR(e) {
  if (Array.isArray(e)) return pf(e);
}
function pf(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function rb(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (i) {
        return Object.getOwnPropertyDescriptor(e, i).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function I(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? rb(Object(r), !0).forEach(function (n) {
          G(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : rb(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function G(e, t, r) {
  return (
    (t = lw(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function lw(e) {
  var t = nR(e, "string");
  return Dr(t) == "symbol" ? t : t + "";
}
function nR(e, t) {
  if (Dr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Dr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var iR = { xAxis: ["bottom", "top"], yAxis: ["left", "right"] },
  aR = { width: "100%", height: "100%" },
  fw = { x: 0, y: 0 };
function vi(e) {
  return e;
}
var oR = function (t, r) {
    return r === "horizontal"
      ? t.x
      : r === "vertical"
        ? t.y
        : r === "centric"
          ? t.angle
          : t.radius;
  },
  uR = function (t, r, n, i) {
    var a = r.find(function (f) {
      return f && f.index === n;
    });
    if (a) {
      if (t === "horizontal") return { x: a.coordinate, y: i.y };
      if (t === "vertical") return { x: i.x, y: a.coordinate };
      if (t === "centric") {
        var o = a.coordinate,
          u = i.radius;
        return I(
          I(I({}, i), Te(i.cx, i.cy, u, o)),
          {},
          { angle: o, radius: u },
        );
      }
      var c = a.coordinate,
        s = i.angle;
      return I(I(I({}, i), Te(i.cx, i.cy, c, s)), {}, { angle: s, radius: c });
    }
    return fw;
  },
  za = function (t, r) {
    var n = r.graphicalItems,
      i = r.dataStartIndex,
      a = r.dataEndIndex,
      o = (n ?? []).reduce(function (u, c) {
        var s = c.props.data;
        return s && s.length ? [].concat(Rr(u), Rr(s)) : u;
      }, []);
    return o.length > 0
      ? o
      : t && t.length && q(i) && q(a)
        ? t.slice(i, a + 1)
        : [];
  };
function hw(e) {
  return e === "number" ? [0, "auto"] : void 0;
}
var df = function (t, r, n, i) {
    var a = t.graphicalItems,
      o = t.tooltipAxis,
      u = za(r, t);
    return n < 0 || !a || !a.length || n >= u.length
      ? null
      : a.reduce(function (c, s) {
          var f,
            l = (f = s.props.data) !== null && f !== void 0 ? f : r;
          l &&
            t.dataStartIndex + t.dataEndIndex !== 0 &&
            t.dataEndIndex - t.dataStartIndex >= n &&
            (l = l.slice(t.dataStartIndex, t.dataEndIndex + 1));
          var h;
          if (o.dataKey && !o.allowDuplicatedCategory) {
            var d = l === void 0 ? u : l;
            h = yi(d, o.dataKey, i);
          } else h = (l && l[n]) || u[n];
          return h ? [].concat(Rr(c), [hx(s, h)]) : c;
        }, []);
  },
  nb = function (t, r, n, i) {
    var a = i || { x: t.chartX, y: t.chartY },
      o = oR(a, n),
      u = t.orderedTooltipTicks,
      c = t.tooltipAxis,
      s = t.tooltipTicks,
      f = mj(o, u, s, c);
    if (f >= 0 && s) {
      var l = s[f] && s[f].value,
        h = df(t, r, f, l),
        d = uR(n, u, f, a);
      return {
        activeTooltipIndex: f,
        activeLabel: l,
        activePayload: h,
        activeCoordinate: d,
      };
    }
    return null;
  },
  cR = function (t, r) {
    var n = r.axes,
      i = r.graphicalItems,
      a = r.axisType,
      o = r.axisIdKey,
      u = r.stackGroups,
      c = r.dataStartIndex,
      s = r.dataEndIndex,
      f = t.layout,
      l = t.children,
      h = t.stackOffset,
      d = sx(f, a);
    return n.reduce(function (y, v) {
      var p,
        b =
          v.type.defaultProps !== void 0
            ? I(I({}, v.type.defaultProps), v.props)
            : v.props,
        x = b.type,
        w = b.dataKey,
        O = b.allowDataOverflow,
        m = b.allowDuplicatedCategory,
        g = b.scale,
        _ = b.ticks,
        S = b.includeHidden,
        A = b[o];
      if (y[A]) return y;
      var $ = za(t.data, {
          graphicalItems: i.filter(function (U) {
            var V,
              se =
                o in U.props
                  ? U.props[o]
                  : (V = U.type.defaultProps) === null || V === void 0
                    ? void 0
                    : V[o];
            return se === A;
          }),
          dataStartIndex: c,
          dataEndIndex: s,
        }),
        E = $.length,
        P,
        j,
        C;
      kD(b.domain, O, x) &&
        ((P = jl(b.domain, null, O)),
        d && (x === "number" || g !== "auto") && (C = un($, w, "category")));
      var M = hw(x);
      if (!P || P.length === 0) {
        var k,
          N = (k = b.domain) !== null && k !== void 0 ? k : M;
        if (w) {
          if (((P = un($, w, x)), x === "category" && d)) {
            var L = cO(P);
            m && L
              ? ((j = P), (P = ea(0, E)))
              : m ||
                (P = mm(N, P, v).reduce(function (U, V) {
                  return U.indexOf(V) >= 0 ? U : [].concat(Rr(U), [V]);
                }, []));
          } else if (x === "category")
            m
              ? (P = P.filter(function (U) {
                  return U !== "" && !J(U);
                }))
              : (P = mm(N, P, v).reduce(function (U, V) {
                  return U.indexOf(V) >= 0 || V === "" || J(V)
                    ? U
                    : [].concat(Rr(U), [V]);
                }, []));
          else if (x === "number") {
            var B = Oj(
              $,
              i.filter(function (U) {
                var V,
                  se,
                  ve =
                    o in U.props
                      ? U.props[o]
                      : (V = U.type.defaultProps) === null || V === void 0
                        ? void 0
                        : V[o],
                  De =
                    "hide" in U.props
                      ? U.props.hide
                      : (se = U.type.defaultProps) === null || se === void 0
                        ? void 0
                        : se.hide;
                return ve === A && (S || !De);
              }),
              w,
              a,
              f,
            );
            B && (P = B);
          }
          d && (x === "number" || g !== "auto") && (C = un($, w, "category"));
        } else
          d
            ? (P = ea(0, E))
            : u && u[A] && u[A].hasStack && x === "number"
              ? (P = h === "expand" ? [0, 1] : fx(u[A].stackGroups, c, s))
              : (P = cx(
                  $,
                  i.filter(function (U) {
                    var V = o in U.props ? U.props[o] : U.type.defaultProps[o],
                      se =
                        "hide" in U.props
                          ? U.props.hide
                          : U.type.defaultProps.hide;
                    return V === A && (S || !se);
                  }),
                  x,
                  f,
                  !0,
                ));
        if (x === "number") ((P = ff(l, P, A, a, _)), N && (P = jl(N, P, O)));
        else if (x === "category" && N) {
          var z = N,
            K = P.every(function (U) {
              return z.indexOf(U) >= 0;
            });
          K && (P = z);
        }
      }
      return I(
        I({}, y),
        {},
        G(
          {},
          A,
          I(
            I({}, b),
            {},
            {
              axisType: a,
              domain: P,
              categoricalDomain: C,
              duplicateDomain: j,
              originalDomain: (p = b.domain) !== null && p !== void 0 ? p : M,
              isCategorical: d,
              layout: f,
            },
          ),
        ),
      );
    }, {});
  },
  sR = function (t, r) {
    var n = r.graphicalItems,
      i = r.Axis,
      a = r.axisType,
      o = r.axisIdKey,
      u = r.stackGroups,
      c = r.dataStartIndex,
      s = r.dataEndIndex,
      f = t.layout,
      l = t.children,
      h = za(t.data, { graphicalItems: n, dataStartIndex: c, dataEndIndex: s }),
      d = h.length,
      y = sx(f, a),
      v = -1;
    return n.reduce(function (p, b) {
      var x =
          b.type.defaultProps !== void 0
            ? I(I({}, b.type.defaultProps), b.props)
            : b.props,
        w = x[o],
        O = hw("number");
      if (!p[w]) {
        v++;
        var m;
        return (
          y
            ? (m = ea(0, d))
            : u && u[w] && u[w].hasStack
              ? ((m = fx(u[w].stackGroups, c, s)), (m = ff(l, m, w, a)))
              : ((m = jl(
                  O,
                  cx(
                    h,
                    n.filter(function (g) {
                      var _,
                        S,
                        A =
                          o in g.props
                            ? g.props[o]
                            : (_ = g.type.defaultProps) === null || _ === void 0
                              ? void 0
                              : _[o],
                        $ =
                          "hide" in g.props
                            ? g.props.hide
                            : (S = g.type.defaultProps) === null || S === void 0
                              ? void 0
                              : S.hide;
                      return A === w && !$;
                    }),
                    "number",
                    f,
                  ),
                  i.defaultProps.allowDataOverflow,
                )),
                (m = ff(l, m, w, a))),
          I(
            I({}, p),
            {},
            G(
              {},
              w,
              I(
                I({ axisType: a }, i.defaultProps),
                {},
                {
                  hide: !0,
                  orientation: Ge(iR, "".concat(a, ".").concat(v % 2), null),
                  domain: m,
                  originalDomain: O,
                  isCategorical: y,
                  layout: f,
                },
              ),
            ),
          )
        );
      }
      return p;
    }, {});
  },
  lR = function (t, r) {
    var n = r.axisType,
      i = n === void 0 ? "xAxis" : n,
      a = r.AxisComp,
      o = r.graphicalItems,
      u = r.stackGroups,
      c = r.dataStartIndex,
      s = r.dataEndIndex,
      f = t.children,
      l = "".concat(i, "Id"),
      h = Ke(f, a),
      d = {};
    return (
      h && h.length
        ? (d = cR(t, {
            axes: h,
            graphicalItems: o,
            axisType: i,
            axisIdKey: l,
            stackGroups: u,
            dataStartIndex: c,
            dataEndIndex: s,
          }))
        : o &&
          o.length &&
          (d = sR(t, {
            Axis: a,
            graphicalItems: o,
            axisType: i,
            axisIdKey: l,
            stackGroups: u,
            dataStartIndex: c,
            dataEndIndex: s,
          })),
      d
    );
  },
  fR = function (t) {
    var r = At(t),
      n = ht(r, !1, !0);
    return {
      tooltipTicks: n,
      orderedTooltipTicks: Nf(n, function (i) {
        return i.coordinate;
      }),
      tooltipAxis: r,
      tooltipAxisBandSize: zi(r, n),
    };
  },
  ib = function (t) {
    var r = t.children,
      n = t.defaultShowTooltip,
      i = Le(r, Ar),
      a = 0,
      o = 0;
    return (
      t.data && t.data.length !== 0 && (o = t.data.length - 1),
      i &&
        i.props &&
        (i.props.startIndex >= 0 && (a = i.props.startIndex),
        i.props.endIndex >= 0 && (o = i.props.endIndex)),
      {
        chartX: 0,
        chartY: 0,
        dataStartIndex: a,
        dataEndIndex: o,
        activeTooltipIndex: -1,
        isTooltipActive: !!n,
      }
    );
  },
  hR = function (t) {
    return !t || !t.length
      ? !1
      : t.some(function (r) {
          var n = pt(r && r.type);
          return n && n.indexOf("Bar") >= 0;
        });
  },
  ab = function (t) {
    return t === "horizontal"
      ? { numericAxisName: "yAxis", cateAxisName: "xAxis" }
      : t === "vertical"
        ? { numericAxisName: "xAxis", cateAxisName: "yAxis" }
        : t === "centric"
          ? { numericAxisName: "radiusAxis", cateAxisName: "angleAxis" }
          : { numericAxisName: "angleAxis", cateAxisName: "radiusAxis" };
  },
  pR = function (t, r) {
    var n = t.props,
      i = t.graphicalItems,
      a = t.xAxisMap,
      o = a === void 0 ? {} : a,
      u = t.yAxisMap,
      c = u === void 0 ? {} : u,
      s = n.width,
      f = n.height,
      l = n.children,
      h = n.margin || {},
      d = Le(l, Ar),
      y = Le(l, fr),
      v = Object.keys(c).reduce(
        function (m, g) {
          var _ = c[g],
            S = _.orientation;
          return !_.mirror && !_.hide
            ? I(I({}, m), {}, G({}, S, m[S] + _.width))
            : m;
        },
        { left: h.left || 0, right: h.right || 0 },
      ),
      p = Object.keys(o).reduce(
        function (m, g) {
          var _ = o[g],
            S = _.orientation;
          return !_.mirror && !_.hide
            ? I(I({}, m), {}, G({}, S, Ge(m, "".concat(S)) + _.height))
            : m;
        },
        { top: h.top || 0, bottom: h.bottom || 0 },
      ),
      b = I(I({}, p), v),
      x = b.bottom;
    (d && (b.bottom += d.props.height || Ar.defaultProps.height),
      y && r && (b = xj(b, i, n, r)));
    var w = s - b.left - b.right,
      O = f - b.top - b.bottom;
    return I(
      I({ brushBottom: x }, b),
      {},
      { width: Math.max(w, 0), height: Math.max(O, 0) },
    );
  },
  dR = function (t, r) {
    if (r === "xAxis") return t[r].width;
    if (r === "yAxis") return t[r].height;
  },
  pw = function (t) {
    var r = t.chartName,
      n = t.GraphicalChild,
      i = t.defaultTooltipEventType,
      a = i === void 0 ? "axis" : i,
      o = t.validateTooltipEventTypes,
      u = o === void 0 ? ["axis"] : o,
      c = t.axisComponents,
      s = t.legendContent,
      f = t.formatAxisMap,
      l = t.defaultProps,
      h = function (b, x) {
        var w = x.graphicalItems,
          O = x.stackGroups,
          m = x.offset,
          g = x.updateId,
          _ = x.dataStartIndex,
          S = x.dataEndIndex,
          A = b.barSize,
          $ = b.layout,
          E = b.barGap,
          P = b.barCategoryGap,
          j = b.maxBarSize,
          C = ab($),
          M = C.numericAxisName,
          k = C.cateAxisName,
          N = hR(w),
          L = [];
        return (
          w.forEach(function (B, z) {
            var K = za(b.data, {
                graphicalItems: [B],
                dataStartIndex: _,
                dataEndIndex: S,
              }),
              U =
                B.type.defaultProps !== void 0
                  ? I(I({}, B.type.defaultProps), B.props)
                  : B.props,
              V = U.dataKey,
              se = U.maxBarSize,
              ve = U["".concat(M, "Id")],
              De = U["".concat(k, "Id")],
              kt = {},
              $e = c.reduce(function (Nt, Dt) {
                var Ha = x["".concat(Dt.axisType, "Map")],
                  bh = U["".concat(Dt.axisType, "Id")];
                (Ha && Ha[bh]) || Dt.axisType === "zAxis" || Xt();
                var xh = Ha[bh];
                return I(
                  I({}, Nt),
                  {},
                  G(
                    G({}, Dt.axisType, xh),
                    "".concat(Dt.axisType, "Ticks"),
                    ht(xh),
                  ),
                );
              }, kt),
              F = $e[k],
              X = $e["".concat(k, "Ticks")],
              Y = O && O[ve] && O[ve].hasStack && kj(B, O[ve].stackGroups),
              D = pt(B.type).indexOf("Bar") >= 0,
              he = zi(F, X),
              ee = [],
              ge =
                N && gj({ barSize: A, stackGroups: O, totalSize: dR($e, k) });
            if (D) {
              var be,
                Ie,
                _t = J(se) ? j : se,
                rr =
                  (be =
                    (Ie = zi(F, X, !0)) !== null && Ie !== void 0 ? Ie : _t) !==
                    null && be !== void 0
                    ? be
                    : 0;
              ((ee = bj({
                barGap: E,
                barCategoryGap: P,
                bandSize: rr !== he ? rr : he,
                sizeList: ge[De],
                maxBarSize: _t,
              })),
                rr !== he &&
                  (ee = ee.map(function (Nt) {
                    return I(
                      I({}, Nt),
                      {},
                      {
                        position: I(
                          I({}, Nt.position),
                          {},
                          { offset: Nt.position.offset - rr / 2 },
                        ),
                      },
                    );
                  })));
            }
            var ti = B && B.type && B.type.getComposedData;
            ti &&
              L.push({
                props: I(
                  I(
                    {},
                    ti(
                      I(
                        I({}, $e),
                        {},
                        {
                          displayedData: K,
                          props: b,
                          dataKey: V,
                          item: B,
                          bandSize: he,
                          barPosition: ee,
                          offset: m,
                          stackedData: Y,
                          layout: $,
                          dataStartIndex: _,
                          dataEndIndex: S,
                        },
                      ),
                    ),
                  ),
                  {},
                  G(
                    G(
                      G({ key: B.key || "item-".concat(z) }, M, $e[M]),
                      k,
                      $e[k],
                    ),
                    "animationId",
                    g,
                  ),
                ),
                childIndex: wO(B, b.children),
                item: B,
              });
          }),
          L
        );
      },
      d = function (b, x) {
        var w = b.props,
          O = b.dataStartIndex,
          m = b.dataEndIndex,
          g = b.updateId;
        if (!Mp({ props: w })) return null;
        var _ = w.children,
          S = w.layout,
          A = w.stackOffset,
          $ = w.data,
          E = w.reverseStackOrder,
          P = ab(S),
          j = P.numericAxisName,
          C = P.cateAxisName,
          M = Ke(_, n),
          k = Cj($, M, "".concat(j, "Id"), "".concat(C, "Id"), A, E),
          N = c.reduce(function (U, V) {
            var se = "".concat(V.axisType, "Map");
            return I(
              I({}, U),
              {},
              G(
                {},
                se,
                lR(
                  w,
                  I(
                    I({}, V),
                    {},
                    {
                      graphicalItems: M,
                      stackGroups: V.axisType === j && k,
                      dataStartIndex: O,
                      dataEndIndex: m,
                    },
                  ),
                ),
              ),
            );
          }, {}),
          L = pR(
            I(I({}, N), {}, { props: w, graphicalItems: M }),
            x == null ? void 0 : x.legendBBox,
          );
        Object.keys(N).forEach(function (U) {
          N[U] = f(w, N[U], L, U.replace("Map", ""), r);
        });
        var B = N["".concat(C, "Map")],
          z = fR(B),
          K = h(
            w,
            I(
              I({}, N),
              {},
              {
                dataStartIndex: O,
                dataEndIndex: m,
                updateId: g,
                graphicalItems: M,
                stackGroups: k,
                offset: L,
              },
            ),
          );
        return I(
          I(
            {
              formattedGraphicalItems: K,
              graphicalItems: M,
              offset: L,
              stackGroups: k,
            },
            z,
          ),
          N,
        );
      },
      y = (function (p) {
        function b(x) {
          var w, O, m;
          return (
            KD(this, b),
            (m = YD(this, b, [x])),
            G(m, "eventEmitterSymbol", Symbol("rechartsEventEmitter")),
            G(m, "accessibilityManager", new ID()),
            G(m, "handleLegendBBoxUpdate", function (g) {
              if (g) {
                var _ = m.state,
                  S = _.dataStartIndex,
                  A = _.dataEndIndex,
                  $ = _.updateId;
                m.setState(
                  I(
                    { legendBBox: g },
                    d(
                      {
                        props: m.props,
                        dataStartIndex: S,
                        dataEndIndex: A,
                        updateId: $,
                      },
                      I(I({}, m.state), {}, { legendBBox: g }),
                    ),
                  ),
                );
              }
            }),
            G(m, "handleReceiveSyncEvent", function (g, _, S) {
              if (m.props.syncId === g) {
                if (
                  S === m.eventEmitterSymbol &&
                  typeof m.props.syncMethod != "function"
                )
                  return;
                m.applySyncEvent(_);
              }
            }),
            G(m, "handleBrushChange", function (g) {
              var _ = g.startIndex,
                S = g.endIndex;
              if (_ !== m.state.dataStartIndex || S !== m.state.dataEndIndex) {
                var A = m.state.updateId;
                (m.setState(function () {
                  return I(
                    { dataStartIndex: _, dataEndIndex: S },
                    d(
                      {
                        props: m.props,
                        dataStartIndex: _,
                        dataEndIndex: S,
                        updateId: A,
                      },
                      m.state,
                    ),
                  );
                }),
                  m.triggerSyncEvent({ dataStartIndex: _, dataEndIndex: S }));
              }
            }),
            G(m, "handleMouseEnter", function (g) {
              var _ = m.getMouseInfo(g);
              if (_) {
                var S = I(I({}, _), {}, { isTooltipActive: !0 });
                (m.setState(S), m.triggerSyncEvent(S));
                var A = m.props.onMouseEnter;
                Z(A) && A(S, g);
              }
            }),
            G(m, "triggeredAfterMouseMove", function (g) {
              var _ = m.getMouseInfo(g),
                S = _
                  ? I(I({}, _), {}, { isTooltipActive: !0 })
                  : { isTooltipActive: !1 };
              (m.setState(S), m.triggerSyncEvent(S));
              var A = m.props.onMouseMove;
              Z(A) && A(S, g);
            }),
            G(m, "handleItemMouseEnter", function (g) {
              m.setState(function () {
                return {
                  isTooltipActive: !0,
                  activeItem: g,
                  activePayload: g.tooltipPayload,
                  activeCoordinate: g.tooltipPosition || { x: g.cx, y: g.cy },
                };
              });
            }),
            G(m, "handleItemMouseLeave", function () {
              m.setState(function () {
                return { isTooltipActive: !1 };
              });
            }),
            G(m, "handleMouseMove", function (g) {
              (g.persist(), m.throttleTriggeredAfterMouseMove(g));
            }),
            G(m, "handleMouseLeave", function (g) {
              m.throttleTriggeredAfterMouseMove.cancel();
              var _ = { isTooltipActive: !1 };
              (m.setState(_), m.triggerSyncEvent(_));
              var S = m.props.onMouseLeave;
              Z(S) && S(_, g);
            }),
            G(m, "handleOuterEvent", function (g) {
              var _ = xO(g),
                S = Ge(m.props, "".concat(_));
              if (_ && Z(S)) {
                var A, $;
                (/.*touch.*/i.test(_)
                  ? ($ = m.getMouseInfo(g.changedTouches[0]))
                  : ($ = m.getMouseInfo(g)),
                  S((A = $) !== null && A !== void 0 ? A : {}, g));
              }
            }),
            G(m, "handleClick", function (g) {
              var _ = m.getMouseInfo(g);
              if (_) {
                var S = I(I({}, _), {}, { isTooltipActive: !0 });
                (m.setState(S), m.triggerSyncEvent(S));
                var A = m.props.onClick;
                Z(A) && A(S, g);
              }
            }),
            G(m, "handleMouseDown", function (g) {
              var _ = m.props.onMouseDown;
              if (Z(_)) {
                var S = m.getMouseInfo(g);
                _(S, g);
              }
            }),
            G(m, "handleMouseUp", function (g) {
              var _ = m.props.onMouseUp;
              if (Z(_)) {
                var S = m.getMouseInfo(g);
                _(S, g);
              }
            }),
            G(m, "handleTouchMove", function (g) {
              g.changedTouches != null &&
                g.changedTouches.length > 0 &&
                m.throttleTriggeredAfterMouseMove(g.changedTouches[0]);
            }),
            G(m, "handleTouchStart", function (g) {
              g.changedTouches != null &&
                g.changedTouches.length > 0 &&
                m.handleMouseDown(g.changedTouches[0]);
            }),
            G(m, "handleTouchEnd", function (g) {
              g.changedTouches != null &&
                g.changedTouches.length > 0 &&
                m.handleMouseUp(g.changedTouches[0]);
            }),
            G(m, "handleDoubleClick", function (g) {
              var _ = m.props.onDoubleClick;
              if (Z(_)) {
                var S = m.getMouseInfo(g);
                _(S, g);
              }
            }),
            G(m, "handleContextMenu", function (g) {
              var _ = m.props.onContextMenu;
              if (Z(_)) {
                var S = m.getMouseInfo(g);
                _(S, g);
              }
            }),
            G(m, "triggerSyncEvent", function (g) {
              m.props.syncId !== void 0 &&
                Gs.emit(Ks, m.props.syncId, g, m.eventEmitterSymbol);
            }),
            G(m, "applySyncEvent", function (g) {
              var _ = m.props,
                S = _.layout,
                A = _.syncMethod,
                $ = m.state.updateId,
                E = g.dataStartIndex,
                P = g.dataEndIndex;
              if (g.dataStartIndex !== void 0 || g.dataEndIndex !== void 0)
                m.setState(
                  I(
                    { dataStartIndex: E, dataEndIndex: P },
                    d(
                      {
                        props: m.props,
                        dataStartIndex: E,
                        dataEndIndex: P,
                        updateId: $,
                      },
                      m.state,
                    ),
                  ),
                );
              else if (g.activeTooltipIndex !== void 0) {
                var j = g.chartX,
                  C = g.chartY,
                  M = g.activeTooltipIndex,
                  k = m.state,
                  N = k.offset,
                  L = k.tooltipTicks;
                if (!N) return;
                if (typeof A == "function") M = A(L, g);
                else if (A === "value") {
                  M = -1;
                  for (var B = 0; B < L.length; B++)
                    if (L[B].value === g.activeLabel) {
                      M = B;
                      break;
                    }
                }
                var z = I(I({}, N), {}, { x: N.left, y: N.top }),
                  K = Math.min(j, z.x + z.width),
                  U = Math.min(C, z.y + z.height),
                  V = L[M] && L[M].value,
                  se = df(m.state, m.props.data, M),
                  ve = L[M]
                    ? {
                        x: S === "horizontal" ? L[M].coordinate : K,
                        y: S === "horizontal" ? U : L[M].coordinate,
                      }
                    : fw;
                m.setState(
                  I(
                    I({}, g),
                    {},
                    {
                      activeLabel: V,
                      activeCoordinate: ve,
                      activePayload: se,
                      activeTooltipIndex: M,
                    },
                  ),
                );
              } else m.setState(g);
            }),
            G(m, "renderCursor", function (g) {
              var _,
                S = m.state,
                A = S.isTooltipActive,
                $ = S.activeCoordinate,
                E = S.activePayload,
                P = S.offset,
                j = S.activeTooltipIndex,
                C = S.tooltipAxisBandSize,
                M = m.getTooltipEventType(),
                k = (_ = g.props.active) !== null && _ !== void 0 ? _ : A,
                N = m.props.layout,
                L = g.key || "_recharts-cursor";
              return T.createElement(BD, {
                key: L,
                activeCoordinate: $,
                activePayload: E,
                activeTooltipIndex: j,
                chartName: r,
                element: g,
                isActive: k,
                layout: N,
                offset: P,
                tooltipAxisBandSize: C,
                tooltipEventType: M,
              });
            }),
            G(m, "renderPolarAxis", function (g, _, S) {
              var A = Ge(g, "type.axisType"),
                $ = Ge(m.state, "".concat(A, "Map")),
                E = g.type.defaultProps,
                P = E !== void 0 ? I(I({}, E), g.props) : g.props,
                j = $ && $[P["".concat(A, "Id")]];
              return R.cloneElement(
                g,
                I(
                  I({}, j),
                  {},
                  {
                    className: te(A, j.className),
                    key: g.key || "".concat(_, "-").concat(S),
                    ticks: ht(j, !0),
                  },
                ),
              );
            }),
            G(m, "renderPolarGrid", function (g) {
              var _ = g.props,
                S = _.radialLines,
                A = _.polarAngles,
                $ = _.polarRadius,
                E = m.state,
                P = E.radiusAxisMap,
                j = E.angleAxisMap,
                C = At(P),
                M = At(j),
                k = M.cx,
                N = M.cy,
                L = M.innerRadius,
                B = M.outerRadius;
              return R.cloneElement(g, {
                polarAngles: Array.isArray(A)
                  ? A
                  : ht(M, !0).map(function (z) {
                      return z.coordinate;
                    }),
                polarRadius: Array.isArray($)
                  ? $
                  : ht(C, !0).map(function (z) {
                      return z.coordinate;
                    }),
                cx: k,
                cy: N,
                innerRadius: L,
                outerRadius: B,
                key: g.key || "polar-grid",
                radialLines: S,
              });
            }),
            G(m, "renderLegend", function () {
              var g = m.state.formattedGraphicalItems,
                _ = m.props,
                S = _.children,
                A = _.width,
                $ = _.height,
                E = m.props.margin || {},
                P = A - (E.left || 0) - (E.right || 0),
                j = ox({
                  children: S,
                  formattedGraphicalItems: g,
                  legendWidth: P,
                  legendContent: s,
                });
              if (!j) return null;
              var C = j.item,
                M = tb(j, FD);
              return R.cloneElement(
                C,
                I(
                  I({}, M),
                  {},
                  {
                    chartWidth: A,
                    chartHeight: $,
                    margin: E,
                    onBBoxUpdate: m.handleLegendBBoxUpdate,
                  },
                ),
              );
            }),
            G(m, "renderTooltip", function () {
              var g,
                _ = m.props,
                S = _.children,
                A = _.accessibilityLayer,
                $ = Le(S, Ze);
              if (!$) return null;
              var E = m.state,
                P = E.isTooltipActive,
                j = E.activeCoordinate,
                C = E.activePayload,
                M = E.activeLabel,
                k = E.offset,
                N = (g = $.props.active) !== null && g !== void 0 ? g : P;
              return R.cloneElement($, {
                viewBox: I(I({}, k), {}, { x: k.left, y: k.top }),
                active: N,
                label: M,
                payload: N ? C : [],
                coordinate: j,
                accessibilityLayer: A,
              });
            }),
            G(m, "renderBrush", function (g) {
              var _ = m.props,
                S = _.margin,
                A = _.data,
                $ = m.state,
                E = $.offset,
                P = $.dataStartIndex,
                j = $.dataEndIndex,
                C = $.updateId;
              return R.cloneElement(g, {
                key: g.key || "_recharts-brush",
                onChange: li(m.handleBrushChange, g.props.onChange),
                data: A,
                x: q(g.props.x) ? g.props.x : E.left,
                y: q(g.props.y)
                  ? g.props.y
                  : E.top + E.height + E.brushBottom - (S.bottom || 0),
                width: q(g.props.width) ? g.props.width : E.width,
                startIndex: P,
                endIndex: j,
                updateId: "brush-".concat(C),
              });
            }),
            G(m, "renderReferenceElement", function (g, _, S) {
              if (!g) return null;
              var A = m,
                $ = A.clipPathId,
                E = m.state,
                P = E.xAxisMap,
                j = E.yAxisMap,
                C = E.offset,
                M = g.type.defaultProps || {},
                k = g.props,
                N = k.xAxisId,
                L = N === void 0 ? M.xAxisId : N,
                B = k.yAxisId,
                z = B === void 0 ? M.yAxisId : B;
              return R.cloneElement(g, {
                key: g.key || "".concat(_, "-").concat(S),
                xAxis: P[L],
                yAxis: j[z],
                viewBox: {
                  x: C.left,
                  y: C.top,
                  width: C.width,
                  height: C.height,
                },
                clipPathId: $,
              });
            }),
            G(m, "renderActivePoints", function (g) {
              var _ = g.item,
                S = g.activePoint,
                A = g.basePoint,
                $ = g.childIndex,
                E = g.isRange,
                P = [],
                j = _.props.key,
                C =
                  _.item.type.defaultProps !== void 0
                    ? I(I({}, _.item.type.defaultProps), _.item.props)
                    : _.item.props,
                M = C.activeDot,
                k = C.dataKey,
                N = I(
                  I(
                    {
                      index: $,
                      dataKey: k,
                      cx: S.x,
                      cy: S.y,
                      r: 4,
                      fill: uh(_.item),
                      strokeWidth: 2,
                      stroke: "#fff",
                      payload: S.payload,
                      value: S.value,
                    },
                    Q(M, !1),
                  ),
                  mi(M),
                );
              return (
                P.push(
                  b.renderActiveDot(
                    M,
                    N,
                    "".concat(j, "-activePoint-").concat($),
                  ),
                ),
                A
                  ? P.push(
                      b.renderActiveDot(
                        M,
                        I(I({}, N), {}, { cx: A.x, cy: A.y }),
                        "".concat(j, "-basePoint-").concat($),
                      ),
                    )
                  : E && P.push(null),
                P
              );
            }),
            G(m, "renderGraphicChild", function (g, _, S) {
              var A = m.filterFormatItem(g, _, S);
              if (!A) return null;
              var $ = m.getTooltipEventType(),
                E = m.state,
                P = E.isTooltipActive,
                j = E.tooltipAxis,
                C = E.activeTooltipIndex,
                M = E.activeLabel,
                k = m.props.children,
                N = Le(k, Ze),
                L = A.props,
                B = L.points,
                z = L.isRange,
                K = L.baseLine,
                U =
                  A.item.type.defaultProps !== void 0
                    ? I(I({}, A.item.type.defaultProps), A.item.props)
                    : A.item.props,
                V = U.activeDot,
                se = U.hide,
                ve = U.activeBar,
                De = U.activeShape,
                kt = !!(!se && P && N && (V || ve || De)),
                $e = {};
              $ !== "axis" && N && N.props.trigger === "click"
                ? ($e = {
                    onClick: li(m.handleItemMouseEnter, g.props.onClick),
                  })
                : $ !== "axis" &&
                  ($e = {
                    onMouseLeave: li(
                      m.handleItemMouseLeave,
                      g.props.onMouseLeave,
                    ),
                    onMouseEnter: li(
                      m.handleItemMouseEnter,
                      g.props.onMouseEnter,
                    ),
                  });
              var F = R.cloneElement(g, I(I({}, A.props), $e));
              function X(Dt) {
                return typeof j.dataKey == "function"
                  ? j.dataKey(Dt.payload)
                  : null;
              }
              if (kt)
                if (C >= 0) {
                  var Y, D;
                  if (j.dataKey && !j.allowDuplicatedCategory) {
                    var he =
                      typeof j.dataKey == "function"
                        ? X
                        : "payload.".concat(j.dataKey.toString());
                    ((Y = yi(B, he, M)), (D = z && K && yi(K, he, M)));
                  } else
                    ((Y = B == null ? void 0 : B[C]), (D = z && K && K[C]));
                  if (De || ve) {
                    var ee =
                      g.props.activeIndex !== void 0 ? g.props.activeIndex : C;
                    return [
                      R.cloneElement(
                        g,
                        I(I(I({}, A.props), $e), {}, { activeIndex: ee }),
                      ),
                      null,
                      null,
                    ];
                  }
                  if (!J(Y))
                    return [F].concat(
                      Rr(
                        m.renderActivePoints({
                          item: A,
                          activePoint: Y,
                          basePoint: D,
                          childIndex: C,
                          isRange: z,
                        }),
                      ),
                    );
                } else {
                  var ge,
                    be =
                      (ge = m.getItemByXY(m.state.activeCoordinate)) !== null &&
                      ge !== void 0
                        ? ge
                        : { graphicalItem: F },
                    Ie = be.graphicalItem,
                    _t = Ie.item,
                    rr = _t === void 0 ? g : _t,
                    ti = Ie.childIndex,
                    Nt = I(I(I({}, A.props), $e), {}, { activeIndex: ti });
                  return [R.cloneElement(rr, Nt), null, null];
                }
              return z ? [F, null, null] : [F, null];
            }),
            G(m, "renderCustomized", function (g, _, S) {
              return R.cloneElement(
                g,
                I(
                  I({ key: "recharts-customized-".concat(S) }, m.props),
                  m.state,
                ),
              );
            }),
            G(m, "renderMap", {
              CartesianGrid: { handler: vi, once: !0 },
              ReferenceArea: { handler: m.renderReferenceElement },
              ReferenceLine: { handler: vi },
              ReferenceDot: { handler: m.renderReferenceElement },
              XAxis: { handler: vi },
              YAxis: { handler: vi },
              Brush: { handler: m.renderBrush, once: !0 },
              Bar: { handler: m.renderGraphicChild },
              Line: { handler: m.renderGraphicChild },
              Area: { handler: m.renderGraphicChild },
              Radar: { handler: m.renderGraphicChild },
              RadialBar: { handler: m.renderGraphicChild },
              Scatter: { handler: m.renderGraphicChild },
              Pie: { handler: m.renderGraphicChild },
              Funnel: { handler: m.renderGraphicChild },
              Tooltip: { handler: m.renderCursor, once: !0 },
              PolarGrid: { handler: m.renderPolarGrid, once: !0 },
              PolarAngleAxis: { handler: m.renderPolarAxis },
              PolarRadiusAxis: { handler: m.renderPolarAxis },
              Customized: { handler: m.renderCustomized },
            }),
            (m.clipPathId = "".concat(
              (w = x.id) !== null && w !== void 0 ? w : Kn("recharts"),
              "-clip",
            )),
            (m.throttleTriggeredAfterMouseMove = o0(
              m.triggeredAfterMouseMove,
              (O = x.throttleDelay) !== null && O !== void 0 ? O : 1e3 / 60,
            )),
            (m.state = {}),
            m
          );
        }
        return (
          QD(b, p),
          XD(b, [
            {
              key: "componentDidMount",
              value: function () {
                var w, O;
                (this.addListener(),
                  this.accessibilityManager.setDetails({
                    container: this.container,
                    offset: {
                      left:
                        (w = this.props.margin.left) !== null && w !== void 0
                          ? w
                          : 0,
                      top:
                        (O = this.props.margin.top) !== null && O !== void 0
                          ? O
                          : 0,
                    },
                    coordinateList: this.state.tooltipTicks,
                    mouseHandlerCallback: this.triggeredAfterMouseMove,
                    layout: this.props.layout,
                  }),
                  this.displayDefaultTooltip());
              },
            },
            {
              key: "displayDefaultTooltip",
              value: function () {
                var w = this.props,
                  O = w.children,
                  m = w.data,
                  g = w.height,
                  _ = w.layout,
                  S = Le(O, Ze);
                if (S) {
                  var A = S.props.defaultIndex;
                  if (
                    !(
                      typeof A != "number" ||
                      A < 0 ||
                      A > this.state.tooltipTicks.length - 1
                    )
                  ) {
                    var $ =
                        this.state.tooltipTicks[A] &&
                        this.state.tooltipTicks[A].value,
                      E = df(this.state, m, A, $),
                      P = this.state.tooltipTicks[A].coordinate,
                      j = (this.state.offset.top + g) / 2,
                      C = _ === "horizontal",
                      M = C ? { x: P, y: j } : { y: P, x: j },
                      k = this.state.formattedGraphicalItems.find(function (L) {
                        var B = L.item;
                        return B.type.name === "Scatter";
                      });
                    k &&
                      ((M = I(I({}, M), k.props.points[A].tooltipPosition)),
                      (E = k.props.points[A].tooltipPayload));
                    var N = {
                      activeTooltipIndex: A,
                      isTooltipActive: !0,
                      activeLabel: $,
                      activePayload: E,
                      activeCoordinate: M,
                    };
                    (this.setState(N),
                      this.renderCursor(S),
                      this.accessibilityManager.setIndex(A));
                  }
                }
              },
            },
            {
              key: "getSnapshotBeforeUpdate",
              value: function (w, O) {
                if (!this.props.accessibilityLayer) return null;
                if (
                  (this.state.tooltipTicks !== O.tooltipTicks &&
                    this.accessibilityManager.setDetails({
                      coordinateList: this.state.tooltipTicks,
                    }),
                  this.props.layout !== w.layout &&
                    this.accessibilityManager.setDetails({
                      layout: this.props.layout,
                    }),
                  this.props.margin !== w.margin)
                ) {
                  var m, g;
                  this.accessibilityManager.setDetails({
                    offset: {
                      left:
                        (m = this.props.margin.left) !== null && m !== void 0
                          ? m
                          : 0,
                      top:
                        (g = this.props.margin.top) !== null && g !== void 0
                          ? g
                          : 0,
                    },
                  });
                }
                return null;
              },
            },
            {
              key: "componentDidUpdate",
              value: function (w) {
                Zs([Le(w.children, Ze)], [Le(this.props.children, Ze)]) ||
                  this.displayDefaultTooltip();
              },
            },
            {
              key: "componentWillUnmount",
              value: function () {
                (this.removeListener(),
                  this.throttleTriggeredAfterMouseMove.cancel());
              },
            },
            {
              key: "getTooltipEventType",
              value: function () {
                var w = Le(this.props.children, Ze);
                if (w && typeof w.props.shared == "boolean") {
                  var O = w.props.shared ? "axis" : "item";
                  return u.indexOf(O) >= 0 ? O : a;
                }
                return a;
              },
            },
            {
              key: "getMouseInfo",
              value: function (w) {
                if (!this.container) return null;
                var O = this.container,
                  m = O.getBoundingClientRect(),
                  g = uA(m),
                  _ = {
                    chartX: Math.round(w.pageX - g.left),
                    chartY: Math.round(w.pageY - g.top),
                  },
                  S = m.width / O.offsetWidth || 1,
                  A = this.inRange(_.chartX, _.chartY, S);
                if (!A) return null;
                var $ = this.state,
                  E = $.xAxisMap,
                  P = $.yAxisMap,
                  j = this.getTooltipEventType(),
                  C = nb(this.state, this.props.data, this.props.layout, A);
                if (j !== "axis" && E && P) {
                  var M = At(E).scale,
                    k = At(P).scale,
                    N = M && M.invert ? M.invert(_.chartX) : null,
                    L = k && k.invert ? k.invert(_.chartY) : null;
                  return I(I({}, _), {}, { xValue: N, yValue: L }, C);
                }
                return C ? I(I({}, _), C) : null;
              },
            },
            {
              key: "inRange",
              value: function (w, O) {
                var m =
                    arguments.length > 2 && arguments[2] !== void 0
                      ? arguments[2]
                      : 1,
                  g = this.props.layout,
                  _ = w / m,
                  S = O / m;
                if (g === "horizontal" || g === "vertical") {
                  var A = this.state.offset,
                    $ =
                      _ >= A.left &&
                      _ <= A.left + A.width &&
                      S >= A.top &&
                      S <= A.top + A.height;
                  return $ ? { x: _, y: S } : null;
                }
                var E = this.state,
                  P = E.angleAxisMap,
                  j = E.radiusAxisMap;
                if (P && j) {
                  var C = At(P);
                  return xm({ x: _, y: S }, C);
                }
                return null;
              },
            },
            {
              key: "parseEventsOfWrapper",
              value: function () {
                var w = this.props.children,
                  O = this.getTooltipEventType(),
                  m = Le(w, Ze),
                  g = {};
                m &&
                  O === "axis" &&
                  (m.props.trigger === "click"
                    ? (g = { onClick: this.handleClick })
                    : (g = {
                        onMouseEnter: this.handleMouseEnter,
                        onDoubleClick: this.handleDoubleClick,
                        onMouseMove: this.handleMouseMove,
                        onMouseLeave: this.handleMouseLeave,
                        onTouchMove: this.handleTouchMove,
                        onTouchStart: this.handleTouchStart,
                        onTouchEnd: this.handleTouchEnd,
                        onContextMenu: this.handleContextMenu,
                      }));
                var _ = mi(this.props, this.handleOuterEvent);
                return I(I({}, _), g);
              },
            },
            {
              key: "addListener",
              value: function () {
                Gs.on(Ks, this.handleReceiveSyncEvent);
              },
            },
            {
              key: "removeListener",
              value: function () {
                Gs.removeListener(Ks, this.handleReceiveSyncEvent);
              },
            },
            {
              key: "filterFormatItem",
              value: function (w, O, m) {
                for (
                  var g = this.state.formattedGraphicalItems,
                    _ = 0,
                    S = g.length;
                  _ < S;
                  _++
                ) {
                  var A = g[_];
                  if (
                    A.item === w ||
                    A.props.key === w.key ||
                    (O === pt(A.item.type) && m === A.childIndex)
                  )
                    return A;
                }
                return null;
              },
            },
            {
              key: "renderClipPath",
              value: function () {
                var w = this.clipPathId,
                  O = this.state.offset,
                  m = O.left,
                  g = O.top,
                  _ = O.height,
                  S = O.width;
                return T.createElement(
                  "defs",
                  null,
                  T.createElement(
                    "clipPath",
                    { id: w },
                    T.createElement("rect", {
                      x: m,
                      y: g,
                      height: _,
                      width: S,
                    }),
                  ),
                );
              },
            },
            {
              key: "getXScales",
              value: function () {
                var w = this.state.xAxisMap;
                return w
                  ? Object.entries(w).reduce(function (O, m) {
                      var g = eb(m, 2),
                        _ = g[0],
                        S = g[1];
                      return I(I({}, O), {}, G({}, _, S.scale));
                    }, {})
                  : null;
              },
            },
            {
              key: "getYScales",
              value: function () {
                var w = this.state.yAxisMap;
                return w
                  ? Object.entries(w).reduce(function (O, m) {
                      var g = eb(m, 2),
                        _ = g[0],
                        S = g[1];
                      return I(I({}, O), {}, G({}, _, S.scale));
                    }, {})
                  : null;
              },
            },
            {
              key: "getXScaleByAxisId",
              value: function (w) {
                var O;
                return (O = this.state.xAxisMap) === null ||
                  O === void 0 ||
                  (O = O[w]) === null ||
                  O === void 0
                  ? void 0
                  : O.scale;
              },
            },
            {
              key: "getYScaleByAxisId",
              value: function (w) {
                var O;
                return (O = this.state.yAxisMap) === null ||
                  O === void 0 ||
                  (O = O[w]) === null ||
                  O === void 0
                  ? void 0
                  : O.scale;
              },
            },
            {
              key: "getItemByXY",
              value: function (w) {
                var O = this.state,
                  m = O.formattedGraphicalItems,
                  g = O.activeItem;
                if (m && m.length)
                  for (var _ = 0, S = m.length; _ < S; _++) {
                    var A = m[_],
                      $ = A.props,
                      E = A.item,
                      P =
                        E.type.defaultProps !== void 0
                          ? I(I({}, E.type.defaultProps), E.props)
                          : E.props,
                      j = pt(E.type);
                    if (j === "Bar") {
                      var C = ($.data || []).find(function (L) {
                        return E$(w, L);
                      });
                      if (C) return { graphicalItem: A, payload: C };
                    } else if (j === "RadialBar") {
                      var M = ($.data || []).find(function (L) {
                        return xm(w, L);
                      });
                      if (M) return { graphicalItem: A, payload: M };
                    } else if (Ra(A, g) || qa(A, g) || qn(A, g)) {
                      var k = gI({
                          graphicalItem: A,
                          activeTooltipItem: g,
                          itemData: P.data,
                        }),
                        N = P.activeIndex === void 0 ? k : P.activeIndex;
                      return {
                        graphicalItem: I(I({}, A), {}, { childIndex: N }),
                        payload: qn(A, g) ? P.data[k] : A.props.data[k],
                      };
                    }
                  }
                return null;
              },
            },
            {
              key: "render",
              value: function () {
                var w = this;
                if (!Mp(this)) return null;
                var O = this.props,
                  m = O.children,
                  g = O.className,
                  _ = O.width,
                  S = O.height,
                  A = O.style,
                  $ = O.compact,
                  E = O.title,
                  P = O.desc,
                  j = tb(O, UD),
                  C = Q(j, !1);
                if ($)
                  return T.createElement(
                    Ng,
                    {
                      state: this.state,
                      width: this.props.width,
                      height: this.props.height,
                      clipPathId: this.clipPathId,
                    },
                    T.createElement(
                      Qs,
                      sr({}, C, { width: _, height: S, title: E, desc: P }),
                      this.renderClipPath(),
                      $p(m, this.renderMap),
                    ),
                  );
                if (this.props.accessibilityLayer) {
                  var M, k;
                  ((C.tabIndex =
                    (M = this.props.tabIndex) !== null && M !== void 0 ? M : 0),
                    (C.role =
                      (k = this.props.role) !== null && k !== void 0
                        ? k
                        : "application"),
                    (C.onKeyDown = function (L) {
                      w.accessibilityManager.keyboardEvent(L);
                    }),
                    (C.onFocus = function () {
                      w.accessibilityManager.focus();
                    }));
                }
                var N = this.parseEventsOfWrapper();
                return T.createElement(
                  Ng,
                  {
                    state: this.state,
                    width: this.props.width,
                    height: this.props.height,
                    clipPathId: this.clipPathId,
                  },
                  T.createElement(
                    "div",
                    sr(
                      {
                        className: te("recharts-wrapper", g),
                        style: I(
                          {
                            position: "relative",
                            cursor: "default",
                            width: _,
                            height: S,
                          },
                          A,
                        ),
                      },
                      N,
                      {
                        ref: function (B) {
                          w.container = B;
                        },
                      },
                    ),
                    T.createElement(
                      Qs,
                      sr({}, C, {
                        width: _,
                        height: S,
                        title: E,
                        desc: P,
                        style: aR,
                      }),
                      this.renderClipPath(),
                      $p(m, this.renderMap),
                    ),
                    this.renderLegend(),
                    this.renderTooltip(),
                  ),
                );
              },
            },
          ])
        );
      })(R.Component);
    (G(y, "displayName", r),
      G(
        y,
        "defaultProps",
        I(
          {
            layout: "horizontal",
            stackOffset: "none",
            barCategoryGap: "10%",
            barGap: 4,
            margin: { top: 5, right: 5, bottom: 5, left: 5 },
            reverseStackOrder: !1,
            syncMethod: "index",
          },
          l,
        ),
      ),
      G(y, "getDerivedStateFromProps", function (p, b) {
        var x = p.dataKey,
          w = p.data,
          O = p.children,
          m = p.width,
          g = p.height,
          _ = p.layout,
          S = p.stackOffset,
          A = p.margin,
          $ = b.dataStartIndex,
          E = b.dataEndIndex;
        if (b.updateId === void 0) {
          var P = ib(p);
          return I(
            I(
              I({}, P),
              {},
              { updateId: 0 },
              d(I(I({ props: p }, P), {}, { updateId: 0 }), b),
            ),
            {},
            {
              prevDataKey: x,
              prevData: w,
              prevWidth: m,
              prevHeight: g,
              prevLayout: _,
              prevStackOffset: S,
              prevMargin: A,
              prevChildren: O,
            },
          );
        }
        if (
          x !== b.prevDataKey ||
          w !== b.prevData ||
          m !== b.prevWidth ||
          g !== b.prevHeight ||
          _ !== b.prevLayout ||
          S !== b.prevStackOffset ||
          !lr(A, b.prevMargin)
        ) {
          var j = ib(p),
            C = {
              chartX: b.chartX,
              chartY: b.chartY,
              isTooltipActive: b.isTooltipActive,
            },
            M = I(I({}, nb(b, w, _)), {}, { updateId: b.updateId + 1 }),
            k = I(I(I({}, j), C), M);
          return I(
            I(I({}, k), d(I({ props: p }, k), b)),
            {},
            {
              prevDataKey: x,
              prevData: w,
              prevWidth: m,
              prevHeight: g,
              prevLayout: _,
              prevStackOffset: S,
              prevMargin: A,
              prevChildren: O,
            },
          );
        }
        if (!Zs(O, b.prevChildren)) {
          var N,
            L,
            B,
            z,
            K = Le(O, Ar),
            U =
              K &&
              (N =
                (L = K.props) === null || L === void 0
                  ? void 0
                  : L.startIndex) !== null &&
              N !== void 0
                ? N
                : $,
            V =
              K &&
              (B =
                (z = K.props) === null || z === void 0
                  ? void 0
                  : z.endIndex) !== null &&
              B !== void 0
                ? B
                : E,
            se = U !== $ || V !== E,
            ve = !J(w),
            De = ve && !se ? b.updateId : b.updateId + 1;
          return I(
            I(
              { updateId: De },
              d(
                I(
                  I({ props: p }, b),
                  {},
                  { updateId: De, dataStartIndex: U, dataEndIndex: V },
                ),
                b,
              ),
            ),
            {},
            { prevChildren: O, dataStartIndex: U, dataEndIndex: V },
          );
        }
        return null;
      }),
      G(y, "renderActiveDot", function (p, b, x) {
        var w;
        return (
          R.isValidElement(p)
            ? (w = R.cloneElement(p, b))
            : Z(p)
              ? (w = p(b))
              : (w = T.createElement(sh, b)),
          T.createElement(de, { className: "recharts-active-dot", key: x }, w)
        );
      }));
    var v = R.forwardRef(function (b, x) {
      return T.createElement(y, sr({}, b, { ref: x }));
    });
    return ((v.displayName = y.displayName), v);
  },
  vR = pw({
    chartName: "LineChart",
    GraphicalChild: ei,
    axisComponents: [
      { axisType: "xAxis", AxisComp: Ir },
      { axisType: "yAxis", AxisComp: Nr },
    ],
    formatAxisMap: $x,
  }),
  yR = pw({
    chartName: "BarChart",
    GraphicalChild: tr,
    defaultTooltipEventType: "axis",
    validateTooltipEventTypes: ["axis", "item"],
    axisComponents: [
      { axisType: "xAxis", AxisComp: Ir },
      { axisType: "yAxis", AxisComp: Nr },
    ],
    formatAxisMap: $x,
  });
const gR = () => {
  const e = Ga.reduce((r, n) => r + n.revenue, 0),
    t = Ka.filter((r) => r.stock < 20).length;
  return H.jsxs("div", {
    className: "container-shell space-y-8 pb-16 pt-10 md:pt-14",
    children: [
      H.jsxs("div", {
        children: [
          H.jsx("h1", {
            className: "font-display text-4xl font-semibold text-slate-900",
            children: "Admin dashboard",
          }),
          H.jsx("p", {
            className: "mt-3 text-sm leading-6 text-slate-600",
            children:
              "Revenue, orders, and inventory widgets powered by demo data and Recharts.",
          }),
        ],
      }),
      H.jsx("section", {
        className: "grid gap-5 md:grid-cols-2 xl:grid-cols-4",
        children: [
          {
            label: "Revenue",
            value: gw(e),
            icon: dw,
            tone: "bg-blue-50 text-brand-600",
          },
          {
            label: "Total Orders",
            value: `${bw.length + 24}`,
            icon: vw,
            tone: "bg-green-50 text-accent-600",
          },
          {
            label: "Products",
            value: `${Ka.length}`,
            icon: yw,
            tone: "bg-slate-100 text-slate-700",
          },
          {
            label: "Low Inventory",
            value: `${t}`,
            icon: mw,
            tone: "bg-amber-50 text-amber-600",
          },
        ].map((r) =>
          H.jsxs(
            "div",
            {
              className:
                "rounded-[30px] border border-slate-100 bg-white p-6 shadow-card",
              children: [
                H.jsx("div", {
                  className: `inline-flex h-12 w-12 items-center justify-center rounded-2xl ${r.tone}`,
                  children: H.jsx(r.icon, { className: "text-xl" }),
                }),
                H.jsx("p", {
                  className: "mt-5 text-sm text-slate-500",
                  children: r.label,
                }),
                H.jsx("h2", {
                  className:
                    "mt-2 font-display text-3xl font-semibold text-slate-900",
                  children: r.value,
                }),
              ],
            },
            r.label,
          ),
        ),
      }),
      H.jsxs("section", {
        className: "grid gap-8 xl:grid-cols-[1.15fr_0.85fr]",
        children: [
          H.jsxs("div", {
            className:
              "rounded-[34px] border border-slate-100 bg-white p-6 shadow-card md:p-8",
            children: [
              H.jsxs("div", {
                className: "mb-6",
                children: [
                  H.jsx("h2", {
                    className:
                      "font-display text-2xl font-semibold text-slate-900",
                    children: "Weekly revenue",
                  }),
                  H.jsx("p", {
                    className: "mt-2 text-sm text-slate-500",
                    children:
                      "Placeholder metrics ready to bind to backend analytics endpoints.",
                  }),
                ],
              }),
              H.jsx("div", {
                className: "h-[320px]",
                children: H.jsx(ey, {
                  width: "100%",
                  height: "100%",
                  children: H.jsxs(vR, {
                    data: Ga,
                    children: [
                      H.jsx(rf, { strokeDasharray: "3 3", stroke: "#e2e8f0" }),
                      H.jsx(Ir, { dataKey: "name", stroke: "#94a3b8" }),
                      H.jsx(Nr, { stroke: "#94a3b8" }),
                      H.jsx(Ze, {}),
                      H.jsx(ei, {
                        type: "monotone",
                        dataKey: "revenue",
                        stroke: "#2563eb",
                        strokeWidth: 3,
                        dot: { fill: "#2563eb", strokeWidth: 2 },
                      }),
                    ],
                  }),
                }),
              }),
            ],
          }),
          H.jsxs("div", {
            className:
              "rounded-[34px] border border-slate-100 bg-white p-6 shadow-card md:p-8",
            children: [
              H.jsxs("div", {
                className: "mb-6",
                children: [
                  H.jsx("h2", {
                    className:
                      "font-display text-2xl font-semibold text-slate-900",
                    children: "Orders by day",
                  }),
                  H.jsx("p", {
                    className: "mt-2 text-sm text-slate-500",
                    children: "Daily order volume snapshot.",
                  }),
                ],
              }),
              H.jsx("div", {
                className: "h-[320px]",
                children: H.jsx(ey, {
                  width: "100%",
                  height: "100%",
                  children: H.jsxs(yR, {
                    data: Ga,
                    children: [
                      H.jsx(rf, { strokeDasharray: "3 3", stroke: "#e2e8f0" }),
                      H.jsx(Ir, { dataKey: "name", stroke: "#94a3b8" }),
                      H.jsx(Nr, { stroke: "#94a3b8" }),
                      H.jsx(Ze, {}),
                      H.jsx(tr, {
                        dataKey: "orders",
                        fill: "#16a34a",
                        radius: [10, 10, 0, 0],
                      }),
                    ],
                  }),
                }),
              }),
            ],
          }),
        ],
      }),
      H.jsxs("section", {
        className: "grid gap-5 md:grid-cols-2",
        children: [
          H.jsxs(wh, {
            to: "/admin/products",
            className:
              "rounded-[30px] border border-slate-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft",
            children: [
              H.jsx("p", {
                className: "text-sm font-semibold text-brand-600",
                children: "Product management",
              }),
              H.jsx("h2", {
                className:
                  "mt-3 font-display text-2xl font-semibold text-slate-900",
                children: "Manage inventory and pricing",
              }),
              H.jsx("p", {
                className: "mt-3 text-sm leading-6 text-slate-600",
                children:
                  "Open the products workspace to edit stock, pricing, and CRUD placeholders.",
              }),
            ],
          }),
          H.jsxs(wh, {
            to: "/admin/orders",
            className:
              "rounded-[30px] border border-slate-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft",
            children: [
              H.jsx("p", {
                className: "text-sm font-semibold text-accent-600",
                children: "Order operations",
              }),
              H.jsx("h2", {
                className:
                  "mt-3 font-display text-2xl font-semibold text-slate-900",
                children: "Review and track incoming orders",
              }),
              H.jsx("p", {
                className: "mt-3 text-sm leading-6 text-slate-600",
                children:
                  "Jump into the orders board to inspect statuses and future admin actions.",
              }),
            ],
          }),
        ],
      }),
      H.jsxs("section", {
        className:
          "rounded-[34px] border border-slate-100 bg-white p-6 shadow-card md:p-8",
        children: [
          H.jsxs("div", {
            className: "mb-6",
            children: [
              H.jsx("h2", {
                className: "font-display text-2xl font-semibold text-slate-900",
                children: "Inventory status",
              }),
              H.jsx("p", {
                className: "mt-2 text-sm text-slate-500",
                children:
                  "Products can later be sourced directly from your product management API.",
              }),
            ],
          }),
          H.jsx("div", {
            className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
            children: Ka.map((r) =>
              H.jsx(
                "div",
                {
                  className:
                    "rounded-3xl border border-slate-100 bg-slate-50 p-4",
                  children: H.jsxs("div", {
                    className: "flex items-start justify-between gap-4",
                    children: [
                      H.jsxs("div", {
                        children: [
                          H.jsx("p", {
                            className: "font-semibold text-slate-900",
                            children: r.name,
                          }),
                          H.jsx("p", {
                            className: "mt-1 text-sm text-slate-500",
                            children: r.category,
                          }),
                        ],
                      }),
                      H.jsxs("span", {
                        className: `status-badge ${r.stock < 20 ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"}`,
                        children: [r.stock, " in stock"],
                      }),
                    ],
                  }),
                },
                r.id,
              ),
            ),
          }),
        ],
      }),
    ],
  });
};
export { gR as default };
