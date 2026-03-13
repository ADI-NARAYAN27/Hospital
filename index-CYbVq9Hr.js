const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/Home-D4QGIRGV.js",
      "assets/ProductCard-fZLsuaC9.js",
      "assets/Menu-CAcR6FCb.js",
      "assets/productService-BvnjmKfn.js",
      "assets/ProductDetails-CjvgiWhd.js",
      "assets/Checkout-D4CG_C9X.js",
      "assets/orderService-BpsYE1p0.js",
      "assets/Orders-vdd6Pu_A.js",
    ]),
) => i.map((i) => d[i]);
function Kh(r, l) {
  for (var i = 0; i < l.length; i++) {
    const u = l[i];
    if (typeof u != "string" && !Array.isArray(u)) {
      for (const c in u)
        if (c !== "default" && !(c in r)) {
          const d = Object.getOwnPropertyDescriptor(u, c);
          d &&
            Object.defineProperty(
              r,
              c,
              d.get ? d : { enumerable: !0, get: () => u[c] },
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(r, Symbol.toStringTag, { value: "Module" }),
  );
}
(function () {
  const l = document.createElement("link").relList;
  if (l && l.supports && l.supports("modulepreload")) return;
  for (const c of document.querySelectorAll('link[rel="modulepreload"]')) u(c);
  new MutationObserver((c) => {
    for (const d of c)
      if (d.type === "childList")
        for (const p of d.addedNodes)
          p.tagName === "LINK" && p.rel === "modulepreload" && u(p);
  }).observe(document, { childList: !0, subtree: !0 });
  function i(c) {
    const d = {};
    return (
      c.integrity && (d.integrity = c.integrity),
      c.referrerPolicy && (d.referrerPolicy = c.referrerPolicy),
      c.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : c.crossOrigin === "anonymous"
          ? (d.credentials = "omit")
          : (d.credentials = "same-origin"),
      d
    );
  }
  function u(c) {
    if (c.ep) return;
    c.ep = !0;
    const d = i(c);
    fetch(c.href, d);
  }
})();
var mv =
  typeof globalThis < "u"
    ? globalThis
    : typeof window < "u"
      ? window
      : typeof global < "u"
        ? global
        : typeof self < "u"
          ? self
          : {};
function nd(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default")
    ? r.default
    : r;
}
var Is = { exports: {} },
  Zr = {},
  Us = { exports: {} },
  re = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var hf;
function Jh() {
  if (hf) return re;
  hf = 1;
  var r = Symbol.for("react.element"),
    l = Symbol.for("react.portal"),
    i = Symbol.for("react.fragment"),
    u = Symbol.for("react.strict_mode"),
    c = Symbol.for("react.profiler"),
    d = Symbol.for("react.provider"),
    p = Symbol.for("react.context"),
    h = Symbol.for("react.forward_ref"),
    g = Symbol.for("react.suspense"),
    y = Symbol.for("react.memo"),
    w = Symbol.for("react.lazy"),
    S = Symbol.iterator;
  function L(k) {
    return k === null || typeof k != "object"
      ? null
      : ((k = (S && k[S]) || k["@@iterator"]),
        typeof k == "function" ? k : null);
  }
  var U = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    P = Object.assign,
    j = {};
  function _(k, z, te) {
    ((this.props = k),
      (this.context = z),
      (this.refs = j),
      (this.updater = te || U));
  }
  ((_.prototype.isReactComponent = {}),
    (_.prototype.setState = function (k, z) {
      if (typeof k != "object" && typeof k != "function" && k != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, k, z, "setState");
    }),
    (_.prototype.forceUpdate = function (k) {
      this.updater.enqueueForceUpdate(this, k, "forceUpdate");
    }));
  function K() {}
  K.prototype = _.prototype;
  function J(k, z, te) {
    ((this.props = k),
      (this.context = z),
      (this.refs = j),
      (this.updater = te || U));
  }
  var W = (J.prototype = new K());
  ((W.constructor = J), P(W, _.prototype), (W.isPureReactComponent = !0));
  var Q = Array.isArray,
    ie = Object.prototype.hasOwnProperty,
    he = { current: null },
    ue = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Le(k, z, te) {
    var ne,
      oe = {},
      se = null,
      me = null;
    if (z != null)
      for (ne in (z.ref !== void 0 && (me = z.ref),
      z.key !== void 0 && (se = "" + z.key),
      z))
        ie.call(z, ne) && !ue.hasOwnProperty(ne) && (oe[ne] = z[ne]);
    var fe = arguments.length - 2;
    if (fe === 1) oe.children = te;
    else if (1 < fe) {
      for (var xe = Array(fe), it = 0; it < fe; it++)
        xe[it] = arguments[it + 2];
      oe.children = xe;
    }
    if (k && k.defaultProps)
      for (ne in ((fe = k.defaultProps), fe))
        oe[ne] === void 0 && (oe[ne] = fe[ne]);
    return {
      $$typeof: r,
      type: k,
      key: se,
      ref: me,
      props: oe,
      _owner: he.current,
    };
  }
  function Qe(k, z) {
    return {
      $$typeof: r,
      type: k.type,
      key: z,
      ref: k.ref,
      props: k.props,
      _owner: k._owner,
    };
  }
  function $e(k) {
    return typeof k == "object" && k !== null && k.$$typeof === r;
  }
  function dt(k) {
    var z = { "=": "=0", ":": "=2" };
    return (
      "$" +
      k.replace(/[=:]/g, function (te) {
        return z[te];
      })
    );
  }
  var Ke = /\/+/g;
  function je(k, z) {
    return typeof k == "object" && k !== null && k.key != null
      ? dt("" + k.key)
      : z.toString(36);
  }
  function ze(k, z, te, ne, oe) {
    var se = typeof k;
    (se === "undefined" || se === "boolean") && (k = null);
    var me = !1;
    if (k === null) me = !0;
    else
      switch (se) {
        case "string":
        case "number":
          me = !0;
          break;
        case "object":
          switch (k.$$typeof) {
            case r:
            case l:
              me = !0;
          }
      }
    if (me)
      return (
        (me = k),
        (oe = oe(me)),
        (k = ne === "" ? "." + je(me, 0) : ne),
        Q(oe)
          ? ((te = ""),
            k != null && (te = k.replace(Ke, "$&/") + "/"),
            ze(oe, z, te, "", function (it) {
              return it;
            }))
          : oe != null &&
            ($e(oe) &&
              (oe = Qe(
                oe,
                te +
                  (!oe.key || (me && me.key === oe.key)
                    ? ""
                    : ("" + oe.key).replace(Ke, "$&/") + "/") +
                  k,
              )),
            z.push(oe)),
        1
      );
    if (((me = 0), (ne = ne === "" ? "." : ne + ":"), Q(k)))
      for (var fe = 0; fe < k.length; fe++) {
        se = k[fe];
        var xe = ne + je(se, fe);
        me += ze(se, z, te, xe, oe);
      }
    else if (((xe = L(k)), typeof xe == "function"))
      for (k = xe.call(k), fe = 0; !(se = k.next()).done; )
        ((se = se.value),
          (xe = ne + je(se, fe++)),
          (me += ze(se, z, te, xe, oe)));
    else if (se === "object")
      throw (
        (z = String(k)),
        Error(
          "Objects are not valid as a React child (found: " +
            (z === "[object Object]"
              ? "object with keys {" + Object.keys(k).join(", ") + "}"
              : z) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    return me;
  }
  function lt(k, z, te) {
    if (k == null) return k;
    var ne = [],
      oe = 0;
    return (
      ze(k, ne, "", "", function (se) {
        return z.call(te, se, oe++);
      }),
      ne
    );
  }
  function ce(k) {
    if (k._status === -1) {
      var z = k._result;
      ((z = z()),
        z.then(
          function (te) {
            (k._status === 0 || k._status === -1) &&
              ((k._status = 1), (k._result = te));
          },
          function (te) {
            (k._status === 0 || k._status === -1) &&
              ((k._status = 2), (k._result = te));
          },
        ),
        k._status === -1 && ((k._status = 0), (k._result = z)));
    }
    if (k._status === 1) return k._result.default;
    throw k._result;
  }
  var ye = { current: null },
    M = { transition: null },
    G = {
      ReactCurrentDispatcher: ye,
      ReactCurrentBatchConfig: M,
      ReactCurrentOwner: he,
    };
  function $() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (re.Children = {
      map: lt,
      forEach: function (k, z, te) {
        lt(
          k,
          function () {
            z.apply(this, arguments);
          },
          te,
        );
      },
      count: function (k) {
        var z = 0;
        return (
          lt(k, function () {
            z++;
          }),
          z
        );
      },
      toArray: function (k) {
        return (
          lt(k, function (z) {
            return z;
          }) || []
        );
      },
      only: function (k) {
        if (!$e(k))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return k;
      },
    }),
    (re.Component = _),
    (re.Fragment = i),
    (re.Profiler = c),
    (re.PureComponent = J),
    (re.StrictMode = u),
    (re.Suspense = g),
    (re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = G),
    (re.act = $),
    (re.cloneElement = function (k, z, te) {
      if (k == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            k +
            ".",
        );
      var ne = P({}, k.props),
        oe = k.key,
        se = k.ref,
        me = k._owner;
      if (z != null) {
        if (
          (z.ref !== void 0 && ((se = z.ref), (me = he.current)),
          z.key !== void 0 && (oe = "" + z.key),
          k.type && k.type.defaultProps)
        )
          var fe = k.type.defaultProps;
        for (xe in z)
          ie.call(z, xe) &&
            !ue.hasOwnProperty(xe) &&
            (ne[xe] = z[xe] === void 0 && fe !== void 0 ? fe[xe] : z[xe]);
      }
      var xe = arguments.length - 2;
      if (xe === 1) ne.children = te;
      else if (1 < xe) {
        fe = Array(xe);
        for (var it = 0; it < xe; it++) fe[it] = arguments[it + 2];
        ne.children = fe;
      }
      return {
        $$typeof: r,
        type: k.type,
        key: oe,
        ref: se,
        props: ne,
        _owner: me,
      };
    }),
    (re.createContext = function (k) {
      return (
        (k = {
          $$typeof: p,
          _currentValue: k,
          _currentValue2: k,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (k.Provider = { $$typeof: d, _context: k }),
        (k.Consumer = k)
      );
    }),
    (re.createElement = Le),
    (re.createFactory = function (k) {
      var z = Le.bind(null, k);
      return ((z.type = k), z);
    }),
    (re.createRef = function () {
      return { current: null };
    }),
    (re.forwardRef = function (k) {
      return { $$typeof: h, render: k };
    }),
    (re.isValidElement = $e),
    (re.lazy = function (k) {
      return { $$typeof: w, _payload: { _status: -1, _result: k }, _init: ce };
    }),
    (re.memo = function (k, z) {
      return { $$typeof: y, type: k, compare: z === void 0 ? null : z };
    }),
    (re.startTransition = function (k) {
      var z = M.transition;
      M.transition = {};
      try {
        k();
      } finally {
        M.transition = z;
      }
    }),
    (re.unstable_act = $),
    (re.useCallback = function (k, z) {
      return ye.current.useCallback(k, z);
    }),
    (re.useContext = function (k) {
      return ye.current.useContext(k);
    }),
    (re.useDebugValue = function () {}),
    (re.useDeferredValue = function (k) {
      return ye.current.useDeferredValue(k);
    }),
    (re.useEffect = function (k, z) {
      return ye.current.useEffect(k, z);
    }),
    (re.useId = function () {
      return ye.current.useId();
    }),
    (re.useImperativeHandle = function (k, z, te) {
      return ye.current.useImperativeHandle(k, z, te);
    }),
    (re.useInsertionEffect = function (k, z) {
      return ye.current.useInsertionEffect(k, z);
    }),
    (re.useLayoutEffect = function (k, z) {
      return ye.current.useLayoutEffect(k, z);
    }),
    (re.useMemo = function (k, z) {
      return ye.current.useMemo(k, z);
    }),
    (re.useReducer = function (k, z, te) {
      return ye.current.useReducer(k, z, te);
    }),
    (re.useRef = function (k) {
      return ye.current.useRef(k);
    }),
    (re.useState = function (k) {
      return ye.current.useState(k);
    }),
    (re.useSyncExternalStore = function (k, z, te) {
      return ye.current.useSyncExternalStore(k, z, te);
    }),
    (re.useTransition = function () {
      return ye.current.useTransition();
    }),
    (re.version = "18.3.1"),
    re
  );
}
var mf;
function ia() {
  return (mf || ((mf = 1), (Us.exports = Jh())), Us.exports);
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var gf;
function Gh() {
  if (gf) return Zr;
  gf = 1;
  var r = ia(),
    l = Symbol.for("react.element"),
    i = Symbol.for("react.fragment"),
    u = Object.prototype.hasOwnProperty,
    c = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(h, g, y) {
    var w,
      S = {},
      L = null,
      U = null;
    (y !== void 0 && (L = "" + y),
      g.key !== void 0 && (L = "" + g.key),
      g.ref !== void 0 && (U = g.ref));
    for (w in g) u.call(g, w) && !d.hasOwnProperty(w) && (S[w] = g[w]);
    if (h && h.defaultProps)
      for (w in ((g = h.defaultProps), g)) S[w] === void 0 && (S[w] = g[w]);
    return {
      $$typeof: l,
      type: h,
      key: L,
      ref: U,
      props: S,
      _owner: c.current,
    };
  }
  return ((Zr.Fragment = i), (Zr.jsx = p), (Zr.jsxs = p), Zr);
}
var yf;
function Xh() {
  return (yf || ((yf = 1), (Is.exports = Gh())), Is.exports);
}
var T = Xh(),
  O = ia();
const bt = nd(O),
  Yh = Kh({ __proto__: null, default: bt }, [O]);
var xl = {},
  Ms = { exports: {} },
  nt = {},
  Bs = { exports: {} },
  $s = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var vf;
function Zh() {
  return (
    vf ||
      ((vf = 1),
      (function (r) {
        function l(M, G) {
          var $ = M.length;
          M.push(G);
          e: for (; 0 < $; ) {
            var k = ($ - 1) >>> 1,
              z = M[k];
            if (0 < c(z, G)) ((M[k] = G), (M[$] = z), ($ = k));
            else break e;
          }
        }
        function i(M) {
          return M.length === 0 ? null : M[0];
        }
        function u(M) {
          if (M.length === 0) return null;
          var G = M[0],
            $ = M.pop();
          if ($ !== G) {
            M[0] = $;
            e: for (var k = 0, z = M.length, te = z >>> 1; k < te; ) {
              var ne = 2 * (k + 1) - 1,
                oe = M[ne],
                se = ne + 1,
                me = M[se];
              if (0 > c(oe, $))
                se < z && 0 > c(me, oe)
                  ? ((M[k] = me), (M[se] = $), (k = se))
                  : ((M[k] = oe), (M[ne] = $), (k = ne));
              else if (se < z && 0 > c(me, $))
                ((M[k] = me), (M[se] = $), (k = se));
              else break e;
            }
          }
          return G;
        }
        function c(M, G) {
          var $ = M.sortIndex - G.sortIndex;
          return $ !== 0 ? $ : M.id - G.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var d = performance;
          r.unstable_now = function () {
            return d.now();
          };
        } else {
          var p = Date,
            h = p.now();
          r.unstable_now = function () {
            return p.now() - h;
          };
        }
        var g = [],
          y = [],
          w = 1,
          S = null,
          L = 3,
          U = !1,
          P = !1,
          j = !1,
          _ = typeof setTimeout == "function" ? setTimeout : null,
          K = typeof clearTimeout == "function" ? clearTimeout : null,
          J = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function W(M) {
          for (var G = i(y); G !== null; ) {
            if (G.callback === null) u(y);
            else if (G.startTime <= M)
              (u(y), (G.sortIndex = G.expirationTime), l(g, G));
            else break;
            G = i(y);
          }
        }
        function Q(M) {
          if (((j = !1), W(M), !P))
            if (i(g) !== null) ((P = !0), ce(ie));
            else {
              var G = i(y);
              G !== null && ye(Q, G.startTime - M);
            }
        }
        function ie(M, G) {
          ((P = !1), j && ((j = !1), K(Le), (Le = -1)), (U = !0));
          var $ = L;
          try {
            for (
              W(G), S = i(g);
              S !== null && (!(S.expirationTime > G) || (M && !dt()));
            ) {
              var k = S.callback;
              if (typeof k == "function") {
                ((S.callback = null), (L = S.priorityLevel));
                var z = k(S.expirationTime <= G);
                ((G = r.unstable_now()),
                  typeof z == "function"
                    ? (S.callback = z)
                    : S === i(g) && u(g),
                  W(G));
              } else u(g);
              S = i(g);
            }
            if (S !== null) var te = !0;
            else {
              var ne = i(y);
              (ne !== null && ye(Q, ne.startTime - G), (te = !1));
            }
            return te;
          } finally {
            ((S = null), (L = $), (U = !1));
          }
        }
        var he = !1,
          ue = null,
          Le = -1,
          Qe = 5,
          $e = -1;
        function dt() {
          return !(r.unstable_now() - $e < Qe);
        }
        function Ke() {
          if (ue !== null) {
            var M = r.unstable_now();
            $e = M;
            var G = !0;
            try {
              G = ue(!0, M);
            } finally {
              G ? je() : ((he = !1), (ue = null));
            }
          } else he = !1;
        }
        var je;
        if (typeof J == "function")
          je = function () {
            J(Ke);
          };
        else if (typeof MessageChannel < "u") {
          var ze = new MessageChannel(),
            lt = ze.port2;
          ((ze.port1.onmessage = Ke),
            (je = function () {
              lt.postMessage(null);
            }));
        } else
          je = function () {
            _(Ke, 0);
          };
        function ce(M) {
          ((ue = M), he || ((he = !0), je()));
        }
        function ye(M, G) {
          Le = _(function () {
            M(r.unstable_now());
          }, G);
        }
        ((r.unstable_IdlePriority = 5),
          (r.unstable_ImmediatePriority = 1),
          (r.unstable_LowPriority = 4),
          (r.unstable_NormalPriority = 3),
          (r.unstable_Profiling = null),
          (r.unstable_UserBlockingPriority = 2),
          (r.unstable_cancelCallback = function (M) {
            M.callback = null;
          }),
          (r.unstable_continueExecution = function () {
            P || U || ((P = !0), ce(ie));
          }),
          (r.unstable_forceFrameRate = function (M) {
            0 > M || 125 < M
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (Qe = 0 < M ? Math.floor(1e3 / M) : 5);
          }),
          (r.unstable_getCurrentPriorityLevel = function () {
            return L;
          }),
          (r.unstable_getFirstCallbackNode = function () {
            return i(g);
          }),
          (r.unstable_next = function (M) {
            switch (L) {
              case 1:
              case 2:
              case 3:
                var G = 3;
                break;
              default:
                G = L;
            }
            var $ = L;
            L = G;
            try {
              return M();
            } finally {
              L = $;
            }
          }),
          (r.unstable_pauseExecution = function () {}),
          (r.unstable_requestPaint = function () {}),
          (r.unstable_runWithPriority = function (M, G) {
            switch (M) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                M = 3;
            }
            var $ = L;
            L = M;
            try {
              return G();
            } finally {
              L = $;
            }
          }),
          (r.unstable_scheduleCallback = function (M, G, $) {
            var k = r.unstable_now();
            switch (
              (typeof $ == "object" && $ !== null
                ? (($ = $.delay),
                  ($ = typeof $ == "number" && 0 < $ ? k + $ : k))
                : ($ = k),
              M)
            ) {
              case 1:
                var z = -1;
                break;
              case 2:
                z = 250;
                break;
              case 5:
                z = 1073741823;
                break;
              case 4:
                z = 1e4;
                break;
              default:
                z = 5e3;
            }
            return (
              (z = $ + z),
              (M = {
                id: w++,
                callback: G,
                priorityLevel: M,
                startTime: $,
                expirationTime: z,
                sortIndex: -1,
              }),
              $ > k
                ? ((M.sortIndex = $),
                  l(y, M),
                  i(g) === null &&
                    M === i(y) &&
                    (j ? (K(Le), (Le = -1)) : (j = !0), ye(Q, $ - k)))
                : ((M.sortIndex = z), l(g, M), P || U || ((P = !0), ce(ie))),
              M
            );
          }),
          (r.unstable_shouldYield = dt),
          (r.unstable_wrapCallback = function (M) {
            var G = L;
            return function () {
              var $ = L;
              L = G;
              try {
                return M.apply(this, arguments);
              } finally {
                L = $;
              }
            };
          }));
      })($s)),
    $s
  );
}
var wf;
function em() {
  return (wf || ((wf = 1), (Bs.exports = Zh())), Bs.exports);
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var xf;
function tm() {
  if (xf) return nt;
  xf = 1;
  var r = ia(),
    l = em();
  function i(e) {
    for (
      var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
        n = 1;
      n < arguments.length;
      n++
    )
      t += "&args[]=" + encodeURIComponent(arguments[n]);
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var u = new Set(),
    c = {};
  function d(e, t) {
    (p(e, t), p(e + "Capture", t));
  }
  function p(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var h = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    g = Object.prototype.hasOwnProperty,
    y =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    w = {},
    S = {};
  function L(e) {
    return g.call(S, e)
      ? !0
      : g.call(w, e)
        ? !1
        : y.test(e)
          ? (S[e] = !0)
          : ((w[e] = !0), !1);
  }
  function U(e, t, n, o) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return o
          ? !1
          : n !== null
            ? !n.acceptsBooleans
            : ((e = e.toLowerCase().slice(0, 5)),
              e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function P(e, t, n, o) {
    if (t === null || typeof t > "u" || U(e, t, n, o)) return !0;
    if (o) return !1;
    if (n !== null)
      switch (n.type) {
        case 3:
          return !t;
        case 4:
          return t === !1;
        case 5:
          return isNaN(t);
        case 6:
          return isNaN(t) || 1 > t;
      }
    return !1;
  }
  function j(e, t, n, o, s, a, f) {
    ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
      (this.attributeName = o),
      (this.attributeNamespace = s),
      (this.mustUseProperty = n),
      (this.propertyName = e),
      (this.type = t),
      (this.sanitizeURL = a),
      (this.removeEmptyString = f));
  }
  var _ = {};
  ("children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (e) {
      _[e] = new j(e, 0, !1, e, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var t = e[0];
      _[t] = new j(t, 1, !1, e[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(
      function (e) {
        _[e] = new j(e, 2, !1, e.toLowerCase(), null, !1, !1);
      },
    ),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      _[e] = new j(e, 2, !1, e, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        _[e] = new j(e, 3, !1, e.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      _[e] = new j(e, 3, !0, e, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (e) {
      _[e] = new j(e, 4, !1, e, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (e) {
      _[e] = new j(e, 6, !1, e, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (e) {
      _[e] = new j(e, 5, !1, e.toLowerCase(), null, !1, !1);
    }));
  var K = /[\-:]([a-z])/g;
  function J(e) {
    return e[1].toUpperCase();
  }
  ("accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (e) {
      var t = e.replace(K, J);
      _[t] = new j(t, 1, !1, e, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(K, J);
        _[t] = new j(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace(K, J);
      _[t] = new j(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      _[e] = new j(e, 1, !1, e.toLowerCase(), null, !1, !1);
    }),
    (_.xlinkHref = new j(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1,
    )),
    ["src", "href", "action", "formAction"].forEach(function (e) {
      _[e] = new j(e, 1, !1, e.toLowerCase(), null, !0, !0);
    }));
  function W(e, t, n, o) {
    var s = _.hasOwnProperty(t) ? _[t] : null;
    (s !== null
      ? s.type !== 0
      : o ||
        !(2 < t.length) ||
        (t[0] !== "o" && t[0] !== "O") ||
        (t[1] !== "n" && t[1] !== "N")) &&
      (P(t, n, s, o) && (n = null),
      o || s === null
        ? L(t) &&
          (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
        : s.mustUseProperty
          ? (e[s.propertyName] = n === null ? (s.type === 3 ? !1 : "") : n)
          : ((t = s.attributeName),
            (o = s.attributeNamespace),
            n === null
              ? e.removeAttribute(t)
              : ((s = s.type),
                (n = s === 3 || (s === 4 && n === !0) ? "" : "" + n),
                o ? e.setAttributeNS(o, t, n) : e.setAttribute(t, n))));
  }
  var Q = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    ie = Symbol.for("react.element"),
    he = Symbol.for("react.portal"),
    ue = Symbol.for("react.fragment"),
    Le = Symbol.for("react.strict_mode"),
    Qe = Symbol.for("react.profiler"),
    $e = Symbol.for("react.provider"),
    dt = Symbol.for("react.context"),
    Ke = Symbol.for("react.forward_ref"),
    je = Symbol.for("react.suspense"),
    ze = Symbol.for("react.suspense_list"),
    lt = Symbol.for("react.memo"),
    ce = Symbol.for("react.lazy"),
    ye = Symbol.for("react.offscreen"),
    M = Symbol.iterator;
  function G(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (M && e[M]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var $ = Object.assign,
    k;
  function z(e) {
    if (k === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        k = (t && t[1]) || "";
      }
    return (
      `
` +
      k +
      e
    );
  }
  var te = !1;
  function ne(e, t) {
    if (!e || te) return "";
    te = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t)
        if (
          ((t = function () {
            throw Error();
          }),
          Object.defineProperty(t.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(t, []);
          } catch (R) {
            var o = R;
          }
          Reflect.construct(e, [], t);
        } else {
          try {
            t.call();
          } catch (R) {
            o = R;
          }
          e.call(t.prototype);
        }
      else {
        try {
          throw Error();
        } catch (R) {
          o = R;
        }
        e();
      }
    } catch (R) {
      if (R && o && typeof R.stack == "string") {
        for (
          var s = R.stack.split(`
`),
            a = o.stack.split(`
`),
            f = s.length - 1,
            m = a.length - 1;
          1 <= f && 0 <= m && s[f] !== a[m];
        )
          m--;
        for (; 1 <= f && 0 <= m; f--, m--)
          if (s[f] !== a[m]) {
            if (f !== 1 || m !== 1)
              do
                if ((f--, m--, 0 > m || s[f] !== a[m])) {
                  var v =
                    `
` + s[f].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      v.includes("<anonymous>") &&
                      (v = v.replace("<anonymous>", e.displayName)),
                    v
                  );
                }
              while (1 <= f && 0 <= m);
            break;
          }
      }
    } finally {
      ((te = !1), (Error.prepareStackTrace = n));
    }
    return (e = e ? e.displayName || e.name : "") ? z(e) : "";
  }
  function oe(e) {
    switch (e.tag) {
      case 5:
        return z(e.type);
      case 16:
        return z("Lazy");
      case 13:
        return z("Suspense");
      case 19:
        return z("SuspenseList");
      case 0:
      case 2:
      case 15:
        return ((e = ne(e.type, !1)), e);
      case 11:
        return ((e = ne(e.type.render, !1)), e);
      case 1:
        return ((e = ne(e.type, !0)), e);
      default:
        return "";
    }
  }
  function se(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ue:
        return "Fragment";
      case he:
        return "Portal";
      case Qe:
        return "Profiler";
      case Le:
        return "StrictMode";
      case je:
        return "Suspense";
      case ze:
        return "SuspenseList";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case dt:
          return (e.displayName || "Context") + ".Consumer";
        case $e:
          return (e._context.displayName || "Context") + ".Provider";
        case Ke:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case lt:
          return (
            (t = e.displayName || null),
            t !== null ? t : se(e.type) || "Memo"
          );
        case ce:
          ((t = e._payload), (e = e._init));
          try {
            return se(e(t));
          } catch {}
      }
    return null;
  }
  function me(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (e = t.render),
          (e = e.displayName || e.name || ""),
          t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return se(t);
      case 8:
        return t === Le ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function fe(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function xe(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function it(e) {
    var t = xe(e) ? "checked" : "value",
      n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      o = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var s = n.get,
        a = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return s.call(this);
          },
          set: function (f) {
            ((o = "" + f), a.call(this, f));
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return o;
          },
          setValue: function (f) {
            o = "" + f;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function uo(e) {
    e._valueTracker || (e._valueTracker = it(e));
  }
  function wa(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
      o = "";
    return (
      e && (o = xe(e) ? (e.checked ? "true" : "false") : e.value),
      (e = o),
      e !== n ? (t.setValue(e), !0) : !1
    );
  }
  function co(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Hl(e, t) {
    var n = t.checked;
    return $({}, t, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: n ?? e._wrapperState.initialChecked,
    });
  }
  function xa(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
      o = t.checked != null ? t.checked : t.defaultChecked;
    ((n = fe(t.value != null ? t.value : n)),
      (e._wrapperState = {
        initialChecked: o,
        initialValue: n,
        controlled:
          t.type === "checkbox" || t.type === "radio"
            ? t.checked != null
            : t.value != null,
      }));
  }
  function Sa(e, t) {
    ((t = t.checked), t != null && W(e, "checked", t, !1));
  }
  function ql(e, t) {
    Sa(e, t);
    var n = fe(t.value),
      o = t.type;
    if (n != null)
      o === "number"
        ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
        : e.value !== "" + n && (e.value = "" + n);
    else if (o === "submit" || o === "reset") {
      e.removeAttribute("value");
      return;
    }
    (t.hasOwnProperty("value")
      ? bl(e, t.type, n)
      : t.hasOwnProperty("defaultValue") && bl(e, t.type, fe(t.defaultValue)),
      t.checked == null &&
        t.defaultChecked != null &&
        (e.defaultChecked = !!t.defaultChecked));
  }
  function ka(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var o = t.type;
      if (
        !(
          (o !== "submit" && o !== "reset") ||
          (t.value !== void 0 && t.value !== null)
        )
      )
        return;
      ((t = "" + e._wrapperState.initialValue),
        n || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((n = e.name),
      n !== "" && (e.name = ""),
      (e.defaultChecked = !!e._wrapperState.initialChecked),
      n !== "" && (e.name = n));
  }
  function bl(e, t, n) {
    (t !== "number" || co(e.ownerDocument) !== e) &&
      (n == null
        ? (e.defaultValue = "" + e._wrapperState.initialValue)
        : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var hr = Array.isArray;
  function In(e, t, n, o) {
    if (((e = e.options), t)) {
      t = {};
      for (var s = 0; s < n.length; s++) t["$" + n[s]] = !0;
      for (n = 0; n < e.length; n++)
        ((s = t.hasOwnProperty("$" + e[n].value)),
          e[n].selected !== s && (e[n].selected = s),
          s && o && (e[n].defaultSelected = !0));
    } else {
      for (n = "" + fe(n), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === n) {
          ((e[s].selected = !0), o && (e[s].defaultSelected = !0));
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ql(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(i(91));
    return $({}, t, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue,
    });
  }
  function Ea(e, t) {
    var n = t.value;
    if (n == null) {
      if (((n = t.children), (t = t.defaultValue), n != null)) {
        if (t != null) throw Error(i(92));
        if (hr(n)) {
          if (1 < n.length) throw Error(i(93));
          n = n[0];
        }
        t = n;
      }
      (t == null && (t = ""), (n = t));
    }
    e._wrapperState = { initialValue: fe(n) };
  }
  function Ca(e, t) {
    var n = fe(t.value),
      o = fe(t.defaultValue);
    (n != null &&
      ((n = "" + n),
      n !== e.value && (e.value = n),
      t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
      o != null && (e.defaultValue = "" + o));
  }
  function _a(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue &&
      t !== "" &&
      t !== null &&
      (e.value = t);
  }
  function Ra(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Kl(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml"
      ? Ra(t)
      : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
        ? "http://www.w3.org/1999/xhtml"
        : e;
  }
  var fo,
    Pa = (function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (t, n, o, s) {
            MSApp.execUnsafeLocalFunction(function () {
              return e(t, n, o, s);
            });
          }
        : e;
    })(function (e, t) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = t;
      else {
        for (
          fo = fo || document.createElement("div"),
            fo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
            t = fo.firstChild;
          e.firstChild;
        )
          e.removeChild(e.firstChild);
        for (; t.firstChild; ) e.appendChild(t.firstChild);
      }
    });
  function mr(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var gr = {
      animationIterationCount: !0,
      aspectRatio: !0,
      borderImageOutset: !0,
      borderImageSlice: !0,
      borderImageWidth: !0,
      boxFlex: !0,
      boxFlexGroup: !0,
      boxOrdinalGroup: !0,
      columnCount: !0,
      columns: !0,
      flex: !0,
      flexGrow: !0,
      flexPositive: !0,
      flexShrink: !0,
      flexNegative: !0,
      flexOrder: !0,
      gridArea: !0,
      gridRow: !0,
      gridRowEnd: !0,
      gridRowSpan: !0,
      gridRowStart: !0,
      gridColumn: !0,
      gridColumnEnd: !0,
      gridColumnSpan: !0,
      gridColumnStart: !0,
      fontWeight: !0,
      lineClamp: !0,
      lineHeight: !0,
      opacity: !0,
      order: !0,
      orphans: !0,
      tabSize: !0,
      widows: !0,
      zIndex: !0,
      zoom: !0,
      fillOpacity: !0,
      floodOpacity: !0,
      stopOpacity: !0,
      strokeDasharray: !0,
      strokeDashoffset: !0,
      strokeMiterlimit: !0,
      strokeOpacity: !0,
      strokeWidth: !0,
    },
    Yd = ["Webkit", "ms", "Moz", "O"];
  Object.keys(gr).forEach(function (e) {
    Yd.forEach(function (t) {
      ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (gr[t] = gr[e]));
    });
  });
  function Na(e, t, n) {
    return t == null || typeof t == "boolean" || t === ""
      ? ""
      : n || typeof t != "number" || t === 0 || (gr.hasOwnProperty(e) && gr[e])
        ? ("" + t).trim()
        : t + "px";
  }
  function Oa(e, t) {
    e = e.style;
    for (var n in t)
      if (t.hasOwnProperty(n)) {
        var o = n.indexOf("--") === 0,
          s = Na(n, t[n], o);
        (n === "float" && (n = "cssFloat"),
          o ? e.setProperty(n, s) : (e[n] = s));
      }
  }
  var Zd = $(
    { menuitem: !0 },
    {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0,
    },
  );
  function Jl(e, t) {
    if (t) {
      if (Zd[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
        throw Error(i(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(i(60));
        if (
          typeof t.dangerouslySetInnerHTML != "object" ||
          !("__html" in t.dangerouslySetInnerHTML)
        )
          throw Error(i(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(i(62));
    }
  }
  function Gl(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Xl = null;
  function Yl(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Zl = null,
    Un = null,
    Mn = null;
  function La(e) {
    if ((e = Ur(e))) {
      if (typeof Zl != "function") throw Error(i(280));
      var t = e.stateNode;
      t && ((t = Fo(t)), Zl(e.stateNode, e.type, t));
    }
  }
  function Ta(e) {
    Un ? (Mn ? Mn.push(e) : (Mn = [e])) : (Un = e);
  }
  function ja() {
    if (Un) {
      var e = Un,
        t = Mn;
      if (((Mn = Un = null), La(e), t)) for (e = 0; e < t.length; e++) La(t[e]);
    }
  }
  function za(e, t) {
    return e(t);
  }
  function Aa() {}
  var ei = !1;
  function Fa(e, t, n) {
    if (ei) return e(t, n);
    ei = !0;
    try {
      return za(e, t, n);
    } finally {
      ((ei = !1), (Un !== null || Mn !== null) && (Aa(), ja()));
    }
  }
  function yr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var o = Fo(n);
    if (o === null) return null;
    n = o[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((o = !o.disabled) ||
          ((e = e.type),
          (o = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !o));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(i(231, t, typeof n));
    return n;
  }
  var ti = !1;
  if (h)
    try {
      var vr = {};
      (Object.defineProperty(vr, "passive", {
        get: function () {
          ti = !0;
        },
      }),
        window.addEventListener("test", vr, vr),
        window.removeEventListener("test", vr, vr));
    } catch {
      ti = !1;
    }
  function ep(e, t, n, o, s, a, f, m, v) {
    var R = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, R);
    } catch (F) {
      this.onError(F);
    }
  }
  var wr = !1,
    po = null,
    ho = !1,
    ni = null,
    tp = {
      onError: function (e) {
        ((wr = !0), (po = e));
      },
    };
  function np(e, t, n, o, s, a, f, m, v) {
    ((wr = !1), (po = null), ep.apply(tp, arguments));
  }
  function rp(e, t, n, o, s, a, f, m, v) {
    if ((np.apply(this, arguments), wr)) {
      if (wr) {
        var R = po;
        ((wr = !1), (po = null));
      } else throw Error(i(198));
      ho || ((ho = !0), (ni = R));
    }
  }
  function Sn(e) {
    var t = e,
      n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (n = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function Da(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function Ia(e) {
    if (Sn(e) !== e) throw Error(i(188));
  }
  function op(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = Sn(e)), t === null)) throw Error(i(188));
      return t !== e ? null : e;
    }
    for (var n = e, o = t; ; ) {
      var s = n.return;
      if (s === null) break;
      var a = s.alternate;
      if (a === null) {
        if (((o = s.return), o !== null)) {
          n = o;
          continue;
        }
        break;
      }
      if (s.child === a.child) {
        for (a = s.child; a; ) {
          if (a === n) return (Ia(s), e);
          if (a === o) return (Ia(s), t);
          a = a.sibling;
        }
        throw Error(i(188));
      }
      if (n.return !== o.return) ((n = s), (o = a));
      else {
        for (var f = !1, m = s.child; m; ) {
          if (m === n) {
            ((f = !0), (n = s), (o = a));
            break;
          }
          if (m === o) {
            ((f = !0), (o = s), (n = a));
            break;
          }
          m = m.sibling;
        }
        if (!f) {
          for (m = a.child; m; ) {
            if (m === n) {
              ((f = !0), (n = a), (o = s));
              break;
            }
            if (m === o) {
              ((f = !0), (o = a), (n = s));
              break;
            }
            m = m.sibling;
          }
          if (!f) throw Error(i(189));
        }
      }
      if (n.alternate !== o) throw Error(i(190));
    }
    if (n.tag !== 3) throw Error(i(188));
    return n.stateNode.current === n ? e : t;
  }
  function Ua(e) {
    return ((e = op(e)), e !== null ? Ma(e) : null);
  }
  function Ma(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Ma(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Ba = l.unstable_scheduleCallback,
    $a = l.unstable_cancelCallback,
    lp = l.unstable_shouldYield,
    ip = l.unstable_requestPaint,
    Pe = l.unstable_now,
    sp = l.unstable_getCurrentPriorityLevel,
    ri = l.unstable_ImmediatePriority,
    Wa = l.unstable_UserBlockingPriority,
    mo = l.unstable_NormalPriority,
    ap = l.unstable_LowPriority,
    Va = l.unstable_IdlePriority,
    go = null,
    Lt = null;
  function up(e) {
    if (Lt && typeof Lt.onCommitFiberRoot == "function")
      try {
        Lt.onCommitFiberRoot(go, e, void 0, (e.current.flags & 128) === 128);
      } catch {}
  }
  var xt = Math.clz32 ? Math.clz32 : dp,
    cp = Math.log,
    fp = Math.LN2;
  function dp(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((cp(e) / fp) | 0)) | 0);
  }
  var yo = 64,
    vo = 4194304;
  function xr(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function wo(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var o = 0,
      s = e.suspendedLanes,
      a = e.pingedLanes,
      f = n & 268435455;
    if (f !== 0) {
      var m = f & ~s;
      m !== 0 ? (o = xr(m)) : ((a &= f), a !== 0 && (o = xr(a)));
    } else ((f = n & ~s), f !== 0 ? (o = xr(f)) : a !== 0 && (o = xr(a)));
    if (o === 0) return 0;
    if (
      t !== 0 &&
      t !== o &&
      (t & s) === 0 &&
      ((s = o & -o), (a = t & -t), s >= a || (s === 16 && (a & 4194240) !== 0))
    )
      return t;
    if (((o & 4) !== 0 && (o |= n & 16), (t = e.entangledLanes), t !== 0))
      for (e = e.entanglements, t &= o; 0 < t; )
        ((n = 31 - xt(t)), (s = 1 << n), (o |= e[n]), (t &= ~s));
    return o;
  }
  function pp(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function hp(e, t) {
    for (
      var n = e.suspendedLanes,
        o = e.pingedLanes,
        s = e.expirationTimes,
        a = e.pendingLanes;
      0 < a;
    ) {
      var f = 31 - xt(a),
        m = 1 << f,
        v = s[f];
      (v === -1
        ? ((m & n) === 0 || (m & o) !== 0) && (s[f] = pp(m, t))
        : v <= t && (e.expiredLanes |= m),
        (a &= ~m));
    }
  }
  function oi(e) {
    return (
      (e = e.pendingLanes & -1073741825),
      e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    );
  }
  function Ha() {
    var e = yo;
    return ((yo <<= 1), (yo & 4194240) === 0 && (yo = 64), e);
  }
  function li(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Sr(e, t, n) {
    ((e.pendingLanes |= t),
      t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
      (e = e.eventTimes),
      (t = 31 - xt(t)),
      (e[t] = n));
  }
  function mp(e, t) {
    var n = e.pendingLanes & ~t;
    ((e.pendingLanes = t),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.expiredLanes &= t),
      (e.mutableReadLanes &= t),
      (e.entangledLanes &= t),
      (t = e.entanglements));
    var o = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var s = 31 - xt(n),
        a = 1 << s;
      ((t[s] = 0), (o[s] = -1), (e[s] = -1), (n &= ~a));
    }
  }
  function ii(e, t) {
    var n = (e.entangledLanes |= t);
    for (e = e.entanglements; n; ) {
      var o = 31 - xt(n),
        s = 1 << o;
      ((s & t) | (e[o] & t) && (e[o] |= t), (n &= ~s));
    }
  }
  var de = 0;
  function qa(e) {
    return (
      (e &= -e),
      1 < e ? (4 < e ? ((e & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var ba,
    si,
    Qa,
    Ka,
    Ja,
    ai = !1,
    xo = [],
    Gt = null,
    Xt = null,
    Yt = null,
    kr = new Map(),
    Er = new Map(),
    Zt = [],
    gp =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      );
  function Ga(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Gt = null;
        break;
      case "dragenter":
      case "dragleave":
        Xt = null;
        break;
      case "mouseover":
      case "mouseout":
        Yt = null;
        break;
      case "pointerover":
      case "pointerout":
        kr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Er.delete(t.pointerId);
    }
  }
  function Cr(e, t, n, o, s, a) {
    return e === null || e.nativeEvent !== a
      ? ((e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: o,
          nativeEvent: a,
          targetContainers: [s],
        }),
        t !== null && ((t = Ur(t)), t !== null && si(t)),
        e)
      : ((e.eventSystemFlags |= o),
        (t = e.targetContainers),
        s !== null && t.indexOf(s) === -1 && t.push(s),
        e);
  }
  function yp(e, t, n, o, s) {
    switch (t) {
      case "focusin":
        return ((Gt = Cr(Gt, e, t, n, o, s)), !0);
      case "dragenter":
        return ((Xt = Cr(Xt, e, t, n, o, s)), !0);
      case "mouseover":
        return ((Yt = Cr(Yt, e, t, n, o, s)), !0);
      case "pointerover":
        var a = s.pointerId;
        return (kr.set(a, Cr(kr.get(a) || null, e, t, n, o, s)), !0);
      case "gotpointercapture":
        return (
          (a = s.pointerId),
          Er.set(a, Cr(Er.get(a) || null, e, t, n, o, s)),
          !0
        );
    }
    return !1;
  }
  function Xa(e) {
    var t = kn(e.target);
    if (t !== null) {
      var n = Sn(t);
      if (n !== null) {
        if (((t = n.tag), t === 13)) {
          if (((t = Da(n)), t !== null)) {
            ((e.blockedOn = t),
              Ja(e.priority, function () {
                Qa(n);
              }));
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function So(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = ci(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var o = new n.constructor(n.type, n);
        ((Xl = o), n.target.dispatchEvent(o), (Xl = null));
      } else return ((t = Ur(n)), t !== null && si(t), (e.blockedOn = n), !1);
      t.shift();
    }
    return !0;
  }
  function Ya(e, t, n) {
    So(e) && n.delete(t);
  }
  function vp() {
    ((ai = !1),
      Gt !== null && So(Gt) && (Gt = null),
      Xt !== null && So(Xt) && (Xt = null),
      Yt !== null && So(Yt) && (Yt = null),
      kr.forEach(Ya),
      Er.forEach(Ya));
  }
  function _r(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      ai ||
        ((ai = !0),
        l.unstable_scheduleCallback(l.unstable_NormalPriority, vp)));
  }
  function Rr(e) {
    function t(s) {
      return _r(s, e);
    }
    if (0 < xo.length) {
      _r(xo[0], e);
      for (var n = 1; n < xo.length; n++) {
        var o = xo[n];
        o.blockedOn === e && (o.blockedOn = null);
      }
    }
    for (
      Gt !== null && _r(Gt, e),
        Xt !== null && _r(Xt, e),
        Yt !== null && _r(Yt, e),
        kr.forEach(t),
        Er.forEach(t),
        n = 0;
      n < Zt.length;
      n++
    )
      ((o = Zt[n]), o.blockedOn === e && (o.blockedOn = null));
    for (; 0 < Zt.length && ((n = Zt[0]), n.blockedOn === null); )
      (Xa(n), n.blockedOn === null && Zt.shift());
  }
  var Bn = Q.ReactCurrentBatchConfig,
    ko = !0;
  function wp(e, t, n, o) {
    var s = de,
      a = Bn.transition;
    Bn.transition = null;
    try {
      ((de = 1), ui(e, t, n, o));
    } finally {
      ((de = s), (Bn.transition = a));
    }
  }
  function xp(e, t, n, o) {
    var s = de,
      a = Bn.transition;
    Bn.transition = null;
    try {
      ((de = 4), ui(e, t, n, o));
    } finally {
      ((de = s), (Bn.transition = a));
    }
  }
  function ui(e, t, n, o) {
    if (ko) {
      var s = ci(e, t, n, o);
      if (s === null) (Pi(e, t, o, Eo, n), Ga(e, o));
      else if (yp(s, e, t, n, o)) o.stopPropagation();
      else if ((Ga(e, o), t & 4 && -1 < gp.indexOf(e))) {
        for (; s !== null; ) {
          var a = Ur(s);
          if (
            (a !== null && ba(a),
            (a = ci(e, t, n, o)),
            a === null && Pi(e, t, o, Eo, n),
            a === s)
          )
            break;
          s = a;
        }
        s !== null && o.stopPropagation();
      } else Pi(e, t, o, null, n);
    }
  }
  var Eo = null;
  function ci(e, t, n, o) {
    if (((Eo = null), (e = Yl(o)), (e = kn(e)), e !== null))
      if (((t = Sn(e)), t === null)) e = null;
      else if (((n = t.tag), n === 13)) {
        if (((e = Da(t)), e !== null)) return e;
        e = null;
      } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated)
          return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null;
      } else t !== e && (e = null);
    return ((Eo = e), null);
  }
  function Za(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (sp()) {
          case ri:
            return 1;
          case Wa:
            return 4;
          case mo:
          case ap:
            return 16;
          case Va:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var en = null,
    fi = null,
    Co = null;
  function eu() {
    if (Co) return Co;
    var e,
      t = fi,
      n = t.length,
      o,
      s = "value" in en ? en.value : en.textContent,
      a = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++);
    var f = n - e;
    for (o = 1; o <= f && t[n - o] === s[a - o]; o++);
    return (Co = s.slice(e, 1 < o ? 1 - o : void 0));
  }
  function _o(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function Ro() {
    return !0;
  }
  function tu() {
    return !1;
  }
  function st(e) {
    function t(n, o, s, a, f) {
      ((this._reactName = n),
        (this._targetInst = s),
        (this.type = o),
        (this.nativeEvent = a),
        (this.target = f),
        (this.currentTarget = null));
      for (var m in e)
        e.hasOwnProperty(m) && ((n = e[m]), (this[m] = n ? n(a) : a[m]));
      return (
        (this.isDefaultPrevented = (
          a.defaultPrevented != null ? a.defaultPrevented : a.returnValue === !1
        )
          ? Ro
          : tu),
        (this.isPropagationStopped = tu),
        this
      );
    }
    return (
      $(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = Ro));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = Ro));
        },
        persist: function () {},
        isPersistent: Ro,
      }),
      t
    );
  }
  var $n = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    di = st($n),
    Pr = $({}, $n, { view: 0, detail: 0 }),
    Sp = st(Pr),
    pi,
    hi,
    Nr,
    Po = $({}, Pr, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: gi,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Nr &&
              (Nr && e.type === "mousemove"
                ? ((pi = e.screenX - Nr.screenX), (hi = e.screenY - Nr.screenY))
                : (hi = pi = 0),
              (Nr = e)),
            pi);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : hi;
      },
    }),
    nu = st(Po),
    kp = $({}, Po, { dataTransfer: 0 }),
    Ep = st(kp),
    Cp = $({}, Pr, { relatedTarget: 0 }),
    mi = st(Cp),
    _p = $({}, $n, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Rp = st(_p),
    Pp = $({}, $n, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    Np = st(Pp),
    Op = $({}, $n, { data: 0 }),
    ru = st(Op),
    Lp = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    Tp = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    jp = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function zp(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = jp[e])
        ? !!t[e]
        : !1;
  }
  function gi() {
    return zp;
  }
  var Ap = $({}, Pr, {
      key: function (e) {
        if (e.key) {
          var t = Lp[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = _o(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? Tp[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: gi,
      charCode: function (e) {
        return e.type === "keypress" ? _o(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? _o(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    Fp = st(Ap),
    Dp = $({}, Po, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    ou = st(Dp),
    Ip = $({}, Pr, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: gi,
    }),
    Up = st(Ip),
    Mp = $({}, $n, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Bp = st(Mp),
    $p = $({}, Po, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Wp = st($p),
    Vp = [9, 13, 27, 32],
    yi = h && "CompositionEvent" in window,
    Or = null;
  h && "documentMode" in document && (Or = document.documentMode);
  var Hp = h && "TextEvent" in window && !Or,
    lu = h && (!yi || (Or && 8 < Or && 11 >= Or)),
    iu = " ",
    su = !1;
  function au(e, t) {
    switch (e) {
      case "keyup":
        return Vp.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function uu(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var Wn = !1;
  function qp(e, t) {
    switch (e) {
      case "compositionend":
        return uu(t);
      case "keypress":
        return t.which !== 32 ? null : ((su = !0), iu);
      case "textInput":
        return ((e = t.data), e === iu && su ? null : e);
      default:
        return null;
    }
  }
  function bp(e, t) {
    if (Wn)
      return e === "compositionend" || (!yi && au(e, t))
        ? ((e = eu()), (Co = fi = en = null), (Wn = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return lu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Qp = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function cu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Qp[e.type] : t === "textarea";
  }
  function fu(e, t, n, o) {
    (Ta(o),
      (t = jo(t, "onChange")),
      0 < t.length &&
        ((n = new di("onChange", "change", null, n, o)),
        e.push({ event: n, listeners: t })));
  }
  var Lr = null,
    Tr = null;
  function Kp(e) {
    Ou(e, 0);
  }
  function No(e) {
    var t = Qn(e);
    if (wa(t)) return e;
  }
  function Jp(e, t) {
    if (e === "change") return t;
  }
  var du = !1;
  if (h) {
    var vi;
    if (h) {
      var wi = "oninput" in document;
      if (!wi) {
        var pu = document.createElement("div");
        (pu.setAttribute("oninput", "return;"),
          (wi = typeof pu.oninput == "function"));
      }
      vi = wi;
    } else vi = !1;
    du = vi && (!document.documentMode || 9 < document.documentMode);
  }
  function hu() {
    Lr && (Lr.detachEvent("onpropertychange", mu), (Tr = Lr = null));
  }
  function mu(e) {
    if (e.propertyName === "value" && No(Tr)) {
      var t = [];
      (fu(t, Tr, e, Yl(e)), Fa(Kp, t));
    }
  }
  function Gp(e, t, n) {
    e === "focusin"
      ? (hu(), (Lr = t), (Tr = n), Lr.attachEvent("onpropertychange", mu))
      : e === "focusout" && hu();
  }
  function Xp(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return No(Tr);
  }
  function Yp(e, t) {
    if (e === "click") return No(t);
  }
  function Zp(e, t) {
    if (e === "input" || e === "change") return No(t);
  }
  function eh(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var St = typeof Object.is == "function" ? Object.is : eh;
  function jr(e, t) {
    if (St(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var n = Object.keys(e),
      o = Object.keys(t);
    if (n.length !== o.length) return !1;
    for (o = 0; o < n.length; o++) {
      var s = n[o];
      if (!g.call(t, s) || !St(e[s], t[s])) return !1;
    }
    return !0;
  }
  function gu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function yu(e, t) {
    var n = gu(e);
    e = 0;
    for (var o; n; ) {
      if (n.nodeType === 3) {
        if (((o = e + n.textContent.length), e <= t && o >= t))
          return { node: n, offset: t - e };
        e = o;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = gu(n);
    }
  }
  function vu(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? vu(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function wu() {
    for (var e = window, t = co(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = co(e.document);
    }
    return t;
  }
  function xi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  function th(e) {
    var t = wu(),
      n = e.focusedElem,
      o = e.selectionRange;
    if (
      t !== n &&
      n &&
      n.ownerDocument &&
      vu(n.ownerDocument.documentElement, n)
    ) {
      if (o !== null && xi(n)) {
        if (
          ((t = o.start),
          (e = o.end),
          e === void 0 && (e = t),
          "selectionStart" in n)
        )
          ((n.selectionStart = t),
            (n.selectionEnd = Math.min(e, n.value.length)));
        else if (
          ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
          e.getSelection)
        ) {
          e = e.getSelection();
          var s = n.textContent.length,
            a = Math.min(o.start, s);
          ((o = o.end === void 0 ? a : Math.min(o.end, s)),
            !e.extend && a > o && ((s = o), (o = a), (a = s)),
            (s = yu(n, a)));
          var f = yu(n, o);
          s &&
            f &&
            (e.rangeCount !== 1 ||
              e.anchorNode !== s.node ||
              e.anchorOffset !== s.offset ||
              e.focusNode !== f.node ||
              e.focusOffset !== f.offset) &&
            ((t = t.createRange()),
            t.setStart(s.node, s.offset),
            e.removeAllRanges(),
            a > o
              ? (e.addRange(t), e.extend(f.node, f.offset))
              : (t.setEnd(f.node, f.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; (e = e.parentNode); )
        e.nodeType === 1 &&
          t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
        ((e = t[n]),
          (e.element.scrollLeft = e.left),
          (e.element.scrollTop = e.top));
    }
  }
  var nh = h && "documentMode" in document && 11 >= document.documentMode,
    Vn = null,
    Si = null,
    zr = null,
    ki = !1;
  function xu(e, t, n) {
    var o =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    ki ||
      Vn == null ||
      Vn !== co(o) ||
      ((o = Vn),
      "selectionStart" in o && xi(o)
        ? (o = { start: o.selectionStart, end: o.selectionEnd })
        : ((o = (
            (o.ownerDocument && o.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (o = {
            anchorNode: o.anchorNode,
            anchorOffset: o.anchorOffset,
            focusNode: o.focusNode,
            focusOffset: o.focusOffset,
          })),
      (zr && jr(zr, o)) ||
        ((zr = o),
        (o = jo(Si, "onSelect")),
        0 < o.length &&
          ((t = new di("onSelect", "select", null, t, n)),
          e.push({ event: t, listeners: o }),
          (t.target = Vn))));
  }
  function Oo(e, t) {
    var n = {};
    return (
      (n[e.toLowerCase()] = t.toLowerCase()),
      (n["Webkit" + e] = "webkit" + t),
      (n["Moz" + e] = "moz" + t),
      n
    );
  }
  var Hn = {
      animationend: Oo("Animation", "AnimationEnd"),
      animationiteration: Oo("Animation", "AnimationIteration"),
      animationstart: Oo("Animation", "AnimationStart"),
      transitionend: Oo("Transition", "TransitionEnd"),
    },
    Ei = {},
    Su = {};
  h &&
    ((Su = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Hn.animationend.animation,
      delete Hn.animationiteration.animation,
      delete Hn.animationstart.animation),
    "TransitionEvent" in window || delete Hn.transitionend.transition);
  function Lo(e) {
    if (Ei[e]) return Ei[e];
    if (!Hn[e]) return e;
    var t = Hn[e],
      n;
    for (n in t) if (t.hasOwnProperty(n) && n in Su) return (Ei[e] = t[n]);
    return e;
  }
  var ku = Lo("animationend"),
    Eu = Lo("animationiteration"),
    Cu = Lo("animationstart"),
    _u = Lo("transitionend"),
    Ru = new Map(),
    Pu =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  function tn(e, t) {
    (Ru.set(e, t), d(t, [e]));
  }
  for (var Ci = 0; Ci < Pu.length; Ci++) {
    var _i = Pu[Ci],
      rh = _i.toLowerCase(),
      oh = _i[0].toUpperCase() + _i.slice(1);
    tn(rh, "on" + oh);
  }
  (tn(ku, "onAnimationEnd"),
    tn(Eu, "onAnimationIteration"),
    tn(Cu, "onAnimationStart"),
    tn("dblclick", "onDoubleClick"),
    tn("focusin", "onFocus"),
    tn("focusout", "onBlur"),
    tn(_u, "onTransitionEnd"),
    p("onMouseEnter", ["mouseout", "mouseover"]),
    p("onMouseLeave", ["mouseout", "mouseover"]),
    p("onPointerEnter", ["pointerout", "pointerover"]),
    p("onPointerLeave", ["pointerout", "pointerover"]),
    d(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    d(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    d(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    d(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    d(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Ar =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    lh = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(Ar),
    );
  function Nu(e, t, n) {
    var o = e.type || "unknown-event";
    ((e.currentTarget = n), rp(o, t, void 0, e), (e.currentTarget = null));
  }
  function Ou(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var o = e[n],
        s = o.event;
      o = o.listeners;
      e: {
        var a = void 0;
        if (t)
          for (var f = o.length - 1; 0 <= f; f--) {
            var m = o[f],
              v = m.instance,
              R = m.currentTarget;
            if (((m = m.listener), v !== a && s.isPropagationStopped()))
              break e;
            (Nu(s, m, R), (a = v));
          }
        else
          for (f = 0; f < o.length; f++) {
            if (
              ((m = o[f]),
              (v = m.instance),
              (R = m.currentTarget),
              (m = m.listener),
              v !== a && s.isPropagationStopped())
            )
              break e;
            (Nu(s, m, R), (a = v));
          }
      }
    }
    if (ho) throw ((e = ni), (ho = !1), (ni = null), e);
  }
  function ve(e, t) {
    var n = t[zi];
    n === void 0 && (n = t[zi] = new Set());
    var o = e + "__bubble";
    n.has(o) || (Lu(t, e, 2, !1), n.add(o));
  }
  function Ri(e, t, n) {
    var o = 0;
    (t && (o |= 4), Lu(n, e, o, t));
  }
  var To = "_reactListening" + Math.random().toString(36).slice(2);
  function Fr(e) {
    if (!e[To]) {
      ((e[To] = !0),
        u.forEach(function (n) {
          n !== "selectionchange" && (lh.has(n) || Ri(n, !1, e), Ri(n, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[To] || ((t[To] = !0), Ri("selectionchange", !1, t));
    }
  }
  function Lu(e, t, n, o) {
    switch (Za(t)) {
      case 1:
        var s = wp;
        break;
      case 4:
        s = xp;
        break;
      default:
        s = ui;
    }
    ((n = s.bind(null, t, n, e)),
      (s = void 0),
      !ti ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (s = !0),
      o
        ? s !== void 0
          ? e.addEventListener(t, n, { capture: !0, passive: s })
          : e.addEventListener(t, n, !0)
        : s !== void 0
          ? e.addEventListener(t, n, { passive: s })
          : e.addEventListener(t, n, !1));
  }
  function Pi(e, t, n, o, s) {
    var a = o;
    if ((t & 1) === 0 && (t & 2) === 0 && o !== null)
      e: for (;;) {
        if (o === null) return;
        var f = o.tag;
        if (f === 3 || f === 4) {
          var m = o.stateNode.containerInfo;
          if (m === s || (m.nodeType === 8 && m.parentNode === s)) break;
          if (f === 4)
            for (f = o.return; f !== null; ) {
              var v = f.tag;
              if (
                (v === 3 || v === 4) &&
                ((v = f.stateNode.containerInfo),
                v === s || (v.nodeType === 8 && v.parentNode === s))
              )
                return;
              f = f.return;
            }
          for (; m !== null; ) {
            if (((f = kn(m)), f === null)) return;
            if (((v = f.tag), v === 5 || v === 6)) {
              o = a = f;
              continue e;
            }
            m = m.parentNode;
          }
        }
        o = o.return;
      }
    Fa(function () {
      var R = a,
        F = Yl(n),
        D = [];
      e: {
        var A = Ru.get(e);
        if (A !== void 0) {
          var B = di,
            H = e;
          switch (e) {
            case "keypress":
              if (_o(n) === 0) break e;
            case "keydown":
            case "keyup":
              B = Fp;
              break;
            case "focusin":
              ((H = "focus"), (B = mi));
              break;
            case "focusout":
              ((H = "blur"), (B = mi));
              break;
            case "beforeblur":
            case "afterblur":
              B = mi;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              B = nu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              B = Ep;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              B = Up;
              break;
            case ku:
            case Eu:
            case Cu:
              B = Rp;
              break;
            case _u:
              B = Bp;
              break;
            case "scroll":
              B = Sp;
              break;
            case "wheel":
              B = Wp;
              break;
            case "copy":
            case "cut":
            case "paste":
              B = Np;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              B = ou;
          }
          var q = (t & 4) !== 0,
            Ne = !q && e === "scroll",
            E = q ? (A !== null ? A + "Capture" : null) : A;
          q = [];
          for (var x = R, C; x !== null; ) {
            C = x;
            var I = C.stateNode;
            if (
              (C.tag === 5 &&
                I !== null &&
                ((C = I),
                E !== null &&
                  ((I = yr(x, E)), I != null && q.push(Dr(x, I, C)))),
              Ne)
            )
              break;
            x = x.return;
          }
          0 < q.length &&
            ((A = new B(A, H, null, n, F)), D.push({ event: A, listeners: q }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((A = e === "mouseover" || e === "pointerover"),
            (B = e === "mouseout" || e === "pointerout"),
            A &&
              n !== Xl &&
              (H = n.relatedTarget || n.fromElement) &&
              (kn(H) || H[Dt]))
          )
            break e;
          if (
            (B || A) &&
            ((A =
              F.window === F
                ? F
                : (A = F.ownerDocument)
                  ? A.defaultView || A.parentWindow
                  : window),
            B
              ? ((H = n.relatedTarget || n.toElement),
                (B = R),
                (H = H ? kn(H) : null),
                H !== null &&
                  ((Ne = Sn(H)), H !== Ne || (H.tag !== 5 && H.tag !== 6)) &&
                  (H = null))
              : ((B = null), (H = R)),
            B !== H)
          ) {
            if (
              ((q = nu),
              (I = "onMouseLeave"),
              (E = "onMouseEnter"),
              (x = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((q = ou),
                (I = "onPointerLeave"),
                (E = "onPointerEnter"),
                (x = "pointer")),
              (Ne = B == null ? A : Qn(B)),
              (C = H == null ? A : Qn(H)),
              (A = new q(I, x + "leave", B, n, F)),
              (A.target = Ne),
              (A.relatedTarget = C),
              (I = null),
              kn(F) === R &&
                ((q = new q(E, x + "enter", H, n, F)),
                (q.target = C),
                (q.relatedTarget = Ne),
                (I = q)),
              (Ne = I),
              B && H)
            )
              t: {
                for (q = B, E = H, x = 0, C = q; C; C = qn(C)) x++;
                for (C = 0, I = E; I; I = qn(I)) C++;
                for (; 0 < x - C; ) ((q = qn(q)), x--);
                for (; 0 < C - x; ) ((E = qn(E)), C--);
                for (; x--; ) {
                  if (q === E || (E !== null && q === E.alternate)) break t;
                  ((q = qn(q)), (E = qn(E)));
                }
                q = null;
              }
            else q = null;
            (B !== null && Tu(D, A, B, q, !1),
              H !== null && Ne !== null && Tu(D, Ne, H, q, !0));
          }
        }
        e: {
          if (
            ((A = R ? Qn(R) : window),
            (B = A.nodeName && A.nodeName.toLowerCase()),
            B === "select" || (B === "input" && A.type === "file"))
          )
            var b = Jp;
          else if (cu(A))
            if (du) b = Zp;
            else {
              b = Xp;
              var X = Gp;
            }
          else
            (B = A.nodeName) &&
              B.toLowerCase() === "input" &&
              (A.type === "checkbox" || A.type === "radio") &&
              (b = Yp);
          if (b && (b = b(e, R))) {
            fu(D, b, n, F);
            break e;
          }
          (X && X(e, A, R),
            e === "focusout" &&
              (X = A._wrapperState) &&
              X.controlled &&
              A.type === "number" &&
              bl(A, "number", A.value));
        }
        switch (((X = R ? Qn(R) : window), e)) {
          case "focusin":
            (cu(X) || X.contentEditable === "true") &&
              ((Vn = X), (Si = R), (zr = null));
            break;
          case "focusout":
            zr = Si = Vn = null;
            break;
          case "mousedown":
            ki = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((ki = !1), xu(D, n, F));
            break;
          case "selectionchange":
            if (nh) break;
          case "keydown":
          case "keyup":
            xu(D, n, F);
        }
        var Y;
        if (yi)
          e: {
            switch (e) {
              case "compositionstart":
                var ee = "onCompositionStart";
                break e;
              case "compositionend":
                ee = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ee = "onCompositionUpdate";
                break e;
            }
            ee = void 0;
          }
        else
          Wn
            ? au(e, n) && (ee = "onCompositionEnd")
            : e === "keydown" &&
              n.keyCode === 229 &&
              (ee = "onCompositionStart");
        (ee &&
          (lu &&
            n.locale !== "ko" &&
            (Wn || ee !== "onCompositionStart"
              ? ee === "onCompositionEnd" && Wn && (Y = eu())
              : ((en = F),
                (fi = "value" in en ? en.value : en.textContent),
                (Wn = !0))),
          (X = jo(R, ee)),
          0 < X.length &&
            ((ee = new ru(ee, e, null, n, F)),
            D.push({ event: ee, listeners: X }),
            Y ? (ee.data = Y) : ((Y = uu(n)), Y !== null && (ee.data = Y)))),
          (Y = Hp ? qp(e, n) : bp(e, n)) &&
            ((R = jo(R, "onBeforeInput")),
            0 < R.length &&
              ((F = new ru("onBeforeInput", "beforeinput", null, n, F)),
              D.push({ event: F, listeners: R }),
              (F.data = Y))));
      }
      Ou(D, t);
    });
  }
  function Dr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function jo(e, t) {
    for (var n = t + "Capture", o = []; e !== null; ) {
      var s = e,
        a = s.stateNode;
      (s.tag === 5 &&
        a !== null &&
        ((s = a),
        (a = yr(e, n)),
        a != null && o.unshift(Dr(e, a, s)),
        (a = yr(e, t)),
        a != null && o.push(Dr(e, a, s))),
        (e = e.return));
    }
    return o;
  }
  function qn(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Tu(e, t, n, o, s) {
    for (var a = t._reactName, f = []; n !== null && n !== o; ) {
      var m = n,
        v = m.alternate,
        R = m.stateNode;
      if (v !== null && v === o) break;
      (m.tag === 5 &&
        R !== null &&
        ((m = R),
        s
          ? ((v = yr(n, a)), v != null && f.unshift(Dr(n, v, m)))
          : s || ((v = yr(n, a)), v != null && f.push(Dr(n, v, m)))),
        (n = n.return));
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var ih = /\r\n?/g,
    sh = /\u0000|\uFFFD/g;
  function ju(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        ih,
        `
`,
      )
      .replace(sh, "");
  }
  function zo(e, t, n) {
    if (((t = ju(t)), ju(e) !== t && n)) throw Error(i(425));
  }
  function Ao() {}
  var Ni = null,
    Oi = null;
  function Li(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Ti = typeof setTimeout == "function" ? setTimeout : void 0,
    ah = typeof clearTimeout == "function" ? clearTimeout : void 0,
    zu = typeof Promise == "function" ? Promise : void 0,
    uh =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof zu < "u"
          ? function (e) {
              return zu.resolve(null).then(e).catch(ch);
            }
          : Ti;
  function ch(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function ji(e, t) {
    var n = t,
      o = 0;
    do {
      var s = n.nextSibling;
      if ((e.removeChild(n), s && s.nodeType === 8))
        if (((n = s.data), n === "/$")) {
          if (o === 0) {
            (e.removeChild(s), Rr(t));
            return;
          }
          o--;
        } else (n !== "$" && n !== "$?" && n !== "$!") || o++;
      n = s;
    } while (n);
    Rr(t);
  }
  function nn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Au(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var bn = Math.random().toString(36).slice(2),
    Tt = "__reactFiber$" + bn,
    Ir = "__reactProps$" + bn,
    Dt = "__reactContainer$" + bn,
    zi = "__reactEvents$" + bn,
    fh = "__reactListeners$" + bn,
    dh = "__reactHandles$" + bn;
  function kn(e) {
    var t = e[Tt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if ((t = n[Dt] || n[Tt])) {
        if (
          ((n = t.alternate),
          t.child !== null || (n !== null && n.child !== null))
        )
          for (e = Au(e); e !== null; ) {
            if ((n = e[Tt])) return n;
            e = Au(e);
          }
        return t;
      }
      ((e = n), (n = e.parentNode));
    }
    return null;
  }
  function Ur(e) {
    return (
      (e = e[Tt] || e[Dt]),
      !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
        ? null
        : e
    );
  }
  function Qn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(i(33));
  }
  function Fo(e) {
    return e[Ir] || null;
  }
  var Ai = [],
    Kn = -1;
  function rn(e) {
    return { current: e };
  }
  function we(e) {
    0 > Kn || ((e.current = Ai[Kn]), (Ai[Kn] = null), Kn--);
  }
  function ge(e, t) {
    (Kn++, (Ai[Kn] = e.current), (e.current = t));
  }
  var on = {},
    We = rn(on),
    Xe = rn(!1),
    En = on;
  function Jn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return on;
    var o = e.stateNode;
    if (o && o.__reactInternalMemoizedUnmaskedChildContext === t)
      return o.__reactInternalMemoizedMaskedChildContext;
    var s = {},
      a;
    for (a in n) s[a] = t[a];
    return (
      o &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = t),
        (e.__reactInternalMemoizedMaskedChildContext = s)),
      s
    );
  }
  function Ye(e) {
    return ((e = e.childContextTypes), e != null);
  }
  function Do() {
    (we(Xe), we(We));
  }
  function Fu(e, t, n) {
    if (We.current !== on) throw Error(i(168));
    (ge(We, t), ge(Xe, n));
  }
  function Du(e, t, n) {
    var o = e.stateNode;
    if (((t = t.childContextTypes), typeof o.getChildContext != "function"))
      return n;
    o = o.getChildContext();
    for (var s in o) if (!(s in t)) throw Error(i(108, me(e) || "Unknown", s));
    return $({}, n, o);
  }
  function Io(e) {
    return (
      (e =
        ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
        on),
      (En = We.current),
      ge(We, e),
      ge(Xe, Xe.current),
      !0
    );
  }
  function Iu(e, t, n) {
    var o = e.stateNode;
    if (!o) throw Error(i(169));
    (n
      ? ((e = Du(e, t, En)),
        (o.__reactInternalMemoizedMergedChildContext = e),
        we(Xe),
        we(We),
        ge(We, e))
      : we(Xe),
      ge(Xe, n));
  }
  var It = null,
    Uo = !1,
    Fi = !1;
  function Uu(e) {
    It === null ? (It = [e]) : It.push(e);
  }
  function ph(e) {
    ((Uo = !0), Uu(e));
  }
  function ln() {
    if (!Fi && It !== null) {
      Fi = !0;
      var e = 0,
        t = de;
      try {
        var n = It;
        for (de = 1; e < n.length; e++) {
          var o = n[e];
          do o = o(!0);
          while (o !== null);
        }
        ((It = null), (Uo = !1));
      } catch (s) {
        throw (It !== null && (It = It.slice(e + 1)), Ba(ri, ln), s);
      } finally {
        ((de = t), (Fi = !1));
      }
    }
    return null;
  }
  var Gn = [],
    Xn = 0,
    Mo = null,
    Bo = 0,
    pt = [],
    ht = 0,
    Cn = null,
    Ut = 1,
    Mt = "";
  function _n(e, t) {
    ((Gn[Xn++] = Bo), (Gn[Xn++] = Mo), (Mo = e), (Bo = t));
  }
  function Mu(e, t, n) {
    ((pt[ht++] = Ut), (pt[ht++] = Mt), (pt[ht++] = Cn), (Cn = e));
    var o = Ut;
    e = Mt;
    var s = 32 - xt(o) - 1;
    ((o &= ~(1 << s)), (n += 1));
    var a = 32 - xt(t) + s;
    if (30 < a) {
      var f = s - (s % 5);
      ((a = (o & ((1 << f) - 1)).toString(32)),
        (o >>= f),
        (s -= f),
        (Ut = (1 << (32 - xt(t) + s)) | (n << s) | o),
        (Mt = a + e));
    } else ((Ut = (1 << a) | (n << s) | o), (Mt = e));
  }
  function Di(e) {
    e.return !== null && (_n(e, 1), Mu(e, 1, 0));
  }
  function Ii(e) {
    for (; e === Mo; )
      ((Mo = Gn[--Xn]), (Gn[Xn] = null), (Bo = Gn[--Xn]), (Gn[Xn] = null));
    for (; e === Cn; )
      ((Cn = pt[--ht]),
        (pt[ht] = null),
        (Mt = pt[--ht]),
        (pt[ht] = null),
        (Ut = pt[--ht]),
        (pt[ht] = null));
  }
  var at = null,
    ut = null,
    Se = !1,
    kt = null;
  function Bu(e, t) {
    var n = vt(5, null, null, 0);
    ((n.elementType = "DELETED"),
      (n.stateNode = t),
      (n.return = e),
      (t = e.deletions),
      t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
  }
  function $u(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return (
          (t =
            t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
              ? null
              : t),
          t !== null
            ? ((e.stateNode = t), (at = e), (ut = nn(t.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
          t !== null ? ((e.stateNode = t), (at = e), (ut = null), !0) : !1
        );
      case 13:
        return (
          (t = t.nodeType !== 8 ? null : t),
          t !== null
            ? ((n = Cn !== null ? { id: Ut, overflow: Mt } : null),
              (e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824,
              }),
              (n = vt(18, null, null, 0)),
              (n.stateNode = t),
              (n.return = e),
              (e.child = n),
              (at = e),
              (ut = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function Ui(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Mi(e) {
    if (Se) {
      var t = ut;
      if (t) {
        var n = t;
        if (!$u(e, t)) {
          if (Ui(e)) throw Error(i(418));
          t = nn(n.nextSibling);
          var o = at;
          t && $u(e, t)
            ? Bu(o, n)
            : ((e.flags = (e.flags & -4097) | 2), (Se = !1), (at = e));
        }
      } else {
        if (Ui(e)) throw Error(i(418));
        ((e.flags = (e.flags & -4097) | 2), (Se = !1), (at = e));
      }
    }
  }
  function Wu(e) {
    for (
      e = e.return;
      e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;
    )
      e = e.return;
    at = e;
  }
  function $o(e) {
    if (e !== at) return !1;
    if (!Se) return (Wu(e), (Se = !0), !1);
    var t;
    if (
      ((t = e.tag !== 3) &&
        !(t = e.tag !== 5) &&
        ((t = e.type),
        (t = t !== "head" && t !== "body" && !Li(e.type, e.memoizedProps))),
      t && (t = ut))
    ) {
      if (Ui(e)) throw (Vu(), Error(i(418)));
      for (; t; ) (Bu(e, t), (t = nn(t.nextSibling)));
    }
    if ((Wu(e), e.tag === 13)) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(i(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                ut = nn(e.nextSibling);
                break e;
              }
              t--;
            } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
          }
          e = e.nextSibling;
        }
        ut = null;
      }
    } else ut = at ? nn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Vu() {
    for (var e = ut; e; ) e = nn(e.nextSibling);
  }
  function Yn() {
    ((ut = at = null), (Se = !1));
  }
  function Bi(e) {
    kt === null ? (kt = [e]) : kt.push(e);
  }
  var hh = Q.ReactCurrentBatchConfig;
  function Mr(e, t, n) {
    if (
      ((e = n.ref),
      e !== null && typeof e != "function" && typeof e != "object")
    ) {
      if (n._owner) {
        if (((n = n._owner), n)) {
          if (n.tag !== 1) throw Error(i(309));
          var o = n.stateNode;
        }
        if (!o) throw Error(i(147, e));
        var s = o,
          a = "" + e;
        return t !== null &&
          t.ref !== null &&
          typeof t.ref == "function" &&
          t.ref._stringRef === a
          ? t.ref
          : ((t = function (f) {
              var m = s.refs;
              f === null ? delete m[a] : (m[a] = f);
            }),
            (t._stringRef = a),
            t);
      }
      if (typeof e != "string") throw Error(i(284));
      if (!n._owner) throw Error(i(290, e));
    }
    return e;
  }
  function Wo(e, t) {
    throw (
      (e = Object.prototype.toString.call(t)),
      Error(
        i(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(t).join(", ") + "}"
            : e,
        ),
      )
    );
  }
  function Hu(e) {
    var t = e._init;
    return t(e._payload);
  }
  function qu(e) {
    function t(E, x) {
      if (e) {
        var C = E.deletions;
        C === null ? ((E.deletions = [x]), (E.flags |= 16)) : C.push(x);
      }
    }
    function n(E, x) {
      if (!e) return null;
      for (; x !== null; ) (t(E, x), (x = x.sibling));
      return null;
    }
    function o(E, x) {
      for (E = new Map(); x !== null; )
        (x.key !== null ? E.set(x.key, x) : E.set(x.index, x), (x = x.sibling));
      return E;
    }
    function s(E, x) {
      return ((E = hn(E, x)), (E.index = 0), (E.sibling = null), E);
    }
    function a(E, x, C) {
      return (
        (E.index = C),
        e
          ? ((C = E.alternate),
            C !== null
              ? ((C = C.index), C < x ? ((E.flags |= 2), x) : C)
              : ((E.flags |= 2), x))
          : ((E.flags |= 1048576), x)
      );
    }
    function f(E) {
      return (e && E.alternate === null && (E.flags |= 2), E);
    }
    function m(E, x, C, I) {
      return x === null || x.tag !== 6
        ? ((x = Ts(C, E.mode, I)), (x.return = E), x)
        : ((x = s(x, C)), (x.return = E), x);
    }
    function v(E, x, C, I) {
      var b = C.type;
      return b === ue
        ? F(E, x, C.props.children, I, C.key)
        : x !== null &&
            (x.elementType === b ||
              (typeof b == "object" &&
                b !== null &&
                b.$$typeof === ce &&
                Hu(b) === x.type))
          ? ((I = s(x, C.props)), (I.ref = Mr(E, x, C)), (I.return = E), I)
          : ((I = dl(C.type, C.key, C.props, null, E.mode, I)),
            (I.ref = Mr(E, x, C)),
            (I.return = E),
            I);
    }
    function R(E, x, C, I) {
      return x === null ||
        x.tag !== 4 ||
        x.stateNode.containerInfo !== C.containerInfo ||
        x.stateNode.implementation !== C.implementation
        ? ((x = js(C, E.mode, I)), (x.return = E), x)
        : ((x = s(x, C.children || [])), (x.return = E), x);
    }
    function F(E, x, C, I, b) {
      return x === null || x.tag !== 7
        ? ((x = zn(C, E.mode, I, b)), (x.return = E), x)
        : ((x = s(x, C)), (x.return = E), x);
    }
    function D(E, x, C) {
      if ((typeof x == "string" && x !== "") || typeof x == "number")
        return ((x = Ts("" + x, E.mode, C)), (x.return = E), x);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case ie:
            return (
              (C = dl(x.type, x.key, x.props, null, E.mode, C)),
              (C.ref = Mr(E, null, x)),
              (C.return = E),
              C
            );
          case he:
            return ((x = js(x, E.mode, C)), (x.return = E), x);
          case ce:
            var I = x._init;
            return D(E, I(x._payload), C);
        }
        if (hr(x) || G(x))
          return ((x = zn(x, E.mode, C, null)), (x.return = E), x);
        Wo(E, x);
      }
      return null;
    }
    function A(E, x, C, I) {
      var b = x !== null ? x.key : null;
      if ((typeof C == "string" && C !== "") || typeof C == "number")
        return b !== null ? null : m(E, x, "" + C, I);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case ie:
            return C.key === b ? v(E, x, C, I) : null;
          case he:
            return C.key === b ? R(E, x, C, I) : null;
          case ce:
            return ((b = C._init), A(E, x, b(C._payload), I));
        }
        if (hr(C) || G(C)) return b !== null ? null : F(E, x, C, I, null);
        Wo(E, C);
      }
      return null;
    }
    function B(E, x, C, I, b) {
      if ((typeof I == "string" && I !== "") || typeof I == "number")
        return ((E = E.get(C) || null), m(x, E, "" + I, b));
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case ie:
            return (
              (E = E.get(I.key === null ? C : I.key) || null),
              v(x, E, I, b)
            );
          case he:
            return (
              (E = E.get(I.key === null ? C : I.key) || null),
              R(x, E, I, b)
            );
          case ce:
            var X = I._init;
            return B(E, x, C, X(I._payload), b);
        }
        if (hr(I) || G(I)) return ((E = E.get(C) || null), F(x, E, I, b, null));
        Wo(x, I);
      }
      return null;
    }
    function H(E, x, C, I) {
      for (
        var b = null, X = null, Y = x, ee = (x = 0), Ue = null;
        Y !== null && ee < C.length;
        ee++
      ) {
        Y.index > ee ? ((Ue = Y), (Y = null)) : (Ue = Y.sibling);
        var ae = A(E, Y, C[ee], I);
        if (ae === null) {
          Y === null && (Y = Ue);
          break;
        }
        (e && Y && ae.alternate === null && t(E, Y),
          (x = a(ae, x, ee)),
          X === null ? (b = ae) : (X.sibling = ae),
          (X = ae),
          (Y = Ue));
      }
      if (ee === C.length) return (n(E, Y), Se && _n(E, ee), b);
      if (Y === null) {
        for (; ee < C.length; ee++)
          ((Y = D(E, C[ee], I)),
            Y !== null &&
              ((x = a(Y, x, ee)),
              X === null ? (b = Y) : (X.sibling = Y),
              (X = Y)));
        return (Se && _n(E, ee), b);
      }
      for (Y = o(E, Y); ee < C.length; ee++)
        ((Ue = B(Y, E, ee, C[ee], I)),
          Ue !== null &&
            (e &&
              Ue.alternate !== null &&
              Y.delete(Ue.key === null ? ee : Ue.key),
            (x = a(Ue, x, ee)),
            X === null ? (b = Ue) : (X.sibling = Ue),
            (X = Ue)));
      return (
        e &&
          Y.forEach(function (mn) {
            return t(E, mn);
          }),
        Se && _n(E, ee),
        b
      );
    }
    function q(E, x, C, I) {
      var b = G(C);
      if (typeof b != "function") throw Error(i(150));
      if (((C = b.call(C)), C == null)) throw Error(i(151));
      for (
        var X = (b = null), Y = x, ee = (x = 0), Ue = null, ae = C.next();
        Y !== null && !ae.done;
        ee++, ae = C.next()
      ) {
        Y.index > ee ? ((Ue = Y), (Y = null)) : (Ue = Y.sibling);
        var mn = A(E, Y, ae.value, I);
        if (mn === null) {
          Y === null && (Y = Ue);
          break;
        }
        (e && Y && mn.alternate === null && t(E, Y),
          (x = a(mn, x, ee)),
          X === null ? (b = mn) : (X.sibling = mn),
          (X = mn),
          (Y = Ue));
      }
      if (ae.done) return (n(E, Y), Se && _n(E, ee), b);
      if (Y === null) {
        for (; !ae.done; ee++, ae = C.next())
          ((ae = D(E, ae.value, I)),
            ae !== null &&
              ((x = a(ae, x, ee)),
              X === null ? (b = ae) : (X.sibling = ae),
              (X = ae)));
        return (Se && _n(E, ee), b);
      }
      for (Y = o(E, Y); !ae.done; ee++, ae = C.next())
        ((ae = B(Y, E, ee, ae.value, I)),
          ae !== null &&
            (e &&
              ae.alternate !== null &&
              Y.delete(ae.key === null ? ee : ae.key),
            (x = a(ae, x, ee)),
            X === null ? (b = ae) : (X.sibling = ae),
            (X = ae)));
      return (
        e &&
          Y.forEach(function (Qh) {
            return t(E, Qh);
          }),
        Se && _n(E, ee),
        b
      );
    }
    function Ne(E, x, C, I) {
      if (
        (typeof C == "object" &&
          C !== null &&
          C.type === ue &&
          C.key === null &&
          (C = C.props.children),
        typeof C == "object" && C !== null)
      ) {
        switch (C.$$typeof) {
          case ie:
            e: {
              for (var b = C.key, X = x; X !== null; ) {
                if (X.key === b) {
                  if (((b = C.type), b === ue)) {
                    if (X.tag === 7) {
                      (n(E, X.sibling),
                        (x = s(X, C.props.children)),
                        (x.return = E),
                        (E = x));
                      break e;
                    }
                  } else if (
                    X.elementType === b ||
                    (typeof b == "object" &&
                      b !== null &&
                      b.$$typeof === ce &&
                      Hu(b) === X.type)
                  ) {
                    (n(E, X.sibling),
                      (x = s(X, C.props)),
                      (x.ref = Mr(E, X, C)),
                      (x.return = E),
                      (E = x));
                    break e;
                  }
                  n(E, X);
                  break;
                } else t(E, X);
                X = X.sibling;
              }
              C.type === ue
                ? ((x = zn(C.props.children, E.mode, I, C.key)),
                  (x.return = E),
                  (E = x))
                : ((I = dl(C.type, C.key, C.props, null, E.mode, I)),
                  (I.ref = Mr(E, x, C)),
                  (I.return = E),
                  (E = I));
            }
            return f(E);
          case he:
            e: {
              for (X = C.key; x !== null; ) {
                if (x.key === X)
                  if (
                    x.tag === 4 &&
                    x.stateNode.containerInfo === C.containerInfo &&
                    x.stateNode.implementation === C.implementation
                  ) {
                    (n(E, x.sibling),
                      (x = s(x, C.children || [])),
                      (x.return = E),
                      (E = x));
                    break e;
                  } else {
                    n(E, x);
                    break;
                  }
                else t(E, x);
                x = x.sibling;
              }
              ((x = js(C, E.mode, I)), (x.return = E), (E = x));
            }
            return f(E);
          case ce:
            return ((X = C._init), Ne(E, x, X(C._payload), I));
        }
        if (hr(C)) return H(E, x, C, I);
        if (G(C)) return q(E, x, C, I);
        Wo(E, C);
      }
      return (typeof C == "string" && C !== "") || typeof C == "number"
        ? ((C = "" + C),
          x !== null && x.tag === 6
            ? (n(E, x.sibling), (x = s(x, C)), (x.return = E), (E = x))
            : (n(E, x), (x = Ts(C, E.mode, I)), (x.return = E), (E = x)),
          f(E))
        : n(E, x);
    }
    return Ne;
  }
  var Zn = qu(!0),
    bu = qu(!1),
    Vo = rn(null),
    Ho = null,
    er = null,
    $i = null;
  function Wi() {
    $i = er = Ho = null;
  }
  function Vi(e) {
    var t = Vo.current;
    (we(Vo), (e._currentValue = t));
  }
  function Hi(e, t, n) {
    for (; e !== null; ) {
      var o = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), o !== null && (o.childLanes |= t))
          : o !== null && (o.childLanes & t) !== t && (o.childLanes |= t),
        e === n)
      )
        break;
      e = e.return;
    }
  }
  function tr(e, t) {
    ((Ho = e),
      ($i = er = null),
      (e = e.dependencies),
      e !== null &&
        e.firstContext !== null &&
        ((e.lanes & t) !== 0 && (Ze = !0), (e.firstContext = null)));
  }
  function mt(e) {
    var t = e._currentValue;
    if ($i !== e)
      if (((e = { context: e, memoizedValue: t, next: null }), er === null)) {
        if (Ho === null) throw Error(i(308));
        ((er = e), (Ho.dependencies = { lanes: 0, firstContext: e }));
      } else er = er.next = e;
    return t;
  }
  var Rn = null;
  function qi(e) {
    Rn === null ? (Rn = [e]) : Rn.push(e);
  }
  function Qu(e, t, n, o) {
    var s = t.interleaved;
    return (
      s === null ? ((n.next = n), qi(t)) : ((n.next = s.next), (s.next = n)),
      (t.interleaved = n),
      Bt(e, o)
    );
  }
  function Bt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
      ((e.childLanes |= t),
        (n = e.alternate),
        n !== null && (n.childLanes |= t),
        (n = e),
        (e = e.return));
    return n.tag === 3 ? n.stateNode : null;
  }
  var sn = !1;
  function bi(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function Ku(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects,
        }));
  }
  function $t(e, t) {
    return {
      eventTime: e,
      lane: t,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function an(e, t, n) {
    var o = e.updateQueue;
    if (o === null) return null;
    if (((o = o.shared), (le & 2) !== 0)) {
      var s = o.pending;
      return (
        s === null ? (t.next = t) : ((t.next = s.next), (s.next = t)),
        (o.pending = t),
        Bt(e, n)
      );
    }
    return (
      (s = o.interleaved),
      s === null ? ((t.next = t), qi(o)) : ((t.next = s.next), (s.next = t)),
      (o.interleaved = t),
      Bt(e, n)
    );
  }
  function qo(e, t, n) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
    ) {
      var o = t.lanes;
      ((o &= e.pendingLanes), (n |= o), (t.lanes = n), ii(e, n));
    }
  }
  function Ju(e, t) {
    var n = e.updateQueue,
      o = e.alternate;
    if (o !== null && ((o = o.updateQueue), n === o)) {
      var s = null,
        a = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var f = {
            eventTime: n.eventTime,
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: n.callback,
            next: null,
          };
          (a === null ? (s = a = f) : (a = a.next = f), (n = n.next));
        } while (n !== null);
        a === null ? (s = a = t) : (a = a.next = t);
      } else s = a = t;
      ((n = {
        baseState: o.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: a,
        shared: o.shared,
        effects: o.effects,
      }),
        (e.updateQueue = n));
      return;
    }
    ((e = n.lastBaseUpdate),
      e === null ? (n.firstBaseUpdate = t) : (e.next = t),
      (n.lastBaseUpdate = t));
  }
  function bo(e, t, n, o) {
    var s = e.updateQueue;
    sn = !1;
    var a = s.firstBaseUpdate,
      f = s.lastBaseUpdate,
      m = s.shared.pending;
    if (m !== null) {
      s.shared.pending = null;
      var v = m,
        R = v.next;
      ((v.next = null), f === null ? (a = R) : (f.next = R), (f = v));
      var F = e.alternate;
      F !== null &&
        ((F = F.updateQueue),
        (m = F.lastBaseUpdate),
        m !== f &&
          (m === null ? (F.firstBaseUpdate = R) : (m.next = R),
          (F.lastBaseUpdate = v)));
    }
    if (a !== null) {
      var D = s.baseState;
      ((f = 0), (F = R = v = null), (m = a));
      do {
        var A = m.lane,
          B = m.eventTime;
        if ((o & A) === A) {
          F !== null &&
            (F = F.next =
              {
                eventTime: B,
                lane: 0,
                tag: m.tag,
                payload: m.payload,
                callback: m.callback,
                next: null,
              });
          e: {
            var H = e,
              q = m;
            switch (((A = t), (B = n), q.tag)) {
              case 1:
                if (((H = q.payload), typeof H == "function")) {
                  D = H.call(B, D, A);
                  break e;
                }
                D = H;
                break e;
              case 3:
                H.flags = (H.flags & -65537) | 128;
              case 0:
                if (
                  ((H = q.payload),
                  (A = typeof H == "function" ? H.call(B, D, A) : H),
                  A == null)
                )
                  break e;
                D = $({}, D, A);
                break e;
              case 2:
                sn = !0;
            }
          }
          m.callback !== null &&
            m.lane !== 0 &&
            ((e.flags |= 64),
            (A = s.effects),
            A === null ? (s.effects = [m]) : A.push(m));
        } else
          ((B = {
            eventTime: B,
            lane: A,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null,
          }),
            F === null ? ((R = F = B), (v = D)) : (F = F.next = B),
            (f |= A));
        if (((m = m.next), m === null)) {
          if (((m = s.shared.pending), m === null)) break;
          ((A = m),
            (m = A.next),
            (A.next = null),
            (s.lastBaseUpdate = A),
            (s.shared.pending = null));
        }
      } while (!0);
      if (
        (F === null && (v = D),
        (s.baseState = v),
        (s.firstBaseUpdate = R),
        (s.lastBaseUpdate = F),
        (t = s.shared.interleaved),
        t !== null)
      ) {
        s = t;
        do ((f |= s.lane), (s = s.next));
        while (s !== t);
      } else a === null && (s.shared.lanes = 0);
      ((On |= f), (e.lanes = f), (e.memoizedState = D));
    }
  }
  function Gu(e, t, n) {
    if (((e = t.effects), (t.effects = null), e !== null))
      for (t = 0; t < e.length; t++) {
        var o = e[t],
          s = o.callback;
        if (s !== null) {
          if (((o.callback = null), (o = n), typeof s != "function"))
            throw Error(i(191, s));
          s.call(o);
        }
      }
  }
  var Br = {},
    jt = rn(Br),
    $r = rn(Br),
    Wr = rn(Br);
  function Pn(e) {
    if (e === Br) throw Error(i(174));
    return e;
  }
  function Qi(e, t) {
    switch ((ge(Wr, t), ge($r, e), ge(jt, Br), (e = t.nodeType), e)) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Kl(null, "");
        break;
      default:
        ((e = e === 8 ? t.parentNode : t),
          (t = e.namespaceURI || null),
          (e = e.tagName),
          (t = Kl(t, e)));
    }
    (we(jt), ge(jt, t));
  }
  function nr() {
    (we(jt), we($r), we(Wr));
  }
  function Xu(e) {
    Pn(Wr.current);
    var t = Pn(jt.current),
      n = Kl(t, e.type);
    t !== n && (ge($r, e), ge(jt, n));
  }
  function Ki(e) {
    $r.current === e && (we(jt), we($r));
  }
  var ke = rn(0);
  function Qo(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (
          n !== null &&
          ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var Ji = [];
  function Gi() {
    for (var e = 0; e < Ji.length; e++)
      Ji[e]._workInProgressVersionPrimary = null;
    Ji.length = 0;
  }
  var Ko = Q.ReactCurrentDispatcher,
    Xi = Q.ReactCurrentBatchConfig,
    Nn = 0,
    Ee = null,
    Ae = null,
    De = null,
    Jo = !1,
    Vr = !1,
    Hr = 0,
    mh = 0;
  function Ve() {
    throw Error(i(321));
  }
  function Yi(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!St(e[n], t[n])) return !1;
    return !0;
  }
  function Zi(e, t, n, o, s, a) {
    if (
      ((Nn = a),
      (Ee = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (Ko.current = e === null || e.memoizedState === null ? wh : xh),
      (e = n(o, s)),
      Vr)
    ) {
      a = 0;
      do {
        if (((Vr = !1), (Hr = 0), 25 <= a)) throw Error(i(301));
        ((a += 1),
          (De = Ae = null),
          (t.updateQueue = null),
          (Ko.current = Sh),
          (e = n(o, s)));
      } while (Vr);
    }
    if (
      ((Ko.current = Yo),
      (t = Ae !== null && Ae.next !== null),
      (Nn = 0),
      (De = Ae = Ee = null),
      (Jo = !1),
      t)
    )
      throw Error(i(300));
    return e;
  }
  function es() {
    var e = Hr !== 0;
    return ((Hr = 0), e);
  }
  function zt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (De === null ? (Ee.memoizedState = De = e) : (De = De.next = e), De);
  }
  function gt() {
    if (Ae === null) {
      var e = Ee.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ae.next;
    var t = De === null ? Ee.memoizedState : De.next;
    if (t !== null) ((De = t), (Ae = e));
    else {
      if (e === null) throw Error(i(310));
      ((Ae = e),
        (e = {
          memoizedState: Ae.memoizedState,
          baseState: Ae.baseState,
          baseQueue: Ae.baseQueue,
          queue: Ae.queue,
          next: null,
        }),
        De === null ? (Ee.memoizedState = De = e) : (De = De.next = e));
    }
    return De;
  }
  function qr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function ts(e) {
    var t = gt(),
      n = t.queue;
    if (n === null) throw Error(i(311));
    n.lastRenderedReducer = e;
    var o = Ae,
      s = o.baseQueue,
      a = n.pending;
    if (a !== null) {
      if (s !== null) {
        var f = s.next;
        ((s.next = a.next), (a.next = f));
      }
      ((o.baseQueue = s = a), (n.pending = null));
    }
    if (s !== null) {
      ((a = s.next), (o = o.baseState));
      var m = (f = null),
        v = null,
        R = a;
      do {
        var F = R.lane;
        if ((Nn & F) === F)
          (v !== null &&
            (v = v.next =
              {
                lane: 0,
                action: R.action,
                hasEagerState: R.hasEagerState,
                eagerState: R.eagerState,
                next: null,
              }),
            (o = R.hasEagerState ? R.eagerState : e(o, R.action)));
        else {
          var D = {
            lane: F,
            action: R.action,
            hasEagerState: R.hasEagerState,
            eagerState: R.eagerState,
            next: null,
          };
          (v === null ? ((m = v = D), (f = o)) : (v = v.next = D),
            (Ee.lanes |= F),
            (On |= F));
        }
        R = R.next;
      } while (R !== null && R !== a);
      (v === null ? (f = o) : (v.next = m),
        St(o, t.memoizedState) || (Ze = !0),
        (t.memoizedState = o),
        (t.baseState = f),
        (t.baseQueue = v),
        (n.lastRenderedState = o));
    }
    if (((e = n.interleaved), e !== null)) {
      s = e;
      do ((a = s.lane), (Ee.lanes |= a), (On |= a), (s = s.next));
      while (s !== e);
    } else s === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function ns(e) {
    var t = gt(),
      n = t.queue;
    if (n === null) throw Error(i(311));
    n.lastRenderedReducer = e;
    var o = n.dispatch,
      s = n.pending,
      a = t.memoizedState;
    if (s !== null) {
      n.pending = null;
      var f = (s = s.next);
      do ((a = e(a, f.action)), (f = f.next));
      while (f !== s);
      (St(a, t.memoizedState) || (Ze = !0),
        (t.memoizedState = a),
        t.baseQueue === null && (t.baseState = a),
        (n.lastRenderedState = a));
    }
    return [a, o];
  }
  function Yu() {}
  function Zu(e, t) {
    var n = Ee,
      o = gt(),
      s = t(),
      a = !St(o.memoizedState, s);
    if (
      (a && ((o.memoizedState = s), (Ze = !0)),
      (o = o.queue),
      rs(nc.bind(null, n, o, e), [e]),
      o.getSnapshot !== t || a || (De !== null && De.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        br(9, tc.bind(null, n, o, s, t), void 0, null),
        Ie === null)
      )
        throw Error(i(349));
      (Nn & 30) !== 0 || ec(n, t, s);
    }
    return s;
  }
  function ec(e, t, n) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: n }),
      (t = Ee.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (Ee.updateQueue = t),
          (t.stores = [e]))
        : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
  }
  function tc(e, t, n, o) {
    ((t.value = n), (t.getSnapshot = o), rc(t) && oc(e));
  }
  function nc(e, t, n) {
    return n(function () {
      rc(t) && oc(e);
    });
  }
  function rc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !St(e, n);
    } catch {
      return !0;
    }
  }
  function oc(e) {
    var t = Bt(e, 1);
    t !== null && Rt(t, e, 1, -1);
  }
  function lc(e) {
    var t = zt();
    return (
      typeof e == "function" && (e = e()),
      (t.memoizedState = t.baseState = e),
      (e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: qr,
        lastRenderedState: e,
      }),
      (t.queue = e),
      (e = e.dispatch = vh.bind(null, Ee, e)),
      [t.memoizedState, e]
    );
  }
  function br(e, t, n, o) {
    return (
      (e = { tag: e, create: t, destroy: n, deps: o, next: null }),
      (t = Ee.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (Ee.updateQueue = t),
          (t.lastEffect = e.next = e))
        : ((n = t.lastEffect),
          n === null
            ? (t.lastEffect = e.next = e)
            : ((o = n.next), (n.next = e), (e.next = o), (t.lastEffect = e))),
      e
    );
  }
  function ic() {
    return gt().memoizedState;
  }
  function Go(e, t, n, o) {
    var s = zt();
    ((Ee.flags |= e),
      (s.memoizedState = br(1 | t, n, void 0, o === void 0 ? null : o)));
  }
  function Xo(e, t, n, o) {
    var s = gt();
    o = o === void 0 ? null : o;
    var a = void 0;
    if (Ae !== null) {
      var f = Ae.memoizedState;
      if (((a = f.destroy), o !== null && Yi(o, f.deps))) {
        s.memoizedState = br(t, n, a, o);
        return;
      }
    }
    ((Ee.flags |= e), (s.memoizedState = br(1 | t, n, a, o)));
  }
  function sc(e, t) {
    return Go(8390656, 8, e, t);
  }
  function rs(e, t) {
    return Xo(2048, 8, e, t);
  }
  function ac(e, t) {
    return Xo(4, 2, e, t);
  }
  function uc(e, t) {
    return Xo(4, 4, e, t);
  }
  function cc(e, t) {
    if (typeof t == "function")
      return (
        (e = e()),
        t(e),
        function () {
          t(null);
        }
      );
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function fc(e, t, n) {
    return (
      (n = n != null ? n.concat([e]) : null),
      Xo(4, 4, cc.bind(null, t, e), n)
    );
  }
  function os() {}
  function dc(e, t) {
    var n = gt();
    t = t === void 0 ? null : t;
    var o = n.memoizedState;
    return o !== null && t !== null && Yi(t, o[1])
      ? o[0]
      : ((n.memoizedState = [e, t]), e);
  }
  function pc(e, t) {
    var n = gt();
    t = t === void 0 ? null : t;
    var o = n.memoizedState;
    return o !== null && t !== null && Yi(t, o[1])
      ? o[0]
      : ((e = e()), (n.memoizedState = [e, t]), e);
  }
  function hc(e, t, n) {
    return (Nn & 21) === 0
      ? (e.baseState && ((e.baseState = !1), (Ze = !0)), (e.memoizedState = n))
      : (St(n, t) ||
          ((n = Ha()), (Ee.lanes |= n), (On |= n), (e.baseState = !0)),
        t);
  }
  function gh(e, t) {
    var n = de;
    ((de = n !== 0 && 4 > n ? n : 4), e(!0));
    var o = Xi.transition;
    Xi.transition = {};
    try {
      (e(!1), t());
    } finally {
      ((de = n), (Xi.transition = o));
    }
  }
  function mc() {
    return gt().memoizedState;
  }
  function yh(e, t, n) {
    var o = dn(e);
    if (
      ((n = {
        lane: o,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      gc(e))
    )
      yc(t, n);
    else if (((n = Qu(e, t, n, o)), n !== null)) {
      var s = Ge();
      (Rt(n, e, o, s), vc(n, t, o));
    }
  }
  function vh(e, t, n) {
    var o = dn(e),
      s = {
        lane: o,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (gc(e)) yc(t, s);
    else {
      var a = e.alternate;
      if (
        e.lanes === 0 &&
        (a === null || a.lanes === 0) &&
        ((a = t.lastRenderedReducer), a !== null)
      )
        try {
          var f = t.lastRenderedState,
            m = a(f, n);
          if (((s.hasEagerState = !0), (s.eagerState = m), St(m, f))) {
            var v = t.interleaved;
            (v === null
              ? ((s.next = s), qi(t))
              : ((s.next = v.next), (v.next = s)),
              (t.interleaved = s));
            return;
          }
        } catch {
        } finally {
        }
      ((n = Qu(e, t, s, o)),
        n !== null && ((s = Ge()), Rt(n, e, o, s), vc(n, t, o)));
    }
  }
  function gc(e) {
    var t = e.alternate;
    return e === Ee || (t !== null && t === Ee);
  }
  function yc(e, t) {
    Vr = Jo = !0;
    var n = e.pending;
    (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
      (e.pending = t));
  }
  function vc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var o = t.lanes;
      ((o &= e.pendingLanes), (n |= o), (t.lanes = n), ii(e, n));
    }
  }
  var Yo = {
      readContext: mt,
      useCallback: Ve,
      useContext: Ve,
      useEffect: Ve,
      useImperativeHandle: Ve,
      useInsertionEffect: Ve,
      useLayoutEffect: Ve,
      useMemo: Ve,
      useReducer: Ve,
      useRef: Ve,
      useState: Ve,
      useDebugValue: Ve,
      useDeferredValue: Ve,
      useTransition: Ve,
      useMutableSource: Ve,
      useSyncExternalStore: Ve,
      useId: Ve,
      unstable_isNewReconciler: !1,
    },
    wh = {
      readContext: mt,
      useCallback: function (e, t) {
        return ((zt().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: mt,
      useEffect: sc,
      useImperativeHandle: function (e, t, n) {
        return (
          (n = n != null ? n.concat([e]) : null),
          Go(4194308, 4, cc.bind(null, t, e), n)
        );
      },
      useLayoutEffect: function (e, t) {
        return Go(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        return Go(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var n = zt();
        return (
          (t = t === void 0 ? null : t),
          (e = e()),
          (n.memoizedState = [e, t]),
          e
        );
      },
      useReducer: function (e, t, n) {
        var o = zt();
        return (
          (t = n !== void 0 ? n(t) : t),
          (o.memoizedState = o.baseState = t),
          (e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t,
          }),
          (o.queue = e),
          (e = e.dispatch = yh.bind(null, Ee, e)),
          [o.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = zt();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: lc,
      useDebugValue: os,
      useDeferredValue: function (e) {
        return (zt().memoizedState = e);
      },
      useTransition: function () {
        var e = lc(!1),
          t = e[0];
        return ((e = gh.bind(null, e[1])), (zt().memoizedState = e), [t, e]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (e, t, n) {
        var o = Ee,
          s = zt();
        if (Se) {
          if (n === void 0) throw Error(i(407));
          n = n();
        } else {
          if (((n = t()), Ie === null)) throw Error(i(349));
          (Nn & 30) !== 0 || ec(o, t, n);
        }
        s.memoizedState = n;
        var a = { value: n, getSnapshot: t };
        return (
          (s.queue = a),
          sc(nc.bind(null, o, a, e), [e]),
          (o.flags |= 2048),
          br(9, tc.bind(null, o, a, n, t), void 0, null),
          n
        );
      },
      useId: function () {
        var e = zt(),
          t = Ie.identifierPrefix;
        if (Se) {
          var n = Mt,
            o = Ut;
          ((n = (o & ~(1 << (32 - xt(o) - 1))).toString(32) + n),
            (t = ":" + t + "R" + n),
            (n = Hr++),
            0 < n && (t += "H" + n.toString(32)),
            (t += ":"));
        } else ((n = mh++), (t = ":" + t + "r" + n.toString(32) + ":"));
        return (e.memoizedState = t);
      },
      unstable_isNewReconciler: !1,
    },
    xh = {
      readContext: mt,
      useCallback: dc,
      useContext: mt,
      useEffect: rs,
      useImperativeHandle: fc,
      useInsertionEffect: ac,
      useLayoutEffect: uc,
      useMemo: pc,
      useReducer: ts,
      useRef: ic,
      useState: function () {
        return ts(qr);
      },
      useDebugValue: os,
      useDeferredValue: function (e) {
        var t = gt();
        return hc(t, Ae.memoizedState, e);
      },
      useTransition: function () {
        var e = ts(qr)[0],
          t = gt().memoizedState;
        return [e, t];
      },
      useMutableSource: Yu,
      useSyncExternalStore: Zu,
      useId: mc,
      unstable_isNewReconciler: !1,
    },
    Sh = {
      readContext: mt,
      useCallback: dc,
      useContext: mt,
      useEffect: rs,
      useImperativeHandle: fc,
      useInsertionEffect: ac,
      useLayoutEffect: uc,
      useMemo: pc,
      useReducer: ns,
      useRef: ic,
      useState: function () {
        return ns(qr);
      },
      useDebugValue: os,
      useDeferredValue: function (e) {
        var t = gt();
        return Ae === null ? (t.memoizedState = e) : hc(t, Ae.memoizedState, e);
      },
      useTransition: function () {
        var e = ns(qr)[0],
          t = gt().memoizedState;
        return [e, t];
      },
      useMutableSource: Yu,
      useSyncExternalStore: Zu,
      useId: mc,
      unstable_isNewReconciler: !1,
    };
  function Et(e, t) {
    if (e && e.defaultProps) {
      ((t = $({}, t)), (e = e.defaultProps));
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function ls(e, t, n, o) {
    ((t = e.memoizedState),
      (n = n(o, t)),
      (n = n == null ? t : $({}, t, n)),
      (e.memoizedState = n),
      e.lanes === 0 && (e.updateQueue.baseState = n));
  }
  var Zo = {
    isMounted: function (e) {
      return (e = e._reactInternals) ? Sn(e) === e : !1;
    },
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      var o = Ge(),
        s = dn(e),
        a = $t(o, s);
      ((a.payload = t),
        n != null && (a.callback = n),
        (t = an(e, a, s)),
        t !== null && (Rt(t, e, s, o), qo(t, e, s)));
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      var o = Ge(),
        s = dn(e),
        a = $t(o, s);
      ((a.tag = 1),
        (a.payload = t),
        n != null && (a.callback = n),
        (t = an(e, a, s)),
        t !== null && (Rt(t, e, s, o), qo(t, e, s)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var n = Ge(),
        o = dn(e),
        s = $t(n, o);
      ((s.tag = 2),
        t != null && (s.callback = t),
        (t = an(e, s, o)),
        t !== null && (Rt(t, e, o, n), qo(t, e, o)));
    },
  };
  function wc(e, t, n, o, s, a, f) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(o, a, f)
        : t.prototype && t.prototype.isPureReactComponent
          ? !jr(n, o) || !jr(s, a)
          : !0
    );
  }
  function xc(e, t, n) {
    var o = !1,
      s = on,
      a = t.contextType;
    return (
      typeof a == "object" && a !== null
        ? (a = mt(a))
        : ((s = Ye(t) ? En : We.current),
          (o = t.contextTypes),
          (a = (o = o != null) ? Jn(e, s) : on)),
      (t = new t(n, a)),
      (e.memoizedState =
        t.state !== null && t.state !== void 0 ? t.state : null),
      (t.updater = Zo),
      (e.stateNode = t),
      (t._reactInternals = e),
      o &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = s),
        (e.__reactInternalMemoizedMaskedChildContext = a)),
      t
    );
  }
  function Sc(e, t, n, o) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(n, o),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(n, o),
      t.state !== e && Zo.enqueueReplaceState(t, t.state, null));
  }
  function is(e, t, n, o) {
    var s = e.stateNode;
    ((s.props = n), (s.state = e.memoizedState), (s.refs = {}), bi(e));
    var a = t.contextType;
    (typeof a == "object" && a !== null
      ? (s.context = mt(a))
      : ((a = Ye(t) ? En : We.current), (s.context = Jn(e, a))),
      (s.state = e.memoizedState),
      (a = t.getDerivedStateFromProps),
      typeof a == "function" && (ls(e, t, a, n), (s.state = e.memoizedState)),
      typeof t.getDerivedStateFromProps == "function" ||
        typeof s.getSnapshotBeforeUpdate == "function" ||
        (typeof s.UNSAFE_componentWillMount != "function" &&
          typeof s.componentWillMount != "function") ||
        ((t = s.state),
        typeof s.componentWillMount == "function" && s.componentWillMount(),
        typeof s.UNSAFE_componentWillMount == "function" &&
          s.UNSAFE_componentWillMount(),
        t !== s.state && Zo.enqueueReplaceState(s, s.state, null),
        bo(e, n, s, o),
        (s.state = e.memoizedState)),
      typeof s.componentDidMount == "function" && (e.flags |= 4194308));
  }
  function rr(e, t) {
    try {
      var n = "",
        o = t;
      do ((n += oe(o)), (o = o.return));
      while (o);
      var s = n;
    } catch (a) {
      s =
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack;
    }
    return { value: e, source: t, stack: s, digest: null };
  }
  function ss(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function as(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  var kh = typeof WeakMap == "function" ? WeakMap : Map;
  function kc(e, t, n) {
    ((n = $t(-1, n)), (n.tag = 3), (n.payload = { element: null }));
    var o = t.value;
    return (
      (n.callback = function () {
        (il || ((il = !0), (Es = o)), as(e, t));
      }),
      n
    );
  }
  function Ec(e, t, n) {
    ((n = $t(-1, n)), (n.tag = 3));
    var o = e.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var s = t.value;
      ((n.payload = function () {
        return o(s);
      }),
        (n.callback = function () {
          as(e, t);
        }));
    }
    var a = e.stateNode;
    return (
      a !== null &&
        typeof a.componentDidCatch == "function" &&
        (n.callback = function () {
          (as(e, t),
            typeof o != "function" &&
              (cn === null ? (cn = new Set([this])) : cn.add(this)));
          var f = t.stack;
          this.componentDidCatch(t.value, {
            componentStack: f !== null ? f : "",
          });
        }),
      n
    );
  }
  function Cc(e, t, n) {
    var o = e.pingCache;
    if (o === null) {
      o = e.pingCache = new kh();
      var s = new Set();
      o.set(t, s);
    } else ((s = o.get(t)), s === void 0 && ((s = new Set()), o.set(t, s)));
    s.has(n) || (s.add(n), (e = Dh.bind(null, e, t, n)), t.then(e, e));
  }
  function _c(e) {
    do {
      var t;
      if (
        ((t = e.tag === 13) &&
          ((t = e.memoizedState),
          (t = t !== null ? t.dehydrated !== null : !0)),
        t)
      )
        return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Rc(e, t, n, o, s) {
    return (e.mode & 1) === 0
      ? (e === t
          ? (e.flags |= 65536)
          : ((e.flags |= 128),
            (n.flags |= 131072),
            (n.flags &= -52805),
            n.tag === 1 &&
              (n.alternate === null
                ? (n.tag = 17)
                : ((t = $t(-1, 1)), (t.tag = 2), an(n, t, 1))),
            (n.lanes |= 1)),
        e)
      : ((e.flags |= 65536), (e.lanes = s), e);
  }
  var Eh = Q.ReactCurrentOwner,
    Ze = !1;
  function Je(e, t, n, o) {
    t.child = e === null ? bu(t, null, n, o) : Zn(t, e.child, n, o);
  }
  function Pc(e, t, n, o, s) {
    n = n.render;
    var a = t.ref;
    return (
      tr(t, s),
      (o = Zi(e, t, n, o, a, s)),
      (n = es()),
      e !== null && !Ze
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~s),
          Wt(e, t, s))
        : (Se && n && Di(t), (t.flags |= 1), Je(e, t, o, s), t.child)
    );
  }
  function Nc(e, t, n, o, s) {
    if (e === null) {
      var a = n.type;
      return typeof a == "function" &&
        !Ls(a) &&
        a.defaultProps === void 0 &&
        n.compare === null &&
        n.defaultProps === void 0
        ? ((t.tag = 15), (t.type = a), Oc(e, t, a, o, s))
        : ((e = dl(n.type, null, o, t, t.mode, s)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((a = e.child), (e.lanes & s) === 0)) {
      var f = a.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : jr), n(f, o) && e.ref === t.ref)
      )
        return Wt(e, t, s);
    }
    return (
      (t.flags |= 1),
      (e = hn(a, o)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function Oc(e, t, n, o, s) {
    if (e !== null) {
      var a = e.memoizedProps;
      if (jr(a, o) && e.ref === t.ref)
        if (((Ze = !1), (t.pendingProps = o = a), (e.lanes & s) !== 0))
          (e.flags & 131072) !== 0 && (Ze = !0);
        else return ((t.lanes = e.lanes), Wt(e, t, s));
    }
    return us(e, t, n, o, s);
  }
  function Lc(e, t, n) {
    var o = t.pendingProps,
      s = o.children,
      a = e !== null ? e.memoizedState : null;
    if (o.mode === "hidden")
      if ((t.mode & 1) === 0)
        ((t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          ge(lr, ct),
          (ct |= n));
      else {
        if ((n & 1073741824) === 0)
          return (
            (e = a !== null ? a.baseLanes | n : n),
            (t.lanes = t.childLanes = 1073741824),
            (t.memoizedState = {
              baseLanes: e,
              cachePool: null,
              transitions: null,
            }),
            (t.updateQueue = null),
            ge(lr, ct),
            (ct |= e),
            null
          );
        ((t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (o = a !== null ? a.baseLanes : n),
          ge(lr, ct),
          (ct |= o));
      }
    else
      (a !== null ? ((o = a.baseLanes | n), (t.memoizedState = null)) : (o = n),
        ge(lr, ct),
        (ct |= o));
    return (Je(e, t, s, n), t.child);
  }
  function Tc(e, t) {
    var n = t.ref;
    ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
      ((t.flags |= 512), (t.flags |= 2097152));
  }
  function us(e, t, n, o, s) {
    var a = Ye(n) ? En : We.current;
    return (
      (a = Jn(t, a)),
      tr(t, s),
      (n = Zi(e, t, n, o, a, s)),
      (o = es()),
      e !== null && !Ze
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~s),
          Wt(e, t, s))
        : (Se && o && Di(t), (t.flags |= 1), Je(e, t, n, s), t.child)
    );
  }
  function jc(e, t, n, o, s) {
    if (Ye(n)) {
      var a = !0;
      Io(t);
    } else a = !1;
    if ((tr(t, s), t.stateNode === null))
      (tl(e, t), xc(t, n, o), is(t, n, o, s), (o = !0));
    else if (e === null) {
      var f = t.stateNode,
        m = t.memoizedProps;
      f.props = m;
      var v = f.context,
        R = n.contextType;
      typeof R == "object" && R !== null
        ? (R = mt(R))
        : ((R = Ye(n) ? En : We.current), (R = Jn(t, R)));
      var F = n.getDerivedStateFromProps,
        D =
          typeof F == "function" ||
          typeof f.getSnapshotBeforeUpdate == "function";
      (D ||
        (typeof f.UNSAFE_componentWillReceiveProps != "function" &&
          typeof f.componentWillReceiveProps != "function") ||
        ((m !== o || v !== R) && Sc(t, f, o, R)),
        (sn = !1));
      var A = t.memoizedState;
      ((f.state = A),
        bo(t, o, f, s),
        (v = t.memoizedState),
        m !== o || A !== v || Xe.current || sn
          ? (typeof F == "function" && (ls(t, n, F, o), (v = t.memoizedState)),
            (m = sn || wc(t, n, m, o, A, v, R))
              ? (D ||
                  (typeof f.UNSAFE_componentWillMount != "function" &&
                    typeof f.componentWillMount != "function") ||
                  (typeof f.componentWillMount == "function" &&
                    f.componentWillMount(),
                  typeof f.UNSAFE_componentWillMount == "function" &&
                    f.UNSAFE_componentWillMount()),
                typeof f.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof f.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = o),
                (t.memoizedState = v)),
            (f.props = o),
            (f.state = v),
            (f.context = R),
            (o = m))
          : (typeof f.componentDidMount == "function" && (t.flags |= 4194308),
            (o = !1)));
    } else {
      ((f = t.stateNode),
        Ku(e, t),
        (m = t.memoizedProps),
        (R = t.type === t.elementType ? m : Et(t.type, m)),
        (f.props = R),
        (D = t.pendingProps),
        (A = f.context),
        (v = n.contextType),
        typeof v == "object" && v !== null
          ? (v = mt(v))
          : ((v = Ye(n) ? En : We.current), (v = Jn(t, v))));
      var B = n.getDerivedStateFromProps;
      ((F =
        typeof B == "function" ||
        typeof f.getSnapshotBeforeUpdate == "function") ||
        (typeof f.UNSAFE_componentWillReceiveProps != "function" &&
          typeof f.componentWillReceiveProps != "function") ||
        ((m !== D || A !== v) && Sc(t, f, o, v)),
        (sn = !1),
        (A = t.memoizedState),
        (f.state = A),
        bo(t, o, f, s));
      var H = t.memoizedState;
      m !== D || A !== H || Xe.current || sn
        ? (typeof B == "function" && (ls(t, n, B, o), (H = t.memoizedState)),
          (R = sn || wc(t, n, R, o, A, H, v) || !1)
            ? (F ||
                (typeof f.UNSAFE_componentWillUpdate != "function" &&
                  typeof f.componentWillUpdate != "function") ||
                (typeof f.componentWillUpdate == "function" &&
                  f.componentWillUpdate(o, H, v),
                typeof f.UNSAFE_componentWillUpdate == "function" &&
                  f.UNSAFE_componentWillUpdate(o, H, v)),
              typeof f.componentDidUpdate == "function" && (t.flags |= 4),
              typeof f.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof f.componentDidUpdate != "function" ||
                (m === e.memoizedProps && A === e.memoizedState) ||
                (t.flags |= 4),
              typeof f.getSnapshotBeforeUpdate != "function" ||
                (m === e.memoizedProps && A === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = o),
              (t.memoizedState = H)),
          (f.props = o),
          (f.state = H),
          (f.context = v),
          (o = R))
        : (typeof f.componentDidUpdate != "function" ||
            (m === e.memoizedProps && A === e.memoizedState) ||
            (t.flags |= 4),
          typeof f.getSnapshotBeforeUpdate != "function" ||
            (m === e.memoizedProps && A === e.memoizedState) ||
            (t.flags |= 1024),
          (o = !1));
    }
    return cs(e, t, n, o, a, s);
  }
  function cs(e, t, n, o, s, a) {
    Tc(e, t);
    var f = (t.flags & 128) !== 0;
    if (!o && !f) return (s && Iu(t, n, !1), Wt(e, t, a));
    ((o = t.stateNode), (Eh.current = t));
    var m =
      f && typeof n.getDerivedStateFromError != "function" ? null : o.render();
    return (
      (t.flags |= 1),
      e !== null && f
        ? ((t.child = Zn(t, e.child, null, a)), (t.child = Zn(t, null, m, a)))
        : Je(e, t, m, a),
      (t.memoizedState = o.state),
      s && Iu(t, n, !0),
      t.child
    );
  }
  function zc(e) {
    var t = e.stateNode;
    (t.pendingContext
      ? Fu(e, t.pendingContext, t.pendingContext !== t.context)
      : t.context && Fu(e, t.context, !1),
      Qi(e, t.containerInfo));
  }
  function Ac(e, t, n, o, s) {
    return (Yn(), Bi(s), (t.flags |= 256), Je(e, t, n, o), t.child);
  }
  var fs = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ds(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Fc(e, t, n) {
    var o = t.pendingProps,
      s = ke.current,
      a = !1,
      f = (t.flags & 128) !== 0,
      m;
    if (
      ((m = f) ||
        (m = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0),
      m
        ? ((a = !0), (t.flags &= -129))
        : (e === null || e.memoizedState !== null) && (s |= 1),
      ge(ke, s & 1),
      e === null)
    )
      return (
        Mi(t),
        (e = t.memoizedState),
        e !== null && ((e = e.dehydrated), e !== null)
          ? ((t.mode & 1) === 0
              ? (t.lanes = 1)
              : e.data === "$!"
                ? (t.lanes = 8)
                : (t.lanes = 1073741824),
            null)
          : ((f = o.children),
            (e = o.fallback),
            a
              ? ((o = t.mode),
                (a = t.child),
                (f = { mode: "hidden", children: f }),
                (o & 1) === 0 && a !== null
                  ? ((a.childLanes = 0), (a.pendingProps = f))
                  : (a = pl(f, o, 0, null)),
                (e = zn(e, o, n, null)),
                (a.return = t),
                (e.return = t),
                (a.sibling = e),
                (t.child = a),
                (t.child.memoizedState = ds(n)),
                (t.memoizedState = fs),
                e)
              : ps(t, f))
      );
    if (((s = e.memoizedState), s !== null && ((m = s.dehydrated), m !== null)))
      return Ch(e, t, f, o, m, s, n);
    if (a) {
      ((a = o.fallback), (f = t.mode), (s = e.child), (m = s.sibling));
      var v = { mode: "hidden", children: o.children };
      return (
        (f & 1) === 0 && t.child !== s
          ? ((o = t.child),
            (o.childLanes = 0),
            (o.pendingProps = v),
            (t.deletions = null))
          : ((o = hn(s, v)), (o.subtreeFlags = s.subtreeFlags & 14680064)),
        m !== null ? (a = hn(m, a)) : ((a = zn(a, f, n, null)), (a.flags |= 2)),
        (a.return = t),
        (o.return = t),
        (o.sibling = a),
        (t.child = o),
        (o = a),
        (a = t.child),
        (f = e.child.memoizedState),
        (f =
          f === null
            ? ds(n)
            : {
                baseLanes: f.baseLanes | n,
                cachePool: null,
                transitions: f.transitions,
              }),
        (a.memoizedState = f),
        (a.childLanes = e.childLanes & ~n),
        (t.memoizedState = fs),
        o
      );
    }
    return (
      (a = e.child),
      (e = a.sibling),
      (o = hn(a, { mode: "visible", children: o.children })),
      (t.mode & 1) === 0 && (o.lanes = n),
      (o.return = t),
      (o.sibling = null),
      e !== null &&
        ((n = t.deletions),
        n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
      (t.child = o),
      (t.memoizedState = null),
      o
    );
  }
  function ps(e, t) {
    return (
      (t = pl({ mode: "visible", children: t }, e.mode, 0, null)),
      (t.return = e),
      (e.child = t)
    );
  }
  function el(e, t, n, o) {
    return (
      o !== null && Bi(o),
      Zn(t, e.child, null, n),
      (e = ps(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function Ch(e, t, n, o, s, a, f) {
    if (n)
      return t.flags & 256
        ? ((t.flags &= -257), (o = ss(Error(i(422)))), el(e, t, f, o))
        : t.memoizedState !== null
          ? ((t.child = e.child), (t.flags |= 128), null)
          : ((a = o.fallback),
            (s = t.mode),
            (o = pl({ mode: "visible", children: o.children }, s, 0, null)),
            (a = zn(a, s, f, null)),
            (a.flags |= 2),
            (o.return = t),
            (a.return = t),
            (o.sibling = a),
            (t.child = o),
            (t.mode & 1) !== 0 && Zn(t, e.child, null, f),
            (t.child.memoizedState = ds(f)),
            (t.memoizedState = fs),
            a);
    if ((t.mode & 1) === 0) return el(e, t, f, null);
    if (s.data === "$!") {
      if (((o = s.nextSibling && s.nextSibling.dataset), o)) var m = o.dgst;
      return (
        (o = m),
        (a = Error(i(419))),
        (o = ss(a, o, void 0)),
        el(e, t, f, o)
      );
    }
    if (((m = (f & e.childLanes) !== 0), Ze || m)) {
      if (((o = Ie), o !== null)) {
        switch (f & -f) {
          case 4:
            s = 2;
            break;
          case 16:
            s = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            s = 32;
            break;
          case 536870912:
            s = 268435456;
            break;
          default:
            s = 0;
        }
        ((s = (s & (o.suspendedLanes | f)) !== 0 ? 0 : s),
          s !== 0 &&
            s !== a.retryLane &&
            ((a.retryLane = s), Bt(e, s), Rt(o, e, s, -1)));
      }
      return (Os(), (o = ss(Error(i(421)))), el(e, t, f, o));
    }
    return s.data === "$?"
      ? ((t.flags |= 128),
        (t.child = e.child),
        (t = Ih.bind(null, e)),
        (s._reactRetry = t),
        null)
      : ((e = a.treeContext),
        (ut = nn(s.nextSibling)),
        (at = t),
        (Se = !0),
        (kt = null),
        e !== null &&
          ((pt[ht++] = Ut),
          (pt[ht++] = Mt),
          (pt[ht++] = Cn),
          (Ut = e.id),
          (Mt = e.overflow),
          (Cn = t)),
        (t = ps(t, o.children)),
        (t.flags |= 4096),
        t);
  }
  function Dc(e, t, n) {
    e.lanes |= t;
    var o = e.alternate;
    (o !== null && (o.lanes |= t), Hi(e.return, t, n));
  }
  function hs(e, t, n, o, s) {
    var a = e.memoizedState;
    a === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: o,
          tail: n,
          tailMode: s,
        })
      : ((a.isBackwards = t),
        (a.rendering = null),
        (a.renderingStartTime = 0),
        (a.last = o),
        (a.tail = n),
        (a.tailMode = s));
  }
  function Ic(e, t, n) {
    var o = t.pendingProps,
      s = o.revealOrder,
      a = o.tail;
    if ((Je(e, t, o.children, n), (o = ke.current), (o & 2) !== 0))
      ((o = (o & 1) | 2), (t.flags |= 128));
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && Dc(e, n, t);
          else if (e.tag === 19) Dc(e, n, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      o &= 1;
    }
    if ((ge(ke, o), (t.mode & 1) === 0)) t.memoizedState = null;
    else
      switch (s) {
        case "forwards":
          for (n = t.child, s = null; n !== null; )
            ((e = n.alternate),
              e !== null && Qo(e) === null && (s = n),
              (n = n.sibling));
          ((n = s),
            n === null
              ? ((s = t.child), (t.child = null))
              : ((s = n.sibling), (n.sibling = null)),
            hs(t, !1, s, n, a));
          break;
        case "backwards":
          for (n = null, s = t.child, t.child = null; s !== null; ) {
            if (((e = s.alternate), e !== null && Qo(e) === null)) {
              t.child = s;
              break;
            }
            ((e = s.sibling), (s.sibling = n), (n = s), (s = e));
          }
          hs(t, !0, n, null, a);
          break;
        case "together":
          hs(t, !1, null, null, void 0);
          break;
        default:
          t.memoizedState = null;
      }
    return t.child;
  }
  function tl(e, t) {
    (t.mode & 1) === 0 &&
      e !== null &&
      ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
  }
  function Wt(e, t, n) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (On |= t.lanes),
      (n & t.childLanes) === 0)
    )
      return null;
    if (e !== null && t.child !== e.child) throw Error(i(153));
    if (t.child !== null) {
      for (
        e = t.child, n = hn(e, e.pendingProps), t.child = n, n.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (n = n.sibling = hn(e, e.pendingProps)),
          (n.return = t));
      n.sibling = null;
    }
    return t.child;
  }
  function _h(e, t, n) {
    switch (t.tag) {
      case 3:
        (zc(t), Yn());
        break;
      case 5:
        Xu(t);
        break;
      case 1:
        Ye(t.type) && Io(t);
        break;
      case 4:
        Qi(t, t.stateNode.containerInfo);
        break;
      case 10:
        var o = t.type._context,
          s = t.memoizedProps.value;
        (ge(Vo, o._currentValue), (o._currentValue = s));
        break;
      case 13:
        if (((o = t.memoizedState), o !== null))
          return o.dehydrated !== null
            ? (ge(ke, ke.current & 1), (t.flags |= 128), null)
            : (n & t.child.childLanes) !== 0
              ? Fc(e, t, n)
              : (ge(ke, ke.current & 1),
                (e = Wt(e, t, n)),
                e !== null ? e.sibling : null);
        ge(ke, ke.current & 1);
        break;
      case 19:
        if (((o = (n & t.childLanes) !== 0), (e.flags & 128) !== 0)) {
          if (o) return Ic(e, t, n);
          t.flags |= 128;
        }
        if (
          ((s = t.memoizedState),
          s !== null &&
            ((s.rendering = null), (s.tail = null), (s.lastEffect = null)),
          ge(ke, ke.current),
          o)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((t.lanes = 0), Lc(e, t, n));
    }
    return Wt(e, t, n);
  }
  var Uc, ms, Mc, Bc;
  ((Uc = function (e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        ((n.child.return = n), (n = n.child));
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      ((n.sibling.return = n.return), (n = n.sibling));
    }
  }),
    (ms = function () {}),
    (Mc = function (e, t, n, o) {
      var s = e.memoizedProps;
      if (s !== o) {
        ((e = t.stateNode), Pn(jt.current));
        var a = null;
        switch (n) {
          case "input":
            ((s = Hl(e, s)), (o = Hl(e, o)), (a = []));
            break;
          case "select":
            ((s = $({}, s, { value: void 0 })),
              (o = $({}, o, { value: void 0 })),
              (a = []));
            break;
          case "textarea":
            ((s = Ql(e, s)), (o = Ql(e, o)), (a = []));
            break;
          default:
            typeof s.onClick != "function" &&
              typeof o.onClick == "function" &&
              (e.onclick = Ao);
        }
        Jl(n, o);
        var f;
        n = null;
        for (R in s)
          if (!o.hasOwnProperty(R) && s.hasOwnProperty(R) && s[R] != null)
            if (R === "style") {
              var m = s[R];
              for (f in m) m.hasOwnProperty(f) && (n || (n = {}), (n[f] = ""));
            } else
              R !== "dangerouslySetInnerHTML" &&
                R !== "children" &&
                R !== "suppressContentEditableWarning" &&
                R !== "suppressHydrationWarning" &&
                R !== "autoFocus" &&
                (c.hasOwnProperty(R)
                  ? a || (a = [])
                  : (a = a || []).push(R, null));
        for (R in o) {
          var v = o[R];
          if (
            ((m = s != null ? s[R] : void 0),
            o.hasOwnProperty(R) && v !== m && (v != null || m != null))
          )
            if (R === "style")
              if (m) {
                for (f in m)
                  !m.hasOwnProperty(f) ||
                    (v && v.hasOwnProperty(f)) ||
                    (n || (n = {}), (n[f] = ""));
                for (f in v)
                  v.hasOwnProperty(f) &&
                    m[f] !== v[f] &&
                    (n || (n = {}), (n[f] = v[f]));
              } else (n || (a || (a = []), a.push(R, n)), (n = v));
            else
              R === "dangerouslySetInnerHTML"
                ? ((v = v ? v.__html : void 0),
                  (m = m ? m.__html : void 0),
                  v != null && m !== v && (a = a || []).push(R, v))
                : R === "children"
                  ? (typeof v != "string" && typeof v != "number") ||
                    (a = a || []).push(R, "" + v)
                  : R !== "suppressContentEditableWarning" &&
                    R !== "suppressHydrationWarning" &&
                    (c.hasOwnProperty(R)
                      ? (v != null && R === "onScroll" && ve("scroll", e),
                        a || m === v || (a = []))
                      : (a = a || []).push(R, v));
        }
        n && (a = a || []).push("style", n);
        var R = a;
        (t.updateQueue = R) && (t.flags |= 4);
      }
    }),
    (Bc = function (e, t, n, o) {
      n !== o && (t.flags |= 4);
    }));
  function Qr(e, t) {
    if (!Se)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null; )
            (t.alternate !== null && (n = t), (t = t.sibling));
          n === null ? (e.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = e.tail;
          for (var o = null; n !== null; )
            (n.alternate !== null && (o = n), (n = n.sibling));
          o === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (o.sibling = null);
      }
  }
  function He(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      n = 0,
      o = 0;
    if (t)
      for (var s = e.child; s !== null; )
        ((n |= s.lanes | s.childLanes),
          (o |= s.subtreeFlags & 14680064),
          (o |= s.flags & 14680064),
          (s.return = e),
          (s = s.sibling));
    else
      for (s = e.child; s !== null; )
        ((n |= s.lanes | s.childLanes),
          (o |= s.subtreeFlags),
          (o |= s.flags),
          (s.return = e),
          (s = s.sibling));
    return ((e.subtreeFlags |= o), (e.childLanes = n), t);
  }
  function Rh(e, t, n) {
    var o = t.pendingProps;
    switch ((Ii(t), t.tag)) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (He(t), null);
      case 1:
        return (Ye(t.type) && Do(), He(t), null);
      case 3:
        return (
          (o = t.stateNode),
          nr(),
          we(Xe),
          we(We),
          Gi(),
          o.pendingContext &&
            ((o.context = o.pendingContext), (o.pendingContext = null)),
          (e === null || e.child === null) &&
            ($o(t)
              ? (t.flags |= 4)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), kt !== null && (Rs(kt), (kt = null)))),
          ms(e, t),
          He(t),
          null
        );
      case 5:
        Ki(t);
        var s = Pn(Wr.current);
        if (((n = t.type), e !== null && t.stateNode != null))
          (Mc(e, t, n, o, s),
            e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
        else {
          if (!o) {
            if (t.stateNode === null) throw Error(i(166));
            return (He(t), null);
          }
          if (((e = Pn(jt.current)), $o(t))) {
            ((o = t.stateNode), (n = t.type));
            var a = t.memoizedProps;
            switch (((o[Tt] = t), (o[Ir] = a), (e = (t.mode & 1) !== 0), n)) {
              case "dialog":
                (ve("cancel", o), ve("close", o));
                break;
              case "iframe":
              case "object":
              case "embed":
                ve("load", o);
                break;
              case "video":
              case "audio":
                for (s = 0; s < Ar.length; s++) ve(Ar[s], o);
                break;
              case "source":
                ve("error", o);
                break;
              case "img":
              case "image":
              case "link":
                (ve("error", o), ve("load", o));
                break;
              case "details":
                ve("toggle", o);
                break;
              case "input":
                (xa(o, a), ve("invalid", o));
                break;
              case "select":
                ((o._wrapperState = { wasMultiple: !!a.multiple }),
                  ve("invalid", o));
                break;
              case "textarea":
                (Ea(o, a), ve("invalid", o));
            }
            (Jl(n, a), (s = null));
            for (var f in a)
              if (a.hasOwnProperty(f)) {
                var m = a[f];
                f === "children"
                  ? typeof m == "string"
                    ? o.textContent !== m &&
                      (a.suppressHydrationWarning !== !0 &&
                        zo(o.textContent, m, e),
                      (s = ["children", m]))
                    : typeof m == "number" &&
                      o.textContent !== "" + m &&
                      (a.suppressHydrationWarning !== !0 &&
                        zo(o.textContent, m, e),
                      (s = ["children", "" + m]))
                  : c.hasOwnProperty(f) &&
                    m != null &&
                    f === "onScroll" &&
                    ve("scroll", o);
              }
            switch (n) {
              case "input":
                (uo(o), ka(o, a, !0));
                break;
              case "textarea":
                (uo(o), _a(o));
                break;
              case "select":
              case "option":
                break;
              default:
                typeof a.onClick == "function" && (o.onclick = Ao);
            }
            ((o = s), (t.updateQueue = o), o !== null && (t.flags |= 4));
          } else {
            ((f = s.nodeType === 9 ? s : s.ownerDocument),
              e === "http://www.w3.org/1999/xhtml" && (e = Ra(n)),
              e === "http://www.w3.org/1999/xhtml"
                ? n === "script"
                  ? ((e = f.createElement("div")),
                    (e.innerHTML = "<script><\/script>"),
                    (e = e.removeChild(e.firstChild)))
                  : typeof o.is == "string"
                    ? (e = f.createElement(n, { is: o.is }))
                    : ((e = f.createElement(n)),
                      n === "select" &&
                        ((f = e),
                        o.multiple
                          ? (f.multiple = !0)
                          : o.size && (f.size = o.size)))
                : (e = f.createElementNS(e, n)),
              (e[Tt] = t),
              (e[Ir] = o),
              Uc(e, t, !1, !1),
              (t.stateNode = e));
            e: {
              switch (((f = Gl(n, o)), n)) {
                case "dialog":
                  (ve("cancel", e), ve("close", e), (s = o));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  (ve("load", e), (s = o));
                  break;
                case "video":
                case "audio":
                  for (s = 0; s < Ar.length; s++) ve(Ar[s], e);
                  s = o;
                  break;
                case "source":
                  (ve("error", e), (s = o));
                  break;
                case "img":
                case "image":
                case "link":
                  (ve("error", e), ve("load", e), (s = o));
                  break;
                case "details":
                  (ve("toggle", e), (s = o));
                  break;
                case "input":
                  (xa(e, o), (s = Hl(e, o)), ve("invalid", e));
                  break;
                case "option":
                  s = o;
                  break;
                case "select":
                  ((e._wrapperState = { wasMultiple: !!o.multiple }),
                    (s = $({}, o, { value: void 0 })),
                    ve("invalid", e));
                  break;
                case "textarea":
                  (Ea(e, o), (s = Ql(e, o)), ve("invalid", e));
                  break;
                default:
                  s = o;
              }
              (Jl(n, s), (m = s));
              for (a in m)
                if (m.hasOwnProperty(a)) {
                  var v = m[a];
                  a === "style"
                    ? Oa(e, v)
                    : a === "dangerouslySetInnerHTML"
                      ? ((v = v ? v.__html : void 0), v != null && Pa(e, v))
                      : a === "children"
                        ? typeof v == "string"
                          ? (n !== "textarea" || v !== "") && mr(e, v)
                          : typeof v == "number" && mr(e, "" + v)
                        : a !== "suppressContentEditableWarning" &&
                          a !== "suppressHydrationWarning" &&
                          a !== "autoFocus" &&
                          (c.hasOwnProperty(a)
                            ? v != null && a === "onScroll" && ve("scroll", e)
                            : v != null && W(e, a, v, f));
                }
              switch (n) {
                case "input":
                  (uo(e), ka(e, o, !1));
                  break;
                case "textarea":
                  (uo(e), _a(e));
                  break;
                case "option":
                  o.value != null && e.setAttribute("value", "" + fe(o.value));
                  break;
                case "select":
                  ((e.multiple = !!o.multiple),
                    (a = o.value),
                    a != null
                      ? In(e, !!o.multiple, a, !1)
                      : o.defaultValue != null &&
                        In(e, !!o.multiple, o.defaultValue, !0));
                  break;
                default:
                  typeof s.onClick == "function" && (e.onclick = Ao);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  o = !!o.autoFocus;
                  break e;
                case "img":
                  o = !0;
                  break e;
                default:
                  o = !1;
              }
            }
            o && (t.flags |= 4);
          }
          t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
        }
        return (He(t), null);
      case 6:
        if (e && t.stateNode != null) Bc(e, t, e.memoizedProps, o);
        else {
          if (typeof o != "string" && t.stateNode === null) throw Error(i(166));
          if (((n = Pn(Wr.current)), Pn(jt.current), $o(t))) {
            if (
              ((o = t.stateNode),
              (n = t.memoizedProps),
              (o[Tt] = t),
              (a = o.nodeValue !== n) && ((e = at), e !== null))
            )
              switch (e.tag) {
                case 3:
                  zo(o.nodeValue, n, (e.mode & 1) !== 0);
                  break;
                case 5:
                  e.memoizedProps.suppressHydrationWarning !== !0 &&
                    zo(o.nodeValue, n, (e.mode & 1) !== 0);
              }
            a && (t.flags |= 4);
          } else
            ((o = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(o)),
              (o[Tt] = t),
              (t.stateNode = o));
        }
        return (He(t), null);
      case 13:
        if (
          (we(ke),
          (o = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (Se && ut !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0)
            (Vu(), Yn(), (t.flags |= 98560), (a = !1));
          else if (((a = $o(t)), o !== null && o.dehydrated !== null)) {
            if (e === null) {
              if (!a) throw Error(i(318));
              if (
                ((a = t.memoizedState),
                (a = a !== null ? a.dehydrated : null),
                !a)
              )
                throw Error(i(317));
              a[Tt] = t;
            } else
              (Yn(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (He(t), (a = !1));
          } else (kt !== null && (Rs(kt), (kt = null)), (a = !0));
          if (!a) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0
          ? ((t.lanes = n), t)
          : ((o = o !== null),
            o !== (e !== null && e.memoizedState !== null) &&
              o &&
              ((t.child.flags |= 8192),
              (t.mode & 1) !== 0 &&
                (e === null || (ke.current & 1) !== 0
                  ? Fe === 0 && (Fe = 3)
                  : Os())),
            t.updateQueue !== null && (t.flags |= 4),
            He(t),
            null);
      case 4:
        return (
          nr(),
          ms(e, t),
          e === null && Fr(t.stateNode.containerInfo),
          He(t),
          null
        );
      case 10:
        return (Vi(t.type._context), He(t), null);
      case 17:
        return (Ye(t.type) && Do(), He(t), null);
      case 19:
        if ((we(ke), (a = t.memoizedState), a === null)) return (He(t), null);
        if (((o = (t.flags & 128) !== 0), (f = a.rendering), f === null))
          if (o) Qr(a, !1);
          else {
            if (Fe !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((f = Qo(e)), f !== null)) {
                  for (
                    t.flags |= 128,
                      Qr(a, !1),
                      o = f.updateQueue,
                      o !== null && ((t.updateQueue = o), (t.flags |= 4)),
                      t.subtreeFlags = 0,
                      o = n,
                      n = t.child;
                    n !== null;
                  )
                    ((a = n),
                      (e = o),
                      (a.flags &= 14680066),
                      (f = a.alternate),
                      f === null
                        ? ((a.childLanes = 0),
                          (a.lanes = e),
                          (a.child = null),
                          (a.subtreeFlags = 0),
                          (a.memoizedProps = null),
                          (a.memoizedState = null),
                          (a.updateQueue = null),
                          (a.dependencies = null),
                          (a.stateNode = null))
                        : ((a.childLanes = f.childLanes),
                          (a.lanes = f.lanes),
                          (a.child = f.child),
                          (a.subtreeFlags = 0),
                          (a.deletions = null),
                          (a.memoizedProps = f.memoizedProps),
                          (a.memoizedState = f.memoizedState),
                          (a.updateQueue = f.updateQueue),
                          (a.type = f.type),
                          (e = f.dependencies),
                          (a.dependencies =
                            e === null
                              ? null
                              : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext,
                                })),
                      (n = n.sibling));
                  return (ge(ke, (ke.current & 1) | 2), t.child);
                }
                e = e.sibling;
              }
            a.tail !== null &&
              Pe() > ir &&
              ((t.flags |= 128), (o = !0), Qr(a, !1), (t.lanes = 4194304));
          }
        else {
          if (!o)
            if (((e = Qo(f)), e !== null)) {
              if (
                ((t.flags |= 128),
                (o = !0),
                (n = e.updateQueue),
                n !== null && ((t.updateQueue = n), (t.flags |= 4)),
                Qr(a, !0),
                a.tail === null &&
                  a.tailMode === "hidden" &&
                  !f.alternate &&
                  !Se)
              )
                return (He(t), null);
            } else
              2 * Pe() - a.renderingStartTime > ir &&
                n !== 1073741824 &&
                ((t.flags |= 128), (o = !0), Qr(a, !1), (t.lanes = 4194304));
          a.isBackwards
            ? ((f.sibling = t.child), (t.child = f))
            : ((n = a.last),
              n !== null ? (n.sibling = f) : (t.child = f),
              (a.last = f));
        }
        return a.tail !== null
          ? ((t = a.tail),
            (a.rendering = t),
            (a.tail = t.sibling),
            (a.renderingStartTime = Pe()),
            (t.sibling = null),
            (n = ke.current),
            ge(ke, o ? (n & 1) | 2 : n & 1),
            t)
          : (He(t), null);
      case 22:
      case 23:
        return (
          Ns(),
          (o = t.memoizedState !== null),
          e !== null && (e.memoizedState !== null) !== o && (t.flags |= 8192),
          o && (t.mode & 1) !== 0
            ? (ct & 1073741824) !== 0 &&
              (He(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : He(t),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(i(156, t.tag));
  }
  function Ph(e, t) {
    switch ((Ii(t), t.tag)) {
      case 1:
        return (
          Ye(t.type) && Do(),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          nr(),
          we(Xe),
          we(We),
          Gi(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 5:
        return (Ki(t), null);
      case 13:
        if (
          (we(ke), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(i(340));
          Yn();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (we(ke), null);
      case 4:
        return (nr(), null);
      case 10:
        return (Vi(t.type._context), null);
      case 22:
      case 23:
        return (Ns(), null);
      case 24:
        return null;
      default:
        return null;
    }
  }
  var nl = !1,
    qe = !1,
    Nh = typeof WeakSet == "function" ? WeakSet : Set,
    V = null;
  function or(e, t) {
    var n = e.ref;
    if (n !== null)
      if (typeof n == "function")
        try {
          n(null);
        } catch (o) {
          Re(e, t, o);
        }
      else n.current = null;
  }
  function gs(e, t, n) {
    try {
      n();
    } catch (o) {
      Re(e, t, o);
    }
  }
  var $c = !1;
  function Oh(e, t) {
    if (((Ni = ko), (e = wu()), xi(e))) {
      if ("selectionStart" in e)
        var n = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          n = ((n = e.ownerDocument) && n.defaultView) || window;
          var o = n.getSelection && n.getSelection();
          if (o && o.rangeCount !== 0) {
            n = o.anchorNode;
            var s = o.anchorOffset,
              a = o.focusNode;
            o = o.focusOffset;
            try {
              (n.nodeType, a.nodeType);
            } catch {
              n = null;
              break e;
            }
            var f = 0,
              m = -1,
              v = -1,
              R = 0,
              F = 0,
              D = e,
              A = null;
            t: for (;;) {
              for (
                var B;
                D !== n || (s !== 0 && D.nodeType !== 3) || (m = f + s),
                  D !== a || (o !== 0 && D.nodeType !== 3) || (v = f + o),
                  D.nodeType === 3 && (f += D.nodeValue.length),
                  (B = D.firstChild) !== null;
              )
                ((A = D), (D = B));
              for (;;) {
                if (D === e) break t;
                if (
                  (A === n && ++R === s && (m = f),
                  A === a && ++F === o && (v = f),
                  (B = D.nextSibling) !== null)
                )
                  break;
                ((D = A), (A = D.parentNode));
              }
              D = B;
            }
            n = m === -1 || v === -1 ? null : { start: m, end: v };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      Oi = { focusedElem: e, selectionRange: n }, ko = !1, V = t;
      V !== null;
    )
      if (((t = V), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
        ((e.return = t), (V = e));
      else
        for (; V !== null; ) {
          t = V;
          try {
            var H = t.alternate;
            if ((t.flags & 1024) !== 0)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (H !== null) {
                    var q = H.memoizedProps,
                      Ne = H.memoizedState,
                      E = t.stateNode,
                      x = E.getSnapshotBeforeUpdate(
                        t.elementType === t.type ? q : Et(t.type, q),
                        Ne,
                      );
                    E.__reactInternalSnapshotBeforeUpdate = x;
                  }
                  break;
                case 3:
                  var C = t.stateNode.containerInfo;
                  C.nodeType === 1
                    ? (C.textContent = "")
                    : C.nodeType === 9 &&
                      C.documentElement &&
                      C.removeChild(C.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(i(163));
              }
          } catch (I) {
            Re(t, t.return, I);
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (V = e));
            break;
          }
          V = t.return;
        }
    return ((H = $c), ($c = !1), H);
  }
  function Kr(e, t, n) {
    var o = t.updateQueue;
    if (((o = o !== null ? o.lastEffect : null), o !== null)) {
      var s = (o = o.next);
      do {
        if ((s.tag & e) === e) {
          var a = s.destroy;
          ((s.destroy = void 0), a !== void 0 && gs(t, n, a));
        }
        s = s.next;
      } while (s !== o);
    }
  }
  function rl(e, t) {
    if (
      ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
    ) {
      var n = (t = t.next);
      do {
        if ((n.tag & e) === e) {
          var o = n.create;
          n.destroy = o();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function ys(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : (t.current = e);
    }
  }
  function Wc(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), Wc(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 &&
        ((t = e.stateNode),
        t !== null &&
          (delete t[Tt],
          delete t[Ir],
          delete t[zi],
          delete t[fh],
          delete t[dh])),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  function Vc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Hc(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || Vc(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function vs(e, t, n) {
    var o = e.tag;
    if (o === 5 || o === 6)
      ((e = e.stateNode),
        t
          ? n.nodeType === 8
            ? n.parentNode.insertBefore(e, t)
            : n.insertBefore(e, t)
          : (n.nodeType === 8
              ? ((t = n.parentNode), t.insertBefore(e, n))
              : ((t = n), t.appendChild(e)),
            (n = n._reactRootContainer),
            n != null || t.onclick !== null || (t.onclick = Ao)));
    else if (o !== 4 && ((e = e.child), e !== null))
      for (vs(e, t, n), e = e.sibling; e !== null; )
        (vs(e, t, n), (e = e.sibling));
  }
  function ws(e, t, n) {
    var o = e.tag;
    if (o === 5 || o === 6)
      ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
    else if (o !== 4 && ((e = e.child), e !== null))
      for (ws(e, t, n), e = e.sibling; e !== null; )
        (ws(e, t, n), (e = e.sibling));
  }
  var Me = null,
    Ct = !1;
  function un(e, t, n) {
    for (n = n.child; n !== null; ) (qc(e, t, n), (n = n.sibling));
  }
  function qc(e, t, n) {
    if (Lt && typeof Lt.onCommitFiberUnmount == "function")
      try {
        Lt.onCommitFiberUnmount(go, n);
      } catch {}
    switch (n.tag) {
      case 5:
        qe || or(n, t);
      case 6:
        var o = Me,
          s = Ct;
        ((Me = null),
          un(e, t, n),
          (Me = o),
          (Ct = s),
          Me !== null &&
            (Ct
              ? ((e = Me),
                (n = n.stateNode),
                e.nodeType === 8
                  ? e.parentNode.removeChild(n)
                  : e.removeChild(n))
              : Me.removeChild(n.stateNode)));
        break;
      case 18:
        Me !== null &&
          (Ct
            ? ((e = Me),
              (n = n.stateNode),
              e.nodeType === 8
                ? ji(e.parentNode, n)
                : e.nodeType === 1 && ji(e, n),
              Rr(e))
            : ji(Me, n.stateNode));
        break;
      case 4:
        ((o = Me),
          (s = Ct),
          (Me = n.stateNode.containerInfo),
          (Ct = !0),
          un(e, t, n),
          (Me = o),
          (Ct = s));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !qe &&
          ((o = n.updateQueue), o !== null && ((o = o.lastEffect), o !== null))
        ) {
          s = o = o.next;
          do {
            var a = s,
              f = a.destroy;
            ((a = a.tag),
              f !== void 0 && ((a & 2) !== 0 || (a & 4) !== 0) && gs(n, t, f),
              (s = s.next));
          } while (s !== o);
        }
        un(e, t, n);
        break;
      case 1:
        if (
          !qe &&
          (or(n, t),
          (o = n.stateNode),
          typeof o.componentWillUnmount == "function")
        )
          try {
            ((o.props = n.memoizedProps),
              (o.state = n.memoizedState),
              o.componentWillUnmount());
          } catch (m) {
            Re(n, t, m);
          }
        un(e, t, n);
        break;
      case 21:
        un(e, t, n);
        break;
      case 22:
        n.mode & 1
          ? ((qe = (o = qe) || n.memoizedState !== null), un(e, t, n), (qe = o))
          : un(e, t, n);
        break;
      default:
        un(e, t, n);
    }
  }
  function bc(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      (n === null && (n = e.stateNode = new Nh()),
        t.forEach(function (o) {
          var s = Uh.bind(null, e, o);
          n.has(o) || (n.add(o), o.then(s, s));
        }));
    }
  }
  function _t(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var o = 0; o < n.length; o++) {
        var s = n[o];
        try {
          var a = e,
            f = t,
            m = f;
          e: for (; m !== null; ) {
            switch (m.tag) {
              case 5:
                ((Me = m.stateNode), (Ct = !1));
                break e;
              case 3:
                ((Me = m.stateNode.containerInfo), (Ct = !0));
                break e;
              case 4:
                ((Me = m.stateNode.containerInfo), (Ct = !0));
                break e;
            }
            m = m.return;
          }
          if (Me === null) throw Error(i(160));
          (qc(a, f, s), (Me = null), (Ct = !1));
          var v = s.alternate;
          (v !== null && (v.return = null), (s.return = null));
        } catch (R) {
          Re(s, t, R);
        }
      }
    if (t.subtreeFlags & 12854)
      for (t = t.child; t !== null; ) (Qc(t, e), (t = t.sibling));
  }
  function Qc(e, t) {
    var n = e.alternate,
      o = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((_t(t, e), At(e), o & 4)) {
          try {
            (Kr(3, e, e.return), rl(3, e));
          } catch (q) {
            Re(e, e.return, q);
          }
          try {
            Kr(5, e, e.return);
          } catch (q) {
            Re(e, e.return, q);
          }
        }
        break;
      case 1:
        (_t(t, e), At(e), o & 512 && n !== null && or(n, n.return));
        break;
      case 5:
        if (
          (_t(t, e),
          At(e),
          o & 512 && n !== null && or(n, n.return),
          e.flags & 32)
        ) {
          var s = e.stateNode;
          try {
            mr(s, "");
          } catch (q) {
            Re(e, e.return, q);
          }
        }
        if (o & 4 && ((s = e.stateNode), s != null)) {
          var a = e.memoizedProps,
            f = n !== null ? n.memoizedProps : a,
            m = e.type,
            v = e.updateQueue;
          if (((e.updateQueue = null), v !== null))
            try {
              (m === "input" &&
                a.type === "radio" &&
                a.name != null &&
                Sa(s, a),
                Gl(m, f));
              var R = Gl(m, a);
              for (f = 0; f < v.length; f += 2) {
                var F = v[f],
                  D = v[f + 1];
                F === "style"
                  ? Oa(s, D)
                  : F === "dangerouslySetInnerHTML"
                    ? Pa(s, D)
                    : F === "children"
                      ? mr(s, D)
                      : W(s, F, D, R);
              }
              switch (m) {
                case "input":
                  ql(s, a);
                  break;
                case "textarea":
                  Ca(s, a);
                  break;
                case "select":
                  var A = s._wrapperState.wasMultiple;
                  s._wrapperState.wasMultiple = !!a.multiple;
                  var B = a.value;
                  B != null
                    ? In(s, !!a.multiple, B, !1)
                    : A !== !!a.multiple &&
                      (a.defaultValue != null
                        ? In(s, !!a.multiple, a.defaultValue, !0)
                        : In(s, !!a.multiple, a.multiple ? [] : "", !1));
              }
              s[Ir] = a;
            } catch (q) {
              Re(e, e.return, q);
            }
        }
        break;
      case 6:
        if ((_t(t, e), At(e), o & 4)) {
          if (e.stateNode === null) throw Error(i(162));
          ((s = e.stateNode), (a = e.memoizedProps));
          try {
            s.nodeValue = a;
          } catch (q) {
            Re(e, e.return, q);
          }
        }
        break;
      case 3:
        if (
          (_t(t, e), At(e), o & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            Rr(t.containerInfo);
          } catch (q) {
            Re(e, e.return, q);
          }
        break;
      case 4:
        (_t(t, e), At(e));
        break;
      case 13:
        (_t(t, e),
          At(e),
          (s = e.child),
          s.flags & 8192 &&
            ((a = s.memoizedState !== null),
            (s.stateNode.isHidden = a),
            !a ||
              (s.alternate !== null && s.alternate.memoizedState !== null) ||
              (ks = Pe())),
          o & 4 && bc(e));
        break;
      case 22:
        if (
          ((F = n !== null && n.memoizedState !== null),
          e.mode & 1 ? ((qe = (R = qe) || F), _t(t, e), (qe = R)) : _t(t, e),
          At(e),
          o & 8192)
        ) {
          if (
            ((R = e.memoizedState !== null),
            (e.stateNode.isHidden = R) && !F && (e.mode & 1) !== 0)
          )
            for (V = e, F = e.child; F !== null; ) {
              for (D = V = F; V !== null; ) {
                switch (((A = V), (B = A.child), A.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    Kr(4, A, A.return);
                    break;
                  case 1:
                    or(A, A.return);
                    var H = A.stateNode;
                    if (typeof H.componentWillUnmount == "function") {
                      ((o = A), (n = A.return));
                      try {
                        ((t = o),
                          (H.props = t.memoizedProps),
                          (H.state = t.memoizedState),
                          H.componentWillUnmount());
                      } catch (q) {
                        Re(o, n, q);
                      }
                    }
                    break;
                  case 5:
                    or(A, A.return);
                    break;
                  case 22:
                    if (A.memoizedState !== null) {
                      Gc(D);
                      continue;
                    }
                }
                B !== null ? ((B.return = A), (V = B)) : Gc(D);
              }
              F = F.sibling;
            }
          e: for (F = null, D = e; ; ) {
            if (D.tag === 5) {
              if (F === null) {
                F = D;
                try {
                  ((s = D.stateNode),
                    R
                      ? ((a = s.style),
                        typeof a.setProperty == "function"
                          ? a.setProperty("display", "none", "important")
                          : (a.display = "none"))
                      : ((m = D.stateNode),
                        (v = D.memoizedProps.style),
                        (f =
                          v != null && v.hasOwnProperty("display")
                            ? v.display
                            : null),
                        (m.style.display = Na("display", f))));
                } catch (q) {
                  Re(e, e.return, q);
                }
              }
            } else if (D.tag === 6) {
              if (F === null)
                try {
                  D.stateNode.nodeValue = R ? "" : D.memoizedProps;
                } catch (q) {
                  Re(e, e.return, q);
                }
            } else if (
              ((D.tag !== 22 && D.tag !== 23) ||
                D.memoizedState === null ||
                D === e) &&
              D.child !== null
            ) {
              ((D.child.return = D), (D = D.child));
              continue;
            }
            if (D === e) break e;
            for (; D.sibling === null; ) {
              if (D.return === null || D.return === e) break e;
              (F === D && (F = null), (D = D.return));
            }
            (F === D && (F = null),
              (D.sibling.return = D.return),
              (D = D.sibling));
          }
        }
        break;
      case 19:
        (_t(t, e), At(e), o & 4 && bc(e));
        break;
      case 21:
        break;
      default:
        (_t(t, e), At(e));
    }
  }
  function At(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Vc(n)) {
              var o = n;
              break e;
            }
            n = n.return;
          }
          throw Error(i(160));
        }
        switch (o.tag) {
          case 5:
            var s = o.stateNode;
            o.flags & 32 && (mr(s, ""), (o.flags &= -33));
            var a = Hc(e);
            ws(e, a, s);
            break;
          case 3:
          case 4:
            var f = o.stateNode.containerInfo,
              m = Hc(e);
            vs(e, m, f);
            break;
          default:
            throw Error(i(161));
        }
      } catch (v) {
        Re(e, e.return, v);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Lh(e, t, n) {
    ((V = e), Kc(e));
  }
  function Kc(e, t, n) {
    for (var o = (e.mode & 1) !== 0; V !== null; ) {
      var s = V,
        a = s.child;
      if (s.tag === 22 && o) {
        var f = s.memoizedState !== null || nl;
        if (!f) {
          var m = s.alternate,
            v = (m !== null && m.memoizedState !== null) || qe;
          m = nl;
          var R = qe;
          if (((nl = f), (qe = v) && !R))
            for (V = s; V !== null; )
              ((f = V),
                (v = f.child),
                f.tag === 22 && f.memoizedState !== null
                  ? Xc(s)
                  : v !== null
                    ? ((v.return = f), (V = v))
                    : Xc(s));
          for (; a !== null; ) ((V = a), Kc(a), (a = a.sibling));
          ((V = s), (nl = m), (qe = R));
        }
        Jc(e);
      } else
        (s.subtreeFlags & 8772) !== 0 && a !== null
          ? ((a.return = s), (V = a))
          : Jc(e);
    }
  }
  function Jc(e) {
    for (; V !== null; ) {
      var t = V;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                qe || rl(5, t);
                break;
              case 1:
                var o = t.stateNode;
                if (t.flags & 4 && !qe)
                  if (n === null) o.componentDidMount();
                  else {
                    var s =
                      t.elementType === t.type
                        ? n.memoizedProps
                        : Et(t.type, n.memoizedProps);
                    o.componentDidUpdate(
                      s,
                      n.memoizedState,
                      o.__reactInternalSnapshotBeforeUpdate,
                    );
                  }
                var a = t.updateQueue;
                a !== null && Gu(t, a, o);
                break;
              case 3:
                var f = t.updateQueue;
                if (f !== null) {
                  if (((n = null), t.child !== null))
                    switch (t.child.tag) {
                      case 5:
                        n = t.child.stateNode;
                        break;
                      case 1:
                        n = t.child.stateNode;
                    }
                  Gu(t, f, n);
                }
                break;
              case 5:
                var m = t.stateNode;
                if (n === null && t.flags & 4) {
                  n = m;
                  var v = t.memoizedProps;
                  switch (t.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      v.autoFocus && n.focus();
                      break;
                    case "img":
                      v.src && (n.src = v.src);
                  }
                }
                break;
              case 6:
                break;
              case 4:
                break;
              case 12:
                break;
              case 13:
                if (t.memoizedState === null) {
                  var R = t.alternate;
                  if (R !== null) {
                    var F = R.memoizedState;
                    if (F !== null) {
                      var D = F.dehydrated;
                      D !== null && Rr(D);
                    }
                  }
                }
                break;
              case 19:
              case 17:
              case 21:
              case 22:
              case 23:
              case 25:
                break;
              default:
                throw Error(i(163));
            }
          qe || (t.flags & 512 && ys(t));
        } catch (A) {
          Re(t, t.return, A);
        }
      }
      if (t === e) {
        V = null;
        break;
      }
      if (((n = t.sibling), n !== null)) {
        ((n.return = t.return), (V = n));
        break;
      }
      V = t.return;
    }
  }
  function Gc(e) {
    for (; V !== null; ) {
      var t = V;
      if (t === e) {
        V = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        ((n.return = t.return), (V = n));
        break;
      }
      V = t.return;
    }
  }
  function Xc(e) {
    for (; V !== null; ) {
      var t = V;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              rl(4, t);
            } catch (v) {
              Re(t, n, v);
            }
            break;
          case 1:
            var o = t.stateNode;
            if (typeof o.componentDidMount == "function") {
              var s = t.return;
              try {
                o.componentDidMount();
              } catch (v) {
                Re(t, s, v);
              }
            }
            var a = t.return;
            try {
              ys(t);
            } catch (v) {
              Re(t, a, v);
            }
            break;
          case 5:
            var f = t.return;
            try {
              ys(t);
            } catch (v) {
              Re(t, f, v);
            }
        }
      } catch (v) {
        Re(t, t.return, v);
      }
      if (t === e) {
        V = null;
        break;
      }
      var m = t.sibling;
      if (m !== null) {
        ((m.return = t.return), (V = m));
        break;
      }
      V = t.return;
    }
  }
  var Th = Math.ceil,
    ol = Q.ReactCurrentDispatcher,
    xs = Q.ReactCurrentOwner,
    yt = Q.ReactCurrentBatchConfig,
    le = 0,
    Ie = null,
    Te = null,
    Be = 0,
    ct = 0,
    lr = rn(0),
    Fe = 0,
    Jr = null,
    On = 0,
    ll = 0,
    Ss = 0,
    Gr = null,
    et = null,
    ks = 0,
    ir = 1 / 0,
    Vt = null,
    il = !1,
    Es = null,
    cn = null,
    sl = !1,
    fn = null,
    al = 0,
    Xr = 0,
    Cs = null,
    ul = -1,
    cl = 0;
  function Ge() {
    return (le & 6) !== 0 ? Pe() : ul !== -1 ? ul : (ul = Pe());
  }
  function dn(e) {
    return (e.mode & 1) === 0
      ? 1
      : (le & 2) !== 0 && Be !== 0
        ? Be & -Be
        : hh.transition !== null
          ? (cl === 0 && (cl = Ha()), cl)
          : ((e = de),
            e !== 0 ||
              ((e = window.event), (e = e === void 0 ? 16 : Za(e.type))),
            e);
  }
  function Rt(e, t, n, o) {
    if (50 < Xr) throw ((Xr = 0), (Cs = null), Error(i(185)));
    (Sr(e, n, o),
      ((le & 2) === 0 || e !== Ie) &&
        (e === Ie && ((le & 2) === 0 && (ll |= n), Fe === 4 && pn(e, Be)),
        tt(e, o),
        n === 1 &&
          le === 0 &&
          (t.mode & 1) === 0 &&
          ((ir = Pe() + 500), Uo && ln())));
  }
  function tt(e, t) {
    var n = e.callbackNode;
    hp(e, t);
    var o = wo(e, e === Ie ? Be : 0);
    if (o === 0)
      (n !== null && $a(n), (e.callbackNode = null), (e.callbackPriority = 0));
    else if (((t = o & -o), e.callbackPriority !== t)) {
      if ((n != null && $a(n), t === 1))
        (e.tag === 0 ? ph(Zc.bind(null, e)) : Uu(Zc.bind(null, e)),
          uh(function () {
            (le & 6) === 0 && ln();
          }),
          (n = null));
      else {
        switch (qa(o)) {
          case 1:
            n = ri;
            break;
          case 4:
            n = Wa;
            break;
          case 16:
            n = mo;
            break;
          case 536870912:
            n = Va;
            break;
          default:
            n = mo;
        }
        n = af(n, Yc.bind(null, e));
      }
      ((e.callbackPriority = t), (e.callbackNode = n));
    }
  }
  function Yc(e, t) {
    if (((ul = -1), (cl = 0), (le & 6) !== 0)) throw Error(i(327));
    var n = e.callbackNode;
    if (sr() && e.callbackNode !== n) return null;
    var o = wo(e, e === Ie ? Be : 0);
    if (o === 0) return null;
    if ((o & 30) !== 0 || (o & e.expiredLanes) !== 0 || t) t = fl(e, o);
    else {
      t = o;
      var s = le;
      le |= 2;
      var a = tf();
      (Ie !== e || Be !== t) && ((Vt = null), (ir = Pe() + 500), Tn(e, t));
      do
        try {
          Ah();
          break;
        } catch (m) {
          ef(e, m);
        }
      while (!0);
      (Wi(),
        (ol.current = a),
        (le = s),
        Te !== null ? (t = 0) : ((Ie = null), (Be = 0), (t = Fe)));
    }
    if (t !== 0) {
      if (
        (t === 2 && ((s = oi(e)), s !== 0 && ((o = s), (t = _s(e, s)))),
        t === 1)
      )
        throw ((n = Jr), Tn(e, 0), pn(e, o), tt(e, Pe()), n);
      if (t === 6) pn(e, o);
      else {
        if (
          ((s = e.current.alternate),
          (o & 30) === 0 &&
            !jh(s) &&
            ((t = fl(e, o)),
            t === 2 && ((a = oi(e)), a !== 0 && ((o = a), (t = _s(e, a)))),
            t === 1))
        )
          throw ((n = Jr), Tn(e, 0), pn(e, o), tt(e, Pe()), n);
        switch (((e.finishedWork = s), (e.finishedLanes = o), t)) {
          case 0:
          case 1:
            throw Error(i(345));
          case 2:
            jn(e, et, Vt);
            break;
          case 3:
            if (
              (pn(e, o),
              (o & 130023424) === o && ((t = ks + 500 - Pe()), 10 < t))
            ) {
              if (wo(e, 0) !== 0) break;
              if (((s = e.suspendedLanes), (s & o) !== o)) {
                (Ge(), (e.pingedLanes |= e.suspendedLanes & s));
                break;
              }
              e.timeoutHandle = Ti(jn.bind(null, e, et, Vt), t);
              break;
            }
            jn(e, et, Vt);
            break;
          case 4:
            if ((pn(e, o), (o & 4194240) === o)) break;
            for (t = e.eventTimes, s = -1; 0 < o; ) {
              var f = 31 - xt(o);
              ((a = 1 << f), (f = t[f]), f > s && (s = f), (o &= ~a));
            }
            if (
              ((o = s),
              (o = Pe() - o),
              (o =
                (120 > o
                  ? 120
                  : 480 > o
                    ? 480
                    : 1080 > o
                      ? 1080
                      : 1920 > o
                        ? 1920
                        : 3e3 > o
                          ? 3e3
                          : 4320 > o
                            ? 4320
                            : 1960 * Th(o / 1960)) - o),
              10 < o)
            ) {
              e.timeoutHandle = Ti(jn.bind(null, e, et, Vt), o);
              break;
            }
            jn(e, et, Vt);
            break;
          case 5:
            jn(e, et, Vt);
            break;
          default:
            throw Error(i(329));
        }
      }
    }
    return (tt(e, Pe()), e.callbackNode === n ? Yc.bind(null, e) : null);
  }
  function _s(e, t) {
    var n = Gr;
    return (
      e.current.memoizedState.isDehydrated && (Tn(e, t).flags |= 256),
      (e = fl(e, t)),
      e !== 2 && ((t = et), (et = n), t !== null && Rs(t)),
      e
    );
  }
  function Rs(e) {
    et === null ? (et = e) : et.push.apply(et, e);
  }
  function jh(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && ((n = n.stores), n !== null))
          for (var o = 0; o < n.length; o++) {
            var s = n[o],
              a = s.getSnapshot;
            s = s.value;
            try {
              if (!St(a(), s)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
        ((n.return = t), (t = n));
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function pn(e, t) {
    for (
      t &= ~Ss,
        t &= ~ll,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes;
      0 < t;
    ) {
      var n = 31 - xt(t),
        o = 1 << n;
      ((e[n] = -1), (t &= ~o));
    }
  }
  function Zc(e) {
    if ((le & 6) !== 0) throw Error(i(327));
    sr();
    var t = wo(e, 0);
    if ((t & 1) === 0) return (tt(e, Pe()), null);
    var n = fl(e, t);
    if (e.tag !== 0 && n === 2) {
      var o = oi(e);
      o !== 0 && ((t = o), (n = _s(e, o)));
    }
    if (n === 1) throw ((n = Jr), Tn(e, 0), pn(e, t), tt(e, Pe()), n);
    if (n === 6) throw Error(i(345));
    return (
      (e.finishedWork = e.current.alternate),
      (e.finishedLanes = t),
      jn(e, et, Vt),
      tt(e, Pe()),
      null
    );
  }
  function Ps(e, t) {
    var n = le;
    le |= 1;
    try {
      return e(t);
    } finally {
      ((le = n), le === 0 && ((ir = Pe() + 500), Uo && ln()));
    }
  }
  function Ln(e) {
    fn !== null && fn.tag === 0 && (le & 6) === 0 && sr();
    var t = le;
    le |= 1;
    var n = yt.transition,
      o = de;
    try {
      if (((yt.transition = null), (de = 1), e)) return e();
    } finally {
      ((de = o), (yt.transition = n), (le = t), (le & 6) === 0 && ln());
    }
  }
  function Ns() {
    ((ct = lr.current), we(lr));
  }
  function Tn(e, t) {
    ((e.finishedWork = null), (e.finishedLanes = 0));
    var n = e.timeoutHandle;
    if ((n !== -1 && ((e.timeoutHandle = -1), ah(n)), Te !== null))
      for (n = Te.return; n !== null; ) {
        var o = n;
        switch ((Ii(o), o.tag)) {
          case 1:
            ((o = o.type.childContextTypes), o != null && Do());
            break;
          case 3:
            (nr(), we(Xe), we(We), Gi());
            break;
          case 5:
            Ki(o);
            break;
          case 4:
            nr();
            break;
          case 13:
            we(ke);
            break;
          case 19:
            we(ke);
            break;
          case 10:
            Vi(o.type._context);
            break;
          case 22:
          case 23:
            Ns();
        }
        n = n.return;
      }
    if (
      ((Ie = e),
      (Te = e = hn(e.current, null)),
      (Be = ct = t),
      (Fe = 0),
      (Jr = null),
      (Ss = ll = On = 0),
      (et = Gr = null),
      Rn !== null)
    ) {
      for (t = 0; t < Rn.length; t++)
        if (((n = Rn[t]), (o = n.interleaved), o !== null)) {
          n.interleaved = null;
          var s = o.next,
            a = n.pending;
          if (a !== null) {
            var f = a.next;
            ((a.next = s), (o.next = f));
          }
          n.pending = o;
        }
      Rn = null;
    }
    return e;
  }
  function ef(e, t) {
    do {
      var n = Te;
      try {
        if ((Wi(), (Ko.current = Yo), Jo)) {
          for (var o = Ee.memoizedState; o !== null; ) {
            var s = o.queue;
            (s !== null && (s.pending = null), (o = o.next));
          }
          Jo = !1;
        }
        if (
          ((Nn = 0),
          (De = Ae = Ee = null),
          (Vr = !1),
          (Hr = 0),
          (xs.current = null),
          n === null || n.return === null)
        ) {
          ((Fe = 1), (Jr = t), (Te = null));
          break;
        }
        e: {
          var a = e,
            f = n.return,
            m = n,
            v = t;
          if (
            ((t = Be),
            (m.flags |= 32768),
            v !== null && typeof v == "object" && typeof v.then == "function")
          ) {
            var R = v,
              F = m,
              D = F.tag;
            if ((F.mode & 1) === 0 && (D === 0 || D === 11 || D === 15)) {
              var A = F.alternate;
              A
                ? ((F.updateQueue = A.updateQueue),
                  (F.memoizedState = A.memoizedState),
                  (F.lanes = A.lanes))
                : ((F.updateQueue = null), (F.memoizedState = null));
            }
            var B = _c(f);
            if (B !== null) {
              ((B.flags &= -257),
                Rc(B, f, m, a, t),
                B.mode & 1 && Cc(a, R, t),
                (t = B),
                (v = R));
              var H = t.updateQueue;
              if (H === null) {
                var q = new Set();
                (q.add(v), (t.updateQueue = q));
              } else H.add(v);
              break e;
            } else {
              if ((t & 1) === 0) {
                (Cc(a, R, t), Os());
                break e;
              }
              v = Error(i(426));
            }
          } else if (Se && m.mode & 1) {
            var Ne = _c(f);
            if (Ne !== null) {
              ((Ne.flags & 65536) === 0 && (Ne.flags |= 256),
                Rc(Ne, f, m, a, t),
                Bi(rr(v, m)));
              break e;
            }
          }
          ((a = v = rr(v, m)),
            Fe !== 4 && (Fe = 2),
            Gr === null ? (Gr = [a]) : Gr.push(a),
            (a = f));
          do {
            switch (a.tag) {
              case 3:
                ((a.flags |= 65536), (t &= -t), (a.lanes |= t));
                var E = kc(a, v, t);
                Ju(a, E);
                break e;
              case 1:
                m = v;
                var x = a.type,
                  C = a.stateNode;
                if (
                  (a.flags & 128) === 0 &&
                  (typeof x.getDerivedStateFromError == "function" ||
                    (C !== null &&
                      typeof C.componentDidCatch == "function" &&
                      (cn === null || !cn.has(C))))
                ) {
                  ((a.flags |= 65536), (t &= -t), (a.lanes |= t));
                  var I = Ec(a, m, t);
                  Ju(a, I);
                  break e;
                }
            }
            a = a.return;
          } while (a !== null);
        }
        rf(n);
      } catch (b) {
        ((t = b), Te === n && n !== null && (Te = n = n.return));
        continue;
      }
      break;
    } while (!0);
  }
  function tf() {
    var e = ol.current;
    return ((ol.current = Yo), e === null ? Yo : e);
  }
  function Os() {
    ((Fe === 0 || Fe === 3 || Fe === 2) && (Fe = 4),
      Ie === null ||
        ((On & 268435455) === 0 && (ll & 268435455) === 0) ||
        pn(Ie, Be));
  }
  function fl(e, t) {
    var n = le;
    le |= 2;
    var o = tf();
    (Ie !== e || Be !== t) && ((Vt = null), Tn(e, t));
    do
      try {
        zh();
        break;
      } catch (s) {
        ef(e, s);
      }
    while (!0);
    if ((Wi(), (le = n), (ol.current = o), Te !== null)) throw Error(i(261));
    return ((Ie = null), (Be = 0), Fe);
  }
  function zh() {
    for (; Te !== null; ) nf(Te);
  }
  function Ah() {
    for (; Te !== null && !lp(); ) nf(Te);
  }
  function nf(e) {
    var t = sf(e.alternate, e, ct);
    ((e.memoizedProps = e.pendingProps),
      t === null ? rf(e) : (Te = t),
      (xs.current = null));
  }
  function rf(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (((e = t.return), (t.flags & 32768) === 0)) {
        if (((n = Rh(n, t, ct)), n !== null)) {
          Te = n;
          return;
        }
      } else {
        if (((n = Ph(n, t)), n !== null)) {
          ((n.flags &= 32767), (Te = n));
          return;
        }
        if (e !== null)
          ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
        else {
          ((Fe = 6), (Te = null));
          return;
        }
      }
      if (((t = t.sibling), t !== null)) {
        Te = t;
        return;
      }
      Te = t = e;
    } while (t !== null);
    Fe === 0 && (Fe = 5);
  }
  function jn(e, t, n) {
    var o = de,
      s = yt.transition;
    try {
      ((yt.transition = null), (de = 1), Fh(e, t, n, o));
    } finally {
      ((yt.transition = s), (de = o));
    }
    return null;
  }
  function Fh(e, t, n, o) {
    do sr();
    while (fn !== null);
    if ((le & 6) !== 0) throw Error(i(327));
    n = e.finishedWork;
    var s = e.finishedLanes;
    if (n === null) return null;
    if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
      throw Error(i(177));
    ((e.callbackNode = null), (e.callbackPriority = 0));
    var a = n.lanes | n.childLanes;
    if (
      (mp(e, a),
      e === Ie && ((Te = Ie = null), (Be = 0)),
      ((n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0) ||
        sl ||
        ((sl = !0),
        af(mo, function () {
          return (sr(), null);
        })),
      (a = (n.flags & 15990) !== 0),
      (n.subtreeFlags & 15990) !== 0 || a)
    ) {
      ((a = yt.transition), (yt.transition = null));
      var f = de;
      de = 1;
      var m = le;
      ((le |= 4),
        (xs.current = null),
        Oh(e, n),
        Qc(n, e),
        th(Oi),
        (ko = !!Ni),
        (Oi = Ni = null),
        (e.current = n),
        Lh(n),
        ip(),
        (le = m),
        (de = f),
        (yt.transition = a));
    } else e.current = n;
    if (
      (sl && ((sl = !1), (fn = e), (al = s)),
      (a = e.pendingLanes),
      a === 0 && (cn = null),
      up(n.stateNode),
      tt(e, Pe()),
      t !== null)
    )
      for (o = e.onRecoverableError, n = 0; n < t.length; n++)
        ((s = t[n]), o(s.value, { componentStack: s.stack, digest: s.digest }));
    if (il) throw ((il = !1), (e = Es), (Es = null), e);
    return (
      (al & 1) !== 0 && e.tag !== 0 && sr(),
      (a = e.pendingLanes),
      (a & 1) !== 0 ? (e === Cs ? Xr++ : ((Xr = 0), (Cs = e))) : (Xr = 0),
      ln(),
      null
    );
  }
  function sr() {
    if (fn !== null) {
      var e = qa(al),
        t = yt.transition,
        n = de;
      try {
        if (((yt.transition = null), (de = 16 > e ? 16 : e), fn === null))
          var o = !1;
        else {
          if (((e = fn), (fn = null), (al = 0), (le & 6) !== 0))
            throw Error(i(331));
          var s = le;
          for (le |= 4, V = e.current; V !== null; ) {
            var a = V,
              f = a.child;
            if ((V.flags & 16) !== 0) {
              var m = a.deletions;
              if (m !== null) {
                for (var v = 0; v < m.length; v++) {
                  var R = m[v];
                  for (V = R; V !== null; ) {
                    var F = V;
                    switch (F.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Kr(8, F, a);
                    }
                    var D = F.child;
                    if (D !== null) ((D.return = F), (V = D));
                    else
                      for (; V !== null; ) {
                        F = V;
                        var A = F.sibling,
                          B = F.return;
                        if ((Wc(F), F === R)) {
                          V = null;
                          break;
                        }
                        if (A !== null) {
                          ((A.return = B), (V = A));
                          break;
                        }
                        V = B;
                      }
                  }
                }
                var H = a.alternate;
                if (H !== null) {
                  var q = H.child;
                  if (q !== null) {
                    H.child = null;
                    do {
                      var Ne = q.sibling;
                      ((q.sibling = null), (q = Ne));
                    } while (q !== null);
                  }
                }
                V = a;
              }
            }
            if ((a.subtreeFlags & 2064) !== 0 && f !== null)
              ((f.return = a), (V = f));
            else
              e: for (; V !== null; ) {
                if (((a = V), (a.flags & 2048) !== 0))
                  switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Kr(9, a, a.return);
                  }
                var E = a.sibling;
                if (E !== null) {
                  ((E.return = a.return), (V = E));
                  break e;
                }
                V = a.return;
              }
          }
          var x = e.current;
          for (V = x; V !== null; ) {
            f = V;
            var C = f.child;
            if ((f.subtreeFlags & 2064) !== 0 && C !== null)
              ((C.return = f), (V = C));
            else
              e: for (f = x; V !== null; ) {
                if (((m = V), (m.flags & 2048) !== 0))
                  try {
                    switch (m.tag) {
                      case 0:
                      case 11:
                      case 15:
                        rl(9, m);
                    }
                  } catch (b) {
                    Re(m, m.return, b);
                  }
                if (m === f) {
                  V = null;
                  break e;
                }
                var I = m.sibling;
                if (I !== null) {
                  ((I.return = m.return), (V = I));
                  break e;
                }
                V = m.return;
              }
          }
          if (
            ((le = s),
            ln(),
            Lt && typeof Lt.onPostCommitFiberRoot == "function")
          )
            try {
              Lt.onPostCommitFiberRoot(go, e);
            } catch {}
          o = !0;
        }
        return o;
      } finally {
        ((de = n), (yt.transition = t));
      }
    }
    return !1;
  }
  function of(e, t, n) {
    ((t = rr(n, t)),
      (t = kc(e, t, 1)),
      (e = an(e, t, 1)),
      (t = Ge()),
      e !== null && (Sr(e, 1, t), tt(e, t)));
  }
  function Re(e, t, n) {
    if (e.tag === 3) of(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          of(t, e, n);
          break;
        } else if (t.tag === 1) {
          var o = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof o.componentDidCatch == "function" &&
              (cn === null || !cn.has(o)))
          ) {
            ((e = rr(n, e)),
              (e = Ec(t, e, 1)),
              (t = an(t, e, 1)),
              (e = Ge()),
              t !== null && (Sr(t, 1, e), tt(t, e)));
            break;
          }
        }
        t = t.return;
      }
  }
  function Dh(e, t, n) {
    var o = e.pingCache;
    (o !== null && o.delete(t),
      (t = Ge()),
      (e.pingedLanes |= e.suspendedLanes & n),
      Ie === e &&
        (Be & n) === n &&
        (Fe === 4 || (Fe === 3 && (Be & 130023424) === Be && 500 > Pe() - ks)
          ? Tn(e, 0)
          : (Ss |= n)),
      tt(e, t));
  }
  function lf(e, t) {
    t === 0 &&
      ((e.mode & 1) === 0
        ? (t = 1)
        : ((t = vo), (vo <<= 1), (vo & 130023424) === 0 && (vo = 4194304)));
    var n = Ge();
    ((e = Bt(e, t)), e !== null && (Sr(e, t, n), tt(e, n)));
  }
  function Ih(e) {
    var t = e.memoizedState,
      n = 0;
    (t !== null && (n = t.retryLane), lf(e, n));
  }
  function Uh(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var o = e.stateNode,
          s = e.memoizedState;
        s !== null && (n = s.retryLane);
        break;
      case 19:
        o = e.stateNode;
        break;
      default:
        throw Error(i(314));
    }
    (o !== null && o.delete(t), lf(e, n));
  }
  var sf;
  sf = function (e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps || Xe.current) Ze = !0;
      else {
        if ((e.lanes & n) === 0 && (t.flags & 128) === 0)
          return ((Ze = !1), _h(e, t, n));
        Ze = (e.flags & 131072) !== 0;
      }
    else ((Ze = !1), Se && (t.flags & 1048576) !== 0 && Mu(t, Bo, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 2:
        var o = t.type;
        (tl(e, t), (e = t.pendingProps));
        var s = Jn(t, We.current);
        (tr(t, n), (s = Zi(null, t, o, e, s, n)));
        var a = es();
        return (
          (t.flags |= 1),
          typeof s == "object" &&
          s !== null &&
          typeof s.render == "function" &&
          s.$$typeof === void 0
            ? ((t.tag = 1),
              (t.memoizedState = null),
              (t.updateQueue = null),
              Ye(o) ? ((a = !0), Io(t)) : (a = !1),
              (t.memoizedState =
                s.state !== null && s.state !== void 0 ? s.state : null),
              bi(t),
              (s.updater = Zo),
              (t.stateNode = s),
              (s._reactInternals = t),
              is(t, o, e, n),
              (t = cs(null, t, o, !0, a, n)))
            : ((t.tag = 0), Se && a && Di(t), Je(null, t, s, n), (t = t.child)),
          t
        );
      case 16:
        o = t.elementType;
        e: {
          switch (
            (tl(e, t),
            (e = t.pendingProps),
            (s = o._init),
            (o = s(o._payload)),
            (t.type = o),
            (s = t.tag = Bh(o)),
            (e = Et(o, e)),
            s)
          ) {
            case 0:
              t = us(null, t, o, e, n);
              break e;
            case 1:
              t = jc(null, t, o, e, n);
              break e;
            case 11:
              t = Pc(null, t, o, e, n);
              break e;
            case 14:
              t = Nc(null, t, o, Et(o.type, e), n);
              break e;
          }
          throw Error(i(306, o, ""));
        }
        return t;
      case 0:
        return (
          (o = t.type),
          (s = t.pendingProps),
          (s = t.elementType === o ? s : Et(o, s)),
          us(e, t, o, s, n)
        );
      case 1:
        return (
          (o = t.type),
          (s = t.pendingProps),
          (s = t.elementType === o ? s : Et(o, s)),
          jc(e, t, o, s, n)
        );
      case 3:
        e: {
          if ((zc(t), e === null)) throw Error(i(387));
          ((o = t.pendingProps),
            (a = t.memoizedState),
            (s = a.element),
            Ku(e, t),
            bo(t, o, null, n));
          var f = t.memoizedState;
          if (((o = f.element), a.isDehydrated))
            if (
              ((a = {
                element: o,
                isDehydrated: !1,
                cache: f.cache,
                pendingSuspenseBoundaries: f.pendingSuspenseBoundaries,
                transitions: f.transitions,
              }),
              (t.updateQueue.baseState = a),
              (t.memoizedState = a),
              t.flags & 256)
            ) {
              ((s = rr(Error(i(423)), t)), (t = Ac(e, t, o, n, s)));
              break e;
            } else if (o !== s) {
              ((s = rr(Error(i(424)), t)), (t = Ac(e, t, o, n, s)));
              break e;
            } else
              for (
                ut = nn(t.stateNode.containerInfo.firstChild),
                  at = t,
                  Se = !0,
                  kt = null,
                  n = bu(t, null, o, n),
                  t.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
          else {
            if ((Yn(), o === s)) {
              t = Wt(e, t, n);
              break e;
            }
            Je(e, t, o, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return (
          Xu(t),
          e === null && Mi(t),
          (o = t.type),
          (s = t.pendingProps),
          (a = e !== null ? e.memoizedProps : null),
          (f = s.children),
          Li(o, s) ? (f = null) : a !== null && Li(o, a) && (t.flags |= 32),
          Tc(e, t),
          Je(e, t, f, n),
          t.child
        );
      case 6:
        return (e === null && Mi(t), null);
      case 13:
        return Fc(e, t, n);
      case 4:
        return (
          Qi(t, t.stateNode.containerInfo),
          (o = t.pendingProps),
          e === null ? (t.child = Zn(t, null, o, n)) : Je(e, t, o, n),
          t.child
        );
      case 11:
        return (
          (o = t.type),
          (s = t.pendingProps),
          (s = t.elementType === o ? s : Et(o, s)),
          Pc(e, t, o, s, n)
        );
      case 7:
        return (Je(e, t, t.pendingProps, n), t.child);
      case 8:
        return (Je(e, t, t.pendingProps.children, n), t.child);
      case 12:
        return (Je(e, t, t.pendingProps.children, n), t.child);
      case 10:
        e: {
          if (
            ((o = t.type._context),
            (s = t.pendingProps),
            (a = t.memoizedProps),
            (f = s.value),
            ge(Vo, o._currentValue),
            (o._currentValue = f),
            a !== null)
          )
            if (St(a.value, f)) {
              if (a.children === s.children && !Xe.current) {
                t = Wt(e, t, n);
                break e;
              }
            } else
              for (a = t.child, a !== null && (a.return = t); a !== null; ) {
                var m = a.dependencies;
                if (m !== null) {
                  f = a.child;
                  for (var v = m.firstContext; v !== null; ) {
                    if (v.context === o) {
                      if (a.tag === 1) {
                        ((v = $t(-1, n & -n)), (v.tag = 2));
                        var R = a.updateQueue;
                        if (R !== null) {
                          R = R.shared;
                          var F = R.pending;
                          (F === null
                            ? (v.next = v)
                            : ((v.next = F.next), (F.next = v)),
                            (R.pending = v));
                        }
                      }
                      ((a.lanes |= n),
                        (v = a.alternate),
                        v !== null && (v.lanes |= n),
                        Hi(a.return, n, t),
                        (m.lanes |= n));
                      break;
                    }
                    v = v.next;
                  }
                } else if (a.tag === 10) f = a.type === t.type ? null : a.child;
                else if (a.tag === 18) {
                  if (((f = a.return), f === null)) throw Error(i(341));
                  ((f.lanes |= n),
                    (m = f.alternate),
                    m !== null && (m.lanes |= n),
                    Hi(f, n, t),
                    (f = a.sibling));
                } else f = a.child;
                if (f !== null) f.return = a;
                else
                  for (f = a; f !== null; ) {
                    if (f === t) {
                      f = null;
                      break;
                    }
                    if (((a = f.sibling), a !== null)) {
                      ((a.return = f.return), (f = a));
                      break;
                    }
                    f = f.return;
                  }
                a = f;
              }
          (Je(e, t, s.children, n), (t = t.child));
        }
        return t;
      case 9:
        return (
          (s = t.type),
          (o = t.pendingProps.children),
          tr(t, n),
          (s = mt(s)),
          (o = o(s)),
          (t.flags |= 1),
          Je(e, t, o, n),
          t.child
        );
      case 14:
        return (
          (o = t.type),
          (s = Et(o, t.pendingProps)),
          (s = Et(o.type, s)),
          Nc(e, t, o, s, n)
        );
      case 15:
        return Oc(e, t, t.type, t.pendingProps, n);
      case 17:
        return (
          (o = t.type),
          (s = t.pendingProps),
          (s = t.elementType === o ? s : Et(o, s)),
          tl(e, t),
          (t.tag = 1),
          Ye(o) ? ((e = !0), Io(t)) : (e = !1),
          tr(t, n),
          xc(t, o, s),
          is(t, o, s, n),
          cs(null, t, o, !0, e, n)
        );
      case 19:
        return Ic(e, t, n);
      case 22:
        return Lc(e, t, n);
    }
    throw Error(i(156, t.tag));
  };
  function af(e, t) {
    return Ba(e, t);
  }
  function Mh(e, t, n, o) {
    ((this.tag = e),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = o),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function vt(e, t, n, o) {
    return new Mh(e, t, n, o);
  }
  function Ls(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function Bh(e) {
    if (typeof e == "function") return Ls(e) ? 1 : 0;
    if (e != null) {
      if (((e = e.$$typeof), e === Ke)) return 11;
      if (e === lt) return 14;
    }
    return 2;
  }
  function hn(e, t) {
    var n = e.alternate;
    return (
      n === null
        ? ((n = vt(e.tag, t, e.key, e.mode)),
          (n.elementType = e.elementType),
          (n.type = e.type),
          (n.stateNode = e.stateNode),
          (n.alternate = e),
          (e.alternate = n))
        : ((n.pendingProps = t),
          (n.type = e.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = e.flags & 14680064),
      (n.childLanes = e.childLanes),
      (n.lanes = e.lanes),
      (n.child = e.child),
      (n.memoizedProps = e.memoizedProps),
      (n.memoizedState = e.memoizedState),
      (n.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (n.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (n.sibling = e.sibling),
      (n.index = e.index),
      (n.ref = e.ref),
      n
    );
  }
  function dl(e, t, n, o, s, a) {
    var f = 2;
    if (((o = e), typeof e == "function")) Ls(e) && (f = 1);
    else if (typeof e == "string") f = 5;
    else
      e: switch (e) {
        case ue:
          return zn(n.children, s, a, t);
        case Le:
          ((f = 8), (s |= 8));
          break;
        case Qe:
          return (
            (e = vt(12, n, t, s | 2)),
            (e.elementType = Qe),
            (e.lanes = a),
            e
          );
        case je:
          return (
            (e = vt(13, n, t, s)),
            (e.elementType = je),
            (e.lanes = a),
            e
          );
        case ze:
          return (
            (e = vt(19, n, t, s)),
            (e.elementType = ze),
            (e.lanes = a),
            e
          );
        case ye:
          return pl(n, s, a, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case $e:
                f = 10;
                break e;
              case dt:
                f = 9;
                break e;
              case Ke:
                f = 11;
                break e;
              case lt:
                f = 14;
                break e;
              case ce:
                ((f = 16), (o = null));
                break e;
            }
          throw Error(i(130, e == null ? e : typeof e, ""));
      }
    return (
      (t = vt(f, n, t, s)),
      (t.elementType = e),
      (t.type = o),
      (t.lanes = a),
      t
    );
  }
  function zn(e, t, n, o) {
    return ((e = vt(7, e, o, t)), (e.lanes = n), e);
  }
  function pl(e, t, n, o) {
    return (
      (e = vt(22, e, o, t)),
      (e.elementType = ye),
      (e.lanes = n),
      (e.stateNode = { isHidden: !1 }),
      e
    );
  }
  function Ts(e, t, n) {
    return ((e = vt(6, e, null, t)), (e.lanes = n), e);
  }
  function js(e, t, n) {
    return (
      (t = vt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = n),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  function $h(e, t, n, o, s) {
    ((this.tag = t),
      (this.containerInfo = e),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = li(0)),
      (this.expirationTimes = li(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = li(0)),
      (this.identifierPrefix = o),
      (this.onRecoverableError = s),
      (this.mutableSourceEagerHydrationData = null));
  }
  function zs(e, t, n, o, s, a, f, m, v) {
    return (
      (e = new $h(e, t, n, m, v)),
      t === 1 ? ((t = 1), a === !0 && (t |= 8)) : (t = 0),
      (a = vt(3, null, null, t)),
      (e.current = a),
      (a.stateNode = e),
      (a.memoizedState = {
        element: o,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      bi(a),
      e
    );
  }
  function Wh(e, t, n) {
    var o =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: he,
      key: o == null ? null : "" + o,
      children: e,
      containerInfo: t,
      implementation: n,
    };
  }
  function uf(e) {
    if (!e) return on;
    e = e._reactInternals;
    e: {
      if (Sn(e) !== e || e.tag !== 1) throw Error(i(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Ye(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(i(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Ye(n)) return Du(e, n, t);
    }
    return t;
  }
  function cf(e, t, n, o, s, a, f, m, v) {
    return (
      (e = zs(n, o, !0, e, s, a, f, m, v)),
      (e.context = uf(null)),
      (n = e.current),
      (o = Ge()),
      (s = dn(n)),
      (a = $t(o, s)),
      (a.callback = t ?? null),
      an(n, a, s),
      (e.current.lanes = s),
      Sr(e, s, o),
      tt(e, o),
      e
    );
  }
  function hl(e, t, n, o) {
    var s = t.current,
      a = Ge(),
      f = dn(s);
    return (
      (n = uf(n)),
      t.context === null ? (t.context = n) : (t.pendingContext = n),
      (t = $t(a, f)),
      (t.payload = { element: e }),
      (o = o === void 0 ? null : o),
      o !== null && (t.callback = o),
      (e = an(s, t, f)),
      e !== null && (Rt(e, s, f, a), qo(e, s, f)),
      f
    );
  }
  function ml(e) {
    if (((e = e.current), !e.child)) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function ff(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function As(e, t) {
    (ff(e, t), (e = e.alternate) && ff(e, t));
  }
  function Vh() {
    return null;
  }
  var df =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          console.error(e);
        };
  function Fs(e) {
    this._internalRoot = e;
  }
  ((gl.prototype.render = Fs.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(i(409));
      hl(e, t, null, null);
    }),
    (gl.prototype.unmount = Fs.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (Ln(function () {
            hl(null, e, null, null);
          }),
            (t[Dt] = null));
        }
      }));
  function gl(e) {
    this._internalRoot = e;
  }
  gl.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = Ka();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Zt.length && t !== 0 && t < Zt[n].priority; n++);
      (Zt.splice(n, 0, e), n === 0 && Xa(e));
    }
  };
  function Ds(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function yl(e) {
    return !(
      !e ||
      (e.nodeType !== 1 &&
        e.nodeType !== 9 &&
        e.nodeType !== 11 &&
        (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function pf() {}
  function Hh(e, t, n, o, s) {
    if (s) {
      if (typeof o == "function") {
        var a = o;
        o = function () {
          var R = ml(f);
          a.call(R);
        };
      }
      var f = cf(t, o, e, 0, null, !1, !1, "", pf);
      return (
        (e._reactRootContainer = f),
        (e[Dt] = f.current),
        Fr(e.nodeType === 8 ? e.parentNode : e),
        Ln(),
        f
      );
    }
    for (; (s = e.lastChild); ) e.removeChild(s);
    if (typeof o == "function") {
      var m = o;
      o = function () {
        var R = ml(v);
        m.call(R);
      };
    }
    var v = zs(e, 0, !1, null, null, !1, !1, "", pf);
    return (
      (e._reactRootContainer = v),
      (e[Dt] = v.current),
      Fr(e.nodeType === 8 ? e.parentNode : e),
      Ln(function () {
        hl(t, v, n, o);
      }),
      v
    );
  }
  function vl(e, t, n, o, s) {
    var a = n._reactRootContainer;
    if (a) {
      var f = a;
      if (typeof s == "function") {
        var m = s;
        s = function () {
          var v = ml(f);
          m.call(v);
        };
      }
      hl(t, f, e, s);
    } else f = Hh(n, t, e, s, o);
    return ml(f);
  }
  ((ba = function (e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = xr(t.pendingLanes);
          n !== 0 &&
            (ii(t, n | 1),
            tt(t, Pe()),
            (le & 6) === 0 && ((ir = Pe() + 500), ln()));
        }
        break;
      case 13:
        (Ln(function () {
          var o = Bt(e, 1);
          if (o !== null) {
            var s = Ge();
            Rt(o, e, 1, s);
          }
        }),
          As(e, 1));
    }
  }),
    (si = function (e) {
      if (e.tag === 13) {
        var t = Bt(e, 134217728);
        if (t !== null) {
          var n = Ge();
          Rt(t, e, 134217728, n);
        }
        As(e, 134217728);
      }
    }),
    (Qa = function (e) {
      if (e.tag === 13) {
        var t = dn(e),
          n = Bt(e, t);
        if (n !== null) {
          var o = Ge();
          Rt(n, e, t, o);
        }
        As(e, t);
      }
    }),
    (Ka = function () {
      return de;
    }),
    (Ja = function (e, t) {
      var n = de;
      try {
        return ((de = e), t());
      } finally {
        de = n;
      }
    }),
    (Zl = function (e, t, n) {
      switch (t) {
        case "input":
          if ((ql(e, n), (t = n.name), n.type === "radio" && t != null)) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
              ),
                t = 0;
              t < n.length;
              t++
            ) {
              var o = n[t];
              if (o !== e && o.form === e.form) {
                var s = Fo(o);
                if (!s) throw Error(i(90));
                (wa(o), ql(o, s));
              }
            }
          }
          break;
        case "textarea":
          Ca(e, n);
          break;
        case "select":
          ((t = n.value), t != null && In(e, !!n.multiple, t, !1));
      }
    }),
    (za = Ps),
    (Aa = Ln));
  var qh = { usingClientEntryPoint: !1, Events: [Ur, Qn, Fo, Ta, ja, Ps] },
    Yr = {
      findFiberByHostInstance: kn,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    bh = {
      bundleType: Yr.bundleType,
      version: Yr.version,
      rendererPackageName: Yr.rendererPackageName,
      rendererConfig: Yr.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: Q.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (e) {
        return ((e = Ua(e)), e === null ? null : e.stateNode);
      },
      findFiberByHostInstance: Yr.findFiberByHostInstance || Vh,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var wl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!wl.isDisabled && wl.supportsFiber)
      try {
        ((go = wl.inject(bh)), (Lt = wl));
      } catch {}
  }
  return (
    (nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = qh),
    (nt.createPortal = function (e, t) {
      var n =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!Ds(t)) throw Error(i(200));
      return Wh(e, t, null, n);
    }),
    (nt.createRoot = function (e, t) {
      if (!Ds(e)) throw Error(i(299));
      var n = !1,
        o = "",
        s = df;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (n = !0),
          t.identifierPrefix !== void 0 && (o = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (s = t.onRecoverableError)),
        (t = zs(e, 1, !1, null, null, n, !1, o, s)),
        (e[Dt] = t.current),
        Fr(e.nodeType === 8 ? e.parentNode : e),
        new Fs(t)
      );
    }),
    (nt.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(i(188))
          : ((e = Object.keys(e).join(",")), Error(i(268, e)));
      return ((e = Ua(t)), (e = e === null ? null : e.stateNode), e);
    }),
    (nt.flushSync = function (e) {
      return Ln(e);
    }),
    (nt.hydrate = function (e, t, n) {
      if (!yl(t)) throw Error(i(200));
      return vl(null, e, t, !0, n);
    }),
    (nt.hydrateRoot = function (e, t, n) {
      if (!Ds(e)) throw Error(i(405));
      var o = (n != null && n.hydratedSources) || null,
        s = !1,
        a = "",
        f = df;
      if (
        (n != null &&
          (n.unstable_strictMode === !0 && (s = !0),
          n.identifierPrefix !== void 0 && (a = n.identifierPrefix),
          n.onRecoverableError !== void 0 && (f = n.onRecoverableError)),
        (t = cf(t, null, e, 1, n ?? null, s, !1, a, f)),
        (e[Dt] = t.current),
        Fr(e),
        o)
      )
        for (e = 0; e < o.length; e++)
          ((n = o[e]),
            (s = n._getVersion),
            (s = s(n._source)),
            t.mutableSourceEagerHydrationData == null
              ? (t.mutableSourceEagerHydrationData = [n, s])
              : t.mutableSourceEagerHydrationData.push(n, s));
      return new gl(t);
    }),
    (nt.render = function (e, t, n) {
      if (!yl(t)) throw Error(i(200));
      return vl(null, e, t, !1, n);
    }),
    (nt.unmountComponentAtNode = function (e) {
      if (!yl(e)) throw Error(i(40));
      return e._reactRootContainer
        ? (Ln(function () {
            vl(null, null, e, !1, function () {
              ((e._reactRootContainer = null), (e[Dt] = null));
            });
          }),
          !0)
        : !1;
    }),
    (nt.unstable_batchedUpdates = Ps),
    (nt.unstable_renderSubtreeIntoContainer = function (e, t, n, o) {
      if (!yl(n)) throw Error(i(200));
      if (e == null || e._reactInternals === void 0) throw Error(i(38));
      return vl(e, t, n, !1, o);
    }),
    (nt.version = "18.3.1-next-f1338f8080-20240426"),
    nt
  );
}
var Sf;
function rd() {
  if (Sf) return Ms.exports;
  Sf = 1;
  function r() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (l) {
        console.error(l);
      }
  }
  return (r(), (Ms.exports = tm()), Ms.exports);
}
var kf;
function nm() {
  if (kf) return xl;
  kf = 1;
  var r = rd();
  return ((xl.createRoot = r.createRoot), (xl.hydrateRoot = r.hydrateRoot), xl);
}
var rm = nm();
const om = nd(rm);
rd();
/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function to() {
  return (
    (to = Object.assign
      ? Object.assign.bind()
      : function (r) {
          for (var l = 1; l < arguments.length; l++) {
            var i = arguments[l];
            for (var u in i)
              Object.prototype.hasOwnProperty.call(i, u) && (r[u] = i[u]);
          }
          return r;
        }),
    to.apply(this, arguments)
  );
}
var yn;
(function (r) {
  ((r.Pop = "POP"), (r.Push = "PUSH"), (r.Replace = "REPLACE"));
})(yn || (yn = {}));
const Ef = "popstate";
function lm(r) {
  r === void 0 && (r = {});
  function l(u, c) {
    let { pathname: d, search: p, hash: h } = u.location;
    return Ks(
      "",
      { pathname: d, search: p, hash: h },
      (c.state && c.state.usr) || null,
      (c.state && c.state.key) || "default",
    );
  }
  function i(u, c) {
    return typeof c == "string" ? c : Nl(c);
  }
  return sm(l, i, null, r);
}
function _e(r, l) {
  if (r === !1 || r === null || typeof r > "u") throw new Error(l);
}
function sa(r, l) {
  if (!r) {
    typeof console < "u" && console.warn(l);
    try {
      throw new Error(l);
    } catch {}
  }
}
function im() {
  return Math.random().toString(36).substr(2, 8);
}
function Cf(r, l) {
  return { usr: r.state, key: r.key, idx: l };
}
function Ks(r, l, i, u) {
  return (
    i === void 0 && (i = null),
    to(
      { pathname: typeof r == "string" ? r : r.pathname, search: "", hash: "" },
      typeof l == "string" ? cr(l) : l,
      { state: i, key: (l && l.key) || u || im() },
    )
  );
}
function Nl(r) {
  let { pathname: l = "/", search: i = "", hash: u = "" } = r;
  return (
    i && i !== "?" && (l += i.charAt(0) === "?" ? i : "?" + i),
    u && u !== "#" && (l += u.charAt(0) === "#" ? u : "#" + u),
    l
  );
}
function cr(r) {
  let l = {};
  if (r) {
    let i = r.indexOf("#");
    i >= 0 && ((l.hash = r.substr(i)), (r = r.substr(0, i)));
    let u = r.indexOf("?");
    (u >= 0 && ((l.search = r.substr(u)), (r = r.substr(0, u))),
      r && (l.pathname = r));
  }
  return l;
}
function sm(r, l, i, u) {
  u === void 0 && (u = {});
  let { window: c = document.defaultView, v5Compat: d = !1 } = u,
    p = c.history,
    h = yn.Pop,
    g = null,
    y = w();
  y == null && ((y = 0), p.replaceState(to({}, p.state, { idx: y }), ""));
  function w() {
    return (p.state || { idx: null }).idx;
  }
  function S() {
    h = yn.Pop;
    let _ = w(),
      K = _ == null ? null : _ - y;
    ((y = _), g && g({ action: h, location: j.location, delta: K }));
  }
  function L(_, K) {
    h = yn.Push;
    let J = Ks(j.location, _, K);
    y = w() + 1;
    let W = Cf(J, y),
      Q = j.createHref(J);
    try {
      p.pushState(W, "", Q);
    } catch (ie) {
      if (ie instanceof DOMException && ie.name === "DataCloneError") throw ie;
      c.location.assign(Q);
    }
    d && g && g({ action: h, location: j.location, delta: 1 });
  }
  function U(_, K) {
    h = yn.Replace;
    let J = Ks(j.location, _, K);
    y = w();
    let W = Cf(J, y),
      Q = j.createHref(J);
    (p.replaceState(W, "", Q),
      d && g && g({ action: h, location: j.location, delta: 0 }));
  }
  function P(_) {
    let K = c.location.origin !== "null" ? c.location.origin : c.location.href,
      J = typeof _ == "string" ? _ : Nl(_);
    return (
      (J = J.replace(/ $/, "%20")),
      _e(
        K,
        "No window.location.(origin|href) available to create URL for href: " +
          J,
      ),
      new URL(J, K)
    );
  }
  let j = {
    get action() {
      return h;
    },
    get location() {
      return r(c, p);
    },
    listen(_) {
      if (g) throw new Error("A history only accepts one active listener");
      return (
        c.addEventListener(Ef, S),
        (g = _),
        () => {
          (c.removeEventListener(Ef, S), (g = null));
        }
      );
    },
    createHref(_) {
      return l(c, _);
    },
    createURL: P,
    encodeLocation(_) {
      let K = P(_);
      return { pathname: K.pathname, search: K.search, hash: K.hash };
    },
    push: L,
    replace: U,
    go(_) {
      return p.go(_);
    },
  };
  return j;
}
var _f;
(function (r) {
  ((r.data = "data"),
    (r.deferred = "deferred"),
    (r.redirect = "redirect"),
    (r.error = "error"));
})(_f || (_f = {}));
function am(r, l, i) {
  return (i === void 0 && (i = "/"), um(r, l, i));
}
function um(r, l, i, u) {
  let c = typeof l == "string" ? cr(l) : l,
    d = ar(c.pathname || "/", i);
  if (d == null) return null;
  let p = od(r);
  cm(p);
  let h = null;
  for (let g = 0; h == null && g < p.length; ++g) {
    let y = Sm(d);
    h = wm(p[g], y);
  }
  return h;
}
function od(r, l, i, u) {
  (l === void 0 && (l = []),
    i === void 0 && (i = []),
    u === void 0 && (u = ""));
  let c = (d, p, h) => {
    let g = {
      relativePath: h === void 0 ? d.path || "" : h,
      caseSensitive: d.caseSensitive === !0,
      childrenIndex: p,
      route: d,
    };
    g.relativePath.startsWith("/") &&
      (_e(
        g.relativePath.startsWith(u),
        'Absolute route path "' +
          g.relativePath +
          '" nested under path ' +
          ('"' + u + '" is not valid. An absolute child route path ') +
          "must start with the combined path of all its parent routes.",
      ),
      (g.relativePath = g.relativePath.slice(u.length)));
    let y = vn([u, g.relativePath]),
      w = i.concat(g);
    (d.children &&
      d.children.length > 0 &&
      (_e(
        d.index !== !0,
        "Index routes must not have child routes. Please remove " +
          ('all child routes from route path "' + y + '".'),
      ),
      od(d.children, l, w, y)),
      !(d.path == null && !d.index) &&
        l.push({ path: y, score: ym(y, d.index), routesMeta: w }));
  };
  return (
    r.forEach((d, p) => {
      var h;
      if (d.path === "" || !((h = d.path) != null && h.includes("?"))) c(d, p);
      else for (let g of ld(d.path)) c(d, p, g);
    }),
    l
  );
}
function ld(r) {
  let l = r.split("/");
  if (l.length === 0) return [];
  let [i, ...u] = l,
    c = i.endsWith("?"),
    d = i.replace(/\?$/, "");
  if (u.length === 0) return c ? [d, ""] : [d];
  let p = ld(u.join("/")),
    h = [];
  return (
    h.push(...p.map((g) => (g === "" ? d : [d, g].join("/")))),
    c && h.push(...p),
    h.map((g) => (r.startsWith("/") && g === "" ? "/" : g))
  );
}
function cm(r) {
  r.sort((l, i) =>
    l.score !== i.score
      ? i.score - l.score
      : vm(
          l.routesMeta.map((u) => u.childrenIndex),
          i.routesMeta.map((u) => u.childrenIndex),
        ),
  );
}
const fm = /^:[\w-]+$/,
  dm = 3,
  pm = 2,
  hm = 1,
  mm = 10,
  gm = -2,
  Rf = (r) => r === "*";
function ym(r, l) {
  let i = r.split("/"),
    u = i.length;
  return (
    i.some(Rf) && (u += gm),
    l && (u += pm),
    i
      .filter((c) => !Rf(c))
      .reduce((c, d) => c + (fm.test(d) ? dm : d === "" ? hm : mm), u)
  );
}
function vm(r, l) {
  return r.length === l.length && r.slice(0, -1).every((u, c) => u === l[c])
    ? r[r.length - 1] - l[l.length - 1]
    : 0;
}
function wm(r, l, i) {
  let { routesMeta: u } = r,
    c = {},
    d = "/",
    p = [];
  for (let h = 0; h < u.length; ++h) {
    let g = u[h],
      y = h === u.length - 1,
      w = d === "/" ? l : l.slice(d.length) || "/",
      S = Js(
        { path: g.relativePath, caseSensitive: g.caseSensitive, end: y },
        w,
      ),
      L = g.route;
    if (!S) return null;
    (Object.assign(c, S.params),
      p.push({
        params: c,
        pathname: vn([d, S.pathname]),
        pathnameBase: Rm(vn([d, S.pathnameBase])),
        route: L,
      }),
      S.pathnameBase !== "/" && (d = vn([d, S.pathnameBase])));
  }
  return p;
}
function Js(r, l) {
  typeof r == "string" && (r = { path: r, caseSensitive: !1, end: !0 });
  let [i, u] = xm(r.path, r.caseSensitive, r.end),
    c = l.match(i);
  if (!c) return null;
  let d = c[0],
    p = d.replace(/(.)\/+$/, "$1"),
    h = c.slice(1);
  return {
    params: u.reduce((y, w, S) => {
      let { paramName: L, isOptional: U } = w;
      if (L === "*") {
        let j = h[S] || "";
        p = d.slice(0, d.length - j.length).replace(/(.)\/+$/, "$1");
      }
      const P = h[S];
      return (
        U && !P ? (y[L] = void 0) : (y[L] = (P || "").replace(/%2F/g, "/")),
        y
      );
    }, {}),
    pathname: d,
    pathnameBase: p,
    pattern: r,
  };
}
function xm(r, l, i) {
  (l === void 0 && (l = !1),
    i === void 0 && (i = !0),
    sa(
      r === "*" || !r.endsWith("*") || r.endsWith("/*"),
      'Route path "' +
        r +
        '" will be treated as if it were ' +
        ('"' + r.replace(/\*$/, "/*") + '" because the `*` character must ') +
        "always follow a `/` in the pattern. To get rid of this warning, " +
        ('please change the route path to "' + r.replace(/\*$/, "/*") + '".'),
    ));
  let u = [],
    c =
      "^" +
      r
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (p, h, g) => (
            u.push({ paramName: h, isOptional: g != null }),
            g ? "/?([^\\/]+)?" : "/([^\\/]+)"
          ),
        );
  return (
    r.endsWith("*")
      ? (u.push({ paramName: "*" }),
        (c += r === "*" || r === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : i
        ? (c += "\\/*$")
        : r !== "" && r !== "/" && (c += "(?:(?=\\/|$))"),
    [new RegExp(c, l ? void 0 : "i"), u]
  );
}
function Sm(r) {
  try {
    return r
      .split("/")
      .map((l) => decodeURIComponent(l).replace(/\//g, "%2F"))
      .join("/");
  } catch (l) {
    return (
      sa(
        !1,
        'The URL path "' +
          r +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ("encoding (" + l + ")."),
      ),
      r
    );
  }
}
function ar(r, l) {
  if (l === "/") return r;
  if (!r.toLowerCase().startsWith(l.toLowerCase())) return null;
  let i = l.endsWith("/") ? l.length - 1 : l.length,
    u = r.charAt(i);
  return u && u !== "/" ? null : r.slice(i) || "/";
}
const km = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Em = (r) => km.test(r);
function Cm(r, l) {
  l === void 0 && (l = "/");
  let {
      pathname: i,
      search: u = "",
      hash: c = "",
    } = typeof r == "string" ? cr(r) : r,
    d;
  if (i)
    if (Em(i)) d = i;
    else {
      if (i.includes("//")) {
        let p = i;
        ((i = i.replace(/\/\/+/g, "/")),
          sa(
            !1,
            "Pathnames cannot have embedded double slashes - normalizing " +
              (p + " -> " + i),
          ));
      }
      i.startsWith("/") ? (d = Pf(i.substring(1), "/")) : (d = Pf(i, l));
    }
  else d = l;
  return { pathname: d, search: Pm(u), hash: Nm(c) };
}
function Pf(r, l) {
  let i = l.replace(/\/+$/, "").split("/");
  return (
    r.split("/").forEach((c) => {
      c === ".." ? i.length > 1 && i.pop() : c !== "." && i.push(c);
    }),
    i.length > 1 ? i.join("/") : "/"
  );
}
function Ws(r, l, i, u) {
  return (
    "Cannot include a '" +
    r +
    "' character in a manually specified " +
    ("`to." +
      l +
      "` field [" +
      JSON.stringify(u) +
      "].  Please separate it out to the ") +
    ("`to." + i + "` field. Alternatively you may provide the full path as ") +
    'a string in <Link to="..."> and the router will parse it for you.'
  );
}
function _m(r) {
  return r.filter(
    (l, i) => i === 0 || (l.route.path && l.route.path.length > 0),
  );
}
function aa(r, l) {
  let i = _m(r);
  return l
    ? i.map((u, c) => (c === i.length - 1 ? u.pathname : u.pathnameBase))
    : i.map((u) => u.pathnameBase);
}
function ua(r, l, i, u) {
  u === void 0 && (u = !1);
  let c;
  typeof r == "string"
    ? (c = cr(r))
    : ((c = to({}, r)),
      _e(
        !c.pathname || !c.pathname.includes("?"),
        Ws("?", "pathname", "search", c),
      ),
      _e(
        !c.pathname || !c.pathname.includes("#"),
        Ws("#", "pathname", "hash", c),
      ),
      _e(!c.search || !c.search.includes("#"), Ws("#", "search", "hash", c)));
  let d = r === "" || c.pathname === "",
    p = d ? "/" : c.pathname,
    h;
  if (p == null) h = i;
  else {
    let S = l.length - 1;
    if (!u && p.startsWith("..")) {
      let L = p.split("/");
      for (; L[0] === ".."; ) (L.shift(), (S -= 1));
      c.pathname = L.join("/");
    }
    h = S >= 0 ? l[S] : "/";
  }
  let g = Cm(c, h),
    y = p && p !== "/" && p.endsWith("/"),
    w = (d || p === ".") && i.endsWith("/");
  return (!g.pathname.endsWith("/") && (y || w) && (g.pathname += "/"), g);
}
const vn = (r) => r.join("/").replace(/\/\/+/g, "/"),
  Rm = (r) => r.replace(/\/+$/, "").replace(/^\/*/, "/"),
  Pm = (r) => (!r || r === "?" ? "" : r.startsWith("?") ? r : "?" + r),
  Nm = (r) => (!r || r === "#" ? "" : r.startsWith("#") ? r : "#" + r);
function Om(r) {
  return (
    r != null &&
    typeof r.status == "number" &&
    typeof r.statusText == "string" &&
    typeof r.internal == "boolean" &&
    "data" in r
  );
}
const id = ["post", "put", "patch", "delete"];
new Set(id);
const Lm = ["get", ...id];
new Set(Lm);
/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function no() {
  return (
    (no = Object.assign
      ? Object.assign.bind()
      : function (r) {
          for (var l = 1; l < arguments.length; l++) {
            var i = arguments[l];
            for (var u in i)
              Object.prototype.hasOwnProperty.call(i, u) && (r[u] = i[u]);
          }
          return r;
        }),
    no.apply(this, arguments)
  );
}
const Al = O.createContext(null),
  sd = O.createContext(null),
  Kt = O.createContext(null),
  Fl = O.createContext(null),
  Jt = O.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  ad = O.createContext(null);
function Tm(r, l) {
  let { relative: i } = l === void 0 ? {} : l;
  fr() || _e(!1);
  let { basename: u, navigator: c } = O.useContext(Kt),
    { hash: d, pathname: p, search: h } = Dl(r, { relative: i }),
    g = p;
  return (
    u !== "/" && (g = p === "/" ? u : vn([u, p])),
    c.createHref({ pathname: g, search: h, hash: d })
  );
}
function fr() {
  return O.useContext(Fl) != null;
}
function wn() {
  return (fr() || _e(!1), O.useContext(Fl).location);
}
function ud(r) {
  O.useContext(Kt).static || O.useLayoutEffect(r);
}
function ca() {
  let { isDataRoute: r } = O.useContext(Jt);
  return r ? Hm() : jm();
}
function jm() {
  fr() || _e(!1);
  let r = O.useContext(Al),
    { basename: l, future: i, navigator: u } = O.useContext(Kt),
    { matches: c } = O.useContext(Jt),
    { pathname: d } = wn(),
    p = JSON.stringify(aa(c, i.v7_relativeSplatPath)),
    h = O.useRef(!1);
  return (
    ud(() => {
      h.current = !0;
    }),
    O.useCallback(
      function (y, w) {
        if ((w === void 0 && (w = {}), !h.current)) return;
        if (typeof y == "number") {
          u.go(y);
          return;
        }
        let S = ua(y, JSON.parse(p), d, w.relative === "path");
        (r == null &&
          l !== "/" &&
          (S.pathname = S.pathname === "/" ? l : vn([l, S.pathname])),
          (w.replace ? u.replace : u.push)(S, w.state, w));
      },
      [l, u, p, d, r],
    )
  );
}
function gv() {
  let { matches: r } = O.useContext(Jt),
    l = r[r.length - 1];
  return l ? l.params : {};
}
function Dl(r, l) {
  let { relative: i } = l === void 0 ? {} : l,
    { future: u } = O.useContext(Kt),
    { matches: c } = O.useContext(Jt),
    { pathname: d } = wn(),
    p = JSON.stringify(aa(c, u.v7_relativeSplatPath));
  return O.useMemo(() => ua(r, JSON.parse(p), d, i === "path"), [r, p, d, i]);
}
function zm(r, l) {
  return Am(r, l);
}
function Am(r, l, i, u) {
  fr() || _e(!1);
  let { navigator: c } = O.useContext(Kt),
    { matches: d } = O.useContext(Jt),
    p = d[d.length - 1],
    h = p ? p.params : {};
  p && p.pathname;
  let g = p ? p.pathnameBase : "/";
  p && p.route;
  let y = wn(),
    w;
  if (l) {
    var S;
    let _ = typeof l == "string" ? cr(l) : l;
    (g === "/" || ((S = _.pathname) != null && S.startsWith(g)) || _e(!1),
      (w = _));
  } else w = y;
  let L = w.pathname || "/",
    U = L;
  if (g !== "/") {
    let _ = g.replace(/^\//, "").split("/");
    U = "/" + L.replace(/^\//, "").split("/").slice(_.length).join("/");
  }
  let P = am(r, { pathname: U }),
    j = Mm(
      P &&
        P.map((_) =>
          Object.assign({}, _, {
            params: Object.assign({}, h, _.params),
            pathname: vn([
              g,
              c.encodeLocation
                ? c.encodeLocation(_.pathname).pathname
                : _.pathname,
            ]),
            pathnameBase:
              _.pathnameBase === "/"
                ? g
                : vn([
                    g,
                    c.encodeLocation
                      ? c.encodeLocation(_.pathnameBase).pathname
                      : _.pathnameBase,
                  ]),
          }),
        ),
      d,
      i,
      u,
    );
  return l && j
    ? O.createElement(
        Fl.Provider,
        {
          value: {
            location: no(
              {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
              },
              w,
            ),
            navigationType: yn.Pop,
          },
        },
        j,
      )
    : j;
}
function Fm() {
  let r = Vm(),
    l = Om(r)
      ? r.status + " " + r.statusText
      : r instanceof Error
        ? r.message
        : JSON.stringify(r),
    i = r instanceof Error ? r.stack : null,
    c = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
  return O.createElement(
    O.Fragment,
    null,
    O.createElement("h2", null, "Unexpected Application Error!"),
    O.createElement("h3", { style: { fontStyle: "italic" } }, l),
    i ? O.createElement("pre", { style: c }, i) : null,
    null,
  );
}
const Dm = O.createElement(Fm, null);
class Im extends O.Component {
  constructor(l) {
    (super(l),
      (this.state = {
        location: l.location,
        revalidation: l.revalidation,
        error: l.error,
      }));
  }
  static getDerivedStateFromError(l) {
    return { error: l };
  }
  static getDerivedStateFromProps(l, i) {
    return i.location !== l.location ||
      (i.revalidation !== "idle" && l.revalidation === "idle")
      ? { error: l.error, location: l.location, revalidation: l.revalidation }
      : {
          error: l.error !== void 0 ? l.error : i.error,
          location: i.location,
          revalidation: l.revalidation || i.revalidation,
        };
  }
  componentDidCatch(l, i) {
    console.error(
      "React Router caught the following error during render",
      l,
      i,
    );
  }
  render() {
    return this.state.error !== void 0
      ? O.createElement(
          Jt.Provider,
          { value: this.props.routeContext },
          O.createElement(ad.Provider, {
            value: this.state.error,
            children: this.props.component,
          }),
        )
      : this.props.children;
  }
}
function Um(r) {
  let { routeContext: l, match: i, children: u } = r,
    c = O.useContext(Al);
  return (
    c &&
      c.static &&
      c.staticContext &&
      (i.route.errorElement || i.route.ErrorBoundary) &&
      (c.staticContext._deepestRenderedBoundaryId = i.route.id),
    O.createElement(Jt.Provider, { value: l }, u)
  );
}
function Mm(r, l, i, u) {
  var c;
  if (
    (l === void 0 && (l = []),
    i === void 0 && (i = null),
    u === void 0 && (u = null),
    r == null)
  ) {
    var d;
    if (!i) return null;
    if (i.errors) r = i.matches;
    else if (
      (d = u) != null &&
      d.v7_partialHydration &&
      l.length === 0 &&
      !i.initialized &&
      i.matches.length > 0
    )
      r = i.matches;
    else return null;
  }
  let p = r,
    h = (c = i) == null ? void 0 : c.errors;
  if (h != null) {
    let w = p.findIndex(
      (S) => S.route.id && (h == null ? void 0 : h[S.route.id]) !== void 0,
    );
    (w >= 0 || _e(!1), (p = p.slice(0, Math.min(p.length, w + 1))));
  }
  let g = !1,
    y = -1;
  if (i && u && u.v7_partialHydration)
    for (let w = 0; w < p.length; w++) {
      let S = p[w];
      if (
        ((S.route.HydrateFallback || S.route.hydrateFallbackElement) && (y = w),
        S.route.id)
      ) {
        let { loaderData: L, errors: U } = i,
          P =
            S.route.loader &&
            L[S.route.id] === void 0 &&
            (!U || U[S.route.id] === void 0);
        if (S.route.lazy || P) {
          ((g = !0), y >= 0 ? (p = p.slice(0, y + 1)) : (p = [p[0]]));
          break;
        }
      }
    }
  return p.reduceRight((w, S, L) => {
    let U,
      P = !1,
      j = null,
      _ = null;
    i &&
      ((U = h && S.route.id ? h[S.route.id] : void 0),
      (j = S.route.errorElement || Dm),
      g &&
        (y < 0 && L === 0
          ? (qm("route-fallback"), (P = !0), (_ = null))
          : y === L &&
            ((P = !0), (_ = S.route.hydrateFallbackElement || null))));
    let K = l.concat(p.slice(0, L + 1)),
      J = () => {
        let W;
        return (
          U
            ? (W = j)
            : P
              ? (W = _)
              : S.route.Component
                ? (W = O.createElement(S.route.Component, null))
                : S.route.element
                  ? (W = S.route.element)
                  : (W = w),
          O.createElement(Um, {
            match: S,
            routeContext: { outlet: w, matches: K, isDataRoute: i != null },
            children: W,
          })
        );
      };
    return i && (S.route.ErrorBoundary || S.route.errorElement || L === 0)
      ? O.createElement(Im, {
          location: i.location,
          revalidation: i.revalidation,
          component: j,
          error: U,
          children: J(),
          routeContext: { outlet: null, matches: K, isDataRoute: !0 },
        })
      : J();
  }, null);
}
var cd = (function (r) {
    return (
      (r.UseBlocker = "useBlocker"),
      (r.UseRevalidator = "useRevalidator"),
      (r.UseNavigateStable = "useNavigate"),
      r
    );
  })(cd || {}),
  fd = (function (r) {
    return (
      (r.UseBlocker = "useBlocker"),
      (r.UseLoaderData = "useLoaderData"),
      (r.UseActionData = "useActionData"),
      (r.UseRouteError = "useRouteError"),
      (r.UseNavigation = "useNavigation"),
      (r.UseRouteLoaderData = "useRouteLoaderData"),
      (r.UseMatches = "useMatches"),
      (r.UseRevalidator = "useRevalidator"),
      (r.UseNavigateStable = "useNavigate"),
      (r.UseRouteId = "useRouteId"),
      r
    );
  })(fd || {});
function Bm(r) {
  let l = O.useContext(Al);
  return (l || _e(!1), l);
}
function $m(r) {
  let l = O.useContext(sd);
  return (l || _e(!1), l);
}
function Wm(r) {
  let l = O.useContext(Jt);
  return (l || _e(!1), l);
}
function dd(r) {
  let l = Wm(),
    i = l.matches[l.matches.length - 1];
  return (i.route.id || _e(!1), i.route.id);
}
function Vm() {
  var r;
  let l = O.useContext(ad),
    i = $m(),
    u = dd();
  return l !== void 0 ? l : (r = i.errors) == null ? void 0 : r[u];
}
function Hm() {
  let { router: r } = Bm(cd.UseNavigateStable),
    l = dd(fd.UseNavigateStable),
    i = O.useRef(!1);
  return (
    ud(() => {
      i.current = !0;
    }),
    O.useCallback(
      function (c, d) {
        (d === void 0 && (d = {}),
          i.current &&
            (typeof c == "number"
              ? r.navigate(c)
              : r.navigate(c, no({ fromRouteId: l }, d))));
      },
      [r, l],
    )
  );
}
const Nf = {};
function qm(r, l, i) {
  Nf[r] || (Nf[r] = !0);
}
function bm(r, l) {
  (r == null || r.v7_startTransition, r == null || r.v7_relativeSplatPath);
}
function Gs(r) {
  let { to: l, replace: i, state: u, relative: c } = r;
  fr() || _e(!1);
  let { future: d, static: p } = O.useContext(Kt),
    { matches: h } = O.useContext(Jt),
    { pathname: g } = wn(),
    y = ca(),
    w = ua(l, aa(h, d.v7_relativeSplatPath), g, c === "path"),
    S = JSON.stringify(w);
  return (
    O.useEffect(
      () => y(JSON.parse(S), { replace: i, state: u, relative: c }),
      [y, S, c, i, u],
    ),
    null
  );
}
function ft(r) {
  _e(!1);
}
function Qm(r) {
  let {
    basename: l = "/",
    children: i = null,
    location: u,
    navigationType: c = yn.Pop,
    navigator: d,
    static: p = !1,
    future: h,
  } = r;
  fr() && _e(!1);
  let g = l.replace(/^\/*/, "/"),
    y = O.useMemo(
      () => ({
        basename: g,
        navigator: d,
        static: p,
        future: no({ v7_relativeSplatPath: !1 }, h),
      }),
      [g, h, d, p],
    );
  typeof u == "string" && (u = cr(u));
  let {
      pathname: w = "/",
      search: S = "",
      hash: L = "",
      state: U = null,
      key: P = "default",
    } = u,
    j = O.useMemo(() => {
      let _ = ar(w, g);
      return _ == null
        ? null
        : {
            location: { pathname: _, search: S, hash: L, state: U, key: P },
            navigationType: c,
          };
    }, [g, w, S, L, U, P, c]);
  return j == null
    ? null
    : O.createElement(
        Kt.Provider,
        { value: y },
        O.createElement(Fl.Provider, { children: i, value: j }),
      );
}
function Km(r) {
  let { children: l, location: i } = r;
  return zm(Xs(l), i);
}
new Promise(() => {});
function Xs(r, l) {
  l === void 0 && (l = []);
  let i = [];
  return (
    O.Children.forEach(r, (u, c) => {
      if (!O.isValidElement(u)) return;
      let d = [...l, c];
      if (u.type === O.Fragment) {
        i.push.apply(i, Xs(u.props.children, d));
        return;
      }
      (u.type !== ft && _e(!1), !u.props.index || !u.props.children || _e(!1));
      let p = {
        id: u.props.id || d.join("-"),
        caseSensitive: u.props.caseSensitive,
        element: u.props.element,
        Component: u.props.Component,
        index: u.props.index,
        path: u.props.path,
        loader: u.props.loader,
        action: u.props.action,
        errorElement: u.props.errorElement,
        ErrorBoundary: u.props.ErrorBoundary,
        hasErrorBoundary:
          u.props.ErrorBoundary != null || u.props.errorElement != null,
        shouldRevalidate: u.props.shouldRevalidate,
        handle: u.props.handle,
        lazy: u.props.lazy,
      };
      (u.props.children && (p.children = Xs(u.props.children, d)), i.push(p));
    }),
    i
  );
}
/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Ol() {
  return (
    (Ol = Object.assign
      ? Object.assign.bind()
      : function (r) {
          for (var l = 1; l < arguments.length; l++) {
            var i = arguments[l];
            for (var u in i)
              Object.prototype.hasOwnProperty.call(i, u) && (r[u] = i[u]);
          }
          return r;
        }),
    Ol.apply(this, arguments)
  );
}
function pd(r, l) {
  if (r == null) return {};
  var i = {},
    u = Object.keys(r),
    c,
    d;
  for (d = 0; d < u.length; d++)
    ((c = u[d]), !(l.indexOf(c) >= 0) && (i[c] = r[c]));
  return i;
}
function Jm(r) {
  return !!(r.metaKey || r.altKey || r.ctrlKey || r.shiftKey);
}
function Gm(r, l) {
  return r.button === 0 && (!l || l === "_self") && !Jm(r);
}
function Ys(r) {
  return (
    r === void 0 && (r = ""),
    new URLSearchParams(
      typeof r == "string" || Array.isArray(r) || r instanceof URLSearchParams
        ? r
        : Object.keys(r).reduce((l, i) => {
            let u = r[i];
            return l.concat(Array.isArray(u) ? u.map((c) => [i, c]) : [[i, u]]);
          }, []),
    )
  );
}
function Xm(r, l) {
  let i = Ys(r);
  return (
    l &&
      l.forEach((u, c) => {
        i.has(c) ||
          l.getAll(c).forEach((d) => {
            i.append(c, d);
          });
      }),
    i
  );
}
const Ym = [
    "onClick",
    "relative",
    "reloadDocument",
    "replace",
    "state",
    "target",
    "to",
    "preventScrollReset",
    "viewTransition",
  ],
  Zm = [
    "aria-current",
    "caseSensitive",
    "className",
    "end",
    "style",
    "to",
    "viewTransition",
    "children",
  ],
  e0 = "6";
try {
  window.__reactRouterVersion = e0;
} catch {}
const t0 = O.createContext({ isTransitioning: !1 }),
  n0 = "startTransition",
  Of = Yh[n0];
function r0(r) {
  let { basename: l, children: i, future: u, window: c } = r,
    d = O.useRef();
  d.current == null && (d.current = lm({ window: c, v5Compat: !0 }));
  let p = d.current,
    [h, g] = O.useState({ action: p.action, location: p.location }),
    { v7_startTransition: y } = u || {},
    w = O.useCallback(
      (S) => {
        y && Of ? Of(() => g(S)) : g(S);
      },
      [g, y],
    );
  return (
    O.useLayoutEffect(() => p.listen(w), [p, w]),
    O.useEffect(() => bm(u), [u]),
    O.createElement(Qm, {
      basename: l,
      children: i,
      location: h.location,
      navigationType: h.action,
      navigator: p,
      future: u,
    })
  );
}
const o0 =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  l0 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  qt = O.forwardRef(function (l, i) {
    let {
        onClick: u,
        relative: c,
        reloadDocument: d,
        replace: p,
        state: h,
        target: g,
        to: y,
        preventScrollReset: w,
        viewTransition: S,
      } = l,
      L = pd(l, Ym),
      { basename: U } = O.useContext(Kt),
      P,
      j = !1;
    if (typeof y == "string" && l0.test(y) && ((P = y), o0))
      try {
        let W = new URL(window.location.href),
          Q = y.startsWith("//") ? new URL(W.protocol + y) : new URL(y),
          ie = ar(Q.pathname, U);
        Q.origin === W.origin && ie != null
          ? (y = ie + Q.search + Q.hash)
          : (j = !0);
      } catch {}
    let _ = Tm(y, { relative: c }),
      K = s0(y, {
        replace: p,
        state: h,
        target: g,
        preventScrollReset: w,
        relative: c,
        viewTransition: S,
      });
    function J(W) {
      (u && u(W), W.defaultPrevented || K(W));
    }
    return O.createElement(
      "a",
      Ol({}, L, { href: P || _, onClick: j || d ? u : J, ref: i, target: g }),
    );
  }),
  Sl = O.forwardRef(function (l, i) {
    let {
        "aria-current": u = "page",
        caseSensitive: c = !1,
        className: d = "",
        end: p = !1,
        style: h,
        to: g,
        viewTransition: y,
        children: w,
      } = l,
      S = pd(l, Zm),
      L = Dl(g, { relative: S.relative }),
      U = wn(),
      P = O.useContext(sd),
      { navigator: j, basename: _ } = O.useContext(Kt),
      K = P != null && a0(L) && y === !0,
      J = j.encodeLocation ? j.encodeLocation(L).pathname : L.pathname,
      W = U.pathname,
      Q =
        P && P.navigation && P.navigation.location
          ? P.navigation.location.pathname
          : null;
    (c ||
      ((W = W.toLowerCase()),
      (Q = Q ? Q.toLowerCase() : null),
      (J = J.toLowerCase())),
      Q && _ && (Q = ar(Q, _) || Q));
    const ie = J !== "/" && J.endsWith("/") ? J.length - 1 : J.length;
    let he = W === J || (!p && W.startsWith(J) && W.charAt(ie) === "/"),
      ue =
        Q != null &&
        (Q === J || (!p && Q.startsWith(J) && Q.charAt(J.length) === "/")),
      Le = { isActive: he, isPending: ue, isTransitioning: K },
      Qe = he ? u : void 0,
      $e;
    typeof d == "function"
      ? ($e = d(Le))
      : ($e = [
          d,
          he ? "active" : null,
          ue ? "pending" : null,
          K ? "transitioning" : null,
        ]
          .filter(Boolean)
          .join(" "));
    let dt = typeof h == "function" ? h(Le) : h;
    return O.createElement(
      qt,
      Ol({}, S, {
        "aria-current": Qe,
        className: $e,
        ref: i,
        style: dt,
        to: g,
        viewTransition: y,
      }),
      typeof w == "function" ? w(Le) : w,
    );
  });
var Zs;
(function (r) {
  ((r.UseScrollRestoration = "useScrollRestoration"),
    (r.UseSubmit = "useSubmit"),
    (r.UseSubmitFetcher = "useSubmitFetcher"),
    (r.UseFetcher = "useFetcher"),
    (r.useViewTransitionState = "useViewTransitionState"));
})(Zs || (Zs = {}));
var Lf;
(function (r) {
  ((r.UseFetcher = "useFetcher"),
    (r.UseFetchers = "useFetchers"),
    (r.UseScrollRestoration = "useScrollRestoration"));
})(Lf || (Lf = {}));
function i0(r) {
  let l = O.useContext(Al);
  return (l || _e(!1), l);
}
function s0(r, l) {
  let {
      target: i,
      replace: u,
      state: c,
      preventScrollReset: d,
      relative: p,
      viewTransition: h,
    } = l === void 0 ? {} : l,
    g = ca(),
    y = wn(),
    w = Dl(r, { relative: p });
  return O.useCallback(
    (S) => {
      if (Gm(S, i)) {
        S.preventDefault();
        let L = u !== void 0 ? u : Nl(y) === Nl(w);
        g(r, {
          replace: L,
          state: c,
          preventScrollReset: d,
          relative: p,
          viewTransition: h,
        });
      }
    },
    [y, g, w, u, c, i, r, d, p, h],
  );
}
function yv(r) {
  let l = O.useRef(Ys(r)),
    i = O.useRef(!1),
    u = wn(),
    c = O.useMemo(() => Xm(u.search, i.current ? null : l.current), [u.search]),
    d = ca(),
    p = O.useCallback(
      (h, g) => {
        const y = Ys(typeof h == "function" ? h(c) : h);
        ((i.current = !0), d("?" + y, g));
      },
      [d, c],
    );
  return [c, p];
}
function a0(r, l) {
  l === void 0 && (l = {});
  let i = O.useContext(t0);
  i == null && _e(!1);
  let { basename: u } = i0(Zs.useViewTransitionState),
    c = Dl(r, { relative: l.relative });
  if (!i.isTransitioning) return !1;
  let d = ar(i.currentLocation.pathname, u) || i.currentLocation.pathname,
    p = ar(i.nextLocation.pathname, u) || i.nextLocation.pathname;
  return Js(c.pathname, p) != null || Js(c.pathname, d) != null;
}
let u0 = { data: "" },
  c0 = (r) => {
    if (typeof window == "object") {
      let l =
        (r ? r.querySelector("#_goober") : window._goober) ||
        Object.assign(document.createElement("style"), {
          innerHTML: " ",
          id: "_goober",
        });
      return (
        (l.nonce = window.__nonce__),
        l.parentNode || (r || document.head).appendChild(l),
        l.firstChild
      );
    }
    return r || u0;
  },
  f0 = /(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,
  d0 = /\/\*[^]*?\*\/|  +/g,
  Tf = /\n+/g,
  gn = (r, l) => {
    let i = "",
      u = "",
      c = "";
    for (let d in r) {
      let p = r[d];
      d[0] == "@"
        ? d[1] == "i"
          ? (i = d + " " + p + ";")
          : (u +=
              d[1] == "f"
                ? gn(p, d)
                : d + "{" + gn(p, d[1] == "k" ? "" : l) + "}")
        : typeof p == "object"
          ? (u += gn(
              p,
              l
                ? l.replace(/([^,])+/g, (h) =>
                    d.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g, (g) =>
                      /&/.test(g) ? g.replace(/&/g, h) : h ? h + " " + g : g,
                    ),
                  )
                : d,
            ))
          : p != null &&
            ((d = /^--/.test(d) ? d : d.replace(/[A-Z]/g, "-$&").toLowerCase()),
            (c += gn.p ? gn.p(d, p) : d + ":" + p + ";"));
    }
    return i + (l && c ? l + "{" + c + "}" : c) + u;
  },
  Ht = {},
  hd = (r) => {
    if (typeof r == "object") {
      let l = "";
      for (let i in r) l += i + hd(r[i]);
      return l;
    }
    return r;
  },
  p0 = (r, l, i, u, c) => {
    let d = hd(r),
      p =
        Ht[d] ||
        (Ht[d] = ((g) => {
          let y = 0,
            w = 11;
          for (; y < g.length; ) w = (101 * w + g.charCodeAt(y++)) >>> 0;
          return "go" + w;
        })(d));
    if (!Ht[p]) {
      let g =
        d !== r
          ? r
          : ((y) => {
              let w,
                S,
                L = [{}];
              for (; (w = f0.exec(y.replace(d0, ""))); )
                w[4]
                  ? L.shift()
                  : w[3]
                    ? ((S = w[3].replace(Tf, " ").trim()),
                      L.unshift((L[0][S] = L[0][S] || {})))
                    : (L[0][w[1]] = w[2].replace(Tf, " ").trim());
              return L[0];
            })(r);
      Ht[p] = gn(c ? { ["@keyframes " + p]: g } : g, i ? "" : "." + p);
    }
    let h = i && Ht.g ? Ht.g : null;
    return (
      i && (Ht.g = Ht[p]),
      ((g, y, w, S) => {
        S
          ? (y.data = y.data.replace(S, g))
          : y.data.indexOf(g) === -1 && (y.data = w ? g + y.data : y.data + g);
      })(Ht[p], l, u, h),
      p
    );
  },
  h0 = (r, l, i) =>
    r.reduce((u, c, d) => {
      let p = l[d];
      if (p && p.call) {
        let h = p(i),
          g = (h && h.props && h.props.className) || (/^go/.test(h) && h);
        p = g
          ? "." + g
          : h && typeof h == "object"
            ? h.props
              ? ""
              : gn(h, "")
            : h === !1
              ? ""
              : h;
      }
      return u + c + (p ?? "");
    }, "");
function Il(r) {
  let l = this || {},
    i = r.call ? r(l.p) : r;
  return p0(
    i.unshift
      ? i.raw
        ? h0(i, [].slice.call(arguments, 1), l.p)
        : i.reduce((u, c) => Object.assign(u, c && c.call ? c(l.p) : c), {})
      : i,
    c0(l.target),
    l.g,
    l.o,
    l.k,
  );
}
let md, ea, ta;
Il.bind({ g: 1 });
let Qt = Il.bind({ k: 1 });
function m0(r, l, i, u) {
  ((gn.p = l), (md = r), (ea = i), (ta = u));
}
function xn(r, l) {
  let i = this || {};
  return function () {
    let u = arguments;
    function c(d, p) {
      let h = Object.assign({}, d),
        g = h.className || c.className;
      ((i.p = Object.assign({ theme: ea && ea() }, h)),
        (i.o = / *go\d+/.test(g)),
        (h.className = Il.apply(i, u) + (g ? " " + g : "")));
      let y = r;
      return (
        r[0] && ((y = h.as || r), delete h.as),
        ta && y[0] && ta(h),
        md(y, h)
      );
    }
    return c;
  };
}
var g0 = (r) => typeof r == "function",
  Ll = (r, l) => (g0(r) ? r(l) : r),
  y0 = (() => {
    let r = 0;
    return () => (++r).toString();
  })(),
  gd = (() => {
    let r;
    return () => {
      if (r === void 0 && typeof window < "u") {
        let l = matchMedia("(prefers-reduced-motion: reduce)");
        r = !l || l.matches;
      }
      return r;
    };
  })(),
  v0 = 20,
  fa = "default",
  yd = (r, l) => {
    let { toastLimit: i } = r.settings;
    switch (l.type) {
      case 0:
        return { ...r, toasts: [l.toast, ...r.toasts].slice(0, i) };
      case 1:
        return {
          ...r,
          toasts: r.toasts.map((p) =>
            p.id === l.toast.id ? { ...p, ...l.toast } : p,
          ),
        };
      case 2:
        let { toast: u } = l;
        return yd(r, {
          type: r.toasts.find((p) => p.id === u.id) ? 1 : 0,
          toast: u,
        });
      case 3:
        let { toastId: c } = l;
        return {
          ...r,
          toasts: r.toasts.map((p) =>
            p.id === c || c === void 0
              ? { ...p, dismissed: !0, visible: !1 }
              : p,
          ),
        };
      case 4:
        return l.toastId === void 0
          ? { ...r, toasts: [] }
          : { ...r, toasts: r.toasts.filter((p) => p.id !== l.toastId) };
      case 5:
        return { ...r, pausedAt: l.time };
      case 6:
        let d = l.time - (r.pausedAt || 0);
        return {
          ...r,
          pausedAt: void 0,
          toasts: r.toasts.map((p) => ({
            ...p,
            pauseDuration: p.pauseDuration + d,
          })),
        };
    }
  },
  Cl = [],
  vd = { toasts: [], pausedAt: void 0, settings: { toastLimit: v0 } },
  Ft = {},
  wd = (r, l = fa) => {
    ((Ft[l] = yd(Ft[l] || vd, r)),
      Cl.forEach(([i, u]) => {
        i === l && u(Ft[l]);
      }));
  },
  xd = (r) => Object.keys(Ft).forEach((l) => wd(r, l)),
  w0 = (r) => Object.keys(Ft).find((l) => Ft[l].toasts.some((i) => i.id === r)),
  Ul =
    (r = fa) =>
    (l) => {
      wd(l, r);
    },
  x0 = { blank: 4e3, error: 4e3, success: 2e3, loading: 1 / 0, custom: 4e3 },
  S0 = (r = {}, l = fa) => {
    let [i, u] = O.useState(Ft[l] || vd),
      c = O.useRef(Ft[l]);
    O.useEffect(
      () => (
        c.current !== Ft[l] && u(Ft[l]),
        Cl.push([l, u]),
        () => {
          let p = Cl.findIndex(([h]) => h === l);
          p > -1 && Cl.splice(p, 1);
        }
      ),
      [l],
    );
    let d = i.toasts.map((p) => {
      var h, g, y;
      return {
        ...r,
        ...r[p.type],
        ...p,
        removeDelay:
          p.removeDelay ||
          ((h = r[p.type]) == null ? void 0 : h.removeDelay) ||
          (r == null ? void 0 : r.removeDelay),
        duration:
          p.duration ||
          ((g = r[p.type]) == null ? void 0 : g.duration) ||
          (r == null ? void 0 : r.duration) ||
          x0[p.type],
        style: {
          ...r.style,
          ...((y = r[p.type]) == null ? void 0 : y.style),
          ...p.style,
        },
      };
    });
    return { ...i, toasts: d };
  },
  k0 = (r, l = "blank", i) => ({
    createdAt: Date.now(),
    visible: !0,
    dismissed: !1,
    type: l,
    ariaProps: { role: "status", "aria-live": "polite" },
    message: r,
    pauseDuration: 0,
    ...i,
    id: (i == null ? void 0 : i.id) || y0(),
  }),
  ro = (r) => (l, i) => {
    let u = k0(l, r, i);
    return (Ul(u.toasterId || w0(u.id))({ type: 2, toast: u }), u.id);
  },
  Ce = (r, l) => ro("blank")(r, l);
Ce.error = ro("error");
Ce.success = ro("success");
Ce.loading = ro("loading");
Ce.custom = ro("custom");
Ce.dismiss = (r, l) => {
  let i = { type: 3, toastId: r };
  l ? Ul(l)(i) : xd(i);
};
Ce.dismissAll = (r) => Ce.dismiss(void 0, r);
Ce.remove = (r, l) => {
  let i = { type: 4, toastId: r };
  l ? Ul(l)(i) : xd(i);
};
Ce.removeAll = (r) => Ce.remove(void 0, r);
Ce.promise = (r, l, i) => {
  let u = Ce.loading(l.loading, { ...i, ...(i == null ? void 0 : i.loading) });
  return (
    typeof r == "function" && (r = r()),
    r
      .then((c) => {
        let d = l.success ? Ll(l.success, c) : void 0;
        return (
          d
            ? Ce.success(d, {
                id: u,
                ...i,
                ...(i == null ? void 0 : i.success),
              })
            : Ce.dismiss(u),
          c
        );
      })
      .catch((c) => {
        let d = l.error ? Ll(l.error, c) : void 0;
        d
          ? Ce.error(d, { id: u, ...i, ...(i == null ? void 0 : i.error) })
          : Ce.dismiss(u);
      }),
    r
  );
};
var E0 = 1e3,
  C0 = (r, l = "default") => {
    let { toasts: i, pausedAt: u } = S0(r, l),
      c = O.useRef(new Map()).current,
      d = O.useCallback((S, L = E0) => {
        if (c.has(S)) return;
        let U = setTimeout(() => {
          (c.delete(S), p({ type: 4, toastId: S }));
        }, L);
        c.set(S, U);
      }, []);
    O.useEffect(() => {
      if (u) return;
      let S = Date.now(),
        L = i.map((U) => {
          if (U.duration === 1 / 0) return;
          let P = (U.duration || 0) + U.pauseDuration - (S - U.createdAt);
          if (P < 0) {
            U.visible && Ce.dismiss(U.id);
            return;
          }
          return setTimeout(() => Ce.dismiss(U.id, l), P);
        });
      return () => {
        L.forEach((U) => U && clearTimeout(U));
      };
    }, [i, u, l]);
    let p = O.useCallback(Ul(l), [l]),
      h = O.useCallback(() => {
        p({ type: 5, time: Date.now() });
      }, [p]),
      g = O.useCallback(
        (S, L) => {
          p({ type: 1, toast: { id: S, height: L } });
        },
        [p],
      ),
      y = O.useCallback(() => {
        u && p({ type: 6, time: Date.now() });
      }, [u, p]),
      w = O.useCallback(
        (S, L) => {
          let {
              reverseOrder: U = !1,
              gutter: P = 8,
              defaultPosition: j,
            } = L || {},
            _ = i.filter(
              (W) => (W.position || j) === (S.position || j) && W.height,
            ),
            K = _.findIndex((W) => W.id === S.id),
            J = _.filter((W, Q) => Q < K && W.visible).length;
          return _.filter((W) => W.visible)
            .slice(...(U ? [J + 1] : [0, J]))
            .reduce((W, Q) => W + (Q.height || 0) + P, 0);
        },
        [i],
      );
    return (
      O.useEffect(() => {
        i.forEach((S) => {
          if (S.dismissed) d(S.id, S.removeDelay);
          else {
            let L = c.get(S.id);
            L && (clearTimeout(L), c.delete(S.id));
          }
        });
      }, [i, d]),
      {
        toasts: i,
        handlers: {
          updateHeight: g,
          startPause: h,
          endPause: y,
          calculateOffset: w,
        },
      }
    );
  },
  _0 = Qt`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,
  R0 = Qt`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,
  P0 = Qt`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,
  N0 = xn("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${(r) => r.primary || "#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${_0} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${R0} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${(r) => r.secondary || "#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${P0} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,
  O0 = Qt`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,
  L0 = xn("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${(r) => r.secondary || "#e0e0e0"};
  border-right-color: ${(r) => r.primary || "#616161"};
  animation: ${O0} 1s linear infinite;
`,
  T0 = Qt`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,
  j0 = Qt`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,
  z0 = xn("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${(r) => r.primary || "#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${T0} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${j0} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${(r) => r.secondary || "#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,
  A0 = xn("div")`
  position: absolute;
`,
  F0 = xn("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,
  D0 = Qt`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,
  I0 = xn("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${D0} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,
  U0 = ({ toast: r }) => {
    let { icon: l, type: i, iconTheme: u } = r;
    return l !== void 0
      ? typeof l == "string"
        ? O.createElement(I0, null, l)
        : l
      : i === "blank"
        ? null
        : O.createElement(
            F0,
            null,
            O.createElement(L0, { ...u }),
            i !== "loading" &&
              O.createElement(
                A0,
                null,
                i === "error"
                  ? O.createElement(N0, { ...u })
                  : O.createElement(z0, { ...u }),
              ),
          );
  },
  M0 = (r) => `
0% {transform: translate3d(0,${r * -200}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,
  B0 = (r) => `
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${r * -150}%,-1px) scale(.6); opacity:0;}
`,
  $0 = "0%{opacity:0;} 100%{opacity:1;}",
  W0 = "0%{opacity:1;} 100%{opacity:0;}",
  V0 = xn("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,
  H0 = xn("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,
  q0 = (r, l) => {
    let i = r.includes("top") ? 1 : -1,
      [u, c] = gd() ? [$0, W0] : [M0(i), B0(i)];
    return {
      animation: l
        ? `${Qt(u)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`
        : `${Qt(c)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`,
    };
  },
  b0 = O.memo(({ toast: r, position: l, style: i, children: u }) => {
    let c = r.height
        ? q0(r.position || l || "top-center", r.visible)
        : { opacity: 0 },
      d = O.createElement(U0, { toast: r }),
      p = O.createElement(H0, { ...r.ariaProps }, Ll(r.message, r));
    return O.createElement(
      V0,
      { className: r.className, style: { ...c, ...i, ...r.style } },
      typeof u == "function"
        ? u({ icon: d, message: p })
        : O.createElement(O.Fragment, null, d, p),
    );
  });
m0(O.createElement);
var Q0 = ({
    id: r,
    className: l,
    style: i,
    onHeightUpdate: u,
    children: c,
  }) => {
    let d = O.useCallback(
      (p) => {
        if (p) {
          let h = () => {
            let g = p.getBoundingClientRect().height;
            u(r, g);
          };
          (h(),
            new MutationObserver(h).observe(p, {
              subtree: !0,
              childList: !0,
              characterData: !0,
            }));
        }
      },
      [r, u],
    );
    return O.createElement("div", { ref: d, className: l, style: i }, c);
  },
  K0 = (r, l) => {
    let i = r.includes("top"),
      u = i ? { top: 0 } : { bottom: 0 },
      c = r.includes("center")
        ? { justifyContent: "center" }
        : r.includes("right")
          ? { justifyContent: "flex-end" }
          : {};
    return {
      left: 0,
      right: 0,
      display: "flex",
      position: "absolute",
      transition: gd() ? void 0 : "all 230ms cubic-bezier(.21,1.02,.73,1)",
      transform: `translateY(${l * (i ? 1 : -1)}px)`,
      ...u,
      ...c,
    };
  },
  J0 = Il`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,
  kl = 16,
  G0 = ({
    reverseOrder: r,
    position: l = "top-center",
    toastOptions: i,
    gutter: u,
    children: c,
    toasterId: d,
    containerStyle: p,
    containerClassName: h,
  }) => {
    let { toasts: g, handlers: y } = C0(i, d);
    return O.createElement(
      "div",
      {
        "data-rht-toaster": d || "",
        style: {
          position: "fixed",
          zIndex: 9999,
          top: kl,
          left: kl,
          right: kl,
          bottom: kl,
          pointerEvents: "none",
          ...p,
        },
        className: h,
        onMouseEnter: y.startPause,
        onMouseLeave: y.endPause,
      },
      g.map((w) => {
        let S = w.position || l,
          L = y.calculateOffset(w, {
            reverseOrder: r,
            gutter: u,
            defaultPosition: l,
          }),
          U = K0(S, L);
        return O.createElement(
          Q0,
          {
            id: w.id,
            key: w.id,
            onHeightUpdate: y.updateHeight,
            className: w.visible ? J0 : "",
            style: U,
          },
          w.type === "custom"
            ? Ll(w.message, w)
            : c
              ? c(w)
              : O.createElement(b0, { toast: w, position: S }),
        );
      }),
    );
  };
const X0 = "modulepreload",
  Y0 = function (r) {
    return "/" + r;
  },
  jf = {},
  Nt = function (l, i, u) {
    let c = Promise.resolve();
    if (i && i.length > 0) {
      let p = function (y) {
        return Promise.all(
          y.map((w) =>
            Promise.resolve(w).then(
              (S) => ({ status: "fulfilled", value: S }),
              (S) => ({ status: "rejected", reason: S }),
            ),
          ),
        );
      };
      document.getElementsByTagName("link");
      const h = document.querySelector("meta[property=csp-nonce]"),
        g =
          (h == null ? void 0 : h.nonce) ||
          (h == null ? void 0 : h.getAttribute("nonce"));
      c = p(
        i.map((y) => {
          if (((y = Y0(y)), y in jf)) return;
          jf[y] = !0;
          const w = y.endsWith(".css"),
            S = w ? '[rel="stylesheet"]' : "";
          if (document.querySelector(`link[href="${y}"]${S}`)) return;
          const L = document.createElement("link");
          if (
            ((L.rel = w ? "stylesheet" : X0),
            w || (L.as = "script"),
            (L.crossOrigin = ""),
            (L.href = y),
            g && L.setAttribute("nonce", g),
            document.head.appendChild(L),
            w)
          )
            return new Promise((U, P) => {
              (L.addEventListener("load", U),
                L.addEventListener("error", () =>
                  P(new Error(`Unable to preload CSS for ${y}`)),
                ));
            });
        }),
      );
    }
    function d(p) {
      const h = new Event("vite:preloadError", { cancelable: !0 });
      if (((h.payload = p), window.dispatchEvent(h), !h.defaultPrevented))
        throw p;
    }
    return c.then((p) => {
      for (const h of p || []) h.status === "rejected" && d(h.reason);
      return l().catch(d);
    });
  };
var Sd = {
    color: void 0,
    size: void 0,
    className: void 0,
    style: void 0,
    attr: void 0,
  },
  zf = bt.createContext && bt.createContext(Sd),
  Z0 = ["attr", "size", "title"];
function eg(r, l) {
  if (r == null) return {};
  var i,
    u,
    c = tg(r, l);
  if (Object.getOwnPropertySymbols) {
    var d = Object.getOwnPropertySymbols(r);
    for (u = 0; u < d.length; u++)
      ((i = d[u]),
        l.indexOf(i) === -1 &&
          {}.propertyIsEnumerable.call(r, i) &&
          (c[i] = r[i]));
  }
  return c;
}
function tg(r, l) {
  if (r == null) return {};
  var i = {};
  for (var u in r)
    if ({}.hasOwnProperty.call(r, u)) {
      if (l.indexOf(u) !== -1) continue;
      i[u] = r[u];
    }
  return i;
}
function Tl() {
  return (
    (Tl = Object.assign
      ? Object.assign.bind()
      : function (r) {
          for (var l = 1; l < arguments.length; l++) {
            var i = arguments[l];
            for (var u in i) ({}).hasOwnProperty.call(i, u) && (r[u] = i[u]);
          }
          return r;
        }),
    Tl.apply(null, arguments)
  );
}
function Af(r, l) {
  var i = Object.keys(r);
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(r);
    (l &&
      (u = u.filter(function (c) {
        return Object.getOwnPropertyDescriptor(r, c).enumerable;
      })),
      i.push.apply(i, u));
  }
  return i;
}
function jl(r) {
  for (var l = 1; l < arguments.length; l++) {
    var i = arguments[l] != null ? arguments[l] : {};
    l % 2
      ? Af(Object(i), !0).forEach(function (u) {
          ng(r, u, i[u]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(i))
        : Af(Object(i)).forEach(function (u) {
            Object.defineProperty(r, u, Object.getOwnPropertyDescriptor(i, u));
          });
  }
  return r;
}
function ng(r, l, i) {
  return (
    (l = rg(l)) in r
      ? Object.defineProperty(r, l, {
          value: i,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (r[l] = i),
    r
  );
}
function rg(r) {
  var l = og(r, "string");
  return typeof l == "symbol" ? l : l + "";
}
function og(r, l) {
  if (typeof r != "object" || !r) return r;
  var i = r[Symbol.toPrimitive];
  if (i !== void 0) {
    var u = i.call(r, l);
    if (typeof u != "object") return u;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (l === "string" ? String : Number)(r);
}
function kd(r) {
  return (
    r &&
    r.map((l, i) =>
      bt.createElement(l.tag, jl({ key: i }, l.attr), kd(l.child)),
    )
  );
}
function pe(r) {
  return (l) =>
    bt.createElement(lg, Tl({ attr: jl({}, r.attr) }, l), kd(r.child));
}
function lg(r) {
  var l = (i) => {
    var { attr: u, size: c, title: d } = r,
      p = eg(r, Z0),
      h = c || i.size || "1em",
      g;
    return (
      i.className && (g = i.className),
      r.className && (g = (g ? g + " " : "") + r.className),
      bt.createElement(
        "svg",
        Tl(
          { stroke: "currentColor", fill: "currentColor", strokeWidth: "0" },
          i.attr,
          u,
          p,
          {
            className: g,
            style: jl(jl({ color: r.color || i.color }, i.style), r.style),
            height: h,
            width: h,
            xmlns: "http://www.w3.org/2000/svg",
          },
        ),
        d && bt.createElement("title", null, d),
        r.children,
      )
    );
  };
  return zf !== void 0
    ? bt.createElement(zf.Consumer, null, (i) => l(i))
    : l(Sd);
}
function ig(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "line",
        attr: { x1: "18", y1: "6", x2: "6", y2: "18" },
        child: [],
      },
      {
        tag: "line",
        attr: { x1: "6", y1: "6", x2: "18", y2: "18" },
        child: [],
      },
    ],
  })(r);
}
function Ff(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" },
        child: [],
      },
      { tag: "circle", attr: { cx: "12", cy: "7", r: "4" }, child: [] },
    ],
  })(r);
}
function sg(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z",
        },
        child: [],
      },
    ],
  })(r);
}
function vv(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "rect",
        attr: { x: "1", y: "3", width: "15", height: "13" },
        child: [],
      },
      {
        tag: "polygon",
        attr: { points: "16 8 20 8 23 11 23 16 16 16 16 8" },
        child: [],
      },
      { tag: "circle", attr: { cx: "5.5", cy: "18.5", r: "2.5" }, child: [] },
      { tag: "circle", attr: { cx: "18.5", cy: "18.5", r: "2.5" }, child: [] },
    ],
  })(r);
}
function wv(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      { tag: "polyline", attr: { points: "3 6 5 6 21 6" }, child: [] },
      {
        tag: "path",
        attr: {
          d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
        },
        child: [],
      },
      {
        tag: "line",
        attr: { x1: "10", y1: "11", x2: "10", y2: "17" },
        child: [],
      },
      {
        tag: "line",
        attr: { x1: "14", y1: "11", x2: "14", y2: "17" },
        child: [],
      },
    ],
  })(r);
}
function xv(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "polygon",
        attr: {
          points:
            "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",
        },
        child: [],
      },
    ],
  })(r);
}
function Df(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      { tag: "circle", attr: { cx: "9", cy: "21", r: "1" }, child: [] },
      { tag: "circle", attr: { cx: "20", cy: "21", r: "1" }, child: [] },
      {
        tag: "path",
        attr: {
          d: "M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6",
        },
        child: [],
      },
    ],
  })(r);
}
function Sv(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: { d: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" },
        child: [],
      },
      { tag: "line", attr: { x1: "3", y1: "6", x2: "21", y2: "6" }, child: [] },
      { tag: "path", attr: { d: "M16 10a4 4 0 0 1-8 0" }, child: [] },
    ],
  })(r);
}
function kv(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
        child: [],
      },
    ],
  })(r);
}
function Ev(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      { tag: "circle", attr: { cx: "11", cy: "11", r: "8" }, child: [] },
      {
        tag: "line",
        attr: { x1: "21", y1: "21", x2: "16.65", y2: "16.65" },
        child: [],
      },
    ],
  })(r);
}
function Cv(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "line",
        attr: { x1: "12", y1: "5", x2: "12", y2: "19" },
        child: [],
      },
      {
        tag: "line",
        attr: { x1: "5", y1: "12", x2: "19", y2: "12" },
        child: [],
      },
    ],
  })(r);
}
function _v(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      { tag: "circle", attr: { cx: "12", cy: "12", r: "10" }, child: [] },
      {
        tag: "line",
        attr: { x1: "12", y1: "8", x2: "12", y2: "16" },
        child: [],
      },
      {
        tag: "line",
        attr: { x1: "8", y1: "12", x2: "16", y2: "12" },
        child: [],
      },
    ],
  })(r);
}
function ag(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        },
        child: [],
      },
    ],
  })(r);
}
function Rv(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "line",
        attr: { x1: "16.5", y1: "9.4", x2: "7.5", y2: "4.21" },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z",
        },
        child: [],
      },
      {
        tag: "polyline",
        attr: { points: "3.27 6.96 12 12.01 20.73 6.96" },
        child: [],
      },
      {
        tag: "line",
        attr: { x1: "12", y1: "22.08", x2: "12", y2: "12" },
        child: [],
      },
    ],
  })(r);
}
function Pv(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "line",
        attr: { x1: "5", y1: "12", x2: "19", y2: "12" },
        child: [],
      },
    ],
  })(r);
}
function ug(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "line",
        attr: { x1: "3", y1: "12", x2: "21", y2: "12" },
        child: [],
      },
      { tag: "line", attr: { x1: "3", y1: "6", x2: "21", y2: "6" }, child: [] },
      {
        tag: "line",
        attr: { x1: "3", y1: "18", x2: "21", y2: "18" },
        child: [],
      },
    ],
  })(r);
}
function cg(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: { d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" },
        child: [],
      },
      { tag: "circle", attr: { cx: "12", cy: "10", r: "3" }, child: [] },
    ],
  })(r);
}
function If(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" },
        child: [],
      },
      { tag: "polyline", attr: { points: "16 17 21 12 16 7" }, child: [] },
      {
        tag: "line",
        attr: { x1: "21", y1: "12", x2: "9", y2: "12" },
        child: [],
      },
    ],
  })(r);
}
function fg(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "rect",
        attr: { x: "2", y: "2", width: "20", height: "20", rx: "5", ry: "5" },
        child: [],
      },
      {
        tag: "path",
        attr: { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" },
        child: [],
      },
      {
        tag: "line",
        attr: { x1: "17.5", y1: "6.5", x2: "17.51", y2: "6.5" },
        child: [],
      },
    ],
  })(r);
}
function dg(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "rect",
        attr: { x: "3", y: "3", width: "7", height: "7" },
        child: [],
      },
      {
        tag: "rect",
        attr: { x: "14", y: "3", width: "7", height: "7" },
        child: [],
      },
      {
        tag: "rect",
        attr: { x: "14", y: "14", width: "7", height: "7" },
        child: [],
      },
      {
        tag: "rect",
        attr: { x: "3", y: "14", width: "7", height: "7" },
        child: [],
      },
    ],
  })(r);
}
function pg(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
        },
        child: [],
      },
    ],
  })(r);
}
function Nv(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      { tag: "path", attr: { d: "M12 20h9" }, child: [] },
      {
        tag: "path",
        attr: { d: "M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" },
        child: [],
      },
    ],
  })(r);
}
function Ov(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "line",
        attr: { x1: "12", y1: "1", x2: "12", y2: "23" },
        child: [],
      },
      {
        tag: "path",
        attr: { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" },
        child: [],
      },
    ],
  })(r);
}
function Lv(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      { tag: "circle", attr: { cx: "12", cy: "12", r: "10" }, child: [] },
      { tag: "polyline", attr: { points: "12 6 12 12 16 14" }, child: [] },
    ],
  })(r);
}
function Tv(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [{ tag: "polyline", attr: { points: "9 18 15 12 9 6" }, child: [] }],
  })(r);
}
function jv(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      { tag: "polyline", attr: { points: "15 18 9 12 15 6" }, child: [] },
    ],
  })(r);
}
function zv(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" },
        child: [],
      },
      { tag: "polyline", attr: { points: "22 4 12 14.01 9 11.01" }, child: [] },
    ],
  })(r);
}
function Av(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z",
        },
        child: [],
      },
      {
        tag: "polyline",
        attr: { points: "3.27 6.96 12 12.01 20.73 6.96" },
        child: [],
      },
      {
        tag: "line",
        attr: { x1: "12", y1: "22.08", x2: "12", y2: "12" },
        child: [],
      },
    ],
  })(r);
}
function Fv(r) {
  return pe({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "line",
        attr: { x1: "5", y1: "12", x2: "19", y2: "12" },
        child: [],
      },
      { tag: "polyline", attr: { points: "12 5 19 12 12 19" }, child: [] },
    ],
  })(r);
}
const hg = () =>
    T.jsx("footer", {
      className: "mt-20 border-t border-slate-100 bg-slate-50",
      children: T.jsxs("div", {
        className:
          "container-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4",
        children: [
          T.jsxs("div", {
            children: [
              T.jsx("h3", {
                className: "font-display text-2xl font-semibold text-slate-900",
                children: "BlueBasket",
              }),
              T.jsx("p", {
                className: "mt-4 text-sm leading-6 text-slate-600",
                children:
                  "Modern retail ordering for pizza nights, quick drinks, and warm bakery sides.",
              }),
            ],
          }),
          T.jsxs("div", {
            children: [
              T.jsx("h4", {
                className: "font-display text-lg font-semibold text-slate-900",
                children: "Quick Links",
              }),
              T.jsxs("div", {
                className: "mt-4 space-y-3 text-sm text-slate-600",
                children: [
                  T.jsx(qt, {
                    to: "/",
                    className: "block transition hover:text-brand-600",
                    children: "Home",
                  }),
                  T.jsx(qt, {
                    to: "/menu",
                    className: "block transition hover:text-brand-600",
                    children: "Menu",
                  }),
                  T.jsx(qt, {
                    to: "/orders",
                    className: "block transition hover:text-brand-600",
                    children: "Orders",
                  }),
                ],
              }),
            ],
          }),
          T.jsxs("div", {
            children: [
              T.jsx("h4", {
                className: "font-display text-lg font-semibold text-slate-900",
                children: "Contact",
              }),
              T.jsxs("div", {
                className: "mt-4 space-y-3 text-sm text-slate-600",
                children: [
                  T.jsxs("p", {
                    className: "flex items-center gap-3",
                    children: [
                      T.jsx(cg, { className: "text-brand-500" }),
                      "221 Lakeview Road, Bengaluru",
                    ],
                  }),
                  T.jsxs("p", {
                    className: "flex items-center gap-3",
                    children: [
                      T.jsx(ag, { className: "text-brand-500" }),
                      "+91 9876543210",
                    ],
                  }),
                ],
              }),
            ],
          }),
          T.jsxs("div", {
            children: [
              T.jsx("h4", {
                className: "font-display text-lg font-semibold text-slate-900",
                children: "Social",
              }),
              T.jsx("div", {
                className: "mt-4 flex items-center gap-3",
                children: [pg, fg, sg].map((r, l) =>
                  T.jsx(
                    "button",
                    {
                      type: "button",
                      className:
                        "inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-brand-200 hover:text-brand-600",
                      children: T.jsx(r, {}),
                    },
                    l,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
    }),
  Ed = ({ variant: r = "spinner", count: l = 6 }) =>
    r === "cards"
      ? T.jsx("div", {
          className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
          children: Array.from({ length: l }).map((i, u) =>
            T.jsxs(
              "div",
              {
                className:
                  "overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card",
                children: [
                  T.jsx("div", {
                    className: "h-52 animate-pulse bg-slate-100",
                  }),
                  T.jsxs("div", {
                    className: "space-y-4 p-5",
                    children: [
                      T.jsx("div", {
                        className:
                          "h-4 w-24 animate-pulse rounded-full bg-slate-100",
                      }),
                      T.jsx("div", {
                        className:
                          "h-6 w-2/3 animate-pulse rounded-full bg-slate-100",
                      }),
                      T.jsx("div", {
                        className:
                          "h-4 w-full animate-pulse rounded-full bg-slate-100",
                      }),
                      T.jsx("div", {
                        className:
                          "h-11 animate-pulse rounded-full bg-slate-100",
                      }),
                    ],
                  }),
                ],
              },
              u,
            ),
          ),
        })
      : r === "list"
        ? T.jsx("div", {
            className: "space-y-4",
            children: Array.from({ length: l }).map((i, u) =>
              T.jsxs(
                "div",
                {
                  className:
                    "flex items-center gap-4 rounded-3xl border border-slate-100 bg-white p-4 shadow-card",
                  children: [
                    T.jsx("div", {
                      className:
                        "h-20 w-20 animate-pulse rounded-2xl bg-slate-100",
                    }),
                    T.jsxs("div", {
                      className: "flex-1 space-y-3",
                      children: [
                        T.jsx("div", {
                          className:
                            "h-4 w-32 animate-pulse rounded-full bg-slate-100",
                        }),
                        T.jsx("div", {
                          className:
                            "h-4 w-24 animate-pulse rounded-full bg-slate-100",
                        }),
                      ],
                    }),
                    T.jsx("div", {
                      className:
                        "h-10 w-24 animate-pulse rounded-full bg-slate-100",
                    }),
                  ],
                },
                u,
              ),
            ),
          })
        : T.jsx("div", {
            className: "flex min-h-[240px] items-center justify-center",
            children: T.jsx("div", {
              className:
                "h-12 w-12 animate-spin rounded-full border-4 border-brand-100 border-t-brand-500",
            }),
          });
function Cd(r, l) {
  return function () {
    return r.apply(l, arguments);
  };
}
const { toString: mg } = Object.prototype,
  { getPrototypeOf: da } = Object,
  { iterator: Ml, toStringTag: _d } = Symbol,
  Bl = ((r) => (l) => {
    const i = mg.call(l);
    return r[i] || (r[i] = i.slice(8, -1).toLowerCase());
  })(Object.create(null)),
  Ot = (r) => ((r = r.toLowerCase()), (l) => Bl(l) === r),
  $l = (r) => (l) => typeof l === r,
  { isArray: dr } = Array,
  ur = $l("undefined");
function oo(r) {
  return (
    r !== null &&
    !ur(r) &&
    r.constructor !== null &&
    !ur(r.constructor) &&
    rt(r.constructor.isBuffer) &&
    r.constructor.isBuffer(r)
  );
}
const Rd = Ot("ArrayBuffer");
function gg(r) {
  let l;
  return (
    typeof ArrayBuffer < "u" && ArrayBuffer.isView
      ? (l = ArrayBuffer.isView(r))
      : (l = r && r.buffer && Rd(r.buffer)),
    l
  );
}
const yg = $l("string"),
  rt = $l("function"),
  Pd = $l("number"),
  lo = (r) => r !== null && typeof r == "object",
  vg = (r) => r === !0 || r === !1,
  _l = (r) => {
    if (Bl(r) !== "object") return !1;
    const l = da(r);
    return (
      (l === null ||
        l === Object.prototype ||
        Object.getPrototypeOf(l) === null) &&
      !(_d in r) &&
      !(Ml in r)
    );
  },
  wg = (r) => {
    if (!lo(r) || oo(r)) return !1;
    try {
      return (
        Object.keys(r).length === 0 &&
        Object.getPrototypeOf(r) === Object.prototype
      );
    } catch {
      return !1;
    }
  },
  xg = Ot("Date"),
  Sg = Ot("File"),
  kg = (r) => !!(r && typeof r.uri < "u"),
  Eg = (r) => r && typeof r.getParts < "u",
  Cg = Ot("Blob"),
  _g = Ot("FileList"),
  Rg = (r) => lo(r) && rt(r.pipe);
function Pg() {
  return typeof globalThis < "u"
    ? globalThis
    : typeof self < "u"
      ? self
      : typeof window < "u"
        ? window
        : typeof global < "u"
          ? global
          : {};
}
const Uf = Pg(),
  Mf = typeof Uf.FormData < "u" ? Uf.FormData : void 0,
  Ng = (r) => {
    let l;
    return (
      r &&
      ((Mf && r instanceof Mf) ||
        (rt(r.append) &&
          ((l = Bl(r)) === "formdata" ||
            (l === "object" &&
              rt(r.toString) &&
              r.toString() === "[object FormData]"))))
    );
  },
  Og = Ot("URLSearchParams"),
  [Lg, Tg, jg, zg] = ["ReadableStream", "Request", "Response", "Headers"].map(
    Ot,
  ),
  Ag = (r) =>
    r.trim ? r.trim() : r.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function io(r, l, { allOwnKeys: i = !1 } = {}) {
  if (r === null || typeof r > "u") return;
  let u, c;
  if ((typeof r != "object" && (r = [r]), dr(r)))
    for (u = 0, c = r.length; u < c; u++) l.call(null, r[u], u, r);
  else {
    if (oo(r)) return;
    const d = i ? Object.getOwnPropertyNames(r) : Object.keys(r),
      p = d.length;
    let h;
    for (u = 0; u < p; u++) ((h = d[u]), l.call(null, r[h], h, r));
  }
}
function Nd(r, l) {
  if (oo(r)) return null;
  l = l.toLowerCase();
  const i = Object.keys(r);
  let u = i.length,
    c;
  for (; u-- > 0; ) if (((c = i[u]), l === c.toLowerCase())) return c;
  return null;
}
const An =
    typeof globalThis < "u"
      ? globalThis
      : typeof self < "u"
        ? self
        : typeof window < "u"
          ? window
          : global,
  Od = (r) => !ur(r) && r !== An;
function na() {
  const { caseless: r, skipUndefined: l } = (Od(this) && this) || {},
    i = {},
    u = (c, d) => {
      if (d === "__proto__" || d === "constructor" || d === "prototype") return;
      const p = (r && Nd(i, d)) || d;
      _l(i[p]) && _l(c)
        ? (i[p] = na(i[p], c))
        : _l(c)
          ? (i[p] = na({}, c))
          : dr(c)
            ? (i[p] = c.slice())
            : (!l || !ur(c)) && (i[p] = c);
    };
  for (let c = 0, d = arguments.length; c < d; c++)
    arguments[c] && io(arguments[c], u);
  return i;
}
const Fg = (r, l, i, { allOwnKeys: u } = {}) => (
    io(
      l,
      (c, d) => {
        i && rt(c)
          ? Object.defineProperty(r, d, {
              value: Cd(c, i),
              writable: !0,
              enumerable: !0,
              configurable: !0,
            })
          : Object.defineProperty(r, d, {
              value: c,
              writable: !0,
              enumerable: !0,
              configurable: !0,
            });
      },
      { allOwnKeys: u },
    ),
    r
  ),
  Dg = (r) => (r.charCodeAt(0) === 65279 && (r = r.slice(1)), r),
  Ig = (r, l, i, u) => {
    ((r.prototype = Object.create(l.prototype, u)),
      Object.defineProperty(r.prototype, "constructor", {
        value: r,
        writable: !0,
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(r, "super", { value: l.prototype }),
      i && Object.assign(r.prototype, i));
  },
  Ug = (r, l, i, u) => {
    let c, d, p;
    const h = {};
    if (((l = l || {}), r == null)) return l;
    do {
      for (c = Object.getOwnPropertyNames(r), d = c.length; d-- > 0; )
        ((p = c[d]),
          (!u || u(p, r, l)) && !h[p] && ((l[p] = r[p]), (h[p] = !0)));
      r = i !== !1 && da(r);
    } while (r && (!i || i(r, l)) && r !== Object.prototype);
    return l;
  },
  Mg = (r, l, i) => {
    ((r = String(r)),
      (i === void 0 || i > r.length) && (i = r.length),
      (i -= l.length));
    const u = r.indexOf(l, i);
    return u !== -1 && u === i;
  },
  Bg = (r) => {
    if (!r) return null;
    if (dr(r)) return r;
    let l = r.length;
    if (!Pd(l)) return null;
    const i = new Array(l);
    for (; l-- > 0; ) i[l] = r[l];
    return i;
  },
  $g = (
    (r) => (l) =>
      r && l instanceof r
  )(typeof Uint8Array < "u" && da(Uint8Array)),
  Wg = (r, l) => {
    const u = (r && r[Ml]).call(r);
    let c;
    for (; (c = u.next()) && !c.done; ) {
      const d = c.value;
      l.call(r, d[0], d[1]);
    }
  },
  Vg = (r, l) => {
    let i;
    const u = [];
    for (; (i = r.exec(l)) !== null; ) u.push(i);
    return u;
  },
  Hg = Ot("HTMLFormElement"),
  qg = (r) =>
    r.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (i, u, c) {
      return u.toUpperCase() + c;
    }),
  Bf = (
    ({ hasOwnProperty: r }) =>
    (l, i) =>
      r.call(l, i)
  )(Object.prototype),
  bg = Ot("RegExp"),
  Ld = (r, l) => {
    const i = Object.getOwnPropertyDescriptors(r),
      u = {};
    (io(i, (c, d) => {
      let p;
      (p = l(c, d, r)) !== !1 && (u[d] = p || c);
    }),
      Object.defineProperties(r, u));
  },
  Qg = (r) => {
    Ld(r, (l, i) => {
      if (rt(r) && ["arguments", "caller", "callee"].indexOf(i) !== -1)
        return !1;
      const u = r[i];
      if (rt(u)) {
        if (((l.enumerable = !1), "writable" in l)) {
          l.writable = !1;
          return;
        }
        l.set ||
          (l.set = () => {
            throw Error("Can not rewrite read-only method '" + i + "'");
          });
      }
    });
  },
  Kg = (r, l) => {
    const i = {},
      u = (c) => {
        c.forEach((d) => {
          i[d] = !0;
        });
      };
    return (dr(r) ? u(r) : u(String(r).split(l)), i);
  },
  Jg = () => {},
  Gg = (r, l) => (r != null && Number.isFinite((r = +r)) ? r : l);
function Xg(r) {
  return !!(r && rt(r.append) && r[_d] === "FormData" && r[Ml]);
}
const Yg = (r) => {
    const l = new Array(10),
      i = (u, c) => {
        if (lo(u)) {
          if (l.indexOf(u) >= 0) return;
          if (oo(u)) return u;
          if (!("toJSON" in u)) {
            l[c] = u;
            const d = dr(u) ? [] : {};
            return (
              io(u, (p, h) => {
                const g = i(p, c + 1);
                !ur(g) && (d[h] = g);
              }),
              (l[c] = void 0),
              d
            );
          }
        }
        return u;
      };
    return i(r, 0);
  },
  Zg = Ot("AsyncFunction"),
  ey = (r) => r && (lo(r) || rt(r)) && rt(r.then) && rt(r.catch),
  Td = ((r, l) =>
    r
      ? setImmediate
      : l
        ? ((i, u) => (
            An.addEventListener(
              "message",
              ({ source: c, data: d }) => {
                c === An && d === i && u.length && u.shift()();
              },
              !1,
            ),
            (c) => {
              (u.push(c), An.postMessage(i, "*"));
            }
          ))(`axios@${Math.random()}`, [])
        : (i) => setTimeout(i))(
    typeof setImmediate == "function",
    rt(An.postMessage),
  ),
  ty =
    typeof queueMicrotask < "u"
      ? queueMicrotask.bind(An)
      : (typeof process < "u" && process.nextTick) || Td,
  ny = (r) => r != null && rt(r[Ml]),
  N = {
    isArray: dr,
    isArrayBuffer: Rd,
    isBuffer: oo,
    isFormData: Ng,
    isArrayBufferView: gg,
    isString: yg,
    isNumber: Pd,
    isBoolean: vg,
    isObject: lo,
    isPlainObject: _l,
    isEmptyObject: wg,
    isReadableStream: Lg,
    isRequest: Tg,
    isResponse: jg,
    isHeaders: zg,
    isUndefined: ur,
    isDate: xg,
    isFile: Sg,
    isReactNativeBlob: kg,
    isReactNative: Eg,
    isBlob: Cg,
    isRegExp: bg,
    isFunction: rt,
    isStream: Rg,
    isURLSearchParams: Og,
    isTypedArray: $g,
    isFileList: _g,
    forEach: io,
    merge: na,
    extend: Fg,
    trim: Ag,
    stripBOM: Dg,
    inherits: Ig,
    toFlatObject: Ug,
    kindOf: Bl,
    kindOfTest: Ot,
    endsWith: Mg,
    toArray: Bg,
    forEachEntry: Wg,
    matchAll: Vg,
    isHTMLForm: Hg,
    hasOwnProperty: Bf,
    hasOwnProp: Bf,
    reduceDescriptors: Ld,
    freezeMethods: Qg,
    toObjectSet: Kg,
    toCamelCase: qg,
    noop: Jg,
    toFiniteNumber: Gg,
    findKey: Nd,
    global: An,
    isContextDefined: Od,
    isSpecCompliantForm: Xg,
    toJSONObject: Yg,
    isAsyncFn: Zg,
    isThenable: ey,
    setImmediate: Td,
    asap: ty,
    isIterable: ny,
  };
let Z = class jd extends Error {
  static from(l, i, u, c, d, p) {
    const h = new jd(l.message, i || l.code, u, c, d);
    return (
      (h.cause = l),
      (h.name = l.name),
      l.status != null && h.status == null && (h.status = l.status),
      p && Object.assign(h, p),
      h
    );
  }
  constructor(l, i, u, c, d) {
    (super(l),
      Object.defineProperty(this, "message", {
        value: l,
        enumerable: !0,
        writable: !0,
        configurable: !0,
      }),
      (this.name = "AxiosError"),
      (this.isAxiosError = !0),
      i && (this.code = i),
      u && (this.config = u),
      c && (this.request = c),
      d && ((this.response = d), (this.status = d.status)));
  }
  toJSON() {
    return {
      message: this.message,
      name: this.name,
      description: this.description,
      number: this.number,
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      config: N.toJSONObject(this.config),
      code: this.code,
      status: this.status,
    };
  }
};
Z.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
Z.ERR_BAD_OPTION = "ERR_BAD_OPTION";
Z.ECONNABORTED = "ECONNABORTED";
Z.ETIMEDOUT = "ETIMEDOUT";
Z.ERR_NETWORK = "ERR_NETWORK";
Z.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
Z.ERR_DEPRECATED = "ERR_DEPRECATED";
Z.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
Z.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
Z.ERR_CANCELED = "ERR_CANCELED";
Z.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
Z.ERR_INVALID_URL = "ERR_INVALID_URL";
const ry = null;
function ra(r) {
  return N.isPlainObject(r) || N.isArray(r);
}
function zd(r) {
  return N.endsWith(r, "[]") ? r.slice(0, -2) : r;
}
function Vs(r, l, i) {
  return r
    ? r
        .concat(l)
        .map(function (c, d) {
          return ((c = zd(c)), !i && d ? "[" + c + "]" : c);
        })
        .join(i ? "." : "")
    : l;
}
function oy(r) {
  return N.isArray(r) && !r.some(ra);
}
const ly = N.toFlatObject(N, {}, null, function (l) {
  return /^is[A-Z]/.test(l);
});
function Wl(r, l, i) {
  if (!N.isObject(r)) throw new TypeError("target must be an object");
  ((l = l || new FormData()),
    (i = N.toFlatObject(
      i,
      { metaTokens: !0, dots: !1, indexes: !1 },
      !1,
      function (j, _) {
        return !N.isUndefined(_[j]);
      },
    )));
  const u = i.metaTokens,
    c = i.visitor || w,
    d = i.dots,
    p = i.indexes,
    g = (i.Blob || (typeof Blob < "u" && Blob)) && N.isSpecCompliantForm(l);
  if (!N.isFunction(c)) throw new TypeError("visitor must be a function");
  function y(P) {
    if (P === null) return "";
    if (N.isDate(P)) return P.toISOString();
    if (N.isBoolean(P)) return P.toString();
    if (!g && N.isBlob(P))
      throw new Z("Blob is not supported. Use a Buffer instead.");
    return N.isArrayBuffer(P) || N.isTypedArray(P)
      ? g && typeof Blob == "function"
        ? new Blob([P])
        : Buffer.from(P)
      : P;
  }
  function w(P, j, _) {
    let K = P;
    if (N.isReactNative(l) && N.isReactNativeBlob(P))
      return (l.append(Vs(_, j, d), y(P)), !1);
    if (P && !_ && typeof P == "object") {
      if (N.endsWith(j, "{}"))
        ((j = u ? j : j.slice(0, -2)), (P = JSON.stringify(P)));
      else if (
        (N.isArray(P) && oy(P)) ||
        ((N.isFileList(P) || N.endsWith(j, "[]")) && (K = N.toArray(P)))
      )
        return (
          (j = zd(j)),
          K.forEach(function (W, Q) {
            !(N.isUndefined(W) || W === null) &&
              l.append(
                p === !0 ? Vs([j], Q, d) : p === null ? j : j + "[]",
                y(W),
              );
          }),
          !1
        );
    }
    return ra(P) ? !0 : (l.append(Vs(_, j, d), y(P)), !1);
  }
  const S = [],
    L = Object.assign(ly, {
      defaultVisitor: w,
      convertValue: y,
      isVisitable: ra,
    });
  function U(P, j) {
    if (!N.isUndefined(P)) {
      if (S.indexOf(P) !== -1)
        throw Error("Circular reference detected in " + j.join("."));
      (S.push(P),
        N.forEach(P, function (K, J) {
          (!(N.isUndefined(K) || K === null) &&
            c.call(l, K, N.isString(J) ? J.trim() : J, j, L)) === !0 &&
            U(K, j ? j.concat(J) : [J]);
        }),
        S.pop());
    }
  }
  if (!N.isObject(r)) throw new TypeError("data must be an object");
  return (U(r), l);
}
function $f(r) {
  const l = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0",
  };
  return encodeURIComponent(r).replace(/[!'()~]|%20|%00/g, function (u) {
    return l[u];
  });
}
function pa(r, l) {
  ((this._pairs = []), r && Wl(r, this, l));
}
const Ad = pa.prototype;
Ad.append = function (l, i) {
  this._pairs.push([l, i]);
};
Ad.toString = function (l) {
  const i = l
    ? function (u) {
        return l.call(this, u, $f);
      }
    : $f;
  return this._pairs
    .map(function (c) {
      return i(c[0]) + "=" + i(c[1]);
    }, "")
    .join("&");
};
function iy(r) {
  return encodeURIComponent(r)
    .replace(/%3A/gi, ":")
    .replace(/%24/g, "$")
    .replace(/%2C/gi, ",")
    .replace(/%20/g, "+");
}
function Fd(r, l, i) {
  if (!l) return r;
  const u = (i && i.encode) || iy,
    c = N.isFunction(i) ? { serialize: i } : i,
    d = c && c.serialize;
  let p;
  if (
    (d
      ? (p = d(l, c))
      : (p = N.isURLSearchParams(l) ? l.toString() : new pa(l, c).toString(u)),
    p)
  ) {
    const h = r.indexOf("#");
    (h !== -1 && (r = r.slice(0, h)),
      (r += (r.indexOf("?") === -1 ? "?" : "&") + p));
  }
  return r;
}
class Wf {
  constructor() {
    this.handlers = [];
  }
  use(l, i, u) {
    return (
      this.handlers.push({
        fulfilled: l,
        rejected: i,
        synchronous: u ? u.synchronous : !1,
        runWhen: u ? u.runWhen : null,
      }),
      this.handlers.length - 1
    );
  }
  eject(l) {
    this.handlers[l] && (this.handlers[l] = null);
  }
  clear() {
    this.handlers && (this.handlers = []);
  }
  forEach(l) {
    N.forEach(this.handlers, function (u) {
      u !== null && l(u);
    });
  }
}
const ha = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1,
    legacyInterceptorReqResOrdering: !0,
  },
  sy = typeof URLSearchParams < "u" ? URLSearchParams : pa,
  ay = typeof FormData < "u" ? FormData : null,
  uy = typeof Blob < "u" ? Blob : null,
  cy = {
    isBrowser: !0,
    classes: { URLSearchParams: sy, FormData: ay, Blob: uy },
    protocols: ["http", "https", "file", "blob", "url", "data"],
  },
  ma = typeof window < "u" && typeof document < "u",
  oa = (typeof navigator == "object" && navigator) || void 0,
  fy =
    ma &&
    (!oa || ["ReactNative", "NativeScript", "NS"].indexOf(oa.product) < 0),
  dy =
    typeof WorkerGlobalScope < "u" &&
    self instanceof WorkerGlobalScope &&
    typeof self.importScripts == "function",
  py = (ma && window.location.href) || "http://localhost",
  hy = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        hasBrowserEnv: ma,
        hasStandardBrowserEnv: fy,
        hasStandardBrowserWebWorkerEnv: dy,
        navigator: oa,
        origin: py,
      },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  ),
  be = { ...hy, ...cy };
function my(r, l) {
  return Wl(r, new be.classes.URLSearchParams(), {
    visitor: function (i, u, c, d) {
      return be.isNode && N.isBuffer(i)
        ? (this.append(u, i.toString("base64")), !1)
        : d.defaultVisitor.apply(this, arguments);
    },
    ...l,
  });
}
function gy(r) {
  return N.matchAll(/\w+|\[(\w*)]/g, r).map((l) =>
    l[0] === "[]" ? "" : l[1] || l[0],
  );
}
function yy(r) {
  const l = {},
    i = Object.keys(r);
  let u;
  const c = i.length;
  let d;
  for (u = 0; u < c; u++) ((d = i[u]), (l[d] = r[d]));
  return l;
}
function Dd(r) {
  function l(i, u, c, d) {
    let p = i[d++];
    if (p === "__proto__") return !0;
    const h = Number.isFinite(+p),
      g = d >= i.length;
    return (
      (p = !p && N.isArray(c) ? c.length : p),
      g
        ? (N.hasOwnProp(c, p) ? (c[p] = [c[p], u]) : (c[p] = u), !h)
        : ((!c[p] || !N.isObject(c[p])) && (c[p] = []),
          l(i, u, c[p], d) && N.isArray(c[p]) && (c[p] = yy(c[p])),
          !h)
    );
  }
  if (N.isFormData(r) && N.isFunction(r.entries)) {
    const i = {};
    return (
      N.forEachEntry(r, (u, c) => {
        l(gy(u), c, i, 0);
      }),
      i
    );
  }
  return null;
}
function vy(r, l, i) {
  if (N.isString(r))
    try {
      return ((l || JSON.parse)(r), N.trim(r));
    } catch (u) {
      if (u.name !== "SyntaxError") throw u;
    }
  return (i || JSON.stringify)(r);
}
const so = {
  transitional: ha,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function (l, i) {
      const u = i.getContentType() || "",
        c = u.indexOf("application/json") > -1,
        d = N.isObject(l);
      if ((d && N.isHTMLForm(l) && (l = new FormData(l)), N.isFormData(l)))
        return c ? JSON.stringify(Dd(l)) : l;
      if (
        N.isArrayBuffer(l) ||
        N.isBuffer(l) ||
        N.isStream(l) ||
        N.isFile(l) ||
        N.isBlob(l) ||
        N.isReadableStream(l)
      )
        return l;
      if (N.isArrayBufferView(l)) return l.buffer;
      if (N.isURLSearchParams(l))
        return (
          i.setContentType(
            "application/x-www-form-urlencoded;charset=utf-8",
            !1,
          ),
          l.toString()
        );
      let h;
      if (d) {
        if (u.indexOf("application/x-www-form-urlencoded") > -1)
          return my(l, this.formSerializer).toString();
        if ((h = N.isFileList(l)) || u.indexOf("multipart/form-data") > -1) {
          const g = this.env && this.env.FormData;
          return Wl(
            h ? { "files[]": l } : l,
            g && new g(),
            this.formSerializer,
          );
        }
      }
      return d || c ? (i.setContentType("application/json", !1), vy(l)) : l;
    },
  ],
  transformResponse: [
    function (l) {
      const i = this.transitional || so.transitional,
        u = i && i.forcedJSONParsing,
        c = this.responseType === "json";
      if (N.isResponse(l) || N.isReadableStream(l)) return l;
      if (l && N.isString(l) && ((u && !this.responseType) || c)) {
        const p = !(i && i.silentJSONParsing) && c;
        try {
          return JSON.parse(l, this.parseReviver);
        } catch (h) {
          if (p)
            throw h.name === "SyntaxError"
              ? Z.from(h, Z.ERR_BAD_RESPONSE, this, null, this.response)
              : h;
        }
      }
      return l;
    },
  ],
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: { FormData: be.classes.FormData, Blob: be.classes.Blob },
  validateStatus: function (l) {
    return l >= 200 && l < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0,
    },
  },
};
N.forEach(["delete", "get", "head", "post", "put", "patch"], (r) => {
  so.headers[r] = {};
});
const wy = N.toObjectSet([
    "age",
    "authorization",
    "content-length",
    "content-type",
    "etag",
    "expires",
    "from",
    "host",
    "if-modified-since",
    "if-unmodified-since",
    "last-modified",
    "location",
    "max-forwards",
    "proxy-authorization",
    "referer",
    "retry-after",
    "user-agent",
  ]),
  xy = (r) => {
    const l = {};
    let i, u, c;
    return (
      r &&
        r
          .split(
            `
`,
          )
          .forEach(function (p) {
            ((c = p.indexOf(":")),
              (i = p.substring(0, c).trim().toLowerCase()),
              (u = p.substring(c + 1).trim()),
              !(!i || (l[i] && wy[i])) &&
                (i === "set-cookie"
                  ? l[i]
                    ? l[i].push(u)
                    : (l[i] = [u])
                  : (l[i] = l[i] ? l[i] + ", " + u : u)));
          }),
      l
    );
  },
  Vf = Symbol("internals");
function eo(r) {
  return r && String(r).trim().toLowerCase();
}
function Rl(r) {
  return r === !1 || r == null ? r : N.isArray(r) ? r.map(Rl) : String(r);
}
function Sy(r) {
  const l = Object.create(null),
    i = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let u;
  for (; (u = i.exec(r)); ) l[u[1]] = u[2];
  return l;
}
const ky = (r) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(r.trim());
function Hs(r, l, i, u, c) {
  if (N.isFunction(u)) return u.call(this, l, i);
  if ((c && (l = i), !!N.isString(l))) {
    if (N.isString(u)) return l.indexOf(u) !== -1;
    if (N.isRegExp(u)) return u.test(l);
  }
}
function Ey(r) {
  return r
    .trim()
    .toLowerCase()
    .replace(/([a-z\d])(\w*)/g, (l, i, u) => i.toUpperCase() + u);
}
function Cy(r, l) {
  const i = N.toCamelCase(" " + l);
  ["get", "set", "has"].forEach((u) => {
    Object.defineProperty(r, u + i, {
      value: function (c, d, p) {
        return this[u].call(this, l, c, d, p);
      },
      configurable: !0,
    });
  });
}
let ot = class {
  constructor(l) {
    l && this.set(l);
  }
  set(l, i, u) {
    const c = this;
    function d(h, g, y) {
      const w = eo(g);
      if (!w) throw new Error("header name must be a non-empty string");
      const S = N.findKey(c, w);
      (!S || c[S] === void 0 || y === !0 || (y === void 0 && c[S] !== !1)) &&
        (c[S || g] = Rl(h));
    }
    const p = (h, g) => N.forEach(h, (y, w) => d(y, w, g));
    if (N.isPlainObject(l) || l instanceof this.constructor) p(l, i);
    else if (N.isString(l) && (l = l.trim()) && !ky(l)) p(xy(l), i);
    else if (N.isObject(l) && N.isIterable(l)) {
      let h = {},
        g,
        y;
      for (const w of l) {
        if (!N.isArray(w))
          throw TypeError("Object iterator must return a key-value pair");
        h[(y = w[0])] = (g = h[y])
          ? N.isArray(g)
            ? [...g, w[1]]
            : [g, w[1]]
          : w[1];
      }
      p(h, i);
    } else l != null && d(i, l, u);
    return this;
  }
  get(l, i) {
    if (((l = eo(l)), l)) {
      const u = N.findKey(this, l);
      if (u) {
        const c = this[u];
        if (!i) return c;
        if (i === !0) return Sy(c);
        if (N.isFunction(i)) return i.call(this, c, u);
        if (N.isRegExp(i)) return i.exec(c);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(l, i) {
    if (((l = eo(l)), l)) {
      const u = N.findKey(this, l);
      return !!(u && this[u] !== void 0 && (!i || Hs(this, this[u], u, i)));
    }
    return !1;
  }
  delete(l, i) {
    const u = this;
    let c = !1;
    function d(p) {
      if (((p = eo(p)), p)) {
        const h = N.findKey(u, p);
        h && (!i || Hs(u, u[h], h, i)) && (delete u[h], (c = !0));
      }
    }
    return (N.isArray(l) ? l.forEach(d) : d(l), c);
  }
  clear(l) {
    const i = Object.keys(this);
    let u = i.length,
      c = !1;
    for (; u--; ) {
      const d = i[u];
      (!l || Hs(this, this[d], d, l, !0)) && (delete this[d], (c = !0));
    }
    return c;
  }
  normalize(l) {
    const i = this,
      u = {};
    return (
      N.forEach(this, (c, d) => {
        const p = N.findKey(u, d);
        if (p) {
          ((i[p] = Rl(c)), delete i[d]);
          return;
        }
        const h = l ? Ey(d) : String(d).trim();
        (h !== d && delete i[d], (i[h] = Rl(c)), (u[h] = !0));
      }),
      this
    );
  }
  concat(...l) {
    return this.constructor.concat(this, ...l);
  }
  toJSON(l) {
    const i = Object.create(null);
    return (
      N.forEach(this, (u, c) => {
        u != null && u !== !1 && (i[c] = l && N.isArray(u) ? u.join(", ") : u);
      }),
      i
    );
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([l, i]) => l + ": " + i).join(`
`);
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(l) {
    return l instanceof this ? l : new this(l);
  }
  static concat(l, ...i) {
    const u = new this(l);
    return (i.forEach((c) => u.set(c)), u);
  }
  static accessor(l) {
    const u = (this[Vf] = this[Vf] = { accessors: {} }).accessors,
      c = this.prototype;
    function d(p) {
      const h = eo(p);
      u[h] || (Cy(c, p), (u[h] = !0));
    }
    return (N.isArray(l) ? l.forEach(d) : d(l), this);
  }
};
ot.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization",
]);
N.reduceDescriptors(ot.prototype, ({ value: r }, l) => {
  let i = l[0].toUpperCase() + l.slice(1);
  return {
    get: () => r,
    set(u) {
      this[i] = u;
    },
  };
});
N.freezeMethods(ot);
function qs(r, l) {
  const i = this || so,
    u = l || i,
    c = ot.from(u.headers);
  let d = u.data;
  return (
    N.forEach(r, function (h) {
      d = h.call(i, d, c.normalize(), l ? l.status : void 0);
    }),
    c.normalize(),
    d
  );
}
function Id(r) {
  return !!(r && r.__CANCEL__);
}
let ao = class extends Z {
  constructor(l, i, u) {
    (super(l ?? "canceled", Z.ERR_CANCELED, i, u),
      (this.name = "CanceledError"),
      (this.__CANCEL__ = !0));
  }
};
function Ud(r, l, i) {
  const u = i.config.validateStatus;
  !i.status || !u || u(i.status)
    ? r(i)
    : l(
        new Z(
          "Request failed with status code " + i.status,
          [Z.ERR_BAD_REQUEST, Z.ERR_BAD_RESPONSE][
            Math.floor(i.status / 100) - 4
          ],
          i.config,
          i.request,
          i,
        ),
      );
}
function _y(r) {
  const l = /^([-+\w]{1,25})(:?\/\/|:)/.exec(r);
  return (l && l[1]) || "";
}
function Ry(r, l) {
  r = r || 10;
  const i = new Array(r),
    u = new Array(r);
  let c = 0,
    d = 0,
    p;
  return (
    (l = l !== void 0 ? l : 1e3),
    function (g) {
      const y = Date.now(),
        w = u[d];
      (p || (p = y), (i[c] = g), (u[c] = y));
      let S = d,
        L = 0;
      for (; S !== c; ) ((L += i[S++]), (S = S % r));
      if (((c = (c + 1) % r), c === d && (d = (d + 1) % r), y - p < l)) return;
      const U = w && y - w;
      return U ? Math.round((L * 1e3) / U) : void 0;
    }
  );
}
function Py(r, l) {
  let i = 0,
    u = 1e3 / l,
    c,
    d;
  const p = (y, w = Date.now()) => {
    ((i = w), (c = null), d && (clearTimeout(d), (d = null)), r(...y));
  };
  return [
    (...y) => {
      const w = Date.now(),
        S = w - i;
      S >= u
        ? p(y, w)
        : ((c = y),
          d ||
            (d = setTimeout(() => {
              ((d = null), p(c));
            }, u - S)));
    },
    () => c && p(c),
  ];
}
const zl = (r, l, i = 3) => {
    let u = 0;
    const c = Ry(50, 250);
    return Py((d) => {
      const p = d.loaded,
        h = d.lengthComputable ? d.total : void 0,
        g = p - u,
        y = c(g),
        w = p <= h;
      u = p;
      const S = {
        loaded: p,
        total: h,
        progress: h ? p / h : void 0,
        bytes: g,
        rate: y || void 0,
        estimated: y && h && w ? (h - p) / y : void 0,
        event: d,
        lengthComputable: h != null,
        [l ? "download" : "upload"]: !0,
      };
      r(S);
    }, i);
  },
  Hf = (r, l) => {
    const i = r != null;
    return [(u) => l[0]({ lengthComputable: i, total: r, loaded: u }), l[1]];
  },
  qf =
    (r) =>
    (...l) =>
      N.asap(() => r(...l)),
  Ny = be.hasStandardBrowserEnv
    ? ((r, l) => (i) => (
        (i = new URL(i, be.origin)),
        r.protocol === i.protocol &&
          r.host === i.host &&
          (l || r.port === i.port)
      ))(
        new URL(be.origin),
        be.navigator && /(msie|trident)/i.test(be.navigator.userAgent),
      )
    : () => !0,
  Oy = be.hasStandardBrowserEnv
    ? {
        write(r, l, i, u, c, d, p) {
          if (typeof document > "u") return;
          const h = [`${r}=${encodeURIComponent(l)}`];
          (N.isNumber(i) && h.push(`expires=${new Date(i).toUTCString()}`),
            N.isString(u) && h.push(`path=${u}`),
            N.isString(c) && h.push(`domain=${c}`),
            d === !0 && h.push("secure"),
            N.isString(p) && h.push(`SameSite=${p}`),
            (document.cookie = h.join("; ")));
        },
        read(r) {
          if (typeof document > "u") return null;
          const l = document.cookie.match(
            new RegExp("(?:^|; )" + r + "=([^;]*)"),
          );
          return l ? decodeURIComponent(l[1]) : null;
        },
        remove(r) {
          this.write(r, "", Date.now() - 864e5, "/");
        },
      }
    : {
        write() {},
        read() {
          return null;
        },
        remove() {},
      };
function Ly(r) {
  return typeof r != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(r);
}
function Ty(r, l) {
  return l ? r.replace(/\/?\/$/, "") + "/" + l.replace(/^\/+/, "") : r;
}
function Md(r, l, i) {
  let u = !Ly(l);
  return r && (u || i == !1) ? Ty(r, l) : l;
}
const bf = (r) => (r instanceof ot ? { ...r } : r);
function Dn(r, l) {
  l = l || {};
  const i = {};
  function u(y, w, S, L) {
    return N.isPlainObject(y) && N.isPlainObject(w)
      ? N.merge.call({ caseless: L }, y, w)
      : N.isPlainObject(w)
        ? N.merge({}, w)
        : N.isArray(w)
          ? w.slice()
          : w;
  }
  function c(y, w, S, L) {
    if (N.isUndefined(w)) {
      if (!N.isUndefined(y)) return u(void 0, y, S, L);
    } else return u(y, w, S, L);
  }
  function d(y, w) {
    if (!N.isUndefined(w)) return u(void 0, w);
  }
  function p(y, w) {
    if (N.isUndefined(w)) {
      if (!N.isUndefined(y)) return u(void 0, y);
    } else return u(void 0, w);
  }
  function h(y, w, S) {
    if (S in l) return u(y, w);
    if (S in r) return u(void 0, y);
  }
  const g = {
    url: d,
    method: d,
    data: d,
    baseURL: p,
    transformRequest: p,
    transformResponse: p,
    paramsSerializer: p,
    timeout: p,
    timeoutMessage: p,
    withCredentials: p,
    withXSRFToken: p,
    adapter: p,
    responseType: p,
    xsrfCookieName: p,
    xsrfHeaderName: p,
    onUploadProgress: p,
    onDownloadProgress: p,
    decompress: p,
    maxContentLength: p,
    maxBodyLength: p,
    beforeRedirect: p,
    transport: p,
    httpAgent: p,
    httpsAgent: p,
    cancelToken: p,
    socketPath: p,
    responseEncoding: p,
    validateStatus: h,
    headers: (y, w, S) => c(bf(y), bf(w), S, !0),
  };
  return (
    N.forEach(Object.keys({ ...r, ...l }), function (w) {
      if (w === "__proto__" || w === "constructor" || w === "prototype") return;
      const S = N.hasOwnProp(g, w) ? g[w] : c,
        L = S(r[w], l[w], w);
      (N.isUndefined(L) && S !== h) || (i[w] = L);
    }),
    i
  );
}
const Bd = (r) => {
    const l = Dn({}, r);
    let {
      data: i,
      withXSRFToken: u,
      xsrfHeaderName: c,
      xsrfCookieName: d,
      headers: p,
      auth: h,
    } = l;
    if (
      ((l.headers = p = ot.from(p)),
      (l.url = Fd(
        Md(l.baseURL, l.url, l.allowAbsoluteUrls),
        r.params,
        r.paramsSerializer,
      )),
      h &&
        p.set(
          "Authorization",
          "Basic " +
            btoa(
              (h.username || "") +
                ":" +
                (h.password ? unescape(encodeURIComponent(h.password)) : ""),
            ),
        ),
      N.isFormData(i))
    ) {
      if (be.hasStandardBrowserEnv || be.hasStandardBrowserWebWorkerEnv)
        p.setContentType(void 0);
      else if (N.isFunction(i.getHeaders)) {
        const g = i.getHeaders(),
          y = ["content-type", "content-length"];
        Object.entries(g).forEach(([w, S]) => {
          y.includes(w.toLowerCase()) && p.set(w, S);
        });
      }
    }
    if (
      be.hasStandardBrowserEnv &&
      (u && N.isFunction(u) && (u = u(l)), u || (u !== !1 && Ny(l.url)))
    ) {
      const g = c && d && Oy.read(d);
      g && p.set(c, g);
    }
    return l;
  },
  jy = typeof XMLHttpRequest < "u",
  zy =
    jy &&
    function (r) {
      return new Promise(function (i, u) {
        const c = Bd(r);
        let d = c.data;
        const p = ot.from(c.headers).normalize();
        let { responseType: h, onUploadProgress: g, onDownloadProgress: y } = c,
          w,
          S,
          L,
          U,
          P;
        function j() {
          (U && U(),
            P && P(),
            c.cancelToken && c.cancelToken.unsubscribe(w),
            c.signal && c.signal.removeEventListener("abort", w));
        }
        let _ = new XMLHttpRequest();
        (_.open(c.method.toUpperCase(), c.url, !0), (_.timeout = c.timeout));
        function K() {
          if (!_) return;
          const W = ot.from(
              "getAllResponseHeaders" in _ && _.getAllResponseHeaders(),
            ),
            ie = {
              data:
                !h || h === "text" || h === "json"
                  ? _.responseText
                  : _.response,
              status: _.status,
              statusText: _.statusText,
              headers: W,
              config: r,
              request: _,
            };
          (Ud(
            function (ue) {
              (i(ue), j());
            },
            function (ue) {
              (u(ue), j());
            },
            ie,
          ),
            (_ = null));
        }
        ("onloadend" in _
          ? (_.onloadend = K)
          : (_.onreadystatechange = function () {
              !_ ||
                _.readyState !== 4 ||
                (_.status === 0 &&
                  !(_.responseURL && _.responseURL.indexOf("file:") === 0)) ||
                setTimeout(K);
            }),
          (_.onabort = function () {
            _ &&
              (u(new Z("Request aborted", Z.ECONNABORTED, r, _)), (_ = null));
          }),
          (_.onerror = function (Q) {
            const ie = Q && Q.message ? Q.message : "Network Error",
              he = new Z(ie, Z.ERR_NETWORK, r, _);
            ((he.event = Q || null), u(he), (_ = null));
          }),
          (_.ontimeout = function () {
            let Q = c.timeout
              ? "timeout of " + c.timeout + "ms exceeded"
              : "timeout exceeded";
            const ie = c.transitional || ha;
            (c.timeoutErrorMessage && (Q = c.timeoutErrorMessage),
              u(
                new Z(
                  Q,
                  ie.clarifyTimeoutError ? Z.ETIMEDOUT : Z.ECONNABORTED,
                  r,
                  _,
                ),
              ),
              (_ = null));
          }),
          d === void 0 && p.setContentType(null),
          "setRequestHeader" in _ &&
            N.forEach(p.toJSON(), function (Q, ie) {
              _.setRequestHeader(ie, Q);
            }),
          N.isUndefined(c.withCredentials) ||
            (_.withCredentials = !!c.withCredentials),
          h && h !== "json" && (_.responseType = c.responseType),
          y && (([L, P] = zl(y, !0)), _.addEventListener("progress", L)),
          g &&
            _.upload &&
            (([S, U] = zl(g)),
            _.upload.addEventListener("progress", S),
            _.upload.addEventListener("loadend", U)),
          (c.cancelToken || c.signal) &&
            ((w = (W) => {
              _ &&
                (u(!W || W.type ? new ao(null, r, _) : W),
                _.abort(),
                (_ = null));
            }),
            c.cancelToken && c.cancelToken.subscribe(w),
            c.signal &&
              (c.signal.aborted
                ? w()
                : c.signal.addEventListener("abort", w))));
        const J = _y(c.url);
        if (J && be.protocols.indexOf(J) === -1) {
          u(new Z("Unsupported protocol " + J + ":", Z.ERR_BAD_REQUEST, r));
          return;
        }
        _.send(d || null);
      });
    },
  Ay = (r, l) => {
    const { length: i } = (r = r ? r.filter(Boolean) : []);
    if (l || i) {
      let u = new AbortController(),
        c;
      const d = function (y) {
        if (!c) {
          ((c = !0), h());
          const w = y instanceof Error ? y : this.reason;
          u.abort(
            w instanceof Z ? w : new ao(w instanceof Error ? w.message : w),
          );
        }
      };
      let p =
        l &&
        setTimeout(() => {
          ((p = null), d(new Z(`timeout of ${l}ms exceeded`, Z.ETIMEDOUT)));
        }, l);
      const h = () => {
        r &&
          (p && clearTimeout(p),
          (p = null),
          r.forEach((y) => {
            y.unsubscribe
              ? y.unsubscribe(d)
              : y.removeEventListener("abort", d);
          }),
          (r = null));
      };
      r.forEach((y) => y.addEventListener("abort", d));
      const { signal: g } = u;
      return ((g.unsubscribe = () => N.asap(h)), g);
    }
  },
  Fy = function* (r, l) {
    let i = r.byteLength;
    if (i < l) {
      yield r;
      return;
    }
    let u = 0,
      c;
    for (; u < i; ) ((c = u + l), yield r.slice(u, c), (u = c));
  },
  Dy = async function* (r, l) {
    for await (const i of Iy(r)) yield* Fy(i, l);
  },
  Iy = async function* (r) {
    if (r[Symbol.asyncIterator]) {
      yield* r;
      return;
    }
    const l = r.getReader();
    try {
      for (;;) {
        const { done: i, value: u } = await l.read();
        if (i) break;
        yield u;
      }
    } finally {
      await l.cancel();
    }
  },
  Qf = (r, l, i, u) => {
    const c = Dy(r, l);
    let d = 0,
      p,
      h = (g) => {
        p || ((p = !0), u && u(g));
      };
    return new ReadableStream(
      {
        async pull(g) {
          try {
            const { done: y, value: w } = await c.next();
            if (y) {
              (h(), g.close());
              return;
            }
            let S = w.byteLength;
            if (i) {
              let L = (d += S);
              i(L);
            }
            g.enqueue(new Uint8Array(w));
          } catch (y) {
            throw (h(y), y);
          }
        },
        cancel(g) {
          return (h(g), c.return());
        },
      },
      { highWaterMark: 2 },
    );
  },
  Kf = 64 * 1024,
  { isFunction: El } = N,
  Uy = (({ Request: r, Response: l }) => ({ Request: r, Response: l }))(
    N.global,
  ),
  { ReadableStream: Jf, TextEncoder: Gf } = N.global,
  Xf = (r, ...l) => {
    try {
      return !!r(...l);
    } catch {
      return !1;
    }
  },
  My = (r) => {
    r = N.merge.call({ skipUndefined: !0 }, Uy, r);
    const { fetch: l, Request: i, Response: u } = r,
      c = l ? El(l) : typeof fetch == "function",
      d = El(i),
      p = El(u);
    if (!c) return !1;
    const h = c && El(Jf),
      g =
        c &&
        (typeof Gf == "function"
          ? (
              (P) => (j) =>
                P.encode(j)
            )(new Gf())
          : async (P) => new Uint8Array(await new i(P).arrayBuffer())),
      y =
        d &&
        h &&
        Xf(() => {
          let P = !1;
          const j = new i(be.origin, {
            body: new Jf(),
            method: "POST",
            get duplex() {
              return ((P = !0), "half");
            },
          }).headers.has("Content-Type");
          return P && !j;
        }),
      w = p && h && Xf(() => N.isReadableStream(new u("").body)),
      S = { stream: w && ((P) => P.body) };
    c &&
      ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((P) => {
        !S[P] &&
          (S[P] = (j, _) => {
            let K = j && j[P];
            if (K) return K.call(j);
            throw new Z(
              `Response type '${P}' is not supported`,
              Z.ERR_NOT_SUPPORT,
              _,
            );
          });
      });
    const L = async (P) => {
        if (P == null) return 0;
        if (N.isBlob(P)) return P.size;
        if (N.isSpecCompliantForm(P))
          return (
            await new i(be.origin, { method: "POST", body: P }).arrayBuffer()
          ).byteLength;
        if (N.isArrayBufferView(P) || N.isArrayBuffer(P)) return P.byteLength;
        if ((N.isURLSearchParams(P) && (P = P + ""), N.isString(P)))
          return (await g(P)).byteLength;
      },
      U = async (P, j) => {
        const _ = N.toFiniteNumber(P.getContentLength());
        return _ ?? L(j);
      };
    return async (P) => {
      let {
          url: j,
          method: _,
          data: K,
          signal: J,
          cancelToken: W,
          timeout: Q,
          onDownloadProgress: ie,
          onUploadProgress: he,
          responseType: ue,
          headers: Le,
          withCredentials: Qe = "same-origin",
          fetchOptions: $e,
        } = Bd(P),
        dt = l || fetch;
      ue = ue ? (ue + "").toLowerCase() : "text";
      let Ke = Ay([J, W && W.toAbortSignal()], Q),
        je = null;
      const ze =
        Ke &&
        Ke.unsubscribe &&
        (() => {
          Ke.unsubscribe();
        });
      let lt;
      try {
        if (
          he &&
          y &&
          _ !== "get" &&
          _ !== "head" &&
          (lt = await U(Le, K)) !== 0
        ) {
          let k = new i(j, { method: "POST", body: K, duplex: "half" }),
            z;
          if (
            (N.isFormData(K) &&
              (z = k.headers.get("content-type")) &&
              Le.setContentType(z),
            k.body)
          ) {
            const [te, ne] = Hf(lt, zl(qf(he)));
            K = Qf(k.body, Kf, te, ne);
          }
        }
        N.isString(Qe) || (Qe = Qe ? "include" : "omit");
        const ce = d && "credentials" in i.prototype,
          ye = {
            ...$e,
            signal: Ke,
            method: _.toUpperCase(),
            headers: Le.normalize().toJSON(),
            body: K,
            duplex: "half",
            credentials: ce ? Qe : void 0,
          };
        je = d && new i(j, ye);
        let M = await (d ? dt(je, $e) : dt(j, ye));
        const G = w && (ue === "stream" || ue === "response");
        if (w && (ie || (G && ze))) {
          const k = {};
          ["status", "statusText", "headers"].forEach((oe) => {
            k[oe] = M[oe];
          });
          const z = N.toFiniteNumber(M.headers.get("content-length")),
            [te, ne] = (ie && Hf(z, zl(qf(ie), !0))) || [];
          M = new u(
            Qf(M.body, Kf, te, () => {
              (ne && ne(), ze && ze());
            }),
            k,
          );
        }
        ue = ue || "text";
        let $ = await S[N.findKey(S, ue) || "text"](M, P);
        return (
          !G && ze && ze(),
          await new Promise((k, z) => {
            Ud(k, z, {
              data: $,
              headers: ot.from(M.headers),
              status: M.status,
              statusText: M.statusText,
              config: P,
              request: je,
            });
          })
        );
      } catch (ce) {
        throw (
          ze && ze(),
          ce && ce.name === "TypeError" && /Load failed|fetch/i.test(ce.message)
            ? Object.assign(
                new Z("Network Error", Z.ERR_NETWORK, P, je, ce && ce.response),
                { cause: ce.cause || ce },
              )
            : Z.from(ce, ce && ce.code, P, je, ce && ce.response)
        );
      }
    };
  },
  By = new Map(),
  $d = (r) => {
    let l = (r && r.env) || {};
    const { fetch: i, Request: u, Response: c } = l,
      d = [u, c, i];
    let p = d.length,
      h = p,
      g,
      y,
      w = By;
    for (; h--; )
      ((g = d[h]),
        (y = w.get(g)),
        y === void 0 && w.set(g, (y = h ? new Map() : My(l))),
        (w = y));
    return y;
  };
$d();
const ga = { http: ry, xhr: zy, fetch: { get: $d } };
N.forEach(ga, (r, l) => {
  if (r) {
    try {
      Object.defineProperty(r, "name", { value: l });
    } catch {}
    Object.defineProperty(r, "adapterName", { value: l });
  }
});
const Yf = (r) => `- ${r}`,
  $y = (r) => N.isFunction(r) || r === null || r === !1;
function Wy(r, l) {
  r = N.isArray(r) ? r : [r];
  const { length: i } = r;
  let u, c;
  const d = {};
  for (let p = 0; p < i; p++) {
    u = r[p];
    let h;
    if (
      ((c = u),
      !$y(u) && ((c = ga[(h = String(u)).toLowerCase()]), c === void 0))
    )
      throw new Z(`Unknown adapter '${h}'`);
    if (c && (N.isFunction(c) || (c = c.get(l)))) break;
    d[h || "#" + p] = c;
  }
  if (!c) {
    const p = Object.entries(d).map(
      ([g, y]) =>
        `adapter ${g} ` +
        (y === !1
          ? "is not supported by the environment"
          : "is not available in the build"),
    );
    let h = i
      ? p.length > 1
        ? `since :
` +
          p.map(Yf).join(`
`)
        : " " + Yf(p[0])
      : "as no adapter specified";
    throw new Z(
      "There is no suitable adapter to dispatch the request " + h,
      "ERR_NOT_SUPPORT",
    );
  }
  return c;
}
const Wd = { getAdapter: Wy, adapters: ga };
function bs(r) {
  if (
    (r.cancelToken && r.cancelToken.throwIfRequested(),
    r.signal && r.signal.aborted)
  )
    throw new ao(null, r);
}
function Zf(r) {
  return (
    bs(r),
    (r.headers = ot.from(r.headers)),
    (r.data = qs.call(r, r.transformRequest)),
    ["post", "put", "patch"].indexOf(r.method) !== -1 &&
      r.headers.setContentType("application/x-www-form-urlencoded", !1),
    Wd.getAdapter(
      r.adapter || so.adapter,
      r,
    )(r).then(
      function (u) {
        return (
          bs(r),
          (u.data = qs.call(r, r.transformResponse, u)),
          (u.headers = ot.from(u.headers)),
          u
        );
      },
      function (u) {
        return (
          Id(u) ||
            (bs(r),
            u &&
              u.response &&
              ((u.response.data = qs.call(r, r.transformResponse, u.response)),
              (u.response.headers = ot.from(u.response.headers)))),
          Promise.reject(u)
        );
      },
    )
  );
}
const Vd = "1.13.6",
  Vl = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach(
  (r, l) => {
    Vl[r] = function (u) {
      return typeof u === r || "a" + (l < 1 ? "n " : " ") + r;
    };
  },
);
const ed = {};
Vl.transitional = function (l, i, u) {
  function c(d, p) {
    return (
      "[Axios v" +
      Vd +
      "] Transitional option '" +
      d +
      "'" +
      p +
      (u ? ". " + u : "")
    );
  }
  return (d, p, h) => {
    if (l === !1)
      throw new Z(
        c(p, " has been removed" + (i ? " in " + i : "")),
        Z.ERR_DEPRECATED,
      );
    return (
      i &&
        !ed[p] &&
        ((ed[p] = !0),
        console.warn(
          c(
            p,
            " has been deprecated since v" +
              i +
              " and will be removed in the near future",
          ),
        )),
      l ? l(d, p, h) : !0
    );
  };
};
Vl.spelling = function (l) {
  return (i, u) => (console.warn(`${u} is likely a misspelling of ${l}`), !0);
};
function Vy(r, l, i) {
  if (typeof r != "object")
    throw new Z("options must be an object", Z.ERR_BAD_OPTION_VALUE);
  const u = Object.keys(r);
  let c = u.length;
  for (; c-- > 0; ) {
    const d = u[c],
      p = l[d];
    if (p) {
      const h = r[d],
        g = h === void 0 || p(h, d, r);
      if (g !== !0)
        throw new Z("option " + d + " must be " + g, Z.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (i !== !0) throw new Z("Unknown option " + d, Z.ERR_BAD_OPTION);
  }
}
const Pl = { assertOptions: Vy, validators: Vl },
  wt = Pl.validators;
let Fn = class {
  constructor(l) {
    ((this.defaults = l || {}),
      (this.interceptors = { request: new Wf(), response: new Wf() }));
  }
  async request(l, i) {
    try {
      return await this._request(l, i);
    } catch (u) {
      if (u instanceof Error) {
        let c = {};
        Error.captureStackTrace
          ? Error.captureStackTrace(c)
          : (c = new Error());
        const d = c.stack ? c.stack.replace(/^.+\n/, "") : "";
        try {
          u.stack
            ? d &&
              !String(u.stack).endsWith(d.replace(/^.+\n.+\n/, "")) &&
              (u.stack +=
                `
` + d)
            : (u.stack = d);
        } catch {}
      }
      throw u;
    }
  }
  _request(l, i) {
    (typeof l == "string" ? ((i = i || {}), (i.url = l)) : (i = l || {}),
      (i = Dn(this.defaults, i)));
    const { transitional: u, paramsSerializer: c, headers: d } = i;
    (u !== void 0 &&
      Pl.assertOptions(
        u,
        {
          silentJSONParsing: wt.transitional(wt.boolean),
          forcedJSONParsing: wt.transitional(wt.boolean),
          clarifyTimeoutError: wt.transitional(wt.boolean),
          legacyInterceptorReqResOrdering: wt.transitional(wt.boolean),
        },
        !1,
      ),
      c != null &&
        (N.isFunction(c)
          ? (i.paramsSerializer = { serialize: c })
          : Pl.assertOptions(
              c,
              { encode: wt.function, serialize: wt.function },
              !0,
            )),
      i.allowAbsoluteUrls !== void 0 ||
        (this.defaults.allowAbsoluteUrls !== void 0
          ? (i.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls)
          : (i.allowAbsoluteUrls = !0)),
      Pl.assertOptions(
        i,
        {
          baseUrl: wt.spelling("baseURL"),
          withXsrfToken: wt.spelling("withXSRFToken"),
        },
        !0,
      ),
      (i.method = (i.method || this.defaults.method || "get").toLowerCase()));
    let p = d && N.merge(d.common, d[i.method]);
    (d &&
      N.forEach(
        ["delete", "get", "head", "post", "put", "patch", "common"],
        (P) => {
          delete d[P];
        },
      ),
      (i.headers = ot.concat(p, d)));
    const h = [];
    let g = !0;
    this.interceptors.request.forEach(function (j) {
      if (typeof j.runWhen == "function" && j.runWhen(i) === !1) return;
      g = g && j.synchronous;
      const _ = i.transitional || ha;
      _ && _.legacyInterceptorReqResOrdering
        ? h.unshift(j.fulfilled, j.rejected)
        : h.push(j.fulfilled, j.rejected);
    });
    const y = [];
    this.interceptors.response.forEach(function (j) {
      y.push(j.fulfilled, j.rejected);
    });
    let w,
      S = 0,
      L;
    if (!g) {
      const P = [Zf.bind(this), void 0];
      for (
        P.unshift(...h), P.push(...y), L = P.length, w = Promise.resolve(i);
        S < L;
      )
        w = w.then(P[S++], P[S++]);
      return w;
    }
    L = h.length;
    let U = i;
    for (; S < L; ) {
      const P = h[S++],
        j = h[S++];
      try {
        U = P(U);
      } catch (_) {
        j.call(this, _);
        break;
      }
    }
    try {
      w = Zf.call(this, U);
    } catch (P) {
      return Promise.reject(P);
    }
    for (S = 0, L = y.length; S < L; ) w = w.then(y[S++], y[S++]);
    return w;
  }
  getUri(l) {
    l = Dn(this.defaults, l);
    const i = Md(l.baseURL, l.url, l.allowAbsoluteUrls);
    return Fd(i, l.params, l.paramsSerializer);
  }
};
N.forEach(["delete", "get", "head", "options"], function (l) {
  Fn.prototype[l] = function (i, u) {
    return this.request(
      Dn(u || {}, { method: l, url: i, data: (u || {}).data }),
    );
  };
});
N.forEach(["post", "put", "patch"], function (l) {
  function i(u) {
    return function (d, p, h) {
      return this.request(
        Dn(h || {}, {
          method: l,
          headers: u ? { "Content-Type": "multipart/form-data" } : {},
          url: d,
          data: p,
        }),
      );
    };
  }
  ((Fn.prototype[l] = i()), (Fn.prototype[l + "Form"] = i(!0)));
});
let Hy = class Hd {
  constructor(l) {
    if (typeof l != "function")
      throw new TypeError("executor must be a function.");
    let i;
    this.promise = new Promise(function (d) {
      i = d;
    });
    const u = this;
    (this.promise.then((c) => {
      if (!u._listeners) return;
      let d = u._listeners.length;
      for (; d-- > 0; ) u._listeners[d](c);
      u._listeners = null;
    }),
      (this.promise.then = (c) => {
        let d;
        const p = new Promise((h) => {
          (u.subscribe(h), (d = h));
        }).then(c);
        return (
          (p.cancel = function () {
            u.unsubscribe(d);
          }),
          p
        );
      }),
      l(function (d, p, h) {
        u.reason || ((u.reason = new ao(d, p, h)), i(u.reason));
      }));
  }
  throwIfRequested() {
    if (this.reason) throw this.reason;
  }
  subscribe(l) {
    if (this.reason) {
      l(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(l) : (this._listeners = [l]);
  }
  unsubscribe(l) {
    if (!this._listeners) return;
    const i = this._listeners.indexOf(l);
    i !== -1 && this._listeners.splice(i, 1);
  }
  toAbortSignal() {
    const l = new AbortController(),
      i = (u) => {
        l.abort(u);
      };
    return (
      this.subscribe(i),
      (l.signal.unsubscribe = () => this.unsubscribe(i)),
      l.signal
    );
  }
  static source() {
    let l;
    return {
      token: new Hd(function (c) {
        l = c;
      }),
      cancel: l,
    };
  }
};
function qy(r) {
  return function (i) {
    return r.apply(null, i);
  };
}
function by(r) {
  return N.isObject(r) && r.isAxiosError === !0;
}
const la = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526,
};
Object.entries(la).forEach(([r, l]) => {
  la[l] = r;
});
function qd(r) {
  const l = new Fn(r),
    i = Cd(Fn.prototype.request, l);
  return (
    N.extend(i, Fn.prototype, l, { allOwnKeys: !0 }),
    N.extend(i, l, null, { allOwnKeys: !0 }),
    (i.create = function (c) {
      return qd(Dn(r, c));
    }),
    i
  );
}
const Oe = qd(so);
Oe.Axios = Fn;
Oe.CanceledError = ao;
Oe.CancelToken = Hy;
Oe.isCancel = Id;
Oe.VERSION = Vd;
Oe.toFormData = Wl;
Oe.AxiosError = Z;
Oe.Cancel = Oe.CanceledError;
Oe.all = function (l) {
  return Promise.all(l);
};
Oe.spread = qy;
Oe.isAxiosError = by;
Oe.mergeConfig = Dn;
Oe.AxiosHeaders = ot;
Oe.formToJSON = (r) => Dd(N.isHTMLForm(r) ? new FormData(r) : r);
Oe.getAdapter = Wd.getAdapter;
Oe.HttpStatusCode = la;
Oe.default = Oe;
const {
    Axios: Mv,
    AxiosError: Bv,
    CanceledError: $v,
    isCancel: Wv,
    CancelToken: Vv,
    VERSION: Hv,
    all: qv,
    Cancel: bv,
    isAxiosError: Qv,
    spread: Kv,
    toFormData: Jv,
    AxiosHeaders: Gv,
    HttpStatusCode: Xv,
    formToJSON: Yv,
    getAdapter: Zv,
    mergeConfig: e1,
  } = Oe,
  Pt = {
    token: "retail_token",
    user: "retail_user",
    cart: "retail_cart",
    orders: "retail_orders",
  },
  t1 = ["All", "Pizza", "Cold Drinks", "Breads"],
  n1 = 6,
  td = [
    { label: "Home", path: "/" },
    { label: "Menu", path: "/menu" },
    { label: "Orders", path: "/orders" },
  ],
  r1 = [
    {
      title: "Pizza",
      description:
        "Stone-baked classics with loaded toppings and fast delivery.",
      accent: "from-blue-100 via-white to-green-50",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Cold Drinks",
      description:
        "Chilled favorites and sparkling refreshers for every combo.",
      accent: "from-green-100 via-white to-blue-50",
      image:
        "https://images.unsplash.com/photo-1622484212850-eb596d769edc?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Breads",
      description:
        "Warm, buttery sides that round out every order beautifully.",
      accent: "from-slate-100 via-white to-blue-50",
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
    },
  ],
  o1 = [
    {
      id: "pizza-1",
      name: "Margherita",
      category: "Pizza",
      price: 8.99,
      rating: 4.7,
      stock: 24,
      prepTime: "20 mins",
      featured: !0,
      description:
        "Classic tomato sauce, creamy mozzarella, fresh basil, and a crisp thin crust.",
      image:
        "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "pizza-2",
      name: "Pepperoni",
      category: "Pizza",
      price: 10.49,
      rating: 4.9,
      stock: 19,
      prepTime: "22 mins",
      featured: !0,
      description:
        "Crowd-favorite pizza layered with zesty pepperoni, mozzarella, and rich sauce.",
      image:
        "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "pizza-3",
      name: "Farmhouse",
      category: "Pizza",
      price: 11.99,
      rating: 4.8,
      stock: 16,
      prepTime: "24 mins",
      featured: !0,
      description:
        "Garden-fresh capsicum, onions, tomatoes, mushrooms, and mozzarella on hand-tossed dough.",
      image:
        "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "drink-1",
      name: "Coca Cola",
      category: "Cold Drinks",
      price: 2.49,
      rating: 4.6,
      stock: 42,
      prepTime: "5 mins",
      featured: !1,
      description:
        "Ice-cold Coca Cola served in a chilled bottle for maximum fizz.",
      image:
        "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "drink-2",
      name: "Sprite",
      category: "Cold Drinks",
      price: 2.29,
      rating: 4.5,
      stock: 37,
      prepTime: "5 mins",
      featured: !1,
      description:
        "Refreshing lemon-lime soda with a crisp finish and cool sparkle.",
      image:
        "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "drink-3",
      name: "Lemon Soda",
      category: "Cold Drinks",
      price: 2.79,
      rating: 4.4,
      stock: 28,
      prepTime: "6 mins",
      featured: !0,
      description:
        "House-style lemon soda with tangy citrus, mint, and chilled sparkling water.",
      image:
        "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "bread-1",
      name: "Garlic Bread",
      category: "Breads",
      price: 4.99,
      rating: 4.8,
      stock: 31,
      prepTime: "12 mins",
      featured: !1,
      description:
        "Golden toasted bread brushed with garlic butter, parsley, and herbs.",
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "bread-2",
      name: "Cheese Bread",
      category: "Breads",
      price: 5.49,
      rating: 4.9,
      stock: 21,
      prepTime: "14 mins",
      featured: !0,
      description:
        "Soft bread baked with melted cheese, herbs, and a lightly crisp crust.",
      image:
        "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "bread-3",
      name: "Butter Bun",
      category: "Breads",
      price: 3.99,
      rating: 4.3,
      stock: 34,
      prepTime: "10 mins",
      featured: !1,
      description:
        "Pillowy soft bun glazed with butter and served warm and fluffy.",
      image:
        "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=900&q=80",
    },
  ],
  l1 = [
    {
      id: "ORD-1024",
      createdAt: "2026-03-10T12:30:00.000Z",
      status: "Delivered",
      total: 21.47,
      items: [
        { id: "pizza-2", name: "Pepperoni", quantity: 1, price: 10.49 },
        { id: "drink-1", name: "Coca Cola", quantity: 2, price: 2.49 },
        { id: "bread-1", name: "Garlic Bread", quantity: 1, price: 4.99 },
      ],
      address: {
        fullName: "Alex Johnson",
        phone: "+91 9876543210",
        street: "221 Lakeview Road",
        city: "Bengaluru",
        zipCode: "560001",
      },
    },
    {
      id: "ORD-1025",
      createdAt: "2026-03-12T18:10:00.000Z",
      status: "Preparing",
      total: 18.76,
      items: [
        { id: "pizza-1", name: "Margherita", quantity: 1, price: 8.99 },
        { id: "drink-3", name: "Lemon Soda", quantity: 1, price: 2.79 },
        { id: "bread-2", name: "Cheese Bread", quantity: 1, price: 5.49 },
      ],
      address: {
        fullName: "Alex Johnson",
        phone: "+91 9876543210",
        street: "221 Lakeview Road",
        city: "Bengaluru",
        zipCode: "560001",
      },
    },
  ],
  i1 = [
    { name: "Mon", revenue: 220, orders: 18 },
    { name: "Tue", revenue: 310, orders: 24 },
    { name: "Wed", revenue: 280, orders: 22 },
    { name: "Thu", revenue: 420, orders: 30 },
    { name: "Fri", revenue: 510, orders: 37 },
    { name: "Sat", revenue: 630, orders: 44 },
    { name: "Sun", revenue: 590, orders: 41 },
  ],
  s1 = (r) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(r),
  a1 = (r) => {
    const l = r.toLowerCase();
    return l === "delivered"
      ? "status-badge bg-green-100 text-green-700"
      : l === "preparing"
        ? "status-badge bg-blue-100 text-blue-700"
        : l === "cancelled"
          ? "status-badge bg-red-100 text-red-700"
          : "status-badge bg-amber-100 text-amber-700";
  },
  pr = Oe.create({
    baseURL: "http://localhost:5000/api",
    headers: { "Content-Type": "application/json" },
  });
pr.interceptors.request.use((r) => {
  const l = localStorage.getItem(Pt.token);
  return (l && (r.headers.Authorization = `Bearer ${l}`), r);
});
const bd = (r = 400) => new Promise((l) => setTimeout(l, r)),
  Qd = (r, l = "login") => {
    var u, c, d, p;
    const i =
      r.name ??
      ((d =
        (c = (u = r.email) == null ? void 0 : u.split("@")) == null
          ? void 0
          : c[0]) == null
        ? void 0
        : d.replace(/[._-]/g, " ")) ??
      "Retail User";
    return {
      token: `mock-jwt-token-${Date.now()}`,
      user: {
        id: `user-${Date.now()}`,
        name:
          i
            .split(" ")
            .map((h) => h.charAt(0).toUpperCase() + h.slice(1))
            .join(" ") || "Retail User",
        email: r.email,
        role:
          (p = r.email) != null && p.toLowerCase().includes("admin")
            ? "admin"
            : "user",
        mode: l,
      },
    };
  },
  Qy = async (r) => {
    try {
      const { data: l } = await pr.post("/auth/login", r);
      return l;
    } catch {
      return (await bd(), Qd(r, "login"));
    }
  },
  Ky = async (r) => {
    try {
      const { data: l } = await pr.post("/auth/register", r);
      return l;
    } catch {
      return (await bd(), Qd(r, "register"));
    }
  },
  Kd = O.createContext(null),
  Jy = ({ children: r }) => {
    const [l, i] = O.useState(null),
      [u, c] = O.useState(""),
      [d, p] = O.useState(!0);
    O.useEffect(() => {
      const S = localStorage.getItem(Pt.token),
        L = localStorage.getItem(Pt.user);
      (S && L && (c(S), i(JSON.parse(L))), p(!1));
    }, []);
    const h = (S) => {
        (localStorage.setItem(Pt.token, S.token),
          localStorage.setItem(Pt.user, JSON.stringify(S.user)),
          c(S.token),
          i(S.user));
      },
      g = async (S) => {
        const L = await Qy(S);
        return (h(L), Ce.success(`Welcome back, ${L.user.name}`), L);
      },
      y = async (S) => {
        const L = await Ky(S);
        return (h(L), Ce.success("Your account has been created"), L);
      },
      w = () => {
        (localStorage.removeItem(Pt.token),
          localStorage.removeItem(Pt.user),
          i(null),
          c(""),
          Ce.success("You have been logged out"));
      };
    return T.jsx(Kd.Provider, {
      value: {
        user: l,
        token: u,
        loading: d,
        isAuthenticated: !!u,
        isAdmin: (l == null ? void 0 : l.role) === "admin",
        login: g,
        register: y,
        logout: w,
      },
      children: r,
    });
  },
  Jd = () => {
    const r = O.useContext(Kd);
    if (!r) throw new Error("useAuth must be used within an AuthProvider");
    return r;
  },
  ya = (r = 250) => new Promise((l) => setTimeout(l, r)),
  va = () => {
    const r = localStorage.getItem(Pt.cart);
    return r ? JSON.parse(r) : [];
  },
  Gd = (r) => (localStorage.setItem(Pt.cart, JSON.stringify(r)), r),
  Gy = async () => {
    try {
      const { data: r } = await pr.get("/cart");
      return (r == null ? void 0 : r.items) ?? r ?? [];
    } catch {
      return (await ya(), va());
    }
  },
  Xy = async (r) => {
    try {
      const { data: l } = await pr.post("/cart", r);
      return (l == null ? void 0 : l.items) ?? l;
    } catch {
      await ya();
      const i = va(),
        u = i.find((c) => c.id === r.id);
      return (
        u
          ? (u.quantity += r.quantity ?? 1)
          : i.push({ ...r, quantity: r.quantity ?? 1 }),
        Gd([...i])
      );
    }
  },
  Yy = async (r) => {
    try {
      const { data: l } = await pr.delete(`/cart/${r}`);
      return (l == null ? void 0 : l.items) ?? l;
    } catch {
      return (await ya(), Gd(va().filter((i) => i.id !== r)));
    }
  },
  Xd = O.createContext(null),
  Zy = ({ children: r }) => {
    const [l, i] = O.useState([]),
      [u, c] = O.useState(!0);
    (O.useEffect(() => {
      (async () => {
        const P = await Gy();
        (i(P), c(!1));
      })();
    }, []),
      O.useEffect(() => {
        u || localStorage.setItem(Pt.cart, JSON.stringify(l));
      }, [l, u]));
    const d = async (U, P = 1) => {
        const j = {
            id: U.id,
            name: U.name,
            price: U.price,
            category: U.category,
            image: U.image,
            quantity: P,
          },
          _ = await Xy(j);
        (i(_), Ce.success(`${U.name} added to cart`));
      },
      p = async (U) => {
        const P = await Yy(U);
        (i(P), Ce.success("Item removed from cart"));
      },
      h = (U, P) => {
        const j = l
          .map((_) => (_.id === U ? { ..._, quantity: Math.max(1, P) } : _))
          .filter((_) => _.quantity > 0);
        i(j);
      },
      g = () => {
        (i([]), localStorage.removeItem(Pt.cart));
      },
      y = l.reduce((U, P) => U + P.quantity, 0),
      w = l.reduce((U, P) => U + P.quantity * P.price, 0),
      S = l.length ? 2.99 : 0,
      L = w + S;
    return T.jsx(Xd.Provider, {
      value: {
        cartItems: l,
        loading: u,
        itemCount: y,
        subtotal: w,
        deliveryFee: S,
        total: L,
        addItem: d,
        removeItem: p,
        updateQuantity: h,
        clearCart: g,
      },
      children: r,
    });
  },
  ev = () => {
    const r = O.useContext(Xd);
    if (!r) throw new Error("useCart must be used within a CartProvider");
    return r;
  },
  tv = () => {
    const [r, l] = O.useState(!1),
      { itemCount: i } = ev(),
      { user: u, isAuthenticated: c, isAdmin: d, logout: p } = Jd(),
      h =
        "text-sm font-semibold text-slate-600 transition hover:text-brand-600",
      g = "text-brand-600";
    return T.jsxs("header", {
      className:
        "sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur-xl",
      children: [
        T.jsxs("div", {
          className:
            "container-shell flex h-20 items-center justify-between gap-4",
          children: [
            T.jsxs(qt, {
              to: "/",
              className: "flex items-center gap-3",
              children: [
                T.jsx("div", {
                  className:
                    "flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-xl font-bold text-white shadow-soft",
                  children: "BB",
                }),
                T.jsxs("div", {
                  children: [
                    T.jsx("p", {
                      className:
                        "font-display text-lg font-semibold text-slate-900",
                      children: "BlueBasket",
                    }),
                    T.jsx("p", {
                      className: "text-xs text-slate-500",
                      children: "Retail ordering made simple",
                    }),
                  ],
                }),
              ],
            }),
            T.jsxs("nav", {
              className: "hidden items-center gap-8 lg:flex",
              children: [
                td.map((y) =>
                  T.jsx(
                    Sl,
                    {
                      to: y.path,
                      className: ({ isActive: w }) => `${h} ${w ? g : ""}`,
                      children: y.label,
                    },
                    y.path,
                  ),
                ),
                d &&
                  T.jsx(Sl, {
                    to: "/admin",
                    className: ({ isActive: y }) => `${h} ${y ? g : ""}`,
                    children: "Admin",
                  }),
              ],
            }),
            T.jsxs("div", {
              className: "hidden items-center gap-3 lg:flex",
              children: [
                T.jsxs(qt, {
                  to: "/cart",
                  className:
                    "relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-brand-200 hover:text-brand-600",
                  children: [
                    T.jsx(Df, { className: "text-lg" }),
                    T.jsx("span", {
                      className:
                        "absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-accent-500 px-1 text-xs font-bold text-white",
                      children: i,
                    }),
                  ],
                }),
                c
                  ? T.jsxs("div", {
                      className:
                        "flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2",
                      children: [
                        T.jsxs("div", {
                          className: "hidden sm:block",
                          children: [
                            T.jsx("p", {
                              className: "text-sm font-semibold text-slate-900",
                              children: u == null ? void 0 : u.name,
                            }),
                            T.jsx("p", {
                              className: "text-xs text-slate-500 capitalize",
                              children: u == null ? void 0 : u.role,
                            }),
                          ],
                        }),
                        T.jsx("button", {
                          type: "button",
                          onClick: p,
                          className:
                            "inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition hover:bg-slate-100",
                          children: T.jsx(If, {}),
                        }),
                      ],
                    })
                  : T.jsxs(qt, {
                      to: "/login",
                      className: "button-primary gap-2",
                      children: [T.jsx(Ff, {}), "Login"],
                    }),
              ],
            }),
            T.jsx("button", {
              type: "button",
              onClick: () => l((y) => !y),
              className:
                "inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 text-slate-700 lg:hidden",
              children: r
                ? T.jsx(ig, { className: "text-xl" })
                : T.jsx(ug, { className: "text-xl" }),
            }),
          ],
        }),
        r &&
          T.jsx("div", {
            className: "border-t border-slate-100 bg-white lg:hidden",
            children: T.jsxs("div", {
              className: "container-shell space-y-4 py-5",
              children: [
                T.jsxs("div", {
                  className: "grid gap-2",
                  children: [
                    td.map((y) =>
                      T.jsx(
                        Sl,
                        {
                          to: y.path,
                          onClick: () => l(!1),
                          className: ({ isActive: w }) =>
                            `rounded-2xl px-4 py-3 text-sm font-semibold ${w ? "bg-brand-50 text-brand-600" : "text-slate-600 hover:bg-slate-50"}`,
                          children: y.label,
                        },
                        y.path,
                      ),
                    ),
                    d &&
                      T.jsx(Sl, {
                        to: "/admin",
                        onClick: () => l(!1),
                        className: ({ isActive: y }) =>
                          `rounded-2xl px-4 py-3 text-sm font-semibold ${y ? "bg-brand-50 text-brand-600" : "text-slate-600 hover:bg-slate-50"}`,
                        children: T.jsxs("span", {
                          className: "inline-flex items-center gap-2",
                          children: [T.jsx(dg, {}), "Admin"],
                        }),
                      }),
                  ],
                }),
                T.jsxs("div", {
                  className: "flex items-center gap-3",
                  children: [
                    T.jsxs(qt, {
                      to: "/cart",
                      onClick: () => l(!1),
                      className: "button-secondary flex-1 justify-center gap-2",
                      children: [T.jsx(Df, {}), "Cart (", i, ")"],
                    }),
                    c
                      ? T.jsxs("button", {
                          type: "button",
                          onClick: p,
                          className: "button-primary flex-1 gap-2",
                          children: [T.jsx(If, {}), "Logout"],
                        })
                      : T.jsxs(qt, {
                          to: "/login",
                          onClick: () => l(!1),
                          className:
                            "button-primary flex-1 justify-center gap-2",
                          children: [T.jsx(Ff, {}), "Login"],
                        }),
                  ],
                }),
              ],
            }),
          }),
      ],
    });
  },
  nv = O.lazy(() =>
    Nt(() => import("./Home-D4QGIRGV.js"), __vite__mapDeps([0, 1])),
  ),
  rv = O.lazy(() =>
    Nt(() => import("./Menu-CAcR6FCb.js"), __vite__mapDeps([2, 1, 3])),
  ),
  ov = O.lazy(() =>
    Nt(
      () => import("./ProductDetails-CjvgiWhd.js"),
      __vite__mapDeps([4, 1, 3]),
    ),
  ),
  lv = O.lazy(() => Nt(() => import("./Cart-K8DzgI_d.js"), [])),
  iv = O.lazy(() =>
    Nt(() => import("./Checkout-D4CG_C9X.js"), __vite__mapDeps([5, 6])),
  ),
  sv = O.lazy(() =>
    Nt(() => import("./Orders-vdd6Pu_A.js"), __vite__mapDeps([7, 6])),
  ),
  av = O.lazy(() => Nt(() => import("./Login-sAfK9llp.js"), [])),
  uv = O.lazy(() => Nt(() => import("./Register-B5H0aQUD.js"), [])),
  cv = O.lazy(() => Nt(() => import("./AdminDashboard-DgRqqHd_.js"), [])),
  fv = O.lazy(() => Nt(() => import("./AdminProducts-ErE4UusA.js"), [])),
  dv = O.lazy(() => Nt(() => import("./AdminOrders-CAZUGLmO.js"), [])),
  Qs = ({ children: r, adminOnly: l = !1 }) => {
    const i = wn(),
      { isAuthenticated: u, isAdmin: c, loading: d } = Jd();
    return d
      ? T.jsx(Ed, {})
      : u
        ? l && !c
          ? T.jsx(Gs, { to: "/", replace: !0 })
          : r
        : T.jsx(Gs, { to: "/login", state: { from: i.pathname }, replace: !0 });
  },
  pv = ({ children: r }) =>
    T.jsxs("div", {
      className:
        "min-h-screen bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_56%,#ffffff_100%)]",
      children: [T.jsx(tv, {}), T.jsx("main", { children: r }), T.jsx(hg, {})],
    }),
  hv = () =>
    T.jsx(pv, {
      children: T.jsx(O.Suspense, {
        fallback: T.jsx(Ed, {}),
        children: T.jsxs(Km, {
          children: [
            T.jsx(ft, { path: "/", element: T.jsx(nv, {}) }),
            T.jsx(ft, { path: "/menu", element: T.jsx(rv, {}) }),
            T.jsx(ft, { path: "/product/:id", element: T.jsx(ov, {}) }),
            T.jsx(ft, { path: "/cart", element: T.jsx(lv, {}) }),
            T.jsx(ft, { path: "/checkout", element: T.jsx(iv, {}) }),
            T.jsx(ft, { path: "/orders", element: T.jsx(sv, {}) }),
            T.jsx(ft, { path: "/login", element: T.jsx(av, {}) }),
            T.jsx(ft, { path: "/register", element: T.jsx(uv, {}) }),
            T.jsx(ft, {
              path: "/admin",
              element: T.jsx(Qs, { adminOnly: !0, children: T.jsx(cv, {}) }),
            }),
            T.jsx(ft, {
              path: "/admin/products",
              element: T.jsx(Qs, { adminOnly: !0, children: T.jsx(fv, {}) }),
            }),
            T.jsx(ft, {
              path: "/admin/orders",
              element: T.jsx(Qs, { adminOnly: !0, children: T.jsx(dv, {}) }),
            }),
            T.jsx(ft, {
              path: "*",
              element: T.jsx(Gs, { to: "/", replace: !0 }),
            }),
          ],
        }),
      }),
    });
om.createRoot(document.getElementById("root")).render(
  T.jsx(bt.StrictMode, {
    children: T.jsx(r0, {
      children: T.jsx(Jy, {
        children: T.jsxs(Zy, {
          children: [
            T.jsx(hv, {}),
            T.jsx(G0, {
              position: "top-right",
              toastOptions: {
                duration: 2500,
                style: {
                  borderRadius: "16px",
                  background: "#ffffff",
                  color: "#0f172a",
                  border: "1px solid #dbeafe",
                  boxShadow: "0 10px 24px rgba(37, 99, 235, 0.12)",
                },
              },
            }),
          ],
        }),
      }),
    }),
  }),
);
export {
  l1 as A,
  wn as B,
  r1 as C,
  mv as D,
  nd as E,
  Fv as F,
  i1 as G,
  Ov as H,
  Rv as I,
  Av as J,
  _v as K,
  qt as L,
  Nv as M,
  n1 as P,
  bt as R,
  Pt as S,
  vv as a,
  kv as b,
  Lv as c,
  o1 as d,
  Ev as e,
  t1 as f,
  Ed as g,
  jv as h,
  Tv as i,
  T as j,
  gv as k,
  ev as l,
  s1 as m,
  xv as n,
  Sv as o,
  pr as p,
  wv as q,
  O as r,
  Pv as s,
  Cv as t,
  yv as u,
  ca as v,
  Jd as w,
  zv as x,
  Ce as y,
  a1 as z,
};
