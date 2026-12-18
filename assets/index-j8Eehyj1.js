const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "",
      "assets/jsx-runtime-B-hcVAMW.js",
      "assets/account.functions-DXM6GyBj.js",
      "assets/not-found-DIgawKw1.js",
      "assets/routes-DlEeOTwj.js",
      "assets/link-BSAuHvgX.js",
      "assets/useSelector-BjlcPy-V.js",
      "assets/useRouter-BGpAXxmD.js",
      "assets/createLucideIcon-CLdWFMku.js",
      "assets/additional-contact-ClPa1Vax.js",
      "assets/ima-mentorship-BTSJNIzz.js",
      "assets/ima-community-BfVTbGcV.js",
      "",
      "assets/about-Ck7X2JWv.js",
      "",
      "assets/useNavigate-BkLYxs6i.js",
      "assets/useAuthSession-CTHKbQ4y.js",
      "assets/education-CDxOgbzd.js",
      "assets/award-B-zYG6Wn.js",
      "assets/enquire-B-qrNIxA.js",
      "assets/arrow-left-Bdt1PfM_.js",
      "assets/feedback-BitDgwkB.js",
      "assets/types-BvR4X8Ig.js",
      "assets/free-trial-CF9Fht-c.js",
      "assets/guruji-Cm7cbbkq.js",
      "assets/studio-recording-DU_0rehf.js",
      "",
      "",
      "",
      "",
    ]),
) => i.map((i) => d[i]);
import { a as e, n as t, r as n, t as r } from "./jsx-runtime-B-hcVAMW.js";
import {
  _ as i,
  a,
  c as o,
  d as s,
  f as c,
  g as l,
  h as u,
  i as d,
  l as f,
  m as p,
  n as m,
  p as h,
  r as g,
  u as _,
} from "./account.functions-DXM6GyBj.js";
import { t as v } from "./not-found-DIgawKw1.js";
import {
  C as y,
  S as b,
  T as x,
  _ as S,
  a as C,
  b as w,
  c as T,
  d as ee,
  f as te,
  g as ne,
  h as re,
  i as ie,
  l as ae,
  m as oe,
  n as se,
  o as E,
  p as D,
  r as O,
  t as ce,
  u as le,
  v as ue,
  w as de,
  y as k,
} from "./link-BSAuHvgX.js";
import { n as A, r as fe } from "./matchContext-B0YTMpvO.js";
import {
  a as pe,
  i as j,
  n as me,
  o as he,
  r as ge,
  t as _e,
} from "./preload-helper-BE4kJlZX.js";
import { n as ve, r as ye, t as be } from "./useSelector-BjlcPy-V.js";
import { n as xe, t as Se } from "./useRouter-BGpAXxmD.js";
import {
  C as Ce,
  E as we,
  T as Te,
  _ as Ee,
  a as De,
  b as Oe,
  c as ke,
  d as Ae,
  f as je,
  g as Me,
  h as Ne,
  l as Pe,
  m as Fe,
  n as Ie,
  o as Le,
  p as Re,
  t as ze,
  u as Be,
  v as Ve,
  w as He,
  y as Ue,
} from "./useAuthSession-CTHKbQ4y.js";
import { t as Ge } from "./createLucideIcon-CLdWFMku.js";
var Ke = n((e) => {
    function t(e, t) {
      var n = e.length;
      e.push(t);
      a: for (; 0 < n; ) {
        var r = (n - 1) >>> 1,
          a = e[r];
        if (0 < i(a, t)) ((e[r] = t), (e[n] = a), (n = r));
        else break a;
      }
    }
    function n(e) {
      return e.length === 0 ? null : e[0];
    }
    function r(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        a: for (var r = 0, a = e.length, o = a >>> 1; r < o; ) {
          var s = 2 * (r + 1) - 1,
            c = e[s],
            l = s + 1,
            u = e[l];
          if (0 > i(c, n))
            l < a && 0 > i(u, c)
              ? ((e[r] = u), (e[l] = n), (r = l))
              : ((e[r] = c), (e[s] = n), (r = s));
          else if (l < a && 0 > i(u, n)) ((e[r] = u), (e[l] = n), (r = l));
          else break a;
        }
      }
      return t;
    }
    function i(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n === 0 ? e.id - t.id : n;
    }
    if (
      ((e.unstable_now = void 0),
      typeof performance == `object` && typeof performance.now == `function`)
    ) {
      var a = performance;
      e.unstable_now = function () {
        return a.now();
      };
    } else {
      var o = Date,
        s = o.now();
      e.unstable_now = function () {
        return o.now() - s;
      };
    }
    var c = [],
      l = [],
      u = 1,
      d = null,
      f = 3,
      p = !1,
      m = !1,
      h = !1,
      g = !1,
      _ = typeof setTimeout == `function` ? setTimeout : null,
      v = typeof clearTimeout == `function` ? clearTimeout : null,
      y = typeof setImmediate < `u` ? setImmediate : null;
    function b(e) {
      for (var i = n(l); i !== null; ) {
        if (i.callback === null) r(l);
        else if (i.startTime <= e)
          (r(l), (i.sortIndex = i.expirationTime), t(c, i));
        else break;
        i = n(l);
      }
    }
    function x(e) {
      if (((h = !1), b(e), !m))
        if (n(c) !== null) ((m = !0), S || ((S = !0), ne()));
        else {
          var t = n(l);
          t !== null && ae(x, t.startTime - e);
        }
    }
    var S = !1,
      C = -1,
      w = 5,
      T = -1;
    function ee() {
      return g ? !0 : !(e.unstable_now() - T < w);
    }
    function te() {
      if (((g = !1), S)) {
        var t = e.unstable_now();
        T = t;
        var i = !0;
        try {
          a: {
            ((m = !1), h && ((h = !1), v(C), (C = -1)), (p = !0));
            var a = f;
            try {
              b: {
                for (
                  b(t), d = n(c);
                  d !== null && !(d.expirationTime > t && ee());
                ) {
                  var o = d.callback;
                  if (typeof o == `function`) {
                    ((d.callback = null), (f = d.priorityLevel));
                    var s = o(d.expirationTime <= t);
                    if (((t = e.unstable_now()), typeof s == `function`)) {
                      ((d.callback = s), b(t), (i = !0));
                      break b;
                    }
                    (d === n(c) && r(c), b(t));
                  } else r(c);
                  d = n(c);
                }
                if (d !== null) i = !0;
                else {
                  var u = n(l);
                  (u !== null && ae(x, u.startTime - t), (i = !1));
                }
              }
              break a;
            } finally {
              ((d = null), (f = a), (p = !1));
            }
          }
        } finally {
          i ? ne() : (S = !1);
        }
      }
    }
    var ne;
    if (typeof y == `function`)
      ne = function () {
        y(te);
      };
    else if (typeof MessageChannel < `u`) {
      var re = new MessageChannel(),
        ie = re.port2;
      ((re.port1.onmessage = te),
        (ne = function () {
          ie.postMessage(null);
        }));
    } else
      ne = function () {
        _(te, 0);
      };
    function ae(t, n) {
      C = _(function () {
        t(e.unstable_now());
      }, n);
    }
    ((e.unstable_IdlePriority = 5),
      (e.unstable_ImmediatePriority = 1),
      (e.unstable_LowPriority = 4),
      (e.unstable_NormalPriority = 3),
      (e.unstable_Profiling = null),
      (e.unstable_UserBlockingPriority = 2),
      (e.unstable_cancelCallback = function (e) {
        e.callback = null;
      }),
      (e.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e
          ? console.error(
              `forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`,
            )
          : (w = 0 < e ? Math.floor(1e3 / e) : 5);
      }),
      (e.unstable_getCurrentPriorityLevel = function () {
        return f;
      }),
      (e.unstable_next = function (e) {
        switch (f) {
          case 1:
          case 2:
          case 3:
            var t = 3;
            break;
          default:
            t = f;
        }
        var n = f;
        f = t;
        try {
          return e();
        } finally {
          f = n;
        }
      }),
      (e.unstable_requestPaint = function () {
        g = !0;
      }),
      (e.unstable_runWithPriority = function (e, t) {
        switch (e) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e = 3;
        }
        var n = f;
        f = e;
        try {
          return t();
        } finally {
          f = n;
        }
      }),
      (e.unstable_scheduleCallback = function (r, i, a) {
        var o = e.unstable_now();
        switch (
          (typeof a == `object` && a
            ? ((a = a.delay), (a = typeof a == `number` && 0 < a ? o + a : o))
            : (a = o),
          r)
        ) {
          case 1:
            var s = -1;
            break;
          case 2:
            s = 250;
            break;
          case 5:
            s = 1073741823;
            break;
          case 4:
            s = 1e4;
            break;
          default:
            s = 5e3;
        }
        return (
          (s = a + s),
          (r = {
            id: u++,
            callback: i,
            priorityLevel: r,
            startTime: a,
            expirationTime: s,
            sortIndex: -1,
          }),
          a > o
            ? ((r.sortIndex = a),
              t(l, r),
              n(c) === null &&
                r === n(l) &&
                (h ? (v(C), (C = -1)) : (h = !0), ae(x, a - o)))
            : ((r.sortIndex = s),
              t(c, r),
              m || p || ((m = !0), S || ((S = !0), ne()))),
          r
        );
      }),
      (e.unstable_shouldYield = ee),
      (e.unstable_wrapCallback = function (e) {
        var t = f;
        return function () {
          var n = f;
          f = t;
          try {
            return e.apply(this, arguments);
          } finally {
            f = n;
          }
        };
      }));
  }),
  qe = n((e, t) => {
    t.exports = Ke();
  }),
  Je = n((e) => {
    var n = t();
    function r(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function i() {}
    var a = {
        d: {
          f: i,
          r: function () {
            throw Error(r(522));
          },
          D: i,
          C: i,
          L: i,
          m: i,
          X: i,
          S: i,
          M: i,
        },
        p: 0,
        findDOMNode: null,
      },
      o = Symbol.for(`react.portal`);
    function s(e, t, n) {
      var r =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: o,
        key: r == null ? null : `` + r,
        children: e,
        containerInfo: t,
        implementation: n,
      };
    }
    var c = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function l(e, t) {
      if (e === `font`) return ``;
      if (typeof t == `string`) return t === `use-credentials` ? t : ``;
    }
    ((e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a),
      (e.createPortal = function (e, t) {
        var n =
          2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
          throw Error(r(299));
        return s(e, t, null, n);
      }),
      (e.flushSync = function (e) {
        var t = c.T,
          n = a.p;
        try {
          if (((c.T = null), (a.p = 2), e)) return e();
        } finally {
          ((c.T = t), (a.p = n), a.d.f());
        }
      }),
      (e.preconnect = function (e, t) {
        typeof e == `string` &&
          (t
            ? ((t = t.crossOrigin),
              (t =
                typeof t == `string`
                  ? t === `use-credentials`
                    ? t
                    : ``
                  : void 0))
            : (t = null),
          a.d.C(e, t));
      }),
      (e.prefetchDNS = function (e) {
        typeof e == `string` && a.d.D(e);
      }),
      (e.preinit = function (e, t) {
        if (typeof e == `string` && t && typeof t.as == `string`) {
          var n = t.as,
            r = l(n, t.crossOrigin),
            i = typeof t.integrity == `string` ? t.integrity : void 0,
            o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
          n === `style`
            ? a.d.S(
                e,
                typeof t.precedence == `string` ? t.precedence : void 0,
                { crossOrigin: r, integrity: i, fetchPriority: o },
              )
            : n === `script` &&
              a.d.X(e, {
                crossOrigin: r,
                integrity: i,
                fetchPriority: o,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              });
        }
      }),
      (e.preinitModule = function (e, t) {
        if (typeof e == `string`)
          if (typeof t == `object` && t) {
            if (t.as == null || t.as === `script`) {
              var n = l(t.as, t.crossOrigin);
              a.d.M(e, {
                crossOrigin: n,
                integrity:
                  typeof t.integrity == `string` ? t.integrity : void 0,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              });
            }
          } else t ?? a.d.M(e);
      }),
      (e.preload = function (e, t) {
        if (
          typeof e == `string` &&
          typeof t == `object` &&
          t &&
          typeof t.as == `string`
        ) {
          var n = t.as,
            r = l(n, t.crossOrigin);
          a.d.L(e, n, {
            crossOrigin: r,
            integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            nonce: typeof t.nonce == `string` ? t.nonce : void 0,
            type: typeof t.type == `string` ? t.type : void 0,
            fetchPriority:
              typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            referrerPolicy:
              typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
            imageSrcSet:
              typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
            imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
            media: typeof t.media == `string` ? t.media : void 0,
          });
        }
      }),
      (e.preloadModule = function (e, t) {
        if (typeof e == `string`)
          if (t) {
            var n = l(t.as, t.crossOrigin);
            a.d.m(e, {
              as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
              crossOrigin: n,
              integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            });
          } else a.d.m(e);
      }),
      (e.requestFormReset = function (e) {
        a.d.r(e);
      }),
      (e.unstable_batchedUpdates = function (e, t) {
        return e(t);
      }),
      (e.useFormState = function (e, t, n) {
        return c.H.useFormState(e, t, n);
      }),
      (e.useFormStatus = function () {
        return c.H.useHostTransitionStatus();
      }),
      (e.version = `19.2.8`));
  }),
  Ye = n((e, t) => {
    function n() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = Je()));
  }),
  Xe = n((e) => {
    var n = qe(),
      r = t(),
      i = Ye();
    function a(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function o(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function s(e) {
      var t = e,
        n = e;
      if (e.alternate) for (; t.return; ) t = t.return;
      else {
        e = t;
        do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
        while (e);
      }
      return t.tag === 3 ? n : null;
    }
    function c(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function l(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function u(e) {
      if (s(e) !== e) throw Error(a(188));
    }
    function d(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = s(e)), t === null)) throw Error(a(188));
        return t === e ? e : null;
      }
      for (var n = e, r = t; ; ) {
        var i = n.return;
        if (i === null) break;
        var o = i.alternate;
        if (o === null) {
          if (((r = i.return), r !== null)) {
            n = r;
            continue;
          }
          break;
        }
        if (i.child === o.child) {
          for (o = i.child; o; ) {
            if (o === n) return (u(i), e);
            if (o === r) return (u(i), t);
            o = o.sibling;
          }
          throw Error(a(188));
        }
        if (n.return !== r.return) ((n = i), (r = o));
        else {
          for (var c = !1, l = i.child; l; ) {
            if (l === n) {
              ((c = !0), (n = i), (r = o));
              break;
            }
            if (l === r) {
              ((c = !0), (r = i), (n = o));
              break;
            }
            l = l.sibling;
          }
          if (!c) {
            for (l = o.child; l; ) {
              if (l === n) {
                ((c = !0), (n = o), (r = i));
                break;
              }
              if (l === r) {
                ((c = !0), (r = o), (n = i));
                break;
              }
              l = l.sibling;
            }
            if (!c) throw Error(a(189));
          }
        }
        if (n.alternate !== r) throw Error(a(190));
      }
      if (n.tag !== 3) throw Error(a(188));
      return n.stateNode.current === n ? e : t;
    }
    function f(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null; ) {
        if (((t = f(e)), t !== null)) return t;
        e = e.sibling;
      }
      return null;
    }
    var p = Object.assign,
      m = Symbol.for(`react.element`),
      h = Symbol.for(`react.transitional.element`),
      g = Symbol.for(`react.portal`),
      _ = Symbol.for(`react.fragment`),
      v = Symbol.for(`react.strict_mode`),
      y = Symbol.for(`react.profiler`),
      b = Symbol.for(`react.consumer`),
      x = Symbol.for(`react.context`),
      S = Symbol.for(`react.forward_ref`),
      C = Symbol.for(`react.suspense`),
      w = Symbol.for(`react.suspense_list`),
      T = Symbol.for(`react.memo`),
      ee = Symbol.for(`react.lazy`),
      te = Symbol.for(`react.activity`),
      ne = Symbol.for(`react.memo_cache_sentinel`),
      re = Symbol.iterator;
    function ie(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (re && e[re]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var ae = Symbol.for(`react.client.reference`);
    function oe(e) {
      if (e == null) return null;
      if (typeof e == `function`)
        return e.$$typeof === ae ? null : e.displayName || e.name || null;
      if (typeof e == `string`) return e;
      switch (e) {
        case _:
          return `Fragment`;
        case y:
          return `Profiler`;
        case v:
          return `StrictMode`;
        case C:
          return `Suspense`;
        case w:
          return `SuspenseList`;
        case te:
          return `Activity`;
      }
      if (typeof e == `object`)
        switch (e.$$typeof) {
          case g:
            return `Portal`;
          case x:
            return e.displayName || `Context`;
          case b:
            return (e._context.displayName || `Context`) + `.Consumer`;
          case S:
            var t = e.render;
            return (
              (e = e.displayName),
              (e ||=
                ((e = t.displayName || t.name || ``),
                e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)),
              e
            );
          case T:
            return (
              (t = e.displayName || null),
              t === null ? oe(e.type) || `Memo` : t
            );
          case ee:
            ((t = e._payload), (e = e._init));
            try {
              return oe(e(t));
            } catch {}
        }
      return null;
    }
    var se = Array.isArray,
      E = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      D = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      O = { pending: !1, data: null, method: null, action: null },
      ce = [],
      le = -1;
    function ue(e) {
      return { current: e };
    }
    function de(e) {
      0 > le || ((e.current = ce[le]), (ce[le] = null), le--);
    }
    function k(e, t) {
      (le++, (ce[le] = e.current), (e.current = t));
    }
    var A = ue(null),
      fe = ue(null),
      pe = ue(null),
      j = ue(null);
    function me(e, t) {
      switch ((k(pe, t), k(fe, e), k(A, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? Vd(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI)))
            ((t = Vd(t)), (e = Hd(t, e)));
          else
            switch (e) {
              case `svg`:
                e = 1;
                break;
              case `math`:
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      (de(A), k(A, e));
    }
    function he() {
      (de(A), de(fe), de(pe));
    }
    function ge(e) {
      e.memoizedState !== null && k(j, e);
      var t = A.current,
        n = Hd(t, e.type);
      t !== n && (k(fe, e), k(A, n));
    }
    function _e(e) {
      (fe.current === e && (de(A), de(fe)),
        j.current === e && (de(j), (Qf._currentValue = O)));
    }
    var ve, ye;
    function be(e) {
      if (ve === void 0)
        try {
          throw Error();
        } catch (e) {
          var t = e.stack.trim().match(/\n( *(at )?)/);
          ((ve = (t && t[1]) || ``),
            (ye =
              -1 <
              e.stack.indexOf(`
    at`)
                ? ` (<anonymous>)`
                : -1 < e.stack.indexOf(`@`)
                  ? `@unknown:0:0`
                  : ``));
        }
      return (
        `
` +
        ve +
        e +
        ye
      );
    }
    var xe = !1;
    function Se(e, t) {
      if (!e || xe) return ``;
      xe = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var r = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var n = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(n.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == `object` && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(n, []);
                  } catch (e) {
                    var r = e;
                  }
                  Reflect.construct(e, [], n);
                } else {
                  try {
                    n.call();
                  } catch (e) {
                    r = e;
                  }
                  e.call(n.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (e) {
                  r = e;
                }
                (n = e()) &&
                  typeof n.catch == `function` &&
                  n.catch(function () {});
              }
            } catch (e) {
              if (e && r && typeof e.stack == `string`)
                return [e.stack, r.stack];
            }
            return [null, null];
          },
        };
        r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
        var i = Object.getOwnPropertyDescriptor(
          r.DetermineComponentFrameRoot,
          `name`,
        );
        i &&
          i.configurable &&
          Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
            value: `DetermineComponentFrameRoot`,
          });
        var a = r.DetermineComponentFrameRoot(),
          o = a[0],
          s = a[1];
        if (o && s) {
          var c = o.split(`
`),
            l = s.split(`
`);
          for (
            i = r = 0;
            r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);
          )
            r++;
          for (
            ;
            i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);
          )
            i++;
          if (r === c.length || i === l.length)
            for (
              r = c.length - 1, i = l.length - 1;
              1 <= r && 0 <= i && c[r] !== l[i];
            )
              i--;
          for (; 1 <= r && 0 <= i; r--, i--)
            if (c[r] !== l[i]) {
              if (r !== 1 || i !== 1)
                do
                  if ((r--, i--, 0 > i || c[r] !== l[i])) {
                    var u =
                      `
` + c[r].replace(` at new `, ` at `);
                    return (
                      e.displayName &&
                        u.includes(`<anonymous>`) &&
                        (u = u.replace(`<anonymous>`, e.displayName)),
                      u
                    );
                  }
                while (1 <= r && 0 <= i);
              break;
            }
        }
      } finally {
        ((xe = !1), (Error.prepareStackTrace = n));
      }
      return (n = e ? e.displayName || e.name : ``) ? be(n) : ``;
    }
    function Ce(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return be(e.type);
        case 16:
          return be(`Lazy`);
        case 13:
          return e.child !== t && t !== null
            ? be(`Suspense Fallback`)
            : be(`Suspense`);
        case 19:
          return be(`SuspenseList`);
        case 0:
        case 15:
          return Se(e.type, !1);
        case 11:
          return Se(e.type.render, !1);
        case 1:
          return Se(e.type, !0);
        case 31:
          return be(`Activity`);
        default:
          return ``;
      }
    }
    function we(e) {
      try {
        var t = ``,
          n = null;
        do ((t += Ce(e, n)), (n = e), (e = e.return));
        while (e);
        return t;
      } catch (e) {
        return (
          `
Error generating stack: ` +
          e.message +
          `
` +
          e.stack
        );
      }
    }
    var Te = Object.prototype.hasOwnProperty,
      Ee = n.unstable_scheduleCallback,
      De = n.unstable_cancelCallback,
      Oe = n.unstable_shouldYield,
      ke = n.unstable_requestPaint,
      Ae = n.unstable_now,
      je = n.unstable_getCurrentPriorityLevel,
      Me = n.unstable_ImmediatePriority,
      Ne = n.unstable_UserBlockingPriority,
      Pe = n.unstable_NormalPriority,
      Fe = n.unstable_LowPriority,
      Ie = n.unstable_IdlePriority,
      Le = n.log,
      Re = n.unstable_setDisableYieldValue,
      ze = null,
      Be = null;
    function Ve(e) {
      if (
        (typeof Le == `function` && Re(e),
        Be && typeof Be.setStrictMode == `function`)
      )
        try {
          Be.setStrictMode(ze, e);
        } catch {}
    }
    var He = Math.clz32 ? Math.clz32 : Ge,
      Ue = Math.log,
      We = Math.LN2;
    function Ge(e) {
      return ((e >>>= 0), e === 0 ? 32 : (31 - ((Ue(e) / We) | 0)) | 0);
    }
    var Ke = 256,
      Je = 262144,
      Xe = 4194304;
    function Ze(e) {
      var t = e & 42;
      if (t !== 0) return t;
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
          return 64;
        case 128:
          return 128;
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
          return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function Qe(e, t, n) {
      var r = e.pendingLanes;
      if (r === 0) return 0;
      var i = 0,
        a = e.suspendedLanes,
        o = e.pingedLanes;
      e = e.warmLanes;
      var s = r & 134217727;
      return (
        s === 0
          ? ((s = r & ~a),
            s === 0
              ? o === 0
                ? n || ((n = r & ~e), n !== 0 && (i = Ze(n)))
                : (i = Ze(o))
              : (i = Ze(s)))
          : ((r = s & ~a),
            r === 0
              ? ((o &= s),
                o === 0
                  ? n || ((n = s & ~e), n !== 0 && (i = Ze(n)))
                  : (i = Ze(o)))
              : (i = Ze(r))),
        i === 0
          ? 0
          : t !== 0 &&
              t !== i &&
              (t & a) === 0 &&
              ((a = i & -i), (n = t & -t), a >= n || (a === 32 && n & 4194048))
            ? t
            : i
      );
    }
    function $e(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function et(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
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
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function tt() {
      var e = Xe;
      return ((Xe <<= 1), !(Xe & 62914560) && (Xe = 4194304), e);
    }
    function nt(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function rt(e, t) {
      ((e.pendingLanes |= t),
        t !== 268435456 &&
          ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
    }
    function it(e, t, n, r, i, a) {
      var o = e.pendingLanes;
      ((e.pendingLanes = n),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.warmLanes = 0),
        (e.expiredLanes &= n),
        (e.entangledLanes &= n),
        (e.errorRecoveryDisabledLanes &= n),
        (e.shellSuspendCounter = 0));
      var s = e.entanglements,
        c = e.expirationTimes,
        l = e.hiddenUpdates;
      for (n = o & ~n; 0 < n; ) {
        var u = 31 - He(n),
          d = 1 << u;
        ((s[u] = 0), (c[u] = -1));
        var f = l[u];
        if (f !== null)
          for (l[u] = null, u = 0; u < f.length; u++) {
            var p = f[u];
            p !== null && (p.lane &= -536870913);
          }
        n &= ~d;
      }
      (r !== 0 && at(e, r, 0),
        a !== 0 &&
          i === 0 &&
          e.tag !== 0 &&
          (e.suspendedLanes |= a & ~(o & ~t)));
    }
    function at(e, t, n) {
      ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
      var r = 31 - He(t);
      ((e.entangledLanes |= t),
        (e.entanglements[r] = e.entanglements[r] | 1073741824 | (n & 261930)));
    }
    function ot(e, t) {
      var n = (e.entangledLanes |= t);
      for (e = e.entanglements; n; ) {
        var r = 31 - He(n),
          i = 1 << r;
        ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
      }
    }
    function st(e, t) {
      var n = t & -t;
      return (
        (n = n & 42 ? 1 : ct(n)),
        (n & (e.suspendedLanes | t)) === 0 ? n : 0
      );
    }
    function ct(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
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
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function lt(e) {
      return (
        (e &= -e),
        2 < e ? (8 < e ? (e & 134217727 ? 32 : 268435456) : 8) : 2
      );
    }
    function ut() {
      var e = D.p;
      return e === 0 ? ((e = window.event), e === void 0 ? 32 : mp(e.type)) : e;
    }
    function dt(e, t) {
      var n = D.p;
      try {
        return ((D.p = e), t());
      } finally {
        D.p = n;
      }
    }
    var ft = Math.random().toString(36).slice(2),
      pt = `__reactFiber$` + ft,
      mt = `__reactProps$` + ft,
      ht = `__reactContainer$` + ft,
      gt = `__reactEvents$` + ft,
      _t = `__reactListeners$` + ft,
      vt = `__reactHandles$` + ft,
      yt = `__reactResources$` + ft,
      bt = `__reactMarker$` + ft;
    function xt(e) {
      (delete e[pt], delete e[mt], delete e[gt], delete e[_t], delete e[vt]);
    }
    function St(e) {
      var t = e[pt];
      if (t) return t;
      for (var n = e.parentNode; n; ) {
        if ((t = n[ht] || n[pt])) {
          if (
            ((n = t.alternate),
            t.child !== null || (n !== null && n.child !== null))
          )
            for (e = df(e); e !== null; ) {
              if ((n = e[pt])) return n;
              e = df(e);
            }
          return t;
        }
        ((e = n), (n = e.parentNode));
      }
      return null;
    }
    function Ct(e) {
      if ((e = e[pt] || e[ht])) {
        var t = e.tag;
        if (
          t === 5 ||
          t === 6 ||
          t === 13 ||
          t === 31 ||
          t === 26 ||
          t === 27 ||
          t === 3
        )
          return e;
      }
      return null;
    }
    function wt(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(a(33));
    }
    function Tt(e) {
      var t = e[yt];
      return (
        (t ||= e[yt] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function Et(e) {
      e[bt] = !0;
    }
    var Dt = new Set(),
      Ot = {};
    function kt(e, t) {
      (At(e, t), At(e + `Capture`, t));
    }
    function At(e, t) {
      for (Ot[e] = t, e = 0; e < t.length; e++) Dt.add(t[e]);
    }
    var jt = RegExp(
        `^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`,
      ),
      Mt = {},
      Nt = {};
    function Pt(e) {
      return Te.call(Nt, e)
        ? !0
        : Te.call(Mt, e)
          ? !1
          : jt.test(e)
            ? (Nt[e] = !0)
            : ((Mt[e] = !0), !1);
    }
    function Ft(e, t, n) {
      if (Pt(t))
        if (n === null) e.removeAttribute(t);
        else {
          switch (typeof n) {
            case `undefined`:
            case `function`:
            case `symbol`:
              e.removeAttribute(t);
              return;
            case `boolean`:
              var r = t.toLowerCase().slice(0, 5);
              if (r !== `data-` && r !== `aria-`) {
                e.removeAttribute(t);
                return;
              }
          }
          e.setAttribute(t, `` + n);
        }
    }
    function It(e, t, n) {
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, `` + n);
      }
    }
    function Lt(e, t, n, r) {
      if (r === null) e.removeAttribute(n);
      else {
        switch (typeof r) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(n);
            return;
        }
        e.setAttributeNS(t, n, `` + r);
      }
    }
    function Rt(e) {
      switch (typeof e) {
        case `bigint`:
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
          return e;
        case `object`:
          return e;
        default:
          return ``;
      }
    }
    function zt(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === `input` &&
        (t === `checkbox` || t === `radio`)
      );
    }
    function Bt(e, t, n) {
      var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (
        !e.hasOwnProperty(t) &&
        r !== void 0 &&
        typeof r.get == `function` &&
        typeof r.set == `function`
      ) {
        var i = r.get,
          a = r.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return i.call(this);
            },
            set: function (e) {
              ((n = `` + e), a.call(this, e));
            },
          }),
          Object.defineProperty(e, t, { enumerable: r.enumerable }),
          {
            getValue: function () {
              return n;
            },
            setValue: function (e) {
              n = `` + e;
            },
            stopTracking: function () {
              ((e._valueTracker = null), delete e[t]);
            },
          }
        );
      }
    }
    function Vt(e) {
      if (!e._valueTracker) {
        var t = zt(e) ? `checked` : `value`;
        e._valueTracker = Bt(e, t, `` + e[t]);
      }
    }
    function Ht(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = ``;
      return (
        e && (r = zt(e) ? (e.checked ? `true` : `false`) : e.value),
        (e = r),
        e !== n && (t.setValue(e), !0)
      );
    }
    function Ut(e) {
      if (((e ||= typeof document < `u` ? document : void 0), e === void 0))
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var Wt = /[\n"\\]/g;
    function Gt(e) {
      return e.replace(Wt, function (e) {
        return `\\` + e.charCodeAt(0).toString(16) + ` `;
      });
    }
    function Kt(e, t, n, r, i, a, o, s) {
      ((e.name = ``),
        o != null &&
        typeof o != `function` &&
        typeof o != `symbol` &&
        typeof o != `boolean`
          ? (e.type = o)
          : e.removeAttribute(`type`),
        t == null
          ? (o !== `submit` && o !== `reset`) || e.removeAttribute(`value`)
          : o === `number`
            ? ((t === 0 && e.value === ``) || e.value != t) &&
              (e.value = `` + Rt(t))
            : e.value !== `` + Rt(t) && (e.value = `` + Rt(t)),
        t == null
          ? n == null
            ? r != null && e.removeAttribute(`value`)
            : Jt(e, o, Rt(n))
          : Jt(e, o, Rt(t)),
        i == null && a != null && (e.defaultChecked = !!a),
        i != null &&
          (e.checked = i && typeof i != `function` && typeof i != `symbol`),
        s != null &&
        typeof s != `function` &&
        typeof s != `symbol` &&
        typeof s != `boolean`
          ? (e.name = `` + Rt(s))
          : e.removeAttribute(`name`));
    }
    function qt(e, t, n, r, i, a, o, s) {
      if (
        (a != null &&
          typeof a != `function` &&
          typeof a != `symbol` &&
          typeof a != `boolean` &&
          (e.type = a),
        t != null || n != null)
      ) {
        if (!((a !== `submit` && a !== `reset`) || t != null)) {
          Vt(e);
          return;
        }
        ((n = n == null ? `` : `` + Rt(n)),
          (t = t == null ? n : `` + Rt(t)),
          s || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((r ??= i),
        (r = typeof r != `function` && typeof r != `symbol` && !!r),
        (e.checked = s ? e.checked : !!r),
        (e.defaultChecked = !!r),
        o != null &&
          typeof o != `function` &&
          typeof o != `symbol` &&
          typeof o != `boolean` &&
          (e.name = o),
        Vt(e));
    }
    function Jt(e, t, n) {
      (t === `number` && Ut(e.ownerDocument) === e) ||
        e.defaultValue === `` + n ||
        (e.defaultValue = `` + n);
    }
    function Yt(e, t, n, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
        for (n = 0; n < e.length; n++)
          ((i = t.hasOwnProperty(`$` + e[n].value)),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0));
      } else {
        for (n = `` + Rt(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function Xt(e, t, n) {
      if (
        t != null &&
        ((t = `` + Rt(t)), t !== e.value && (e.value = t), n == null)
      ) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
      }
      e.defaultValue = n == null ? `` : `` + Rt(n);
    }
    function Zt(e, t, n, r) {
      if (t == null) {
        if (r != null) {
          if (n != null) throw Error(a(92));
          if (se(r)) {
            if (1 < r.length) throw Error(a(93));
            r = r[0];
          }
          n = r;
        }
        ((n ??= ``), (t = n));
      }
      ((n = Rt(t)),
        (e.defaultValue = n),
        (r = e.textContent),
        r === n && r !== `` && r !== null && (e.value = r),
        Vt(e));
    }
    function Qt(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var $t = new Set(
      `animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(
        ` `,
      ),
    );
    function en(e, t, n) {
      var r = t.indexOf(`--`) === 0;
      n == null || typeof n == `boolean` || n === ``
        ? r
          ? e.setProperty(t, ``)
          : t === `float`
            ? (e.cssFloat = ``)
            : (e[t] = ``)
        : r
          ? e.setProperty(t, n)
          : typeof n != `number` || n === 0 || $t.has(t)
            ? t === `float`
              ? (e.cssFloat = n)
              : (e[t] = (`` + n).trim())
            : (e[t] = n + `px`);
    }
    function tn(e, t, n) {
      if (t != null && typeof t != `object`) throw Error(a(62));
      if (((e = e.style), n != null)) {
        for (var r in n)
          !n.hasOwnProperty(r) ||
            (t != null && t.hasOwnProperty(r)) ||
            (r.indexOf(`--`) === 0
              ? e.setProperty(r, ``)
              : r === `float`
                ? (e.cssFloat = ``)
                : (e[r] = ``));
        for (var i in t)
          ((r = t[i]), t.hasOwnProperty(i) && n[i] !== r && en(e, i, r));
      } else for (var o in t) t.hasOwnProperty(o) && en(e, o, t[o]);
    }
    function nn(e) {
      if (e.indexOf(`-`) === -1) return !1;
      switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`:
          return !1;
        default:
          return !0;
      }
    }
    var rn = new Map([
        [`acceptCharset`, `accept-charset`],
        [`htmlFor`, `for`],
        [`httpEquiv`, `http-equiv`],
        [`crossOrigin`, `crossorigin`],
        [`accentHeight`, `accent-height`],
        [`alignmentBaseline`, `alignment-baseline`],
        [`arabicForm`, `arabic-form`],
        [`baselineShift`, `baseline-shift`],
        [`capHeight`, `cap-height`],
        [`clipPath`, `clip-path`],
        [`clipRule`, `clip-rule`],
        [`colorInterpolation`, `color-interpolation`],
        [`colorInterpolationFilters`, `color-interpolation-filters`],
        [`colorProfile`, `color-profile`],
        [`colorRendering`, `color-rendering`],
        [`dominantBaseline`, `dominant-baseline`],
        [`enableBackground`, `enable-background`],
        [`fillOpacity`, `fill-opacity`],
        [`fillRule`, `fill-rule`],
        [`floodColor`, `flood-color`],
        [`floodOpacity`, `flood-opacity`],
        [`fontFamily`, `font-family`],
        [`fontSize`, `font-size`],
        [`fontSizeAdjust`, `font-size-adjust`],
        [`fontStretch`, `font-stretch`],
        [`fontStyle`, `font-style`],
        [`fontVariant`, `font-variant`],
        [`fontWeight`, `font-weight`],
        [`glyphName`, `glyph-name`],
        [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`],
        [`glyphOrientationVertical`, `glyph-orientation-vertical`],
        [`horizAdvX`, `horiz-adv-x`],
        [`horizOriginX`, `horiz-origin-x`],
        [`imageRendering`, `image-rendering`],
        [`letterSpacing`, `letter-spacing`],
        [`lightingColor`, `lighting-color`],
        [`markerEnd`, `marker-end`],
        [`markerMid`, `marker-mid`],
        [`markerStart`, `marker-start`],
        [`overlinePosition`, `overline-position`],
        [`overlineThickness`, `overline-thickness`],
        [`paintOrder`, `paint-order`],
        [`panose-1`, `panose-1`],
        [`pointerEvents`, `pointer-events`],
        [`renderingIntent`, `rendering-intent`],
        [`shapeRendering`, `shape-rendering`],
        [`stopColor`, `stop-color`],
        [`stopOpacity`, `stop-opacity`],
        [`strikethroughPosition`, `strikethrough-position`],
        [`strikethroughThickness`, `strikethrough-thickness`],
        [`strokeDasharray`, `stroke-dasharray`],
        [`strokeDashoffset`, `stroke-dashoffset`],
        [`strokeLinecap`, `stroke-linecap`],
        [`strokeLinejoin`, `stroke-linejoin`],
        [`strokeMiterlimit`, `stroke-miterlimit`],
        [`strokeOpacity`, `stroke-opacity`],
        [`strokeWidth`, `stroke-width`],
        [`textAnchor`, `text-anchor`],
        [`textDecoration`, `text-decoration`],
        [`textRendering`, `text-rendering`],
        [`transformOrigin`, `transform-origin`],
        [`underlinePosition`, `underline-position`],
        [`underlineThickness`, `underline-thickness`],
        [`unicodeBidi`, `unicode-bidi`],
        [`unicodeRange`, `unicode-range`],
        [`unitsPerEm`, `units-per-em`],
        [`vAlphabetic`, `v-alphabetic`],
        [`vHanging`, `v-hanging`],
        [`vIdeographic`, `v-ideographic`],
        [`vMathematical`, `v-mathematical`],
        [`vectorEffect`, `vector-effect`],
        [`vertAdvY`, `vert-adv-y`],
        [`vertOriginX`, `vert-origin-x`],
        [`vertOriginY`, `vert-origin-y`],
        [`wordSpacing`, `word-spacing`],
        [`writingMode`, `writing-mode`],
        [`xmlnsXlink`, `xmlns:xlink`],
        [`xHeight`, `x-height`],
      ]),
      an =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function on(e) {
      return an.test(`` + e)
        ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`
        : e;
    }
    function sn() {}
    var cn = null;
    function ln(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var un = null,
      dn = null;
    function fn(e) {
      var t = Ct(e);
      if (t && (e = t.stateNode)) {
        var n = e[mt] || null;
        a: switch (((e = t.stateNode), t.type)) {
          case `input`:
            if (
              (Kt(
                e,
                n.value,
                n.defaultValue,
                n.defaultValue,
                n.checked,
                n.defaultChecked,
                n.type,
                n.name,
              ),
              (t = n.name),
              n.type === `radio` && t != null)
            ) {
              for (n = e; n.parentNode; ) n = n.parentNode;
              for (
                n = n.querySelectorAll(
                  `input[name="` + Gt(`` + t) + `"][type="radio"]`,
                ),
                  t = 0;
                t < n.length;
                t++
              ) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                  var i = r[mt] || null;
                  if (!i) throw Error(a(90));
                  Kt(
                    r,
                    i.value,
                    i.defaultValue,
                    i.defaultValue,
                    i.checked,
                    i.defaultChecked,
                    i.type,
                    i.name,
                  );
                }
              }
              for (t = 0; t < n.length; t++)
                ((r = n[t]), r.form === e.form && Ht(r));
            }
            break a;
          case `textarea`:
            Xt(e, n.value, n.defaultValue);
            break a;
          case `select`:
            ((t = n.value), t != null && Yt(e, !!n.multiple, t, !1));
        }
      }
    }
    var pn = !1;
    function mn(e, t, n) {
      if (pn) return e(t, n);
      pn = !0;
      try {
        return e(t);
      } finally {
        if (
          ((pn = !1),
          (un !== null || dn !== null) &&
            (bu(), un && ((t = un), (e = dn), (dn = un = null), fn(t), e)))
        )
          for (t = 0; t < e.length; t++) fn(e[t]);
      }
    }
    function hn(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var r = n[mt] || null;
      if (r === null) return null;
      n = r[t];
      a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
          ((r = !r.disabled) ||
            ((e = e.type),
            (r =
              e !== `button` &&
              e !== `input` &&
              e !== `select` &&
              e !== `textarea`)),
            (e = !r));
          break a;
        default:
          e = !1;
      }
      if (e) return null;
      if (n && typeof n != `function`) throw Error(a(231, t, typeof n));
      return n;
    }
    var gn = !(
        typeof window > `u` ||
        window.document === void 0 ||
        window.document.createElement === void 0
      ),
      _n = !1;
    if (gn)
      try {
        var vn = {};
        (Object.defineProperty(vn, "passive", {
          get: function () {
            _n = !0;
          },
        }),
          window.addEventListener(`test`, vn, vn),
          window.removeEventListener(`test`, vn, vn));
      } catch {
        _n = !1;
      }
    var yn = null,
      bn = null,
      xn = null;
    function Sn() {
      if (xn) return xn;
      var e,
        t = bn,
        n = t.length,
        r,
        i = `value` in yn ? yn.value : yn.textContent,
        a = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var o = n - e;
      for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
      return (xn = i.slice(e, 1 < r ? 1 - r : void 0));
    }
    function Cn(e) {
      var t = e.keyCode;
      return (
        `charCode` in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function wn() {
      return !0;
    }
    function Tn() {
      return !1;
    }
    function M(e) {
      function t(t, n, r, i, a) {
        for (var o in ((this._reactName = t),
        (this._targetInst = r),
        (this.type = n),
        (this.nativeEvent = i),
        (this.target = a),
        (this.currentTarget = null),
        e))
          e.hasOwnProperty(o) && ((t = e[o]), (this[o] = t ? t(i) : i[o]));
        return (
          (this.isDefaultPrevented = (
            i.defaultPrevented == null
              ? !1 === i.returnValue
              : i.defaultPrevented
          )
            ? wn
            : Tn),
          (this.isPropagationStopped = Tn),
          this
        );
      }
      return (
        p(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : typeof e.returnValue != `unknown` && (e.returnValue = !1),
              (this.isDefaultPrevented = wn));
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
              (this.isPropagationStopped = wn));
          },
          persist: function () {},
          isPersistent: wn,
        }),
        t
      );
    }
    var En = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      Dn = M(En),
      On = p({}, En, { view: 0, detail: 0 }),
      kn = M(On),
      An,
      jn,
      Mn,
      Nn = p({}, On, {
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
        getModifierState: Wn,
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
          return `movementX` in e
            ? e.movementX
            : (e !== Mn &&
                (Mn && e.type === `mousemove`
                  ? ((An = e.screenX - Mn.screenX),
                    (jn = e.screenY - Mn.screenY))
                  : (jn = An = 0),
                (Mn = e)),
              An);
        },
        movementY: function (e) {
          return `movementY` in e ? e.movementY : jn;
        },
      }),
      Pn = M(Nn),
      Fn = M(p({}, Nn, { dataTransfer: 0 })),
      In = M(p({}, On, { relatedTarget: 0 })),
      Ln = M(p({}, En, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })),
      Rn = M(
        p({}, En, {
          clipboardData: function (e) {
            return `clipboardData` in e
              ? e.clipboardData
              : window.clipboardData;
          },
        }),
      ),
      zn = M(p({}, En, { data: 0 })),
      Bn = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`,
      },
      Vn = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`,
      },
      Hn = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`,
      };
    function Un(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = Hn[e])
          ? !!t[e]
          : !1;
    }
    function Wn() {
      return Un;
    }
    var Gn = M(
        p({}, On, {
          key: function (e) {
            if (e.key) {
              var t = Bn[e.key] || e.key;
              if (t !== `Unidentified`) return t;
            }
            return e.type === `keypress`
              ? ((e = Cn(e)), e === 13 ? `Enter` : String.fromCharCode(e))
              : e.type === `keydown` || e.type === `keyup`
                ? Vn[e.keyCode] || `Unidentified`
                : ``;
          },
          code: 0,
          location: 0,
          ctrlKey: 0,
          shiftKey: 0,
          altKey: 0,
          metaKey: 0,
          repeat: 0,
          locale: 0,
          getModifierState: Wn,
          charCode: function (e) {
            return e.type === `keypress` ? Cn(e) : 0;
          },
          keyCode: function (e) {
            return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
          },
          which: function (e) {
            return e.type === `keypress`
              ? Cn(e)
              : e.type === `keydown` || e.type === `keyup`
                ? e.keyCode
                : 0;
          },
        }),
      ),
      Kn = M(
        p({}, Nn, {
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
      ),
      qn = M(
        p({}, On, {
          touches: 0,
          targetTouches: 0,
          changedTouches: 0,
          altKey: 0,
          metaKey: 0,
          ctrlKey: 0,
          shiftKey: 0,
          getModifierState: Wn,
        }),
      ),
      Jn = M(p({}, En, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
      Yn = M(
        p({}, Nn, {
          deltaX: function (e) {
            return `deltaX` in e
              ? e.deltaX
              : `wheelDeltaX` in e
                ? -e.wheelDeltaX
                : 0;
          },
          deltaY: function (e) {
            return `deltaY` in e
              ? e.deltaY
              : `wheelDeltaY` in e
                ? -e.wheelDeltaY
                : `wheelDelta` in e
                  ? -e.wheelDelta
                  : 0;
          },
          deltaZ: 0,
          deltaMode: 0,
        }),
      ),
      Xn = M(p({}, En, { newState: 0, oldState: 0 })),
      Zn = [9, 13, 27, 32],
      Qn = gn && `CompositionEvent` in window,
      $n = null;
    gn && `documentMode` in document && ($n = document.documentMode);
    var er = gn && `TextEvent` in window && !$n,
      tr = gn && (!Qn || ($n && 8 < $n && 11 >= $n)),
      nr = ` `,
      rr = !1;
    function ir(e, t) {
      switch (e) {
        case `keyup`:
          return Zn.indexOf(t.keyCode) !== -1;
        case `keydown`:
          return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
          return !0;
        default:
          return !1;
      }
    }
    function ar(e) {
      return (
        (e = e.detail),
        typeof e == `object` && `data` in e ? e.data : null
      );
    }
    var or = !1;
    function sr(e, t) {
      switch (e) {
        case `compositionend`:
          return ar(t);
        case `keypress`:
          return t.which === 32 ? ((rr = !0), nr) : null;
        case `textInput`:
          return ((e = t.data), e === nr && rr ? null : e);
        default:
          return null;
      }
    }
    function cr(e, t) {
      if (or)
        return e === `compositionend` || (!Qn && ir(e, t))
          ? ((e = Sn()), (xn = bn = yn = null), (or = !1), e)
          : null;
      switch (e) {
        case `paste`:
          return null;
        case `keypress`:
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case `compositionend`:
          return tr && t.locale !== `ko` ? null : t.data;
        default:
          return null;
      }
    }
    var lr = {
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
    function ur(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === `input` ? !!lr[e.type] : t === `textarea`;
    }
    function dr(e, t, n, r) {
      (un ? (dn ? dn.push(r) : (dn = [r])) : (un = r),
        (t = Ed(t, `onChange`)),
        0 < t.length &&
          ((n = new Dn(`onChange`, `change`, null, n, r)),
          e.push({ event: n, listeners: t })));
    }
    var fr = null,
      pr = null;
    function mr(e) {
      yd(e, 0);
    }
    function hr(e) {
      if (Ht(wt(e))) return e;
    }
    function gr(e, t) {
      if (e === `change`) return t;
    }
    var _r = !1;
    if (gn) {
      var vr;
      if (gn) {
        var yr = `oninput` in document;
        if (!yr) {
          var br = document.createElement(`div`);
          (br.setAttribute(`oninput`, `return;`),
            (yr = typeof br.oninput == `function`));
        }
        vr = yr;
      } else vr = !1;
      _r = vr && (!document.documentMode || 9 < document.documentMode);
    }
    function xr() {
      fr && (fr.detachEvent(`onpropertychange`, Sr), (pr = fr = null));
    }
    function Sr(e) {
      if (e.propertyName === `value` && hr(pr)) {
        var t = [];
        (dr(t, pr, e, ln(e)), mn(mr, t));
      }
    }
    function Cr(e, t, n) {
      e === `focusin`
        ? (xr(), (fr = t), (pr = n), fr.attachEvent(`onpropertychange`, Sr))
        : e === `focusout` && xr();
    }
    function wr(e) {
      if (e === `selectionchange` || e === `keyup` || e === `keydown`)
        return hr(pr);
    }
    function N(e, t) {
      if (e === `click`) return hr(t);
    }
    function P(e, t) {
      if (e === `input` || e === `change`) return hr(t);
    }
    function Tr(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var Er = typeof Object.is == `function` ? Object.is : Tr;
    function Dr(e, t) {
      if (Er(e, t)) return !0;
      if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!Te.call(t, i) || !Er(e[i], t[i])) return !1;
      }
      return !0;
    }
    function Or(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function kr(e, t) {
      var n = Or(e);
      e = 0;
      for (var r; n; ) {
        if (n.nodeType === 3) {
          if (((r = e + n.textContent.length), e <= t && r >= t))
            return { node: n, offset: t - e };
          e = r;
        }
        a: {
          for (; n; ) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break a;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = Or(n);
      }
    }
    function Ar(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? Ar(e, t.parentNode)
              : `contains` in e
                ? e.contains(t)
                : e.compareDocumentPosition
                  ? !!(e.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function jr(e) {
      e =
        e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = Ut(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var n = typeof t.contentWindow.location.href == `string`;
        } catch {
          n = !1;
        }
        if (n) e = t.contentWindow;
        else break;
        t = Ut(e.document);
      }
      return t;
    }
    function Mr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === `input` &&
          (e.type === `text` ||
            e.type === `search` ||
            e.type === `tel` ||
            e.type === `url` ||
            e.type === `password`)) ||
          t === `textarea` ||
          e.contentEditable === `true`)
      );
    }
    var Nr = gn && `documentMode` in document && 11 >= document.documentMode,
      Pr = null,
      Fr = null,
      Ir = null,
      Lr = !1;
    function Rr(e, t, n) {
      var r =
        n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      Lr ||
        Pr == null ||
        Pr !== Ut(r) ||
        ((r = Pr),
        `selectionStart` in r && Mr(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : ((r = (
              (r.ownerDocument && r.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (r = {
              anchorNode: r.anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset,
            })),
        (Ir && Dr(Ir, r)) ||
          ((Ir = r),
          (r = Ed(Fr, `onSelect`)),
          0 < r.length &&
            ((t = new Dn(`onSelect`, `select`, null, t, n)),
            e.push({ event: t, listeners: r }),
            (t.target = Pr))));
    }
    function zr(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n[`Webkit` + e] = `webkit` + t),
        (n[`Moz` + e] = `moz` + t),
        n
      );
    }
    var Br = {
        animationend: zr(`Animation`, `AnimationEnd`),
        animationiteration: zr(`Animation`, `AnimationIteration`),
        animationstart: zr(`Animation`, `AnimationStart`),
        transitionrun: zr(`Transition`, `TransitionRun`),
        transitionstart: zr(`Transition`, `TransitionStart`),
        transitioncancel: zr(`Transition`, `TransitionCancel`),
        transitionend: zr(`Transition`, `TransitionEnd`),
      },
      Vr = {},
      Hr = {};
    gn &&
      ((Hr = document.createElement(`div`).style),
      `AnimationEvent` in window ||
        (delete Br.animationend.animation,
        delete Br.animationiteration.animation,
        delete Br.animationstart.animation),
      `TransitionEvent` in window || delete Br.transitionend.transition);
    function Ur(e) {
      if (Vr[e]) return Vr[e];
      if (!Br[e]) return e;
      var t = Br[e],
        n;
      for (n in t) if (t.hasOwnProperty(n) && n in Hr) return (Vr[e] = t[n]);
      return e;
    }
    var Wr = Ur(`animationend`),
      Gr = Ur(`animationiteration`),
      Kr = Ur(`animationstart`),
      qr = Ur(`transitionrun`),
      Jr = Ur(`transitionstart`),
      Yr = Ur(`transitioncancel`),
      Xr = Ur(`transitionend`),
      Zr = new Map(),
      Qr =
        `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(
          ` `,
        );
    Qr.push(`scrollEnd`);
    function $r(e, t) {
      (Zr.set(e, t), kt(t, [e]));
    }
    var ei =
        typeof reportError == `function`
          ? reportError
          : function (e) {
              if (
                typeof window == `object` &&
                typeof window.ErrorEvent == `function`
              ) {
                var t = new window.ErrorEvent(`error`, {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == `object` && e && typeof e.message == `string`
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == `object` &&
                typeof process.emit == `function`
              ) {
                process.emit(`uncaughtException`, e);
                return;
              }
              console.error(e);
            },
      ti = [],
      ni = 0,
      ri = 0;
    function ii() {
      for (var e = ni, t = (ri = ni = 0); t < e; ) {
        var n = ti[t];
        ti[t++] = null;
        var r = ti[t];
        ti[t++] = null;
        var i = ti[t];
        ti[t++] = null;
        var a = ti[t];
        if (((ti[t++] = null), r !== null && i !== null)) {
          var o = r.pending;
          (o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)),
            (r.pending = i));
        }
        a !== 0 && ci(n, i, a);
      }
    }
    function ai(e, t, n, r) {
      ((ti[ni++] = e),
        (ti[ni++] = t),
        (ti[ni++] = n),
        (ti[ni++] = r),
        (ri |= r),
        (e.lanes |= r),
        (e = e.alternate),
        e !== null && (e.lanes |= r));
    }
    function oi(e, t, n, r) {
      return (ai(e, t, n, r), li(e));
    }
    function si(e, t) {
      return (ai(e, null, null, t), li(e));
    }
    function ci(e, t, n) {
      e.lanes |= n;
      var r = e.alternate;
      r !== null && (r.lanes |= n);
      for (var i = !1, a = e.return; a !== null; )
        ((a.childLanes |= n),
          (r = a.alternate),
          r !== null && (r.childLanes |= n),
          a.tag === 22 &&
            ((e = a.stateNode), e === null || e._visibility & 1 || (i = !0)),
          (e = a),
          (a = a.return));
      return e.tag === 3
        ? ((a = e.stateNode),
          i &&
            t !== null &&
            ((i = 31 - He(n)),
            (e = a.hiddenUpdates),
            (r = e[i]),
            r === null ? (e[i] = [t]) : r.push(t),
            (t.lane = n | 536870912)),
          a)
        : null;
    }
    function li(e) {
      if (50 < du) throw ((du = 0), (fu = null), Error(a(185)));
      for (var t = e.return; t !== null; ) ((e = t), (t = e.return));
      return e.tag === 3 ? e.stateNode : null;
    }
    var ui = {};
    function di(e, t, n, r) {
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
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function fi(e, t, n, r) {
      return new di(e, t, n, r);
    }
    function pi(e) {
      return ((e = e.prototype), !(!e || !e.isReactComponent));
    }
    function mi(e, t) {
      var n = e.alternate;
      return (
        n === null
          ? ((n = fi(e.tag, t, e.key, e.mode)),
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
        (n.flags = e.flags & 65011712),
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
        (n.refCleanup = e.refCleanup),
        n
      );
    }
    function hi(e, t) {
      e.flags &= 65011714;
      var n = e.alternate;
      return (
        n === null
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = n.childLanes),
            (e.lanes = n.lanes),
            (e.child = n.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = n.memoizedProps),
            (e.memoizedState = n.memoizedState),
            (e.updateQueue = n.updateQueue),
            (e.type = n.type),
            (t = n.dependencies),
            (e.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function gi(e, t, n, r, i, o) {
      var s = 0;
      if (((r = e), typeof e == `function`)) pi(e) && (s = 1);
      else if (typeof e == `string`)
        s = Uf(e, n, A.current)
          ? 26
          : e === `html` || e === `head` || e === `body`
            ? 27
            : 5;
      else
        a: switch (e) {
          case te:
            return (
              (e = fi(31, n, t, i)),
              (e.elementType = te),
              (e.lanes = o),
              e
            );
          case _:
            return _i(n.children, i, o, t);
          case v:
            ((s = 8), (i |= 24));
            break;
          case y:
            return (
              (e = fi(12, n, t, i | 2)),
              (e.elementType = y),
              (e.lanes = o),
              e
            );
          case C:
            return (
              (e = fi(13, n, t, i)),
              (e.elementType = C),
              (e.lanes = o),
              e
            );
          case w:
            return (
              (e = fi(19, n, t, i)),
              (e.elementType = w),
              (e.lanes = o),
              e
            );
          default:
            if (typeof e == `object` && e)
              switch (e.$$typeof) {
                case x:
                  s = 10;
                  break a;
                case b:
                  s = 9;
                  break a;
                case S:
                  s = 11;
                  break a;
                case T:
                  s = 14;
                  break a;
                case ee:
                  ((s = 16), (r = null));
                  break a;
              }
            ((s = 29),
              (n = Error(a(130, e === null ? `null` : typeof e, ``))),
              (r = null));
        }
      return (
        (t = fi(s, n, t, i)),
        (t.elementType = e),
        (t.type = r),
        (t.lanes = o),
        t
      );
    }
    function _i(e, t, n, r) {
      return ((e = fi(7, e, r, t)), (e.lanes = n), e);
    }
    function vi(e, t, n) {
      return ((e = fi(6, e, null, t)), (e.lanes = n), e);
    }
    function yi(e) {
      var t = fi(18, null, null, 0);
      return ((t.stateNode = e), t);
    }
    function bi(e, t, n) {
      return (
        (t = fi(4, e.children === null ? [] : e.children, e.key, t)),
        (t.lanes = n),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var xi = new WeakMap();
    function Si(e, t) {
      if (typeof e == `object` && e) {
        var n = xi.get(e);
        return n === void 0
          ? ((t = { value: e, source: t, stack: we(t) }), xi.set(e, t), t)
          : n;
      }
      return { value: e, source: t, stack: we(t) };
    }
    var Ci = [],
      wi = 0,
      Ti = null,
      Ei = 0,
      Di = [],
      Oi = 0,
      ki = null,
      Ai = 1,
      ji = ``;
    function Mi(e, t) {
      ((Ci[wi++] = Ei), (Ci[wi++] = Ti), (Ti = e), (Ei = t));
    }
    function Ni(e, t, n) {
      ((Di[Oi++] = Ai), (Di[Oi++] = ji), (Di[Oi++] = ki), (ki = e));
      var r = Ai;
      e = ji;
      var i = 32 - He(r) - 1;
      ((r &= ~(1 << i)), (n += 1));
      var a = 32 - He(t) + i;
      if (30 < a) {
        var o = i - (i % 5);
        ((a = (r & ((1 << o) - 1)).toString(32)),
          (r >>= o),
          (i -= o),
          (Ai = (1 << (32 - He(t) + i)) | (n << i) | r),
          (ji = a + e));
      } else ((Ai = (1 << a) | (n << i) | r), (ji = e));
    }
    function Pi(e) {
      e.return !== null && (Mi(e, 1), Ni(e, 1, 0));
    }
    function Fi(e) {
      for (; e === Ti; )
        ((Ti = Ci[--wi]), (Ci[wi] = null), (Ei = Ci[--wi]), (Ci[wi] = null));
      for (; e === ki; )
        ((ki = Di[--Oi]),
          (Di[Oi] = null),
          (ji = Di[--Oi]),
          (Di[Oi] = null),
          (Ai = Di[--Oi]),
          (Di[Oi] = null));
    }
    function Ii(e, t) {
      ((Di[Oi++] = Ai),
        (Di[Oi++] = ji),
        (Di[Oi++] = ki),
        (Ai = t.id),
        (ji = t.overflow),
        (ki = e));
    }
    var Li = null,
      F = null,
      I = !1,
      Ri = null,
      zi = !1,
      Bi = Error(a(519));
    function Vi(e) {
      throw (
        qi(
          Si(
            Error(
              a(
                418,
                1 < arguments.length && arguments[1] !== void 0 && arguments[1]
                  ? `text`
                  : `HTML`,
                ``,
              ),
            ),
            e,
          ),
        ),
        Bi
      );
    }
    function Hi(e) {
      var t = e.stateNode,
        n = e.type,
        r = e.memoizedProps;
      switch (((t[pt] = e), (t[mt] = r), n)) {
        case `dialog`:
          (Q(`cancel`, t), Q(`close`, t));
          break;
        case `iframe`:
        case `object`:
        case `embed`:
          Q(`load`, t);
          break;
        case `video`:
        case `audio`:
          for (n = 0; n < _d.length; n++) Q(_d[n], t);
          break;
        case `source`:
          Q(`error`, t);
          break;
        case `img`:
        case `image`:
        case `link`:
          (Q(`error`, t), Q(`load`, t));
          break;
        case `details`:
          Q(`toggle`, t);
          break;
        case `input`:
          (Q(`invalid`, t),
            qt(
              t,
              r.value,
              r.defaultValue,
              r.checked,
              r.defaultChecked,
              r.type,
              r.name,
              !0,
            ));
          break;
        case `select`:
          Q(`invalid`, t);
          break;
        case `textarea`:
          (Q(`invalid`, t), Zt(t, r.value, r.defaultValue, r.children));
      }
      ((n = r.children),
        (typeof n != `string` &&
          typeof n != `number` &&
          typeof n != `bigint`) ||
        t.textContent === `` + n ||
        !0 === r.suppressHydrationWarning ||
        Md(t.textContent, n)
          ? (r.popover != null && (Q(`beforetoggle`, t), Q(`toggle`, t)),
            r.onScroll != null && Q(`scroll`, t),
            r.onScrollEnd != null && Q(`scrollend`, t),
            r.onClick != null && (t.onclick = sn),
            (t = !0))
          : (t = !1),
        t || Vi(e, !0));
    }
    function Ui(e) {
      for (Li = e.return; Li; )
        switch (Li.tag) {
          case 5:
          case 31:
          case 13:
            zi = !1;
            return;
          case 27:
          case 3:
            zi = !0;
            return;
          default:
            Li = Li.return;
        }
    }
    function Wi(e) {
      if (e !== Li) return !1;
      if (!I) return (Ui(e), (I = !0), !1);
      var t = e.tag,
        n;
      if (
        ((n = t !== 3 && t !== 27) &&
          ((n = t === 5) &&
            ((n = e.type),
            (n =
              n === `form` || n === `button` || Ud(e.type, e.memoizedProps))),
          (n = !n)),
        n && F && Vi(e),
        Ui(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(a(317));
        F = uf(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(a(317));
        F = uf(e);
      } else
        t === 27
          ? ((t = F), Zd(e.type) ? ((e = lf), (lf = null), (F = e)) : (F = t))
          : (F = Li ? cf(e.stateNode.nextSibling) : null);
      return !0;
    }
    function Gi() {
      ((F = Li = null), (I = !1));
    }
    function Ki() {
      var e = Ri;
      return (
        e !== null &&
          (Zl === null ? (Zl = e) : Zl.push.apply(Zl, e), (Ri = null)),
        e
      );
    }
    function qi(e) {
      Ri === null ? (Ri = [e]) : Ri.push(e);
    }
    var Ji = ue(null),
      Yi = null,
      Xi = null;
    function Zi(e, t, n) {
      (k(Ji, t._currentValue), (t._currentValue = n));
    }
    function Qi(e) {
      ((e._currentValue = Ji.current), de(Ji));
    }
    function $i(e, t, n) {
      for (; e !== null; ) {
        var r = e.alternate;
        if (
          ((e.childLanes & t) === t
            ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t)
            : ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
          e === n)
        )
          break;
        e = e.return;
      }
    }
    function ea(e, t, n, r) {
      var i = e.child;
      for (i !== null && (i.return = e); i !== null; ) {
        var o = i.dependencies;
        if (o !== null) {
          var s = i.child;
          o = o.firstContext;
          a: for (; o !== null; ) {
            var c = o;
            o = i;
            for (var l = 0; l < t.length; l++)
              if (c.context === t[l]) {
                ((o.lanes |= n),
                  (c = o.alternate),
                  c !== null && (c.lanes |= n),
                  $i(o.return, n, e),
                  r || (s = null));
                break a;
              }
            o = c.next;
          }
        } else if (i.tag === 18) {
          if (((s = i.return), s === null)) throw Error(a(341));
          ((s.lanes |= n),
            (o = s.alternate),
            o !== null && (o.lanes |= n),
            $i(s, n, e),
            (s = null));
        } else s = i.child;
        if (s !== null) s.return = i;
        else
          for (s = i; s !== null; ) {
            if (s === e) {
              s = null;
              break;
            }
            if (((i = s.sibling), i !== null)) {
              ((i.return = s.return), (s = i));
              break;
            }
            s = s.return;
          }
        i = s;
      }
    }
    function ta(e, t, n, r) {
      e = null;
      for (var i = t, o = !1; i !== null; ) {
        if (!o) {
          if (i.flags & 524288) o = !0;
          else if (i.flags & 262144) break;
        }
        if (i.tag === 10) {
          var s = i.alternate;
          if (s === null) throw Error(a(387));
          if (((s = s.memoizedProps), s !== null)) {
            var c = i.type;
            Er(i.pendingProps.value, s.value) ||
              (e === null ? (e = [c]) : e.push(c));
          }
        } else if (i === j.current) {
          if (((s = i.alternate), s === null)) throw Error(a(387));
          s.memoizedState.memoizedState !== i.memoizedState.memoizedState &&
            (e === null ? (e = [Qf]) : e.push(Qf));
        }
        i = i.return;
      }
      (e !== null && ea(t, e, n, r), (t.flags |= 262144));
    }
    function na(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!Er(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function ra(e) {
      ((Yi = e),
        (Xi = null),
        (e = e.dependencies),
        e !== null && (e.firstContext = null));
    }
    function ia(e) {
      return oa(Yi, e);
    }
    function aa(e, t) {
      return (Yi === null && ra(e), oa(e, t));
    }
    function oa(e, t) {
      var n = t._currentValue;
      if (((t = { context: t, memoizedValue: n, next: null }), Xi === null)) {
        if (e === null) throw Error(a(308));
        ((Xi = t),
          (e.dependencies = { lanes: 0, firstContext: t }),
          (e.flags |= 524288));
      } else Xi = Xi.next = t;
      return n;
    }
    var sa =
        typeof AbortController < `u`
          ? AbortController
          : function () {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (t, n) {
                    e.push(n);
                  },
                });
              this.abort = function () {
                ((t.aborted = !0),
                  e.forEach(function (e) {
                    return e();
                  }));
              };
            },
      ca = n.unstable_scheduleCallback,
      la = n.unstable_NormalPriority,
      ua = {
        $$typeof: x,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function da() {
      return { controller: new sa(), data: new Map(), refCount: 0 };
    }
    function fa(e) {
      (e.refCount--,
        e.refCount === 0 &&
          ca(la, function () {
            e.controller.abort();
          }));
    }
    var pa = null,
      ma = 0,
      ha = 0,
      ga = null;
    function _a(e, t) {
      if (pa === null) {
        var n = (pa = []);
        ((ma = 0),
          (ha = dd()),
          (ga = {
            status: `pending`,
            value: void 0,
            then: function (e) {
              n.push(e);
            },
          }));
      }
      return (ma++, t.then(va, va), t);
    }
    function va() {
      if (--ma === 0 && pa !== null) {
        ga !== null && (ga.status = `fulfilled`);
        var e = pa;
        ((pa = null), (ha = 0), (ga = null));
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function ya(e, t) {
      var n = [],
        r = {
          status: `pending`,
          value: null,
          reason: null,
          then: function (e) {
            n.push(e);
          },
        };
      return (
        e.then(
          function () {
            ((r.status = `fulfilled`), (r.value = t));
            for (var e = 0; e < n.length; e++) (0, n[e])(t);
          },
          function (e) {
            for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++)
              (0, n[e])(void 0);
          },
        ),
        r
      );
    }
    var ba = E.S;
    E.S = function (e, t) {
      ((eu = Ae()),
        typeof t == `object` && t && typeof t.then == `function` && _a(e, t),
        ba !== null && ba(e, t));
    };
    var xa = ue(null);
    function Sa() {
      var e = xa.current;
      return e === null ? q.pooledCache : e;
    }
    function Ca(e, t) {
      t === null ? k(xa, xa.current) : k(xa, t.pool);
    }
    function wa() {
      var e = Sa();
      return e === null ? null : { parent: ua._currentValue, pool: e };
    }
    var Ta = Error(a(460)),
      Ea = Error(a(474)),
      Da = Error(a(542)),
      Oa = { then: function () {} };
    function ka(e) {
      return ((e = e.status), e === `fulfilled` || e === `rejected`);
    }
    function Aa(e, t, n) {
      switch (
        ((n = e[n]),
        n === void 0 ? e.push(t) : n !== t && (t.then(sn, sn), (t = n)),
        t.status)
      ) {
        case `fulfilled`:
          return t.value;
        case `rejected`:
          throw ((e = t.reason), Pa(e), e);
        default:
          if (typeof t.status == `string`) t.then(sn, sn);
          else {
            if (((e = q), e !== null && 100 < e.shellSuspendCounter))
              throw Error(a(482));
            ((e = t),
              (e.status = `pending`),
              e.then(
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `fulfilled`), (n.value = e));
                  }
                },
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `rejected`), (n.reason = e));
                  }
                },
              ));
          }
          switch (t.status) {
            case `fulfilled`:
              return t.value;
            case `rejected`:
              throw ((e = t.reason), Pa(e), e);
          }
          throw ((Ma = t), Ta);
      }
    }
    function ja(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (e) {
        throw typeof e == `object` && e && typeof e.then == `function`
          ? ((Ma = e), Ta)
          : e;
      }
    }
    var Ma = null;
    function Na() {
      if (Ma === null) throw Error(a(459));
      var e = Ma;
      return ((Ma = null), e);
    }
    function Pa(e) {
      if (e === Ta || e === Da) throw Error(a(483));
    }
    var Fa = null,
      Ia = 0;
    function La(e) {
      var t = Ia;
      return ((Ia += 1), Fa === null && (Fa = []), Aa(Fa, e, t));
    }
    function Ra(e, t) {
      ((t = t.props.ref), (e.ref = t === void 0 ? null : t));
    }
    function za(e, t) {
      throw t.$$typeof === m
        ? Error(a(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            a(
              31,
              e === `[object Object]`
                ? `object with keys {` + Object.keys(t).join(`, `) + `}`
                : e,
            ),
          ));
    }
    function Ba(e) {
      function t(t, n) {
        if (e) {
          var r = t.deletions;
          r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
        }
      }
      function n(n, r) {
        if (!e) return null;
        for (; r !== null; ) (t(n, r), (r = r.sibling));
        return null;
      }
      function r(e) {
        for (var t = new Map(); e !== null; )
          (e.key === null ? t.set(e.index, e) : t.set(e.key, e),
            (e = e.sibling));
        return t;
      }
      function i(e, t) {
        return ((e = mi(e, t)), (e.index = 0), (e.sibling = null), e);
      }
      function o(t, n, r) {
        return (
          (t.index = r),
          e
            ? ((r = t.alternate),
              r === null
                ? ((t.flags |= 67108866), n)
                : ((r = r.index), r < n ? ((t.flags |= 67108866), n) : r))
            : ((t.flags |= 1048576), n)
        );
      }
      function s(t) {
        return (e && t.alternate === null && (t.flags |= 67108866), t);
      }
      function c(e, t, n, r) {
        return t === null || t.tag !== 6
          ? ((t = vi(n, e.mode, r)), (t.return = e), t)
          : ((t = i(t, n)), (t.return = e), t);
      }
      function l(e, t, n, r) {
        var a = n.type;
        return a === _
          ? d(e, t, n.props.children, r, n.key)
          : t !== null &&
              (t.elementType === a ||
                (typeof a == `object` &&
                  a &&
                  a.$$typeof === ee &&
                  ja(a) === t.type))
            ? ((t = i(t, n.props)), Ra(t, n), (t.return = e), t)
            : ((t = gi(n.type, n.key, n.props, null, e.mode, r)),
              Ra(t, n),
              (t.return = e),
              t);
      }
      function u(e, t, n, r) {
        return t === null ||
          t.tag !== 4 ||
          t.stateNode.containerInfo !== n.containerInfo ||
          t.stateNode.implementation !== n.implementation
          ? ((t = bi(n, e.mode, r)), (t.return = e), t)
          : ((t = i(t, n.children || [])), (t.return = e), t);
      }
      function d(e, t, n, r, a) {
        return t === null || t.tag !== 7
          ? ((t = _i(n, e.mode, r, a)), (t.return = e), t)
          : ((t = i(t, n)), (t.return = e), t);
      }
      function f(e, t, n) {
        if (
          (typeof t == `string` && t !== ``) ||
          typeof t == `number` ||
          typeof t == `bigint`
        )
          return ((t = vi(`` + t, e.mode, n)), (t.return = e), t);
        if (typeof t == `object` && t) {
          switch (t.$$typeof) {
            case h:
              return (
                (n = gi(t.type, t.key, t.props, null, e.mode, n)),
                Ra(n, t),
                (n.return = e),
                n
              );
            case g:
              return ((t = bi(t, e.mode, n)), (t.return = e), t);
            case ee:
              return ((t = ja(t)), f(e, t, n));
          }
          if (se(t) || ie(t))
            return ((t = _i(t, e.mode, n, null)), (t.return = e), t);
          if (typeof t.then == `function`) return f(e, La(t), n);
          if (t.$$typeof === x) return f(e, aa(e, t), n);
          za(e, t);
        }
        return null;
      }
      function p(e, t, n, r) {
        var i = t === null ? null : t.key;
        if (
          (typeof n == `string` && n !== ``) ||
          typeof n == `number` ||
          typeof n == `bigint`
        )
          return i === null ? c(e, t, `` + n, r) : null;
        if (typeof n == `object` && n) {
          switch (n.$$typeof) {
            case h:
              return n.key === i ? l(e, t, n, r) : null;
            case g:
              return n.key === i ? u(e, t, n, r) : null;
            case ee:
              return ((n = ja(n)), p(e, t, n, r));
          }
          if (se(n) || ie(n)) return i === null ? d(e, t, n, r, null) : null;
          if (typeof n.then == `function`) return p(e, t, La(n), r);
          if (n.$$typeof === x) return p(e, t, aa(e, n), r);
          za(e, n);
        }
        return null;
      }
      function m(e, t, n, r, i) {
        if (
          (typeof r == `string` && r !== ``) ||
          typeof r == `number` ||
          typeof r == `bigint`
        )
          return ((e = e.get(n) || null), c(t, e, `` + r, i));
        if (typeof r == `object` && r) {
          switch (r.$$typeof) {
            case h:
              return (
                (e = e.get(r.key === null ? n : r.key) || null),
                l(t, e, r, i)
              );
            case g:
              return (
                (e = e.get(r.key === null ? n : r.key) || null),
                u(t, e, r, i)
              );
            case ee:
              return ((r = ja(r)), m(e, t, n, r, i));
          }
          if (se(r) || ie(r))
            return ((e = e.get(n) || null), d(t, e, r, i, null));
          if (typeof r.then == `function`) return m(e, t, n, La(r), i);
          if (r.$$typeof === x) return m(e, t, n, aa(t, r), i);
          za(t, r);
        }
        return null;
      }
      function v(i, a, s, c) {
        for (
          var l = null, u = null, d = a, h = (a = 0), g = null;
          d !== null && h < s.length;
          h++
        ) {
          d.index > h ? ((g = d), (d = null)) : (g = d.sibling);
          var _ = p(i, d, s[h], c);
          if (_ === null) {
            d === null && (d = g);
            break;
          }
          (e && d && _.alternate === null && t(i, d),
            (a = o(_, a, h)),
            u === null ? (l = _) : (u.sibling = _),
            (u = _),
            (d = g));
        }
        if (h === s.length) return (n(i, d), I && Mi(i, h), l);
        if (d === null) {
          for (; h < s.length; h++)
            ((d = f(i, s[h], c)),
              d !== null &&
                ((a = o(d, a, h)),
                u === null ? (l = d) : (u.sibling = d),
                (u = d)));
          return (I && Mi(i, h), l);
        }
        for (d = r(d); h < s.length; h++)
          ((g = m(d, i, h, s[h], c)),
            g !== null &&
              (e &&
                g.alternate !== null &&
                d.delete(g.key === null ? h : g.key),
              (a = o(g, a, h)),
              u === null ? (l = g) : (u.sibling = g),
              (u = g)));
        return (
          e &&
            d.forEach(function (e) {
              return t(i, e);
            }),
          I && Mi(i, h),
          l
        );
      }
      function y(i, s, c, l) {
        if (c == null) throw Error(a(151));
        for (
          var u = null, d = null, h = s, g = (s = 0), _ = null, v = c.next();
          h !== null && !v.done;
          g++, v = c.next()
        ) {
          h.index > g ? ((_ = h), (h = null)) : (_ = h.sibling);
          var y = p(i, h, v.value, l);
          if (y === null) {
            h === null && (h = _);
            break;
          }
          (e && h && y.alternate === null && t(i, h),
            (s = o(y, s, g)),
            d === null ? (u = y) : (d.sibling = y),
            (d = y),
            (h = _));
        }
        if (v.done) return (n(i, h), I && Mi(i, g), u);
        if (h === null) {
          for (; !v.done; g++, v = c.next())
            ((v = f(i, v.value, l)),
              v !== null &&
                ((s = o(v, s, g)),
                d === null ? (u = v) : (d.sibling = v),
                (d = v)));
          return (I && Mi(i, g), u);
        }
        for (h = r(h); !v.done; g++, v = c.next())
          ((v = m(h, i, g, v.value, l)),
            v !== null &&
              (e &&
                v.alternate !== null &&
                h.delete(v.key === null ? g : v.key),
              (s = o(v, s, g)),
              d === null ? (u = v) : (d.sibling = v),
              (d = v)));
        return (
          e &&
            h.forEach(function (e) {
              return t(i, e);
            }),
          I && Mi(i, g),
          u
        );
      }
      function b(e, r, o, c) {
        if (
          (typeof o == `object` &&
            o &&
            o.type === _ &&
            o.key === null &&
            (o = o.props.children),
          typeof o == `object` && o)
        ) {
          switch (o.$$typeof) {
            case h:
              a: {
                for (var l = o.key; r !== null; ) {
                  if (r.key === l) {
                    if (((l = o.type), l === _)) {
                      if (r.tag === 7) {
                        (n(e, r.sibling),
                          (c = i(r, o.props.children)),
                          (c.return = e),
                          (e = c));
                        break a;
                      }
                    } else if (
                      r.elementType === l ||
                      (typeof l == `object` &&
                        l &&
                        l.$$typeof === ee &&
                        ja(l) === r.type)
                    ) {
                      (n(e, r.sibling),
                        (c = i(r, o.props)),
                        Ra(c, o),
                        (c.return = e),
                        (e = c));
                      break a;
                    }
                    n(e, r);
                    break;
                  }
                  (t(e, r), (r = r.sibling));
                }
                o.type === _
                  ? ((c = _i(o.props.children, e.mode, c, o.key)),
                    (c.return = e),
                    (e = c))
                  : ((c = gi(o.type, o.key, o.props, null, e.mode, c)),
                    Ra(c, o),
                    (c.return = e),
                    (e = c));
              }
              return s(e);
            case g:
              a: {
                for (l = o.key; r !== null; ) {
                  if (r.key === l)
                    if (
                      r.tag === 4 &&
                      r.stateNode.containerInfo === o.containerInfo &&
                      r.stateNode.implementation === o.implementation
                    ) {
                      (n(e, r.sibling),
                        (c = i(r, o.children || [])),
                        (c.return = e),
                        (e = c));
                      break a;
                    } else {
                      n(e, r);
                      break;
                    }
                  (t(e, r), (r = r.sibling));
                }
                ((c = bi(o, e.mode, c)), (c.return = e), (e = c));
              }
              return s(e);
            case ee:
              return ((o = ja(o)), b(e, r, o, c));
          }
          if (se(o)) return v(e, r, o, c);
          if (ie(o)) {
            if (((l = ie(o)), typeof l != `function`)) throw Error(a(150));
            return ((o = l.call(o)), y(e, r, o, c));
          }
          if (typeof o.then == `function`) return b(e, r, La(o), c);
          if (o.$$typeof === x) return b(e, r, aa(e, o), c);
          za(e, o);
        }
        return (typeof o == `string` && o !== ``) ||
          typeof o == `number` ||
          typeof o == `bigint`
          ? ((o = `` + o),
            r !== null && r.tag === 6
              ? (n(e, r.sibling), (c = i(r, o)), (c.return = e), (e = c))
              : (n(e, r), (c = vi(o, e.mode, c)), (c.return = e), (e = c)),
            s(e))
          : n(e, r);
      }
      return function (e, t, n, r) {
        try {
          Ia = 0;
          var i = b(e, t, n, r);
          return ((Fa = null), i);
        } catch (t) {
          if (t === Ta || t === Da) throw t;
          var a = fi(29, t, null, e.mode);
          return ((a.lanes = r), (a.return = e), a);
        }
      };
    }
    var Va = Ba(!0),
      Ha = Ba(!1),
      Ua = !1;
    function Wa(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function Ga(e, t) {
      ((e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null,
          }));
    }
    function Ka(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function qa(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), K & 2)) {
        var i = r.pending;
        return (
          i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
          (r.pending = t),
          (t = li(e)),
          ci(e, null, n),
          t
        );
      }
      return (ai(e, r, t, n), li(e));
    }
    function Ja(e, t, n) {
      if (((t = t.updateQueue), t !== null && ((t = t.shared), n & 4194048))) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), ot(e, n));
      }
    }
    function Ya(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (r !== null && ((r = r.updateQueue), n === r)) {
        var i = null,
          a = null;
        if (((n = n.firstBaseUpdate), n !== null)) {
          do {
            var o = {
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: null,
              next: null,
            };
            (a === null ? (i = a = o) : (a = a.next = o), (n = n.next));
          } while (n !== null);
          a === null ? (i = a = t) : (a = a.next = t);
        } else i = a = t;
        ((n = {
          baseState: r.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: a,
          shared: r.shared,
          callbacks: r.callbacks,
        }),
          (e.updateQueue = n));
        return;
      }
      ((e = n.lastBaseUpdate),
        e === null ? (n.firstBaseUpdate = t) : (e.next = t),
        (n.lastBaseUpdate = t));
    }
    var Xa = !1;
    function Za() {
      if (Xa) {
        var e = ga;
        if (e !== null) throw e;
      }
    }
    function Qa(e, t, n, r) {
      Xa = !1;
      var i = e.updateQueue;
      Ua = !1;
      var a = i.firstBaseUpdate,
        o = i.lastBaseUpdate,
        s = i.shared.pending;
      if (s !== null) {
        i.shared.pending = null;
        var c = s,
          l = c.next;
        ((c.next = null), o === null ? (a = l) : (o.next = l), (o = c));
        var u = e.alternate;
        u !== null &&
          ((u = u.updateQueue),
          (s = u.lastBaseUpdate),
          s !== o &&
            (s === null ? (u.firstBaseUpdate = l) : (s.next = l),
            (u.lastBaseUpdate = c)));
      }
      if (a !== null) {
        var d = i.baseState;
        ((o = 0), (u = l = c = null), (s = a));
        do {
          var f = s.lane & -536870913,
            m = f !== s.lane;
          if (m ? (Y & f) === f : (r & f) === f) {
            (f !== 0 && f === ha && (Xa = !0),
              u !== null &&
                (u = u.next =
                  {
                    lane: 0,
                    tag: s.tag,
                    payload: s.payload,
                    callback: null,
                    next: null,
                  }));
            a: {
              var h = e,
                g = s;
              f = t;
              var _ = n;
              switch (g.tag) {
                case 1:
                  if (((h = g.payload), typeof h == `function`)) {
                    d = h.call(_, d, f);
                    break a;
                  }
                  d = h;
                  break a;
                case 3:
                  h.flags = (h.flags & -65537) | 128;
                case 0:
                  if (
                    ((h = g.payload),
                    (f = typeof h == `function` ? h.call(_, d, f) : h),
                    f == null)
                  )
                    break a;
                  d = p({}, d, f);
                  break a;
                case 2:
                  Ua = !0;
              }
            }
            ((f = s.callback),
              f !== null &&
                ((e.flags |= 64),
                m && (e.flags |= 8192),
                (m = i.callbacks),
                m === null ? (i.callbacks = [f]) : m.push(f)));
          } else
            ((m = {
              lane: f,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null,
            }),
              u === null ? ((l = u = m), (c = d)) : (u = u.next = m),
              (o |= f));
          if (((s = s.next), s === null)) {
            if (((s = i.shared.pending), s === null)) break;
            ((m = s),
              (s = m.next),
              (m.next = null),
              (i.lastBaseUpdate = m),
              (i.shared.pending = null));
          }
        } while (1);
        (u === null && (c = d),
          (i.baseState = c),
          (i.firstBaseUpdate = l),
          (i.lastBaseUpdate = u),
          a === null && (i.shared.lanes = 0),
          (Gl |= o),
          (e.lanes = o),
          (e.memoizedState = d));
      }
    }
    function $a(e, t) {
      if (typeof e != `function`) throw Error(a(191, e));
      e.call(t);
    }
    function eo(e, t) {
      var n = e.callbacks;
      if (n !== null)
        for (e.callbacks = null, e = 0; e < n.length; e++) $a(n[e], t);
    }
    var L = ue(null),
      to = ue(0);
    function no(e, t) {
      ((e = Ul), k(to, e), k(L, t), (Ul = e | t.baseLanes));
    }
    function ro() {
      (k(to, Ul), k(L, L.current));
    }
    function io() {
      ((Ul = to.current), de(L), de(to));
    }
    var ao = ue(null),
      oo = null;
    function so(e) {
      var t = e.alternate;
      (k(R, R.current & 1),
        k(ao, e),
        oo === null &&
          (t === null || L.current !== null || t.memoizedState !== null) &&
          (oo = e));
    }
    function co(e) {
      (k(R, R.current), k(ao, e), oo === null && (oo = e));
    }
    function lo(e) {
      e.tag === 22
        ? (k(R, R.current), k(ao, e), oo === null && (oo = e))
        : uo(e);
    }
    function uo() {
      (k(R, R.current), k(ao, ao.current));
    }
    function fo(e) {
      (de(ao), oo === e && (oo = null), de(R));
    }
    var R = ue(0);
    function po(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && ((n = n.dehydrated), n === null || af(n) || of(n)))
            return t;
        } else if (
          t.tag === 19 &&
          (t.memoizedProps.revealOrder === `forwards` ||
            t.memoizedProps.revealOrder === `backwards` ||
            t.memoizedProps.revealOrder === `unstable_legacy-backwards` ||
            t.memoizedProps.revealOrder === `together`)
        ) {
          if (t.flags & 128) return t;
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
    var mo = 0,
      z = null,
      B = null,
      ho = null,
      go = !1,
      _o = !1,
      V = !1,
      vo = 0,
      yo = 0,
      bo = null,
      xo = 0;
    function H() {
      throw Error(a(321));
    }
    function So(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++)
        if (!Er(e[n], t[n])) return !1;
      return !0;
    }
    function Co(e, t, n, r, i, a) {
      return (
        (mo = a),
        (z = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (E.H = e === null || e.memoizedState === null ? zs : Bs),
        (V = !1),
        (a = n(r, i)),
        (V = !1),
        _o && (a = To(t, n, r, i)),
        wo(e),
        a
      );
    }
    function wo(e) {
      E.H = Rs;
      var t = B !== null && B.next !== null;
      if (((mo = 0), (ho = B = z = null), (go = !1), (yo = 0), (bo = null), t))
        throw Error(a(300));
      e === null ||
        rc ||
        ((e = e.dependencies), e !== null && na(e) && (rc = !0));
    }
    function To(e, t, n, r) {
      z = e;
      var i = 0;
      do {
        if ((_o && (bo = null), (yo = 0), (_o = !1), 25 <= i))
          throw Error(a(301));
        if (((i += 1), (ho = B = null), e.updateQueue != null)) {
          var o = e.updateQueue;
          ((o.lastEffect = null),
            (o.events = null),
            (o.stores = null),
            o.memoCache != null && (o.memoCache.index = 0));
        }
        ((E.H = Vs), (o = t(n, r)));
      } while (_o);
      return o;
    }
    function Eo() {
      var e = E.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == `function` ? Mo(t) : t),
        (e = e.useState()[0]),
        (B === null ? null : B.memoizedState) !== e && (z.flags |= 1024),
        t
      );
    }
    function Do() {
      var e = vo !== 0;
      return ((vo = 0), e);
    }
    function Oo(e, t, n) {
      ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n));
    }
    function ko(e) {
      if (go) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          (t !== null && (t.pending = null), (e = e.next));
        }
        go = !1;
      }
      ((mo = 0), (ho = B = z = null), (_o = !1), (yo = vo = 0), (bo = null));
    }
    function Ao() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        ho === null ? (z.memoizedState = ho = e) : (ho = ho.next = e),
        ho
      );
    }
    function U() {
      if (B === null) {
        var e = z.alternate;
        e = e === null ? null : e.memoizedState;
      } else e = B.next;
      var t = ho === null ? z.memoizedState : ho.next;
      if (t !== null) ((ho = t), (B = e));
      else {
        if (e === null)
          throw z.alternate === null ? Error(a(467)) : Error(a(310));
        ((B = e),
          (e = {
            memoizedState: B.memoizedState,
            baseState: B.baseState,
            baseQueue: B.baseQueue,
            queue: B.queue,
            next: null,
          }),
          ho === null ? (z.memoizedState = ho = e) : (ho = ho.next = e));
      }
      return ho;
    }
    function jo() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Mo(e) {
      var t = yo;
      return (
        (yo += 1),
        bo === null && (bo = []),
        (e = Aa(bo, e, t)),
        (t = z),
        (ho === null ? t.memoizedState : ho.next) === null &&
          ((t = t.alternate),
          (E.H = t === null || t.memoizedState === null ? zs : Bs)),
        e
      );
    }
    function No(e) {
      if (typeof e == `object` && e) {
        if (typeof e.then == `function`) return Mo(e);
        if (e.$$typeof === x) return ia(e);
      }
      throw Error(a(438, String(e)));
    }
    function Po(e) {
      var t = null,
        n = z.updateQueue;
      if ((n !== null && (t = n.memoCache), t == null)) {
        var r = z.alternate;
        r !== null &&
          ((r = r.updateQueue),
          r !== null &&
            ((r = r.memoCache),
            r != null &&
              (t = {
                data: r.data.map(function (e) {
                  return e.slice();
                }),
                index: 0,
              })));
      }
      if (
        ((t ??= { data: [], index: 0 }),
        n === null && ((n = jo()), (z.updateQueue = n)),
        (n.memoCache = t),
        (n = t.data[t.index]),
        n === void 0)
      )
        for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ne;
      return (t.index++, n);
    }
    function Fo(e, t) {
      return typeof t == `function` ? t(e) : t;
    }
    function Io(e) {
      return Lo(U(), B, e);
    }
    function Lo(e, t, n) {
      var r = e.queue;
      if (r === null) throw Error(a(311));
      r.lastRenderedReducer = n;
      var i = e.baseQueue,
        o = r.pending;
      if (o !== null) {
        if (i !== null) {
          var s = i.next;
          ((i.next = o.next), (o.next = s));
        }
        ((t.baseQueue = i = o), (r.pending = null));
      }
      if (((o = e.baseState), i === null)) e.memoizedState = o;
      else {
        t = i.next;
        var c = (s = null),
          l = null,
          u = t,
          d = !1;
        do {
          var f = u.lane & -536870913;
          if (f === u.lane ? (mo & f) === f : (Y & f) === f) {
            var p = u.revertLane;
            if (p === 0)
              (l !== null &&
                (l = l.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null,
                  }),
                f === ha && (d = !0));
            else if ((mo & p) === p) {
              ((u = u.next), p === ha && (d = !0));
              continue;
            } else
              ((f = {
                lane: 0,
                revertLane: u.revertLane,
                gesture: null,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
                l === null ? ((c = l = f), (s = o)) : (l = l.next = f),
                (z.lanes |= p),
                (Gl |= p));
            ((f = u.action),
              V && n(o, f),
              (o = u.hasEagerState ? u.eagerState : n(o, f)));
          } else
            ((p = {
              lane: f,
              revertLane: u.revertLane,
              gesture: u.gesture,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
              l === null ? ((c = l = p), (s = o)) : (l = l.next = p),
              (z.lanes |= f),
              (Gl |= f));
          u = u.next;
        } while (u !== null && u !== t);
        if (
          (l === null ? (s = o) : (l.next = c),
          !Er(o, e.memoizedState) && ((rc = !0), d && ((n = ga), n !== null)))
        )
          throw n;
        ((e.memoizedState = o),
          (e.baseState = s),
          (e.baseQueue = l),
          (r.lastRenderedState = o));
      }
      return (i === null && (r.lanes = 0), [e.memoizedState, r.dispatch]);
    }
    function Ro(e) {
      var t = U(),
        n = t.queue;
      if (n === null) throw Error(a(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        i = n.pending,
        o = t.memoizedState;
      if (i !== null) {
        n.pending = null;
        var s = (i = i.next);
        do ((o = e(o, s.action)), (s = s.next));
        while (s !== i);
        (Er(o, t.memoizedState) || (rc = !0),
          (t.memoizedState = o),
          t.baseQueue === null && (t.baseState = o),
          (n.lastRenderedState = o));
      }
      return [o, r];
    }
    function zo(e, t, n) {
      var r = z,
        i = U(),
        o = I;
      if (o) {
        if (n === void 0) throw Error(a(407));
        n = n();
      } else n = t();
      var s = !Er((B || i).memoizedState, n);
      if (
        (s && ((i.memoizedState = n), (rc = !0)),
        (i = i.queue),
        us(Ho.bind(null, r, i, e), [e]),
        i.getSnapshot !== t || s || (ho !== null && ho.memoizedState.tag & 1))
      ) {
        if (
          ((r.flags |= 2048),
          as(9, { destroy: void 0 }, Vo.bind(null, r, i, n, t), null),
          q === null)
        )
          throw Error(a(349));
        o || mo & 127 || Bo(r, t, n);
      }
      return n;
    }
    function Bo(e, t, n) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: n }),
        (t = z.updateQueue),
        t === null
          ? ((t = jo()), (z.updateQueue = t), (t.stores = [e]))
          : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
    }
    function Vo(e, t, n, r) {
      ((t.value = n), (t.getSnapshot = r), Uo(t) && Wo(e));
    }
    function Ho(e, t, n) {
      return n(function () {
        Uo(t) && Wo(e);
      });
    }
    function Uo(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Er(e, n);
      } catch {
        return !0;
      }
    }
    function Wo(e) {
      var t = si(e, 2);
      t !== null && hu(t, e, 2);
    }
    function Go(e) {
      var t = Ao();
      if (typeof e == `function`) {
        var n = e;
        if (((e = n()), V)) {
          Ve(!0);
          try {
            n();
          } finally {
            Ve(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Fo,
          lastRenderedState: e,
        }),
        t
      );
    }
    function Ko(e, t, n, r) {
      return ((e.baseState = n), Lo(e, B, typeof r == `function` ? r : Fo));
    }
    function qo(e, t, n, r, i) {
      if (Fs(e)) throw Error(a(485));
      if (((e = t.action), e !== null)) {
        var o = {
          payload: i,
          action: e,
          next: null,
          isTransition: !0,
          status: `pending`,
          value: null,
          reason: null,
          listeners: [],
          then: function (e) {
            o.listeners.push(e);
          },
        };
        (E.T === null ? (o.isTransition = !1) : n(!0),
          r(o),
          (n = t.pending),
          n === null
            ? ((o.next = t.pending = o), Jo(t, o))
            : ((o.next = n.next), (t.pending = n.next = o)));
      }
    }
    function Jo(e, t) {
      var n = t.action,
        r = t.payload,
        i = e.state;
      if (t.isTransition) {
        var a = E.T,
          o = {};
        E.T = o;
        try {
          var s = n(i, r),
            c = E.S;
          (c !== null && c(o, s), Yo(e, t, s));
        } catch (n) {
          Zo(e, t, n);
        } finally {
          (a !== null && o.types !== null && (a.types = o.types), (E.T = a));
        }
      } else
        try {
          ((a = n(i, r)), Yo(e, t, a));
        } catch (n) {
          Zo(e, t, n);
        }
    }
    function Yo(e, t, n) {
      typeof n == `object` && n && typeof n.then == `function`
        ? n.then(
            function (n) {
              Xo(e, t, n);
            },
            function (n) {
              return Zo(e, t, n);
            },
          )
        : Xo(e, t, n);
    }
    function Xo(e, t, n) {
      ((t.status = `fulfilled`),
        (t.value = n),
        Qo(t),
        (e.state = n),
        (t = e.pending),
        t !== null &&
          ((n = t.next),
          n === t
            ? (e.pending = null)
            : ((n = n.next), (t.next = n), Jo(e, n))));
    }
    function Zo(e, t, n) {
      var r = e.pending;
      if (((e.pending = null), r !== null)) {
        r = r.next;
        do ((t.status = `rejected`), (t.reason = n), Qo(t), (t = t.next));
        while (t !== r);
      }
      e.action = null;
    }
    function Qo(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function $o(e, t) {
      return t;
    }
    function es(e, t) {
      if (I) {
        var n = q.formState;
        if (n !== null) {
          a: {
            var r = z;
            if (I) {
              if (F) {
                b: {
                  for (var i = F, a = zi; i.nodeType !== 8; ) {
                    if (!a) {
                      i = null;
                      break b;
                    }
                    if (((i = cf(i.nextSibling)), i === null)) {
                      i = null;
                      break b;
                    }
                  }
                  ((a = i.data), (i = a === `F!` || a === `F` ? i : null));
                }
                if (i) {
                  ((F = cf(i.nextSibling)), (r = i.data === `F!`));
                  break a;
                }
              }
              Vi(r);
            }
            r = !1;
          }
          r && (t = n[0]);
        }
      }
      return (
        (n = Ao()),
        (n.memoizedState = n.baseState = t),
        (r = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: $o,
          lastRenderedState: t,
        }),
        (n.queue = r),
        (n = Ms.bind(null, z, r)),
        (r.dispatch = n),
        (r = Go(!1)),
        (a = Ps.bind(null, z, !1, r.queue)),
        (r = Ao()),
        (i = { state: t, dispatch: null, action: e, pending: null }),
        (r.queue = i),
        (n = qo.bind(null, z, i, a, n)),
        (i.dispatch = n),
        (r.memoizedState = e),
        [t, n, !1]
      );
    }
    function ts(e) {
      return ns(U(), B, e);
    }
    function ns(e, t, n) {
      if (
        ((t = Lo(e, t, $o)[0]),
        (e = Io(Fo)[0]),
        typeof t == `object` && t && typeof t.then == `function`)
      )
        try {
          var r = Mo(t);
        } catch (e) {
          throw e === Ta ? Da : e;
        }
      else r = t;
      t = U();
      var i = t.queue,
        a = i.dispatch;
      return (
        n !== t.memoizedState &&
          ((z.flags |= 2048),
          as(9, { destroy: void 0 }, rs.bind(null, i, n), null)),
        [r, a, e]
      );
    }
    function rs(e, t) {
      e.action = t;
    }
    function is(e) {
      var t = U(),
        n = B;
      if (n !== null) return ns(t, n, e);
      (U(), (t = t.memoizedState), (n = U()));
      var r = n.queue.dispatch;
      return ((n.memoizedState = e), [t, r, !1]);
    }
    function as(e, t, n, r) {
      return (
        (e = { tag: e, create: n, deps: r, inst: t, next: null }),
        (t = z.updateQueue),
        t === null && ((t = jo()), (z.updateQueue = t)),
        (n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
        e
      );
    }
    function os() {
      return U().memoizedState;
    }
    function ss(e, t, n, r) {
      var i = Ao();
      ((z.flags |= e),
        (i.memoizedState = as(
          1 | t,
          { destroy: void 0 },
          n,
          r === void 0 ? null : r,
        )));
    }
    function cs(e, t, n, r) {
      var i = U();
      r = r === void 0 ? null : r;
      var a = i.memoizedState.inst;
      B !== null && r !== null && So(r, B.memoizedState.deps)
        ? (i.memoizedState = as(t, a, n, r))
        : ((z.flags |= e), (i.memoizedState = as(1 | t, a, n, r)));
    }
    function ls(e, t) {
      ss(8390656, 8, e, t);
    }
    function us(e, t) {
      cs(2048, 8, e, t);
    }
    function ds(e) {
      z.flags |= 4;
      var t = z.updateQueue;
      if (t === null) ((t = jo()), (z.updateQueue = t), (t.events = [e]));
      else {
        var n = t.events;
        n === null ? (t.events = [e]) : n.push(e);
      }
    }
    function fs(e) {
      var t = U().memoizedState;
      return (
        ds({ ref: t, nextImpl: e }),
        function () {
          if (K & 2) throw Error(a(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function ps(e, t) {
      return cs(4, 2, e, t);
    }
    function ms(e, t) {
      return cs(4, 4, e, t);
    }
    function hs(e, t) {
      if (typeof t == `function`) {
        e = e();
        var n = t(e);
        return function () {
          typeof n == `function` ? n() : t(null);
        };
      }
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function gs(e, t, n) {
      ((n = n == null ? null : n.concat([e])),
        cs(4, 4, hs.bind(null, t, e), n));
    }
    function _s() {}
    function vs(e, t) {
      var n = U();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return t !== null && So(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
    }
    function ys(e, t) {
      var n = U();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      if (t !== null && So(t, r[1])) return r[0];
      if (((r = e()), V)) {
        Ve(!0);
        try {
          e();
        } finally {
          Ve(!1);
        }
      }
      return ((n.memoizedState = [r, t]), r);
    }
    function bs(e, t, n) {
      return n === void 0 || (mo & 1073741824 && !(Y & 261930))
        ? (e.memoizedState = t)
        : ((e.memoizedState = n), (e = mu()), (z.lanes |= e), (Gl |= e), n);
    }
    function xs(e, t, n, r) {
      return Er(n, t)
        ? n
        : L.current === null
          ? !(mo & 42) || (mo & 1073741824 && !(Y & 261930))
            ? ((rc = !0), (e.memoizedState = n))
            : ((e = mu()), (z.lanes |= e), (Gl |= e), t)
          : ((e = bs(e, n, r)), Er(e, t) || (rc = !0), e);
    }
    function Ss(e, t, n, r, i) {
      var a = D.p;
      D.p = a !== 0 && 8 > a ? a : 8;
      var o = E.T,
        s = {};
      ((E.T = s), Ps(e, !1, t, n));
      try {
        var c = i(),
          l = E.S;
        (l !== null && l(s, c),
          typeof c == `object` && c && typeof c.then == `function`
            ? Ns(e, t, ya(c, r), pu(e))
            : Ns(e, t, r, pu(e)));
      } catch (n) {
        Ns(e, t, { then: function () {}, status: `rejected`, reason: n }, pu());
      } finally {
        ((D.p = a),
          o !== null && s.types !== null && (o.types = s.types),
          (E.T = o));
      }
    }
    function Cs() {}
    function ws(e, t, n, r) {
      if (e.tag !== 5) throw Error(a(476));
      var i = Ts(e).queue;
      Ss(
        e,
        i,
        t,
        O,
        n === null
          ? Cs
          : function () {
              return (Es(e), n(r));
            },
      );
    }
    function Ts(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: O,
        baseState: O,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Fo,
          lastRenderedState: O,
        },
        next: null,
      };
      var n = {};
      return (
        (t.next = {
          memoizedState: n,
          baseState: n,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Fo,
            lastRenderedState: n,
          },
          next: null,
        }),
        (e.memoizedState = t),
        (e = e.alternate),
        e !== null && (e.memoizedState = t),
        t
      );
    }
    function Es(e) {
      var t = Ts(e);
      (t.next === null && (t = e.alternate.memoizedState),
        Ns(e, t.next.queue, {}, pu()));
    }
    function Ds() {
      return ia(Qf);
    }
    function Os() {
      return U().memoizedState;
    }
    function ks() {
      return U().memoizedState;
    }
    function As(e) {
      for (var t = e.return; t !== null; ) {
        switch (t.tag) {
          case 24:
          case 3:
            var n = pu();
            e = Ka(n);
            var r = qa(t, e, n);
            (r !== null && (hu(r, t, n), Ja(r, t, n)),
              (t = { cache: da() }),
              (e.payload = t));
            return;
        }
        t = t.return;
      }
    }
    function js(e, t, n) {
      var r = pu();
      ((n = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        Fs(e)
          ? Is(t, n)
          : ((n = oi(e, t, n, r)), n !== null && (hu(n, e, r), Ls(n, t, r))));
    }
    function Ms(e, t, n) {
      Ns(e, t, n, pu());
    }
    function Ns(e, t, n, r) {
      var i = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (Fs(e)) Is(t, i);
      else {
        var a = e.alternate;
        if (
          e.lanes === 0 &&
          (a === null || a.lanes === 0) &&
          ((a = t.lastRenderedReducer), a !== null)
        )
          try {
            var o = t.lastRenderedState,
              s = a(o, n);
            if (((i.hasEagerState = !0), (i.eagerState = s), Er(s, o)))
              return (ai(e, t, i, 0), q === null && ii(), !1);
          } catch {}
        if (((n = oi(e, t, i, r)), n !== null))
          return (hu(n, e, r), Ls(n, t, r), !0);
      }
      return !1;
    }
    function Ps(e, t, n, r) {
      if (
        ((r = {
          lane: 2,
          revertLane: dd(),
          gesture: null,
          action: r,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        Fs(e))
      ) {
        if (t) throw Error(a(479));
      } else ((t = oi(e, n, r, 2)), t !== null && hu(t, e, 2));
    }
    function Fs(e) {
      var t = e.alternate;
      return e === z || (t !== null && t === z);
    }
    function Is(e, t) {
      _o = go = !0;
      var n = e.pending;
      (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (e.pending = t));
    }
    function Ls(e, t, n) {
      if (n & 4194048) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), ot(e, n));
      }
    }
    var Rs = {
      readContext: ia,
      use: No,
      useCallback: H,
      useContext: H,
      useEffect: H,
      useImperativeHandle: H,
      useLayoutEffect: H,
      useInsertionEffect: H,
      useMemo: H,
      useReducer: H,
      useRef: H,
      useState: H,
      useDebugValue: H,
      useDeferredValue: H,
      useTransition: H,
      useSyncExternalStore: H,
      useId: H,
      useHostTransitionStatus: H,
      useFormState: H,
      useActionState: H,
      useOptimistic: H,
      useMemoCache: H,
      useCacheRefresh: H,
    };
    Rs.useEffectEvent = H;
    var zs = {
        readContext: ia,
        use: No,
        useCallback: function (e, t) {
          return ((Ao().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: ia,
        useEffect: ls,
        useImperativeHandle: function (e, t, n) {
          ((n = n == null ? null : n.concat([e])),
            ss(4194308, 4, hs.bind(null, t, e), n));
        },
        useLayoutEffect: function (e, t) {
          return ss(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          ss(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = Ao();
          t = t === void 0 ? null : t;
          var r = e();
          if (V) {
            Ve(!0);
            try {
              e();
            } finally {
              Ve(!1);
            }
          }
          return ((n.memoizedState = [r, t]), r);
        },
        useReducer: function (e, t, n) {
          var r = Ao();
          if (n !== void 0) {
            var i = n(t);
            if (V) {
              Ve(!0);
              try {
                n(t);
              } finally {
                Ve(!1);
              }
            }
          } else i = t;
          return (
            (r.memoizedState = r.baseState = i),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: i,
            }),
            (r.queue = e),
            (e = e.dispatch = js.bind(null, z, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = Ao();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: function (e) {
          e = Go(e);
          var t = e.queue,
            n = Ms.bind(null, z, t);
          return ((t.dispatch = n), [e.memoizedState, n]);
        },
        useDebugValue: _s,
        useDeferredValue: function (e, t) {
          return bs(Ao(), e, t);
        },
        useTransition: function () {
          var e = Go(!1);
          return (
            (e = Ss.bind(null, z, e.queue, !0, !1)),
            (Ao().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function (e, t, n) {
          var r = z,
            i = Ao();
          if (I) {
            if (n === void 0) throw Error(a(407));
            n = n();
          } else {
            if (((n = t()), q === null)) throw Error(a(349));
            Y & 127 || Bo(r, t, n);
          }
          i.memoizedState = n;
          var o = { value: n, getSnapshot: t };
          return (
            (i.queue = o),
            ls(Ho.bind(null, r, o, e), [e]),
            (r.flags |= 2048),
            as(9, { destroy: void 0 }, Vo.bind(null, r, o, n, t), null),
            n
          );
        },
        useId: function () {
          var e = Ao(),
            t = q.identifierPrefix;
          if (I) {
            var n = ji,
              r = Ai;
            ((n = (r & ~(1 << (32 - He(r) - 1))).toString(32) + n),
              (t = `_` + t + `R_` + n),
              (n = vo++),
              0 < n && (t += `H` + n.toString(32)),
              (t += `_`));
          } else ((n = xo++), (t = `_` + t + `r_` + n.toString(32) + `_`));
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: Ds,
        useFormState: es,
        useActionState: es,
        useOptimistic: function (e) {
          var t = Ao();
          t.memoizedState = t.baseState = e;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = n),
            (t = Ps.bind(null, z, !0, n)),
            (n.dispatch = t),
            [e, t]
          );
        },
        useMemoCache: Po,
        useCacheRefresh: function () {
          return (Ao().memoizedState = As.bind(null, z));
        },
        useEffectEvent: function (e) {
          var t = Ao(),
            n = { impl: e };
          return (
            (t.memoizedState = n),
            function () {
              if (K & 2) throw Error(a(440));
              return n.impl.apply(void 0, arguments);
            }
          );
        },
      },
      Bs = {
        readContext: ia,
        use: No,
        useCallback: vs,
        useContext: ia,
        useEffect: us,
        useImperativeHandle: gs,
        useInsertionEffect: ps,
        useLayoutEffect: ms,
        useMemo: ys,
        useReducer: Io,
        useRef: os,
        useState: function () {
          return Io(Fo);
        },
        useDebugValue: _s,
        useDeferredValue: function (e, t) {
          return xs(U(), B.memoizedState, e, t);
        },
        useTransition: function () {
          var e = Io(Fo)[0],
            t = U().memoizedState;
          return [typeof e == `boolean` ? e : Mo(e), t];
        },
        useSyncExternalStore: zo,
        useId: Os,
        useHostTransitionStatus: Ds,
        useFormState: ts,
        useActionState: ts,
        useOptimistic: function (e, t) {
          return Ko(U(), B, e, t);
        },
        useMemoCache: Po,
        useCacheRefresh: ks,
      };
    Bs.useEffectEvent = fs;
    var Vs = {
      readContext: ia,
      use: No,
      useCallback: vs,
      useContext: ia,
      useEffect: us,
      useImperativeHandle: gs,
      useInsertionEffect: ps,
      useLayoutEffect: ms,
      useMemo: ys,
      useReducer: Ro,
      useRef: os,
      useState: function () {
        return Ro(Fo);
      },
      useDebugValue: _s,
      useDeferredValue: function (e, t) {
        var n = U();
        return B === null ? bs(n, e, t) : xs(n, B.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Ro(Fo)[0],
          t = U().memoizedState;
        return [typeof e == `boolean` ? e : Mo(e), t];
      },
      useSyncExternalStore: zo,
      useId: Os,
      useHostTransitionStatus: Ds,
      useFormState: is,
      useActionState: is,
      useOptimistic: function (e, t) {
        var n = U();
        return B === null
          ? ((n.baseState = e), [e, n.queue.dispatch])
          : Ko(n, B, e, t);
      },
      useMemoCache: Po,
      useCacheRefresh: ks,
    };
    Vs.useEffectEvent = fs;
    function Hs(e, t, n, r) {
      ((t = e.memoizedState),
        (n = n(r, t)),
        (n = n == null ? t : p({}, t, n)),
        (e.memoizedState = n),
        e.lanes === 0 && (e.updateQueue.baseState = n));
    }
    var Us = {
      enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = pu(),
          i = Ka(r);
        ((i.payload = t),
          n != null && (i.callback = n),
          (t = qa(e, i, r)),
          t !== null && (hu(t, e, r), Ja(t, e, r)));
      },
      enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = pu(),
          i = Ka(r);
        ((i.tag = 1),
          (i.payload = t),
          n != null && (i.callback = n),
          (t = qa(e, i, r)),
          t !== null && (hu(t, e, r), Ja(t, e, r)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = pu(),
          r = Ka(n);
        ((r.tag = 2),
          t != null && (r.callback = t),
          (t = qa(e, r, n)),
          t !== null && (hu(t, e, n), Ja(t, e, n)));
      },
    };
    function Ws(e, t, n, r, i, a, o) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == `function`
          ? e.shouldComponentUpdate(r, a, o)
          : t.prototype && t.prototype.isPureReactComponent
            ? !Dr(n, r) || !Dr(i, a)
            : !0
      );
    }
    function Gs(e, t, n, r) {
      ((e = t.state),
        typeof t.componentWillReceiveProps == `function` &&
          t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == `function` &&
          t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && Us.enqueueReplaceState(t, t.state, null));
    }
    function Ks(e, t) {
      var n = t;
      if (`ref` in t) for (var r in ((n = {}), t)) r !== `ref` && (n[r] = t[r]);
      if ((e = e.defaultProps))
        for (var i in (n === t && (n = p({}, n)), e))
          n[i] === void 0 && (n[i] = e[i]);
      return n;
    }
    function qs(e) {
      ei(e);
    }
    function Js(e) {
      console.error(e);
    }
    function Ys(e) {
      ei(e);
    }
    function Xs(e, t) {
      try {
        var n = e.onUncaughtError;
        n(t.value, { componentStack: t.stack });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function Zs(e, t, n) {
      try {
        var r = e.onCaughtError;
        r(n.value, {
          componentStack: n.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null,
        });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function Qs(e, t, n) {
      return (
        (n = Ka(n)),
        (n.tag = 3),
        (n.payload = { element: null }),
        (n.callback = function () {
          Xs(e, t);
        }),
        n
      );
    }
    function $s(e) {
      return ((e = Ka(e)), (e.tag = 3), e);
    }
    function ec(e, t, n, r) {
      var i = n.type.getDerivedStateFromError;
      if (typeof i == `function`) {
        var a = r.value;
        ((e.payload = function () {
          return i(a);
        }),
          (e.callback = function () {
            Zs(t, n, r);
          }));
      }
      var o = n.stateNode;
      o !== null &&
        typeof o.componentDidCatch == `function` &&
        (e.callback = function () {
          (Zs(t, n, r),
            typeof i != `function` &&
              (ru === null ? (ru = new Set([this])) : ru.add(this)));
          var e = r.stack;
          this.componentDidCatch(r.value, {
            componentStack: e === null ? `` : e,
          });
        });
    }
    function tc(e, t, n, r, i) {
      if (
        ((n.flags |= 32768),
        typeof r == `object` && r && typeof r.then == `function`)
      ) {
        if (
          ((t = n.alternate),
          t !== null && ta(t, n, i, !0),
          (n = ao.current),
          n !== null)
        ) {
          switch (n.tag) {
            case 31:
            case 13:
              return (
                oo === null
                  ? Du()
                  : n.alternate === null && Wl === 0 && (Wl = 3),
                (n.flags &= -257),
                (n.flags |= 65536),
                (n.lanes = i),
                r === Oa
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null ? (n.updateQueue = new Set([r])) : t.add(r),
                    Gu(e, r, i)),
                !1
              );
            case 22:
              return (
                (n.flags |= 65536),
                r === Oa
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([r]),
                        }),
                        (n.updateQueue = t))
                      : ((n = t.retryQueue),
                        n === null ? (t.retryQueue = new Set([r])) : n.add(r)),
                    Gu(e, r, i)),
                !1
              );
          }
          throw Error(a(435, n.tag));
        }
        return (Gu(e, r, i), Du(), !1);
      }
      if (I)
        return (
          (t = ao.current),
          t === null
            ? (r !== Bi && ((t = Error(a(423), { cause: r })), qi(Si(t, n))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (i &= -i),
              (e.lanes |= i),
              (r = Si(r, n)),
              (i = Qs(e.stateNode, r, i)),
              Ya(e, i),
              Wl !== 4 && (Wl = 2))
            : (!(t.flags & 65536) && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = i),
              r !== Bi && ((e = Error(a(422), { cause: r })), qi(Si(e, n)))),
          !1
        );
      var o = Error(a(520), { cause: r });
      if (
        ((o = Si(o, n)),
        Xl === null ? (Xl = [o]) : Xl.push(o),
        Wl !== 4 && (Wl = 2),
        t === null)
      )
        return !0;
      ((r = Si(r, n)), (n = t));
      do {
        switch (n.tag) {
          case 3:
            return (
              (n.flags |= 65536),
              (e = i & -i),
              (n.lanes |= e),
              (e = Qs(n.stateNode, r, e)),
              Ya(n, e),
              !1
            );
          case 1:
            if (
              ((t = n.type),
              (o = n.stateNode),
              !(n.flags & 128) &&
                (typeof t.getDerivedStateFromError == `function` ||
                  (o !== null &&
                    typeof o.componentDidCatch == `function` &&
                    (ru === null || !ru.has(o)))))
            )
              return (
                (n.flags |= 65536),
                (i &= -i),
                (n.lanes |= i),
                (i = $s(i)),
                ec(i, e, n, r),
                Ya(n, i),
                !1
              );
        }
        n = n.return;
      } while (n !== null);
      return !1;
    }
    var nc = Error(a(461)),
      rc = !1;
    function ic(e, t, n, r) {
      t.child = e === null ? Ha(t, null, n, r) : Va(t, e.child, n, r);
    }
    function ac(e, t, n, r, i) {
      n = n.render;
      var a = t.ref;
      if (`ref` in r) {
        var o = {};
        for (var s in r) s !== `ref` && (o[s] = r[s]);
      } else o = r;
      return (
        ra(t),
        (r = Co(e, t, n, o, a, i)),
        (s = Do()),
        e !== null && !rc
          ? (Oo(e, t, i), kc(e, t, i))
          : (I && s && Pi(t), (t.flags |= 1), ic(e, t, r, i), t.child)
      );
    }
    function oc(e, t, n, r, i) {
      if (e === null) {
        var a = n.type;
        return typeof a == `function` &&
          !pi(a) &&
          a.defaultProps === void 0 &&
          n.compare === null
          ? ((t.tag = 15), (t.type = a), sc(e, t, a, r, i))
          : ((e = gi(n.type, null, r, t, t.mode, i)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((a = e.child), !Ac(e, i))) {
        var o = a.memoizedProps;
        if (
          ((n = n.compare),
          (n = n === null ? Dr : n),
          n(o, r) && e.ref === t.ref)
        )
          return kc(e, t, i);
      }
      return (
        (t.flags |= 1),
        (e = mi(a, r)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function sc(e, t, n, r, i) {
      if (e !== null) {
        var a = e.memoizedProps;
        if (Dr(a, r) && e.ref === t.ref)
          if (((rc = !1), (t.pendingProps = r = a), Ac(e, i)))
            e.flags & 131072 && (rc = !0);
          else return ((t.lanes = e.lanes), kc(e, t, i));
      }
      return hc(e, t, n, r, i);
    }
    function cc(e, t, n, r) {
      var i = r.children,
        a = e === null ? null : e.memoizedState;
      if (
        (e === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        r.mode === `hidden`)
      ) {
        if (t.flags & 128) {
          if (((a = a === null ? n : a.baseLanes | n), e !== null)) {
            for (r = t.child = e.child, i = 0; r !== null; )
              ((i = i | r.lanes | r.childLanes), (r = r.sibling));
            r = i & ~a;
          } else ((r = 0), (t.child = null));
          return uc(e, t, a, n, r);
        }
        if (n & 536870912)
          ((t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && Ca(t, a === null ? null : a.cachePool),
            a === null ? ro() : no(t, a),
            lo(t));
        else
          return (
            (r = t.lanes = 536870912),
            uc(e, t, a === null ? n : a.baseLanes | n, n, r)
          );
      } else
        a === null
          ? (e !== null && Ca(t, null), ro(), uo(t))
          : (Ca(t, a.cachePool), no(t, a), uo(t), (t.memoizedState = null));
      return (ic(e, t, i, n), t.child);
    }
    function lc(e, t) {
      return (
        (e !== null && e.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function uc(e, t, n, r, i) {
      var a = Sa();
      return (
        (a = a === null ? null : { parent: ua._currentValue, pool: a }),
        (t.memoizedState = { baseLanes: n, cachePool: a }),
        e !== null && Ca(t, null),
        ro(),
        lo(t),
        e !== null && ta(e, t, r, !0),
        (t.childLanes = i),
        null
      );
    }
    function dc(e, t) {
      return (
        (t = wc({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function fc(e, t, n) {
      return (
        Va(t, e.child, null, n),
        (e = dc(t, t.pendingProps)),
        (e.flags |= 2),
        fo(t),
        (t.memoizedState = null),
        e
      );
    }
    function pc(e, t, n) {
      var r = t.pendingProps,
        i = !!(t.flags & 128);
      if (((t.flags &= -129), e === null)) {
        if (I) {
          if (r.mode === `hidden`)
            return ((e = dc(t, r)), (t.lanes = 536870912), lc(null, e));
          if (
            (co(t),
            (e = F)
              ? ((e = rf(e, zi)),
                (e = e !== null && e.data === `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: ki === null ? null : { id: Ai, overflow: ji },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = yi(e)),
                  (n.return = t),
                  (t.child = n),
                  (Li = t),
                  (F = null)))
              : (e = null),
            e === null)
          )
            throw Vi(t);
          return ((t.lanes = 536870912), null);
        }
        return dc(t, r);
      }
      var o = e.memoizedState;
      if (o !== null) {
        var s = o.dehydrated;
        if ((co(t), i))
          if (t.flags & 256) ((t.flags &= -257), (t = fc(e, t, n)));
          else if (t.memoizedState !== null)
            ((t.child = e.child), (t.flags |= 128), (t = null));
          else throw Error(a(558));
        else if (
          (rc || ta(e, t, n, !1), (i = (n & e.childLanes) !== 0), rc || i)
        ) {
          if (
            ((r = q),
            r !== null && ((s = st(r, n)), s !== 0 && s !== o.retryLane))
          )
            throw ((o.retryLane = s), si(e, s), hu(r, e, s), nc);
          (Du(), (t = fc(e, t, n)));
        } else
          ((e = o.treeContext),
            (F = cf(s.nextSibling)),
            (Li = t),
            (I = !0),
            (Ri = null),
            (zi = !1),
            e !== null && Ii(t, e),
            (t = dc(t, r)),
            (t.flags |= 4096));
        return t;
      }
      return (
        (e = mi(e.child, { mode: r.mode, children: r.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function mc(e, t) {
      var n = t.ref;
      if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof n != `function` && typeof n != `object`) throw Error(a(284));
        (e === null || e.ref !== n) && (t.flags |= 4194816);
      }
    }
    function hc(e, t, n, r, i) {
      return (
        ra(t),
        (n = Co(e, t, n, r, void 0, i)),
        (r = Do()),
        e !== null && !rc
          ? (Oo(e, t, i), kc(e, t, i))
          : (I && r && Pi(t), (t.flags |= 1), ic(e, t, n, i), t.child)
      );
    }
    function gc(e, t, n, r, i, a) {
      return (
        ra(t),
        (t.updateQueue = null),
        (n = To(t, r, n, i)),
        wo(e),
        (r = Do()),
        e !== null && !rc
          ? (Oo(e, t, a), kc(e, t, a))
          : (I && r && Pi(t), (t.flags |= 1), ic(e, t, n, a), t.child)
      );
    }
    function _c(e, t, n, r, i) {
      if ((ra(t), t.stateNode === null)) {
        var a = ui,
          o = n.contextType;
        (typeof o == `object` && o && (a = ia(o)),
          (a = new n(r, a)),
          (t.memoizedState =
            a.state !== null && a.state !== void 0 ? a.state : null),
          (a.updater = Us),
          (t.stateNode = a),
          (a._reactInternals = t),
          (a = t.stateNode),
          (a.props = r),
          (a.state = t.memoizedState),
          (a.refs = {}),
          Wa(t),
          (o = n.contextType),
          (a.context = typeof o == `object` && o ? ia(o) : ui),
          (a.state = t.memoizedState),
          (o = n.getDerivedStateFromProps),
          typeof o == `function` &&
            (Hs(t, n, o, r), (a.state = t.memoizedState)),
          typeof n.getDerivedStateFromProps == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function` ||
            (typeof a.UNSAFE_componentWillMount != `function` &&
              typeof a.componentWillMount != `function`) ||
            ((o = a.state),
            typeof a.componentWillMount == `function` && a.componentWillMount(),
            typeof a.UNSAFE_componentWillMount == `function` &&
              a.UNSAFE_componentWillMount(),
            o !== a.state && Us.enqueueReplaceState(a, a.state, null),
            Qa(t, r, a, i),
            Za(),
            (a.state = t.memoizedState)),
          typeof a.componentDidMount == `function` && (t.flags |= 4194308),
          (r = !0));
      } else if (e === null) {
        a = t.stateNode;
        var s = t.memoizedProps,
          c = Ks(n, s);
        a.props = c;
        var l = a.context,
          u = n.contextType;
        ((o = ui), typeof u == `object` && u && (o = ia(u)));
        var d = n.getDerivedStateFromProps;
        ((u =
          typeof d == `function` ||
          typeof a.getSnapshotBeforeUpdate == `function`),
          (s = t.pendingProps !== s),
          u ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((s || l !== o) && Gs(t, a, r, o)),
          (Ua = !1));
        var f = t.memoizedState;
        ((a.state = f),
          Qa(t, r, a, i),
          Za(),
          (l = t.memoizedState),
          s || f !== l || Ua
            ? (typeof d == `function` &&
                (Hs(t, n, d, r), (l = t.memoizedState)),
              (c = Ua || Ws(t, n, c, r, f, l, o))
                ? (u ||
                    (typeof a.UNSAFE_componentWillMount != `function` &&
                      typeof a.componentWillMount != `function`) ||
                    (typeof a.componentWillMount == `function` &&
                      a.componentWillMount(),
                    typeof a.UNSAFE_componentWillMount == `function` &&
                      a.UNSAFE_componentWillMount()),
                  typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308))
                : (typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = r),
                  (t.memoizedState = l)),
              (a.props = r),
              (a.state = l),
              (a.context = o),
              (r = c))
            : (typeof a.componentDidMount == `function` && (t.flags |= 4194308),
              (r = !1)));
      } else {
        ((a = t.stateNode),
          Ga(e, t),
          (o = t.memoizedProps),
          (u = Ks(n, o)),
          (a.props = u),
          (d = t.pendingProps),
          (f = a.context),
          (l = n.contextType),
          (c = ui),
          typeof l == `object` && l && (c = ia(l)),
          (s = n.getDerivedStateFromProps),
          (l =
            typeof s == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function`) ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((o !== d || f !== c) && Gs(t, a, r, c)),
          (Ua = !1),
          (f = t.memoizedState),
          (a.state = f),
          Qa(t, r, a, i),
          Za());
        var p = t.memoizedState;
        o !== d ||
        f !== p ||
        Ua ||
        (e !== null && e.dependencies !== null && na(e.dependencies))
          ? (typeof s == `function` && (Hs(t, n, s, r), (p = t.memoizedState)),
            (u =
              Ua ||
              Ws(t, n, u, r, f, p, c) ||
              (e !== null && e.dependencies !== null && na(e.dependencies)))
              ? (l ||
                  (typeof a.UNSAFE_componentWillUpdate != `function` &&
                    typeof a.componentWillUpdate != `function`) ||
                  (typeof a.componentWillUpdate == `function` &&
                    a.componentWillUpdate(r, p, c),
                  typeof a.UNSAFE_componentWillUpdate == `function` &&
                    a.UNSAFE_componentWillUpdate(r, p, c)),
                typeof a.componentDidUpdate == `function` && (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate == `function` &&
                  (t.flags |= 1024))
              : (typeof a.componentDidUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = r),
                (t.memoizedState = p)),
            (a.props = r),
            (a.state = p),
            (a.context = c),
            (r = u))
          : (typeof a.componentDidUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 1024),
            (r = !1));
      }
      return (
        (a = r),
        mc(e, t),
        (r = !!(t.flags & 128)),
        a || r
          ? ((a = t.stateNode),
            (n =
              r && typeof n.getDerivedStateFromError != `function`
                ? null
                : a.render()),
            (t.flags |= 1),
            e !== null && r
              ? ((t.child = Va(t, e.child, null, i)),
                (t.child = Va(t, null, n, i)))
              : ic(e, t, n, i),
            (t.memoizedState = a.state),
            (e = t.child))
          : (e = kc(e, t, i)),
        e
      );
    }
    function vc(e, t, n, r) {
      return (Gi(), (t.flags |= 256), ic(e, t, n, r), t.child);
    }
    var yc = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function bc(e) {
      return { baseLanes: e, cachePool: wa() };
    }
    function xc(e, t, n) {
      return ((e = e === null ? 0 : e.childLanes & ~n), t && (e |= Jl), e);
    }
    function Sc(e, t, n) {
      var r = t.pendingProps,
        i = !1,
        o = !!(t.flags & 128),
        s;
      if (
        ((s = o) ||
          (s = e !== null && e.memoizedState === null ? !1 : !!(R.current & 2)),
        s && ((i = !0), (t.flags &= -129)),
        (s = !!(t.flags & 32)),
        (t.flags &= -33),
        e === null)
      ) {
        if (I) {
          if (
            (i ? so(t) : uo(t),
            (e = F)
              ? ((e = rf(e, zi)),
                (e = e !== null && e.data !== `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: ki === null ? null : { id: Ai, overflow: ji },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = yi(e)),
                  (n.return = t),
                  (t.child = n),
                  (Li = t),
                  (F = null)))
              : (e = null),
            e === null)
          )
            throw Vi(t);
          return (of(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
        }
        var c = r.children;
        return (
          (r = r.fallback),
          i
            ? (uo(t),
              (i = t.mode),
              (c = wc({ mode: `hidden`, children: c }, i)),
              (r = _i(r, i, n, null)),
              (c.return = t),
              (r.return = t),
              (c.sibling = r),
              (t.child = c),
              (r = t.child),
              (r.memoizedState = bc(n)),
              (r.childLanes = xc(e, s, n)),
              (t.memoizedState = yc),
              lc(null, r))
            : (so(t), Cc(t, c))
        );
      }
      var l = e.memoizedState;
      if (l !== null && ((c = l.dehydrated), c !== null)) {
        if (o)
          t.flags & 256
            ? (so(t), (t.flags &= -257), (t = Tc(e, t, n)))
            : t.memoizedState === null
              ? (uo(t),
                (c = r.fallback),
                (i = t.mode),
                (r = wc({ mode: `visible`, children: r.children }, i)),
                (c = _i(c, i, n, null)),
                (c.flags |= 2),
                (r.return = t),
                (c.return = t),
                (r.sibling = c),
                (t.child = r),
                Va(t, e.child, null, n),
                (r = t.child),
                (r.memoizedState = bc(n)),
                (r.childLanes = xc(e, s, n)),
                (t.memoizedState = yc),
                (t = lc(null, r)))
              : (uo(t), (t.child = e.child), (t.flags |= 128), (t = null));
        else if ((so(t), of(c))) {
          if (((s = c.nextSibling && c.nextSibling.dataset), s)) var u = s.dgst;
          ((s = u),
            (r = Error(a(419))),
            (r.stack = ``),
            (r.digest = s),
            qi({ value: r, source: null, stack: null }),
            (t = Tc(e, t, n)));
        } else if (
          (rc || ta(e, t, n, !1), (s = (n & e.childLanes) !== 0), rc || s)
        ) {
          if (
            ((s = q),
            s !== null && ((r = st(s, n)), r !== 0 && r !== l.retryLane))
          )
            throw ((l.retryLane = r), si(e, r), hu(s, e, r), nc);
          (af(c) || Du(), (t = Tc(e, t, n)));
        } else
          af(c)
            ? ((t.flags |= 192), (t.child = e.child), (t = null))
            : ((e = l.treeContext),
              (F = cf(c.nextSibling)),
              (Li = t),
              (I = !0),
              (Ri = null),
              (zi = !1),
              e !== null && Ii(t, e),
              (t = Cc(t, r.children)),
              (t.flags |= 4096));
        return t;
      }
      return i
        ? (uo(t),
          (c = r.fallback),
          (i = t.mode),
          (l = e.child),
          (u = l.sibling),
          (r = mi(l, { mode: `hidden`, children: r.children })),
          (r.subtreeFlags = l.subtreeFlags & 65011712),
          u === null
            ? ((c = _i(c, i, n, null)), (c.flags |= 2))
            : (c = mi(u, c)),
          (c.return = t),
          (r.return = t),
          (r.sibling = c),
          (t.child = r),
          lc(null, r),
          (r = t.child),
          (c = e.child.memoizedState),
          c === null
            ? (c = bc(n))
            : ((i = c.cachePool),
              i === null
                ? (i = wa())
                : ((l = ua._currentValue),
                  (i = i.parent === l ? i : { parent: l, pool: l })),
              (c = { baseLanes: c.baseLanes | n, cachePool: i })),
          (r.memoizedState = c),
          (r.childLanes = xc(e, s, n)),
          (t.memoizedState = yc),
          lc(e.child, r))
        : (so(t),
          (n = e.child),
          (e = n.sibling),
          (n = mi(n, { mode: `visible`, children: r.children })),
          (n.return = t),
          (n.sibling = null),
          e !== null &&
            ((s = t.deletions),
            s === null ? ((t.deletions = [e]), (t.flags |= 16)) : s.push(e)),
          (t.child = n),
          (t.memoizedState = null),
          n);
    }
    function Cc(e, t) {
      return (
        (t = wc({ mode: `visible`, children: t }, e.mode)),
        (t.return = e),
        (e.child = t)
      );
    }
    function wc(e, t) {
      return ((e = fi(22, e, null, t)), (e.lanes = 0), e);
    }
    function Tc(e, t, n) {
      return (
        Va(t, e.child, null, n),
        (e = Cc(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function Ec(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      (r !== null && (r.lanes |= t), $i(e.return, t, n));
    }
    function Dc(e, t, n, r, i, a) {
      var o = e.memoizedState;
      o === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: i,
            treeForkCount: a,
          })
        : ((o.isBackwards = t),
          (o.rendering = null),
          (o.renderingStartTime = 0),
          (o.last = r),
          (o.tail = n),
          (o.tailMode = i),
          (o.treeForkCount = a));
    }
    function Oc(e, t, n) {
      var r = t.pendingProps,
        i = r.revealOrder,
        a = r.tail;
      r = r.children;
      var o = R.current,
        s = !!(o & 2);
      if (
        (s ? ((o = (o & 1) | 2), (t.flags |= 128)) : (o &= 1),
        k(R, o),
        ic(e, t, r, n),
        (r = I ? Ei : 0),
        !s && e !== null && e.flags & 128)
      )
        a: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && Ec(e, n, t);
          else if (e.tag === 19) Ec(e, n, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break a;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break a;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      switch (i) {
        case `forwards`:
          for (n = t.child, i = null; n !== null; )
            ((e = n.alternate),
              e !== null && po(e) === null && (i = n),
              (n = n.sibling));
          ((n = i),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null)),
            Dc(t, !1, i, n, a, r));
          break;
        case `backwards`:
        case `unstable_legacy-backwards`:
          for (n = null, i = t.child, t.child = null; i !== null; ) {
            if (((e = i.alternate), e !== null && po(e) === null)) {
              t.child = i;
              break;
            }
            ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
          }
          Dc(t, !0, n, null, a, r);
          break;
        case `together`:
          Dc(t, !1, null, null, void 0, r);
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function kc(e, t, n) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (Gl |= t.lanes),
        (n & t.childLanes) === 0)
      )
        if (e !== null) {
          if ((ta(e, t, n, !1), (n & t.childLanes) === 0)) return null;
        } else return null;
      if (e !== null && t.child !== e.child) throw Error(a(153));
      if (t.child !== null) {
        for (
          e = t.child, n = mi(e, e.pendingProps), t.child = n, n.return = t;
          e.sibling !== null;
        )
          ((e = e.sibling),
            (n = n.sibling = mi(e, e.pendingProps)),
            (n.return = t));
        n.sibling = null;
      }
      return t.child;
    }
    function Ac(e, t) {
      return (
        (e.lanes & t) !== 0 || ((e = e.dependencies), !!(e !== null && na(e)))
      );
    }
    function jc(e, t, n) {
      switch (t.tag) {
        case 3:
          (me(t, t.stateNode.containerInfo),
            Zi(t, ua, e.memoizedState.cache),
            Gi());
          break;
        case 27:
        case 5:
          ge(t);
          break;
        case 4:
          me(t, t.stateNode.containerInfo);
          break;
        case 10:
          Zi(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return ((t.flags |= 128), co(t), null);
          break;
        case 13:
          var r = t.memoizedState;
          if (r !== null)
            return r.dehydrated === null
              ? (n & t.child.childLanes) === 0
                ? (so(t), (e = kc(e, t, n)), e === null ? null : e.sibling)
                : Sc(e, t, n)
              : (so(t), (t.flags |= 128), null);
          so(t);
          break;
        case 19:
          var i = !!(e.flags & 128);
          if (
            ((r = (n & t.childLanes) !== 0),
            (r ||= (ta(e, t, n, !1), (n & t.childLanes) !== 0)),
            i)
          ) {
            if (r) return Oc(e, t, n);
            t.flags |= 128;
          }
          if (
            ((i = t.memoizedState),
            i !== null &&
              ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            k(R, R.current),
            r)
          )
            break;
          return null;
        case 22:
          return ((t.lanes = 0), cc(e, t, n, t.pendingProps));
        case 24:
          Zi(t, ua, e.memoizedState.cache);
      }
      return kc(e, t, n);
    }
    function Mc(e, t, n) {
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps) rc = !0;
        else {
          if (!Ac(e, n) && !(t.flags & 128)) return ((rc = !1), jc(e, t, n));
          rc = !!(e.flags & 131072);
        }
      else ((rc = !1), I && t.flags & 1048576 && Ni(t, Ei, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          a: {
            var r = t.pendingProps;
            if (((e = ja(t.elementType)), (t.type = e), typeof e == `function`))
              pi(e)
                ? ((r = Ks(e, r)), (t.tag = 1), (t = _c(null, t, e, r, n)))
                : ((t.tag = 0), (t = hc(null, t, e, r, n)));
            else {
              if (e != null) {
                var i = e.$$typeof;
                if (i === S) {
                  ((t.tag = 11), (t = ac(null, t, e, r, n)));
                  break a;
                }
                if (i === T) {
                  ((t.tag = 14), (t = oc(null, t, e, r, n)));
                  break a;
                }
              }
              throw ((t = oe(e) || e), Error(a(306, t, ``)));
            }
          }
          return t;
        case 0:
          return hc(e, t, t.type, t.pendingProps, n);
        case 1:
          return ((r = t.type), (i = Ks(r, t.pendingProps)), _c(e, t, r, i, n));
        case 3:
          a: {
            if ((me(t, t.stateNode.containerInfo), e === null))
              throw Error(a(387));
            r = t.pendingProps;
            var o = t.memoizedState;
            ((i = o.element), Ga(e, t), Qa(t, r, null, n));
            var s = t.memoizedState;
            if (
              ((r = s.cache),
              Zi(t, ua, r),
              r !== o.cache && ea(t, [ua], n, !0),
              Za(),
              (r = s.element),
              o.isDehydrated)
            )
              if (
                ((o = { element: r, isDehydrated: !1, cache: s.cache }),
                (t.updateQueue.baseState = o),
                (t.memoizedState = o),
                t.flags & 256)
              ) {
                t = vc(e, t, r, n);
                break a;
              } else if (r !== i) {
                ((i = Si(Error(a(424)), t)), qi(i), (t = vc(e, t, r, n)));
                break a;
              } else {
                switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                  case 9:
                    e = e.body;
                    break;
                  default:
                    e = e.nodeName === `HTML` ? e.ownerDocument.body : e;
                }
                for (
                  F = cf(e.firstChild),
                    Li = t,
                    I = !0,
                    Ri = null,
                    zi = !0,
                    n = Ha(t, null, r, n),
                    t.child = n;
                  n;
                )
                  ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
              }
            else {
              if ((Gi(), r === i)) {
                t = kc(e, t, n);
                break a;
              }
              ic(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            mc(e, t),
            e === null
              ? (n = kf(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = n)
                : I ||
                  ((n = t.type),
                  (e = t.pendingProps),
                  (r = Bd(pe.current).createElement(n)),
                  (r[pt] = t),
                  (r[mt] = e),
                  Pd(r, n, e),
                  Et(r),
                  (t.stateNode = r))
              : (t.memoizedState = kf(
                  t.type,
                  e.memoizedProps,
                  t.pendingProps,
                  e.memoizedState,
                )),
            null
          );
        case 27:
          return (
            ge(t),
            e === null &&
              I &&
              ((r = t.stateNode = ff(t.type, t.pendingProps, pe.current)),
              (Li = t),
              (zi = !0),
              (i = F),
              Zd(t.type) ? ((lf = i), (F = cf(r.firstChild))) : (F = i)),
            ic(e, t, t.pendingProps.children, n),
            mc(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              I &&
              ((i = r = F) &&
                ((r = tf(r, t.type, t.pendingProps, zi)),
                r === null
                  ? (i = !1)
                  : ((t.stateNode = r),
                    (Li = t),
                    (F = cf(r.firstChild)),
                    (zi = !1),
                    (i = !0))),
              i || Vi(t)),
            ge(t),
            (i = t.type),
            (o = t.pendingProps),
            (s = e === null ? null : e.memoizedProps),
            (r = o.children),
            Ud(i, o) ? (r = null) : s !== null && Ud(i, s) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((i = Co(e, t, Eo, null, null, n)), (Qf._currentValue = i)),
            mc(e, t),
            ic(e, t, r, n),
            t.child
          );
        case 6:
          return (
            e === null &&
              I &&
              ((e = n = F) &&
                ((n = nf(n, t.pendingProps, zi)),
                n === null
                  ? (e = !1)
                  : ((t.stateNode = n), (Li = t), (F = null), (e = !0))),
              e || Vi(t)),
            null
          );
        case 13:
          return Sc(e, t, n);
        case 4:
          return (
            me(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            e === null ? (t.child = Va(t, null, r, n)) : ic(e, t, r, n),
            t.child
          );
        case 11:
          return ac(e, t, t.type, t.pendingProps, n);
        case 7:
          return (ic(e, t, t.pendingProps, n), t.child);
        case 8:
          return (ic(e, t, t.pendingProps.children, n), t.child);
        case 12:
          return (ic(e, t, t.pendingProps.children, n), t.child);
        case 10:
          return (
            (r = t.pendingProps),
            Zi(t, t.type, r.value),
            ic(e, t, r.children, n),
            t.child
          );
        case 9:
          return (
            (i = t.type._context),
            (r = t.pendingProps.children),
            ra(t),
            (i = ia(i)),
            (r = r(i)),
            (t.flags |= 1),
            ic(e, t, r, n),
            t.child
          );
        case 14:
          return oc(e, t, t.type, t.pendingProps, n);
        case 15:
          return sc(e, t, t.type, t.pendingProps, n);
        case 19:
          return Oc(e, t, n);
        case 31:
          return pc(e, t, n);
        case 22:
          return cc(e, t, n, t.pendingProps);
        case 24:
          return (
            ra(t),
            (r = ia(ua)),
            e === null
              ? ((i = Sa()),
                i === null &&
                  ((i = q),
                  (o = da()),
                  (i.pooledCache = o),
                  o.refCount++,
                  o !== null && (i.pooledCacheLanes |= n),
                  (i = o)),
                (t.memoizedState = { parent: r, cache: i }),
                Wa(t),
                Zi(t, ua, i))
              : ((e.lanes & n) !== 0 && (Ga(e, t), Qa(t, null, null, n), Za()),
                (i = e.memoizedState),
                (o = t.memoizedState),
                i.parent === r
                  ? ((r = o.cache),
                    Zi(t, ua, r),
                    r !== i.cache && ea(t, [ua], n, !0))
                  : ((i = { parent: r, cache: r }),
                    (t.memoizedState = i),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = i),
                    Zi(t, ua, r))),
            ic(e, t, t.pendingProps.children, n),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(a(156, t.tag));
    }
    function Nc(e) {
      e.flags |= 4;
    }
    function Pc(e, t, n, r, i) {
      if (((t = !!(e.mode & 32)) && (t = !1), t)) {
        if (((e.flags |= 16777216), (i & 335544128) === i))
          if (e.stateNode.complete) e.flags |= 8192;
          else if (wu()) e.flags |= 8192;
          else throw ((Ma = Oa), Ea);
      } else e.flags &= -16777217;
    }
    function Fc(e, t) {
      if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
      else if (((e.flags |= 16777216), !Wf(t)))
        if (wu()) e.flags |= 8192;
        else throw ((Ma = Oa), Ea);
    }
    function Ic(e, t) {
      (t !== null && (e.flags |= 4),
        e.flags & 16384 &&
          ((t = e.tag === 22 ? 536870912 : tt()), (e.lanes |= t), (Yl |= t)));
    }
    function Lc(e, t) {
      if (!I)
        switch (e.tailMode) {
          case `hidden`:
            t = e.tail;
            for (var n = null; t !== null; )
              (t.alternate !== null && (n = t), (t = t.sibling));
            n === null ? (e.tail = null) : (n.sibling = null);
            break;
          case `collapsed`:
            n = e.tail;
            for (var r = null; n !== null; )
              (n.alternate !== null && (r = n), (n = n.sibling));
            r === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (r.sibling = null);
        }
    }
    function W(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t)
        for (var i = e.child; i !== null; )
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags & 65011712),
            (r |= i.flags & 65011712),
            (i.return = e),
            (i = i.sibling));
      else
        for (i = e.child; i !== null; )
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags),
            (r |= i.flags),
            (i.return = e),
            (i = i.sibling));
      return ((e.subtreeFlags |= r), (e.childLanes = n), t);
    }
    function Rc(e, t, n) {
      var r = t.pendingProps;
      switch ((Fi(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (W(t), null);
        case 1:
          return (W(t), null);
        case 3:
          return (
            (n = t.stateNode),
            (r = null),
            e !== null && (r = e.memoizedState.cache),
            t.memoizedState.cache !== r && (t.flags |= 2048),
            Qi(ua),
            he(),
            n.pendingContext &&
              ((n.context = n.pendingContext), (n.pendingContext = null)),
            (e === null || e.child === null) &&
              (Wi(t)
                ? Nc(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                  ((t.flags |= 1024), Ki())),
            W(t),
            null
          );
        case 26:
          var i = t.type,
            o = t.memoizedState;
          return (
            e === null
              ? (Nc(t),
                o === null ? (W(t), Pc(t, i, null, r, n)) : (W(t), Fc(t, o)))
              : o
                ? o === e.memoizedState
                  ? (W(t), (t.flags &= -16777217))
                  : (Nc(t), W(t), Fc(t, o))
                : ((e = e.memoizedProps),
                  e !== r && Nc(t),
                  W(t),
                  Pc(t, i, e, r, n)),
            null
          );
        case 27:
          if (
            (_e(t),
            (n = pe.current),
            (i = t.type),
            e !== null && t.stateNode != null)
          )
            e.memoizedProps !== r && Nc(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(a(166));
              return (W(t), null);
            }
            ((e = A.current),
              Wi(t) ? Hi(t, e) : ((e = ff(i, r, n)), (t.stateNode = e), Nc(t)));
          }
          return (W(t), null);
        case 5:
          if ((_e(t), (i = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== r && Nc(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(a(166));
              return (W(t), null);
            }
            if (((o = A.current), Wi(t))) Hi(t, o);
            else {
              var s = Bd(pe.current);
              switch (o) {
                case 1:
                  o = s.createElementNS(`http://www.w3.org/2000/svg`, i);
                  break;
                case 2:
                  o = s.createElementNS(
                    `http://www.w3.org/1998/Math/MathML`,
                    i,
                  );
                  break;
                default:
                  switch (i) {
                    case `svg`:
                      o = s.createElementNS(`http://www.w3.org/2000/svg`, i);
                      break;
                    case `math`:
                      o = s.createElementNS(
                        `http://www.w3.org/1998/Math/MathML`,
                        i,
                      );
                      break;
                    case `script`:
                      ((o = s.createElement(`div`)),
                        (o.innerHTML = `<script><\/script>`),
                        (o = o.removeChild(o.firstChild)));
                      break;
                    case `select`:
                      ((o =
                        typeof r.is == `string`
                          ? s.createElement(`select`, { is: r.is })
                          : s.createElement(`select`)),
                        r.multiple
                          ? (o.multiple = !0)
                          : r.size && (o.size = r.size));
                      break;
                    default:
                      o =
                        typeof r.is == `string`
                          ? s.createElement(i, { is: r.is })
                          : s.createElement(i);
                  }
              }
              ((o[pt] = t), (o[mt] = r));
              a: for (s = t.child; s !== null; ) {
                if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
                else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                  ((s.child.return = s), (s = s.child));
                  continue;
                }
                if (s === t) break a;
                for (; s.sibling === null; ) {
                  if (s.return === null || s.return === t) break a;
                  s = s.return;
                }
                ((s.sibling.return = s.return), (s = s.sibling));
              }
              t.stateNode = o;
              a: switch ((Pd(o, i, r), i)) {
                case `button`:
                case `input`:
                case `select`:
                case `textarea`:
                  r = !!r.autoFocus;
                  break a;
                case `img`:
                  r = !0;
                  break a;
                default:
                  r = !1;
              }
              r && Nc(t);
            }
          }
          return (
            W(t),
            Pc(
              t,
              t.type,
              e === null ? null : e.memoizedProps,
              t.pendingProps,
              n,
            ),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== r && Nc(t);
          else {
            if (typeof r != `string` && t.stateNode === null)
              throw Error(a(166));
            if (((e = pe.current), Wi(t))) {
              if (
                ((e = t.stateNode),
                (n = t.memoizedProps),
                (r = null),
                (i = Li),
                i !== null)
              )
                switch (i.tag) {
                  case 27:
                  case 5:
                    r = i.memoizedProps;
                }
              ((e[pt] = t),
                (e = !!(
                  e.nodeValue === n ||
                  (r !== null && !0 === r.suppressHydrationWarning) ||
                  Md(e.nodeValue, n)
                )),
                e || Vi(t, !0));
            } else
              ((e = Bd(e).createTextNode(r)), (e[pt] = t), (t.stateNode = e));
          }
          return (W(t), null);
        case 31:
          if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((r = Wi(t)), n !== null)) {
              if (e === null) {
                if (!r) throw Error(a(318));
                if (
                  ((e = t.memoizedState),
                  (e = e === null ? null : e.dehydrated),
                  !e)
                )
                  throw Error(a(557));
                e[pt] = t;
              } else
                (Gi(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (W(t), (e = !1));
            } else
              ((n = Ki()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = n),
                (e = !0));
            if (!e) return t.flags & 256 ? (fo(t), t) : (fo(t), null);
            if (t.flags & 128) throw Error(a(558));
          }
          return (W(t), null);
        case 13:
          if (
            ((r = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((i = Wi(t)), r !== null && r.dehydrated !== null)) {
              if (e === null) {
                if (!i) throw Error(a(318));
                if (
                  ((i = t.memoizedState),
                  (i = i === null ? null : i.dehydrated),
                  !i)
                )
                  throw Error(a(317));
                i[pt] = t;
              } else
                (Gi(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (W(t), (i = !1));
            } else
              ((i = Ki()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = i),
                (i = !0));
            if (!i) return t.flags & 256 ? (fo(t), t) : (fo(t), null);
          }
          return (
            fo(t),
            t.flags & 128
              ? ((t.lanes = n), t)
              : ((n = r !== null),
                (e = e !== null && e.memoizedState !== null),
                n &&
                  ((r = t.child),
                  (i = null),
                  r.alternate !== null &&
                    r.alternate.memoizedState !== null &&
                    r.alternate.memoizedState.cachePool !== null &&
                    (i = r.alternate.memoizedState.cachePool.pool),
                  (o = null),
                  r.memoizedState !== null &&
                    r.memoizedState.cachePool !== null &&
                    (o = r.memoizedState.cachePool.pool),
                  o !== i && (r.flags |= 2048)),
                n !== e && n && (t.child.flags |= 8192),
                Ic(t, t.updateQueue),
                W(t),
                null)
          );
        case 4:
          return (
            he(),
            e === null && Sd(t.stateNode.containerInfo),
            W(t),
            null
          );
        case 10:
          return (Qi(t.type), W(t), null);
        case 19:
          if ((de(R), (r = t.memoizedState), r === null)) return (W(t), null);
          if (((i = !!(t.flags & 128)), (o = r.rendering), o === null))
            if (i) Lc(r, !1);
            else {
              if (Wl !== 0 || (e !== null && e.flags & 128))
                for (e = t.child; e !== null; ) {
                  if (((o = po(e)), o !== null)) {
                    for (
                      t.flags |= 128,
                        Lc(r, !1),
                        e = o.updateQueue,
                        t.updateQueue = e,
                        Ic(t, e),
                        t.subtreeFlags = 0,
                        e = n,
                        n = t.child;
                      n !== null;
                    )
                      (hi(n, e), (n = n.sibling));
                    return (
                      k(R, (R.current & 1) | 2),
                      I && Mi(t, r.treeForkCount),
                      t.child
                    );
                  }
                  e = e.sibling;
                }
              r.tail !== null &&
                Ae() > tu &&
                ((t.flags |= 128), (i = !0), Lc(r, !1), (t.lanes = 4194304));
            }
          else {
            if (!i)
              if (((e = po(o)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (i = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  Ic(t, e),
                  Lc(r, !0),
                  r.tail === null &&
                    r.tailMode === `hidden` &&
                    !o.alternate &&
                    !I)
                )
                  return (W(t), null);
              } else
                2 * Ae() - r.renderingStartTime > tu &&
                  n !== 536870912 &&
                  ((t.flags |= 128), (i = !0), Lc(r, !1), (t.lanes = 4194304));
            r.isBackwards
              ? ((o.sibling = t.child), (t.child = o))
              : ((e = r.last),
                e === null ? (t.child = o) : (e.sibling = o),
                (r.last = o));
          }
          return r.tail === null
            ? (W(t), null)
            : ((e = r.tail),
              (r.rendering = e),
              (r.tail = e.sibling),
              (r.renderingStartTime = Ae()),
              (e.sibling = null),
              (n = R.current),
              k(R, i ? (n & 1) | 2 : n & 1),
              I && Mi(t, r.treeForkCount),
              e);
        case 22:
        case 23:
          return (
            fo(t),
            io(),
            (r = t.memoizedState !== null),
            e === null
              ? r && (t.flags |= 8192)
              : (e.memoizedState !== null) !== r && (t.flags |= 8192),
            r
              ? n & 536870912 &&
                !(t.flags & 128) &&
                (W(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : W(t),
            (n = t.updateQueue),
            n !== null && Ic(t, n.retryQueue),
            (n = null),
            e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (n = e.memoizedState.cachePool.pool),
            (r = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (r = t.memoizedState.cachePool.pool),
            r !== n && (t.flags |= 2048),
            e !== null && de(xa),
            null
          );
        case 24:
          return (
            (n = null),
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            Qi(ua),
            W(t),
            null
          );
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(a(156, t.tag));
    }
    function zc(e, t) {
      switch ((Fi(t), t.tag)) {
        case 1:
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            Qi(ua),
            he(),
            (e = t.flags),
            e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 26:
        case 27:
        case 5:
          return (_e(t), null);
        case 31:
          if (t.memoizedState !== null) {
            if ((fo(t), t.alternate === null)) throw Error(a(340));
            Gi();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 13:
          if (
            (fo(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(a(340));
            Gi();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (de(R), null);
        case 4:
          return (he(), null);
        case 10:
          return (Qi(t.type), null);
        case 22:
        case 23:
          return (
            fo(t),
            io(),
            e !== null && de(xa),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return (Qi(ua), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Bc(e, t) {
      switch ((Fi(t), t.tag)) {
        case 3:
          (Qi(ua), he());
          break;
        case 26:
        case 27:
        case 5:
          _e(t);
          break;
        case 4:
          he();
          break;
        case 31:
          t.memoizedState !== null && fo(t);
          break;
        case 13:
          fo(t);
          break;
        case 19:
          de(R);
          break;
        case 10:
          Qi(t.type);
          break;
        case 22:
        case 23:
          (fo(t), io(), e !== null && de(xa));
          break;
        case 24:
          Qi(ua);
      }
    }
    function Vc(e, t) {
      try {
        var n = t.updateQueue,
          r = n === null ? null : n.lastEffect;
        if (r !== null) {
          var i = r.next;
          n = i;
          do {
            if ((n.tag & e) === e) {
              r = void 0;
              var a = n.create,
                o = n.inst;
              ((r = a()), (o.destroy = r));
            }
            n = n.next;
          } while (n !== i);
        }
      } catch (e) {
        Z(t, t.return, e);
      }
    }
    function Hc(e, t, n) {
      try {
        var r = t.updateQueue,
          i = r === null ? null : r.lastEffect;
        if (i !== null) {
          var a = i.next;
          r = a;
          do {
            if ((r.tag & e) === e) {
              var o = r.inst,
                s = o.destroy;
              if (s !== void 0) {
                ((o.destroy = void 0), (i = t));
                var c = n,
                  l = s;
                try {
                  l();
                } catch (e) {
                  Z(i, c, e);
                }
              }
            }
            r = r.next;
          } while (r !== a);
        }
      } catch (e) {
        Z(t, t.return, e);
      }
    }
    function Uc(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var n = e.stateNode;
        try {
          eo(t, n);
        } catch (t) {
          Z(e, e.return, t);
        }
      }
    }
    function Wc(e, t, n) {
      ((n.props = Ks(e.type, e.memoizedProps)), (n.state = e.memoizedState));
      try {
        n.componentWillUnmount();
      } catch (n) {
        Z(e, t, n);
      }
    }
    function Gc(e, t) {
      try {
        var n = e.ref;
        if (n !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var r = e.stateNode;
              break;
            case 30:
              r = e.stateNode;
              break;
            default:
              r = e.stateNode;
          }
          typeof n == `function` ? (e.refCleanup = n(r)) : (n.current = r);
        }
      } catch (n) {
        Z(e, t, n);
      }
    }
    function Kc(e, t) {
      var n = e.ref,
        r = e.refCleanup;
      if (n !== null)
        if (typeof r == `function`)
          try {
            r();
          } catch (n) {
            Z(e, t, n);
          } finally {
            ((e.refCleanup = null),
              (e = e.alternate),
              e != null && (e.refCleanup = null));
          }
        else if (typeof n == `function`)
          try {
            n(null);
          } catch (n) {
            Z(e, t, n);
          }
        else n.current = null;
    }
    function qc(e) {
      var t = e.type,
        n = e.memoizedProps,
        r = e.stateNode;
      try {
        a: switch (t) {
          case `button`:
          case `input`:
          case `select`:
          case `textarea`:
            n.autoFocus && r.focus();
            break a;
          case `img`:
            n.src ? (r.src = n.src) : n.srcSet && (r.srcset = n.srcSet);
        }
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    function Jc(e, t, n) {
      try {
        var r = e.stateNode;
        (Fd(r, e.type, n, t), (r[mt] = t));
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    function Yc(e) {
      return (
        e.tag === 5 ||
        e.tag === 3 ||
        e.tag === 26 ||
        (e.tag === 27 && Zd(e.type)) ||
        e.tag === 4
      );
    }
    function Xc(e) {
      a: for (;;) {
        for (; e.sibling === null; ) {
          if (e.return === null || Yc(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
        ) {
          if (
            (e.tag === 27 && Zd(e.type)) ||
            e.flags & 2 ||
            e.child === null ||
            e.tag === 4
          )
            continue a;
          ((e.child.return = e), (e = e.child));
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Zc(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6)
        ((e = e.stateNode),
          t
            ? (n.nodeType === 9
                ? n.body
                : n.nodeName === `HTML`
                  ? n.ownerDocument.body
                  : n
              ).insertBefore(e, t)
            : ((t =
                n.nodeType === 9
                  ? n.body
                  : n.nodeName === `HTML`
                    ? n.ownerDocument.body
                    : n),
              t.appendChild(e),
              (n = n._reactRootContainer),
              n != null || t.onclick !== null || (t.onclick = sn)));
      else if (
        r !== 4 &&
        (r === 27 && Zd(e.type) && ((n = e.stateNode), (t = null)),
        (e = e.child),
        e !== null)
      )
        for (Zc(e, t, n), e = e.sibling; e !== null; )
          (Zc(e, t, n), (e = e.sibling));
    }
    function Qc(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6)
        ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
      else if (
        r !== 4 &&
        (r === 27 && Zd(e.type) && (n = e.stateNode), (e = e.child), e !== null)
      )
        for (Qc(e, t, n), e = e.sibling; e !== null; )
          (Qc(e, t, n), (e = e.sibling));
    }
    function $c(e) {
      var t = e.stateNode,
        n = e.memoizedProps;
      try {
        for (var r = e.type, i = t.attributes; i.length; )
          t.removeAttributeNode(i[0]);
        (Pd(t, r, n), (t[pt] = e), (t[mt] = n));
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    var el = !1,
      tl = !1,
      nl = !1,
      rl = typeof WeakSet == `function` ? WeakSet : Set,
      il = null;
    function al(e, t) {
      if (((e = e.containerInfo), (Rd = sp), (e = jr(e)), Mr(e))) {
        if (`selectionStart` in e)
          var n = { start: e.selectionStart, end: e.selectionEnd };
        else
          a: {
            n = ((n = e.ownerDocument) && n.defaultView) || window;
            var r = n.getSelection && n.getSelection();
            if (r && r.rangeCount !== 0) {
              n = r.anchorNode;
              var i = r.anchorOffset,
                o = r.focusNode;
              r = r.focusOffset;
              try {
                (n.nodeType, o.nodeType);
              } catch {
                n = null;
                break a;
              }
              var s = 0,
                c = -1,
                l = -1,
                u = 0,
                d = 0,
                f = e,
                p = null;
              b: for (;;) {
                for (
                  var m;
                  f !== n || (i !== 0 && f.nodeType !== 3) || (c = s + i),
                    f !== o || (r !== 0 && f.nodeType !== 3) || (l = s + r),
                    f.nodeType === 3 && (s += f.nodeValue.length),
                    (m = f.firstChild) !== null;
                )
                  ((p = f), (f = m));
                for (;;) {
                  if (f === e) break b;
                  if (
                    (p === n && ++u === i && (c = s),
                    p === o && ++d === r && (l = s),
                    (m = f.nextSibling) !== null)
                  )
                    break;
                  ((f = p), (p = f.parentNode));
                }
                f = m;
              }
              n = c === -1 || l === -1 ? null : { start: c, end: l };
            } else n = null;
          }
        n ||= { start: 0, end: 0 };
      } else n = null;
      for (
        zd = { focusedElem: e, selectionRange: n }, sp = !1, il = t;
        il !== null;
      )
        if (((t = il), (e = t.child), t.subtreeFlags & 1028 && e !== null))
          ((e.return = t), (il = e));
        else
          for (; il !== null; ) {
            switch (((t = il), (o = t.alternate), (e = t.flags), t.tag)) {
              case 0:
                if (
                  e & 4 &&
                  ((e = t.updateQueue),
                  (e = e === null ? null : e.events),
                  e !== null)
                )
                  for (n = 0; n < e.length; n++)
                    ((i = e[n]), (i.ref.impl = i.nextImpl));
                break;
              case 11:
              case 15:
                break;
              case 1:
                if (e & 1024 && o !== null) {
                  ((e = void 0),
                    (n = t),
                    (i = o.memoizedProps),
                    (o = o.memoizedState),
                    (r = n.stateNode));
                  try {
                    var h = Ks(n.type, i);
                    ((e = r.getSnapshotBeforeUpdate(h, o)),
                      (r.__reactInternalSnapshotBeforeUpdate = e));
                  } catch (e) {
                    Z(n, n.return, e);
                  }
                }
                break;
              case 3:
                if (e & 1024) {
                  if (
                    ((e = t.stateNode.containerInfo), (n = e.nodeType), n === 9)
                  )
                    ef(e);
                  else if (n === 1)
                    switch (e.nodeName) {
                      case `HEAD`:
                      case `HTML`:
                      case `BODY`:
                        ef(e);
                        break;
                      default:
                        e.textContent = ``;
                    }
                }
                break;
              case 5:
              case 26:
              case 27:
              case 6:
              case 4:
              case 17:
                break;
              default:
                if (e & 1024) throw Error(a(163));
            }
            if (((e = t.sibling), e !== null)) {
              ((e.return = t.return), (il = e));
              break;
            }
            il = t.return;
          }
    }
    function ol(e, t, n) {
      var r = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (bl(e, n), r & 4 && Vc(5, n));
          break;
        case 1:
          if ((bl(e, n), r & 4))
            if (((e = n.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (e) {
                Z(n, n.return, e);
              }
            else {
              var i = Ks(n.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(
                  i,
                  t,
                  e.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (e) {
                Z(n, n.return, e);
              }
            }
          (r & 64 && Uc(n), r & 512 && Gc(n, n.return));
          break;
        case 3:
          if ((bl(e, n), r & 64 && ((e = n.updateQueue), e !== null))) {
            if (((t = null), n.child !== null))
              switch (n.child.tag) {
                case 27:
                case 5:
                  t = n.child.stateNode;
                  break;
                case 1:
                  t = n.child.stateNode;
              }
            try {
              eo(e, t);
            } catch (e) {
              Z(n, n.return, e);
            }
          }
          break;
        case 27:
          t === null && r & 4 && $c(n);
        case 26:
        case 5:
          (bl(e, n), t === null && r & 4 && qc(n), r & 512 && Gc(n, n.return));
          break;
        case 12:
          bl(e, n);
          break;
        case 31:
          (bl(e, n), r & 4 && dl(e, n));
          break;
        case 13:
          (bl(e, n),
            r & 4 && fl(e, n),
            r & 64 &&
              ((e = n.memoizedState),
              e !== null &&
                ((e = e.dehydrated),
                e !== null && ((n = Ju.bind(null, n)), sf(e, n)))));
          break;
        case 22:
          if (((r = n.memoizedState !== null || el), !r)) {
            ((t = (t !== null && t.memoizedState !== null) || tl), (i = el));
            var a = tl;
            ((el = r),
              (tl = t) && !a ? Sl(e, n, !!(n.subtreeFlags & 8772)) : bl(e, n),
              (el = i),
              (tl = a));
          }
          break;
        case 30:
          break;
        default:
          bl(e, n);
      }
    }
    function sl(e) {
      var t = e.alternate;
      (t !== null && ((e.alternate = null), sl(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && xt(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    var G = null,
      cl = !1;
    function ll(e, t, n) {
      for (n = n.child; n !== null; ) (ul(e, t, n), (n = n.sibling));
    }
    function ul(e, t, n) {
      if (Be && typeof Be.onCommitFiberUnmount == `function`)
        try {
          Be.onCommitFiberUnmount(ze, n);
        } catch {}
      switch (n.tag) {
        case 26:
          (tl || Kc(n, t),
            ll(e, t, n),
            n.memoizedState
              ? n.memoizedState.count--
              : n.stateNode &&
                ((n = n.stateNode), n.parentNode.removeChild(n)));
          break;
        case 27:
          tl || Kc(n, t);
          var r = G,
            i = cl;
          (Zd(n.type) && ((G = n.stateNode), (cl = !1)),
            ll(e, t, n),
            pf(n.stateNode),
            (G = r),
            (cl = i));
          break;
        case 5:
          tl || Kc(n, t);
        case 6:
          if (
            ((r = G),
            (i = cl),
            (G = null),
            ll(e, t, n),
            (G = r),
            (cl = i),
            G !== null)
          )
            if (cl)
              try {
                (G.nodeType === 9
                  ? G.body
                  : G.nodeName === `HTML`
                    ? G.ownerDocument.body
                    : G
                ).removeChild(n.stateNode);
              } catch (e) {
                Z(n, t, e);
              }
            else
              try {
                G.removeChild(n.stateNode);
              } catch (e) {
                Z(n, t, e);
              }
          break;
        case 18:
          G !== null &&
            (cl
              ? ((e = G),
                Qd(
                  e.nodeType === 9
                    ? e.body
                    : e.nodeName === `HTML`
                      ? e.ownerDocument.body
                      : e,
                  n.stateNode,
                ),
                Np(e))
              : Qd(G, n.stateNode));
          break;
        case 4:
          ((r = G),
            (i = cl),
            (G = n.stateNode.containerInfo),
            (cl = !0),
            ll(e, t, n),
            (G = r),
            (cl = i));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (Hc(2, n, t), tl || Hc(4, n, t), ll(e, t, n));
          break;
        case 1:
          (tl ||
            (Kc(n, t),
            (r = n.stateNode),
            typeof r.componentWillUnmount == `function` && Wc(n, t, r)),
            ll(e, t, n));
          break;
        case 21:
          ll(e, t, n);
          break;
        case 22:
          ((tl = (r = tl) || n.memoizedState !== null), ll(e, t, n), (tl = r));
          break;
        default:
          ll(e, t, n);
      }
    }
    function dl(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
      ) {
        e = e.dehydrated;
        try {
          Np(e);
        } catch (e) {
          Z(t, t.return, e);
        }
      }
    }
    function fl(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate),
        e !== null &&
          ((e = e.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)))
      )
        try {
          Np(e);
        } catch (e) {
          Z(t, t.return, e);
        }
    }
    function pl(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return (t === null && (t = e.stateNode = new rl()), t);
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new rl()),
            t
          );
        default:
          throw Error(a(435, e.tag));
      }
    }
    function ml(e, t) {
      var n = pl(e);
      t.forEach(function (t) {
        if (!n.has(t)) {
          n.add(t);
          var r = Yu.bind(null, e, t);
          t.then(r, r);
        }
      });
    }
    function hl(e, t) {
      var n = t.deletions;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r],
            o = e,
            s = t,
            c = s;
          a: for (; c !== null; ) {
            switch (c.tag) {
              case 27:
                if (Zd(c.type)) {
                  ((G = c.stateNode), (cl = !1));
                  break a;
                }
                break;
              case 5:
                ((G = c.stateNode), (cl = !1));
                break a;
              case 3:
              case 4:
                ((G = c.stateNode.containerInfo), (cl = !0));
                break a;
            }
            c = c.return;
          }
          if (G === null) throw Error(a(160));
          (ul(o, s, i),
            (G = null),
            (cl = !1),
            (o = i.alternate),
            o !== null && (o.return = null),
            (i.return = null));
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null; ) (_l(t, e), (t = t.sibling));
    }
    var gl = null;
    function _l(e, t) {
      var n = e.alternate,
        r = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (hl(t, e),
            vl(e),
            r & 4 && (Hc(3, e, e.return), Vc(3, e), Hc(5, e, e.return)));
          break;
        case 1:
          (hl(t, e),
            vl(e),
            r & 512 && (tl || n === null || Kc(n, n.return)),
            r & 64 &&
              el &&
              ((e = e.updateQueue),
              e !== null &&
                ((r = e.callbacks),
                r !== null &&
                  ((n = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = n === null ? r : n.concat(r))))));
          break;
        case 26:
          var i = gl;
          if (
            (hl(t, e),
            vl(e),
            r & 512 && (tl || n === null || Kc(n, n.return)),
            r & 4)
          ) {
            var o = n === null ? null : n.memoizedState;
            if (((r = e.memoizedState), n === null))
              if (r === null)
                if (e.stateNode === null) {
                  a: {
                    ((r = e.type),
                      (n = e.memoizedProps),
                      (i = i.ownerDocument || i));
                    b: switch (r) {
                      case `title`:
                        ((o = i.getElementsByTagName(`title`)[0]),
                          (!o ||
                            o[bt] ||
                            o[pt] ||
                            o.namespaceURI === `http://www.w3.org/2000/svg` ||
                            o.hasAttribute(`itemprop`)) &&
                            ((o = i.createElement(r)),
                            i.head.insertBefore(
                              o,
                              i.querySelector(`head > title`),
                            )),
                          Pd(o, r, n),
                          (o[pt] = e),
                          Et(o),
                          (r = o));
                        break a;
                      case `link`:
                        var s = Vf(`link`, `href`, i).get(r + (n.href || ``));
                        if (s) {
                          for (var c = 0; c < s.length; c++)
                            if (
                              ((o = s[c]),
                              o.getAttribute(`href`) ===
                                (n.href == null || n.href === ``
                                  ? null
                                  : n.href) &&
                                o.getAttribute(`rel`) ===
                                  (n.rel == null ? null : n.rel) &&
                                o.getAttribute(`title`) ===
                                  (n.title == null ? null : n.title) &&
                                o.getAttribute(`crossorigin`) ===
                                  (n.crossOrigin == null
                                    ? null
                                    : n.crossOrigin))
                            ) {
                              s.splice(c, 1);
                              break b;
                            }
                        }
                        ((o = i.createElement(r)),
                          Pd(o, r, n),
                          i.head.appendChild(o));
                        break;
                      case `meta`:
                        if (
                          (s = Vf(`meta`, `content`, i).get(
                            r + (n.content || ``),
                          ))
                        ) {
                          for (c = 0; c < s.length; c++)
                            if (
                              ((o = s[c]),
                              o.getAttribute(`content`) ===
                                (n.content == null ? null : `` + n.content) &&
                                o.getAttribute(`name`) ===
                                  (n.name == null ? null : n.name) &&
                                o.getAttribute(`property`) ===
                                  (n.property == null ? null : n.property) &&
                                o.getAttribute(`http-equiv`) ===
                                  (n.httpEquiv == null ? null : n.httpEquiv) &&
                                o.getAttribute(`charset`) ===
                                  (n.charSet == null ? null : n.charSet))
                            ) {
                              s.splice(c, 1);
                              break b;
                            }
                        }
                        ((o = i.createElement(r)),
                          Pd(o, r, n),
                          i.head.appendChild(o));
                        break;
                      default:
                        throw Error(a(468, r));
                    }
                    ((o[pt] = e), Et(o), (r = o));
                  }
                  e.stateNode = r;
                } else Hf(i, e.type, e.stateNode);
              else e.stateNode = If(i, r, e.memoizedProps);
            else
              o === r
                ? r === null &&
                  e.stateNode !== null &&
                  Jc(e, e.memoizedProps, n.memoizedProps)
                : (o === null
                    ? n.stateNode !== null &&
                      ((n = n.stateNode), n.parentNode.removeChild(n))
                    : o.count--,
                  r === null
                    ? Hf(i, e.type, e.stateNode)
                    : If(i, r, e.memoizedProps));
          }
          break;
        case 27:
          (hl(t, e),
            vl(e),
            r & 512 && (tl || n === null || Kc(n, n.return)),
            n !== null && r & 4 && Jc(e, e.memoizedProps, n.memoizedProps));
          break;
        case 5:
          if (
            (hl(t, e),
            vl(e),
            r & 512 && (tl || n === null || Kc(n, n.return)),
            e.flags & 32)
          ) {
            i = e.stateNode;
            try {
              Qt(i, ``);
            } catch (t) {
              Z(e, e.return, t);
            }
          }
          (r & 4 &&
            e.stateNode != null &&
            ((i = e.memoizedProps), Jc(e, i, n === null ? i : n.memoizedProps)),
            r & 1024 && (nl = !0));
          break;
        case 6:
          if ((hl(t, e), vl(e), r & 4)) {
            if (e.stateNode === null) throw Error(a(162));
            ((r = e.memoizedProps), (n = e.stateNode));
            try {
              n.nodeValue = r;
            } catch (t) {
              Z(e, e.return, t);
            }
          }
          break;
        case 3:
          if (
            ((Bf = null),
            (i = gl),
            (gl = gf(t.containerInfo)),
            hl(t, e),
            (gl = i),
            vl(e),
            r & 4 && n !== null && n.memoizedState.isDehydrated)
          )
            try {
              Np(t.containerInfo);
            } catch (t) {
              Z(e, e.return, t);
            }
          nl && ((nl = !1), yl(e));
          break;
        case 4:
          ((r = gl),
            (gl = gf(e.stateNode.containerInfo)),
            hl(t, e),
            vl(e),
            (gl = r));
          break;
        case 12:
          (hl(t, e), vl(e));
          break;
        case 31:
          (hl(t, e),
            vl(e),
            r & 4 &&
              ((r = e.updateQueue),
              r !== null && ((e.updateQueue = null), ml(e, r))));
          break;
        case 13:
          (hl(t, e),
            vl(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) !=
                (n !== null && n.memoizedState !== null) &&
              ($l = Ae()),
            r & 4 &&
              ((r = e.updateQueue),
              r !== null && ((e.updateQueue = null), ml(e, r))));
          break;
        case 22:
          i = e.memoizedState !== null;
          var l = n !== null && n.memoizedState !== null,
            u = el,
            d = tl;
          if (
            ((el = u || i),
            (tl = d || l),
            hl(t, e),
            (tl = d),
            (el = u),
            vl(e),
            r & 8192)
          )
            a: for (
              t = e.stateNode,
                t._visibility = i ? t._visibility & -2 : t._visibility | 1,
                i && (n === null || l || el || tl || xl(e)),
                n = null,
                t = e;
              ;
            ) {
              if (t.tag === 5 || t.tag === 26) {
                if (n === null) {
                  l = n = t;
                  try {
                    if (((o = l.stateNode), i))
                      ((s = o.style),
                        typeof s.setProperty == `function`
                          ? s.setProperty(`display`, `none`, `important`)
                          : (s.display = `none`));
                    else {
                      c = l.stateNode;
                      var f = l.memoizedProps.style,
                        p =
                          f != null && f.hasOwnProperty(`display`)
                            ? f.display
                            : null;
                      c.style.display =
                        p == null || typeof p == `boolean`
                          ? ``
                          : (`` + p).trim();
                    }
                  } catch (e) {
                    Z(l, l.return, e);
                  }
                }
              } else if (t.tag === 6) {
                if (n === null) {
                  l = t;
                  try {
                    l.stateNode.nodeValue = i ? `` : l.memoizedProps;
                  } catch (e) {
                    Z(l, l.return, e);
                  }
                }
              } else if (t.tag === 18) {
                if (n === null) {
                  l = t;
                  try {
                    var m = l.stateNode;
                    i ? $d(m, !0) : $d(l.stateNode, !1);
                  } catch (e) {
                    Z(l, l.return, e);
                  }
                }
              } else if (
                ((t.tag !== 22 && t.tag !== 23) ||
                  t.memoizedState === null ||
                  t === e) &&
                t.child !== null
              ) {
                ((t.child.return = t), (t = t.child));
                continue;
              }
              if (t === e) break a;
              for (; t.sibling === null; ) {
                if (t.return === null || t.return === e) break a;
                (n === t && (n = null), (t = t.return));
              }
              (n === t && (n = null),
                (t.sibling.return = t.return),
                (t = t.sibling));
            }
          r & 4 &&
            ((r = e.updateQueue),
            r !== null &&
              ((n = r.retryQueue),
              n !== null && ((r.retryQueue = null), ml(e, n))));
          break;
        case 19:
          (hl(t, e),
            vl(e),
            r & 4 &&
              ((r = e.updateQueue),
              r !== null && ((e.updateQueue = null), ml(e, r))));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          (hl(t, e), vl(e));
      }
    }
    function vl(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var n, r = e.return; r !== null; ) {
            if (Yc(r)) {
              n = r;
              break;
            }
            r = r.return;
          }
          if (n == null) throw Error(a(160));
          switch (n.tag) {
            case 27:
              var i = n.stateNode;
              Qc(e, Xc(e), i);
              break;
            case 5:
              var o = n.stateNode;
              (n.flags & 32 && (Qt(o, ``), (n.flags &= -33)), Qc(e, Xc(e), o));
              break;
            case 3:
            case 4:
              var s = n.stateNode.containerInfo;
              Zc(e, Xc(e), s);
              break;
            default:
              throw Error(a(161));
          }
        } catch (t) {
          Z(e, e.return, t);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function yl(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var t = e;
          (yl(t),
            t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
            (e = e.sibling));
        }
    }
    function bl(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null; )
          (ol(e, t.alternate, t), (t = t.sibling));
    }
    function xl(e) {
      for (e = e.child; e !== null; ) {
        var t = e;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (Hc(4, t, t.return), xl(t));
            break;
          case 1:
            Kc(t, t.return);
            var n = t.stateNode;
            (typeof n.componentWillUnmount == `function` && Wc(t, t.return, n),
              xl(t));
            break;
          case 27:
            pf(t.stateNode);
          case 26:
          case 5:
            (Kc(t, t.return), xl(t));
            break;
          case 22:
            t.memoizedState === null && xl(t);
            break;
          case 30:
            xl(t);
            break;
          default:
            xl(t);
        }
        e = e.sibling;
      }
    }
    function Sl(e, t, n) {
      for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null; ) {
        var r = t.alternate,
          i = e,
          a = t,
          o = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            (Sl(i, a, n), Vc(4, a));
            break;
          case 1:
            if (
              (Sl(i, a, n),
              (r = a),
              (i = r.stateNode),
              typeof i.componentDidMount == `function`)
            )
              try {
                i.componentDidMount();
              } catch (e) {
                Z(r, r.return, e);
              }
            if (((r = a), (i = r.updateQueue), i !== null)) {
              var s = r.stateNode;
              try {
                var c = i.shared.hiddenCallbacks;
                if (c !== null)
                  for (
                    i.shared.hiddenCallbacks = null, i = 0;
                    i < c.length;
                    i++
                  )
                    $a(c[i], s);
              } catch (e) {
                Z(r, r.return, e);
              }
            }
            (n && o & 64 && Uc(a), Gc(a, a.return));
            break;
          case 27:
            $c(a);
          case 26:
          case 5:
            (Sl(i, a, n), n && r === null && o & 4 && qc(a), Gc(a, a.return));
            break;
          case 12:
            Sl(i, a, n);
            break;
          case 31:
            (Sl(i, a, n), n && o & 4 && dl(i, a));
            break;
          case 13:
            (Sl(i, a, n), n && o & 4 && fl(i, a));
            break;
          case 22:
            (a.memoizedState === null && Sl(i, a, n), Gc(a, a.return));
            break;
          case 30:
            break;
          default:
            Sl(i, a, n);
        }
        t = t.sibling;
      }
    }
    function Cl(e, t) {
      var n = null;
      (e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (n = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++, n != null && fa(n)));
    }
    function wl(e, t) {
      ((e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && fa(e)));
    }
    function Tl(e, t, n, r) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) (El(e, t, n, r), (t = t.sibling));
    }
    function El(e, t, n, r) {
      var i = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (Tl(e, t, n, r), i & 2048 && Vc(9, t));
          break;
        case 1:
          Tl(e, t, n, r);
          break;
        case 3:
          (Tl(e, t, n, r),
            i & 2048 &&
              ((e = null),
              t.alternate !== null && (e = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== e && (t.refCount++, e != null && fa(e))));
          break;
        case 12:
          if (i & 2048) {
            (Tl(e, t, n, r), (e = t.stateNode));
            try {
              var a = t.memoizedProps,
                o = a.id,
                s = a.onPostCommit;
              typeof s == `function` &&
                s(
                  o,
                  t.alternate === null ? `mount` : `update`,
                  e.passiveEffectDuration,
                  -0,
                );
            } catch (e) {
              Z(t, t.return, e);
            }
          } else Tl(e, t, n, r);
          break;
        case 31:
          Tl(e, t, n, r);
          break;
        case 13:
          Tl(e, t, n, r);
          break;
        case 23:
          break;
        case 22:
          ((a = t.stateNode),
            (o = t.alternate),
            t.memoizedState === null
              ? a._visibility & 2
                ? Tl(e, t, n, r)
                : ((a._visibility |= 2),
                  Dl(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))
              : a._visibility & 2
                ? Tl(e, t, n, r)
                : Ol(e, t),
            i & 2048 && Cl(o, t));
          break;
        case 24:
          (Tl(e, t, n, r), i & 2048 && wl(t.alternate, t));
          break;
        default:
          Tl(e, t, n, r);
      }
    }
    function Dl(e, t, n, r, i) {
      for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null; ) {
        var a = e,
          o = t,
          s = n,
          c = r,
          l = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            (Dl(a, o, s, c, i), Vc(8, o));
            break;
          case 23:
            break;
          case 22:
            var u = o.stateNode;
            (o.memoizedState === null
              ? ((u._visibility |= 2), Dl(a, o, s, c, i))
              : u._visibility & 2
                ? Dl(a, o, s, c, i)
                : Ol(a, o),
              i && l & 2048 && Cl(o.alternate, o));
            break;
          case 24:
            (Dl(a, o, s, c, i), i && l & 2048 && wl(o.alternate, o));
            break;
          default:
            Dl(a, o, s, c, i);
        }
        t = t.sibling;
      }
    }
    function Ol(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) {
          var n = e,
            r = t,
            i = r.flags;
          switch (r.tag) {
            case 22:
              (Ol(n, r), i & 2048 && Cl(r.alternate, r));
              break;
            case 24:
              (Ol(n, r), i & 2048 && wl(r.alternate, r));
              break;
            default:
              Ol(n, r);
          }
          t = t.sibling;
        }
    }
    var kl = 8192;
    function Al(e, t, n) {
      if (e.subtreeFlags & kl)
        for (e = e.child; e !== null; ) (jl(e, t, n), (e = e.sibling));
    }
    function jl(e, t, n) {
      switch (e.tag) {
        case 26:
          (Al(e, t, n),
            e.flags & kl &&
              e.memoizedState !== null &&
              Gf(n, gl, e.memoizedState, e.memoizedProps));
          break;
        case 5:
          Al(e, t, n);
          break;
        case 3:
        case 4:
          var r = gl;
          ((gl = gf(e.stateNode.containerInfo)), Al(e, t, n), (gl = r));
          break;
        case 22:
          e.memoizedState === null &&
            ((r = e.alternate),
            r !== null && r.memoizedState !== null
              ? ((r = kl), (kl = 16777216), Al(e, t, n), (kl = r))
              : Al(e, t, n));
          break;
        default:
          Al(e, t, n);
      }
    }
    function Ml(e) {
      var t = e.alternate;
      if (t !== null && ((e = t.child), e !== null)) {
        t.child = null;
        do ((t = e.sibling), (e.sibling = null), (e = t));
        while (e !== null);
      }
    }
    function Nl(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((il = r), Il(r, e));
          }
        Ml(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; ) (Pl(e), (e = e.sibling));
    }
    function Pl(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (Nl(e), e.flags & 2048 && Hc(9, e, e.return));
          break;
        case 3:
          Nl(e);
          break;
        case 12:
          Nl(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
            ? ((t._visibility &= -3), Fl(e))
            : Nl(e);
          break;
        default:
          Nl(e);
      }
    }
    function Fl(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((il = r), Il(r, e));
          }
        Ml(e);
      }
      for (e = e.child; e !== null; ) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            (Hc(8, t, t.return), Fl(t));
            break;
          case 22:
            ((n = t.stateNode),
              n._visibility & 2 && ((n._visibility &= -3), Fl(t)));
            break;
          default:
            Fl(t);
        }
        e = e.sibling;
      }
    }
    function Il(e, t) {
      for (; il !== null; ) {
        var n = il;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            Hc(8, n, t);
            break;
          case 23:
          case 22:
            if (
              n.memoizedState !== null &&
              n.memoizedState.cachePool !== null
            ) {
              var r = n.memoizedState.cachePool.pool;
              r != null && r.refCount++;
            }
            break;
          case 24:
            fa(n.memoizedState.cache);
        }
        if (((r = n.child), r !== null)) ((r.return = n), (il = r));
        else
          a: for (n = e; il !== null; ) {
            r = il;
            var i = r.sibling,
              a = r.return;
            if ((sl(r), r === n)) {
              il = null;
              break a;
            }
            if (i !== null) {
              ((i.return = a), (il = i));
              break a;
            }
            il = a;
          }
      }
    }
    var Ll = {
        getCacheForType: function (e) {
          var t = ia(ua),
            n = t.data.get(e);
          return (n === void 0 && ((n = e()), t.data.set(e, n)), n);
        },
        cacheSignal: function () {
          return ia(ua).controller.signal;
        },
      },
      Rl = typeof WeakMap == `function` ? WeakMap : Map,
      K = 0,
      q = null,
      J = null,
      Y = 0,
      X = 0,
      zl = null,
      Bl = !1,
      Vl = !1,
      Hl = !1,
      Ul = 0,
      Wl = 0,
      Gl = 0,
      Kl = 0,
      ql = 0,
      Jl = 0,
      Yl = 0,
      Xl = null,
      Zl = null,
      Ql = !1,
      $l = 0,
      eu = 0,
      tu = 1 / 0,
      nu = null,
      ru = null,
      iu = 0,
      au = null,
      ou = null,
      su = 0,
      cu = 0,
      lu = null,
      uu = null,
      du = 0,
      fu = null;
    function pu() {
      return K & 2 && Y !== 0 ? Y & -Y : E.T === null ? ut() : dd();
    }
    function mu() {
      if (Jl === 0)
        if (!(Y & 536870912) || I) {
          var e = Je;
          ((Je <<= 1), !(Je & 3932160) && (Je = 262144), (Jl = e));
        } else Jl = 536870912;
      return ((e = ao.current), e !== null && (e.flags |= 32), Jl);
    }
    function hu(e, t, n) {
      (((e === q && (X === 2 || X === 9)) || e.cancelPendingCommit !== null) &&
        (Su(e, 0), yu(e, Y, Jl, !1)),
        rt(e, n),
        (!(K & 2) || e !== q) &&
          (e === q && (!(K & 2) && (Kl |= n), Wl === 4 && yu(e, Y, Jl, !1)),
          rd(e)));
    }
    function gu(e, t, n) {
      if (K & 6) throw Error(a(327));
      var r = (!n && !(t & 127) && (t & e.expiredLanes) === 0) || $e(e, t),
        i = r ? Au(e, t) : Ou(e, t, !0),
        o = r;
      do {
        if (i === 0) {
          Vl && !r && yu(e, t, 0, !1);
          break;
        }
        if (((n = e.current.alternate), o && !vu(n))) {
          ((i = Ou(e, t, !1)), (o = !1));
          continue;
        }
        if (i === 2) {
          if (((o = t), e.errorRecoveryDisabledLanes & o)) var s = 0;
          else
            ((s = e.pendingLanes & -536870913),
              (s = s === 0 ? (s & 536870912 ? 536870912 : 0) : s));
          if (s !== 0) {
            t = s;
            a: {
              var c = e;
              i = Xl;
              var l = c.current.memoizedState.isDehydrated;
              if ((l && (Su(c, s).flags |= 256), (s = Ou(c, s, !1)), s !== 2)) {
                if (Hl && !l) {
                  ((c.errorRecoveryDisabledLanes |= o), (Kl |= o), (i = 4));
                  break a;
                }
                ((o = Zl),
                  (Zl = i),
                  o !== null &&
                    (Zl === null ? (Zl = o) : Zl.push.apply(Zl, o)));
              }
              i = s;
            }
            if (((o = !1), i !== 2)) continue;
          }
        }
        if (i === 1) {
          (Su(e, 0), yu(e, t, 0, !0));
          break;
        }
        a: {
          switch (((r = e), (o = i), o)) {
            case 0:
            case 1:
              throw Error(a(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              yu(r, t, Jl, !Bl);
              break a;
            case 2:
              Zl = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(a(329));
          }
          if ((t & 62914560) === t && ((i = $l + 300 - Ae()), 10 < i)) {
            if ((yu(r, t, Jl, !Bl), Qe(r, 0, !0) !== 0)) break a;
            ((su = t),
              (r.timeoutHandle = Kd(
                _u.bind(
                  null,
                  r,
                  n,
                  Zl,
                  nu,
                  Ql,
                  t,
                  Jl,
                  Kl,
                  Yl,
                  Bl,
                  o,
                  `Throttled`,
                  -0,
                  0,
                ),
                i,
              )));
            break a;
          }
          _u(r, n, Zl, nu, Ql, t, Jl, Kl, Yl, Bl, o, null, -0, 0);
        }
        break;
      } while (1);
      rd(e);
    }
    function _u(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
      if (
        ((e.timeoutHandle = -1),
        (d = t.subtreeFlags),
        d & 8192 || (d & 16785408) == 16785408)
      ) {
        ((d = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: sn,
        }),
          jl(t, a, d));
        var m =
          (a & 62914560) === a
            ? $l - Ae()
            : (a & 4194048) === a
              ? eu - Ae()
              : 0;
        if (((m = qf(d, m)), m !== null)) {
          ((su = a),
            (e.cancelPendingCommit = m(
              Lu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p),
            )),
            yu(e, a, o, !l));
          return;
        }
      }
      Lu(e, t, a, n, r, i, o, s, c);
    }
    function vu(e) {
      for (var t = e; ; ) {
        var n = t.tag;
        if (
          (n === 0 || n === 11 || n === 15) &&
          t.flags & 16384 &&
          ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
        )
          for (var r = 0; r < n.length; r++) {
            var i = n[r],
              a = i.getSnapshot;
            i = i.value;
            try {
              if (!Er(a(), i)) return !1;
            } catch {
              return !1;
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
    function yu(e, t, n, r) {
      ((t &= ~ql),
        (t &= ~Kl),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        r && (e.warmLanes |= t),
        (r = e.expirationTimes));
      for (var i = t; 0 < i; ) {
        var a = 31 - He(i),
          o = 1 << a;
        ((r[a] = -1), (i &= ~o));
      }
      n !== 0 && at(e, n, t);
    }
    function bu() {
      return K & 6 ? !0 : (id(0, !1), !1);
    }
    function xu() {
      if (J !== null) {
        if (X === 0) var e = J.return;
        else ((e = J), (Xi = Yi = null), ko(e), (Fa = null), (Ia = 0), (e = J));
        for (; e !== null; ) (Bc(e.alternate, e), (e = e.return));
        J = null;
      }
    }
    function Su(e, t) {
      var n = e.timeoutHandle;
      (n !== -1 && ((e.timeoutHandle = -1), qd(n)),
        (n = e.cancelPendingCommit),
        n !== null && ((e.cancelPendingCommit = null), n()),
        (su = 0),
        xu(),
        (q = e),
        (J = n = mi(e.current, null)),
        (Y = t),
        (X = 0),
        (zl = null),
        (Bl = !1),
        (Vl = $e(e, t)),
        (Hl = !1),
        (Yl = Jl = ql = Kl = Gl = Wl = 0),
        (Zl = Xl = null),
        (Ql = !1),
        t & 8 && (t |= t & 32));
      var r = e.entangledLanes;
      if (r !== 0)
        for (e = e.entanglements, r &= t; 0 < r; ) {
          var i = 31 - He(r),
            a = 1 << i;
          ((t |= e[i]), (r &= ~a));
        }
      return ((Ul = t), ii(), n);
    }
    function Cu(e, t) {
      ((z = null),
        (E.H = Rs),
        t === Ta || t === Da
          ? ((t = Na()), (X = 3))
          : t === Ea
            ? ((t = Na()), (X = 4))
            : (X =
                t === nc
                  ? 8
                  : typeof t == `object` && t && typeof t.then == `function`
                    ? 6
                    : 1),
        (zl = t),
        J === null && ((Wl = 1), Xs(e, Si(t, e.current))));
    }
    function wu() {
      var e = ao.current;
      return e === null
        ? !0
        : (Y & 4194048) === Y
          ? oo === null
          : (Y & 62914560) === Y || Y & 536870912
            ? e === oo
            : !1;
    }
    function Tu() {
      var e = E.H;
      return ((E.H = Rs), e === null ? Rs : e);
    }
    function Eu() {
      var e = E.A;
      return ((E.A = Ll), e);
    }
    function Du() {
      ((Wl = 4),
        Bl || ((Y & 4194048) !== Y && ao.current !== null) || (Vl = !0),
        (!(Gl & 134217727) && !(Kl & 134217727)) ||
          q === null ||
          yu(q, Y, Jl, !1));
    }
    function Ou(e, t, n) {
      var r = K;
      K |= 2;
      var i = Tu(),
        a = Eu();
      ((q !== e || Y !== t) && ((nu = null), Su(e, t)), (t = !1));
      var o = Wl;
      a: do
        try {
          if (X !== 0 && J !== null) {
            var s = J,
              c = zl;
            switch (X) {
              case 8:
                (xu(), (o = 6));
                break a;
              case 3:
              case 2:
              case 9:
              case 6:
                ao.current === null && (t = !0);
                var l = X;
                if (((X = 0), (zl = null), Pu(e, s, c, l), n && Vl)) {
                  o = 0;
                  break a;
                }
                break;
              default:
                ((l = X), (X = 0), (zl = null), Pu(e, s, c, l));
            }
          }
          (ku(), (o = Wl));
          break;
        } catch (t) {
          Cu(e, t);
        }
      while (1);
      return (
        t && e.shellSuspendCounter++,
        (Xi = Yi = null),
        (K = r),
        (E.H = i),
        (E.A = a),
        J === null && ((q = null), (Y = 0), ii()),
        o
      );
    }
    function ku() {
      for (; J !== null; ) Mu(J);
    }
    function Au(e, t) {
      var n = K;
      K |= 2;
      var r = Tu(),
        i = Eu();
      q !== e || Y !== t
        ? ((nu = null), (tu = Ae() + 500), Su(e, t))
        : (Vl = $e(e, t));
      a: do
        try {
          if (X !== 0 && J !== null) {
            t = J;
            var o = zl;
            b: switch (X) {
              case 1:
                ((X = 0), (zl = null), Pu(e, t, o, 1));
                break;
              case 2:
              case 9:
                if (ka(o)) {
                  ((X = 0), (zl = null), Nu(t));
                  break;
                }
                ((t = function () {
                  ((X !== 2 && X !== 9) || q !== e || (X = 7), rd(e));
                }),
                  o.then(t, t));
                break a;
              case 3:
                X = 7;
                break a;
              case 4:
                X = 5;
                break a;
              case 7:
                ka(o)
                  ? ((X = 0), (zl = null), Nu(t))
                  : ((X = 0), (zl = null), Pu(e, t, o, 7));
                break;
              case 5:
                var s = null;
                switch (J.tag) {
                  case 26:
                    s = J.memoizedState;
                  case 5:
                  case 27:
                    var c = J;
                    if (s ? Wf(s) : c.stateNode.complete) {
                      ((X = 0), (zl = null));
                      var l = c.sibling;
                      if (l !== null) J = l;
                      else {
                        var u = c.return;
                        u === null ? (J = null) : ((J = u), Fu(u));
                      }
                      break b;
                    }
                }
                ((X = 0), (zl = null), Pu(e, t, o, 5));
                break;
              case 6:
                ((X = 0), (zl = null), Pu(e, t, o, 6));
                break;
              case 8:
                (xu(), (Wl = 6));
                break a;
              default:
                throw Error(a(462));
            }
          }
          ju();
          break;
        } catch (t) {
          Cu(e, t);
        }
      while (1);
      return (
        (Xi = Yi = null),
        (E.H = r),
        (E.A = i),
        (K = n),
        J === null ? ((q = null), (Y = 0), ii(), Wl) : 0
      );
    }
    function ju() {
      for (; J !== null && !Oe(); ) Mu(J);
    }
    function Mu(e) {
      var t = Mc(e.alternate, e, Ul);
      ((e.memoizedProps = e.pendingProps), t === null ? Fu(e) : (J = t));
    }
    function Nu(e) {
      var t = e,
        n = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = gc(n, t, t.pendingProps, t.type, void 0, Y);
          break;
        case 11:
          t = gc(n, t, t.pendingProps, t.type.render, t.ref, Y);
          break;
        case 5:
          ko(t);
        default:
          (Bc(n, t), (t = J = hi(t, Ul)), (t = Mc(n, t, Ul)));
      }
      ((e.memoizedProps = e.pendingProps), t === null ? Fu(e) : (J = t));
    }
    function Pu(e, t, n, r) {
      ((Xi = Yi = null), ko(t), (Fa = null), (Ia = 0));
      var i = t.return;
      try {
        if (tc(e, i, t, n, Y)) {
          ((Wl = 1), Xs(e, Si(n, e.current)), (J = null));
          return;
        }
      } catch (t) {
        if (i !== null) throw ((J = i), t);
        ((Wl = 1), Xs(e, Si(n, e.current)), (J = null));
        return;
      }
      t.flags & 32768
        ? (I || r === 1
            ? (e = !0)
            : Vl || Y & 536870912
              ? (e = !1)
              : ((Bl = e = !0),
                (r === 2 || r === 9 || r === 3 || r === 6) &&
                  ((r = ao.current),
                  r !== null && r.tag === 13 && (r.flags |= 16384))),
          Iu(t, e))
        : Fu(t);
    }
    function Fu(e) {
      var t = e;
      do {
        if (t.flags & 32768) {
          Iu(t, Bl);
          return;
        }
        e = t.return;
        var n = Rc(t.alternate, t, Ul);
        if (n !== null) {
          J = n;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          J = t;
          return;
        }
        J = t = e;
      } while (t !== null);
      Wl === 0 && (Wl = 5);
    }
    function Iu(e, t) {
      do {
        var n = zc(e.alternate, e);
        if (n !== null) {
          ((n.flags &= 32767), (J = n));
          return;
        }
        if (
          ((n = e.return),
          n !== null &&
            ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
          !t && ((e = e.sibling), e !== null))
        ) {
          J = e;
          return;
        }
        J = e = n;
      } while (e !== null);
      ((Wl = 6), (J = null));
    }
    function Lu(e, t, n, r, i, o, s, c, l) {
      e.cancelPendingCommit = null;
      do Hu();
      while (iu !== 0);
      if (K & 6) throw Error(a(327));
      if (t !== null) {
        if (t === e.current) throw Error(a(177));
        if (
          ((o = t.lanes | t.childLanes),
          (o |= ri),
          it(e, n, o, s, c, l),
          e === q && ((J = q = null), (Y = 0)),
          (ou = t),
          (au = e),
          (su = n),
          (cu = o),
          (lu = i),
          (uu = r),
          t.subtreeFlags & 10256 || t.flags & 10256
            ? ((e.callbackNode = null),
              (e.callbackPriority = 0),
              Xu(Pe, function () {
                return (Uu(), null);
              }))
            : ((e.callbackNode = null), (e.callbackPriority = 0)),
          (r = !!(t.flags & 13878)),
          t.subtreeFlags & 13878 || r)
        ) {
          ((r = E.T), (E.T = null), (i = D.p), (D.p = 2), (s = K), (K |= 4));
          try {
            al(e, t, n);
          } finally {
            ((K = s), (D.p = i), (E.T = r));
          }
        }
        ((iu = 1), Ru(), zu(), Bu());
      }
    }
    function Ru() {
      if (iu === 1) {
        iu = 0;
        var e = au,
          t = ou,
          n = !!(t.flags & 13878);
        if (t.subtreeFlags & 13878 || n) {
          ((n = E.T), (E.T = null));
          var r = D.p;
          D.p = 2;
          var i = K;
          K |= 4;
          try {
            _l(t, e);
            var a = zd,
              o = jr(e.containerInfo),
              s = a.focusedElem,
              c = a.selectionRange;
            if (
              o !== s &&
              s &&
              s.ownerDocument &&
              Ar(s.ownerDocument.documentElement, s)
            ) {
              if (c !== null && Mr(s)) {
                var l = c.start,
                  u = c.end;
                if ((u === void 0 && (u = l), `selectionStart` in s))
                  ((s.selectionStart = l),
                    (s.selectionEnd = Math.min(u, s.value.length)));
                else {
                  var d = s.ownerDocument || document,
                    f = (d && d.defaultView) || window;
                  if (f.getSelection) {
                    var p = f.getSelection(),
                      m = s.textContent.length,
                      h = Math.min(c.start, m),
                      g = c.end === void 0 ? h : Math.min(c.end, m);
                    !p.extend && h > g && ((o = g), (g = h), (h = o));
                    var _ = kr(s, h),
                      v = kr(s, g);
                    if (
                      _ &&
                      v &&
                      (p.rangeCount !== 1 ||
                        p.anchorNode !== _.node ||
                        p.anchorOffset !== _.offset ||
                        p.focusNode !== v.node ||
                        p.focusOffset !== v.offset)
                    ) {
                      var y = d.createRange();
                      (y.setStart(_.node, _.offset),
                        p.removeAllRanges(),
                        h > g
                          ? (p.addRange(y), p.extend(v.node, v.offset))
                          : (y.setEnd(v.node, v.offset), p.addRange(y)));
                    }
                  }
                }
              }
              for (d = [], p = s; (p = p.parentNode); )
                p.nodeType === 1 &&
                  d.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
              for (
                typeof s.focus == `function` && s.focus(), s = 0;
                s < d.length;
                s++
              ) {
                var b = d[s];
                ((b.element.scrollLeft = b.left),
                  (b.element.scrollTop = b.top));
              }
            }
            ((sp = !!Rd), (zd = Rd = null));
          } finally {
            ((K = i), (D.p = r), (E.T = n));
          }
        }
        ((e.current = t), (iu = 2));
      }
    }
    function zu() {
      if (iu === 2) {
        iu = 0;
        var e = au,
          t = ou,
          n = !!(t.flags & 8772);
        if (t.subtreeFlags & 8772 || n) {
          ((n = E.T), (E.T = null));
          var r = D.p;
          D.p = 2;
          var i = K;
          K |= 4;
          try {
            ol(e, t.alternate, t);
          } finally {
            ((K = i), (D.p = r), (E.T = n));
          }
        }
        iu = 3;
      }
    }
    function Bu() {
      if (iu === 4 || iu === 3) {
        ((iu = 0), ke());
        var e = au,
          t = ou,
          n = su,
          r = uu;
        t.subtreeFlags & 10256 || t.flags & 10256
          ? (iu = 5)
          : ((iu = 0), (ou = au = null), Vu(e, e.pendingLanes));
        var i = e.pendingLanes;
        if (
          (i === 0 && (ru = null),
          lt(n),
          (t = t.stateNode),
          Be && typeof Be.onCommitFiberRoot == `function`)
        )
          try {
            Be.onCommitFiberRoot(ze, t, void 0, (t.current.flags & 128) == 128);
          } catch {}
        if (r !== null) {
          ((t = E.T), (i = D.p), (D.p = 2), (E.T = null));
          try {
            for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
              var s = r[o];
              a(s.value, { componentStack: s.stack });
            }
          } finally {
            ((E.T = t), (D.p = i));
          }
        }
        (su & 3 && Hu(),
          rd(e),
          (i = e.pendingLanes),
          n & 261930 && i & 42
            ? e === fu
              ? du++
              : ((du = 0), (fu = e))
            : (du = 0),
          id(0, !1));
      }
    }
    function Vu(e, t) {
      (e.pooledCacheLanes &= t) === 0 &&
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), fa(t)));
    }
    function Hu() {
      return (Ru(), zu(), Bu(), Uu());
    }
    function Uu() {
      if (iu !== 5) return !1;
      var e = au,
        t = cu;
      cu = 0;
      var n = lt(su),
        r = E.T,
        i = D.p;
      try {
        ((D.p = 32 > n ? 32 : n), (E.T = null), (n = lu), (lu = null));
        var o = au,
          s = su;
        if (((iu = 0), (ou = au = null), (su = 0), K & 6)) throw Error(a(331));
        var c = K;
        if (
          ((K |= 4),
          Pl(o.current),
          El(o, o.current, s, n),
          (K = c),
          id(0, !1),
          Be && typeof Be.onPostCommitFiberRoot == `function`)
        )
          try {
            Be.onPostCommitFiberRoot(ze, o);
          } catch {}
        return !0;
      } finally {
        ((D.p = i), (E.T = r), Vu(e, t));
      }
    }
    function Wu(e, t, n) {
      ((t = Si(n, t)),
        (t = Qs(e.stateNode, t, 2)),
        (e = qa(e, t, 2)),
        e !== null && (rt(e, 2), rd(e)));
    }
    function Z(e, t, n) {
      if (e.tag === 3) Wu(e, e, n);
      else
        for (; t !== null; ) {
          if (t.tag === 3) {
            Wu(t, e, n);
            break;
          }
          if (t.tag === 1) {
            var r = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == `function` ||
              (typeof r.componentDidCatch == `function` &&
                (ru === null || !ru.has(r)))
            ) {
              ((e = Si(n, e)),
                (n = $s(2)),
                (r = qa(t, n, 2)),
                r !== null && (ec(n, r, t, e), rt(r, 2), rd(r)));
              break;
            }
          }
          t = t.return;
        }
    }
    function Gu(e, t, n) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new Rl();
        var i = new Set();
        r.set(t, i);
      } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
      i.has(n) ||
        ((Hl = !0), i.add(n), (e = Ku.bind(null, e, t, n)), t.then(e, e));
    }
    function Ku(e, t, n) {
      var r = e.pingCache;
      (r !== null && r.delete(t),
        (e.pingedLanes |= e.suspendedLanes & n),
        (e.warmLanes &= ~n),
        q === e &&
          (Y & n) === n &&
          (Wl === 4 || (Wl === 3 && (Y & 62914560) === Y && 300 > Ae() - $l)
            ? !(K & 2) && Su(e, 0)
            : (ql |= n),
          Yl === Y && (Yl = 0)),
        rd(e));
    }
    function qu(e, t) {
      (t === 0 && (t = tt()), (e = si(e, t)), e !== null && (rt(e, t), rd(e)));
    }
    function Ju(e) {
      var t = e.memoizedState,
        n = 0;
      (t !== null && (n = t.retryLane), qu(e, n));
    }
    function Yu(e, t) {
      var n = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var r = e.stateNode,
            i = e.memoizedState;
          i !== null && (n = i.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        case 22:
          r = e.stateNode._retryCache;
          break;
        default:
          throw Error(a(314));
      }
      (r !== null && r.delete(t), qu(e, n));
    }
    function Xu(e, t) {
      return Ee(e, t);
    }
    var Zu = null,
      Qu = null,
      $u = !1,
      ed = !1,
      td = !1,
      nd = 0;
    function rd(e) {
      (e !== Qu &&
        e.next === null &&
        (Qu === null ? (Zu = Qu = e) : (Qu = Qu.next = e)),
        (ed = !0),
        $u || (($u = !0), ud()));
    }
    function id(e, t) {
      if (!td && ed) {
        td = !0;
        do
          for (var n = !1, r = Zu; r !== null; ) {
            if (!t)
              if (e !== 0) {
                var i = r.pendingLanes;
                if (i === 0) var a = 0;
                else {
                  var o = r.suspendedLanes,
                    s = r.pingedLanes;
                  ((a = (1 << (31 - He(42 | e) + 1)) - 1),
                    (a &= i & ~(o & ~s)),
                    (a = a & 201326741 ? (a & 201326741) | 1 : a ? a | 2 : 0));
                }
                a !== 0 && ((n = !0), ld(r, a));
              } else
                ((a = Y),
                  (a = Qe(
                    r,
                    r === q ? a : 0,
                    r.cancelPendingCommit !== null || r.timeoutHandle !== -1,
                  )),
                  !(a & 3) || $e(r, a) || ((n = !0), ld(r, a)));
            r = r.next;
          }
        while (n);
        td = !1;
      }
    }
    function ad() {
      od();
    }
    function od() {
      ed = $u = !1;
      var e = 0;
      nd !== 0 && Gd() && (e = nd);
      for (var t = Ae(), n = null, r = Zu; r !== null; ) {
        var i = r.next,
          a = sd(r, t);
        (a === 0
          ? ((r.next = null),
            n === null ? (Zu = i) : (n.next = i),
            i === null && (Qu = n))
          : ((n = r), (e !== 0 || a & 3) && (ed = !0)),
          (r = i));
      }
      ((iu !== 0 && iu !== 5) || id(e, !1), nd !== 0 && (nd = 0));
    }
    function sd(e, t) {
      for (
        var n = e.suspendedLanes,
          r = e.pingedLanes,
          i = e.expirationTimes,
          a = e.pendingLanes & -62914561;
        0 < a;
      ) {
        var o = 31 - He(a),
          s = 1 << o,
          c = i[o];
        (c === -1
          ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = et(s, t))
          : c <= t && (e.expiredLanes |= s),
          (a &= ~s));
      }
      if (
        ((t = q),
        (n = Y),
        (n = Qe(
          e,
          e === t ? n : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        (r = e.callbackNode),
        n === 0 ||
          (e === t && (X === 2 || X === 9)) ||
          e.cancelPendingCommit !== null)
      )
        return (
          r !== null && r !== null && De(r),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if (!(n & 3) || $e(e, n)) {
        if (((t = n & -n), t === e.callbackPriority)) return t;
        switch ((r !== null && De(r), lt(n))) {
          case 2:
          case 8:
            n = Ne;
            break;
          case 32:
            n = Pe;
            break;
          case 268435456:
            n = Ie;
            break;
          default:
            n = Pe;
        }
        return (
          (r = cd.bind(null, e)),
          (n = Ee(n, r)),
          (e.callbackPriority = t),
          (e.callbackNode = n),
          t
        );
      }
      return (
        r !== null && r !== null && De(r),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function cd(e, t) {
      if (iu !== 0 && iu !== 5)
        return ((e.callbackNode = null), (e.callbackPriority = 0), null);
      var n = e.callbackNode;
      if (Hu() && e.callbackNode !== n) return null;
      var r = Y;
      return (
        (r = Qe(
          e,
          e === q ? r : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        r === 0
          ? null
          : (gu(e, r, t),
            sd(e, Ae()),
            e.callbackNode != null && e.callbackNode === n
              ? cd.bind(null, e)
              : null)
      );
    }
    function ld(e, t) {
      if (Hu()) return null;
      gu(e, t, !0);
    }
    function ud() {
      Yd(function () {
        K & 6 ? Ee(Me, ad) : od();
      });
    }
    function dd() {
      if (nd === 0) {
        var e = ha;
        (e === 0 && ((e = Ke), (Ke <<= 1), !(Ke & 261888) && (Ke = 256)),
          (nd = e));
      }
      return nd;
    }
    function fd(e) {
      return e == null || typeof e == `symbol` || typeof e == `boolean`
        ? null
        : typeof e == `function`
          ? e
          : on(`` + e);
    }
    function pd(e, t) {
      var n = t.ownerDocument.createElement(`input`);
      return (
        (n.name = t.name),
        (n.value = t.value),
        e.id && n.setAttribute(`form`, e.id),
        t.parentNode.insertBefore(n, t),
        (e = new FormData(e)),
        n.parentNode.removeChild(n),
        e
      );
    }
    function md(e, t, n, r, i) {
      if (t === `submit` && n && n.stateNode === i) {
        var a = fd((i[mt] || null).action),
          o = r.submitter;
        o &&
          ((t = (t = o[mt] || null)
            ? fd(t.formAction)
            : o.getAttribute(`formAction`)),
          t !== null && ((a = t), (o = null)));
        var s = new Dn(`action`, `action`, null, r, i);
        e.push({
          event: s,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (r.defaultPrevented) {
                  if (nd !== 0) {
                    var e = o ? pd(i, o) : new FormData(i);
                    ws(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      null,
                      e,
                    );
                  }
                } else
                  typeof a == `function` &&
                    (s.preventDefault(),
                    (e = o ? pd(i, o) : new FormData(i)),
                    ws(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      a,
                      e,
                    ));
              },
              currentTarget: i,
            },
          ],
        });
      }
    }
    for (var hd = 0; hd < Qr.length; hd++) {
      var gd = Qr[hd];
      $r(gd.toLowerCase(), `on` + (gd[0].toUpperCase() + gd.slice(1)));
    }
    ($r(Wr, `onAnimationEnd`),
      $r(Gr, `onAnimationIteration`),
      $r(Kr, `onAnimationStart`),
      $r(`dblclick`, `onDoubleClick`),
      $r(`focusin`, `onFocus`),
      $r(`focusout`, `onBlur`),
      $r(qr, `onTransitionRun`),
      $r(Jr, `onTransitionStart`),
      $r(Yr, `onTransitionCancel`),
      $r(Xr, `onTransitionEnd`),
      At(`onMouseEnter`, [`mouseout`, `mouseover`]),
      At(`onMouseLeave`, [`mouseout`, `mouseover`]),
      At(`onPointerEnter`, [`pointerout`, `pointerover`]),
      At(`onPointerLeave`, [`pointerout`, `pointerover`]),
      kt(
        `onChange`,
        `change click focusin focusout input keydown keyup selectionchange`.split(
          ` `,
        ),
      ),
      kt(
        `onSelect`,
        `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(
          ` `,
        ),
      ),
      kt(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
      kt(
        `onCompositionEnd`,
        `compositionend focusout keydown keypress keyup mousedown`.split(` `),
      ),
      kt(
        `onCompositionStart`,
        `compositionstart focusout keydown keypress keyup mousedown`.split(` `),
      ),
      kt(
        `onCompositionUpdate`,
        `compositionupdate focusout keydown keypress keyup mousedown`.split(
          ` `,
        ),
      ));
    var _d =
        `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(
          ` `,
        ),
      vd = new Set(
        `beforetoggle cancel close invalid load scroll scrollend toggle`
          .split(` `)
          .concat(_d),
      );
    function yd(e, t) {
      t = !!(t & 4);
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          i = r.event;
        r = r.listeners;
        a: {
          var a = void 0;
          if (t)
            for (var o = r.length - 1; 0 <= o; o--) {
              var s = r[o],
                c = s.instance,
                l = s.currentTarget;
              if (((s = s.listener), c !== a && i.isPropagationStopped()))
                break a;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                ei(e);
              }
              ((i.currentTarget = null), (a = c));
            }
          else
            for (o = 0; o < r.length; o++) {
              if (
                ((s = r[o]),
                (c = s.instance),
                (l = s.currentTarget),
                (s = s.listener),
                c !== a && i.isPropagationStopped())
              )
                break a;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                ei(e);
              }
              ((i.currentTarget = null), (a = c));
            }
        }
      }
    }
    function Q(e, t) {
      var n = t[gt];
      n === void 0 && (n = t[gt] = new Set());
      var r = e + `__bubble`;
      n.has(r) || (Cd(t, e, 2, !1), n.add(r));
    }
    function bd(e, t, n) {
      var r = 0;
      (t && (r |= 4), Cd(n, e, r, t));
    }
    var xd = `_reactListening` + Math.random().toString(36).slice(2);
    function Sd(e) {
      if (!e[xd]) {
        ((e[xd] = !0),
          Dt.forEach(function (t) {
            t !== `selectionchange` &&
              (vd.has(t) || bd(t, !1, e), bd(t, !0, e));
          }));
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[xd] || ((t[xd] = !0), bd(`selectionchange`, !1, t));
      }
    }
    function Cd(e, t, n, r) {
      switch (mp(t)) {
        case 2:
          var i = cp;
          break;
        case 8:
          i = lp;
          break;
        default:
          i = up;
      }
      ((n = i.bind(null, t, n, e)),
        (i = void 0),
        !_n ||
          (t !== `touchstart` && t !== `touchmove` && t !== `wheel`) ||
          (i = !0),
        r
          ? i === void 0
            ? e.addEventListener(t, n, !0)
            : e.addEventListener(t, n, { capture: !0, passive: i })
          : i === void 0
            ? e.addEventListener(t, n, !1)
            : e.addEventListener(t, n, { passive: i }));
    }
    function wd(e, t, n, r, i) {
      var a = r;
      if (!(t & 1) && !(t & 2) && r !== null)
        a: for (;;) {
          if (r === null) return;
          var o = r.tag;
          if (o === 3 || o === 4) {
            var c = r.stateNode.containerInfo;
            if (c === i) break;
            if (o === 4)
              for (o = r.return; o !== null; ) {
                var l = o.tag;
                if ((l === 3 || l === 4) && o.stateNode.containerInfo === i)
                  return;
                o = o.return;
              }
            for (; c !== null; ) {
              if (((o = St(c)), o === null)) return;
              if (((l = o.tag), l === 5 || l === 6 || l === 26 || l === 27)) {
                r = a = o;
                continue a;
              }
              c = c.parentNode;
            }
          }
          r = r.return;
        }
      mn(function () {
        var r = a,
          i = ln(n),
          o = [];
        a: {
          var c = Zr.get(e);
          if (c !== void 0) {
            var l = Dn,
              u = e;
            switch (e) {
              case `keypress`:
                if (Cn(n) === 0) break a;
              case `keydown`:
              case `keyup`:
                l = Gn;
                break;
              case `focusin`:
                ((u = `focus`), (l = In));
                break;
              case `focusout`:
                ((u = `blur`), (l = In));
                break;
              case `beforeblur`:
              case `afterblur`:
                l = In;
                break;
              case `click`:
                if (n.button === 2) break a;
              case `auxclick`:
              case `dblclick`:
              case `mousedown`:
              case `mousemove`:
              case `mouseup`:
              case `mouseout`:
              case `mouseover`:
              case `contextmenu`:
                l = Pn;
                break;
              case `drag`:
              case `dragend`:
              case `dragenter`:
              case `dragexit`:
              case `dragleave`:
              case `dragover`:
              case `dragstart`:
              case `drop`:
                l = Fn;
                break;
              case `touchcancel`:
              case `touchend`:
              case `touchmove`:
              case `touchstart`:
                l = qn;
                break;
              case Wr:
              case Gr:
              case Kr:
                l = Ln;
                break;
              case Xr:
                l = Jn;
                break;
              case `scroll`:
              case `scrollend`:
                l = kn;
                break;
              case `wheel`:
                l = Yn;
                break;
              case `copy`:
              case `cut`:
              case `paste`:
                l = Rn;
                break;
              case `gotpointercapture`:
              case `lostpointercapture`:
              case `pointercancel`:
              case `pointerdown`:
              case `pointermove`:
              case `pointerout`:
              case `pointerover`:
              case `pointerup`:
                l = Kn;
                break;
              case `toggle`:
              case `beforetoggle`:
                l = Xn;
            }
            var d = !!(t & 4),
              f = !d && (e === `scroll` || e === `scrollend`),
              p = d ? (c === null ? null : c + `Capture`) : c;
            d = [];
            for (var m = r, h; m !== null; ) {
              var g = m;
              if (
                ((h = g.stateNode),
                (g = g.tag),
                (g !== 5 && g !== 26 && g !== 27) ||
                  h === null ||
                  p === null ||
                  ((g = hn(m, p)), g != null && d.push(Td(m, g, h))),
                f)
              )
                break;
              m = m.return;
            }
            0 < d.length &&
              ((c = new l(c, u, null, n, i)),
              o.push({ event: c, listeners: d }));
          }
        }
        if (!(t & 7)) {
          a: {
            if (
              ((c = e === `mouseover` || e === `pointerover`),
              (l = e === `mouseout` || e === `pointerout`),
              c &&
                n !== cn &&
                (u = n.relatedTarget || n.fromElement) &&
                (St(u) || u[ht]))
            )
              break a;
            if (
              (l || c) &&
              ((c =
                i.window === i
                  ? i
                  : (c = i.ownerDocument)
                    ? c.defaultView || c.parentWindow
                    : window),
              l
                ? ((u = n.relatedTarget || n.toElement),
                  (l = r),
                  (u = u ? St(u) : null),
                  u !== null &&
                    ((f = s(u)),
                    (d = u.tag),
                    u !== f || (d !== 5 && d !== 27 && d !== 6)) &&
                    (u = null))
                : ((l = null), (u = r)),
              l !== u)
            ) {
              if (
                ((d = Pn),
                (g = `onMouseLeave`),
                (p = `onMouseEnter`),
                (m = `mouse`),
                (e === `pointerout` || e === `pointerover`) &&
                  ((d = Kn),
                  (g = `onPointerLeave`),
                  (p = `onPointerEnter`),
                  (m = `pointer`)),
                (f = l == null ? c : wt(l)),
                (h = u == null ? c : wt(u)),
                (c = new d(g, m + `leave`, l, n, i)),
                (c.target = f),
                (c.relatedTarget = h),
                (g = null),
                St(i) === r &&
                  ((d = new d(p, m + `enter`, u, n, i)),
                  (d.target = h),
                  (d.relatedTarget = f),
                  (g = d)),
                (f = g),
                l && u)
              )
                b: {
                  for (d = Dd, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
                  g = 0;
                  for (var _ = m; _; _ = d(_)) g++;
                  for (; 0 < h - g; ) ((p = d(p)), h--);
                  for (; 0 < g - h; ) ((m = d(m)), g--);
                  for (; h--; ) {
                    if (p === m || (m !== null && p === m.alternate)) {
                      d = p;
                      break b;
                    }
                    ((p = d(p)), (m = d(m)));
                  }
                  d = null;
                }
              else d = null;
              (l !== null && Od(o, c, l, d, !1),
                u !== null && f !== null && Od(o, f, u, d, !0));
            }
          }
          a: {
            if (
              ((c = r ? wt(r) : window),
              (l = c.nodeName && c.nodeName.toLowerCase()),
              l === `select` || (l === `input` && c.type === `file`))
            )
              var v = gr;
            else if (ur(c))
              if (_r) v = P;
              else {
                v = wr;
                var y = Cr;
              }
            else
              ((l = c.nodeName),
                !l ||
                l.toLowerCase() !== `input` ||
                (c.type !== `checkbox` && c.type !== `radio`)
                  ? r && nn(r.elementType) && (v = gr)
                  : (v = N));
            if ((v &&= v(e, r))) {
              dr(o, v, n, i);
              break a;
            }
            (y && y(e, c, r),
              e === `focusout` &&
                r &&
                c.type === `number` &&
                r.memoizedProps.value != null &&
                Jt(c, `number`, c.value));
          }
          switch (((y = r ? wt(r) : window), e)) {
            case `focusin`:
              (ur(y) || y.contentEditable === `true`) &&
                ((Pr = y), (Fr = r), (Ir = null));
              break;
            case `focusout`:
              Ir = Fr = Pr = null;
              break;
            case `mousedown`:
              Lr = !0;
              break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
              ((Lr = !1), Rr(o, n, i));
              break;
            case `selectionchange`:
              if (Nr) break;
            case `keydown`:
            case `keyup`:
              Rr(o, n, i);
          }
          var b;
          if (Qn)
            b: {
              switch (e) {
                case `compositionstart`:
                  var x = `onCompositionStart`;
                  break b;
                case `compositionend`:
                  x = `onCompositionEnd`;
                  break b;
                case `compositionupdate`:
                  x = `onCompositionUpdate`;
                  break b;
              }
              x = void 0;
            }
          else
            or
              ? ir(e, n) && (x = `onCompositionEnd`)
              : e === `keydown` &&
                n.keyCode === 229 &&
                (x = `onCompositionStart`);
          (x &&
            (tr &&
              n.locale !== `ko` &&
              (or || x !== `onCompositionStart`
                ? x === `onCompositionEnd` && or && (b = Sn())
                : ((yn = i),
                  (bn = `value` in yn ? yn.value : yn.textContent),
                  (or = !0))),
            (y = Ed(r, x)),
            0 < y.length &&
              ((x = new zn(x, e, null, n, i)),
              o.push({ event: x, listeners: y }),
              b ? (x.data = b) : ((b = ar(n)), b !== null && (x.data = b)))),
            (b = er ? sr(e, n) : cr(e, n)) &&
              ((x = Ed(r, `onBeforeInput`)),
              0 < x.length &&
                ((y = new zn(`onBeforeInput`, `beforeinput`, null, n, i)),
                o.push({ event: y, listeners: x }),
                (y.data = b))),
            md(o, e, r, n, i));
        }
        yd(o, t);
      });
    }
    function Td(e, t, n) {
      return { instance: e, listener: t, currentTarget: n };
    }
    function Ed(e, t) {
      for (var n = t + `Capture`, r = []; e !== null; ) {
        var i = e,
          a = i.stateNode;
        if (
          ((i = i.tag),
          (i !== 5 && i !== 26 && i !== 27) ||
            a === null ||
            ((i = hn(e, n)),
            i != null && r.unshift(Td(e, i, a)),
            (i = hn(e, t)),
            i != null && r.push(Td(e, i, a))),
          e.tag === 3)
        )
          return r;
        e = e.return;
      }
      return [];
    }
    function Dd(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Od(e, t, n, r, i) {
      for (var a = t._reactName, o = []; n !== null && n !== r; ) {
        var s = n,
          c = s.alternate,
          l = s.stateNode;
        if (((s = s.tag), c !== null && c === r)) break;
        ((s !== 5 && s !== 26 && s !== 27) ||
          l === null ||
          ((c = l),
          i
            ? ((l = hn(n, a)), l != null && o.unshift(Td(n, l, c)))
            : i || ((l = hn(n, a)), l != null && o.push(Td(n, l, c)))),
          (n = n.return));
      }
      o.length !== 0 && e.push({ event: t, listeners: o });
    }
    var kd = /\r\n?/g,
      Ad = /\u0000|\uFFFD/g;
    function jd(e) {
      return (typeof e == `string` ? e : `` + e)
        .replace(
          kd,
          `
`,
        )
        .replace(Ad, ``);
    }
    function Md(e, t) {
      return ((t = jd(t)), jd(e) === t);
    }
    function $(e, t, n, r, i, o) {
      switch (n) {
        case `children`:
          typeof r == `string`
            ? t === `body` || (t === `textarea` && r === ``) || Qt(e, r)
            : (typeof r == `number` || typeof r == `bigint`) &&
              t !== `body` &&
              Qt(e, `` + r);
          break;
        case `className`:
          It(e, `class`, r);
          break;
        case `tabIndex`:
          It(e, `tabindex`, r);
          break;
        case `dir`:
        case `role`:
        case `viewBox`:
        case `width`:
        case `height`:
          It(e, n, r);
          break;
        case `style`:
          tn(e, r, o);
          break;
        case `data`:
          if (t !== `object`) {
            It(e, `data`, r);
            break;
          }
        case `src`:
        case `href`:
          if (r === `` && (t !== `a` || n !== `href`)) {
            e.removeAttribute(n);
            break;
          }
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `symbol` ||
            typeof r == `boolean`
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = on(`` + r)), e.setAttribute(n, r));
          break;
        case `action`:
        case `formAction`:
          if (typeof r == `function`) {
            e.setAttribute(
              n,
              `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`,
            );
            break;
          }
          if (
            (typeof o == `function` &&
              (n === `formAction`
                ? (t !== `input` && $(e, t, `name`, i.name, i, null),
                  $(e, t, `formEncType`, i.formEncType, i, null),
                  $(e, t, `formMethod`, i.formMethod, i, null),
                  $(e, t, `formTarget`, i.formTarget, i, null))
                : ($(e, t, `encType`, i.encType, i, null),
                  $(e, t, `method`, i.method, i, null),
                  $(e, t, `target`, i.target, i, null))),
            r == null || typeof r == `symbol` || typeof r == `boolean`)
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = on(`` + r)), e.setAttribute(n, r));
          break;
        case `onClick`:
          r != null && (e.onclick = sn);
          break;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          break;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          break;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(a(61));
            if (((n = r.__html), n != null)) {
              if (i.children != null) throw Error(a(60));
              e.innerHTML = n;
            }
          }
          break;
        case `multiple`:
          e.multiple = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `muted`:
          e.muted = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `defaultValue`:
        case `defaultChecked`:
        case `innerHTML`:
        case `ref`:
          break;
        case `autoFocus`:
          break;
        case `xlinkHref`:
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `boolean` ||
            typeof r == `symbol`
          ) {
            e.removeAttribute(`xlink:href`);
            break;
          }
          ((n = on(`` + r)),
            e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n));
          break;
        case `contentEditable`:
        case `spellCheck`:
        case `draggable`:
        case `value`:
        case `autoReverse`:
        case `externalResourcesRequired`:
        case `focusable`:
        case `preserveAlpha`:
          r != null && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, `` + r)
            : e.removeAttribute(n);
          break;
        case `inert`:
        case `allowFullScreen`:
        case `async`:
        case `autoPlay`:
        case `controls`:
        case `default`:
        case `defer`:
        case `disabled`:
        case `disablePictureInPicture`:
        case `disableRemotePlayback`:
        case `formNoValidate`:
        case `hidden`:
        case `loop`:
        case `noModule`:
        case `noValidate`:
        case `open`:
        case `playsInline`:
        case `readOnly`:
        case `required`:
        case `reversed`:
        case `scoped`:
        case `seamless`:
        case `itemScope`:
          r && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, ``)
            : e.removeAttribute(n);
          break;
        case `capture`:
        case `download`:
          !0 === r
            ? e.setAttribute(n, ``)
            : !1 !== r &&
                r != null &&
                typeof r != `function` &&
                typeof r != `symbol`
              ? e.setAttribute(n, r)
              : e.removeAttribute(n);
          break;
        case `cols`:
        case `rows`:
        case `size`:
        case `span`:
          r != null &&
          typeof r != `function` &&
          typeof r != `symbol` &&
          !isNaN(r) &&
          1 <= r
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `rowSpan`:
        case `start`:
          r == null ||
          typeof r == `function` ||
          typeof r == `symbol` ||
          isNaN(r)
            ? e.removeAttribute(n)
            : e.setAttribute(n, r);
          break;
        case `popover`:
          (Q(`beforetoggle`, e), Q(`toggle`, e), Ft(e, `popover`, r));
          break;
        case `xlinkActuate`:
          Lt(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
          break;
        case `xlinkArcrole`:
          Lt(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
          break;
        case `xlinkRole`:
          Lt(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
          break;
        case `xlinkShow`:
          Lt(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
          break;
        case `xlinkTitle`:
          Lt(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
          break;
        case `xlinkType`:
          Lt(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
          break;
        case `xmlBase`:
          Lt(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
          break;
        case `xmlLang`:
          Lt(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
          break;
        case `xmlSpace`:
          Lt(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
          break;
        case `is`:
          Ft(e, `is`, r);
          break;
        case `innerText`:
        case `textContent`:
          break;
        default:
          (!(2 < n.length) ||
            (n[0] !== `o` && n[0] !== `O`) ||
            (n[1] !== `n` && n[1] !== `N`)) &&
            ((n = rn.get(n) || n), Ft(e, n, r));
      }
    }
    function Nd(e, t, n, r, i, o) {
      switch (n) {
        case `style`:
          tn(e, r, o);
          break;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(a(61));
            if (((n = r.__html), n != null)) {
              if (i.children != null) throw Error(a(60));
              e.innerHTML = n;
            }
          }
          break;
        case `children`:
          typeof r == `string`
            ? Qt(e, r)
            : (typeof r == `number` || typeof r == `bigint`) && Qt(e, `` + r);
          break;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          break;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          break;
        case `onClick`:
          r != null && (e.onclick = sn);
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `innerHTML`:
        case `ref`:
          break;
        case `innerText`:
        case `textContent`:
          break;
        default:
          if (!Ot.hasOwnProperty(n))
            a: {
              if (
                n[0] === `o` &&
                n[1] === `n` &&
                ((i = n.endsWith(`Capture`)),
                (t = n.slice(2, i ? n.length - 7 : void 0)),
                (o = e[mt] || null),
                (o = o == null ? null : o[n]),
                typeof o == `function` && e.removeEventListener(t, o, i),
                typeof r == `function`)
              ) {
                (typeof o != `function` &&
                  o !== null &&
                  (n in e
                    ? (e[n] = null)
                    : e.hasAttribute(n) && e.removeAttribute(n)),
                  e.addEventListener(t, r, i));
                break a;
              }
              n in e
                ? (e[n] = r)
                : !0 === r
                  ? e.setAttribute(n, ``)
                  : Ft(e, n, r);
            }
      }
    }
    function Pd(e, t, n) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `img`:
          (Q(`error`, e), Q(`load`, e));
          var r = !1,
            i = !1,
            o;
          for (o in n)
            if (n.hasOwnProperty(o)) {
              var s = n[o];
              if (s != null)
                switch (o) {
                  case `src`:
                    r = !0;
                    break;
                  case `srcSet`:
                    i = !0;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    throw Error(a(137, t));
                  default:
                    $(e, t, o, s, n, null);
                }
            }
          (i && $(e, t, `srcSet`, n.srcSet, n, null),
            r && $(e, t, `src`, n.src, n, null));
          return;
        case `input`:
          Q(`invalid`, e);
          var c = (o = s = i = null),
            l = null,
            u = null;
          for (r in n)
            if (n.hasOwnProperty(r)) {
              var d = n[r];
              if (d != null)
                switch (r) {
                  case `name`:
                    i = d;
                    break;
                  case `type`:
                    s = d;
                    break;
                  case `checked`:
                    l = d;
                    break;
                  case `defaultChecked`:
                    u = d;
                    break;
                  case `value`:
                    o = d;
                    break;
                  case `defaultValue`:
                    c = d;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    if (d != null) throw Error(a(137, t));
                    break;
                  default:
                    $(e, t, r, d, n, null);
                }
            }
          qt(e, o, c, l, u, s, i, !1);
          return;
        case `select`:
          for (i in (Q(`invalid`, e), (r = s = o = null), n))
            if (n.hasOwnProperty(i) && ((c = n[i]), c != null))
              switch (i) {
                case `value`:
                  o = c;
                  break;
                case `defaultValue`:
                  s = c;
                  break;
                case `multiple`:
                  r = c;
                default:
                  $(e, t, i, c, n, null);
              }
          ((t = o),
            (n = s),
            (e.multiple = !!r),
            t == null ? n != null && Yt(e, !!r, n, !0) : Yt(e, !!r, t, !1));
          return;
        case `textarea`:
          for (s in (Q(`invalid`, e), (o = i = r = null), n))
            if (n.hasOwnProperty(s) && ((c = n[s]), c != null))
              switch (s) {
                case `value`:
                  r = c;
                  break;
                case `defaultValue`:
                  i = c;
                  break;
                case `children`:
                  o = c;
                  break;
                case `dangerouslySetInnerHTML`:
                  if (c != null) throw Error(a(91));
                  break;
                default:
                  $(e, t, s, c, n, null);
              }
          Zt(e, r, i, o);
          return;
        case `option`:
          for (l in n)
            if (n.hasOwnProperty(l) && ((r = n[l]), r != null))
              switch (l) {
                case `selected`:
                  e.selected =
                    r && typeof r != `function` && typeof r != `symbol`;
                  break;
                default:
                  $(e, t, l, r, n, null);
              }
          return;
        case `dialog`:
          (Q(`beforetoggle`, e), Q(`toggle`, e), Q(`cancel`, e), Q(`close`, e));
          break;
        case `iframe`:
        case `object`:
          Q(`load`, e);
          break;
        case `video`:
        case `audio`:
          for (r = 0; r < _d.length; r++) Q(_d[r], e);
          break;
        case `image`:
          (Q(`error`, e), Q(`load`, e));
          break;
        case `details`:
          Q(`toggle`, e);
          break;
        case `embed`:
        case `source`:
        case `link`:
          (Q(`error`, e), Q(`load`, e));
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (u in n)
            if (n.hasOwnProperty(u) && ((r = n[u]), r != null))
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  throw Error(a(137, t));
                default:
                  $(e, t, u, r, n, null);
              }
          return;
        default:
          if (nn(t)) {
            for (d in n)
              n.hasOwnProperty(d) &&
                ((r = n[d]), r !== void 0 && Nd(e, t, d, r, n, void 0));
            return;
          }
      }
      for (c in n)
        n.hasOwnProperty(c) &&
          ((r = n[c]), r != null && $(e, t, c, r, n, null));
    }
    function Fd(e, t, n, r) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `input`:
          var i = null,
            o = null,
            s = null,
            c = null,
            l = null,
            u = null,
            d = null;
          for (m in n) {
            var f = n[m];
            if (n.hasOwnProperty(m) && f != null)
              switch (m) {
                case `checked`:
                  break;
                case `value`:
                  break;
                case `defaultValue`:
                  l = f;
                default:
                  r.hasOwnProperty(m) || $(e, t, m, null, r, f);
              }
          }
          for (var p in r) {
            var m = r[p];
            if (((f = n[p]), r.hasOwnProperty(p) && (m != null || f != null)))
              switch (p) {
                case `type`:
                  o = m;
                  break;
                case `name`:
                  i = m;
                  break;
                case `checked`:
                  u = m;
                  break;
                case `defaultChecked`:
                  d = m;
                  break;
                case `value`:
                  s = m;
                  break;
                case `defaultValue`:
                  c = m;
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (m != null) throw Error(a(137, t));
                  break;
                default:
                  m !== f && $(e, t, p, m, r, f);
              }
          }
          Kt(e, s, c, l, u, d, o, i);
          return;
        case `select`:
          for (o in ((m = s = c = p = null), n))
            if (((l = n[o]), n.hasOwnProperty(o) && l != null))
              switch (o) {
                case `value`:
                  break;
                case `multiple`:
                  m = l;
                default:
                  r.hasOwnProperty(o) || $(e, t, o, null, r, l);
              }
          for (i in r)
            if (
              ((o = r[i]),
              (l = n[i]),
              r.hasOwnProperty(i) && (o != null || l != null))
            )
              switch (i) {
                case `value`:
                  p = o;
                  break;
                case `defaultValue`:
                  c = o;
                  break;
                case `multiple`:
                  s = o;
                default:
                  o !== l && $(e, t, i, o, r, l);
              }
          ((t = c),
            (n = s),
            (r = m),
            p == null
              ? !!r != !!n &&
                (t == null ? Yt(e, !!n, n ? [] : ``, !1) : Yt(e, !!n, t, !0))
              : Yt(e, !!n, p, !1));
          return;
        case `textarea`:
          for (c in ((m = p = null), n))
            if (
              ((i = n[c]),
              n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c))
            )
              switch (c) {
                case `value`:
                  break;
                case `children`:
                  break;
                default:
                  $(e, t, c, null, r, i);
              }
          for (s in r)
            if (
              ((i = r[s]),
              (o = n[s]),
              r.hasOwnProperty(s) && (i != null || o != null))
            )
              switch (s) {
                case `value`:
                  p = i;
                  break;
                case `defaultValue`:
                  m = i;
                  break;
                case `children`:
                  break;
                case `dangerouslySetInnerHTML`:
                  if (i != null) throw Error(a(91));
                  break;
                default:
                  i !== o && $(e, t, s, i, r, o);
              }
          Xt(e, p, m);
          return;
        case `option`:
          for (var h in n)
            if (
              ((p = n[h]),
              n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h))
            )
              switch (h) {
                case `selected`:
                  e.selected = !1;
                  break;
                default:
                  $(e, t, h, null, r, p);
              }
          for (l in r)
            if (
              ((p = r[l]),
              (m = n[l]),
              r.hasOwnProperty(l) && p !== m && (p != null || m != null))
            )
              switch (l) {
                case `selected`:
                  e.selected =
                    p && typeof p != `function` && typeof p != `symbol`;
                  break;
                default:
                  $(e, t, l, p, r, m);
              }
          return;
        case `img`:
        case `link`:
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `embed`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `source`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (var g in n)
            ((p = n[g]),
              n.hasOwnProperty(g) &&
                p != null &&
                !r.hasOwnProperty(g) &&
                $(e, t, g, null, r, p));
          for (u in r)
            if (
              ((p = r[u]),
              (m = n[u]),
              r.hasOwnProperty(u) && p !== m && (p != null || m != null))
            )
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (p != null) throw Error(a(137, t));
                  break;
                default:
                  $(e, t, u, p, r, m);
              }
          return;
        default:
          if (nn(t)) {
            for (var _ in n)
              ((p = n[_]),
                n.hasOwnProperty(_) &&
                  p !== void 0 &&
                  !r.hasOwnProperty(_) &&
                  Nd(e, t, _, void 0, r, p));
            for (d in r)
              ((p = r[d]),
                (m = n[d]),
                !r.hasOwnProperty(d) ||
                  p === m ||
                  (p === void 0 && m === void 0) ||
                  Nd(e, t, d, p, r, m));
            return;
          }
      }
      for (var v in n)
        ((p = n[v]),
          n.hasOwnProperty(v) &&
            p != null &&
            !r.hasOwnProperty(v) &&
            $(e, t, v, null, r, p));
      for (f in r)
        ((p = r[f]),
          (m = n[f]),
          !r.hasOwnProperty(f) ||
            p === m ||
            (p == null && m == null) ||
            $(e, t, f, p, r, m));
    }
    function Id(e) {
      switch (e) {
        case `css`:
        case `script`:
        case `font`:
        case `img`:
        case `image`:
        case `input`:
        case `link`:
          return !0;
        default:
          return !1;
      }
    }
    function Ld() {
      if (typeof performance.getEntriesByType == `function`) {
        for (
          var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0;
          r < n.length;
          r++
        ) {
          var i = n[r],
            a = i.transferSize,
            o = i.initiatorType,
            s = i.duration;
          if (a && s && Id(o)) {
            for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
              var c = n[r],
                l = c.startTime;
              if (l > s) break;
              var u = c.transferSize,
                d = c.initiatorType;
              u &&
                Id(d) &&
                ((c = c.responseEnd),
                (o += u * (c < s ? 1 : (s - l) / (c - l))));
            }
            if ((--r, (t += (8 * (a + o)) / (i.duration / 1e3)), e++, 10 < e))
              break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection &&
        ((e = navigator.connection.downlink), typeof e == `number`)
        ? e
        : 5;
    }
    var Rd = null,
      zd = null;
    function Bd(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Vd(e) {
      switch (e) {
        case `http://www.w3.org/2000/svg`:
          return 1;
        case `http://www.w3.org/1998/Math/MathML`:
          return 2;
        default:
          return 0;
      }
    }
    function Hd(e, t) {
      if (e === 0)
        switch (t) {
          case `svg`:
            return 1;
          case `math`:
            return 2;
          default:
            return 0;
        }
      return e === 1 && t === `foreignObject` ? 0 : e;
    }
    function Ud(e, t) {
      return (
        e === `textarea` ||
        e === `noscript` ||
        typeof t.children == `string` ||
        typeof t.children == `number` ||
        typeof t.children == `bigint` ||
        (typeof t.dangerouslySetInnerHTML == `object` &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Wd = null;
    function Gd() {
      var e = window.event;
      return e && e.type === `popstate`
        ? e !== Wd && ((Wd = e), !0)
        : ((Wd = null), !1);
    }
    var Kd = typeof setTimeout == `function` ? setTimeout : void 0,
      qd = typeof clearTimeout == `function` ? clearTimeout : void 0,
      Jd = typeof Promise == `function` ? Promise : void 0,
      Yd =
        typeof queueMicrotask == `function`
          ? queueMicrotask
          : Jd === void 0
            ? Kd
            : function (e) {
                return Jd.resolve(null).then(e).catch(Xd);
              };
    function Xd(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function Zd(e) {
      return e === `head`;
    }
    function Qd(e, t) {
      var n = t,
        r = 0;
      do {
        var i = n.nextSibling;
        if ((e.removeChild(n), i && i.nodeType === 8))
          if (((n = i.data), n === `/$` || n === `/&`)) {
            if (r === 0) {
              (e.removeChild(i), Np(t));
              return;
            }
            r--;
          } else if (
            n === `$` ||
            n === `$?` ||
            n === `$~` ||
            n === `$!` ||
            n === `&`
          )
            r++;
          else if (n === `html`) pf(e.ownerDocument.documentElement);
          else if (n === `head`) {
            ((n = e.ownerDocument.head), pf(n));
            for (var a = n.firstChild; a; ) {
              var o = a.nextSibling,
                s = a.nodeName;
              (a[bt] ||
                s === `SCRIPT` ||
                s === `STYLE` ||
                (s === `LINK` && a.rel.toLowerCase() === `stylesheet`) ||
                n.removeChild(a),
                (a = o));
            }
          } else n === `body` && pf(e.ownerDocument.body);
        n = i;
      } while (n);
      Np(t);
    }
    function $d(e, t) {
      var n = e;
      e = 0;
      do {
        var r = n.nextSibling;
        if (
          (n.nodeType === 1
            ? t
              ? ((n._stashedDisplay = n.style.display),
                (n.style.display = `none`))
              : ((n.style.display = n._stashedDisplay || ``),
                n.getAttribute(`style`) === `` && n.removeAttribute(`style`))
            : n.nodeType === 3 &&
              (t
                ? ((n._stashedText = n.nodeValue), (n.nodeValue = ``))
                : (n.nodeValue = n._stashedText || ``)),
          r && r.nodeType === 8)
        )
          if (((n = r.data), n === `/$`)) {
            if (e === 0) break;
            e--;
          } else (n !== `$` && n !== `$?` && n !== `$~` && n !== `$!`) || e++;
        n = r;
      } while (n);
    }
    function ef(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var n = t;
        switch (((t = t.nextSibling), n.nodeName)) {
          case `HTML`:
          case `HEAD`:
          case `BODY`:
            (ef(n), xt(n));
            continue;
          case `SCRIPT`:
          case `STYLE`:
            continue;
          case `LINK`:
            if (n.rel.toLowerCase() === `stylesheet`) continue;
        }
        e.removeChild(n);
      }
    }
    function tf(e, t, n, r) {
      for (; e.nodeType === 1; ) {
        var i = n;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break;
        } else if (!r)
          if (t === `input` && e.type === `hidden`) {
            var a = i.name == null ? null : `` + i.name;
            if (i.type === `hidden` && e.getAttribute(`name`) === a) return e;
          } else return e;
        else if (!e[bt])
          switch (t) {
            case `meta`:
              if (!e.hasAttribute(`itemprop`)) break;
              return e;
            case `link`:
              if (
                ((a = e.getAttribute(`rel`)),
                (a === `stylesheet` && e.hasAttribute(`data-precedence`)) ||
                  a !== i.rel ||
                  e.getAttribute(`href`) !==
                    (i.href == null || i.href === `` ? null : i.href) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin) ||
                  e.getAttribute(`title`) !==
                    (i.title == null ? null : i.title))
              )
                break;
              return e;
            case `style`:
              if (e.hasAttribute(`data-precedence`)) break;
              return e;
            case `script`:
              if (
                ((a = e.getAttribute(`src`)),
                (a !== (i.src == null ? null : i.src) ||
                  e.getAttribute(`type`) !== (i.type == null ? null : i.type) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin)) &&
                  a &&
                  e.hasAttribute(`async`) &&
                  !e.hasAttribute(`itemprop`))
              )
                break;
              return e;
            default:
              return e;
          }
        if (((e = cf(e.nextSibling)), e === null)) break;
      }
      return null;
    }
    function nf(e, t, n) {
      if (t === ``) return null;
      for (; e.nodeType !== 3; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !n) ||
          ((e = cf(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function rf(e, t) {
      for (; e.nodeType !== 8; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !t) ||
          ((e = cf(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function af(e) {
      return e.data === `$?` || e.data === `$~`;
    }
    function of(e) {
      return (
        e.data === `$!` ||
        (e.data === `$?` && e.ownerDocument.readyState !== `loading`)
      );
    }
    function sf(e, t) {
      var n = e.ownerDocument;
      if (e.data === `$~`) e._reactRetry = t;
      else if (e.data !== `$?` || n.readyState !== `loading`) t();
      else {
        var r = function () {
          (t(), n.removeEventListener(`DOMContentLoaded`, r));
        };
        (n.addEventListener(`DOMContentLoaded`, r), (e._reactRetry = r));
      }
    }
    function cf(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = e.data),
            t === `$` ||
              t === `$!` ||
              t === `$?` ||
              t === `$~` ||
              t === `&` ||
              t === `F!` ||
              t === `F`)
          )
            break;
          if (t === `/$` || t === `/&`) return null;
        }
      }
      return e;
    }
    var lf = null;
    function uf(e) {
      e = e.nextSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `/$` || n === `/&`) {
            if (t === 0) return cf(e.nextSibling);
            t--;
          } else
            (n !== `$` &&
              n !== `$!` &&
              n !== `$?` &&
              n !== `$~` &&
              n !== `&`) ||
              t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function df(e) {
      e = e.previousSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (
            n === `$` ||
            n === `$!` ||
            n === `$?` ||
            n === `$~` ||
            n === `&`
          ) {
            if (t === 0) return e;
            t--;
          } else (n !== `/$` && n !== `/&`) || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function ff(e, t, n) {
      switch (((t = Bd(n)), e)) {
        case `html`:
          if (((e = t.documentElement), !e)) throw Error(a(452));
          return e;
        case `head`:
          if (((e = t.head), !e)) throw Error(a(453));
          return e;
        case `body`:
          if (((e = t.body), !e)) throw Error(a(454));
          return e;
        default:
          throw Error(a(451));
      }
    }
    function pf(e) {
      for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
      xt(e);
    }
    var mf = new Map(),
      hf = new Set();
    function gf(e) {
      return typeof e.getRootNode == `function`
        ? e.getRootNode()
        : e.nodeType === 9
          ? e
          : e.ownerDocument;
    }
    var _f = D.d;
    D.d = { f: vf, r: yf, D: Sf, C: Cf, L: wf, m: Tf, X: Df, S: Ef, M: Of };
    function vf() {
      var e = _f.f(),
        t = bu();
      return e || t;
    }
    function yf(e) {
      var t = Ct(e);
      t !== null && t.tag === 5 && t.type === `form` ? Es(t) : _f.r(e);
    }
    var bf = typeof document > `u` ? null : document;
    function xf(e, t, n) {
      var r = bf;
      if (r && typeof t == `string` && t) {
        var i = Gt(t);
        ((i = `link[rel="` + e + `"][href="` + i + `"]`),
          typeof n == `string` && (i += `[crossorigin="` + n + `"]`),
          hf.has(i) ||
            (hf.add(i),
            (e = { rel: e, crossOrigin: n, href: t }),
            r.querySelector(i) === null &&
              ((t = r.createElement(`link`)),
              Pd(t, `link`, e),
              Et(t),
              r.head.appendChild(t))));
      }
    }
    function Sf(e) {
      (_f.D(e), xf(`dns-prefetch`, e, null));
    }
    function Cf(e, t) {
      (_f.C(e, t), xf(`preconnect`, e, t));
    }
    function wf(e, t, n) {
      _f.L(e, t, n);
      var r = bf;
      if (r && e && t) {
        var i = `link[rel="preload"][as="` + Gt(t) + `"]`;
        t === `image` && n && n.imageSrcSet
          ? ((i += `[imagesrcset="` + Gt(n.imageSrcSet) + `"]`),
            typeof n.imageSizes == `string` &&
              (i += `[imagesizes="` + Gt(n.imageSizes) + `"]`))
          : (i += `[href="` + Gt(e) + `"]`);
        var a = i;
        switch (t) {
          case `style`:
            a = Af(e);
            break;
          case `script`:
            a = Pf(e);
        }
        mf.has(a) ||
          ((e = p(
            {
              rel: `preload`,
              href: t === `image` && n && n.imageSrcSet ? void 0 : e,
              as: t,
            },
            n,
          )),
          mf.set(a, e),
          r.querySelector(i) !== null ||
            (t === `style` && r.querySelector(jf(a))) ||
            (t === `script` && r.querySelector(Ff(a))) ||
            ((t = r.createElement(`link`)),
            Pd(t, `link`, e),
            Et(t),
            r.head.appendChild(t)));
      }
    }
    function Tf(e, t) {
      _f.m(e, t);
      var n = bf;
      if (n && e) {
        var r = t && typeof t.as == `string` ? t.as : `script`,
          i =
            `link[rel="modulepreload"][as="` +
            Gt(r) +
            `"][href="` +
            Gt(e) +
            `"]`,
          a = i;
        switch (r) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            a = Pf(e);
        }
        if (
          !mf.has(a) &&
          ((e = p({ rel: `modulepreload`, href: e }, t)),
          mf.set(a, e),
          n.querySelector(i) === null)
        ) {
          switch (r) {
            case `audioworklet`:
            case `paintworklet`:
            case `serviceworker`:
            case `sharedworker`:
            case `worker`:
            case `script`:
              if (n.querySelector(Ff(a))) return;
          }
          ((r = n.createElement(`link`)),
            Pd(r, `link`, e),
            Et(r),
            n.head.appendChild(r));
        }
      }
    }
    function Ef(e, t, n) {
      _f.S(e, t, n);
      var r = bf;
      if (r && e) {
        var i = Tt(r).hoistableStyles,
          a = Af(e);
        t ||= `default`;
        var o = i.get(a);
        if (!o) {
          var s = { loading: 0, preload: null };
          if ((o = r.querySelector(jf(a)))) s.loading = 5;
          else {
            ((e = p({ rel: `stylesheet`, href: e, "data-precedence": t }, n)),
              (n = mf.get(a)) && Rf(e, n));
            var c = (o = r.createElement(`link`));
            (Et(c),
              Pd(c, `link`, e),
              (c._p = new Promise(function (e, t) {
                ((c.onload = e), (c.onerror = t));
              })),
              c.addEventListener(`load`, function () {
                s.loading |= 1;
              }),
              c.addEventListener(`error`, function () {
                s.loading |= 2;
              }),
              (s.loading |= 4),
              Lf(o, t, r));
          }
          ((o = { type: `stylesheet`, instance: o, count: 1, state: s }),
            i.set(a, o));
        }
      }
    }
    function Df(e, t) {
      _f.X(e, t);
      var n = bf;
      if (n && e) {
        var r = Tt(n).hoistableScripts,
          i = Pf(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(Ff(i))),
          a ||
            ((e = p({ src: e, async: !0 }, t)),
            (t = mf.get(i)) && zf(e, t),
            (a = n.createElement(`script`)),
            Et(a),
            Pd(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Of(e, t) {
      _f.M(e, t);
      var n = bf;
      if (n && e) {
        var r = Tt(n).hoistableScripts,
          i = Pf(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(Ff(i))),
          a ||
            ((e = p({ src: e, async: !0, type: `module` }, t)),
            (t = mf.get(i)) && zf(e, t),
            (a = n.createElement(`script`)),
            Et(a),
            Pd(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function kf(e, t, n, r) {
      var i = (i = pe.current) ? gf(i) : null;
      if (!i) throw Error(a(446));
      switch (e) {
        case `meta`:
        case `title`:
          return null;
        case `style`:
          return typeof n.precedence == `string` && typeof n.href == `string`
            ? ((t = Af(n.href)),
              (n = Tt(i).hoistableStyles),
              (r = n.get(t)),
              r ||
                ((r = { type: `style`, instance: null, count: 0, state: null }),
                n.set(t, r)),
              r)
            : { type: `void`, instance: null, count: 0, state: null };
        case `link`:
          if (
            n.rel === `stylesheet` &&
            typeof n.href == `string` &&
            typeof n.precedence == `string`
          ) {
            e = Af(n.href);
            var o = Tt(i).hoistableStyles,
              s = o.get(e);
            if (
              (s ||
                ((i = i.ownerDocument || i),
                (s = {
                  type: `stylesheet`,
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                o.set(e, s),
                (o = i.querySelector(jf(e))) &&
                  !o._p &&
                  ((s.instance = o), (s.state.loading = 5)),
                mf.has(e) ||
                  ((n = {
                    rel: `preload`,
                    as: `style`,
                    href: n.href,
                    crossOrigin: n.crossOrigin,
                    integrity: n.integrity,
                    media: n.media,
                    hrefLang: n.hrefLang,
                    referrerPolicy: n.referrerPolicy,
                  }),
                  mf.set(e, n),
                  o || Nf(i, e, n, s.state))),
              t && r === null)
            )
              throw Error(a(528, ``));
            return s;
          }
          if (t && r !== null) throw Error(a(529, ``));
          return null;
        case `script`:
          return (
            (t = n.async),
            (n = n.src),
            typeof n == `string` &&
            t &&
            typeof t != `function` &&
            typeof t != `symbol`
              ? ((t = Pf(n)),
                (n = Tt(i).hoistableScripts),
                (r = n.get(t)),
                r ||
                  ((r = {
                    type: `script`,
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  n.set(t, r)),
                r)
              : { type: `void`, instance: null, count: 0, state: null }
          );
        default:
          throw Error(a(444, e));
      }
    }
    function Af(e) {
      return `href="` + Gt(e) + `"`;
    }
    function jf(e) {
      return `link[rel="stylesheet"][` + e + `]`;
    }
    function Mf(e) {
      return p({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function Nf(e, t, n, r) {
      e.querySelector(`link[rel="preload"][as="style"][` + t + `]`)
        ? (r.loading = 1)
        : ((t = e.createElement(`link`)),
          (r.preload = t),
          t.addEventListener(`load`, function () {
            return (r.loading |= 1);
          }),
          t.addEventListener(`error`, function () {
            return (r.loading |= 2);
          }),
          Pd(t, `link`, n),
          Et(t),
          e.head.appendChild(t));
    }
    function Pf(e) {
      return `[src="` + Gt(e) + `"]`;
    }
    function Ff(e) {
      return `script[async]` + e;
    }
    function If(e, t, n) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case `style`:
            var r = e.querySelector(`style[data-href~="` + Gt(n.href) + `"]`);
            if (r) return ((t.instance = r), Et(r), r);
            var i = p({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null,
            });
            return (
              (r = (e.ownerDocument || e).createElement(`style`)),
              Et(r),
              Pd(r, `style`, i),
              Lf(r, n.precedence, e),
              (t.instance = r)
            );
          case `stylesheet`:
            i = Af(n.href);
            var o = e.querySelector(jf(i));
            if (o) return ((t.state.loading |= 4), (t.instance = o), Et(o), o);
            ((r = Mf(n)),
              (i = mf.get(i)) && Rf(r, i),
              (o = (e.ownerDocument || e).createElement(`link`)),
              Et(o));
            var s = o;
            return (
              (s._p = new Promise(function (e, t) {
                ((s.onload = e), (s.onerror = t));
              })),
              Pd(o, `link`, r),
              (t.state.loading |= 4),
              Lf(o, n.precedence, e),
              (t.instance = o)
            );
          case `script`:
            return (
              (o = Pf(n.src)),
              (i = e.querySelector(Ff(o)))
                ? ((t.instance = i), Et(i), i)
                : ((r = n),
                  (i = mf.get(o)) && ((r = p({}, n)), zf(r, i)),
                  (e = e.ownerDocument || e),
                  (i = e.createElement(`script`)),
                  Et(i),
                  Pd(i, `link`, r),
                  e.head.appendChild(i),
                  (t.instance = i))
            );
          case `void`:
            return null;
          default:
            throw Error(a(443, t.type));
        }
      else
        t.type === `stylesheet` &&
          !(t.state.loading & 4) &&
          ((r = t.instance), (t.state.loading |= 4), Lf(r, n.precedence, e));
      return t.instance;
    }
    function Lf(e, t, n) {
      for (
        var r = n.querySelectorAll(
            `link[rel="stylesheet"][data-precedence],style[data-precedence]`,
          ),
          i = r.length ? r[r.length - 1] : null,
          a = i,
          o = 0;
        o < r.length;
        o++
      ) {
        var s = r[o];
        if (s.dataset.precedence === t) a = s;
        else if (a !== i) break;
      }
      a
        ? a.parentNode.insertBefore(e, a.nextSibling)
        : ((t = n.nodeType === 9 ? n.head : n),
          t.insertBefore(e, t.firstChild));
    }
    function Rf(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.title ??= t.title));
    }
    function zf(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.integrity ??= t.integrity));
    }
    var Bf = null;
    function Vf(e, t, n) {
      if (Bf === null) {
        var r = new Map(),
          i = (Bf = new Map());
        i.set(n, r);
      } else ((i = Bf), (r = i.get(n)), r || ((r = new Map()), i.set(n, r)));
      if (r.has(e)) return r;
      for (
        r.set(e, null), n = n.getElementsByTagName(e), i = 0;
        i < n.length;
        i++
      ) {
        var a = n[i];
        if (
          !(
            a[bt] ||
            a[pt] ||
            (e === `link` && a.getAttribute(`rel`) === `stylesheet`)
          ) &&
          a.namespaceURI !== `http://www.w3.org/2000/svg`
        ) {
          var o = a.getAttribute(t) || ``;
          o = e + o;
          var s = r.get(o);
          s ? s.push(a) : r.set(o, [a]);
        }
      }
      return r;
    }
    function Hf(e, t, n) {
      ((e = e.ownerDocument || e),
        e.head.insertBefore(
          n,
          t === `title` ? e.querySelector(`head > title`) : null,
        ));
    }
    function Uf(e, t, n) {
      if (n === 1 || t.itemProp != null) return !1;
      switch (e) {
        case `meta`:
        case `title`:
          return !0;
        case `style`:
          if (
            typeof t.precedence != `string` ||
            typeof t.href != `string` ||
            t.href === ``
          )
            break;
          return !0;
        case `link`:
          if (
            typeof t.rel != `string` ||
            typeof t.href != `string` ||
            t.href === `` ||
            t.onLoad ||
            t.onError
          )
            break;
          switch (t.rel) {
            case `stylesheet`:
              return (
                (e = t.disabled),
                typeof t.precedence == `string` && e == null
              );
            default:
              return !0;
          }
        case `script`:
          if (
            t.async &&
            typeof t.async != `function` &&
            typeof t.async != `symbol` &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == `string`
          )
            return !0;
      }
      return !1;
    }
    function Wf(e) {
      return !(e.type === `stylesheet` && !(e.state.loading & 3));
    }
    function Gf(e, t, n, r) {
      if (
        n.type === `stylesheet` &&
        (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) &&
        !(n.state.loading & 4)
      ) {
        if (n.instance === null) {
          var i = Af(r.href),
            a = t.querySelector(jf(i));
          if (a) {
            ((t = a._p),
              typeof t == `object` &&
                t &&
                typeof t.then == `function` &&
                (e.count++, (e = Jf.bind(e)), t.then(e, e)),
              (n.state.loading |= 4),
              (n.instance = a),
              Et(a));
            return;
          }
          ((a = t.ownerDocument || t),
            (r = Mf(r)),
            (i = mf.get(i)) && Rf(r, i),
            (a = a.createElement(`link`)),
            Et(a));
          var o = a;
          ((o._p = new Promise(function (e, t) {
            ((o.onload = e), (o.onerror = t));
          })),
            Pd(a, `link`, r),
            (n.instance = a));
        }
        (e.stylesheets === null && (e.stylesheets = new Map()),
          e.stylesheets.set(n, t),
          (t = n.state.preload) &&
            !(n.state.loading & 3) &&
            (e.count++,
            (n = Jf.bind(e)),
            t.addEventListener(`load`, n),
            t.addEventListener(`error`, n)));
      }
    }
    var Kf = 0;
    function qf(e, t) {
      return (
        e.stylesheets && e.count === 0 && Xf(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount
          ? function (n) {
              var r = setTimeout(function () {
                if ((e.stylesheets && Xf(e, e.stylesheets), e.unsuspend)) {
                  var t = e.unsuspend;
                  ((e.unsuspend = null), t());
                }
              }, 6e4 + t);
              0 < e.imgBytes && Kf === 0 && (Kf = 62500 * Ld());
              var i = setTimeout(
                function () {
                  if (
                    ((e.waitingForImages = !1),
                    e.count === 0 &&
                      (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend))
                  ) {
                    var t = e.unsuspend;
                    ((e.unsuspend = null), t());
                  }
                },
                (e.imgBytes > Kf ? 50 : 800) + t,
              );
              return (
                (e.unsuspend = n),
                function () {
                  ((e.unsuspend = null), clearTimeout(r), clearTimeout(i));
                }
              );
            }
          : null
      );
    }
    function Jf() {
      if (
        (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
      ) {
        if (this.stylesheets) Xf(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          ((this.unsuspend = null), e());
        }
      }
    }
    var Yf = null;
    function Xf(e, t) {
      ((e.stylesheets = null),
        e.unsuspend !== null &&
          (e.count++,
          (Yf = new Map()),
          t.forEach(Zf, e),
          (Yf = null),
          Jf.call(e)));
    }
    function Zf(e, t) {
      if (!(t.state.loading & 4)) {
        var n = Yf.get(e);
        if (n) var r = n.get(null);
        else {
          ((n = new Map()), Yf.set(e, n));
          for (
            var i = e.querySelectorAll(
                `link[data-precedence],style[data-precedence]`,
              ),
              a = 0;
            a < i.length;
            a++
          ) {
            var o = i[a];
            (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) &&
              (n.set(o.dataset.precedence, o), (r = o));
          }
          r && n.set(null, r);
        }
        ((i = t.instance),
          (o = i.getAttribute(`data-precedence`)),
          (a = n.get(o) || r),
          a === r && n.set(null, i),
          n.set(o, i),
          this.count++,
          (r = Jf.bind(this)),
          i.addEventListener(`load`, r),
          i.addEventListener(`error`, r),
          a
            ? a.parentNode.insertBefore(i, a.nextSibling)
            : ((e = e.nodeType === 9 ? e.head : e),
              e.insertBefore(i, e.firstChild)),
          (t.state.loading |= 4));
      }
    }
    var Qf = {
      $$typeof: x,
      Provider: null,
      Consumer: null,
      _currentValue: O,
      _currentValue2: O,
      _threadCount: 0,
    };
    function $f(e, t, n, r, i, a, o, s, c) {
      ((this.tag = 1),
        (this.containerInfo = e),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = nt(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = nt(0)),
        (this.hiddenUpdates = nt(null)),
        (this.identifierPrefix = r),
        (this.onUncaughtError = i),
        (this.onCaughtError = a),
        (this.onRecoverableError = o),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = c),
        (this.incompleteTransitions = new Map()));
    }
    function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
      return (
        (e = new $f(e, t, n, o, c, l, u, d, s)),
        (t = 1),
        !0 === a && (t |= 24),
        (a = fi(3, null, null, t)),
        (e.current = a),
        (a.stateNode = e),
        (t = da()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (a.memoizedState = { element: r, isDehydrated: n, cache: t }),
        Wa(a),
        e
      );
    }
    function tp(e) {
      return e ? ((e = ui), e) : ui;
    }
    function np(e, t, n, r, i, a) {
      ((i = tp(i)),
        r.context === null ? (r.context = i) : (r.pendingContext = i),
        (r = Ka(t)),
        (r.payload = { element: n }),
        (a = a === void 0 ? null : a),
        a !== null && (r.callback = a),
        (n = qa(e, r, t)),
        n !== null && (hu(n, e, t), Ja(n, e, t)));
    }
    function rp(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
      }
    }
    function ip(e, t) {
      (rp(e, t), (e = e.alternate) && rp(e, t));
    }
    function ap(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = si(e, 67108864);
        (t !== null && hu(t, e, 67108864), ip(e, 67108864));
      }
    }
    function op(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = pu();
        t = ct(t);
        var n = si(e, t);
        (n !== null && hu(n, e, t), ip(e, t));
      }
    }
    var sp = !0;
    function cp(e, t, n, r) {
      var i = E.T;
      E.T = null;
      var a = D.p;
      try {
        ((D.p = 2), up(e, t, n, r));
      } finally {
        ((D.p = a), (E.T = i));
      }
    }
    function lp(e, t, n, r) {
      var i = E.T;
      E.T = null;
      var a = D.p;
      try {
        ((D.p = 8), up(e, t, n, r));
      } finally {
        ((D.p = a), (E.T = i));
      }
    }
    function up(e, t, n, r) {
      if (sp) {
        var i = dp(r);
        if (i === null) (wd(e, t, r, fp, n), Cp(e, r));
        else if (Tp(i, e, t, n, r)) r.stopPropagation();
        else if ((Cp(e, r), t & 4 && -1 < Sp.indexOf(e))) {
          for (; i !== null; ) {
            var a = Ct(i);
            if (a !== null)
              switch (a.tag) {
                case 3:
                  if (
                    ((a = a.stateNode), a.current.memoizedState.isDehydrated)
                  ) {
                    var o = Ze(a.pendingLanes);
                    if (o !== 0) {
                      var s = a;
                      for (s.pendingLanes |= 2, s.entangledLanes |= 2; o; ) {
                        var c = 1 << (31 - He(o));
                        ((s.entanglements[1] |= c), (o &= ~c));
                      }
                      (rd(a), !(K & 6) && ((tu = Ae() + 500), id(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((s = si(a, 2)), s !== null && hu(s, a, 2), bu(), ip(a, 2));
              }
            if (((a = dp(r)), a === null && wd(e, t, r, fp, n), a === i)) break;
            i = a;
          }
          i !== null && r.stopPropagation();
        } else wd(e, t, r, null, n);
      }
    }
    function dp(e) {
      return ((e = ln(e)), pp(e));
    }
    var fp = null;
    function pp(e) {
      if (((fp = null), (e = St(e)), e !== null)) {
        var t = s(e);
        if (t === null) e = null;
        else {
          var n = t.tag;
          if (n === 13) {
            if (((e = c(t)), e !== null)) return e;
            e = null;
          } else if (n === 31) {
            if (((e = l(t)), e !== null)) return e;
            e = null;
          } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return ((fp = e), null);
    }
    function mp(e) {
      switch (e) {
        case `beforetoggle`:
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `resize`:
        case `seeked`:
        case `submit`:
        case `toggle`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`:
          return 2;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `scroll`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`:
          return 8;
        case `message`:
          switch (je()) {
            case Me:
              return 2;
            case Ne:
              return 8;
            case Pe:
            case Fe:
              return 32;
            case Ie:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var hp = !1,
      gp = null,
      _p = null,
      vp = null,
      yp = new Map(),
      bp = new Map(),
      xp = [],
      Sp =
        `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(
          ` `,
        );
    function Cp(e, t) {
      switch (e) {
        case `focusin`:
        case `focusout`:
          gp = null;
          break;
        case `dragenter`:
        case `dragleave`:
          _p = null;
          break;
        case `mouseover`:
        case `mouseout`:
          vp = null;
          break;
        case `pointerover`:
        case `pointerout`:
          yp.delete(t.pointerId);
          break;
        case `gotpointercapture`:
        case `lostpointercapture`:
          bp.delete(t.pointerId);
      }
    }
    function wp(e, t, n, r, i, a) {
      return e === null || e.nativeEvent !== a
        ? ((e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: a,
            targetContainers: [i],
          }),
          t !== null && ((t = Ct(t)), t !== null && ap(t)),
          e)
        : ((e.eventSystemFlags |= r),
          (t = e.targetContainers),
          i !== null && t.indexOf(i) === -1 && t.push(i),
          e);
    }
    function Tp(e, t, n, r, i) {
      switch (t) {
        case `focusin`:
          return ((gp = wp(gp, e, t, n, r, i)), !0);
        case `dragenter`:
          return ((_p = wp(_p, e, t, n, r, i)), !0);
        case `mouseover`:
          return ((vp = wp(vp, e, t, n, r, i)), !0);
        case `pointerover`:
          var a = i.pointerId;
          return (yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0);
        case `gotpointercapture`:
          return (
            (a = i.pointerId),
            bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)),
            !0
          );
      }
      return !1;
    }
    function Ep(e) {
      var t = St(e.target);
      if (t !== null) {
        var n = s(t);
        if (n !== null) {
          if (((t = n.tag), t === 13)) {
            if (((t = c(n)), t !== null)) {
              ((e.blockedOn = t),
                dt(e.priority, function () {
                  op(n);
                }));
              return;
            }
          } else if (t === 31) {
            if (((t = l(n)), t !== null)) {
              ((e.blockedOn = t),
                dt(e.priority, function () {
                  op(n);
                }));
              return;
            }
          } else if (
            t === 3 &&
            n.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Dp(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length; ) {
        var n = dp(e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type, n);
          ((cn = r), n.target.dispatchEvent(r), (cn = null));
        } else return ((t = Ct(n)), t !== null && ap(t), (e.blockedOn = n), !1);
        t.shift();
      }
      return !0;
    }
    function Op(e, t, n) {
      Dp(e) && n.delete(t);
    }
    function kp() {
      ((hp = !1),
        gp !== null && Dp(gp) && (gp = null),
        _p !== null && Dp(_p) && (_p = null),
        vp !== null && Dp(vp) && (vp = null),
        yp.forEach(Op),
        bp.forEach(Op));
    }
    function Ap(e, t) {
      e.blockedOn === t &&
        ((e.blockedOn = null),
        hp ||
          ((hp = !0),
          n.unstable_scheduleCallback(n.unstable_NormalPriority, kp)));
    }
    var jp = null;
    function Mp(e) {
      jp !== e &&
        ((jp = e),
        n.unstable_scheduleCallback(n.unstable_NormalPriority, function () {
          jp === e && (jp = null);
          for (var t = 0; t < e.length; t += 3) {
            var n = e[t],
              r = e[t + 1],
              i = e[t + 2];
            if (typeof r != `function`) {
              if (pp(r || n) === null) continue;
              break;
            }
            var a = Ct(n);
            a !== null &&
              (e.splice(t, 3),
              (t -= 3),
              ws(
                a,
                { pending: !0, data: i, method: n.method, action: r },
                r,
                i,
              ));
          }
        }));
    }
    function Np(e) {
      function t(t) {
        return Ap(t, e);
      }
      (gp !== null && Ap(gp, e),
        _p !== null && Ap(_p, e),
        vp !== null && Ap(vp, e),
        yp.forEach(t),
        bp.forEach(t));
      for (var n = 0; n < xp.length; n++) {
        var r = xp[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
      for (; 0 < xp.length && ((n = xp[0]), n.blockedOn === null); )
        (Ep(n), n.blockedOn === null && xp.shift());
      if (((n = (e.ownerDocument || e).$$reactFormReplay), n != null))
        for (r = 0; r < n.length; r += 3) {
          var i = n[r],
            a = n[r + 1],
            o = i[mt] || null;
          if (typeof a == `function`) o || Mp(n);
          else if (o) {
            var s = null;
            if (a && a.hasAttribute(`formAction`)) {
              if (((i = a), (o = a[mt] || null))) s = o.formAction;
              else if (pp(i) !== null) continue;
            } else s = o.action;
            (typeof s == `function`
              ? (n[r + 1] = s)
              : (n.splice(r, 3), (r -= 3)),
              Mp(n));
          }
        }
    }
    function Pp() {
      function e(e) {
        e.canIntercept &&
          e.info === `react-transition` &&
          e.intercept({
            handler: function () {
              return new Promise(function (e) {
                return (i = e);
              });
            },
            focusReset: `manual`,
            scroll: `manual`,
          });
      }
      function t() {
        (i !== null && (i(), (i = null)), r || setTimeout(n, 20));
      }
      function n() {
        if (!r && !navigation.transition) {
          var e = navigation.currentEntry;
          e &&
            e.url != null &&
            navigation.navigate(e.url, {
              state: e.getState(),
              info: `react-transition`,
              history: `replace`,
            });
        }
      }
      if (typeof navigation == `object`) {
        var r = !1,
          i = null;
        return (
          navigation.addEventListener(`navigate`, e),
          navigation.addEventListener(`navigatesuccess`, t),
          navigation.addEventListener(`navigateerror`, t),
          setTimeout(n, 100),
          function () {
            ((r = !0),
              navigation.removeEventListener(`navigate`, e),
              navigation.removeEventListener(`navigatesuccess`, t),
              navigation.removeEventListener(`navigateerror`, t),
              i !== null && (i(), (i = null)));
          }
        );
      }
    }
    function Fp(e) {
      this._internalRoot = e;
    }
    ((Ip.prototype.render = Fp.prototype.render =
      function (e) {
        var t = this._internalRoot;
        if (t === null) throw Error(a(409));
        var n = t.current;
        np(n, pu(), e, t, null, null);
      }),
      (Ip.prototype.unmount = Fp.prototype.unmount =
        function () {
          var e = this._internalRoot;
          if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            (np(e.current, 2, null, e, null, null), bu(), (t[ht] = null));
          }
        }));
    function Ip(e) {
      this._internalRoot = e;
    }
    Ip.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = ut();
        e = { blockedOn: null, target: e, priority: t };
        for (var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++);
        (xp.splice(n, 0, e), n === 0 && Ep(e));
      }
    };
    var Lp = r.version;
    if (Lp !== `19.2.8`) throw Error(a(527, Lp, `19.2.8`));
    D.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == `function`
          ? Error(a(188))
          : ((e = Object.keys(e).join(`,`)), Error(a(268, e)));
      return (
        (e = d(t)),
        (e = e === null ? null : f(e)),
        (e = e === null ? null : e.stateNode),
        e
      );
    };
    var Rp = {
      bundleType: 0,
      version: `19.2.8`,
      rendererPackageName: `react-dom`,
      currentDispatcherRef: E,
      reconcilerVersion: `19.2.8`,
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
      var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!zp.isDisabled && zp.supportsFiber)
        try {
          ((ze = zp.inject(Rp)), (Be = zp));
        } catch {}
    }
    e.hydrateRoot = function (e, t, n) {
      if (!o(e)) throw Error(a(299));
      var r = !1,
        i = ``,
        s = qs,
        c = Js,
        l = Ys,
        u = null;
      return (
        n != null &&
          (!0 === n.unstable_strictMode && (r = !0),
          n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (s = n.onUncaughtError),
          n.onCaughtError !== void 0 && (c = n.onCaughtError),
          n.onRecoverableError !== void 0 && (l = n.onRecoverableError),
          n.formState !== void 0 && (u = n.formState)),
        (t = ep(e, 1, !0, t, n ?? null, r, i, u, s, c, l, Pp)),
        (t.context = tp(null)),
        (n = t.current),
        (r = pu()),
        (r = ct(r)),
        (i = Ka(r)),
        (i.callback = null),
        qa(n, i, r),
        (n = r),
        (t.current.lanes = n),
        rt(t, n),
        rd(t),
        (e[ht] = t.current),
        Sd(e),
        new Ip(t)
      );
    };
  }),
  Ze = n((e, t) => {
    function n() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = Xe()));
  });
function Qe(e) {
  return e
    .replaceAll(`\0`, `/`)
    .replaceAll(`�`, `/`)
    .replace(/~([~0r])/g, (e, t) => (t === `0` ? `\0` : t === `r` ? `�` : t));
}
function $e(e) {
  let t = new Map(),
    n,
    r;
  return {
    get(e) {
      let n = t.get(e);
      if (n) return ((n.visited = !0), n.value);
    },
    set(i, a) {
      let o = t.get(i);
      if (o) {
        o.value = a;
        return;
      }
      if (t.size >= e) {
        let e = n?.next().value;
        for (; !e || e.visited; )
          (e ? (e.visited = !1) : (n = t.values()), (e = n.next().value));
        (e === r && (n = void 0), t.delete(e.key));
      }
      let s = { key: i, value: a, visited: !1 };
      ((r = s), t.set(i, s));
    },
    clear() {
      (t.clear(), (n = void 0), (r = void 0));
    },
  };
}
var et = 4,
  tt = 5;
function nt(e) {
  let t = e.names;
  if (t) return t;
  let n = [];
  for (let t of e) typeof t != `string` && n.push(t[1]);
  return (e.names = n);
}
function rt(e, t, n) {
  let r = e.substring(t, n);
  if (r.charCodeAt(0) === 36)
    return r.length === 1
      ? [2, `_splat`, ``, void 0]
      : [1, r.substring(1), ``, ``];
  let i = r.indexOf(`{`);
  if (i >= 0) {
    let a = r.indexOf(`}`, i),
      o = r.charCodeAt(i + 1) === 45,
      s = i + (o ? 3 : 2);
    if (a >= 0 && r.charCodeAt(s - 1) === 36 && (!o || s < a)) {
      let c = r.substring(s, a);
      return [
        o ? 3 : c ? 1 : 2,
        c || `_splat`,
        r.substring(0, i),
        e.substring(t + a + 1, c ? n : e.length),
      ];
    }
  }
  return r;
}
function it(e, t, n, r, i, a) {
  let o = n,
    s = t.fullPath ?? t.from,
    c = t.options,
    l = s.length,
    u = s.endsWith(`/`) ? l - 1 : l,
    d = c?.caseSensitive ?? e,
    f = c?.params?.parse ?? c?.parseParams,
    p,
    m = a ? n - 1 : 0;
  if (!r || s.includes(`$`)) {
    p = a?.slice() ?? [];
    let e = b(p);
    e &&
      typeof e != `string` &&
      e[0] === 2 &&
      ((p[p.length - 1] = [
        e[0],
        e[1],
        e[2],
        e[3] === void 0
          ? void 0
          : e[3] + s.substring(n - (s[n - 2] === `/` ? 2 : 1), u),
      ]),
      (m = l));
  }
  for (; o < l; ) {
    let e = o,
      t = s.indexOf(`/`, e),
      n = t === -1 ? l : t,
      a = rt(s, e, n);
    o = n + 1;
    let c;
    if (typeof a == `string`) {
      if (!r) continue;
      let e = a,
        t;
      d
        ? (t = r.static ??= new Map())
        : ((e = a.toLowerCase()), (t = r.staticInsensitive ??= new Map()));
      let n = t.get(e);
      if (n) c = n;
      else {
        let n = ot(r);
        ((c = n), t.set(e, n));
      }
    } else {
      let t = a[0],
        h = a[2],
        g = a[3] ?? ``;
      if (
        (t === 2 && ((n = l), (o = n + 1)),
        p &&
          m < n &&
          (m < e - 1 && p.push(s.substring(m, e - 1)),
          (a[2] = `/` + h),
          t === 2 && a[3] !== void 0 && u < l && (a[3] = g.slice(0, -1)),
          p.push(a),
          (m = n)),
        !r)
      )
        continue;
      let _ = d && !!(h || g);
      d || ((h = h.toLowerCase()), (g = g.toLowerCase()));
      let v =
          t === 1
            ? (r.dynamic ??= [])
            : t === 3
              ? (r.optional ??= [])
              : (r.wildcard ??= []),
        y =
          t !== 2 &&
          !f &&
          v.find(
            (e) =>
              !e.parse &&
              e.caseSensitive === _ &&
              e.prefix === h &&
              e.suffix === g,
          );
      if (y) c = y;
      else {
        let e = ot(r, t, _, h, g);
        ((c = e), v.push(e), v.length === 2 && i?.push(v));
      }
    }
    r = c;
  }
  p && m < u && p.push(s.substring(m, u));
  let h = p?.slice();
  if (!r) return h;
  if (
    f &&
    t.children &&
    !t.isRoot &&
    t.id &&
    t.id.charCodeAt(t.id.lastIndexOf(`/`) + 1) === 95
  ) {
    let e = ot(r, tt);
    ((r.pathless ??= []).push(e), (r = e));
  }
  let g = (t.path || !t.children) && !t.isRoot;
  if (g && u < l) {
    let e = ot(r, et);
    ((r.index = e), (r = e));
  }
  return (
    (r.parse = f ?? null),
    (r.priority = c?.params?.priority ?? 0),
    r.route || ((r.data = h), g && (r.route = t)),
    [r, o, h]
  );
}
function at(e, t) {
  if (e.parse && !t.parse) return -1;
  if (!e.parse && t.parse) return 1;
  if (e.parse && t.parse && (e.priority || t.priority))
    return t.priority - e.priority;
  if (e.prefix && t.prefix && e.prefix !== t.prefix) {
    if (e.prefix.startsWith(t.prefix)) return -1;
    if (t.prefix.startsWith(e.prefix)) return 1;
  }
  if (e.suffix && t.suffix && e.suffix !== t.suffix) {
    if (e.suffix.endsWith(t.suffix)) return -1;
    if (t.suffix.endsWith(e.suffix)) return 1;
  }
  return e.prefix && !t.prefix
    ? -1
    : !e.prefix && t.prefix
      ? 1
      : e.suffix && !t.suffix
        ? -1
        : !e.suffix && t.suffix
          ? 1
          : e.caseSensitive && !t.caseSensitive
            ? -1
            : !e.caseSensitive && t.caseSensitive
              ? 1
              : 0;
}
function ot(e, t = 0, n, r, i) {
  return {
    kind: t,
    depth: e ? e.depth + 1 : 0,
    pathless: null,
    index: null,
    static: null,
    staticInsensitive: null,
    dynamic: null,
    optional: null,
    wildcard: null,
    route: null,
    data: void 0,
    parent: e,
    parse: null,
    priority: 0,
    caseSensitive: n,
    prefix: r,
    suffix: i,
  };
}
function st(e, t) {
  let n = ot(),
    r = [];
  function i(e, t, n, a) {
    let [o, s, c] = it(!1, e, t, n, r, a);
    if (e.children) for (let t of e.children) i(t, s, o, c);
  }
  for (let t of e) i(t, 1, n);
  for (let e of r) e.sort(at);
  ((t.masksTree = n), (t.flatCache = $e(1e3)));
}
function ct(e, t) {
  e ||= `/`;
  let n = t.flatCache.get(e);
  if (n !== void 0) return n;
  let r = ft(e, t.masksTree);
  return (t.flatCache.set(e, r), r);
}
function lt(e, t, n, r, i) {
  ((e ||= `/`), (r ||= `/`));
  let a = t ? `case\0${e}` : e,
    o = i.singleCache.get(a);
  return (
    o || ((o = ot()), it(t, { from: e }, 1, o), i.singleCache.set(a, o)),
    ft(r, o, n)
  );
}
function ut(e, t, n = !1) {
  let r = n ? e : `nofuzz\0${e}`,
    i = t.matchCache.get(r);
  if (i !== void 0) return i;
  e ||= `/`;
  let a;
  try {
    a = ft(e, t.segmentTree, n);
  } catch (e) {
    if (e instanceof URIError) a = null;
    else throw e;
  }
  return (a && (a.branch = mt(a.route)), t.matchCache.set(r, a), a);
}
function dt(e, t = !1) {
  let n = ot(),
    r = [],
    i = {},
    a = {},
    o = 0;
  function s(e, n, c, l) {
    if ((e.init(o), e.id in i && p(), (i[e.id] = e), o !== 0 && e.path)) {
      let t = T(e.fullPath);
      (!a[t] || e.fullPath.endsWith(`/`)) && (a[t] = e);
    }
    o++;
    let [u, d, f] = it(t, e, n, c, r, l);
    if (((e._interpolation = f), e.children))
      for (let t of e.children) s(t, d, u, f);
  }
  s(e, 1, n);
  for (let e of r) e.sort(at);
  return {
    processedTree: {
      segmentTree: n,
      singleCache: $e(1e3),
      matchCache: $e(1e3),
      flatCache: null,
      masksTree: null,
    },
    routesById: i,
    routesByPath: a,
  };
}
function ft(e, t, n = !1) {
  let r = e.split(`/`),
    i = gt(e, r, t, n);
  if (!i) return null;
  let [a] = pt(e, r, i);
  return { route: i.node.route, rawParams: a };
}
function pt(e, t, n) {
  let r = ht(n.node),
    i = n.node.data && nt(n.node.data),
    a = Object.create(null),
    o = n.extract?.part ?? 0,
    s = n.extract?.node ?? 0,
    c = n.extract?.path ?? 0,
    l = n.extract?.param ?? 0;
  for (; s < r.length; o++, s++, c++) {
    let u = r[s];
    if (u.kind === et) break;
    if (u.kind === tt) {
      (o--, c--);
      continue;
    }
    let d = t[o],
      f = c;
    if ((d && (c += d.length), u.kind === 1 || u.kind === 3)) {
      let e = i[l++];
      if (u.kind === 3 && n.skipped & (1 << s)) {
        (o--, (c = f - 1));
        continue;
      }
      let t =
        u.suffix || u.prefix
          ? d.substring(u.prefix.length, d.length - u.suffix.length)
          : d;
      (t || u.kind === 1) && (a[e] = decodeURIComponent(t));
    } else if (u.kind === 2) {
      let t = u,
        n = e.substring(f + t.prefix.length, e.length - t.suffix.length),
        r = decodeURIComponent(n);
      ((a[`*`] = r), (a._splat = r));
      break;
    }
  }
  return (
    n.rawParams && Object.assign(a, n.rawParams),
    [a, { part: o, node: s, path: c, param: l }]
  );
}
function mt(e) {
  let t = [e];
  for (; e.parentRoute; ) ((e = e.parentRoute), t.push(e));
  return (t.reverse(), t);
}
function ht(e) {
  let t = Array(e.depth + 1);
  do ((t[e.depth] = e), (e = e.parent));
  while (e);
  return t;
}
function gt(e, t, n, r) {
  if (e === `/` && n.index) return { node: n.index, skipped: 0 };
  let i = !b(t),
    a = i && e !== `/`,
    o = t.length - +!!i,
    s = [
      { node: n, index: 1, skipped: 0, statics: 0, dynamics: 0, optionals: 0 },
    ],
    c = null,
    l = null;
  for (; s.length; ) {
    let n = s.pop(),
      {
        node: i,
        index: u,
        skipped: d,
        statics: f,
        dynamics: p,
        optionals: m,
      } = n,
      { extract: h, rawParams: g } = n;
    if (i.kind === 2 && i.route && !bt(l, n)) continue;
    if (i.parse) {
      if (!yt(e, t, n)) continue;
      ((g = n.rawParams), (h = n.extract));
    }
    r && i.route && i.kind !== et && bt(c, n) && (c = n);
    let _ = u === o;
    if (
      _ &&
      (i.route && (!a || i.kind === et || i.kind === 2) && bt(l, n) && (l = n),
      !i.optional && !i.wildcard && !i.index && !i.pathless)
    )
      continue;
    let v = _ ? void 0 : t[u],
      y;
    if (_ && i.index) {
      let n = {
          node: i.index,
          index: u,
          skipped: d,
          statics: f,
          dynamics: p,
          optionals: m,
          extract: h,
          rawParams: g,
        },
        r = !0;
      if ((i.index.parse && (yt(e, t, n) || (r = !1)), r)) {
        if (!p && !m && !d && vt(f, o)) return n;
        bt(l, n) && (l = n);
      }
    }
    if (i.wildcard)
      for (let e = i.wildcard.length - 1; e >= 0; e--) {
        let n = i.wildcard[e],
          { prefix: r, suffix: a } = n;
        if (
          !(
            r &&
            (_ ||
              !(n.caseSensitive ? v : (y ??= v.toLowerCase())).startsWith(r))
          )
        ) {
          if (a) {
            if (_) continue;
            let e = t.slice(u).join(`/`),
              i = e.slice(-a.length);
            if (
              (n.caseSensitive ? i : i.toLowerCase()) !== a ||
              e.length - a.length < r.length
            )
              continue;
          }
          s.push({
            node: n,
            index: o,
            skipped: d,
            statics: f,
            dynamics: p,
            optionals: m,
            extract: h,
            rawParams: g,
          });
        }
      }
    if (i.optional) {
      let e = d | (1 << (i.depth + 1));
      for (let t = i.optional.length - 1; t >= 0; t--) {
        let n = i.optional[t];
        s.push({
          node: n,
          index: u,
          skipped: e,
          statics: f,
          dynamics: p,
          optionals: m,
          extract: h,
          rawParams: g,
        });
      }
      if (!_)
        for (let e = i.optional.length - 1; e >= 0; e--) {
          let t = i.optional[e],
            { prefix: n, suffix: r } = t;
          if (n || r) {
            let e = t.caseSensitive ? v : (y ??= v.toLowerCase());
            if (
              (n && !e.startsWith(n)) ||
              (r && e.indexOf(r, e.length - r.length) < n.length)
            )
              continue;
          }
          s.push({
            node: t,
            index: u + 1,
            skipped: d,
            statics: f,
            dynamics: p,
            optionals: m + _t(o, u),
            extract: h,
            rawParams: g,
          });
        }
    }
    if (!_ && i.dynamic && v)
      for (let e = i.dynamic.length - 1; e >= 0; e--) {
        let t = i.dynamic[e],
          { prefix: n, suffix: r } = t;
        if (n || r) {
          let e = t.caseSensitive ? v : (y ??= v.toLowerCase());
          if (
            (n && !e.startsWith(n)) ||
            (r && e.indexOf(r, e.length - r.length) < n.length)
          )
            continue;
        }
        s.push({
          node: t,
          index: u + 1,
          skipped: d,
          statics: f,
          dynamics: p + _t(o, u),
          optionals: m,
          extract: h,
          rawParams: g,
        });
      }
    if (!_ && i.staticInsensitive) {
      let e = i.staticInsensitive.get((y ??= v.toLowerCase()));
      e &&
        s.push({
          node: e,
          index: u + 1,
          skipped: d,
          statics: f + _t(o, u),
          dynamics: p,
          optionals: m,
          extract: h,
          rawParams: g,
        });
    }
    if (!_ && i.static) {
      let e = i.static.get(v);
      e &&
        s.push({
          node: e,
          index: u + 1,
          skipped: d,
          statics: f + _t(o, u),
          dynamics: p,
          optionals: m,
          extract: h,
          rawParams: g,
        });
    }
    if (i.pathless)
      for (let e = i.pathless.length - 1; e >= 0; e--) {
        let t = i.pathless[e];
        s.push({
          node: t,
          index: u,
          skipped: d,
          statics: f,
          dynamics: p,
          optionals: m,
          extract: h,
          rawParams: g,
        });
      }
  }
  if (l) return l;
  if (r && c) {
    let n = c.index;
    for (let e = 0; e < c.index; e++) n += t[e].length;
    let r = n === e.length ? `/` : e.slice(n);
    return (
      (c.rawParams ??= Object.create(null)),
      (c.rawParams[`**`] = decodeURIComponent(r)),
      c
    );
  }
  return null;
}
function _t(e, t) {
  return 2 ** (e - t - 1);
}
function vt(e, t) {
  return e === 2 ** (t - 1) - 1;
}
function yt(e, t, n) {
  let r, i;
  try {
    [r, i] = pt(e, t, n);
  } catch {
    return null;
  }
  if (((n.rawParams = r), (n.extract = i), !n.node.parse)) return !0;
  try {
    if (n.node.parse(r) === !1) return null;
  } catch {}
  return !0;
}
function bt(e, t) {
  return (
    !e ||
    t.statics > e.statics ||
    (t.statics === e.statics &&
      (t.dynamics > e.dynamics ||
        (t.dynamics === e.dynamics &&
          (t.optionals > e.optionals ||
            (t.optionals === e.optionals &&
              ((t.node.kind === et) > (e.node.kind === et) ||
                ((t.node.kind === et) == (e.node.kind === et) &&
                  t.node.depth > e.node.depth)))))))
  );
}
function xt() {
  try {
    return sessionStorage;
  } catch {
    return;
  }
}
var St = `tsr-scroll-restoration-v1_3`,
  Ct = xt();
function wt() {
  try {
    return JSON.parse(Ct?.getItem(`tsr-scroll-restoration-v1_3`) || `{}`);
  } catch {
    return {};
  }
}
var Tt = wt(),
  Et = `data-scroll-restoration-id`,
  Dt = (e) => e.state.__TSR_key || e.href;
function Ot(e) {
  let t = e.getAttribute(Et);
  if (t) return `[${Et}="${t}"]`;
  let n = ``,
    r = e,
    i;
  for (; (i = r.parentNode); ) {
    let e = 1,
      t = r;
    for (; (t = t.previousElementSibling); ) e++;
    let a = `${r.localName}:nth-child(${e})`;
    ((n = n ? `${a} > ${n}` : a), (r = i));
  }
  return n;
}
var kt = !1,
  At = `window`;
function jt(e) {
  try {
    return typeof e == `function` ? e() : document.querySelector(e);
  } catch {}
}
function Mt(e) {
  let t = new Set();
  for (let n of e) {
    if (n === At) continue;
    let e = jt(n);
    e && t.add(e);
  }
  return t;
}
function Nt(e, t) {
  let n = t ?? e.options.scrollRestoration,
    r = e._scroll;
  n && (r.e = !0);
  let i = e.options.getScrollRestorationKey || Dt,
    a = new Set(),
    o = (e) => {
      let t = (Tt[e] ||= {});
      for (let e of a)
        e === document
          ? (t[At] = { scrollX, scrollY })
          : e.isConnected &&
            (t[Ot(e)] = { scrollX: e.scrollLeft, scrollY: e.scrollTop });
    };
  (n &&
    !r.s &&
    ((r.s = !0),
    (kt = !1),
    (history.scrollRestoration = `manual`),
    document.addEventListener(
      `scroll`,
      (e) => {
        kt || a.add(e.target);
      },
      !0,
    ),
    e.subscribe(`onBeforeLoad`, (e) => {
      (e.fromLocation && o(i(e.fromLocation)), a.clear());
    }),
    addEventListener(`pagehide`, () => {
      ((history.scrollRestoration = `auto`),
        o(i(e.stores.resolvedLocation.get() ?? e.stores.location.get())));
      try {
        Ct?.setItem(St, JSON.stringify(Tt));
      } catch {}
    }),
    addEventListener(`pageshow`, (e) => {
      e.persisted && (history.scrollRestoration = `manual`);
    })),
    !r.r &&
      ((r.r = !0),
      e.subscribe(`onRendered`, (t) => {
        let n = e.options.scrollRestorationBehavior,
          o = e.options.scrollToTopSelectors,
          s = r.n,
          c = r.h,
          l;
        if (
          (a.clear(),
          (r.n = !0),
          (r.h = !1),
          typeof e.options.scrollRestoration == `function` &&
            !e.options.scrollRestoration({ location: e.latestLocation }))
        )
          return;
        let u = i(t.toLocation),
          d = t.fromLocation && i(t.fromLocation);
        if (r.e && d && d !== u) {
          let e = Tt[d];
          if (e) {
            let t = Tt[u];
            for (let n in e) {
              if (n === At) {
                if (s) continue;
              } else {
                let e = jt(n);
                if (!e || (s && o && ((l ??= Mt(o)), l.has(e)))) continue;
              }
              ((t ||= Tt[u] = {}), (t[n] ??= e[n]));
            }
          }
        }
        kt = !0;
        try {
          let e = t.toLocation.hash,
            i = t.toLocation.state.__hashScrollIntoViewOptions ?? !0,
            a = !1;
          if (s) {
            !e && o && (l ??= Mt(o));
            let t = e && i && c,
              s = r.e ? Tt[u] : void 0;
            if (s)
              for (let e in s) {
                let { scrollX: r, scrollY: i } = s[e];
                if (e === At) {
                  if (t) continue;
                  (scrollTo({ top: i, left: r, behavior: n }), (a = !0));
                } else {
                  let t = jt(e);
                  t && ((t.scrollLeft = r), (t.scrollTop = i), l?.delete(t));
                }
              }
            if (!e) {
              let e = { top: 0, left: 0, behavior: n };
              if ((a || scrollTo(e), l)) for (let t of l) t.scrollTo(e);
            }
          }
          !a && e && i && document.getElementById(e)?.scrollIntoView(i);
        } finally {
          kt = !1;
        }
      })));
}
var Pt = /^(?:\s|["[{\d-]|fa|nu|tr)/,
  Ft = Lt(JSON.parse),
  It = Rt(JSON.stringify, JSON.parse);
function Lt(e) {
  let t = e === JSON.parse;
  return (n) => {
    n[0] === `?` && (n = n.substring(1));
    let r = c(n);
    for (let n in r) {
      let i = r[n];
      if (typeof i == `string`) {
        if (t && !Pt.test(i)) continue;
        try {
          r[n] = e(i);
        } catch {}
      }
    }
    return r;
  };
}
function Rt(e, t) {
  let n = t === JSON.parse;
  function r(r) {
    if (r && typeof r == `object`)
      try {
        return e(r);
      } catch {}
    else if (t && typeof r == `string`) {
      if (n && !Pt.test(r)) return r;
      try {
        return (t(r), e(r));
      } catch {}
    }
    return r;
  }
  return (e) => {
    let t = h(e, r);
    return t ? `?${t}` : ``;
  };
}
function zt(e, t, n) {
  let r = E(e),
    i = `/${r}`,
    a = t ? i : i.toLowerCase(),
    o = `${a}/`,
    s = {
      input: ({ url: e }) => {
        let n = t ? e.pathname : e.pathname.toLowerCase();
        return (
          n === a
            ? (e.pathname = `/`)
            : n.startsWith(o) && (e.pathname = e.pathname.slice(i.length)),
          e
        );
      },
      output: ({ url: e }) => ((e.pathname = se(`/${r}${e.pathname}`)), e),
    };
  return n
    ? {
        input: ({ url: e }) => Bt(n, s.input({ url: e })),
        output: ({ url: e }) => s.output({ url: Vt(n, e) }),
      }
    : s;
}
function Bt(e, t) {
  let n = e?.input?.({ url: t });
  if (n) {
    if (typeof n == `string`) return new URL(n);
    if (n instanceof URL) return n;
  }
  return t;
}
function Vt(e, t) {
  let n = e?.output?.({ url: t });
  if (n) {
    if (typeof n == `string`) return new URL(n);
    if (n instanceof URL) return n;
  }
  return t;
}
function Ht(e, t) {
  let { createMutableStore: n, createReadonlyStore: r, batch: i } = t,
    a = new Map(),
    o = n(`idle`),
    s = n(e),
    c = n(void 0),
    l = n([]),
    u = r(() => l.get().map((e) => a.get(e).get())),
    d = r(() => ({
      status: o.get(),
      isLoading: o.get() === `pending`,
      matches: u.get(),
      location: s.get(),
      resolvedLocation: c.get(),
    }));
  function f(e) {
    let t = a.get(e);
    return (t || ((t = n(void 0)), a.set(e, t)), t);
  }
  let p = {
    status: o,
    location: s,
    resolvedLocation: c,
    ids: l,
    matches: u,
    byRoute: a,
    __store: d,
    getMatchStore: f,
    setMatches: m,
  };
  function m(e) {
    let t = l.get(),
      n = e.map((e) => e.routeId);
    i(() => {
      le(t, n) || l.set(n);
      for (let e of t) n.includes(e) || a.get(e).set(() => void 0);
      for (let t of e) {
        let e = f(t.routeId);
        e.get() !== t && e.set(t);
      }
    });
  }
  return p;
}
var Ut = `__TSR_index`,
  Wt = `popstate`,
  Gt = `beforeunload`,
  Kt = /^[\x00-\x20]*(?:[\\/][\t\n\r]*){2,}/;
function qt(e) {
  let t = Kt.exec(e);
  return t ? `/` + e.slice(t[0].length) : e;
}
function Jt(e) {
  return (
    /[\x00-\x1f\x7f]/.test(e) &&
      (e = e.replace(/[\x00-\x1f\x7f]/g, (e) =>
        `	
\r`.includes(e)
          ? ``
          : encodeURIComponent(e),
      )),
    qt(e)
  );
}
function Yt(e) {
  let t = e.getLocation(),
    n = new Set(),
    r = (r) => {
      ((t = e.getLocation()), n.forEach((e) => e({ location: t, action: r })));
    },
    i = (n) => {
      (e.notifyOnIndexChange ?? !0) ? r(n) : (t = e.getLocation());
    },
    a = async ({ task: n, navigateOpts: r, ...i }) => {
      if (r?.ignoreBlocker ?? !1) {
        n();
        return;
      }
      let a = e.getBlockers?.() ?? [],
        o = i.type === `PUSH` || i.type === `REPLACE`;
      if (typeof document < `u` && a.length && o)
        for (let n of a) {
          let r = Qt(i.path, i.state);
          if (
            await n.blockerFn({
              currentLocation: t,
              nextLocation: r,
              action: i.type,
            })
          ) {
            e.onBlocked?.();
            return;
          }
        }
      n();
    };
  return {
    get location() {
      return t;
    },
    get length() {
      return e.getLength();
    },
    subscribers: n,
    subscribe: (e) => (
      n.add(e),
      () => {
        n.delete(e);
      }
    ),
    push: (n, i, o) => {
      let s = t.state[Ut];
      ((i = Xt(s + 1, i)),
        a({
          task: () => {
            (e.pushState(n, i), r({ type: `PUSH` }));
          },
          navigateOpts: o,
          type: `PUSH`,
          path: n,
          state: i,
        }));
    },
    replace: (n, i, o) => {
      let s = t.state[Ut];
      ((i = Xt(s, i)),
        a({
          task: () => {
            (e.replaceState(n, i), r({ type: `REPLACE` }));
          },
          navigateOpts: o,
          type: `REPLACE`,
          path: n,
          state: i,
        }));
    },
    go: (t, n) => {
      a({
        task: () => {
          (e.go(t, n?.ignoreBlocker ?? !1), i({ type: `GO`, index: t }));
        },
        navigateOpts: n,
        type: `GO`,
      });
    },
    back: (t) => {
      a({
        task: () => {
          (e.back(t?.ignoreBlocker ?? !1), i({ type: `BACK` }));
        },
        navigateOpts: t,
        type: `BACK`,
      });
    },
    forward: (t) => {
      a({
        task: () => {
          (e.forward(t?.ignoreBlocker ?? !1), i({ type: `FORWARD` }));
        },
        navigateOpts: t,
        type: `FORWARD`,
      });
    },
    canGoBack: () => t.state[Ut] !== 0,
    createHref: (t) => e.createHref(t),
    block: (t) => {
      if (!e.setBlockers) return () => {};
      let n = e.getBlockers?.() ?? [];
      return (
        e.setBlockers([...n, t]),
        () => {
          let n = e.getBlockers?.() ?? [];
          e.setBlockers?.(n.filter((e) => e !== t));
        }
      );
    },
    flush: () => e.flush?.(),
    destroy: () => e.destroy?.(),
    notify: r,
    _getBlockers: () => e.getBlockers?.() ?? [],
  };
}
function Xt(e, t) {
  let n = $t();
  return { ...t, key: n, __TSR_key: n, [Ut]: e };
}
function Zt(e) {
  let t = e?.window ?? (typeof document < `u` ? window : void 0),
    n = t.history.pushState,
    r = t.history.replaceState,
    i = [],
    a = () => i,
    o = (e) => (i = e),
    s = (t) => Jt(e?.createHref ? e.createHref(t) : t),
    c =
      e?.parseLocation ??
      (() =>
        Qt(
          `${t.location.pathname}${t.location.search}${t.location.hash}`,
          t.history.state,
        ));
  if (!t.history.state?.__TSR_key && !t.history.state?.key) {
    let e = $t();
    t.history.replaceState({ [Ut]: 0, key: e, __TSR_key: e }, ``);
  }
  let l = c(),
    u,
    d = !1,
    f = !1,
    p = !1,
    m = !1,
    h = () => l,
    g,
    _ = () => {
      g &&
        ((S._ignoreSubscribers = !0),
        (g[2] ? t.history.pushState : t.history.replaceState)(g[1], ``, g[0]),
        (S._ignoreSubscribers = !1),
        (g = void 0),
        (u = void 0));
    },
    v = (t, n, r) => {
      let i = e?.createHref ? s(n) : void 0,
        a = !!g;
      (a || (u = l),
        (l = Qt(n, r)),
        (g = [i ?? l.href, r, g?.[2] || t]),
        a || queueMicrotask(() => _()));
    },
    y = (e) => {
      ((l = c()), S.notify({ type: e }));
    },
    b = async () => {
      if (((m = !1), f)) {
        f = !1;
        return;
      }
      let e = c(),
        n = e.state[Ut] - l.state[Ut],
        r = n === 1,
        i = n === -1,
        o = (!r && !i) || d;
      d = !1;
      let s = o ? `GO` : i ? `BACK` : `FORWARD`,
        u = o ? { type: `GO`, index: n } : { type: i ? `BACK` : `FORWARD` };
      if (p) p = !1;
      else {
        let r = a();
        if (typeof document < `u` && r.length) {
          for (let i of r)
            if (
              await i.blockerFn({
                currentLocation: l,
                nextLocation: e,
                action: s,
              })
            ) {
              ((f = !0), t.history.go(-n), S.notify(u));
              return;
            }
        }
      }
      ((l = c()), S.notify(u));
    },
    x = (e) => {
      if (m) {
        m = !1;
        return;
      }
      let t = !1,
        n = a();
      if (typeof document < `u` && n.length)
        for (let e of n) {
          let n = e.enableBeforeUnload ?? !0;
          if (n === !0) {
            t = !0;
            break;
          }
          if (typeof n == `function` && n() === !0) {
            t = !0;
            break;
          }
        }
      if (t) return (e.preventDefault(), (e.returnValue = ``));
    },
    S = Yt({
      getLocation: h,
      getLength: () => t.history.length,
      pushState: (e, t) => v(!0, e, t),
      replaceState: (e, t) => v(!1, e, t),
      back: (e) => (e && ((p = !0), (m = !0)), t.history.back()),
      forward: (e) => {
        (e && ((p = !0), (m = !0)), t.history.forward());
      },
      go: (e, n) => {
        ((d = !0), n && ((p = !0), (m = !0)), t.history.go(e));
      },
      createHref: (e) => s(e),
      flush: _,
      destroy: () => {
        ((t.history.pushState = n),
          (t.history.replaceState = r),
          t.removeEventListener(Gt, x, { capture: !0 }),
          t.removeEventListener(Wt, b));
      },
      onBlocked: () => {
        u && l !== u && (l = u);
      },
      getBlockers: a,
      setBlockers: o,
      notifyOnIndexChange: !1,
    });
  return (
    (S._ignoreNextBeforeUnload = (e) => {
      m = !1;
      try {
        ((e = new URL(e, t.document.baseURI).href),
          (m =
            /^https?:/.test(e) &&
            (!e.includes(`#`) ||
              e.split(`#`)[0] !== t.location.href.split(`#`)[0])));
      } catch {}
    }),
    t.addEventListener(Gt, x, { capture: !0 }),
    t.addEventListener(Wt, b),
    (t.history.pushState = function (...e) {
      let r = n.apply(t.history, e);
      return (S._ignoreSubscribers || y(`PUSH`), r);
    }),
    (t.history.replaceState = function (...e) {
      let n = r.apply(t.history, e);
      return (S._ignoreSubscribers || y(`REPLACE`), n);
    }),
    S
  );
}
function Qt(e, t) {
  let n = Jt(e),
    r = n.indexOf(`#`),
    i = n.indexOf(`?`);
  if (!t) {
    let e = $t();
    t = { [Ut]: 0, key: e, __TSR_key: e };
  }
  return {
    href: n,
    pathname: n.substring(
      0,
      r > 0 ? (i > 0 ? Math.min(r, i) : r) : i > 0 ? i : n.length,
    ),
    hash: r > -1 ? n.substring(r) : ``,
    search: i > -1 ? n.slice(i, r === -1 ? void 0 : r) : ``,
    state: t,
  };
}
function $t() {
  return (Math.random() + 1).toString(36).substring(7);
}
function en(e, t) {
  return (
    (e.protocol !== `http:` && e.protocol !== `https:`) ||
    e.origin !== t ||
    !!e.username ||
    !!e.password
  );
}
function tn(e) {
  return e.pathname + e.search + e.hash;
}
function nn(e) {
  return (
    e.options.loader ||
    e.options.beforeLoad ||
    e.lazyFn ||
    e.options.component?.preload ||
    e.options.pendingComponent?.preload
  );
}
function rn(e) {
  return e instanceof Error
    ? { name: e.name, message: e.message }
    : { data: e };
}
function an(e, t) {
  return {
    fromLocation: t,
    toLocation: e,
    pathChanged: t?.pathname !== e.pathname,
    hrefChanged: t?.href !== e.href,
    hashChanged: t?.hash !== e.hash,
  };
}
function on({
  key: e,
  __TSR_key: t,
  __TSR_index: n,
  __hashScrollIntoViewOptions: r,
  ...i
}) {
  return i;
}
function sn(e) {
  return (
    e.findIndex(
      (e) => e.status === `error` || e.status === `notFound` || e._notFound,
    ) + 1
  );
}
function cn(e, t, n, r, i, a) {
  (r && (t = t.slice(0, r)), i && (n = n.slice(0, i)));
  for (let r of t) {
    if (a && e._tx !== a) return;
    n.some((e) => e.routeId === r.routeId) ||
      e.routesById[r.routeId].options.onLeave?.(r);
  }
  for (let r of n) {
    if (a && e._tx !== a) return;
    e.routesById[r.routeId].options[
      t.some((e) => e.routeId === r.routeId) ? `onStay` : `onEnter`
    ]?.(r);
  }
}
var ln = class {
  constructor(e, t) {
    ((this.tempLocationKey = `${Math.round(Math.random() * 1e7)}`),
      (this._scroll = { n: !0 }),
      (this.subscribers = new Set()),
      (this._cache = new Map()),
      (this._committed = []),
      (this.startTransition = async (e) => (e(), !1)),
      (this.update = (e) => {
        let t = this.options;
        ((this.options = { ...t, ...e }),
          (this.isServer =
            this.options.isServer ?? !1 ?? typeof document > `u`),
          (this.staticLocations = new WeakMap()),
          (this.protocolAllowlist = new Set(this.options.protocolAllowlist)),
          (!this.history ||
            (this.options.history && this.options.history !== this.history)) &&
            (this.history = this.options.history ? this.options.history : Zt()),
          (this.origin = this.options.origin),
          (this.origin ||=
            window?.origin && window.origin !== `null`
              ? window.origin
              : `http://localhost`));
        let n = this.options.basepath ?? `/`,
          r = this.options.rewrite,
          i =
            this.basepath !== n ||
            t?.rewrite !== r ||
            t?.caseSensitive !== this.options.caseSensitive;
        if (
          (i &&
            ((this.basepath = n),
            (this.rewrite =
              n !== `/` && E(n) ? zt(n, this.options.caseSensitive, r) : r)),
          this.history && this.updateLatestLocation(),
          this.options.routeTree !== this.routeTree)
        ) {
          this.routeTree = this.options.routeTree;
          let e;
          ((e = this.buildRouteTree()), this.setRoutes(e));
        }
        if (this.stores) i && this.stores.location.set(this.latestLocation);
        else if (this.latestLocation) {
          let e = this.getStoreConfig(this);
          ((this.batch = e.batch),
            (this.stores = Ht(this.latestLocation, e)),
            Nt(this));
        }
      }),
      (this.updateLatestLocation = () => {
        this.latestLocation = this.parseLocation(
          this.history.location,
          this.latestLocation,
        );
      }),
      (this.buildRouteTree = () => {
        let e = dt(this.routeTree, this.options.caseSensitive);
        return (
          this.options.routeMasks &&
            st(this.options.routeMasks, e.processedTree),
          { ...e, resolvePathCache: $e(1e3) }
        );
      }),
      (this.subscribe = (e, t) => {
        let n = { eventType: e, fn: t };
        return (
          this.subscribers.add(n),
          () => {
            this.subscribers.delete(n);
          }
        );
      }),
      (this.emit = (e) => {
        for (let t of this.subscribers)
          if (t.eventType === e.type)
            try {
              t.fn(e);
            } catch (e) {
              console.error(e);
            }
      }),
      (this.parseLocation = (e, t) => {
        let n = ({ pathname: e, search: n, hash: r, href: i }, a) => {
            if (!this.rewrite && !/[ \x00-\x1f\x7f\u0080-\uffff]/.test(e)) {
              let i = this.options.parseSearch(n),
                o = this.options.stringifySearch(i);
              return {
                href: e + o + r,
                publicHref: e + o + r,
                pathname: te(e),
                external: !1,
                searchStr: o,
                search: y(t?.search, i),
                hash: te(r.slice(1)),
                state: x(t?.state, a),
              };
            }
            let o = Bt(this.rewrite, new URL(i, this.origin)),
              s = this.options.parseSearch(o.search),
              c = this.options.stringifySearch(s);
            return (
              (o.search = c),
              {
                href: o.href.replace(o.origin, ``),
                publicHref: i,
                pathname: te(qt(o.pathname)),
                external: !!this.rewrite && en(o, this.origin),
                searchStr: c,
                search: y(t?.search, s),
                hash: te(o.hash.slice(1)),
                state: x(t?.state, a),
              }
            );
          },
          r = n(e, e.state),
          { __tempLocation: i, __tempKey: a } = r.state;
        if (i && (!a || a === this.tempLocationKey)) {
          let e = n(i, {
            ...i.state,
            __tempLocation: void 0,
            key: r.state.key,
            __TSR_key: r.state.__TSR_key,
          });
          return ((e.maskedLocation = r), e);
        }
        return r;
      }),
      (this.matchRoutes = (e, t, n) =>
        typeof e == `string`
          ? this.matchRoutesInternal({ pathname: e, search: t }, n)
          : this.matchRoutesInternal(e, t)),
      (this.getMatchedRoutes = (e) => {
        let t = Object.create(null),
          n = ut(T(e), this.processedTree, !0);
        return (
          n && Object.assign(t, n.rawParams),
          [n?.branch || [this.routesById.__root__], t, n?.route]
        );
      }),
      (this.buildLocation = (e) => {
        {
          let t = this.staticLocations.get(e);
          if (t) return t;
        }
        let t = !1,
          n = (n = {}) => {
            if (n.href) {
              let e = Qt(n.href, {});
              n = {
                ...n,
                to: Bt(this.rewrite, new URL(e.pathname, this.origin)).pathname,
                search: this.options.parseSearch(e.search),
                hash: e.hash.slice(1),
              };
            }
            let r =
                n._fromLocation || this._pendingLocation || this.latestLocation,
              i,
              a = () => ((t = !0), r),
              o = () => ((t = !0), (i ??= this.matchRoutesLightweight(r))),
              s = n.to ? `${n.to}` : `.`,
              c = C(
                s[0] === `/`
                  ? ``
                  : n.unsafeRelative === `path`
                    ? a().pathname
                    : (n.from ?? o()[1]),
                s,
                this.options.trailingSlash,
                this.resolvePathCache,
              ),
              l = this.routesByPath[T(c)],
              u = c.includes(`$`),
              d;
            if (l) d = l._branch ??= mt(l);
            else if (u) d = [];
            else {
              let [e, t, n] = this.getMatchedRoutes(c);
              ((d = e),
                this.options.notFoundRoute &&
                  (!n || (n.path !== `/` && t[`**`])) &&
                  (d = [...d, this.options.notFoundRoute]));
            }
            let f = u
                ? (l?._interpolation ?? it(!1, { fullPath: c }, 0))
                : void 0,
              p;
            for (let e of d) {
              let t = e.options.params?.stringify ?? e.options.stringifyParams;
              if (t) {
                let e = o()[3];
                if (((p ??= mn(n.params, e)), !ue(p))) break;
                p === e && (p = Object.assign(ee(), p));
                try {
                  Object.assign(p, t(p));
                } catch {}
              }
            }
            p ??= mn(n.params, hn(n.params, f) ? o()[3] : gn);
            let m = e.leaveParams
                ? c
                : qt(te(f ? ie(c, f, p, this.pathParamsDecoder) : c)),
              h = _n(d, e._includeValidateSearch),
              g = () => {
                let t = o()[2];
                if (e._includeValidateSearch && this.options.search?.strict) {
                  let e = {};
                  (d.forEach((n) => {
                    if (n.options.validateSearch)
                      try {
                        Object.assign(
                          e,
                          pn(n.options.validateSearch, { ...e, ...t }),
                        );
                      } catch {}
                  }),
                    (t = e));
                }
                return t;
              },
              _ = h.length
                ? vn(h, g(), n)
                : n.search === !0
                  ? g()
                  : typeof n.search == `function`
                    ? n.search(g())
                    : n.search || gn,
              v = this.options.stringifySearch(_),
              y =
                n.hash === !0
                  ? a().hash
                  : typeof n.hash == `function`
                    ? n.hash(a().hash)
                    : n.hash || void 0,
              b = y ? `#${y}` : ``,
              x = n.state
                ? n.state === !0
                  ? a().state
                  : typeof n.state == `function`
                    ? n.state(a().state)
                    : n.state
                : gn,
              S = `${m}${v}${b}`,
              w,
              ne,
              re = !1;
            if (this.rewrite) {
              let e = new URL(S, this.origin),
                t = e.origin,
                n = Vt(this.rewrite, e);
              ((w = tn(e)),
                en(n, t) ? ((ne = n.href), (re = !0)) : (ne = qt(tn(n))));
            } else ((w = oe(S)), (ne = w));
            return {
              publicHref: ne,
              href: w,
              pathname: m,
              search: _,
              searchStr: v,
              state: x,
              hash: y ?? ``,
              external: re,
              unmaskOnReload: n.unmaskOnReload,
            };
          },
          r = n(e);
        if (e.mask) r.maskedLocation = n({ from: e.from, ...e.mask });
        else if (this.options.routeMasks) {
          let t = ct(r.pathname, this.processedTree);
          if (t) {
            let i = Object.assign(ee(), t.rawParams),
              { from: a, params: o, ...s } = t.route,
              c = mn(o, i);
            r.maskedLocation = n({ from: e.from, ...s, params: c });
          }
        }
        return (
          !t &&
            e._fromLocation &&
            !r.maskedLocation &&
            this.staticLocations.set(e, r),
          r
        );
      }),
      (this.commitLocation = async ({
        viewTransition: e,
        ignoreBlocker: t,
        ...n
      }) => {
        let r = n.maskedLocation ?? n;
        if (r.external)
          return un(this, r.publicHref, {
            replace: n.replace,
            ignoreBlocker: t,
          });
        let i,
          a =
            T(this.latestLocation.href) === T(n.href) &&
            D(on(n.state), on(this.latestLocation.state)),
          o = this._commitPromise,
          s,
          c = new Promise((e) => {
            s = e;
          });
        if (
          ((c.resolve = () => {
            (s(), o?.resolve());
          }),
          (this._commitPromise = c),
          a)
        )
          this.load();
        else {
          let { maskedLocation: r, hashScrollIntoView: a, ...o } = n;
          (r &&
            ((o = {
              ...r,
              state: {
                ...r.state,
                __tempKey: void 0,
                __tempLocation: {
                  ...o,
                  search: o.searchStr,
                  state: {
                    ...o.state,
                    __tempKey: void 0,
                    __tempLocation: void 0,
                    __TSR_key: void 0,
                    key: void 0,
                  },
                },
              },
            }),
            (o.unmaskOnReload ?? this.options.unmaskOnReload ?? !1) &&
              (o.state.__tempKey = this.tempLocationKey)),
            (o.state = {
              ...o.state,
              __hashScrollIntoViewOptions:
                a ?? this.options.defaultHashScrollIntoView ?? !0,
            }),
            (this.shouldViewTransition = e),
            (i = n.replace ? `REPLACE` : `PUSH`),
            this.history[i === `REPLACE` ? `replace` : `push`](
              o.publicHref,
              o.state,
              { ignoreBlocker: t },
            ),
            this.history.subscribers.size ||
              this.load({ action: { type: i } }));
        }
        return ((this._scroll.n = n.resetScroll ?? !0), this._commitPromise);
      }),
      (this.buildAndCommitLocation = ({
        replace: e,
        resetScroll: t,
        hashScrollIntoView: n,
        viewTransition: r,
        ignoreBlocker: i,
        ...a
      } = {}) => {
        let o = this.buildLocation({ ...a, _includeValidateSearch: !0 });
        this._pendingLocation = o;
        let s = this.commitLocation({
          ...o,
          viewTransition: r,
          replace: e,
          resetScroll: t,
          hashScrollIntoView: n,
          ignoreBlocker: i,
        });
        return (
          queueMicrotask(() => {
            this._pendingLocation === o && (this._pendingLocation = void 0);
          }),
          s
        );
      }),
      (this.navigate = async ({
        to: e,
        reloadDocument: t,
        href: n,
        publicHref: r,
        ...i
      }) => {
        let a = n ? S(n) : void 0;
        if (a || t) {
          if (e !== void 0 || !n) {
            let t = this.buildLocation({ to: e, ...i }),
              a = t.maskedLocation ?? t;
            ((n ??= a.publicHref), (r ??= a.publicHref));
          }
          let t = !a && r ? r : n;
          return un(this, t, i);
        }
        return this.buildAndCommitLocation({
          ...i,
          href: n,
          to: e,
          _isNavigate: !0,
        });
      }),
      (this.load = async (e) => {
        (this.updateLatestLocation(),
          e?.action &&
            (this._scroll.h =
              e.action.type === `PUSH` || e.action.type === `REPLACE`),
          await ur(this, e));
      }),
      (this.startViewTransition = (e) => {
        let t = this.shouldViewTransition ?? this.options.defaultViewTransition;
        if (
          ((this.shouldViewTransition = void 0),
          t && typeof document.startViewTransition == `function`)
        ) {
          let n;
          if (
            typeof t == `object` &&
            window.CSS?.supports?.(`selector(:active-view-transition-type(a))`)
          ) {
            let r = this.latestLocation,
              i = this.stores.resolvedLocation.get(),
              a = typeof t.types == `function` ? t.types(an(r, i)) : t.types;
            if (a === !1) return e();
            n = { update: e, types: a };
          } else n = e;
          return document.startViewTransition(n).updateCallbackDone;
        }
        return e();
      }),
      (this.invalidate = (e) => {
        let t = this._committed,
          n = e?.filter,
          r = this._preloads,
          i = new Set(),
          a = (e) => {
            (!n || n(e)) && i.add(e.id);
          };
        (t.forEach(a),
          this._cache.forEach(a),
          r?.forEach((e) => e.forEach(a)),
          this._tx?.[3].forEach(a));
        let o = [];
        for (let [e, t] of r ?? [])
          t.some((e) => i.has(e.id)) && (r.delete(e), o.push(e));
        let s = (t) => {
          if (i.has(t.id)) {
            let n = this.routesById[t.routeId],
              r = {
                ...t,
                invalid: !0,
                ...((e?.forcePending ||
                  t.status === `error` ||
                  t.status === `notFound`) &&
                nn(n)
                  ? { status: `pending`, error: void 0 }
                  : void 0),
              };
            return ((t._flight = void 0), r);
          }
          return t;
        };
        this._committed = t.map(s);
        for (let [t, n] of this._cache)
          i.has(t) &&
            ((n.invalid = !0), e?.forcePending && (n.status = `pending`));
        for (let e of i) {
          let t = this._flights?.get(e);
          (this._flights?.delete(e), t && !t[2] && o.push(t[1]));
        }
        for (let e of o) e.abort();
        return ((this.shouldViewTransition = !1), this.load({ sync: e?.sync }));
      }),
      (this.resolveRedirect = (e) => {
        let t = e.options,
          n = e.headers.get(`Location`) || t.href;
        if (!n) {
          let e = this.buildLocation(t);
          n = (e.maskedLocation ?? e).publicHref || `/`;
        }
        let r;
        if (de.test(n) || ((r = S(n)) && !this.protocolAllowlist.has(r)))
          throw Error(`Redirect blocked: unsafe protocol`);
        if (r === `http:` || r === `https:`) {
          let e = new URL(n);
          e.pathname.startsWith(`//`)
            ? (n = e.href)
            : en(e, this.origin) || ((n = tn(e)), (r = void 0));
        }
        return (
          r && (t.reloadDocument = !0),
          (t.href = n),
          e.headers.set(`Location`, n),
          e
        );
      }),
      (this.clearCache = (e) => {
        let t = this._cache,
          n = this._preloads,
          r = e?.filter,
          i = [],
          a = [];
        for (let [e, n] of t) (!r || r(n)) && (a.push(e), i.push(n));
        let o = [];
        for (let [e, t] of n ?? [])
          (!r || t.some(r)) && (o.push(e), i.push(...t));
        for (let e of a) t.delete(e);
        for (let e of o) n.delete(e);
        for (let e of i) {
          let t = e._flight;
          ((e._flight = void 0),
            t &&
              !--t[2] &&
              (this._flights?.get(e.id) === t && this._flights.delete(e.id),
              o.push(t[1])));
        }
        for (let e of o) e.abort();
      }),
      (this.loadRouteChunk = Cn),
      (this.preloadRoute = (e) => dr(this, e)),
      (this.matchRoute = (e, t) => {
        let n = {
            ...e,
            to: e.to
              ? C(
                  e.from || ``,
                  e.to,
                  this.options.trailingSlash,
                  this.resolvePathCache,
                )
              : void 0,
            params: e.params || {},
            leaveParams: !0,
          },
          r = this.buildLocation(n),
          i = this.stores.status.get() === `pending`;
        if (t?.pending && !i) return !1;
        let a =
            (t?.pending ?? !i)
              ? this.latestLocation
              : this.stores.resolvedLocation.get() ||
                this.stores.location.get(),
          o = lt(
            r.pathname,
            t?.caseSensitive ?? !1,
            t?.fuzzy ?? !1,
            a.pathname,
            this.processedTree,
          );
        return !o || (e.params && !D(o.rawParams, e.params, !0))
          ? !1
          : (t?.includeSearch ?? !0)
            ? D(a.search, r.search, !0)
              ? o.rawParams
              : !1
            : o.rawParams;
      }),
      (this.getStoreConfig = t),
      e.pathParamsAllowedCharacters?.length &&
        (this.pathParamsDecoder = O(e.pathParamsAllowedCharacters)),
      this.update({
        defaultPreloadDelay: 50,
        defaultPendingMs: 1e3,
        defaultPendingMinMs: 500,
        context: void 0,
        ...e,
        caseSensitive: e.caseSensitive ?? !1,
        notFoundMode: e.notFoundMode ?? `fuzzy`,
        stringifySearch: e.stringifySearch ?? It,
        parseSearch: e.parseSearch ?? Ft,
        protocolAllowlist: e.protocolAllowlist ?? ae,
      }),
      (self.__TSR_ROUTER__ = this));
  }
  isShell() {
    return !!this.options.isShell;
  }
  get state() {
    return this.stores.__store.get();
  }
  setRoutes(e) {
    (Object.assign(this, e),
      (this.lightweightCache = new WeakMap()),
      (this.staticLocations = new WeakMap()));
    let t = this.options.notFoundRoute;
    t &&
      (t.init(99999999999),
      this.routesById[t.id] !== t && (t._interpolation = it(!1, t, 0)),
      (this.routesById[t.id] = t));
  }
  matchRoutesInternal(e, t) {
    let [n, r, i] = this.getMatchedRoutes(e.pathname),
      a = n,
      o = !1;
    (i ? i.path !== `/` && r[`**`] : T(e.pathname)) &&
      (this.options.notFoundRoute
        ? (a = [...a, this.options.notFoundRoute])
        : (o = !0));
    let s = o ? yn(this.options.notFoundMode, a) : void 0,
      c = Array(a.length),
      l = this._committed,
      d = (e, t) => {
        let n = l[t];
        return n?.routeId === e.id
          ? n
          : e === this.options.notFoundRoute
            ? l.find((t) => t.routeId === e.id)
            : void 0;
      },
      f;
    for (let n = 0; n < a.length; n++) {
      let i = a[n],
        o = c[n - 1],
        l,
        p,
        m;
      {
        let n = o?.search ?? e.search,
          r = o?._strictSearch ?? void 0;
        try {
          let e = pn(i.options.validateSearch, { ...n }) ?? void 0;
          ((l = { ...n, ...e }), (p = { ...r, ...e }));
        } catch (e) {
          let r = e;
          if (
            (e instanceof dn || (r = new dn(e.message, { cause: e })),
            t?.throwOnError)
          )
            throw r;
          ((l = n), (p = {}), (m = r));
        }
      }
      let h = ``,
        g = ``;
      try {
        ((h = i.options.loaderDeps?.({ search: l }) ?? ``),
          (g = (h && JSON.stringify(h)) || ``));
      } catch (e) {
        if (t?.throwOnError) throw e;
        m ??= e;
      }
      let _ = ee(),
        b = i._interpolation
          ? ie(i.fullPath, i._interpolation, r, this.pathParamsDecoder, _)
          : i.fullPath,
        S = i.id + b + g,
        C = d(i, n),
        w = this._cache.get(S) ?? (C?.id === S ? C : void 0);
      f = w?._strictParams ?? Object.assign(_, f);
      let T;
      if (!w)
        try {
          bn(i, f);
        } catch (e) {
          if (
            ((T = v(e) || u(e) ? e : new fn(e.message, { cause: e })),
            t?.throwOnError)
          )
            throw T;
        }
      let te = C ? `stay` : `enter`,
        ne;
      if (w)
        ne = {
          ...w,
          cause: te,
          search: y(C ? C.search : w.search, l),
          _strictSearch: p,
          searchError: m,
        };
      else {
        let e = nn(i) ? `pending` : `success`;
        ne = {
          id: S,
          ssr: i.options.ssr,
          index: n,
          routeId: i.id,
          params: C?.params ?? f,
          _strictParams: f,
          pathname: b,
          updatedAt: Date.now(),
          search: C ? y(C.search, l) : l,
          _strictSearch: p,
          searchError: m,
          status: e,
          isFetching: !1,
          error: void 0,
          paramsError: T,
          context: {},
          abortController: t?._controller ?? new AbortController(),
          cause: te,
          loaderDeps: C ? x(C.loaderDeps, h) : h,
          invalid: !1,
          preload: !1,
          staticData: i.options.staticData || {},
          fullPath: i.fullPath,
        };
      }
      let re = s === i.id;
      (ne._notFound && !re && (ne.error = void 0),
        (ne._notFound = re),
        (c[n] = ne));
    }
    for (let e = 0; e < c.length; e++) {
      let n = c[e];
      ((n.params = n.cause === `stay` ? y(n.params, f) : f),
        t?._controller && (n.context = {}));
    }
    return c;
  }
  matchRoutesLightweight(e) {
    let t = b(this.stores.ids.get()),
      n = t ? this.stores.byRoute.get(t).get() : void 0,
      r = n?.id,
      i = this.lightweightCache.get(e);
    if (i && i[0] === r) return i[1];
    let [a, o] = this.getMatchedRoutes(e.pathname),
      s = b(a),
      c = { ...e.search };
    for (let e of a)
      try {
        Object.assign(c, pn(e.options.validateSearch, c));
      } catch {}
    let l = n && n.routeId === s.id && n.pathname === e.pathname,
      u;
    if (l) u = n.params;
    else {
      let e = o;
      for (let t of a)
        try {
          bn(t, e);
        } catch {}
      u = e;
    }
    let d = [a, s.fullPath, c, u];
    return (this.lightweightCache.set(e, [r, d]), d);
  }
};
async function un(e, t, { replace: n, ignoreBlocker: r }) {
  if (!w(t, e.protocolAllowlist)) {
    if (!r) {
      let t = e.history._getBlockers();
      for (let r of t)
        if (
          r?.blockerFn &&
          (await r.blockerFn({
            currentLocation: e.history.location,
            nextLocation: e.history.location,
            action: n ? `REPLACE` : `PUSH`,
          }))
        )
          return;
    }
    (e.history._ignoreNextBeforeUnload?.(t),
      n ? window.location.replace(t) : (window.location.href = t));
  }
}
var dn = class extends Error {},
  fn = class extends Error {};
function pn(e, t) {
  if (e == null) return {};
  if (`~standard` in e) {
    let n = e[`~standard`].validate(t);
    if (n instanceof Promise) throw new dn(`Async validation not supported`);
    if (n.issues)
      throw new dn(JSON.stringify(n.issues, void 0, 2), { cause: n });
    return n.value;
  }
  return `parse` in e ? e.parse(t) : typeof e == `function` ? e(t) : {};
}
function mn(e, t) {
  if (e === void 0 || e === !0) return t;
  let n = Object.create(null);
  return e === !1 || e === null
    ? n
    : typeof e == `function`
      ? (Object.assign(n, t), Object.assign(n, e(n)))
      : Object.assign(n, t, e);
}
function hn(e, t) {
  return typeof e == `function`
    ? !0
    : !t || e === !1 || e === null
      ? !1
      : e === void 0 ||
        e === !0 ||
        t.some((t) => typeof t != `string` && !k.call(e, t[1]));
}
var gn = Object.freeze({});
function _n(e, t) {
  let n = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r].options;
    `search` in i
      ? i.search?.middlewares && n.push(...i.search.middlewares)
      : (i.preSearchFilters || i.postSearchFilters) &&
        n.push(({ search: e, next: t }) => {
          let n = t(
            i.preSearchFilters
              ? i.preSearchFilters.reduce((e, t) => t(e), e)
              : e,
          );
          return i.postSearchFilters
            ? i.postSearchFilters.reduce((e, t) => t(e), n)
            : n;
        });
    let a = i.validateSearch;
    t &&
      a &&
      n.push(({ search: e, next: t, meta: n }) => {
        let r = t(e);
        try {
          let e = pn(a, r);
          if (n && e)
            for (let t in e) t in r || (n.defaulted ||= new Map()).set(t, e[t]);
          return { ...r, ...e };
        } catch {}
        return r;
      });
  }
  return n;
}
function vn(e, t, n) {
  let r = (t, i, a) => {
    if (t >= e.length) {
      if (!n.search) return {};
      if (n.search === !0) return i;
      let e = ne(n.search, i);
      return (a && (a.explicit = e), e);
    }
    return e[t]({
      search: i,
      next: (e, n) => {
        if (n) {
          let n = a || {};
          return { search: r(t + 1, e, n), meta: n };
        }
        return r(t + 1, e, a);
      },
      meta: a,
    });
  };
  return r(0, t);
}
function yn(e, t) {
  if (e !== `root`) {
    let e;
    for (let n = t.length - 1; n >= 0; n--) {
      let r = t[n];
      if (r.options.notFoundComponent) return r.id;
      e ||= r.children && r.id;
    }
    if (e) return e;
  }
  return fe;
}
function bn(e, t) {
  let n = e.options.params?.parse ?? e.options.parseParams;
  n && Object.assign(t, n(t));
}
function xn(e, t) {
  return e.options[t]?.preload?.();
}
function Sn(e, t) {
  let n = xn(e, `component`),
    r = xn(e, `pendingComponent`);
  return (
    t && (r ? (r = r.then(t)) : t()),
    n && r ? Promise.all([n, r]).then(() => {}) : (n ?? r)
  );
}
function Cn(e, t, n) {
  let r = () => (t === !1 ? void 0 : t ? xn(e, t) : Sn(e, n)),
    i = e._lazy;
  if (i) return i === !0 ? r() : i.then(r);
  if (!e.lazyFn) return r();
  let a = e.lazyFn().then(
    (t) => {
      {
        let { id: n, ...r } = t.options;
        (Object.assign(e.options, r), (e._lazy = !0));
      }
    },
    (t) => {
      throw ((e._lazy = void 0), t);
    },
  );
  return ((e._lazy = a), a.then(r));
}
function wn(e) {
  let t = e.findIndex((e) => e.status !== `success` || e._notFound) + 1;
  return t && t < e.length ? e.slice(0, t) : e;
}
function Tn(e) {
  let t = e.length;
  for (let n = 0; n < t; n++) {
    let r = e[n];
    if (r._assetEnd !== void 0) {
      t = Math.min(t, Math.max(n + 1, r._assetEnd));
      continue;
    }
    if (r.status !== `success` || r._notFound) {
      t = n + 1;
      break;
    }
  }
  return t < e.length ? e.slice(0, t) : e;
}
var M = 0,
  En = 1,
  Dn = 2,
  On = 3,
  kn = [4];
function An(e) {
  return typeof e[0] == `number`;
}
function jn(e, t) {
  return t.aborted
    ? Promise.race([Promise.reject(t), e])
    : new Promise((n, r) => {
        let i = () => r(t);
        (t.addEventListener(`abort`, i, { once: !0 }),
          Promise.resolve(e)
            .then(n, r)
            .then(() => t.removeEventListener(`abort`, i)));
      });
}
function Mn(e, t) {
  return e.routesById[t.routeId];
}
function Nn(e, t, n) {
  return u(e)
    ? [On, e]
    : v(e)
      ? ((e.routeId ||= n), [Dn, e])
      : t
        ? (typeof e?.then == `function` &&
            (e = Error(`A Promise was thrown`, { cause: e })),
          [En, e])
        : [M, e];
}
function Pn(e, t) {
  let n = Nn(t, !0, e.id);
  if (n[0] !== En) return n;
  try {
    e.options.onError?.(n[1]);
  } catch (t) {
    n = Nn(t, !0, e.id);
  }
  return n;
}
function Fn(e, t, n, r, i) {
  return i[0].signal.aborted ? kn : Zn(e, t, n, Pn(n, r), i);
}
async function In(e, t, n, r, i, a) {
  let [o, s] = t,
    c = n[0].signal,
    l = !!n[3];
  for (let i = n[6] ?? 0; i < r; i++) {
    let r = s[i],
      u = Mn(e, r);
    r.abortController = n[0];
    let d = s[i - 1]?.context ?? e.options.context ?? {},
      f = {
        params: r.params,
        location: o,
        navigate: (t) => e.navigate({ ...t, _fromLocation: o }),
        buildLocation: e.buildLocation,
        cause: l ? `preload` : r.cause,
        abortController: n[0],
        preload: l,
        matches: s,
        routeId: u.id,
      };
    try {
      let e = (r._ctx ||= u.options.context
        ? u.options.context({ ...f, deps: r.loaderDeps, context: d }) || {}
        : void 0);
      r.context = { ...d, ...e };
    } catch (a) {
      return (Rn(e, r), [i, Fn(e, t, u, a, n)]);
    }
    if (c.aborted) return [i, kn];
    let p = r.paramsError ?? r.searchError;
    if (p !== void 0) return (Rn(e, r), [i, Fn(e, t, u, p, n)]);
    let m = u.options.beforeLoad;
    if (!m) continue;
    let h = r.status;
    i >= a && ((r.status = `pending`), n[7]?.());
    try {
      Vn(e, r, `beforeLoad`, n[0]);
      let a = m({
          ...f,
          search: r.search,
          context: r.context,
          ...e.options.additionalContext,
        }),
        o = await (typeof a?.then == `function` ? jn(a, c) : a);
      if (c.aborted) return [i, kn];
      let s = Zn(e, t, u, Nn(o, !1, u.id), n);
      if (s[0] !== M) return (Rn(e, r), [i, s]);
      r.context = { ...r.context, ...o };
    } catch (a) {
      return (Rn(e, r), [i, Fn(e, t, u, a, n)]);
    } finally {
      ((r.status = h), Vn(e, r, !1, n[0]));
    }
  }
  i();
}
function Ln(e, t, n) {
  if (!(!n || --n[2])) {
    if (e._flights?.get(t.id) === n) {
      let n = e._tx;
      if (
        n &&
        !n[0].signal.aborted &&
        !n[3].includes(t) &&
        n[3].some((e) => e.id === t.id) &&
        n[3].some((e) => e.isFetching === `beforeLoad`)
      )
        return;
      e._flights.delete(t.id);
    }
    return n[1];
  }
}
function Rn(e, t) {
  let n = t._flight;
  ((t._flight = void 0), Ln(e, t, n)?.abort());
}
function zn(e, t, n, r) {
  let i = [];
  for (let a of t)
    if (!n?.includes(a)) {
      let t = a._flight;
      if (
        ((a._flight = void 0),
        r &&
          t?.[2] === 1 &&
          e._flights?.get(a.id) === t &&
          n?.some((e) => e.id === a.id))
      )
        t[2] = 0;
      else {
        let n = Ln(e, a, t);
        n && i.push(n);
      }
    }
  for (let e of i) e.abort();
}
function Bn(e) {
  for (let t of e) {
    let e = t._flight;
    e && e[2]++;
  }
}
function Vn(e, t, n, r) {
  if (((t.isFetching = n), r && e._tx?.[0] !== r)) return;
  let i = e.stores.byRoute.get(t.routeId),
    a = i?.get();
  a?.id === t.id && i.set({ ...a, isFetching: n });
}
function Hn(e, t, n, r, i, a, o) {
  let s = t[0];
  return {
    params: n.params,
    location: s,
    navigate: (t) => e.navigate({ ...t, _fromLocation: s }),
    cause: o ? `preload` : n.cause,
    abortController: i,
    preload: o,
    deps: n.loaderDeps,
    parentMatchPromise: a,
    context: n.context,
    route: r,
    ...e.options.additionalContext,
  };
}
async function Un(e, t, n, r, i, a, o) {
  let s = o[0],
    c = s.signal;
  if (c.aborted) return kn;
  if (!i) return [M, void 0];
  let l = n._flight;
  Vn(e, n, `loader`, s);
  try {
    if (!l) {
      let s = new AbortController();
      ((l = [
        Promise.resolve()
          .then(() => i(Hn(e, t, n, r, s, a, !!o[3])))
          .then(
            (e) => Nn(e, !1, r.id),
            (e) => Nn(e, !0, r.id),
          )
          .then(
            (t) => (
              t[0] !== M &&
                e._flights?.get(n.id) === l &&
                (e._flights.delete(n.id), l[2] || s.abort()),
              t[0] === En && l[2] ? Pn(r, t[1]) : t
            ),
          ),
        s,
        1,
      ]),
        (e._flights ??= new Map()).set(n.id, l));
    }
    return (
      (n._flight = l),
      (n.abortController = l[1]),
      Zn(e, t, r, await jn(l[0], c), o)
    );
  } catch (t) {
    if (t !== c || !c.aborted) throw t;
    return (Rn(e, n), kn);
  } finally {
    Vn(e, n, !1, s);
  }
}
function Wn(e, t, n) {
  t[0] !== On &&
    ((e.status = `success`),
    (e.error = void 0),
    t[0] === M
      ? ((e.loaderData = t[1]),
        (e.invalid = !1),
        (e.updatedAt = Date.now()),
        (e.preload = n))
      : (e.invalid = !0));
}
function Gn(e, t, n) {
  let r = e._cache.get(t.id);
  if (
    r !== n ||
    e._committed.some((e) => e.id === t.id && e._flight === t._flight)
  )
    return;
  let i = { ...t, _notFound: void 0, context: {} };
  (i._flight && i._flight[2]++, e._cache.set(t.id, i), r && Rn(e, r));
}
function Kn(e, t) {
  return t[0] === En || t[0] === Dn
    ? {
        ...e,
        status: t[0] === En ? `error` : `notFound`,
        error: t[1],
        _flight: void 0,
      }
    : e;
}
function qn(e, t, n, r, i, a, o) {
  let s = t[1][n],
    c = Mn(e, s),
    l = !!a[3],
    u = e._cache.get(s.id),
    d,
    f = !1,
    p;
  try {
    if (
      (s.status === `success` &&
        ((d = c.options.shouldReload),
        typeof d == `function` && (d = d(Hn(e, t, s, c, a[0], i, l))),
        a[0].signal.aborted && (p = kn)),
      !p)
    )
      if (s.status !== `success`) f = !0;
      else {
        let t =
          l || s.preload
            ? (c.options.preloadStaleTime ??
              e.options.defaultPreloadStaleTime ??
              3e4)
            : (c.options.staleTime ?? e.options.defaultStaleTime ?? 0);
        f = !!(
          s.invalid ||
          d ||
          (d === void 0 &&
            Date.now() - s.updatedAt >= t &&
            (a[5] ||
              s.cause === `enter` ||
              a[2].some((e) => e.routeId === s.routeId && e.id !== s.id)))
        );
      }
  } catch (n) {
    ((s.invalid = !0), Rn(e, s), (p = Fn(e, t, c, n, a)));
  }
  let m = c.options.loader,
    h = typeof m == `function`,
    g = h ? m : m?.handler,
    _ = !l || c.options.preload !== !1,
    v = _ && m ? e._flights?.get(s.id) : void 0;
  v === s._flight || p
    ? (v = void 0)
    : v && !f && !l && d === void 0
      ? (f = !0)
      : f || (v = void 0);
  let y = !!(
      m &&
      f &&
      s.status === `success` &&
      !l &&
      !a[4] &&
      ((h ? void 0 : m.staleReloadMode) ?? e.options.defaultStaleReloadMode) !==
        `blocking`
    ),
    b = f && _,
    x = b && !y && (s.status !== `success` || !!m),
    S = n >= o ? a[7] : void 0,
    C = c.lazyFn && c._lazy !== !0 ? S : void 0;
  if (
    (b && !m && ((s.invalid = !1), (s.updatedAt = Date.now())), v && v[2]++, x)
  ) {
    let t = s._flight;
    ((s._flight = v),
      Ln(e, s, t)?.abort(),
      n >= o && (s.status = `pending`),
      S?.());
  }
  b || (s.isFetching = !1);
  let w =
      !p && x
        ? Un(e, t, s, c, g, i, a).then(
            (t) => (
              Wn(s, t, l),
              t[0] === M &&
                (m && !a[0].signal.aborted && Gn(e, s, u),
                n >= o && (s.status = `pending`)),
              t
            ),
          )
        : Promise.resolve(p ?? [M, s.loaderData]),
    T = (async () => {
      try {
        let e = Cn(c, void 0, C);
        e && (await jn(e, a[0].signal));
      } catch (r) {
        if (
          !t[1].some(
            (e, t) =>
              t <= n &&
              (e.status === `error` || e.status === `notFound` || e._notFound),
          )
        )
          return [n, Fn(e, t, c, r, a)];
      }
      let r = await w;
      x &&
        r[0] === M &&
        s.status === `pending` &&
        !a[0].signal.aborted &&
        ((s.status = `success`), S?.());
    })();
  if ((r.push([n, w, T]), !y)) return w.then((e) => Kn(s, e));
  let ee = { ...s, status: `pending`, preload: !1, _flight: v };
  ((s.invalid = !1), (s.isFetching = `loader`));
  let te = Un(e, t, ee, c, g, i, a).then(
    (e) => ((s.isFetching = !1), Wn(ee, e, !1), e),
  );
  return ((t[2] ??= []).push([n, te, T, ee]), te.then((e) => Kn(ee, e)));
}
async function Jn(e, t, n, r, i = 0) {
  let a = n?.[1][1],
    o = a?.routeId
      ? t.findIndex((e) => e.routeId === a.routeId)
      : (n?.[0] ?? t.length - 1);
  o < 0 && (o = 0);
  for (let n = o; n >= 0; n--) {
    let i = Mn(e, t[n]);
    try {
      let e = Cn(i, !1);
      e && (await jn(e, r));
    } catch (e) {
      if (e === r && r.aborted) throw e;
    }
    if (i.options.notFoundComponent) return n;
  }
  return a?.routeId ? o : i;
}
function Yn(e, t) {
  t[2] &&=
    (zn(
      e,
      t[2].map((e) => e[3]),
    ),
    void 0);
}
async function Xn(e, t, n, r) {
  let i;
  try {
    await Promise.all(
      e.map((e) =>
        e[1].then(async (t) => {
          let a = e[0];
          if (!(r && a >= (await r))) {
            if (t[0] >= On) throw [a, t];
            !i &&
              t[0] !== M &&
              ((i = [a, t]),
              await Promise.all(
                (n ?? []).map((e) => {
                  if (!(e[0] <= a))
                    return e[1].then((t) => {
                      if (t[0] === On) throw [e[0], t];
                    });
                }),
              ));
          }
        }),
      ),
    );
  } catch (e) {
    return e;
  }
  return t ?? i;
}
function Zn(e, t, n, r, i, a) {
  for (; r[0] === On; ) {
    let o = r[1],
      s = o.options;
    try {
      if (
        ((s.href || o.headers.has(`Location`)) &&
          (e.resolveRedirect(o), s.reloadDocument)) ||
        (s.reloadDocument ? i[3] : i[1] >= 20)
      )
        return r;
      let n = e.buildLocation({
          ...s,
          _fromLocation: t[0],
          _includeValidateSearch: !0,
        }),
        a = n.maskedLocation ?? n;
      if (a.external) {
        let t = o.clone();
        return (
          (t.options = { ...s }),
          t.headers.set(`Location`, a.publicHref),
          e.resolveRedirect(t),
          i[3] ? [On, t] : [On, t, a]
        );
      }
      return [On, o, n];
    } catch (e) {
      ((r = a ? [En, e] : Pn(n, e)), (a = !0));
    }
  }
  return r;
}
async function Qn(e, t, n, r, i, a) {
  let o = t[1],
    s = await i,
    c = !1,
    l = o.findIndex((e) => e._notFound),
    u = (t) => (t[1][0] === Dn ? Jn(e, o, t, r.signal) : t[0]),
    d = l < 0 ? o.length : l;
  if ((s?.[1][0] ?? 0) >= On) d = 0;
  else if (s) {
    d = s[2] ??= await u(s);
    for (let e of n) {
      if (e[0] >= d) break;
      let t = await e[1];
      if (t[0] !== M && t[0] < On && !(`loaderData` in o[e[0]])) {
        ((s = [e[0], t]), (d = s[2] = await u(s)));
        break;
      }
    }
  }
  for (let e of n) {
    if (e[0] >= d) break;
    let t = await e[2];
    if (t) {
      s = t;
      break;
    }
  }
  if ((s?.[1][0] ?? 0) >= On) {
    let n = s[1];
    if (n[0] !== On || n[1].options.reloadDocument || n[2])
      return (Yn(e, t), n);
    ((c = !0), (s = [0, [En, Error(`Too many redirects`)]]));
  }
  let f = s ? (s[2] ?? (await u(s))) : l;
  if (f >= 0) {
    let i = s?.[1],
      l = i?.[0],
      u = o[f],
      d = i?.[1],
      p = () => {
        i &&
          ((u._notFound = void 0),
          l === En
            ? (u.status = `error`)
            : ((d.routeId = u.routeId),
              u.routeId === e.routeTree.id
                ? ((u.status = `success`), (u._notFound = !0))
                : (u.status = `notFound`)),
          (u.error = d),
          (u.isFetching = !1));
      };
    (p(), i || a?.());
    let m = Mn(e, u);
    try {
      await jn(
        i
          ? Promise.resolve().then(() =>
              Cn(m, l === En ? `errorComponent` : `notFoundComponent`),
            )
          : Promise.all([Cn(m), Cn(m, `notFoundComponent`)]),
        r.signal,
      );
    } catch (n) {
      if (n === r.signal && r.signal.aborted) return (Yn(e, t), kn);
    }
    i
      ? c &&
        (r.abort(),
        await Promise.all([
          ...n.map((e) => e[1]),
          ...n.map((e) => e[2]),
          ...(t[2] ?? []).map((e) => e[1]),
        ]),
        Yn(e, t),
        zn(e, o),
        p())
      : (u.status = `success`);
  }
  return t;
}
async function $n(e, t, n, r = 0, i = t[1].length) {
  let a = t[1];
  for (let t = r; t < i; t++) {
    let r = a[t],
      i = Mn(e, r).options;
    if (i.head || i.scripts)
      try {
        let t = {
            ssr: e.options.ssr,
            matches: a,
            match: r,
            params: r.params,
            loaderData: r.loaderData,
          },
          [o, s] = await jn(Promise.all([i.head?.(t), i.scripts?.(t)]), n);
        ((r.meta = o?.meta),
          (r.links = o?.links),
          (r.headScripts = o?.scripts),
          (r.styles = o?.styles),
          (r.scripts = s));
      } catch (e) {
        if (e === n && n.aborted) break;
        console.error(e);
      }
    if (r.status !== `success` || r._notFound) break;
  }
  return t;
}
async function er(e, t, n, r) {
  let i = [t, n],
    a = r[0].signal,
    o;
  try {
    let t = e.stores.matches.get(),
      s = n.findIndex((e) => e._notFound);
    if (e.options.notFoundMode !== `root` && s >= 0) {
      let t = await Jn(e, n, void 0, a, s);
      ((n[s]._notFound = void 0), (n[t]._notFound = !0), (s = t));
    }
    let c = s < 0 ? n.length : s + 1,
      l = 0;
    for (; l < c && l !== s; ) {
      let e = n[l],
        i = r[2][l],
        a = t[l];
      if (
        i?.id !== e.id ||
        i.status !== `success` ||
        e.preload ||
        a?.id !== e.id ||
        a.status !== `success` ||
        (l++, i._notFound || a._notFound)
      )
        break;
    }
    let u = [],
      d = r[6] ?? 0,
      f = d ? Promise.resolve(n[d - 1]) : void 0,
      p = () => {
        for (let t = d; t < c && !a.aborted; t++) f = qn(e, i, t, u, f, r, l);
      },
      m = await In(e, i, r, c, p, l);
    if (m) {
      if (((r[4] = !0), (c = m[0]), m[1][0] === Dn)) {
        let t = await Jn(e, n, m, a);
        ((m[2] = t), (c = Math.min(c, t + 1)));
      } else m[1][0] >= On && (c = 0);
      p();
    }
    if (!a.aborted && !r[3]) {
      let t = [];
      for (let [n, r] of e._flights ?? [])
        r[2] || (e._flights.delete(n), t.push(r[1]));
      for (let e of t) e.abort();
    }
    let h = Qn(e, i, u, r[0], Xn(u, m, i[2]), r[7]);
    (i[2]?.length &&
      (i[3] = Xn(
        i[2],
        void 0,
        void 0,
        h.then(
          (e) => (An(e) ? 0 : wn(n).length),
          () => 0,
        ),
      )),
      (o = await h));
  } catch (t) {
    if ((Yn(e, i), t === a && a.aborted)) return kn;
    throw t;
  }
  return An(o) ? o : $n(e, o, a, r[6] === n.length ? r[6] : 0);
}
function tr(e, t) {
  if (e._tx !== t) return;
  let n = t[3],
    r = e.stores.matches.get(),
    i = e._pending;
  for (let a = 0; a < n.length; a++) {
    let o = n[a],
      s = o.status === `success` && !o._notFound,
      c = r[a]?.id === o.id && r[a]?.status === `pending`;
    if (s && !c) continue;
    let l = Mn(e, o),
      u =
        s || o.invalid
          ? 0
          : (l.options.pendingMs ?? e.options.defaultPendingMs),
      d = l.options.pendingComponent ?? e.options.defaultPendingComponent;
    if (!d || typeof u != `number` || u === 1 / 0) {
      i && ((i[0] = t), (i[2] = 0), (i[4] = !0));
      return;
    }
    let f = l.options.pendingMinMs ?? e.options.defaultPendingMinMs ?? 0,
      p = !1;
    if (
      (i?.[1] === o.id
        ? ((p = i[0] !== t), (i[0] = t))
        : (clearTimeout(i?.[3]), (e._pending = i = void 0)),
      i ||
        (e._pending = i =
          [t, o.id, c ? Date.now() + f : t[4] + u, void 0, c || void 0, d]),
      i[4] && !p && i[5] === d)
    )
      return;
    if (((i[5] = d), !i[4])) {
      clearTimeout(i[3]);
      let n = i[2] - Date.now();
      if (n > 0) {
        i[3] = setTimeout(() => tr(e, t), n);
        return;
      }
      i[2] = 0;
    }
    let m = n.map((e) => ({ ...e, _flight: void 0 }));
    m[a].status = `pending`;
    let h = (i[4] = e
      .startTransition(() => e.stores.setMatches(m), m)
      .then(
        (t) => (
          t &&
            e._pending === i &&
            i[4] === h &&
            !i[2] &&
            (i[2] = Date.now() + f),
          t
        ),
      ));
    return;
  }
}
function nr(e, t) {
  let n = e._pending;
  (e._tx === t || !e._tx?.[3].some((e) => e.id === n?.[1])) &&
    (clearTimeout(n?.[3]), (e._pending = void 0));
}
async function rr(e, t) {
  let n = e._pending;
  if (!n) return;
  clearTimeout(n[3]);
  let r = n[2] - Date.now();
  if (!n[4] || r <= 0 || !wn(t[3]).some((e) => e.id === n[1])) return;
  let i;
  try {
    await jn(
      new Promise((e) => {
        i = setTimeout(e, r);
      }),
      t[0].signal,
    );
  } catch {}
  clearTimeout(i);
}
function ir(e, t) {
  ((e._committed = t), e.stores.setMatches(t));
}
function ar(e, t, n, r) {
  let i = e._committed,
    a = e._lifecycleEnd,
    o = e._cache;
  for (let e of n) ((e.preload = !1), r && (e._assetEnd = void 0));
  let s = wn(n).length,
    c = new Map();
  {
    let t = Date.now(),
      r = new Set();
    for (let e = 0; e < n.length; e++) {
      let t = n[e];
      (e < s || t.status === `success`) && r.add(t.id);
    }
    for (let n of [...i, ...o.values()]) {
      if (n.status !== `success` || r.has(n.id)) continue;
      let i = Mn(e, n);
      !i.options.loader ||
        t - n.updatedAt >=
          (n.preload
            ? (i.options.preloadGcTime ?? e.options.defaultPreloadGcTime ?? 3e5)
            : (i.options.gcTime ?? e.options.defaultGcTime ?? 3e5)) ||
        c.set(
          n.id,
          o.get(n.id) === n
            ? n
            : { ...n, _flight: void 0, isFetching: !1, context: {} },
        );
    }
  }
  ((t[3] = []), (e._cache = c));
  let l = (e._lifecycleEnd = sn(n));
  (ir(e, n),
    zn(
      e,
      [...o.values(), ...i].filter((e) => e._flight && c.get(e.id) !== e),
      n,
    ),
    cn(e, i, n, a, l, t));
}
async function or(e, t) {
  let n = e._tx;
  for (; n && n !== t; ) ((t = n), await n[5], (n = e._tx));
}
function sr(e, t, n) {
  let r = n[1].options,
    i = n[2];
  if (!i) return e.navigate({ ...r, replace: !0, ignoreBlocker: !0 });
  if (r.reloadDocument)
    return e.navigate({
      href: (i.maskedLocation ?? i).publicHref,
      reloadDocument: !0,
      replace: !0,
      ignoreBlocker: !0,
    });
  ((i._redirects = t[1] + 1), (e._pendingLocation = i));
  let a = e.commitLocation({
    ...i,
    viewTransition: r.viewTransition,
    replace: !0,
    resetScroll: r.resetScroll,
    hashScrollIntoView: r.hashScrollIntoView,
    ignoreBlocker: !0,
  });
  return (
    queueMicrotask(() => {
      e._pendingLocation === i && (e._pendingLocation = void 0);
    }),
    a
  );
}
async function cr(e, t, n, r, i) {
  let a = n.map((e) => ({ ...e }));
  Bn(a);
  for (let t of r) (Rn(e, a[t[0]]), (a[t[0]] = t[3]));
  let o = [t[2], a],
    s;
  try {
    s = await Qn(e, o, r, t[0], i);
  } catch (t) {
    throw (zn(e, a), t);
  }
  if (An(s)) {
    (zn(e, a),
      s[0] === On && e._tx === t && e._committed === n && (await sr(e, t, s)));
    return;
  }
  if ((await $n(e, s, t[0].signal), e._tx !== t || e._committed !== n)) {
    zn(e, a);
    return;
  }
  for (let t of a) {
    let n = e._cache.get(t.id);
    n?._flight && n._flight === t._flight && (e._cache.delete(t.id), Rn(e, n));
  }
  (ir(e, a), zn(e, n, a));
}
async function lr(e, t, n, r, i, a) {
  let o = await er(e, t[2], t[3], [
    t[0],
    t[1],
    e._committed,
    void 0,
    i,
    n,
    a,
    r,
  ]);
  if (An(o)) {
    let n = o[0] === On && e._tx === t;
    if (
      ((!n || o[1].options.reloadDocument) && nr(e, t),
      zn(e, t[3]),
      (t[3] = []),
      !n)
    )
      return;
    if (e._tx !== t) {
      nr(e, t);
      return;
    }
    await sr(e, t, o);
    return;
  }
  let s = o[1];
  if ((e._tx === t && (await rr(e, t)), e._tx !== t)) {
    (nr(e, t), zn(e, s), Yn(e, o));
    return;
  }
  let c = t[2],
    l = an(c, e.stores.resolvedLocation.get()),
    u = o[2];
  await e.startViewTransition(async () => {
    if ((e._tx === t && (await rr(e, t)), e._tx !== t)) {
      (nr(e, t), zn(e, s), Yn(e, o));
      return;
    }
    let n = await e.startTransition(() => {
      (nr(e, t),
        ar(e, t, s, a),
        e._tx === t &&
          (e.emit({ type: `onLoad`, ...l }),
          e._tx === t && e.emit({ type: `onBeforeRouteMount`, ...l })));
    }, s);
    if (e._tx !== t) {
      Yn(e, o);
      return;
    }
    (u?.length && cr(e, t, s, u, o[3]).catch(console.error),
      e.batch(() => {
        (e.stores.resolvedLocation.set(c),
          e.stores.status.set(`idle`),
          e._tx === t && e.emit({ type: `onResolved`, ...l }),
          n && e._tx === t && e.emit({ type: `onRendered`, ...l }));
      }),
      e._tx === t &&
        (e._commitPromise?.resolve(), (e._commitPromise = void 0)));
  });
}
async function ur(e, t) {
  let n = e._tx,
    r = e.stores.resolvedLocation.get(),
    i = r ?? e.stores.location.get(),
    a = e.latestLocation,
    o = e._pendingLocation,
    s = o?.href === a.href ? (o._redirects ?? 0) : 0,
    c = e._handoff,
    l = c?.[0](),
    u = new AbortController(),
    d = e._preflight;
  if (((e._preflight = u), l || c?.[1](), d?.abort(), !u.signal.aborted)) {
    let t = an(a, r);
    (e.emit({ type: `onBeforeNavigate`, ...t }),
      u.signal.aborted || e.emit({ type: `onBeforeLoad`, ...t }));
  }
  if (u.signal.aborted) {
    await or(e, n);
    return;
  }
  let f = i.href === a.href,
    p = u,
    m = e.matchRoutes(a, { _controller: u });
  Bn(m);
  let h = l ? c[1](m) : void 0;
  if ((h ? (p = l) : l?.abort(), u.signal.aborted)) {
    (zn(e, m), await or(e, n));
    return;
  }
  e._preflight = void 0;
  let g,
    _ = () => lr(e, y, f, () => tr(e, y), t?.sync, h),
    v = t?.sync ? new Promise((e) => (g = e)) : Promise.resolve().then(_),
    y = [p, s, a, m, Date.now(), v.then(() => or(e, y))];
  if (((e._tx = y), n)) {
    for (let t of e.stores.matches.get()) {
      if (e._tx !== y) break;
      t.isFetching && Vn(e, t, !1);
    }
    (n[0].abort(), zn(e, n[3], y[3], !0));
  }
  if (e._tx !== y) {
    (zn(e, y[3]), (y[3] = []), g?.(), await or(e, y));
    return;
  }
  (e.batch(() => {
    (e.stores.status.set(`pending`), e.stores.location.set(a));
  }),
    (h ||
      (!e._committed.length &&
        m[0]?.status !== `success` &&
        !m.some((e) => e._notFound))) &&
      tr(e, y),
    g?.(_()),
    await y[5]);
}
async function dr(e, t) {
  let n = e.buildLocation(t);
  for (let t = 0; ; t++) {
    let r = e._committed,
      i = new AbortController(),
      a,
      o,
      s;
    try {
      try {
        ((a = e.matchRoutes(n, { _controller: i })),
          Bn(a),
          (o = (e._preloads ??= new Map()).set(i, a)),
          (s = await er(e, n, a, [i, t, r, !0])));
      } finally {
        (o && ((o = o.delete(i)), zn(e, a)), i.abort());
      }
      if (!An(s)) return s[1];
      if (!o || s.length < 3) return;
      n = s[2];
    } catch (e) {
      v(e) || console.error(e);
      return;
    }
  }
}
async function fr(e) {
  let t = window.$_TSR,
    n = e.options.serializationAdapters;
  (n?.length &&
    ((t.t = new Map(n.map((e) => [e.key, e.fromSerializable]))),
    t.buffer.forEach((e) => e())),
    (t.initialized = !0));
  let r = t.router;
  ((e.ssr = { manifest: r.manifest }),
    (e.options.ssr = {
      nonce: document.querySelector(`meta[property="csp-nonce"]`)?.content,
    }));
  let i = r.matches,
    a = new AbortController(),
    o = e._preflight;
  ((e._preflight = a), o?.abort());
  let s = () => e._preflight === a,
    c,
    l,
    u,
    d;
  try {
    if ((await jn(e.options.hydrate?.(r.dehydratedData), a.signal), !s()))
      return;
    let t = e.history.location;
    ((u = t.href),
      (d = t.state),
      e.updateLatestLocation(),
      (c = e.latestLocation),
      e.stores.location.set(c),
      (l = e.matchRoutes(c, { _controller: a })));
  } catch (t) {
    if ((s() && (e._preflight = void 0), a.abort(t), t !== a.signal)) throw t;
  }
  if (!s()) return;
  let f = [],
    p,
    m = 0,
    h = (t) => {
      m = Math.min(m, t + 1);
      let n = f.splice(t);
      for (let t of n)
        Mn(e, t).options.loader &&
          (t.status === `success` || (!t.invalid && `loaderData` in t)) &&
          Gn(
            e,
            { ...t, status: `success`, error: void 0, preload: !0 },
            e._cache.get(t.id),
          );
      zn(e, n);
    },
    g = i.length > l.length ? l.findIndex((e) => e._notFound) + 1 : i.length,
    _ = !1;
  for (let t = 0; t < g; t++) {
    let n = l[t],
      r = i[t];
    if (typeof r.i != `string` || Qe(r.i) !== n.id) {
      p ??= t;
      break;
    }
    m = t + 1;
    let a = Mn(e, n);
    if (
      ((`l` in r ||
        (r.s === `success` && r.e === void 0 && a.options.loader)) &&
        (n.loaderData = r.l),
      (n.status = r.s),
      (n.ssr = r.ssr),
      (a.options.ssr = n.ssr),
      (n.updatedAt = r.u),
      (n.error = r.e),
      (n._notFound ||= r.g),
      n.status === `error` || n.status === `notFound` || n._notFound)
    ) {
      ((_ = !0),
        f.push(n),
        (n.ssr === !1 || n.ssr === `data-only`) && (p ??= t));
      break;
    }
    if (n.status === `pending`) {
      p ??= t;
      break;
    }
    (f.push(n), n.ssr === `data-only` && (p ??= t));
  }
  !_ && f.length === g && g < l.length && (p = g);
  let v = f.map(async (t) => {
      try {
        let n = Mn(e, t);
        return (
          await (t._notFound
            ? Promise.all([Cn(n), Cn(n, `notFoundComponent`)])
            : Cn(
                n,
                t.status === `error`
                  ? `errorComponent`
                  : t.status === `notFound`
                    ? `notFoundComponent`
                    : void 0,
              )),
          !0
        );
      } catch {
        return !1;
      }
    }),
    y = 0;
  try {
    for (; y < v.length && (await jn(v[y], a.signal)); ) y++;
  } catch {
    return;
  }
  if (!s()) return;
  y < f.length && h(y);
  let b = Math.max(
    p === f.length ? f.length + 1 : f.length,
    y < v.length ? y : m,
  );
  for (let t = 0; t < b; t++) {
    let n = l[t],
      r = Mn(e, n),
      o = l[t - 1]?.context ?? e.options.context ?? {},
      u;
    if (r.options.context) {
      try {
        u = n._ctx =
          r.options.context({
            deps: n.loaderDeps,
            params: n.params,
            context: o,
            location: c,
            navigate: (t) => e.navigate({ ...t, _fromLocation: c }),
            buildLocation: e.buildLocation,
            cause: n.cause,
            abortController: a,
            preload: !1,
            matches: l,
            routeId: r.id,
          }) || {};
      } catch {
        if (!s()) return;
        if (n.status !== `error` && n.status !== `notFound` && !n._notFound) {
          ((p = Math.min(p ?? t, t)), h(t));
          break;
        }
      }
      if (!s()) return;
    }
    n.context = { ...o, ...u, ...(f[t] && i[t].b) };
  }
  if ((await $n(e, [c, l], a.signal, 0, m), !s())) return;
  let x = p !== void 0 || f.length < g,
    S = _ && f.length === g ? l : f,
    C = x ? l : S,
    w;
  if (x && p !== void 0) {
    let e = C[p];
    ((w = e.ssr === `data-only` && m > p + 1 ? m : void 0),
      (C = C.slice()),
      (C[p] = {
        ...e,
        status: `pending`,
        ssr: e.ssr === `data-only` && `data-only`,
        _assetEnd: w,
      }));
  }
  let T = () => {
      let t = e.history.location;
      return x &&
        !e._tx &&
        t.href === u &&
        t.state === d &&
        e._committed === S &&
        S.length &&
        !a.signal.aborted
        ? a
        : void 0;
    },
    ee = [
      T,
      (t) => {
        if (e._handoff !== ee) return;
        e._handoff = void 0;
        let n = S.length;
        if (!t || !T() || S.some((e, n) => e.id !== t[n]?.id)) {
          a.abort();
          return;
        }
        let r = w;
        if (r !== void 0) {
          for (let e = n; e < r; e++)
            if (l[e]?.id !== t[e]?.id) {
              r = e > p + 1 ? e : void 0;
              break;
            }
        }
        let i = S.map((e) => ({ ...e }));
        (r !== void 0 && (i[p]._assetEnd = r), zn(e, t.splice(0, n, ...i)));
        for (let e = n; e < t.length; e++) {
          let n = t[e],
            r = l[e];
          (r?.id === n.id && r._ctx && (n._ctx = r._ctx),
            (n.abortController = a));
        }
        return n;
      },
    ];
  ((e._committed = S),
    (e._lifecycleEnd = sn(S)),
    (e._handoff = ee),
    (e._preflight = void 0),
    e.batch(() => {
      (e.stores.setMatches(C),
        e.stores.status.set(`idle`),
        x || e.stores.resolvedLocation.set(e.stores.location.get()));
    }));
}
var pr = Symbol.for(`TSR_DEFERRED_PROMISE`);
function mr(e, t) {
  let n = e;
  return n[pr]
    ? n
    : ((n[pr] = { status: `pending` }),
      n
        .then((e) => {
          ((n[pr].status = `success`), (n[pr].data = e));
        })
        .catch((e) => {
          ((n[pr].status = `error`),
            (n[pr].error = {
              data: (t?.serializeError ?? rn)(e),
              __isServerError: !0,
            }));
        }),
      n);
}
function hr(e, t) {
  if (e) return typeof e == `string` ? e : e[t];
}
function gr(e) {
  return e?.scriptFormat ?? `module`;
}
function _r(e, t, n) {
  let r = vr(t),
    i = hr(n, `script`) ?? r.crossOrigin;
  return {
    ...(gr(e) === `iife`
      ? { rel: `preload`, as: `script` }
      : { rel: `modulepreload` }),
    href: r.href,
    ...(i ? { crossOrigin: i } : {}),
  };
}
function vr(e) {
  return typeof e == `string` ? { href: e, crossOrigin: void 0 } : e;
}
function yr(e, t) {
  if (t.length === 0) return;
  if (t.length === 1) {
    e.push(t[0]);
    return;
  }
  let n = new Set();
  for (let r of t) {
    let t = JSON.stringify(r);
    n.has(t) || (n.add(t), e.push(r));
  }
}
function br(e) {
  return typeof e == `string` ? { href: e, crossOrigin: void 0 } : e;
}
function xr(e, t, n, r) {
  let i = Tn(e),
    a = [],
    o = [];
  for (let e of i)
    for (let t of Array.isArray(e.scripts) ? e.scripts : []) {
      if (!t) continue;
      let { children: e, ...i } = t;
      a.push({ tag: `script`, attrs: { ...i, ...r, nonce: n }, children: e });
    }
  if (t)
    for (let e of i)
      for (let r of t.routes[e.routeId]?.scripts ?? [])
        o.push({
          tag: `script`,
          attrs: { ...r.attrs, nonce: n },
          children: r.children,
        });
  return [a, o];
}
function Sr([e, t], n) {
  return n ? [...n.before, ...e, ...t, n.boundary] : [...e, ...t];
}
function Cr(e) {
  return e;
}
var wr = Cr({
    key: `$TSS/serverfn`,
    test: (e) => (typeof e != `function` || !(i in e) ? !1 : !!e[i]),
    toSerializable: ({ serverFnMeta: e }) => ({ functionId: e.id }),
    fromSerializable: ({ functionId: e }) => s(e),
  }),
  N = e(t(), 1),
  P = r();
function Tr({ promise: e }) {
  if (pe) return pe(e);
  let t = mr(e);
  if (t[pr].status === `pending`) throw t;
  if (t[pr].status === `error`) throw t[pr].error;
  return t[pr].data;
}
function Er(e) {
  let t = (0, P.jsx)(Dr, { ...e });
  return e.fallback
    ? (0, P.jsx)(N.Suspense, { fallback: e.fallback, children: t })
    : t;
}
function Dr(e) {
  let t = Tr(e);
  return e.children(t);
}
var Or = class extends N.Component {
  constructor(...e) {
    (super(...e),
      (this.state = { error: 0 }),
      (this.reset = () => {
        this.setState({ error: 0 });
      }));
  }
  static getDerivedStateFromProps(e, t) {
    let n = e.getResetKey();
    return t.error && t.resetKey !== n
      ? { resetKey: n, error: 0 }
      : { resetKey: n };
  }
  static getDerivedStateFromError(e) {
    return { error: [e] };
  }
  componentDidCatch(e, t) {
    this.props.onCatch?.(e, t);
  }
  render() {
    let e = this.state.error;
    return e
      ? N.createElement(this.props.errorComponent ?? kr, {
          error: e[0],
          reset: this.reset,
        })
      : this.props.children;
  }
};
function kr({ error: e }) {
  let [t, n] = N.useState(!1);
  return (0, P.jsxs)(`div`, {
    style: { padding: `.5rem`, maxWidth: `100%` },
    children: [
      (0, P.jsxs)(`div`, {
        style: { display: `flex`, alignItems: `center`, gap: `.5rem` },
        children: [
          (0, P.jsx)(`strong`, {
            style: { fontSize: `1rem` },
            children: `Something went wrong!`,
          }),
          (0, P.jsx)(`button`, {
            style: {
              appearance: `none`,
              fontSize: `.6em`,
              border: `1px solid currentColor`,
              padding: `.1rem .2rem`,
              fontWeight: `bold`,
              borderRadius: `.25rem`,
            },
            onClick: () => n((e) => !e),
            children: t ? `Hide Error` : `Show Error`,
          }),
        ],
      }),
      (0, P.jsx)(`div`, { style: { height: `.25rem` } }),
      t
        ? (0, P.jsx)(`div`, {
            children: (0, P.jsx)(`pre`, {
              style: {
                fontSize: `.7em`,
                border: `1px solid red`,
                borderRadius: `.25rem`,
                padding: `.3rem`,
                color: `red`,
                overflow: `auto`,
              },
              children: e?.message
                ? (0, P.jsx)(`code`, { children: e.message })
                : null,
            }),
          })
        : null,
    ],
  });
}
function Ar({ update: e, notify: t, unwatched: n }) {
  return {
    link: r,
    unlink: i,
    propagate: a,
    checkDirty: o,
    shallowPropagate: s,
  };
  function r(e, t, n) {
    let r = t.depsTail;
    if (r !== void 0 && r.dep === e) return;
    let i = r === void 0 ? t.deps : r.nextDep;
    if (i !== void 0 && i.dep === e) {
      ((i.version = n), (t.depsTail = i));
      return;
    }
    let a = e.subsTail;
    if (a !== void 0 && a.version === n && a.sub === t) return;
    let o =
      (t.depsTail =
      e.subsTail =
        {
          version: n,
          dep: e,
          sub: t,
          prevDep: r,
          nextDep: i,
          prevSub: a,
          nextSub: void 0,
        });
    (i !== void 0 && (i.prevDep = o),
      r === void 0 ? (t.deps = o) : (r.nextDep = o),
      a === void 0 ? (e.subs = o) : (a.nextSub = o));
  }
  function i(e, t = e.sub) {
    let r = e.dep,
      i = e.prevDep,
      a = e.nextDep,
      o = e.nextSub,
      s = e.prevSub;
    return (
      a === void 0 ? (t.depsTail = i) : (a.prevDep = i),
      i === void 0 ? (t.deps = a) : (i.nextDep = a),
      o === void 0 ? (r.subsTail = s) : (o.prevSub = s),
      s === void 0 ? (r.subs = o) === void 0 && n(r) : (s.nextSub = o),
      a
    );
  }
  function a(e) {
    let n = e.nextSub,
      r;
    top: do {
      let i = e.sub,
        a = i.flags;
      if (
        (a & 60
          ? a & 12
            ? a & 4
              ? !(a & 48) && c(e, i)
                ? ((i.flags = a | 40), (a &= 1))
                : (a = 0)
              : (i.flags = (a & -9) | 32)
            : (a = 0)
          : (i.flags = a | 32),
        a & 2 && t(i),
        a & 1)
      ) {
        let t = i.subs;
        if (t !== void 0) {
          let i = (e = t).nextSub;
          i !== void 0 && ((r = { value: n, prev: r }), (n = i));
          continue;
        }
      }
      if ((e = n) !== void 0) {
        n = e.nextSub;
        continue;
      }
      for (; r !== void 0; )
        if (((e = r.value), (r = r.prev), e !== void 0)) {
          n = e.nextSub;
          continue top;
        }
      break;
    } while (!0);
  }
  function o(t, n) {
    let r,
      i = 0,
      a = !1;
    top: do {
      let o = t.dep,
        c = o.flags;
      if (n.flags & 16) a = !0;
      else if ((c & 17) == 17) {
        if (e(o)) {
          let e = o.subs;
          (e.nextSub !== void 0 && s(e), (a = !0));
        }
      } else if ((c & 33) == 33) {
        ((t.nextSub !== void 0 || t.prevSub !== void 0) &&
          (r = { value: t, prev: r }),
          (t = o.deps),
          (n = o),
          ++i);
        continue;
      }
      if (!a) {
        let e = t.nextDep;
        if (e !== void 0) {
          t = e;
          continue;
        }
      }
      for (; i--; ) {
        let i = n.subs,
          o = i.nextSub !== void 0;
        if ((o ? ((t = r.value), (r = r.prev)) : (t = i), a)) {
          if (e(n)) {
            (o && s(i), (n = t.sub));
            continue;
          }
          a = !1;
        } else n.flags &= -33;
        n = t.sub;
        let c = t.nextDep;
        if (c !== void 0) {
          t = c;
          continue top;
        }
      }
      return a;
    } while (!0);
  }
  function s(e) {
    do {
      let n = e.sub,
        r = n.flags;
      (r & 48) == 32 && ((n.flags = r | 16), (r & 6) == 2 && t(n));
    } while ((e = e.nextSub) !== void 0);
  }
  function c(e, t) {
    let n = t.depsTail;
    for (; n !== void 0; ) {
      if (n === e) return !0;
      n = n.prevDep;
    }
    return !1;
  }
}
function jr(e, t, n) {
  let r = typeof e == `object`,
    i = r ? e : void 0;
  return {
    next: (r ? e.next : e)?.bind(i),
    error: (r ? e.error : t)?.bind(i),
    complete: (r ? e.complete : n)?.bind(i),
  };
}
var Mr = [],
  Nr = 0,
  {
    link: Pr,
    unlink: Fr,
    propagate: Ir,
    checkDirty: Lr,
    shallowPropagate: Rr,
  } = Ar({
    update(e) {
      return e._update();
    },
    notify(e) {
      ((Mr[Br++] = e), (e.flags &= -3));
    },
    unwatched(e) {
      e.depsTail !== void 0 && ((e.depsTail = void 0), (e.flags = 17), Wr(e));
    },
  }),
  zr = 0,
  Br = 0,
  Vr,
  Hr = 0;
function Ur(e) {
  try {
    (++Hr, e());
  } finally {
    --Hr || Gr();
  }
}
function Wr(e) {
  let t = e.depsTail,
    n = t === void 0 ? e.deps : t.nextDep;
  for (; n !== void 0; ) n = Fr(n, e);
}
function Gr() {
  if (!(Hr > 0)) {
    for (; zr < Br; ) {
      let e = Mr[zr];
      ((Mr[zr++] = void 0), e.notify());
    }
    ((zr = 0), (Br = 0));
  }
}
function Kr(e, t) {
  let n = typeof e == `function`,
    r = e,
    i = {
      _snapshot: n ? void 0 : e,
      subs: void 0,
      subsTail: void 0,
      deps: void 0,
      depsTail: void 0,
      flags: +!n,
      get() {
        return (Vr !== void 0 && Pr(i, Vr, Nr), i._snapshot);
      },
      subscribe(e) {
        let t = jr(e),
          n = { current: !1 },
          r = qr(() => {
            (i.get(),
              n.current
                ? ((Vr = void 0), t.next?.(i._snapshot))
                : (n.current = !0));
          });
        return {
          unsubscribe: () => {
            r.stop();
          },
        };
      },
      _update(e) {
        let a = Vr,
          o = t?.compare ?? Object.is;
        if (n) ((Vr = i), ++Nr, (i.depsTail = void 0));
        else if (e === void 0) return !1;
        n && (i.flags = 5);
        try {
          let t = i._snapshot,
            a = typeof e == `function` ? e(t) : e === void 0 && n ? r(t) : e;
          return t === void 0 || !o(t, a) ? ((i._snapshot = a), !0) : !1;
        } finally {
          ((Vr = a), n && (i.flags &= -5), Wr(i));
        }
      },
    };
  return (
    n
      ? ((i.flags = 17),
        (i.get = function () {
          let e = i.flags;
          if (e & 16 || (e & 32 && Lr(i.deps, i))) {
            if (i._update()) {
              let e = i.subs;
              e !== void 0 && Rr(e);
            }
          } else e & 32 && (i.flags = e & -33);
          return (Vr !== void 0 && Pr(i, Vr, Nr), i._snapshot);
        }))
      : (i.set = function (e) {
          if (i._update(e)) {
            let e = i.subs;
            e !== void 0 && (Ir(e), Rr(e), Gr());
          }
        }),
    i
  );
}
function qr(e) {
  let t = () => {
      let t = Vr;
      ((Vr = n), ++Nr, (n.depsTail = void 0), (n.flags = 6));
      try {
        return e();
      } finally {
        ((Vr = t), (n.flags &= -5), Wr(n));
      }
    },
    n = {
      deps: void 0,
      depsTail: void 0,
      subs: void 0,
      subsTail: void 0,
      flags: 6,
      notify() {
        let e = this.flags;
        e & 16 || (e & 32 && Lr(this.deps, this)) ? t() : (this.flags = 2);
      },
      stop() {
        ((this.flags = 0), (this.depsTail = void 0), Wr(this));
      },
    };
  return (t(), n);
}
function Jr(e) {
  let t = Se(),
    n = `not-found-${be(t.stores.location, (e) => e.pathname)}-${be(t.stores.status)}`;
  return (0, P.jsx)(Or, {
    getResetKey: () => n,
    onCatch: (t, n) => {
      if (v(t)) e.onCatch?.(t, n);
      else throw t;
    },
    errorComponent: ({ error: t }) => {
      if (v(t)) return e.fallback?.(t);
      throw t;
    },
    children: e.children,
  });
}
function Yr() {
  return (0, P.jsx)(`p`, { children: `Not Found` });
}
function Xr(e, t, n) {
  return t.options.notFoundComponent
    ? (0, P.jsx)(t.options.notFoundComponent, { ...n })
    : e.options.defaultNotFoundComponent
      ? (0, P.jsx)(e.options.defaultNotFoundComponent, { ...n })
      : (0, P.jsx)(Yr, {});
}
function Zr(e, t) {
  let n = t?.options.pendingComponent ?? e.options.defaultPendingComponent;
  return n ? (0, P.jsx)(n, {}) : null;
}
var Qr = (e, t) => e[0] === t[0] && e[1] === t[1],
  $r = (e, t, n) =>
    !t.isRoot ||
    t.options.shellComponent ||
    t.options.wrapInSuspense ||
    n === !1 ||
    n === `data-only` ||
    !e.ssr,
  ei = N.memo(function ({ routeId: e }) {
    let t = Se();
    return (0, P.jsx)(ti, { router: t, match: be(t.stores.getMatchStore(e)) });
  });
function ti({ router: e, match: t }) {
  let n = e.routesById[t.routeId],
    r = Zr(e, n),
    i = n.options.errorComponent ?? e.options.defaultErrorComponent,
    a = n.options.onCatch ?? e.options.defaultOnCatch,
    o = n.isRoot
      ? (n.options.notFoundComponent ??
        e.options.notFoundRoute?.options.component)
      : n.options.notFoundComponent,
    s = t.ssr === !1 || t.ssr === `data-only`,
    c =
      $r(e, n, t.ssr) &&
      (n.options.wrapInSuspense ??
        r ??
        (n.options.errorComponent?.preload || s)),
    l = (0, P.jsx)(ni, { match: t });
  (s && (l = (0, P.jsx)(ve, { fallback: r, children: l })),
    o &&
      (l = (0, P.jsx)(Jr, {
        fallback: (e) => {
          if (((e.routeId ??= t.routeId), e.routeId !== t.routeId)) throw e;
          return N.createElement(o, e);
        },
        children: l,
      })),
    i &&
      (l = (0, P.jsx)(Or, {
        getResetKey: () => t,
        errorComponent: i,
        onCatch: (e, n) => {
          if (v(e)) throw ((e.routeId ??= t.routeId), e);
          a?.(e, n);
        },
        children: l,
      })),
    c && (l = (0, P.jsx)(N.Suspense, { fallback: r, children: l })));
  let u = n.isRoot ? n.options.shellComponent : void 0;
  return (0, P.jsx)(A.Provider, {
    value: t.routeId,
    children: u
      ? (0, P.jsxs)(u, { children: [l, null] })
      : (0, P.jsxs)(P.Fragment, { children: [l, null] }),
  });
}
var ni = N.memo(function ({ match: e }) {
    let t = Se(),
      n = e.routeId,
      r = t.routesById[n],
      i = N.useMemo(() => {
        let i = (r.options.remountDeps ?? t.options.defaultRemountDeps)?.({
          routeId: n,
          loaderDeps: e.loaderDeps,
          params: e._strictParams,
          search: e._strictSearch,
        });
        return i ? JSON.stringify(i) : void 0;
      }, [
        n,
        e.loaderDeps,
        e._strictParams,
        e._strictSearch,
        r.options.remountDeps,
        t.options.defaultRemountDeps,
      ]),
      a = N.useMemo(() => {
        let e = r.options.component ?? t.options.defaultComponent;
        return e ? (0, P.jsx)(e, {}, i) : (0, P.jsx)(ri, {});
      }, [i, r.options.component, t.options.defaultComponent]);
    if (e.status === `pending`) {
      if (t.ssr && !$r(t, r, e.ssr)) return a;
      if (t._tx) throw t._tx[5];
      return Zr(t, r);
    }
    if (e.status === `notFound`) return Xr(t, r, e.error);
    if (e.status === `error`) throw e.error;
    return a;
  }),
  ri = N.memo(function () {
    let e = Se(),
      t = N.useContext(A),
      n,
      r,
      i;
    {
      let a = e.stores.getMatchStore(t);
      (([n, r] = be(a, (e) => [!!e._notFound, e.error], { compare: Qr })),
        (i = be(e.stores.ids, (e) => e[e.indexOf(t) + 1])));
    }
    if (n) return Xr(e, e.routesById[t], r);
    if (!i) return null;
    let a = (0, P.jsx)(ei, { routeId: i });
    return t === `__root__`
      ? (0, P.jsx)(N.Suspense, { fallback: Zr(e), children: a })
      : a;
  });
function ii(e, t) {
  let n = e[1];
  ((e.length = 0), n?.(t));
}
function ai({ t: e }) {
  let t = Se(),
    n = (t._rendered ??= []);
  return (
    (t.startTransition = (r, i) =>
      new Promise((a) => {
        (ii(n, !1), n.push(i, a), e(t), N.startTransition(r));
      })),
    he(() => {
      let e = t.history.subscribe(t.load);
      t.updateLatestLocation();
      let r = t.latestLocation,
        i = t.buildLocation({
          to: r.pathname,
          search: !0,
          params: !0,
          hash: !0,
          state: !0,
          _includeValidateSearch: !0,
        });
      if (T(r.publicHref) !== T(i.publicHref))
        return (t.commitLocation({ ...i, replace: !0, ignoreBlocker: !0 }), e);
      let a = t.stores.resolvedLocation.get();
      return (
        a?.href === r.href && a.state.__TSR_key === r.state.__TSR_key
          ? n.push(t.stores.matches.get(), (e) => {
              e && t.emit({ type: `onRendered`, ...an(a, a) });
            })
          : t._tx || t.load({ sync: !0 }).catch(console.error),
        e
      );
    }, [t, t.history]),
    null
  );
}
function oi() {
  let e = Se(),
    t = e.routesById[fe],
    n = Zr(e, t),
    r = (0, P.jsxs)(P.Fragment, {
      children: [
        (0, P.jsx)(ai, { t: N.useState()[1] }),
        e.ssr
          ? (0, P.jsx)(si, {})
          : (0, P.jsx)(N.Suspense, {
              fallback: n,
              children: (0, P.jsx)(si, {}),
            }),
      ],
    });
  return e.options.InnerWrap
    ? (0, P.jsx)(e.options.InnerWrap, { children: r })
    : r;
}
function si() {
  let e = Se(),
    t = e._rendered,
    n = be(e.stores.matches, (e) => t[0] ?? e),
    r = n[0],
    i = r?.routeId;
  he(() => {
    t[0] === n && ii(t, !0);
  }, [t, n]);
  let a = i ? (0, P.jsx)(ei, { routeId: i }) : null;
  return e.options.disableGlobalCatchBoundary
    ? a
    : (0, P.jsx)(Or, { getResetKey: () => r, onCatch: void 0, children: a });
}
var ci = (e) => ({
    createMutableStore: Kr,
    createReadonlyStore: Kr,
    batch: Ur,
  }),
  li = (e) => new ui(e),
  ui = class extends ln {
    constructor(e) {
      super(e, ci);
    }
  };
function di({ router: e, children: t, ...n }) {
  ue(n) &&
    e.update({
      ...e.options,
      ...n,
      context: { ...e.options.context, ...n.context },
    });
  let r = (0, P.jsx)(xe.Provider, { value: e, children: t });
  return e.options.Wrap ? (0, P.jsx)(e.options.Wrap, { children: r }) : r;
}
function fi({ router: e, ...t }) {
  return (0, P.jsx)(di, { router: e, ...t, children: (0, P.jsx)(oi, {}) });
}
function pi(e, t) {
  if (t)
    for (let [n, r] of Object.entries(t))
      n !== `suppressHydrationWarning` &&
        r !== void 0 &&
        r !== !1 &&
        e.setAttribute(n, typeof r == `boolean` ? `` : String(r));
}
function mi(e) {
  let { attrs: t, children: n, nonce: r, preventScriptHoist: i } = e,
    a = N.useMemo(() => (n === void 0 ? void 0 : { __html: n }), [n]);
  switch (e.tag) {
    case `title`:
      return (0, P.jsx)(`title`, {
        ...t,
        suppressHydrationWarning: !0,
        children: n,
      });
    case `meta`:
      return (0, P.jsx)(`meta`, { ...t, suppressHydrationWarning: !0 });
    case `link`:
      return (0, P.jsx)(`link`, {
        ...t,
        precedence:
          t?.precedence ?? (t?.rel === `stylesheet` ? `default` : void 0),
        nonce: r,
        suppressHydrationWarning: !0,
      });
    case `style`:
      return (
        e.inlineCss,
        (0, P.jsx)(`style`, { ...t, dangerouslySetInnerHTML: a, nonce: r })
      );
    case `script`:
      return (0, P.jsx)(hi, { attrs: t, preventScriptHoist: i, children: n });
    default:
      return null;
  }
}
function hi({ attrs: e, children: t, preventScriptHoist: n }) {
  Se();
  let r = ye(),
    i = N.useMemo(() => (t === void 0 ? void 0 : { __html: t }), [t]),
    a =
      typeof e?.type == `string` &&
      e.type !== `` &&
      e.type !== `text/javascript` &&
      e.type !== `module`;
  if (
    (N.useEffect(() => {
      if (!a) {
        if (e?.src) {
          let t = document.createElement(`a`);
          t.href = e.src;
          let n = t.href;
          for (let e of document.scripts) if (e.src === n) return;
          let r = document.createElement(`script`);
          return (pi(r, e), document.head.appendChild(r), () => r.remove());
        }
        if (typeof t == `string`) {
          let n = typeof e?.type == `string` ? e.type : `text/javascript`,
            r = typeof e?.nonce == `string` ? e.nonce : void 0;
          for (let e of document.scripts) {
            if (e.hasAttribute(`src`)) continue;
            let i = e.getAttribute(`type`) ?? `text/javascript`,
              a = e.getAttribute(`nonce`) ?? void 0;
            if (e.textContent === t && i === n && a === r) return;
          }
          let i = document.createElement(`script`);
          return (
            (i.textContent = t),
            pi(i, e),
            document.head.appendChild(i),
            () => i.remove()
          );
        }
      }
    }, [e, t, a]),
    a && typeof t == `string`)
  )
    return (0, P.jsx)(`script`, {
      ...e,
      suppressHydrationWarning: !0,
      dangerouslySetInnerHTML: i,
    });
  if (!r) {
    if (e?.src)
      return (0, P.jsx)(`script`, { ...e, suppressHydrationWarning: !0 });
    if (typeof t == `string`)
      return (0, P.jsx)(`script`, {
        ...e,
        dangerouslySetInnerHTML: i,
        suppressHydrationWarning: !0,
      });
  }
  return null;
}
function gi(e, t, n, r) {
  n = Tn(n);
  let i = n.map((e) => e.meta).filter((e) => e !== void 0),
    a = [],
    o = {},
    s;
  for (let e = i.length - 1; e >= 0; e--) {
    let n = i[e];
    for (let e = n.length - 1; e >= 0; e--) {
      let r = n[e];
      if (r)
        if (r.title) s ||= { tag: `title`, children: r.title };
        else if (`script:ld+json` in r)
          try {
            let e = JSON.stringify(r[`script:ld+json`]);
            a.push({
              tag: `script`,
              attrs: { type: `application/ld+json` },
              children: re(e),
            });
          } catch {}
        else {
          let e = r.name ?? r.property;
          if (e) {
            if (o[e]) continue;
            o[e] = !0;
          }
          a.push({ tag: `meta`, attrs: { ...r, nonce: t } });
        }
    }
  }
  (s && a.push(s),
    t && a.push({ tag: `meta`, attrs: { property: `csp-nonce`, content: t } }),
    a.reverse());
  let c = n
      .flatMap((e) => e.links ?? [])
      .filter((e) => e !== void 0)
      .map((e) => ({ tag: `link`, attrs: { ...e, nonce: t } })),
    l = e.ssr?.manifest,
    u = [];
  l &&
    (n.forEach((e) => {
      l.routes[e.routeId]?.css?.forEach((e) => {
        let n = br(e);
        u.push({
          tag: `link`,
          attrs: {
            rel: `stylesheet`,
            ...n,
            crossOrigin: hr(r, `stylesheet`) ?? n.crossOrigin,
            suppressHydrationWarning: !0,
            nonce: t,
          },
        });
      });
    }),
    l.inlineStyle &&
      u.push({
        tag: `style`,
        attrs: { ...l.inlineStyle.attrs, nonce: t },
        children: l.inlineStyle.children,
        inlineCss: !0,
      }));
  let d = [];
  l &&
    n.forEach((e) => {
      l.routes[e.routeId]?.preloads?.forEach((e) => {
        d.push({ tag: `link`, attrs: { ..._r(l, e, r), nonce: t } });
      });
    });
  let f = n
      .flatMap((e) => e.styles ?? [])
      .filter((e) => e !== void 0)
      .map(({ children: e, ...n }) => ({
        tag: `style`,
        attrs: { ...n, nonce: t },
        children: e,
      })),
    p = n
      .flatMap((e) => e.headScripts ?? [])
      .filter((e) => e !== void 0)
      .map(({ children: e, ...n }) => ({
        tag: `script`,
        attrs: { ...n, nonce: t },
        children: e,
      })),
    m = [];
  return (
    yr(m, a),
    m.push(...d),
    yr(m, c),
    m.push(...u),
    yr(m, f),
    yr(m, p),
    m
  );
}
var _i = (e) => {
  let t = Se(),
    n = t.options.ssr?.nonce,
    r = N.useCallback((r) => gi(t, n, r, e), [e, n, t]);
  return be(t.stores.matches, r, { compare: D });
};
function vi(e) {
  let t = _i(e.assetCrossOrigin),
    n = Se().options.ssr?.nonce;
  return (0, P.jsx)(P.Fragment, {
    children: t.map((e) =>
      (0, N.createElement)(mi, {
        ...e,
        key: `tsr-meta-${JSON.stringify(e)}`,
        nonce: n,
      }),
    ),
  });
}
var yi = { suppressHydrationWarning: !0 },
  bi = () => {
    let e = Se(),
      t = e.options.ssr?.nonce,
      n = (n) => {
        let r = xr(n, e.ssr?.manifest, t, yi);
        for (let e of r[1])
          if (typeof e.attrs?.src == `string`) {
            let t = e;
            t.preventScriptHoist = !0;
          }
        return r;
      };
    return xi(be(e.stores.matches, (e) => Sr(n(e)), { compare: D }));
  };
function xi(e) {
  return (0, P.jsx)(P.Fragment, {
    children: e.map((e, t) =>
      (0, N.createElement)(mi, { ...e, key: `tsr-scripts-${e.tag}-${t}` }),
    ),
  });
}
function Si(e, t) {
  for (let n = 0, r = t.length; n < r; n++) {
    let r = t[n];
    e.has(r) || (e.add(r), r.extends && Si(e, r.extends));
  }
}
var Ci = (e) => ({
    getOptions: async () => {
      let t = await e();
      if (t.serializationAdapters) {
        let e = new Set();
        (Si(e, t.serializationAdapters),
          (t.serializationAdapters = Array.from(e)));
      }
      return t;
    },
    createMiddleware: f,
  }),
  wi = f({ type: `function` }).client(async ({ next: e }) => e({ headers: {} })),
  Ti = f(),
  Ei = void 0,
  Di = Ci(() => ({ functionMiddleware: [wi], requestMiddleware: [Ti, Ei] })),
  Oi = class extends Pe {
    #e;
    #t;
    #n;
    #r;
    constructor(e) {
      (super(),
        (this.#e = e.client),
        (this.mutationId = e.mutationId),
        (this.#n = e.mutationCache),
        (this.#t = []),
        (this.state = e.state || ki()),
        this.setOptions(e.options),
        this.scheduleGc());
    }
    setOptions(e) {
      ((this.options = e), this.updateGcTime(this.options.gcTime));
    }
    get meta() {
      return this.options.meta;
    }
    addObserver(e) {
      this.#t.includes(e) ||
        (this.#t.push(e),
        this.clearGcTimeout(),
        this.#n.notify({ type: `observerAdded`, mutation: this, observer: e }));
    }
    removeObserver(e) {
      ((this.#t = this.#t.filter((t) => t !== e)),
        this.scheduleGc(),
        this.#n.notify({
          type: `observerRemoved`,
          mutation: this,
          observer: e,
        }));
    }
    optionalRemove() {
      this.#t.length ||
        (this.state.status === `pending`
          ? this.scheduleGc()
          : this.#n.remove(this));
    }
    continue() {
      return this.#r?.continue() ?? this.execute(this.state.variables);
    }
    async execute(e) {
      let t = () => {
          this.#i({ type: `continue` });
        },
        n = {
          client: this.#e,
          meta: this.options.meta,
          mutationKey: this.options.mutationKey,
        };
      this.#r = Be({
        fn: () =>
          this.options.mutationFn
            ? this.options.mutationFn(e, n)
            : Promise.reject(Error(`No mutationFn found`)),
        onFail: (e, t) => {
          this.#i({ type: `failed`, failureCount: e, error: t });
        },
        onPause: () => {
          this.#i({ type: `pause` });
        },
        onContinue: t,
        retry: this.options.retry ?? 0,
        retryDelay: this.options.retryDelay,
        networkMode: this.options.networkMode,
        canRun: () => this.#n.canRun(this),
      });
      let r = this.state.status === `pending`,
        i = !this.#r.canStart();
      try {
        if (r) t();
        else {
          (this.#i({ type: `pending`, variables: e, isPaused: i }),
            this.#n.config.onMutate &&
              (await this.#n.config.onMutate(e, this, n)));
          let t = await this.options.onMutate?.(e, n);
          t !== this.state.context &&
            this.#i({ type: `pending`, context: t, variables: e, isPaused: i });
        }
        let a = await this.#r.start();
        return (
          await this.#n.config.onSuccess?.(a, e, this.state.context, this, n),
          await this.options.onSuccess?.(a, e, this.state.context, n),
          await this.#n.config.onSettled?.(
            a,
            null,
            this.state.variables,
            this.state.context,
            this,
            n,
          ),
          await this.options.onSettled?.(a, null, e, this.state.context, n),
          this.#i({ type: `success`, data: a }),
          a
        );
      } catch (t) {
        try {
          await this.#n.config.onError?.(t, e, this.state.context, this, n);
        } catch (e) {
          Promise.reject(e);
        }
        try {
          await this.options.onError?.(t, e, this.state.context, n);
        } catch (e) {
          Promise.reject(e);
        }
        try {
          await this.#n.config.onSettled?.(
            void 0,
            t,
            this.state.variables,
            this.state.context,
            this,
            n,
          );
        } catch (e) {
          Promise.reject(e);
        }
        try {
          await this.options.onSettled?.(void 0, t, e, this.state.context, n);
        } catch (e) {
          Promise.reject(e);
        }
        throw (this.#i({ type: `error`, error: t }), t);
      } finally {
        this.#n.runNext(this);
      }
    }
    #i(e) {
      let t = (t) => {
        switch (e.type) {
          case `failed`:
            return {
              ...t,
              failureCount: e.failureCount,
              failureReason: e.error,
            };
          case `pause`:
            return { ...t, isPaused: !0 };
          case `continue`:
            return { ...t, isPaused: !1 };
          case `pending`:
            return {
              ...t,
              context: e.context,
              data: void 0,
              failureCount: 0,
              failureReason: null,
              error: null,
              isPaused: e.isPaused,
              status: `pending`,
              variables: e.variables,
              submittedAt: Date.now(),
            };
          case `success`:
            return {
              ...t,
              data: e.data,
              failureCount: 0,
              failureReason: null,
              error: null,
              status: `success`,
              isPaused: !1,
            };
          case `error`:
            return {
              ...t,
              data: void 0,
              error: e.error,
              failureCount: t.failureCount + 1,
              failureReason: e.error,
              isPaused: !1,
              status: `error`,
            };
        }
      };
      ((this.state = t(this.state)),
        je.batch(() => {
          (this.#t.forEach((t) => {
            t.onMutationUpdate(e);
          }),
            this.#n.notify({ mutation: this, type: `updated`, action: e }));
        }));
    }
  };
function ki() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: `idle`,
    variables: void 0,
    submittedAt: 0,
  };
}
var Ai = class extends Te {
  constructor(e = {}) {
    (super(),
      (this.config = e),
      (this.#e = new Set()),
      (this.#t = new Map()),
      (this.#n = 0));
  }
  #e;
  #t;
  #n;
  build(e, t, n) {
    let r = new Oi({
      client: e,
      mutationCache: this,
      mutationId: ++this.#n,
      options: e.defaultMutationOptions(t),
      state: n,
    });
    return (this.add(r), r);
  }
  add(e) {
    this.#e.add(e);
    let t = ji(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t);
      n ? n.push(e) : this.#t.set(t, [e]);
    }
    this.notify({ type: `added`, mutation: e });
  }
  remove(e) {
    if (this.#e.delete(e)) {
      let t = ji(e);
      if (typeof t == `string`) {
        let n = this.#t.get(t);
        if (n)
          if (n.length > 1) {
            let t = n.indexOf(e);
            t !== -1 && n.splice(t, 1);
          } else n[0] === e && this.#t.delete(t);
      }
    }
    this.notify({ type: `removed`, mutation: e });
  }
  canRun(e) {
    let t = ji(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t)?.find((e) => e.state.status === `pending`);
      return !n || n === e;
    }
    return !0;
  }
  runNext(e) {
    let t = ji(e);
    return typeof t == `string`
      ? (this.#t
          .get(t)
          ?.find((t) => t !== e && t.state.isPaused)
          ?.continue() ?? Promise.resolve())
      : Promise.resolve();
  }
  clear() {
    je.batch(() => {
      (this.#e.forEach((e) => {
        this.notify({ type: `removed`, mutation: e });
      }),
        this.#e.clear(),
        this.#t.clear());
    });
  }
  getAll() {
    return Array.from(this.#e);
  }
  find(e) {
    let t = { exact: !0, ...e };
    return this.getAll().find((e) => Me(t, e));
  }
  findAll(e = {}) {
    return this.getAll().filter((t) => Me(e, t));
  }
  notify(e) {
    je.batch(() => {
      this.listeners.forEach((t) => {
        t(e);
      });
    });
  }
  resumePausedMutations() {
    let e = this.getAll().filter((e) => e.state.isPaused);
    return je.batch(() => Promise.all(e.map((e) => e.continue().catch(Ve))));
  }
};
function ji(e) {
  return e.options.scope?.id;
}
var Mi = class extends Te {
    constructor(e = {}) {
      (super(), (this.config = e), (this.#e = new Map()));
    }
    #e;
    build(e, t, n) {
      let r = t.queryKey,
        i = t.queryHash ?? Ne(r, t),
        a = this.get(i);
      return (
        a ||
          ((a = new ke({
            client: e,
            queryKey: r,
            queryHash: i,
            options: e.defaultQueryOptions(t),
            state: n,
            defaultOptions: e.getQueryDefaults(r),
          })),
          this.add(a)),
        a
      );
    }
    add(e) {
      this.#e.has(e.queryHash) ||
        (this.#e.set(e.queryHash, e), this.notify({ type: `added`, query: e }));
    }
    remove(e) {
      let t = this.#e.get(e.queryHash);
      t &&
        (e.destroy(),
        t === e && this.#e.delete(e.queryHash),
        this.notify({ type: `removed`, query: e }));
    }
    clear() {
      je.batch(() => {
        this.getAll().forEach((e) => {
          this.remove(e);
        });
      });
    }
    get(e) {
      return this.#e.get(e);
    }
    getAll() {
      return [...this.#e.values()];
    }
    find(e) {
      let t = { exact: !0, ...e };
      return this.getAll().find((e) => Ee(t, e));
    }
    findAll(e = {}) {
      let t = this.getAll();
      return Object.keys(e).length > 0 ? t.filter((t) => Ee(e, t)) : t;
    }
    notify(e) {
      je.batch(() => {
        this.listeners.forEach((t) => {
          t(e);
        });
      });
    }
    onFocus() {
      je.batch(() => {
        this.getAll().forEach((e) => {
          e.onFocus();
        });
      });
    }
    onOnline() {
      je.batch(() => {
        this.getAll().forEach((e) => {
          e.onOnline();
        });
      });
    }
  },
  Ni = class {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    #s;
    constructor(e = {}) {
      ((this.#e = e.queryCache || new Mi()),
        (this.#t = e.mutationCache || new Ai()),
        (this.#n = e.defaultOptions || {}),
        (this.#r = new Map()),
        (this.#i = new Map()),
        (this.#a = 0));
    }
    mount() {
      (this.#a++,
        this.#a === 1 &&
          ((this.#o = He.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onFocus());
          })),
          (this.#s = Ae.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onOnline());
          }))));
    }
    unmount() {
      (this.#a--,
        this.#a === 0 &&
          (this.#o?.(), (this.#o = void 0), this.#s?.(), (this.#s = void 0)));
    }
    isFetching(e) {
      return this.#e.findAll({ ...e, fetchStatus: `fetching` }).length;
    }
    isMutating(e) {
      return this.#t.findAll({ ...e, status: `pending` }).length;
    }
    getQueryData(e) {
      let t = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(t.queryHash)?.state.data;
    }
    ensureQueryData(e) {
      let t = this.defaultQueryOptions(e),
        n = this.#e.build(this, t),
        r = n.state.data;
      return r === void 0
        ? this.fetchQuery(e)
        : (e.revalidateIfStale &&
            n.isStaleByTime(Oe(t.staleTime, n)) &&
            this.prefetchQuery(t),
          Promise.resolve(r));
    }
    getQueriesData(e) {
      return this.#e.findAll(e).map(({ queryKey: e, state: t }) => [e, t.data]);
    }
    setQueryData(e, t, n) {
      let r = this.defaultQueryOptions({ queryKey: e }),
        i = this.#e.get(r.queryHash)?.state.data,
        a = Re(t, i);
      if (a !== void 0)
        return this.#e.build(this, r).setData(a, { ...n, manual: !0 });
    }
    setQueriesData(e, t, n) {
      return je.batch(() =>
        this.#e
          .findAll(e)
          .map(({ queryKey: e }) => [e, this.setQueryData(e, t, n)]),
      );
    }
    getQueryState(e) {
      let t = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(t.queryHash)?.state;
    }
    removeQueries(e) {
      let t = this.#e;
      je.batch(() => {
        t.findAll(e).forEach((e) => {
          t.remove(e);
        });
      });
    }
    resetQueries(e, t) {
      let n = this.#e;
      return je.batch(
        () => (
          n.findAll(e).forEach((e) => {
            e.reset();
          }),
          this.refetchQueries({ type: `active`, ...e }, t)
        ),
      );
    }
    cancelQueries(e, t = {}) {
      let n = { revert: !0, ...t },
        r = je.batch(() => this.#e.findAll(e).map((e) => e.cancel(n)));
      return Promise.all(r).then(Ve).catch(Ve);
    }
    invalidateQueries(e, t = {}) {
      return je.batch(
        () => (
          this.#e.findAll(e).forEach((e) => {
            e.invalidate();
          }),
          e?.refetchType === `none`
            ? Promise.resolve()
            : this.refetchQueries(
                { ...e, type: e?.refetchType ?? e?.type ?? `active` },
                t,
              )
        ),
      );
    }
    refetchQueries(e, t = {}) {
      let n = { ...t, cancelRefetch: t.cancelRefetch ?? !0 },
        r = je.batch(() =>
          this.#e
            .findAll(e)
            .filter((e) => !e.isDisabled() && !e.isStatic())
            .map((e) => {
              let t = e.fetch(void 0, n);
              return (
                n.throwOnError || (t = t.catch(Ve)),
                e.state.fetchStatus === `paused` ? Promise.resolve() : t
              );
            }),
        );
      return Promise.all(r).then(Ve);
    }
    fetchQuery(e) {
      let t = this.defaultQueryOptions(e);
      t.retry === void 0 && (t.retry = !1);
      let n = this.#e.build(this, t);
      return n.isStaleByTime(Oe(t.staleTime, n))
        ? n.fetch(t)
        : Promise.resolve(n.state.data);
    }
    prefetchQuery(e) {
      return this.fetchQuery(e).then(Ve).catch(Ve);
    }
    fetchInfiniteQuery(e) {
      return ((e._type = `infinite`), this.fetchQuery(e));
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e).then(Ve).catch(Ve);
    }
    ensureInfiniteQueryData(e) {
      return ((e._type = `infinite`), this.ensureQueryData(e));
    }
    resumePausedMutations() {
      return Ae.isOnline()
        ? this.#t.resumePausedMutations()
        : Promise.resolve();
    }
    getQueryCache() {
      return this.#e;
    }
    getMutationCache() {
      return this.#t;
    }
    getDefaultOptions() {
      return this.#n;
    }
    setDefaultOptions(e) {
      this.#n = e;
    }
    setQueryDefaults(e, t) {
      this.#r.set(Fe(e), { queryKey: e, defaultOptions: t });
    }
    getQueryDefaults(e) {
      let t = [...this.#r.values()],
        n = {};
      return (
        t.forEach((t) => {
          Ue(e, t.queryKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    setMutationDefaults(e, t) {
      this.#i.set(Fe(e), { mutationKey: e, defaultOptions: t });
    }
    getMutationDefaults(e) {
      let t = [...this.#i.values()],
        n = {};
      return (
        t.forEach((t) => {
          Ue(e, t.mutationKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    defaultQueryOptions(e) {
      if (e._defaulted) return e;
      let t = {
        ...this.#n.queries,
        ...this.getQueryDefaults(e.queryKey),
        ...e,
        _defaulted: !0,
      };
      return (
        (t.queryHash ||= Ne(t.queryKey, t)),
        t.refetchOnReconnect === void 0 &&
          (t.refetchOnReconnect = t.networkMode !== `always`),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = `offlineFirst`),
        t.queryFn === Ce && (t.enabled = !1),
        t
      );
    }
    defaultMutationOptions(e) {
      return e?._defaulted
        ? e
        : {
            ...this.#n.mutations,
            ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
            ...e,
            _defaulted: !0,
          };
    }
    clear() {
      (this.#e.clear(), this.#t.clear());
    }
  };
function Pi(e) {
  return e;
}
function Fi(e) {
  let t = {},
    n = e.fullName.trim();
  n.length < 2
    ? (t.fullName = `Please enter your full name.`)
    : n.length > 100 && (t.fullName = `Name must be 100 characters or fewer.`);
  let r = e.phone.trim();
  if (!r) t.phone = `Please enter your contact number.`;
  else if (!/^\+?[\d\s()-]+$/.test(r))
    t.phone = `Use digits only (spaces, +, - allowed).`;
  else {
    let e = r.replace(/\D/g, ``);
    (e.length < 10 || e.length > 15) &&
      (t.phone = `Contact number must have 10 to 15 digits.`);
  }
  return t;
}
function Ii() {
  let { session: e } = ze(),
    t = Le(),
    n = we(d),
    r = we(m),
    i = Ie({
      queryKey: [`my-profile`, e?.user.id],
      queryFn: () => n(),
      enabled: !!e,
      retry: 3,
      retryDelay: 1500,
    }),
    [a, o] = (0, N.useState)(``),
    [s, c] = (0, N.useState)(``),
    [l, u] = (0, N.useState)({}),
    [f, p] = (0, N.useState)(!1);
  if (
    ((0, N.useEffect)(() => {
      i.data && (o(i.data.fullName), c(i.data.phone));
    }, [i.data]),
    !e || !i.data || i.data.complete)
  )
    return null;
  async function h(e) {
    e.preventDefault();
    let n = Fi({ fullName: a, phone: s });
    if ((u(n), !(n.fullName || n.phone))) {
      p(!0);
      try {
        (await r({ data: { fullName: a, phone: s } }),
          await t.invalidateQueries({ queryKey: [`my-profile`] }));
      } catch (e) {
        u({
          form:
            e instanceof Error ? e.message : `Couldn't save. Please try again.`,
        });
      } finally {
        p(!1);
      }
    }
  }
  let g = `mt-2 block min-h-12 w-full rounded-sm border border-ivory/25 bg-midnight px-4 text-base text-ivory outline-none focus:border-gold`;
  return (0, P.jsx)(`div`, {
    role: `dialog`,
    "aria-modal": `true`,
    "aria-labelledby": `complete-profile-title`,
    className: `fixed inset-0 z-[100] grid place-items-center bg-midnight/85 px-5 backdrop-blur-sm`,
    children: (0, P.jsxs)(`form`, {
      onSubmit: h,
      noValidate: !0,
      className: `w-full max-w-md rounded-sm border border-ivory/15 bg-midnight p-8 text-ivory shadow-lift`,
      children: [
        (0, P.jsx)(`p`, {
          className: `text-xs font-bold uppercase tracking-[.24em] text-gold`,
          children: `One last step`,
        }),
        (0, P.jsx)(`h2`, {
          id: `complete-profile-title`,
          className: `mt-3 font-display text-4xl leading-none`,
          children: `Complete your registration`,
        }),
        (0, P.jsx)(`p`, {
          className: `mt-4 text-sm leading-6 text-ivory/75`,
          children: `YD Indian Music Academy needs your name and contact number to reach you about classes. Only academy admins can see them.`,
        }),
        (0, P.jsxs)(`label`, {
          className: `mt-6 block text-sm font-semibold`,
          children: [
            `Full name *`,
            (0, P.jsx)(`input`, {
              value: a,
              onChange: (e) => o(e.target.value),
              autoComplete: `name`,
              required: !0,
              "aria-invalid": !!l.fullName,
              className: g,
            }),
          ],
        }),
        l.fullName &&
          (0, P.jsx)(`p`, {
            role: `alert`,
            className: `mt-1 text-sm text-gold`,
            children: l.fullName,
          }),
        (0, P.jsxs)(`label`, {
          className: `mt-5 block text-sm font-semibold`,
          children: [
            `Contact number *`,
            (0, P.jsx)(`input`, {
              value: s,
              onChange: (e) => c(e.target.value),
              type: `tel`,
              inputMode: `tel`,
              autoComplete: `tel`,
              placeholder: `e.g. 98765 43210`,
              required: !0,
              "aria-invalid": !!l.phone,
              className: g,
            }),
          ],
        }),
        l.phone &&
          (0, P.jsx)(`p`, {
            role: `alert`,
            className: `mt-1 text-sm text-gold`,
            children: l.phone,
          }),
        l.form &&
          (0, P.jsx)(`p`, {
            role: `alert`,
            className: `mt-4 text-sm text-gold`,
            children: l.form,
          }),
        (0, P.jsx)(`button`, {
          type: `submit`,
          disabled: f,
          className: `mt-7 min-h-12 w-full rounded-sm bg-gold px-6 text-sm font-bold uppercase tracking-[.12em] text-midnight transition hover:bg-ivory disabled:opacity-60`,
          children: f ? `Saving…` : `Save and continue`,
        }),
      ],
    }),
  });
}
var Li = Ge(`arrow-right`, [
    [`path`, { d: `M5 12h14`, key: `1ays0h` }],
    [`path`, { d: `m12 5 7 7-7 7`, key: `xquz4c` }],
  ]),
  F = Ge(`menu`, [
    [`path`, { d: `M4 5h16`, key: `1tepv9` }],
    [`path`, { d: `M4 12h16`, key: `1lakjw` }],
    [`path`, { d: `M4 19h16`, key: `1djgab` }],
  ]),
  I = Ge(`volume-2`, [
    [
      `path`,
      {
        d: `M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,
        key: `uqj9uw`,
      },
    ],
    [`path`, { d: `M16 9a5 5 0 0 1 0 6`, key: `1q6k2b` }],
    [`path`, { d: `M19.364 18.364a9 9 0 0 0 0-12.728`, key: `ijwkga` }],
  ]),
  Ri = Ge(`volume-x`, [
    [
      `path`,
      {
        d: `M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,
        key: `uqj9uw`,
      },
    ],
    [`line`, { x1: `22`, x2: `16`, y1: `9`, y2: `15`, key: `1ewh16` }],
    [`line`, { x1: `16`, x2: `22`, y1: `9`, y2: `15`, key: `5ykzw1` }],
  ]),
  zi = Ge(`x`, [
    [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
    [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
  ]),
  Bi = Object.defineProperty,
  Vi = (e, t) => Bi(e, `name`, { value: t, configurable: !0 });
function Hi(e, t) {
  if (typeof e == `function`) return e(t);
  e != null && (e.current = t);
}
Vi(Hi, `setRef`);
function Ui(...e) {
  return (t) => {
    let n = !1,
      r = e.map((e) => {
        let r = Hi(e, t);
        return (!n && typeof r == `function` && (n = !0), r);
      });
    if (n)
      return () => {
        for (let t = 0; t < r.length; t++) {
          let n = r[t];
          typeof n == `function` ? n() : Hi(e[t], null);
        }
      };
  };
}
Vi(Ui, `composeRefs`);
function Wi(...e) {
  return N.useCallback(Ui(...e), e);
}
Vi(Wi, `useComposedRefs`);
var Gi = Object.defineProperty,
  Ki = (e, t) => Gi(e, `name`, { value: t, configurable: !0 });
function qi(e) {
  let t = N.forwardRef((t, n) => {
    let { children: r, ...i } = t,
      a = null,
      o = !1,
      s = [];
    (na(r) && typeof oa == `function` && (r = oa(r._payload)),
      N.Children.forEach(r, (e) => {
        if (ea(e)) {
          o = !0;
          let t = e,
            n = `child` in t.props ? t.props.child : t.props.children;
          (na(n) && typeof oa == `function` && (n = oa(n._payload)),
            (a = Zi(t, n)),
            s.push(a?.props?.children));
        } else s.push(e);
      }),
      a
        ? (a = N.cloneElement(a, void 0, s))
        : !o && N.Children.count(r) === 1 && N.isValidElement(r) && (a = r));
    let c = a ? $i(a) : void 0,
      l = Wi(n, c);
    if (!a) {
      if (r || r === 0) throw Error(o ? aa(e) : ia(e));
      return r;
    }
    let u = Qi(i, a.props ?? {});
    return (a.type !== N.Fragment && (u.ref = n ? l : c), N.cloneElement(a, u));
  });
  return ((t.displayName = `${e}.Slot`), t);
}
Ki(qi, `createSlot`);
var Ji = qi(`Slot`),
  Yi = Symbol.for(`radix.slottable`);
function Xi(e) {
  let t = Ki(
    (e) => (`child` in e ? e.children(e.child) : e.children),
    `Slottable`,
  );
  return ((t.displayName = `${e}.Slottable`), (t.__radixId = Yi), t);
}
Ki(Xi, `createSlottable`);
var Zi = Ki((e, t) => {
  if (`child` in e.props) {
    let t = e.props.child;
    return N.isValidElement(t)
      ? N.cloneElement(t, void 0, e.props.children(t.props.children))
      : null;
  }
  return N.isValidElement(t) ? t : null;
}, `getSlottableElementFromSlottable`);
function Qi(e, t) {
  let n = { ...t };
  for (let r in t) {
    let i = e[r],
      a = t[r];
    /^on[A-Z]/.test(r)
      ? i && a
        ? (n[r] = (...e) => {
            let t = a(...e);
            return (i(...e), t);
          })
        : i && (n[r] = i)
      : r === `style`
        ? (n[r] = { ...i, ...a })
        : r === `className` && (n[r] = [i, a].filter(Boolean).join(` `));
  }
  return { ...e, ...n };
}
Ki(Qi, `mergeProps`);
function $i(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
    n = t && `isReactWarning` in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
      (n = t && `isReactWarning` in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
Ki($i, `getElementRef`);
function ea(e) {
  return (
    N.isValidElement(e) &&
    typeof e.type == `function` &&
    `__radixId` in e.type &&
    e.type.__radixId === Yi
  );
}
Ki(ea, `isSlottable`);
var ta = Symbol.for(`react.lazy`);
function na(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `$$typeof` in e &&
    e.$$typeof === ta &&
    `_payload` in e &&
    ra(e._payload)
  );
}
Ki(na, `isLazyComponent`);
function ra(e) {
  return typeof e == `object` && !!e && `then` in e;
}
Ki(ra, `isPromiseLike`);
var ia = Ki(
    (e) =>
      `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
    `createSlotError`,
  ),
  aa = Ki(
    (e) =>
      `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
    `createSlottableError`,
  ),
  oa = N.use;
function sa(e) {
  var t,
    n,
    r = ``;
  if (typeof e == `string` || typeof e == `number`) r += e;
  else if (typeof e == `object`)
    if (Array.isArray(e)) {
      var i = e.length;
      for (t = 0; t < i; t++)
        e[t] && (n = sa(e[t])) && (r && (r += ` `), (r += n));
    } else for (n in e) e[n] && (r && (r += ` `), (r += n));
  return r;
}
function ca() {
  for (var e, t, n = 0, r = ``, i = arguments.length; n < i; n++)
    (e = arguments[n]) && (t = sa(e)) && (r && (r += ` `), (r += t));
  return r;
}
var la = (e) => (typeof e == `boolean` ? `${e}` : e === 0 ? `0` : e),
  ua = ca,
  da = (e, t) => (n) => {
    if (t?.variants == null) return ua(e, n?.class, n?.className);
    let { variants: r, defaultVariants: i } = t,
      a = Object.keys(r).map((e) => {
        let t = n?.[e],
          a = i?.[e];
        if (t === null) return null;
        let o = la(t) || la(a);
        return r[e][o];
      }),
      o =
        n &&
        Object.entries(n).reduce((e, t) => {
          let [n, r] = t;
          return (r === void 0 || (e[n] = r), e);
        }, {});
    return ua(
      e,
      a,
      t?.compoundVariants?.reduce((e, t) => {
        let { class: n, className: r, ...a } = t;
        return Object.entries(a).every((e) => {
          let [t, n] = e;
          return Array.isArray(n)
            ? n.includes({ ...i, ...o }[t])
            : { ...i, ...o }[t] === n;
        })
          ? [...e, n, r]
          : e;
      }, []),
      n?.class,
      n?.className,
    );
  },
  fa = (e, t) => {
    let n = Array(e.length + t.length);
    for (let t = 0; t < e.length; t++) n[t] = e[t];
    for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
    return n;
  },
  pa = (e, t) => ({ classGroupId: e, validator: t }),
  ma = (e = new Map(), t = null, n) => ({
    nextPart: e,
    validators: t,
    classGroupId: n,
  }),
  ha = `-`,
  ga = [],
  _a = `arbitrary..`,
  va = (e) => {
    let t = xa(e),
      { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
    return {
      getClassGroupId: (e) => {
        if (e.startsWith(`[`) && e.endsWith(`]`)) return ba(e);
        let n = e.split(ha);
        return ya(n, +(n[0] === `` && n.length > 1), t);
      },
      getConflictingClassGroupIds: (e, t) => {
        if (t) {
          let t = r[e],
            i = n[e];
          return t ? (i ? fa(i, t) : t) : i || ga;
        }
        return n[e] || ga;
      },
    };
  },
  ya = (e, t, n) => {
    if (e.length - t === 0) return n.classGroupId;
    let r = e[t],
      i = n.nextPart.get(r);
    if (i) {
      let n = ya(e, t + 1, i);
      if (n) return n;
    }
    let a = n.validators;
    if (a === null) return;
    let o = t === 0 ? e.join(ha) : e.slice(t).join(ha),
      s = a.length;
    for (let e = 0; e < s; e++) {
      let t = a[e];
      if (t.validator(o)) return t.classGroupId;
    }
  },
  ba = (e) =>
    e.slice(1, -1).indexOf(`:`) === -1
      ? void 0
      : (() => {
          let t = e.slice(1, -1),
            n = t.indexOf(`:`),
            r = t.slice(0, n);
          return r ? _a + r : void 0;
        })(),
  xa = (e) => {
    let { theme: t, classGroups: n } = e;
    return Sa(n, t);
  },
  Sa = (e, t) => {
    let n = ma();
    for (let r in e) {
      let i = e[r];
      Ca(i, n, r, t);
    }
    return n;
  },
  Ca = (e, t, n, r) => {
    let i = e.length;
    for (let a = 0; a < i; a++) {
      let i = e[a];
      wa(i, t, n, r);
    }
  },
  wa = (e, t, n, r) => {
    if (typeof e == `string`) {
      Ta(e, t, n);
      return;
    }
    if (typeof e == `function`) {
      Ea(e, t, n, r);
      return;
    }
    Da(e, t, n, r);
  },
  Ta = (e, t, n) => {
    let r = e === `` ? t : Oa(t, e);
    r.classGroupId = n;
  },
  Ea = (e, t, n, r) => {
    if (ka(e)) {
      Ca(e(r), t, n, r);
      return;
    }
    (t.validators === null && (t.validators = []), t.validators.push(pa(n, e)));
  },
  Da = (e, t, n, r) => {
    let i = Object.entries(e),
      a = i.length;
    for (let e = 0; e < a; e++) {
      let [a, o] = i[e];
      Ca(o, Oa(t, a), n, r);
    }
  },
  Oa = (e, t) => {
    let n = e,
      r = t.split(ha),
      i = r.length;
    for (let e = 0; e < i; e++) {
      let t = r[e],
        i = n.nextPart.get(t);
      (i || ((i = ma()), n.nextPart.set(t, i)), (n = i));
    }
    return n;
  },
  ka = (e) => `isThemeGetter` in e && e.isThemeGetter === !0,
  Aa = (e) => {
    if (e < 1) return { get: () => void 0, set: () => {} };
    let t = 0,
      n = Object.create(null),
      r = Object.create(null),
      i = (i, a) => {
        ((n[i] = a),
          t++,
          t > e && ((t = 0), (r = n), (n = Object.create(null))));
      };
    return {
      get(e) {
        let t = n[e];
        if (t !== void 0) return t;
        if ((t = r[e]) !== void 0) return (i(e, t), t);
      },
      set(e, t) {
        e in n ? (n[e] = t) : i(e, t);
      },
    };
  },
  ja = `!`,
  Ma = `:`,
  Na = [],
  Pa = (e, t, n, r, i) => ({
    modifiers: e,
    hasImportantModifier: t,
    baseClassName: n,
    maybePostfixModifierPosition: r,
    isExternal: i,
  }),
  Fa = (e) => {
    let { prefix: t, experimentalParseClassName: n } = e,
      r = (e) => {
        let t = [],
          n = 0,
          r = 0,
          i = 0,
          a,
          o = e.length;
        for (let s = 0; s < o; s++) {
          let o = e[s];
          if (n === 0 && r === 0) {
            if (o === Ma) {
              (t.push(e.slice(i, s)), (i = s + 1));
              continue;
            }
            if (o === `/`) {
              a = s;
              continue;
            }
          }
          o === `[`
            ? n++
            : o === `]`
              ? n--
              : o === `(`
                ? r++
                : o === `)` && r--;
        }
        let s = t.length === 0 ? e : e.slice(i),
          c = s,
          l = !1;
        s.endsWith(ja)
          ? ((c = s.slice(0, -1)), (l = !0))
          : s.startsWith(ja) && ((c = s.slice(1)), (l = !0));
        let u = a && a > i ? a - i : void 0;
        return Pa(t, l, c, u);
      };
    if (t) {
      let e = t + Ma,
        n = r;
      r = (t) =>
        t.startsWith(e) ? n(t.slice(e.length)) : Pa(Na, !1, t, void 0, !0);
    }
    if (n) {
      let e = r;
      r = (t) => n({ className: t, parseClassName: e });
    }
    return r;
  },
  Ia = (e) => {
    let t = new Map();
    return (
      e.orderSensitiveModifiers.forEach((e, n) => {
        t.set(e, 1e6 + n);
      }),
      (e) => {
        let n = [],
          r = [];
        for (let i = 0; i < e.length; i++) {
          let a = e[i],
            o = a[0] === `[`,
            s = t.has(a);
          o || s
            ? (r.length > 0 && (r.sort(), n.push(...r), (r = [])), n.push(a))
            : r.push(a);
        }
        return (r.length > 0 && (r.sort(), n.push(...r)), n);
      }
    );
  },
  La = (e) => ({
    cache: Aa(e.cacheSize),
    parseClassName: Fa(e),
    sortModifiers: Ia(e),
    postfixLookupClassGroupIds: Ra(e),
    ...va(e),
  }),
  Ra = (e) => {
    let t = Object.create(null),
      n = e.postfixLookupClassGroups;
    if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
    return t;
  },
  za = /\s+/,
  Ba = (e, t) => {
    let {
        parseClassName: n,
        getClassGroupId: r,
        getConflictingClassGroupIds: i,
        sortModifiers: a,
        postfixLookupClassGroupIds: o,
      } = t,
      s = [],
      c = e.trim().split(za),
      l = ``;
    for (let e = c.length - 1; e >= 0; --e) {
      let t = c[e],
        {
          isExternal: u,
          modifiers: d,
          hasImportantModifier: f,
          baseClassName: p,
          maybePostfixModifierPosition: m,
        } = n(t);
      if (u) {
        l = t + (l.length > 0 ? ` ` + l : l);
        continue;
      }
      let h = !!m,
        g;
      if (h) {
        g = r(p.substring(0, m));
        let e = g && o[g] ? r(p) : void 0;
        e && e !== g && ((g = e), (h = !1));
      } else g = r(p);
      if (!g) {
        if (!h) {
          l = t + (l.length > 0 ? ` ` + l : l);
          continue;
        }
        if (((g = r(p)), !g)) {
          l = t + (l.length > 0 ? ` ` + l : l);
          continue;
        }
        h = !1;
      }
      let _ = d.length === 0 ? `` : d.length === 1 ? d[0] : a(d).join(`:`),
        v = f ? _ + ja : _,
        y = v + g;
      if (s.indexOf(y) > -1) continue;
      s.push(y);
      let b = i(g, h);
      for (let e = 0; e < b.length; ++e) {
        let t = b[e];
        s.push(v + t);
      }
      l = t + (l.length > 0 ? ` ` + l : l);
    }
    return l;
  },
  Va = (...e) => {
    let t = 0,
      n,
      r,
      i = ``;
    for (; t < e.length; )
      (n = e[t++]) && (r = Ha(n)) && (i && (i += ` `), (i += r));
    return i;
  },
  Ha = (e) => {
    if (typeof e == `string`) return e;
    let t,
      n = ``;
    for (let r = 0; r < e.length; r++)
      e[r] && (t = Ha(e[r])) && (n && (n += ` `), (n += t));
    return n;
  },
  Ua = (e, ...t) => {
    let n,
      r,
      i,
      a,
      o = (o) => (
        (n = La(t.reduce((e, t) => t(e), e()))),
        (r = n.cache.get),
        (i = n.cache.set),
        (a = s),
        s(o)
      ),
      s = (e) => {
        let t = r(e);
        if (t) return t;
        let a = Ba(e, n);
        return (i(e, a), a);
      };
    return ((a = o), (...e) => a(Va(...e)));
  },
  Wa = [],
  Ga = (e) => {
    let t = (t) => t[e] || Wa;
    return ((t.isThemeGetter = !0), t);
  },
  Ka = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  qa = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  Ja = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
  Ya = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  Xa =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  Za = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  Qa = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  $a =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  eo = (e) => Ja.test(e),
  L = (e) => !!e && !Number.isNaN(Number(e)),
  to = (e) => !!e && Number.isInteger(Number(e)),
  no = (e) => e.endsWith(`%`) && L(e.slice(0, -1)),
  ro = (e) => Ya.test(e),
  io = () => !0,
  ao = (e) => Xa.test(e) && !Za.test(e),
  oo = () => !1,
  so = (e) => Qa.test(e),
  co = (e) => $a.test(e),
  lo = (e) => !R(e) && !V(e),
  uo = (e) =>
    e.startsWith(`@container`) &&
    ((e[10] === `/` && e[11] !== void 0) ||
      (e[11] === `s` && e[16] !== void 0 && e.startsWith(`-size/`, 10)) ||
      (e[11] === `n` && e[18] !== void 0 && e.startsWith(`-normal/`, 10))),
  fo = (e) => wo(e, Oo, oo),
  R = (e) => Ka.test(e),
  po = (e) => wo(e, ko, ao),
  mo = (e) => wo(e, Ao, L),
  z = (e) => wo(e, jo, io),
  B = (e) => wo(e, U, oo),
  ho = (e) => wo(e, Eo, oo),
  go = (e) => wo(e, Do, co),
  _o = (e) => wo(e, Mo, so),
  V = (e) => qa.test(e),
  vo = (e) => To(e, ko),
  yo = (e) => To(e, U),
  bo = (e) => To(e, Eo),
  xo = (e) => To(e, Oo),
  H = (e) => To(e, Do),
  So = (e) => To(e, Mo, !0),
  Co = (e) => To(e, jo, !0),
  wo = (e, t, n) => {
    let r = Ka.exec(e);
    return r ? (r[1] ? t(r[1]) : n(r[2])) : !1;
  },
  To = (e, t, n = !1) => {
    let r = qa.exec(e);
    return r ? (r[1] ? t(r[1]) : n) : !1;
  },
  Eo = (e) => e === `position` || e === `percentage`,
  Do = (e) => e === `image` || e === `url`,
  Oo = (e) => e === `length` || e === `size` || e === `bg-size`,
  ko = (e) => e === `length`,
  Ao = (e) => e === `number`,
  U = (e) => e === `family-name`,
  jo = (e) => e === `number` || e === `weight`,
  Mo = (e) => e === `shadow`,
  No = Ua(() => {
    let e = Ga(`color`),
      t = Ga(`font`),
      n = Ga(`text`),
      r = Ga(`font-weight`),
      i = Ga(`tracking`),
      a = Ga(`leading`),
      o = Ga(`breakpoint`),
      s = Ga(`container`),
      c = Ga(`spacing`),
      l = Ga(`radius`),
      u = Ga(`shadow`),
      d = Ga(`inset-shadow`),
      f = Ga(`text-shadow`),
      p = Ga(`drop-shadow`),
      m = Ga(`blur`),
      h = Ga(`perspective`),
      g = Ga(`aspect`),
      _ = Ga(`ease`),
      v = Ga(`animate`),
      y = () => [
        `auto`,
        `avoid`,
        `all`,
        `avoid-page`,
        `page`,
        `left`,
        `right`,
        `column`,
      ],
      b = () => [
        `center`,
        `top`,
        `bottom`,
        `left`,
        `right`,
        `top-left`,
        `left-top`,
        `top-right`,
        `right-top`,
        `bottom-right`,
        `right-bottom`,
        `bottom-left`,
        `left-bottom`,
      ],
      x = () => [...b(), V, R],
      S = () => [`auto`, `hidden`, `clip`, `visible`, `scroll`],
      C = () => [`auto`, `contain`, `none`],
      w = () => [V, R, c],
      T = () => [eo, `full`, `auto`, ...w()],
      ee = () => [to, `none`, `subgrid`, V, R],
      te = () => [`auto`, { span: [`full`, to, V, R] }, to, V, R],
      ne = () => [to, `auto`, V, R],
      re = () => [`auto`, `min`, `max`, `fr`, V, R],
      ie = () => [
        `start`,
        `end`,
        `center`,
        `between`,
        `around`,
        `evenly`,
        `stretch`,
        `baseline`,
        `center-safe`,
        `end-safe`,
      ],
      ae = () => [
        `start`,
        `end`,
        `center`,
        `stretch`,
        `center-safe`,
        `end-safe`,
      ],
      oe = () => [`auto`, ...w()],
      se = () => [
        eo,
        `auto`,
        `full`,
        `dvw`,
        `dvh`,
        `lvw`,
        `lvh`,
        `svw`,
        `svh`,
        `min`,
        `max`,
        `fit`,
        ...w(),
      ],
      E = () => [
        eo,
        `screen`,
        `full`,
        `dvw`,
        `lvw`,
        `svw`,
        `min`,
        `max`,
        `fit`,
        ...w(),
      ],
      D = () => [
        eo,
        `screen`,
        `full`,
        `lh`,
        `dvh`,
        `lvh`,
        `svh`,
        `min`,
        `max`,
        `fit`,
        ...w(),
      ],
      O = () => [e, V, R],
      ce = () => [...b(), bo, ho, { position: [V, R] }],
      le = () => [`no-repeat`, { repeat: [``, `x`, `y`, `space`, `round`] }],
      ue = () => [`auto`, `cover`, `contain`, xo, fo, { size: [V, R] }],
      de = () => [no, vo, po],
      k = () => [``, `none`, `full`, l, V, R],
      A = () => [``, L, vo, po],
      fe = () => [`solid`, `dashed`, `dotted`, `double`],
      pe = () => [
        `normal`,
        `multiply`,
        `screen`,
        `overlay`,
        `darken`,
        `lighten`,
        `color-dodge`,
        `color-burn`,
        `hard-light`,
        `soft-light`,
        `difference`,
        `exclusion`,
        `hue`,
        `saturation`,
        `color`,
        `luminosity`,
      ],
      j = () => [L, no, bo, ho],
      me = () => [``, `none`, m, V, R],
      he = () => [`none`, L, V, R],
      ge = () => [`none`, L, V, R],
      _e = () => [L, V, R],
      ve = () => [eo, `full`, ...w()];
    return {
      cacheSize: 500,
      theme: {
        animate: [`spin`, `ping`, `pulse`, `bounce`],
        aspect: [`video`],
        blur: [ro],
        breakpoint: [ro],
        color: [io],
        container: [ro],
        "drop-shadow": [ro],
        ease: [`in`, `out`, `in-out`],
        font: [lo],
        "font-weight": [
          `thin`,
          `extralight`,
          `light`,
          `normal`,
          `medium`,
          `semibold`,
          `bold`,
          `extrabold`,
          `black`,
        ],
        "inset-shadow": [ro],
        leading: [`none`, `tight`, `snug`, `normal`, `relaxed`, `loose`],
        perspective: [
          `dramatic`,
          `near`,
          `normal`,
          `midrange`,
          `distant`,
          `none`,
        ],
        radius: [ro],
        shadow: [ro],
        spacing: [`px`, L],
        text: [ro],
        "text-shadow": [ro],
        tracking: [`tighter`, `tight`, `normal`, `wide`, `wider`, `widest`],
      },
      classGroups: {
        aspect: [{ aspect: [`auto`, `square`, eo, R, V, g] }],
        container: [`container`],
        "container-type": [{ "@container": [``, `normal`, `size`, V, R] }],
        "container-named": [uo],
        columns: [{ columns: [L, R, V, s] }],
        "break-after": [{ "break-after": y() }],
        "break-before": [{ "break-before": y() }],
        "break-inside": [
          { "break-inside": [`auto`, `avoid`, `avoid-page`, `avoid-column`] },
        ],
        "box-decoration": [{ "box-decoration": [`slice`, `clone`] }],
        box: [{ box: [`border`, `content`] }],
        display: [
          `block`,
          `inline-block`,
          `inline`,
          `flex`,
          `inline-flex`,
          `table`,
          `inline-table`,
          `table-caption`,
          `table-cell`,
          `table-column`,
          `table-column-group`,
          `table-footer-group`,
          `table-header-group`,
          `table-row-group`,
          `table-row`,
          `flow-root`,
          `grid`,
          `inline-grid`,
          `contents`,
          `list-item`,
          `hidden`,
        ],
        sr: [`sr-only`, `not-sr-only`],
        float: [{ float: [`right`, `left`, `none`, `start`, `end`] }],
        clear: [{ clear: [`left`, `right`, `both`, `none`, `start`, `end`] }],
        isolation: [`isolate`, `isolation-auto`],
        "object-fit": [
          { object: [`contain`, `cover`, `fill`, `none`, `scale-down`] },
        ],
        "object-position": [{ object: x() }],
        overflow: [{ overflow: S() }],
        "overflow-x": [{ "overflow-x": S() }],
        "overflow-y": [{ "overflow-y": S() }],
        overscroll: [{ overscroll: C() }],
        "overscroll-x": [{ "overscroll-x": C() }],
        "overscroll-y": [{ "overscroll-y": C() }],
        position: [`static`, `fixed`, `absolute`, `relative`, `sticky`],
        inset: [{ inset: T() }],
        "inset-x": [{ "inset-x": T() }],
        "inset-y": [{ "inset-y": T() }],
        start: [{ "inset-s": T(), start: T() }],
        end: [{ "inset-e": T(), end: T() }],
        "inset-bs": [{ "inset-bs": T() }],
        "inset-be": [{ "inset-be": T() }],
        top: [{ top: T() }],
        right: [{ right: T() }],
        bottom: [{ bottom: T() }],
        left: [{ left: T() }],
        visibility: [`visible`, `invisible`, `collapse`],
        z: [{ z: [to, `auto`, V, R] }],
        basis: [{ basis: [eo, `full`, `auto`, s, ...w()] }],
        "flex-direction": [
          { flex: [`row`, `row-reverse`, `col`, `col-reverse`] },
        ],
        "flex-wrap": [{ flex: [`nowrap`, `wrap`, `wrap-reverse`] }],
        flex: [{ flex: [L, eo, `auto`, `initial`, `none`, R] }],
        grow: [{ grow: [``, L, V, R] }],
        shrink: [{ shrink: [``, L, V, R] }],
        order: [{ order: [to, `first`, `last`, `none`, V, R] }],
        "grid-cols": [{ "grid-cols": ee() }],
        "col-start-end": [{ col: te() }],
        "col-start": [{ "col-start": ne() }],
        "col-end": [{ "col-end": ne() }],
        "grid-rows": [{ "grid-rows": ee() }],
        "row-start-end": [{ row: te() }],
        "row-start": [{ "row-start": ne() }],
        "row-end": [{ "row-end": ne() }],
        "grid-flow": [
          { "grid-flow": [`row`, `col`, `dense`, `row-dense`, `col-dense`] },
        ],
        "auto-cols": [{ "auto-cols": re() }],
        "auto-rows": [{ "auto-rows": re() }],
        gap: [{ gap: w() }],
        "gap-x": [{ "gap-x": w() }],
        "gap-y": [{ "gap-y": w() }],
        "justify-content": [{ justify: [...ie(), `normal`] }],
        "justify-items": [{ "justify-items": [...ae(), `normal`] }],
        "justify-self": [{ "justify-self": [`auto`, ...ae()] }],
        "align-content": [{ content: [`normal`, ...ie()] }],
        "align-items": [{ items: [...ae(), { baseline: [``, `last`] }] }],
        "align-self": [{ self: [`auto`, ...ae(), { baseline: [``, `last`] }] }],
        "place-content": [{ "place-content": ie() }],
        "place-items": [{ "place-items": [...ae(), `baseline`] }],
        "place-self": [{ "place-self": [`auto`, ...ae()] }],
        p: [{ p: w() }],
        px: [{ px: w() }],
        py: [{ py: w() }],
        ps: [{ ps: w() }],
        pe: [{ pe: w() }],
        pbs: [{ pbs: w() }],
        pbe: [{ pbe: w() }],
        pt: [{ pt: w() }],
        pr: [{ pr: w() }],
        pb: [{ pb: w() }],
        pl: [{ pl: w() }],
        m: [{ m: oe() }],
        mx: [{ mx: oe() }],
        my: [{ my: oe() }],
        ms: [{ ms: oe() }],
        me: [{ me: oe() }],
        mbs: [{ mbs: oe() }],
        mbe: [{ mbe: oe() }],
        mt: [{ mt: oe() }],
        mr: [{ mr: oe() }],
        mb: [{ mb: oe() }],
        ml: [{ ml: oe() }],
        "space-x": [{ "space-x": w() }],
        "space-x-reverse": [`space-x-reverse`],
        "space-y": [{ "space-y": w() }],
        "space-y-reverse": [`space-y-reverse`],
        size: [{ size: se() }],
        "inline-size": [{ inline: [`auto`, ...E()] }],
        "min-inline-size": [{ "min-inline": [`auto`, ...E()] }],
        "max-inline-size": [{ "max-inline": [`none`, ...E()] }],
        "block-size": [{ block: [`auto`, ...D()] }],
        "min-block-size": [{ "min-block": [`auto`, ...D()] }],
        "max-block-size": [{ "max-block": [`none`, ...D()] }],
        w: [{ w: [s, `screen`, ...se()] }],
        "min-w": [{ "min-w": [s, `screen`, `none`, ...se()] }],
        "max-w": [
          { "max-w": [s, `screen`, `none`, `prose`, { screen: [o] }, ...se()] },
        ],
        h: [{ h: [`screen`, `lh`, ...se()] }],
        "min-h": [{ "min-h": [`screen`, `lh`, `none`, ...se()] }],
        "max-h": [{ "max-h": [`screen`, `lh`, ...se()] }],
        "font-size": [{ text: [`base`, n, vo, po] }],
        "font-smoothing": [`antialiased`, `subpixel-antialiased`],
        "font-style": [`italic`, `not-italic`],
        "font-weight": [{ font: [r, Co, z] }],
        "font-stretch": [
          {
            "font-stretch": [
              `ultra-condensed`,
              `extra-condensed`,
              `condensed`,
              `semi-condensed`,
              `normal`,
              `semi-expanded`,
              `expanded`,
              `extra-expanded`,
              `ultra-expanded`,
              no,
              R,
            ],
          },
        ],
        "font-family": [{ font: [yo, B, t] }],
        "font-features": [{ "font-features": [R] }],
        "fvn-normal": [`normal-nums`],
        "fvn-ordinal": [`ordinal`],
        "fvn-slashed-zero": [`slashed-zero`],
        "fvn-figure": [`lining-nums`, `oldstyle-nums`],
        "fvn-spacing": [`proportional-nums`, `tabular-nums`],
        "fvn-fraction": [`diagonal-fractions`, `stacked-fractions`],
        tracking: [{ tracking: [i, V, R] }],
        "line-clamp": [{ "line-clamp": [L, `none`, V, mo] }],
        leading: [{ leading: [a, ...w()] }],
        "list-image": [{ "list-image": [`none`, V, R] }],
        "list-style-position": [{ list: [`inside`, `outside`] }],
        "list-style-type": [{ list: [`disc`, `decimal`, `none`, V, R] }],
        "text-alignment": [
          { text: [`left`, `center`, `right`, `justify`, `start`, `end`] },
        ],
        "placeholder-color": [{ placeholder: O() }],
        "text-color": [{ text: O() }],
        "text-decoration": [
          `underline`,
          `overline`,
          `line-through`,
          `no-underline`,
        ],
        "text-decoration-style": [{ decoration: [...fe(), `wavy`] }],
        "text-decoration-thickness": [
          { decoration: [L, `from-font`, `auto`, V, po] },
        ],
        "text-decoration-color": [{ decoration: O() }],
        "underline-offset": [{ "underline-offset": [L, `auto`, V, R] }],
        "text-transform": [
          `uppercase`,
          `lowercase`,
          `capitalize`,
          `normal-case`,
        ],
        "text-overflow": [`truncate`, `text-ellipsis`, `text-clip`],
        "text-wrap": [{ text: [`wrap`, `nowrap`, `balance`, `pretty`] }],
        indent: [{ indent: w() }],
        "tab-size": [{ tab: [to, V, R] }],
        "vertical-align": [
          {
            align: [
              `baseline`,
              `top`,
              `middle`,
              `bottom`,
              `text-top`,
              `text-bottom`,
              `sub`,
              `super`,
              V,
              R,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              `normal`,
              `nowrap`,
              `pre`,
              `pre-line`,
              `pre-wrap`,
              `break-spaces`,
            ],
          },
        ],
        break: [{ break: [`normal`, `words`, `all`, `keep`] }],
        wrap: [{ wrap: [`break-word`, `anywhere`, `normal`] }],
        hyphens: [{ hyphens: [`none`, `manual`, `auto`] }],
        content: [{ content: [`none`, V, R] }],
        "bg-attachment": [{ bg: [`fixed`, `local`, `scroll`] }],
        "bg-clip": [{ "bg-clip": [`border`, `padding`, `content`, `text`] }],
        "bg-origin": [{ "bg-origin": [`border`, `padding`, `content`] }],
        "bg-position": [{ bg: ce() }],
        "bg-repeat": [{ bg: le() }],
        "bg-size": [{ bg: ue() }],
        "bg-image": [
          {
            bg: [
              `none`,
              {
                linear: [
                  { to: [`t`, `tr`, `r`, `br`, `b`, `bl`, `l`, `tl`] },
                  to,
                  V,
                  R,
                ],
                radial: [``, V, R],
                conic: [to, V, R],
              },
              H,
              go,
            ],
          },
        ],
        "bg-color": [{ bg: O() }],
        "gradient-from-pos": [{ from: de() }],
        "gradient-via-pos": [{ via: de() }],
        "gradient-to-pos": [{ to: de() }],
        "gradient-from": [{ from: O() }],
        "gradient-via": [{ via: O() }],
        "gradient-to": [{ to: O() }],
        rounded: [{ rounded: k() }],
        "rounded-s": [{ "rounded-s": k() }],
        "rounded-e": [{ "rounded-e": k() }],
        "rounded-t": [{ "rounded-t": k() }],
        "rounded-r": [{ "rounded-r": k() }],
        "rounded-b": [{ "rounded-b": k() }],
        "rounded-l": [{ "rounded-l": k() }],
        "rounded-ss": [{ "rounded-ss": k() }],
        "rounded-se": [{ "rounded-se": k() }],
        "rounded-ee": [{ "rounded-ee": k() }],
        "rounded-es": [{ "rounded-es": k() }],
        "rounded-tl": [{ "rounded-tl": k() }],
        "rounded-tr": [{ "rounded-tr": k() }],
        "rounded-br": [{ "rounded-br": k() }],
        "rounded-bl": [{ "rounded-bl": k() }],
        "border-w": [{ border: A() }],
        "border-w-x": [{ "border-x": A() }],
        "border-w-y": [{ "border-y": A() }],
        "border-w-s": [{ "border-s": A() }],
        "border-w-e": [{ "border-e": A() }],
        "border-w-bs": [{ "border-bs": A() }],
        "border-w-be": [{ "border-be": A() }],
        "border-w-t": [{ "border-t": A() }],
        "border-w-r": [{ "border-r": A() }],
        "border-w-b": [{ "border-b": A() }],
        "border-w-l": [{ "border-l": A() }],
        "divide-x": [{ "divide-x": A() }],
        "divide-x-reverse": [`divide-x-reverse`],
        "divide-y": [{ "divide-y": A() }],
        "divide-y-reverse": [`divide-y-reverse`],
        "border-style": [{ border: [...fe(), `hidden`, `none`] }],
        "divide-style": [{ divide: [...fe(), `hidden`, `none`] }],
        "border-color": [{ border: O() }],
        "border-color-x": [{ "border-x": O() }],
        "border-color-y": [{ "border-y": O() }],
        "border-color-s": [{ "border-s": O() }],
        "border-color-e": [{ "border-e": O() }],
        "border-color-bs": [{ "border-bs": O() }],
        "border-color-be": [{ "border-be": O() }],
        "border-color-t": [{ "border-t": O() }],
        "border-color-r": [{ "border-r": O() }],
        "border-color-b": [{ "border-b": O() }],
        "border-color-l": [{ "border-l": O() }],
        "divide-color": [{ divide: O() }],
        "outline-style": [{ outline: [...fe(), `none`, `hidden`] }],
        "outline-offset": [{ "outline-offset": [L, V, R] }],
        "outline-w": [{ outline: [``, L, vo, po] }],
        "outline-color": [{ outline: O() }],
        shadow: [{ shadow: [``, `none`, u, So, _o] }],
        "shadow-color": [{ shadow: O() }],
        "inset-shadow": [{ "inset-shadow": [`none`, d, So, _o] }],
        "inset-shadow-color": [{ "inset-shadow": O() }],
        "ring-w": [{ ring: A() }],
        "ring-w-inset": [`ring-inset`],
        "ring-color": [{ ring: O() }],
        "ring-offset-w": [{ "ring-offset": [L, po] }],
        "ring-offset-color": [{ "ring-offset": O() }],
        "inset-ring-w": [{ "inset-ring": A() }],
        "inset-ring-color": [{ "inset-ring": O() }],
        "text-shadow": [{ "text-shadow": [`none`, f, So, _o] }],
        "text-shadow-color": [{ "text-shadow": O() }],
        opacity: [{ opacity: [L, V, R] }],
        "mix-blend": [
          { "mix-blend": [...pe(), `plus-darker`, `plus-lighter`] },
        ],
        "bg-blend": [{ "bg-blend": pe() }],
        "mask-clip": [
          {
            "mask-clip": [
              `border`,
              `padding`,
              `content`,
              `fill`,
              `stroke`,
              `view`,
            ],
          },
          `mask-no-clip`,
        ],
        "mask-composite": [
          { mask: [`add`, `subtract`, `intersect`, `exclude`] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [L] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": j() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": j() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": O() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": O() }],
        "mask-image-t-from-pos": [{ "mask-t-from": j() }],
        "mask-image-t-to-pos": [{ "mask-t-to": j() }],
        "mask-image-t-from-color": [{ "mask-t-from": O() }],
        "mask-image-t-to-color": [{ "mask-t-to": O() }],
        "mask-image-r-from-pos": [{ "mask-r-from": j() }],
        "mask-image-r-to-pos": [{ "mask-r-to": j() }],
        "mask-image-r-from-color": [{ "mask-r-from": O() }],
        "mask-image-r-to-color": [{ "mask-r-to": O() }],
        "mask-image-b-from-pos": [{ "mask-b-from": j() }],
        "mask-image-b-to-pos": [{ "mask-b-to": j() }],
        "mask-image-b-from-color": [{ "mask-b-from": O() }],
        "mask-image-b-to-color": [{ "mask-b-to": O() }],
        "mask-image-l-from-pos": [{ "mask-l-from": j() }],
        "mask-image-l-to-pos": [{ "mask-l-to": j() }],
        "mask-image-l-from-color": [{ "mask-l-from": O() }],
        "mask-image-l-to-color": [{ "mask-l-to": O() }],
        "mask-image-x-from-pos": [{ "mask-x-from": j() }],
        "mask-image-x-to-pos": [{ "mask-x-to": j() }],
        "mask-image-x-from-color": [{ "mask-x-from": O() }],
        "mask-image-x-to-color": [{ "mask-x-to": O() }],
        "mask-image-y-from-pos": [{ "mask-y-from": j() }],
        "mask-image-y-to-pos": [{ "mask-y-to": j() }],
        "mask-image-y-from-color": [{ "mask-y-from": O() }],
        "mask-image-y-to-color": [{ "mask-y-to": O() }],
        "mask-image-radial": [{ "mask-radial": [V, R] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": j() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": j() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": O() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": O() }],
        "mask-image-radial-shape": [{ "mask-radial": [`circle`, `ellipse`] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: [`side`, `corner`], farthest: [`side`, `corner`] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": b() }],
        "mask-image-conic-pos": [{ "mask-conic": [L] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": j() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": j() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": O() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": O() }],
        "mask-mode": [{ mask: [`alpha`, `luminance`, `match`] }],
        "mask-origin": [
          {
            "mask-origin": [
              `border`,
              `padding`,
              `content`,
              `fill`,
              `stroke`,
              `view`,
            ],
          },
        ],
        "mask-position": [{ mask: ce() }],
        "mask-repeat": [{ mask: le() }],
        "mask-size": [{ mask: ue() }],
        "mask-type": [{ "mask-type": [`alpha`, `luminance`] }],
        "mask-image": [{ mask: [`none`, V, R] }],
        filter: [{ filter: [``, `none`, V, R] }],
        blur: [{ blur: me() }],
        brightness: [{ brightness: [L, V, R] }],
        contrast: [{ contrast: [L, V, R] }],
        "drop-shadow": [{ "drop-shadow": [``, `none`, p, So, _o] }],
        "drop-shadow-color": [{ "drop-shadow": O() }],
        grayscale: [{ grayscale: [``, L, V, R] }],
        "hue-rotate": [{ "hue-rotate": [L, V, R] }],
        invert: [{ invert: [``, L, V, R] }],
        saturate: [{ saturate: [L, V, R] }],
        sepia: [{ sepia: [``, L, V, R] }],
        "backdrop-filter": [{ "backdrop-filter": [``, `none`, V, R] }],
        "backdrop-blur": [{ "backdrop-blur": me() }],
        "backdrop-brightness": [{ "backdrop-brightness": [L, V, R] }],
        "backdrop-contrast": [{ "backdrop-contrast": [L, V, R] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": [``, L, V, R] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [L, V, R] }],
        "backdrop-invert": [{ "backdrop-invert": [``, L, V, R] }],
        "backdrop-opacity": [{ "backdrop-opacity": [L, V, R] }],
        "backdrop-saturate": [{ "backdrop-saturate": [L, V, R] }],
        "backdrop-sepia": [{ "backdrop-sepia": [``, L, V, R] }],
        "border-collapse": [{ border: [`collapse`, `separate`] }],
        "border-spacing": [{ "border-spacing": w() }],
        "border-spacing-x": [{ "border-spacing-x": w() }],
        "border-spacing-y": [{ "border-spacing-y": w() }],
        "table-layout": [{ table: [`auto`, `fixed`] }],
        caption: [{ caption: [`top`, `bottom`] }],
        transition: [
          {
            transition: [
              ``,
              `all`,
              `colors`,
              `opacity`,
              `shadow`,
              `transform`,
              `none`,
              V,
              R,
            ],
          },
        ],
        "transition-behavior": [{ transition: [`normal`, `discrete`] }],
        duration: [{ duration: [L, `initial`, V, R] }],
        ease: [{ ease: [`linear`, `initial`, _, V, R] }],
        delay: [{ delay: [L, V, R] }],
        animate: [{ animate: [`none`, v, V, R] }],
        backface: [{ backface: [`hidden`, `visible`] }],
        perspective: [{ perspective: [h, V, R] }],
        "perspective-origin": [{ "perspective-origin": x() }],
        rotate: [{ rotate: he() }],
        "rotate-x": [{ "rotate-x": he() }],
        "rotate-y": [{ "rotate-y": he() }],
        "rotate-z": [{ "rotate-z": he() }],
        scale: [{ scale: ge() }],
        "scale-x": [{ "scale-x": ge() }],
        "scale-y": [{ "scale-y": ge() }],
        "scale-z": [{ "scale-z": ge() }],
        "scale-3d": [`scale-3d`],
        skew: [{ skew: _e() }],
        "skew-x": [{ "skew-x": _e() }],
        "skew-y": [{ "skew-y": _e() }],
        transform: [{ transform: [V, R, ``, `none`, `gpu`, `cpu`] }],
        "transform-origin": [{ origin: x() }],
        "transform-style": [{ transform: [`3d`, `flat`] }],
        translate: [{ translate: ve() }],
        "translate-x": [{ "translate-x": ve() }],
        "translate-y": [{ "translate-y": ve() }],
        "translate-z": [{ "translate-z": ve() }],
        "translate-none": [`translate-none`],
        zoom: [{ zoom: [to, V, R] }],
        accent: [{ accent: O() }],
        appearance: [{ appearance: [`none`, `auto`] }],
        "caret-color": [{ caret: O() }],
        "color-scheme": [
          {
            scheme: [
              `normal`,
              `dark`,
              `light`,
              `light-dark`,
              `only-dark`,
              `only-light`,
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              `auto`,
              `default`,
              `pointer`,
              `wait`,
              `text`,
              `move`,
              `help`,
              `not-allowed`,
              `none`,
              `context-menu`,
              `progress`,
              `cell`,
              `crosshair`,
              `vertical-text`,
              `alias`,
              `copy`,
              `no-drop`,
              `grab`,
              `grabbing`,
              `all-scroll`,
              `col-resize`,
              `row-resize`,
              `n-resize`,
              `e-resize`,
              `s-resize`,
              `w-resize`,
              `ne-resize`,
              `nw-resize`,
              `se-resize`,
              `sw-resize`,
              `ew-resize`,
              `ns-resize`,
              `nesw-resize`,
              `nwse-resize`,
              `zoom-in`,
              `zoom-out`,
              V,
              R,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": [`fixed`, `content`] }],
        "pointer-events": [{ "pointer-events": [`auto`, `none`] }],
        resize: [{ resize: [`none`, ``, `y`, `x`] }],
        "scroll-behavior": [{ scroll: [`auto`, `smooth`] }],
        "scrollbar-thumb-color": [{ "scrollbar-thumb": O() }],
        "scrollbar-track-color": [{ "scrollbar-track": O() }],
        "scrollbar-gutter": [
          { "scrollbar-gutter": [`auto`, `stable`, `both`] },
        ],
        "scrollbar-w": [{ scrollbar: [`auto`, `thin`, `none`] }],
        "scroll-m": [{ "scroll-m": w() }],
        "scroll-mx": [{ "scroll-mx": w() }],
        "scroll-my": [{ "scroll-my": w() }],
        "scroll-ms": [{ "scroll-ms": w() }],
        "scroll-me": [{ "scroll-me": w() }],
        "scroll-mbs": [{ "scroll-mbs": w() }],
        "scroll-mbe": [{ "scroll-mbe": w() }],
        "scroll-mt": [{ "scroll-mt": w() }],
        "scroll-mr": [{ "scroll-mr": w() }],
        "scroll-mb": [{ "scroll-mb": w() }],
        "scroll-ml": [{ "scroll-ml": w() }],
        "scroll-p": [{ "scroll-p": w() }],
        "scroll-px": [{ "scroll-px": w() }],
        "scroll-py": [{ "scroll-py": w() }],
        "scroll-ps": [{ "scroll-ps": w() }],
        "scroll-pe": [{ "scroll-pe": w() }],
        "scroll-pbs": [{ "scroll-pbs": w() }],
        "scroll-pbe": [{ "scroll-pbe": w() }],
        "scroll-pt": [{ "scroll-pt": w() }],
        "scroll-pr": [{ "scroll-pr": w() }],
        "scroll-pb": [{ "scroll-pb": w() }],
        "scroll-pl": [{ "scroll-pl": w() }],
        "snap-align": [{ snap: [`start`, `end`, `center`, `align-none`] }],
        "snap-stop": [{ snap: [`normal`, `always`] }],
        "snap-type": [{ snap: [`none`, `x`, `y`, `both`] }],
        "snap-strictness": [{ snap: [`mandatory`, `proximity`] }],
        touch: [{ touch: [`auto`, `none`, `manipulation`] }],
        "touch-x": [{ "touch-pan": [`x`, `left`, `right`] }],
        "touch-y": [{ "touch-pan": [`y`, `up`, `down`] }],
        "touch-pz": [`touch-pinch-zoom`],
        select: [{ select: [`none`, `text`, `all`, `auto`] }],
        "will-change": [
          { "will-change": [`auto`, `scroll`, `contents`, `transform`, V, R] },
        ],
        fill: [{ fill: [`none`, ...O()] }],
        "stroke-w": [{ stroke: [L, vo, po, mo] }],
        stroke: [{ stroke: [`none`, ...O()] }],
        "forced-color-adjust": [{ "forced-color-adjust": [`auto`, `none`] }],
      },
      conflictingClassGroups: {
        "container-named": [`container-type`],
        overflow: [`overflow-x`, `overflow-y`],
        overscroll: [`overscroll-x`, `overscroll-y`],
        inset: [
          `inset-x`,
          `inset-y`,
          `inset-bs`,
          `inset-be`,
          `start`,
          `end`,
          `top`,
          `right`,
          `bottom`,
          `left`,
        ],
        "inset-x": [`right`, `left`],
        "inset-y": [`top`, `bottom`],
        flex: [`basis`, `grow`, `shrink`],
        gap: [`gap-x`, `gap-y`],
        p: [`px`, `py`, `ps`, `pe`, `pbs`, `pbe`, `pt`, `pr`, `pb`, `pl`],
        px: [`pr`, `pl`],
        py: [`pt`, `pb`],
        m: [`mx`, `my`, `ms`, `me`, `mbs`, `mbe`, `mt`, `mr`, `mb`, `ml`],
        mx: [`mr`, `ml`],
        my: [`mt`, `mb`],
        size: [`w`, `h`],
        "font-size": [`leading`],
        "fvn-normal": [
          `fvn-ordinal`,
          `fvn-slashed-zero`,
          `fvn-figure`,
          `fvn-spacing`,
          `fvn-fraction`,
        ],
        "fvn-ordinal": [`fvn-normal`],
        "fvn-slashed-zero": [`fvn-normal`],
        "fvn-figure": [`fvn-normal`],
        "fvn-spacing": [`fvn-normal`],
        "fvn-fraction": [`fvn-normal`],
        "line-clamp": [`display`, `overflow`],
        rounded: [
          `rounded-s`,
          `rounded-e`,
          `rounded-t`,
          `rounded-r`,
          `rounded-b`,
          `rounded-l`,
          `rounded-ss`,
          `rounded-se`,
          `rounded-ee`,
          `rounded-es`,
          `rounded-tl`,
          `rounded-tr`,
          `rounded-br`,
          `rounded-bl`,
        ],
        "rounded-s": [`rounded-ss`, `rounded-es`],
        "rounded-e": [`rounded-se`, `rounded-ee`],
        "rounded-t": [`rounded-tl`, `rounded-tr`],
        "rounded-r": [`rounded-tr`, `rounded-br`],
        "rounded-b": [`rounded-br`, `rounded-bl`],
        "rounded-l": [`rounded-tl`, `rounded-bl`],
        "border-spacing": [`border-spacing-x`, `border-spacing-y`],
        "border-w": [
          `border-w-x`,
          `border-w-y`,
          `border-w-s`,
          `border-w-e`,
          `border-w-bs`,
          `border-w-be`,
          `border-w-t`,
          `border-w-r`,
          `border-w-b`,
          `border-w-l`,
        ],
        "border-w-x": [`border-w-r`, `border-w-l`],
        "border-w-y": [`border-w-t`, `border-w-b`],
        "border-color": [
          `border-color-x`,
          `border-color-y`,
          `border-color-s`,
          `border-color-e`,
          `border-color-bs`,
          `border-color-be`,
          `border-color-t`,
          `border-color-r`,
          `border-color-b`,
          `border-color-l`,
        ],
        "border-color-x": [`border-color-r`, `border-color-l`],
        "border-color-y": [`border-color-t`, `border-color-b`],
        translate: [`translate-x`, `translate-y`, `translate-none`],
        "translate-none": [
          `translate`,
          `translate-x`,
          `translate-y`,
          `translate-z`,
        ],
        "scroll-m": [
          `scroll-mx`,
          `scroll-my`,
          `scroll-ms`,
          `scroll-me`,
          `scroll-mbs`,
          `scroll-mbe`,
          `scroll-mt`,
          `scroll-mr`,
          `scroll-mb`,
          `scroll-ml`,
        ],
        "scroll-mx": [`scroll-mr`, `scroll-ml`],
        "scroll-my": [`scroll-mt`, `scroll-mb`],
        "scroll-p": [
          `scroll-px`,
          `scroll-py`,
          `scroll-ps`,
          `scroll-pe`,
          `scroll-pbs`,
          `scroll-pbe`,
          `scroll-pt`,
          `scroll-pr`,
          `scroll-pb`,
          `scroll-pl`,
        ],
        "scroll-px": [`scroll-pr`, `scroll-pl`],
        "scroll-py": [`scroll-pt`, `scroll-pb`],
        touch: [`touch-x`, `touch-y`, `touch-pz`],
        "touch-x": [`touch`],
        "touch-y": [`touch`],
        "touch-pz": [`touch`],
      },
      conflictingClassGroupModifiers: { "font-size": [`leading`] },
      postfixLookupClassGroups: [`container-type`],
      orderSensitiveModifiers: [
        `*`,
        `**`,
        `after`,
        `backdrop`,
        `before`,
        `details-content`,
        `file`,
        `first-letter`,
        `first-line`,
        `marker`,
        `placeholder`,
        `selection`,
      ],
    };
  });
function Po(...e) {
  return No(ca(e));
}
var Fo = da(
    `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0`,
    {
      variants: {
        variant: {
          default: `bg-primary text-primary-foreground shadow hover:bg-primary/90`,
          destructive: `bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90`,
          outline: `border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground`,
          secondary: `bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80`,
          ghost: `hover:bg-accent hover:text-accent-foreground`,
          link: `text-primary underline-offset-4 hover:underline`,
        },
        size: {
          default: `h-9 px-4 py-2`,
          sm: `h-8 rounded-md px-3 text-xs`,
          lg: `h-10 rounded-md px-8`,
          icon: `h-9 w-9`,
        },
      },
      defaultVariants: { variant: `default`, size: `default` },
    },
  ),
  Io = N.forwardRef(
    ({ className: e, variant: t, size: n, asChild: r = !1, ...i }, a) =>
      (0, P.jsx)(r ? Ji : `button`, {
        className: Po(Fo({ variant: t, size: n, className: e })),
        ref: a,
        ...i,
      }),
  );
Io.displayName = `Button`;
var Lo = {
    version: 1,
    asset_id: `6850c195-d0bb-424a-b471-e04d07832fe9`,
    project_id: `55ff09be-c1b4-4eed-8e67-348bfc7aaea6`,
    url: `/media/academy-ambience.mp3`,
    r2_key: `a/v1/55ff09be-c1b4-4eed-8e67-348bfc7aaea6/6850c195-d0bb-424a-b471-e04d07832fe9/academy-ambience.mp3`,
    original_filename: `academy-ambience.mp3`,
    size: 1200724,
    content_type: `audio/mpeg`,
    created_at: `2026-10-20T10:02:12Z`,
  },
  Ro = {
    started: !1,
    playing: !1,
    error: !1,
    blocked: !1,
    videoPlaying: !1,
    opening: !1,
    muted: !1,
  },
  zo = Ro,
  Bo = null,
  Vo = !1,
  Ho = 0,
  Uo,
  Wo = new Set(),
  Go = new Set(),
  Ko = 0.25,
  qo = `ima:ambience-preference`;
function Jo(e) {
  ((zo = { ...zo, ...e }), Go.forEach((e) => e()));
}
function Yo() {
  ((Ho += 1), clearTimeout(Uo));
}
function Xo() {
  (Yo(), Bo?.pause(), Jo({ playing: !1 }));
}
function Zo(e) {
  try {
    window.sessionStorage.setItem(qo, e ? `muted` : `enabled`);
  } catch {}
  Jo({ muted: e });
}
function Qo() {
  if (Bo) return Bo;
  let e = new Audio(Lo.url);
  return (
    (e.loop = !0),
    (e.volume = Ko),
    e.addEventListener(`playing`, () => {
      if (zo.videoPlaying || zo.muted) {
        Xo();
        return;
      }
      Jo({ started: !0, playing: !0, blocked: !1, error: !1 });
    }),
    e.addEventListener(`pause`, () => Jo({ playing: !1 })),
    e.addEventListener(`waiting`, () => Jo({ playing: !1 })),
    e.addEventListener(`error`, () => {
      (Yo(), Jo({ error: !0, playing: !1 }));
    }),
    (Bo = e),
    e
  );
}
async function $o(e = !0) {
  if ((e && (is(), Zo(!1)), zo.videoPlaying || zo.muted)) return;
  Yo();
  let t = Ho,
    n = Qo();
  n.volume = 0.01;
  try {
    if ((await n.play(), t !== Ho || zo.videoPlaying || zo.muted)) return;
    Jo({ started: !0, playing: !n.paused, blocked: !1, error: !1 });
    let e = () => {
      t !== Ho ||
        n.paused ||
        zo.videoPlaying ||
        zo.muted ||
        ((n.volume = Math.min(Ko, n.volume + 0.02)),
        n.volume < Ko && (Uo = setTimeout(e, 60)));
    };
    e();
  } catch (e) {
    if (t !== Ho) return;
    let n = e instanceof DOMException && e.name === `NotAllowedError`;
    Jo({ playing: !1, blocked: n, error: !n });
  }
}
function es() {
  if (!Vo) {
    Vo = !0;
    try {
      Jo({ muted: window.sessionStorage.getItem(qo) === `muted` });
    } catch {}
    zo.muted || $o(!1);
  }
}
function ts() {
  (Zo(!0), Xo());
}
function ns() {
  return zo.playing ? ts() : $o();
}
function rs(e) {
  Jo({ opening: e });
}
function is() {
  (Wo.forEach((e) => e.pause()), Jo({ videoPlaying: !1 }));
}
function as(e) {
  Wo.add(e);
  let t = () => {
      let e = zo.videoPlaying;
      (Jo({ videoPlaying: [...Wo].some((e) => !e.paused && !e.ended) }),
        e && !zo.videoPlaying && !zo.muted && zo.started && $o(!1));
    },
    n = () => {
      (Jo({ videoPlaying: !0 }),
        Xo(),
        Wo.forEach((t) => {
          t !== e && t.pause();
        }),
        t());
    },
    r = () => {
      (e.pause(), t());
    };
  return (
    e.addEventListener(`play`, n),
    e.addEventListener(`pause`, t),
    e.addEventListener(`ended`, t),
    e.addEventListener(`error`, r),
    () => {
      (e.pause(),
        e.removeEventListener(`play`, n),
        e.removeEventListener(`pause`, t),
        e.removeEventListener(`ended`, t),
        e.removeEventListener(`error`, r),
        Wo.delete(e),
        t());
    }
  );
}
function os() {
  return (0, N.useSyncExternalStore)(
    (e) => (Go.add(e), () => Go.delete(e)),
    () => zo,
    () => Ro,
  );
}
function ss() {
  let e = os();
  (0, N.useEffect)(() => {
    es();
  }, []);
  let t = Se();
  return (
    (0, N.useEffect)(() => {
      function e(e) {
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        )
          return;
        let n = e.target?.closest(`a`);
        if (!n || n.target || n.hasAttribute(`download`)) return;
        let r = new URL(n.href, window.location.href);
        r.origin !== window.location.origin ||
          r.pathname.startsWith(`/api`) ||
          (r.pathname === window.location.pathname &&
            r.search === window.location.search &&
            r.hash) ||
          (e.preventDefault(),
          t.navigate({ href: r.pathname + r.search + r.hash }).then(() => {
            r.hash &&
              window.setTimeout(
                () =>
                  document.getElementById(r.hash.slice(1))?.scrollIntoView(),
                50,
              );
          }));
      }
      return (
        document.addEventListener(`click`, e),
        () => document.removeEventListener(`click`, e)
      );
    }, [t]),
    e.opening
      ? null
      : (0, P.jsx)(`div`, {
          className: `fixed bottom-5 right-5 z-[90]`,
          children: (0, P.jsx)(cs, {}),
        })
  );
}
function cs({ opening: e = !1 }) {
  let { playing: t, blocked: n, error: r, videoPlaying: i } = os();
  if (e && t) return null;
  let a = t
    ? `Mute ambience sound`
    : i
      ? `Play ambience and pause performance`
      : n
        ? `Enable ambience sound`
        : `Play ambience sound`;
  return (0, P.jsxs)(Io, {
    type: `button`,
    variant: `outline`,
    onClick: () => void ns(),
    "aria-pressed": t,
    "aria-label": a,
    title: a,
    className: `min-h-12 gap-2 rounded-sm border-gold/50 bg-midnight/90 px-4 text-xs font-semibold uppercase tracking-[.12em] text-ivory shadow-lift backdrop-blur hover:bg-midnight hover:text-gold`,
    children: [
      t
        ? (0, P.jsx)(I, { className: `size-4`, "aria-hidden": `true` })
        : (0, P.jsx)(Ri, { className: `size-4`, "aria-hidden": `true` }),
      t
        ? `Sound on`
        : i
          ? `Performance audio`
          : r
            ? `Retry sound`
            : n
              ? `Enable sound`
              : `Sound off`,
    ],
  });
}
var ls = `/assets/styles-kE7bDhcs.css`;
function us(e, t = {}) {
  if (typeof window > `u`) return;
  let n =
      e instanceof Response
        ? `Response ${e.status}${e.url ? ` at ${e.url}` : ``}`
        : e instanceof Error
          ? e.message
          : String(e),
    r = e instanceof Error ? e.stack : void 0;
}
function ds() {
  return (0, P.jsx)(`div`, {
    className: `flex min-h-screen items-center justify-center bg-background px-4`,
    children: (0, P.jsxs)(`div`, {
      className: `max-w-md text-center`,
      children: [
        (0, P.jsx)(`h1`, {
          className: `text-7xl font-bold text-foreground`,
          children: `404`,
        }),
        (0, P.jsx)(`h2`, {
          className: `mt-4 text-xl font-semibold text-foreground`,
          children: `Page not found`,
        }),
        (0, P.jsx)(`p`, {
          className: `mt-2 text-sm text-muted-foreground`,
          children: `The page you're looking for doesn't exist or has been moved.`,
        }),
        (0, P.jsx)(`div`, {
          className: `mt-6`,
          children: (0, P.jsx)(ce, {
            to: `/`,
            className: `inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90`,
            children: `Go home`,
          }),
        }),
      ],
    }),
  });
}
function fs({ error: e, reset: t }) {
  console.error(e);
  let n = Se();
  return (
    (0, N.useEffect)(() => {
      us(e, { boundary: `tanstack_root_error_component` });
    }, [e]),
    (0, P.jsx)(`div`, {
      className: `flex min-h-screen items-center justify-center bg-background px-4`,
      children: (0, P.jsxs)(`div`, {
        className: `max-w-md text-center`,
        children: [
          (0, P.jsx)(`h1`, {
            className: `text-xl font-semibold tracking-tight text-foreground`,
            children: `This page didn't load`,
          }),
          (0, P.jsx)(`p`, {
            className: `mt-2 text-sm text-muted-foreground`,
            children: `Something went wrong on our end. You can try refreshing or head back home.`,
          }),
          (0, P.jsxs)(`div`, {
            className: `mt-6 flex flex-wrap justify-center gap-2`,
            children: [
              (0, P.jsx)(`button`, {
                onClick: () => {
                  (n.invalidate(), t());
                },
                className: `inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90`,
                children: `Try again`,
              }),
              (0, P.jsx)(`a`, {
                href: `/`,
                className: `inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent`,
                children: `Go home`,
              }),
            ],
          }),
        ],
      }),
    })
  );
}
var ps = j()({
  head: () => ({
    meta: [
      { charSet: `utf-8` },
      { name: `viewport`, content: `width=device-width, initial-scale=1` },
      { title: `YD Indian Music Academy` },
      {
        name: `description`,
        content: `Discover your sound, express your story, and belong to the harmony.`,
      },
      { name: `author`, content: `YD Indian Music Academy` },
      { property: `og:site_name`, content: `YD Indian Music Academy` },
      { property: `og:type`, content: `website` },
      { name: `twitter:card`, content: `summary_large_image` },
    ],
    links: [
      { rel: `stylesheet`, href: ls },
      { rel: `preconnect`, href: `https://fonts.googleapis.com` },
      {
        rel: `preconnect`,
        href: `https://fonts.gstatic.com`,
        crossOrigin: `anonymous`,
      },
      {
        rel: `stylesheet`,
        href: `https://fonts.googleapis.com/css2?family=Josefin+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap`,
      },
      { rel: `icon`, href: `/favicon.png`, type: `image/png` },
    ],
  }),
  shellComponent: ms,
  component: hs,
  notFoundComponent: ds,
  errorComponent: fs,
});
function ms({ children: e }) {
  return (0, P.jsxs)(`html`, {
    lang: `en`,
    children: [
      (0, P.jsx)(`head`, { children: (0, P.jsx)(vi, {}) }),
      (0, P.jsxs)(`body`, { children: [e, (0, P.jsx)(bi, {})] }),
    ],
  });
}
function hs() {
  let { queryClient: e } = ps.useRouteContext();
  return (0, P.jsxs)(De, {
    client: e,
    children: [(0, P.jsx)(ri, {}), (0, P.jsx)(ss, {}), (0, P.jsx)(Ii, {})],
  });
}
var gs = ge(`/`)({
    head: () => ({
      meta: [
        { title: `YD Indian Music Academy — Discover Your Sound` },
        {
          name: `description`,
          content: `A soulful place to learn music, express your story, and belong to a community of Indian musicians.`,
        },
        {
          property: `og:title`,
          content: `YD Indian Music Academy — Discover Your Sound`,
        },
        {
          property: `og:description`,
          content: `Every journey begins with a sound. Learn, express, perform and belong.`,
        },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: `/` },
        { name: `twitter:card`, content: `summary_large_image` },
      ],
      links: [{ rel: `canonical`, href: `/` }],
      scripts: [
        {
          type: `application/ld+json`,
          children: JSON.stringify({
            "@context": `https://schema.org`,
            "@type": `MusicSchool`,
            name: `YD Indian Music Academy`,
            slogan: `Learn. Express. Belong.`,
          }),
        },
      ],
    }),
    component: me(
      () =>
        _e(
          () => import(`./routes-DlEeOTwj.js`),
          __vite__mapDeps([4, 1, 5, 6, 7, 8, 9, 10, 11]),
        ),
      `component`,
    ),
  }),
  vs = ge(`/about`)({
    head: () => ({
      meta: [
        { title: `About Us — YD Indian Music Academy` },
        {
          name: `description`,
          content: `Discover the tradition and experience the harmony: our story, mission, courses and approach at YD Indian Music Academy.`,
        },
        { property: `og:title`, content: `About Us — YD Indian Music Academy` },
        {
          property: `og:description`,
          content: `Our story, mission, courses and a message from our instructor.`,
        },
        { property: `og:type`, content: `website` },
        { name: `twitter:card`, content: `summary` },
      ],
      links: [{ rel: `canonical`, href: `/about` }],
    }),
    component: me(
      () => _e(() => import(`./about-Ck7X2JWv.js`), __vite__mapDeps([13, 1])),
      `component`,
    ),
  }),
  bs = ge(`/education`)({
    head: () => ({
      meta: [
        { title: `Education — YD Indian Music Academy` },
        {
          name: `description`,
          content: `A structured musical journey at YD Indian Music Academy — from beginner foundations to advanced education, certification and performance.`,
        },
        {
          property: `og:title`,
          content: `Education — YD Indian Music Academy`,
        },
        {
          property: `og:description`,
          content: `A structured journey from your first note to advanced musical education, recognition and the stage.`,
        },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: `/education` },
        { name: `twitter:card`, content: `summary_large_image` },
      ],
      links: [{ rel: `canonical`, href: `/education` }],
    }),
    component: me(
      () =>
        _e(
          () => import(`./education-CDxOgbzd.js`),
          __vite__mapDeps([17, 1, 8, 18, 10]),
        ),
      `component`,
    ),
  }),
  xs = ge(`/enquire`)({
    validateSearch: (e) => ({
      category: typeof e.category == `string` ? e.category : void 0,
      course: typeof e.course == `string` ? e.course : void 0,
    }),
    head: () => ({
      meta: [
        {
          title: `Course Enquiry & Free Trial Class — YD Indian Music Academy`,
        },
        {
          name: `description`,
          content: `Ask about a course or request a free trial class in vocals, dance, instruments, arts & drawing, yoga or acting at YD Indian Music Academy.`,
        },
        {
          property: `og:title`,
          content: `Course Enquiry & Free Trial Class — YD Indian Music Academy`,
        },
        {
          property: `og:description`,
          content: `Choose a course and contact the academy by phone, WhatsApp or email.`,
        },
        { property: `og:type`, content: `website` },
        { name: `twitter:card`, content: `summary` },
      ],
    }),
    component: me(
      () =>
        _e(
          () => import(`./enquire-B-qrNIxA.js`),
          __vite__mapDeps([19, 1, 5, 6, 7, 20, 8, 9]),
        ),
      `component`,
    ),
  }),
  Ss = _({ method: `POST` })
    .middleware([o])
    .handler(
      s(`00224a767fab32333348e7dba34873c317271f1f1f6dd290fe2726dfd29964cb`),
    ),
  Cs = _({ method: `GET` })
    .middleware([o])
    .handler(
      s(`f399f62948317f383fd9b2455184cd74e5620cef69e2a8feea7ea405a66586d7`),
    ),
  ws = _({ method: `POST` })
    .middleware([o])
    .handler(
      s(`55a77b41ed4c70f29390d8931c41ab4d665c8202a0fd2c1a8d90c896ded1464c`),
    ),
  Ts = _({ method: `GET` }).handler(
    s(`d395505da09e94298f3605373b6d339ef96eb6e03daad6a36d0e68d852598ae8`),
  ),
  Es = Pi({ queryKey: [`public-feedback`], queryFn: () => Ts(), staleTime: 0 }),
  Ds = `/assets/academy-emblem-DrnBnc0T.png`,
  Os = {
    email: `sursadhna9310@gmail.com`,
    mobile: `9354439057`,
    mobileHref: `tel:+919354439057`,
    additionalMobile: `9217141257`,
    additionalMobileHref: `tel:+919217141257`,
    landline: `011-45535610`,
    landlineHref: `tel:01145535610`,
    address: [
      `WZ-34, House No. 65,`,
      `Mangal Bazar, Near Gurudwara,`,
      `Vishnu Garden, New Delhi – 110018,`,
      `Delhi, India.`,
    ],
    pin: `110018`,
  };
function ks(e, t = `919354439057`) {
  return `https://wa.me/${t}${e ? `?text=${encodeURIComponent(e)}` : ``}`;
}
function As(
  e,
  t = `Hello, I would like to enquire about classes at YD Indian Music Academy. Please share the available courses and timings. Thank you.`,
) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(Os.email)}&su=${encodeURIComponent(e)}&body=${encodeURIComponent(t)}`;
}
var js = {
    Vocal: [
      `Hindustani Classical`,
      `Light Sugam Sangeet`,
      `Bollywood`,
      `Contemporary & Playback`,
      `Reality Show & Singing Competition Preparation`,
    ],
    Dance: [`Kathak`, `Bharatanatyam`, `Western Dance`],
    Instruments: [`Tabla`, `Dholak`, `Guitar`, `Piano`, `Sitar`, `Violin`],
    "Arts & Drawing": [`Drawing`, `Painting`, `Crafts`, `Visual Arts`],
    Yoga: [`Hatha Yoga`, `Pranayama`, `Meditation`, `Mindfulness`],
    Acting: [],
  },
  Ms = [
    { label: `Home`, href: `/` },
    { label: `Education`, href: `/education` },
    { label: `Our Instructor`, href: `/guruji` },
    { label: `About`, href: `/about` },
    { label: `Courses`, href: `/#courses` },
    { label: `Community`, href: `/#community` },
    { label: `Showcase`, href: `/#performances` },
    { label: `Studio Recording`, href: `/studio-recording` },
    { label: `Free Trial Class`, href: `/free-trial` },
    { label: `Contact`, href: `/#contact` },
    { label: `Feedback & Ratings`, href: `/feedback` },
  ];
function Ns({ compact: e = !1 }) {
  return (0, P.jsxs)(`a`, {
    href: `/`,
    className: `group flex items-center gap-3`,
    "aria-label": `YD Indian Music Academy home`,
    children: [
      (0, P.jsx)(`img`, {
        src: Ds,
        alt: ``,
        width: 180,
        height: 135,
        className: e ? `h-8 w-auto shrink-0` : `h-9 w-auto shrink-0 sm:h-10`,
      }),
      (0, P.jsx)(`span`, {
        className: `font-display text-lg font-semibold uppercase leading-tight tracking-[.12em] text-ivory sm:text-xl`,
        children: `YD Indian Music Academy`,
      }),
    ],
  });
}
function Ps({ href: e, children: t, tone: n = `gold` }) {
  return (0, P.jsxs)(`a`, {
    href: e,
    className: `inline-flex min-h-12 items-center justify-center gap-3 rounded-sm px-6 text-sm font-bold uppercase tracking-[.14em] transition duration-300 ${n === `gold` ? `bg-gold text-midnight hover:bg-ivory` : n === `dark` ? `bg-midnight text-ivory hover:bg-peacock` : `border border-ivory/45 text-ivory hover:border-gold hover:text-gold`}`,
    children: [
      t,
      (0, P.jsx)(Li, { className: `size-4`, "aria-hidden": `true` }),
    ],
  });
}
function Fs({ className: e = `` }) {
  return (0, P.jsxs)(`div`, {
    className: `pointer-events-none absolute ${e}`,
    "aria-hidden": `true`,
    children: [
      (0, P.jsx)(`span`, { className: `resonance absolute inset-0` }),
      (0, P.jsx)(`span`, {
        className: `resonance absolute inset-[14%] [animation-delay:-2s]`,
      }),
      (0, P.jsx)(`span`, {
        className: `resonance absolute inset-[28%] [animation-delay:-4s]`,
      }),
    ],
  });
}
function Is({ children: e, light: t = !1 }) {
  return (0, P.jsxs)(`p`, {
    className: `mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[.24em] ${t ? `text-gold` : `text-terracotta`}`,
    children: [(0, P.jsx)(`span`, { className: `h-px w-8 bg-current` }), e],
  });
}
function Ls() {
  return null;
}
function Rs({ home: e = !1 }) {
  let [t, n] = (0, N.useState)(!1),
    [r, i] = (0, N.useState)(!1);
  return (
    (0, N.useEffect)(() => {
      let e = () => i(window.scrollY > 40);
      return (
        e(),
        window.addEventListener(`scroll`, e, { passive: !0 }),
        () => window.removeEventListener(`scroll`, e)
      );
    }, []),
    (0, P.jsxs)(`header`, {
      className: `fixed inset-x-0 top-0 z-50 transition-all duration-500 ${e ? `bg-hero-maroon` : r || t ? `bg-midnight/95 shadow-lg backdrop-blur-xl` : `bg-midnight/20 backdrop-blur-sm`}`,
      children: [
        (0, P.jsxs)(`div`, {
          className: `mx-auto flex h-20 max-w-[90rem] items-center justify-between px-5 lg:px-10`,
          children: [
            (0, P.jsx)(Ns, {}),
            (0, P.jsx)(`nav`, {
              className: `hidden items-center gap-4 min-[1700px]:flex`,
              "aria-label": `Primary navigation`,
              children: Ms.map((e) =>
                (0, P.jsx)(
                  `a`,
                  {
                    href: e.href,
                    className: `text-sm font-semibold text-ivory/75 transition hover:text-gold`,
                    children: e.label,
                  },
                  e.label,
                ),
              ),
            }),
            (0, P.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [
                (0, P.jsx)(`div`, {
                  className: `hidden items-center gap-3 md:flex`,
                  children: (0, P.jsx)(Ls, {}),
                }),
                (0, P.jsx)(`a`, {
                  href: `/free-trial`,
                  className: `hidden min-h-11 items-center rounded-sm bg-gold px-5 text-xs font-bold uppercase tracking-[.12em] text-midnight transition hover:bg-ivory sm:inline-flex`,
                  children: `Book a free trial`,
                }),
                (0, P.jsx)(`button`, {
                  type: `button`,
                  onClick: () => n(!t),
                  className: `grid size-11 place-items-center text-ivory min-[1700px]:hidden`,
                  "aria-expanded": t,
                  "aria-controls": `mobile-nav`,
                  "aria-label": t ? `Close menu` : `Open menu`,
                  children: t ? (0, P.jsx)(zi, {}) : (0, P.jsx)(F, {}),
                }),
              ],
            }),
          ],
        }),
        t &&
          (0, P.jsxs)(`nav`, {
            id: `mobile-nav`,
            className: `max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-ivory/10 ${e ? `bg-hero-maroon` : `bg-midnight`} px-6 py-6 min-[1700px]:hidden`,
            "aria-label": `Mobile navigation`,
            children: [
              Ms.map((e) =>
                (0, P.jsx)(
                  `a`,
                  {
                    onClick: () => n(!1),
                    href: e.href,
                    className: `block border-b border-ivory/10 py-3 font-display text-2xl text-ivory`,
                    children: e.label,
                  },
                  e.label,
                ),
              ),
              (0, P.jsx)(`div`, {
                className: `mt-5 flex flex-wrap items-center gap-4 md:hidden`,
                children: (0, P.jsx)(Ls, {}),
              }),
            ],
          }),
      ],
    })
  );
}
function zs() {
  let e = [
    {
      title: `Explore`,
      links: [
        { label: `Education`, href: `/education` },
        { label: `Our Instructor`, href: `/guruji` },
        { label: `Courses`, href: `/#courses` },
        { label: `Studio Recording`, href: `/studio-recording` },
      ],
    },
    {
      title: `Academy`,
      links: [
        { label: `About Us`, href: `/about` },
        { label: `Community`, href: `/#community` },
        { label: `Showcase`, href: `/#performances` },
        { label: `Feedback & Ratings`, href: `/feedback` },
      ],
    },
    {
      title: `Connect`,
      links: [
        { label: `Mobile 9354439057`, href: `tel:+919354439057` },
        { label: `Mobile 9217141257`, href: `tel:+919217141257` },
        { label: `Tel 011-45535610`, href: `tel:01145535610` },
        { label: `WhatsApp 9354439057`, href: `https://wa.me/919354439057` },
        { label: `WhatsApp 9217141257`, href: `https://wa.me/919217141257` },
        { label: `Email us`, href: As(`Inquiry — YD Indian Music Academy`) },
        { label: `Contact`, href: `/#contact` },
      ],
    },
  ];
  return (0, P.jsx)(`footer`, {
    className: `border-t border-ivory/10 bg-midnight py-16 text-ivory`,
    children: (0, P.jsxs)(`div`, {
      className: `section-shell`,
      children: [
        (0, P.jsxs)(`div`, {
          className: `grid gap-12 lg:grid-cols-[1.4fr_1fr]`,
          children: [
            (0, P.jsxs)(`div`, {
              children: [
                (0, P.jsx)(Ns, {}),
                (0, P.jsxs)(`p`, {
                  className: `mt-7 max-w-sm font-display text-2xl italic text-ivory/75`,
                  children: [
                    `Discover your sound.`,
                    (0, P.jsx)(`br`, {}),
                    `Express your story.`,
                    (0, P.jsx)(`br`, {}),
                    `Belong to the harmony.`,
                  ],
                }),
              ],
            }),
            (0, P.jsx)(`div`, {
              className: `grid grid-cols-2 gap-8 sm:grid-cols-3`,
              children: e.map((e) =>
                (0, P.jsxs)(
                  `div`,
                  {
                    children: [
                      (0, P.jsx)(`h3`, {
                        className: `text-xs font-bold uppercase tracking-[.2em] text-gold`,
                        children: e.title,
                      }),
                      (0, P.jsx)(`ul`, {
                        className: `mt-5 space-y-3`,
                        children: e.links.map((e) =>
                          (0, P.jsx)(
                            `li`,
                            {
                              children: (0, P.jsx)(`a`, {
                                href: e.href,
                                target: e.href.startsWith(
                                  `https://mail.google.com/`,
                                )
                                  ? `_blank`
                                  : void 0,
                                rel: e.href.startsWith(
                                  `https://mail.google.com/`,
                                )
                                  ? `noopener noreferrer`
                                  : void 0,
                                className: `inline-flex min-h-8 items-center text-sm text-ivory/70 transition hover:text-gold`,
                                children: e.label,
                              }),
                            },
                            e.label,
                          ),
                        ),
                      }),
                    ],
                  },
                  e.title,
                ),
              ),
            }),
          ],
        }),
        (0, P.jsxs)(`div`, {
          className: `mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-6 text-xs uppercase tracking-[.12em] text-ivory/40 sm:flex-row sm:items-center sm:justify-between`,
          children: [
            (0, P.jsx)(`p`, { children: `© 2026 YD Indian Music Academy` }),
            (0, P.jsx)(`a`, {
              href: As(`Inquiry — YD Indian Music Academy`),
              target: `_blank`,
              rel: `noopener noreferrer`,
              className: `normal-case tracking-normal hover:text-gold`,
              children: `sursadhna9310@gmail.com`,
            }),
          ],
        }),
      ],
    }),
  });
}
var Bs = ge(`/feedback`)({
    head: () => ({
      meta: [
        { title: `Feedback & Ratings — YD Indian Music Academy` },
        {
          name: `description`,
          content: `Read approved feedback and ratings from the YD Indian Music Academy community and share your own experience.`,
        },
        {
          property: `og:title`,
          content: `Feedback & Ratings — YD Indian Music Academy`,
        },
        {
          property: `og:description`,
          content: `Share your learning experience with the academy.`,
        },
        { property: `og:type`, content: `website` },
        { name: `twitter:card`, content: `summary_large_image` },
      ],
    }),
    pendingComponent: () =>
      (0, P.jsxs)(P.Fragment, {
        children: [
          (0, P.jsx)(Rs, {}),
          (0, P.jsx)(`main`, {
            className: `section-shell py-40`,
            children: (0, P.jsx)(`p`, {
              role: `status`,
              children: `Loading feedback…`,
            }),
          }),
          (0, P.jsx)(zs, {}),
        ],
      }),
    component: me(
      () =>
        _e(
          () => import(`./feedback-BitDgwkB.js`),
          __vite__mapDeps([21, 1, 5, 6, 7, 8, 22, 11]),
        ),
      `component`,
    ),
  }),
  Vs = ge(`/free-trial`)({
    validateSearch: (e) => ({
      course: typeof e.course == `string` ? e.course : void 0,
    }),
    head: () => ({
      meta: [
        { title: `Free Trial Class — YD Indian Music Academy` },
        {
          name: `description`,
          content: `Experience your first class at YD Indian Music Academy. Request a free trial in vocals, dance, instruments, arts & drawing, yoga or acting.`,
        },
        {
          property: `og:title`,
          content: `Free Trial Class — YD Indian Music Academy`,
        },
        {
          property: `og:description`,
          content: `Discover YD Indian Music Academy through a free trial class.`,
        },
        { property: `og:type`, content: `website` },
        { name: `twitter:card`, content: `summary` },
      ],
    }),
    component: me(
      () =>
        _e(
          () => import(`./free-trial-CF9Fht-c.js`),
          __vite__mapDeps([23, 1, 5, 6, 7, 8, 20, 9, 22]),
        ),
      `component`,
    ),
  }),
  Hs = ge(`/guruji`)({
    head: () => ({
      meta: [
        { title: `Our Instructor, Suman Kumar — YD Indian Music Academy` },
        {
          name: `description`,
          content: `Meet Suman Kumar: Sangeet Parveen, PSI Examiner, ex T-Series music arranger and composer, teaching in small batches with personal mentorship.`,
        },
        {
          property: `og:title`,
          content: `Our Instructor, Suman Kumar — YD Indian Music Academy`,
        },
        {
          property: `og:description`,
          content: `Sangeet Parveen, PSI Examiner and ex T-Series music arranger & composer.`,
        },
        { property: `og:type`, content: `profile` },
        { name: `twitter:card`, content: `summary` },
      ],
      links: [{ rel: `canonical`, href: `/guruji` }],
    }),
    component: me(
      () =>
        _e(
          () => import(`./guruji-Cm7cbbkq.js`),
          __vite__mapDeps([24, 1, 8, 18, 9]),
        ),
      `component`,
    ),
  }),
  Us = ge(`/studio-recording`)({
    head: () => ({
      meta: [
        { title: `YD Indian Music Studio — YD Indian Music Academy` },
        {
          name: `description`,
          content: `Contact YD Indian Music Academy to inquire about recording your songs. Call, WhatsApp or open a prefilled Gmail inquiry.`,
        },
        {
          property: `og:title`,
          content: `YD Indian Music Studio — YD Indian Music Academy`,
        },
        {
          property: `og:description`,
          content: `Inquire about recording your songs at the academy.`,
        },
        { property: `og:type`, content: `website` },
        { name: `twitter:card`, content: `summary_large_image` },
      ],
    }),
    component: me(
      () =>
        _e(
          () => import(`./studio-recording-DU_0rehf.js`),
          __vite__mapDeps([25, 1, 5, 6, 7, 20, 8, 9]),
        ),
      `component`,
    ),
  }),
  Gs = gs.update({ id: `/`, path: `/`, getParentRoute: () => ps }),
  qs = vs.update({ id: `/about`, path: `/about`, getParentRoute: () => ps }),
  Ys = bs.update({
    id: `/education`,
    path: `/education`,
    getParentRoute: () => ps,
  }),
  Xs = xs.update({
    id: `/enquire`,
    path: `/enquire`,
    getParentRoute: () => ps,
  }),
  Zs = Bs.update({
    id: `/feedback`,
    path: `/feedback`,
    getParentRoute: () => ps,
  }),
  Qs = Vs.update({
    id: `/free-trial`,
    path: `/free-trial`,
    getParentRoute: () => ps,
  }),
  $s = Hs.update({ id: `/guruji`, path: `/guruji`, getParentRoute: () => ps }),
  ec = Us.update({
    id: `/studio-recording`,
    path: `/studio-recording`,
    getParentRoute: () => ps,
  }),
  nc = {
    IndexRoute: Gs,
    AboutRoute: qs,
    EducationRoute: Ys,
    EnquireRoute: Xs,
    FeedbackRoute: Zs,
    FreeTrialRoute: Qs,
    GurujiRoute: $s,
    StudioRecordingRoute: ec,
  },
  rc = ps._addFileChildren(nc),
  ic = () =>
    li({
      routeTree: rc,
      context: { queryClient: new Ni() },
      scrollRestoration: !0,
      defaultPreloadStaleTime: 0,
    });
async function ac() {
  let e = await ic(),
    t;
  if (Di) {
    let n = await Di.getOptions();
    ((n.serializationAdapters = n.serializationAdapters ?? []),
      (window.__TSS_START_OPTIONS__ = n),
      (t = n.serializationAdapters),
      (e.options.defaultSsr = n.defaultSsr));
  } else
    ((t = []), (window.__TSS_START_OPTIONS__ = { serializationAdapters: t }));
  return (
    t.push(wr),
    e.options.serializationAdapters &&
      t.push(...e.options.serializationAdapters),
    e.update({ basepath: ``, serializationAdapters: t }),
    e.stores.ids.get().length || (await fr(e)),
    e
  );
}
var oc = ac;
function sc() {
  return oc().finally(() => window.$_TSR?.h());
}
var cc;
function lc() {
  return (
    (cc ||= sc()),
    (0, P.jsx)(Er, {
      promise: cc,
      children: (e) => (0, P.jsx)(fi, { router: e }),
    })
  );
}
var uc = Ze();
(0, N.startTransition)(() => {
  (0, uc.hydrateRoot)(
    document,
    (0, P.jsx)(N.StrictMode, { children: (0, P.jsx)(lc, {}) }),
  );
});
export {
  ki as C,
  Li as S,
  zs as a,
  rs as b,
  Os as c,
  ks as d,
  Es as f,
  xs as g,
  Ss as h,
  Is as i,
  js as l,
  ws as m,
  Ns as n,
  Rs as o,
  Cs as p,
  Ps as r,
  Fs as s,
  Vs as t,
  As as u,
  cs as v,
  ri as w,
  Io as x,
  as as y,
};
