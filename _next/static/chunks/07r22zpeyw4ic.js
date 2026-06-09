(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  50245,
  8983,
  25542,
  20194,
  7953,
  75796,
  54012,
  98361,
  64355,
  20575,
  64896,
  53821,
  87775,
  197,
  70934,
  62667,
  31224,
  88133,
  62337,
  30385,
  61427,
  (t) => {
    "use strict";
    let e,
      i,
      s,
      n = [
        "transformPerspective",
        "x",
        "y",
        "z",
        "translateX",
        "translateY",
        "translateZ",
        "scale",
        "scaleX",
        "scaleY",
        "rotate",
        "rotateX",
        "rotateY",
        "rotateZ",
        "skew",
        "skewX",
        "skewY",
      ],
      r = new Set([...n, "pathRotation"]),
      a = (t, e, i) => (i > e ? e : i < t ? t : i);
    t.s(["clamp", 0, a], 8983);
    let o = {
        test: (t) => "number" == typeof t,
        parse: parseFloat,
        transform: (t) => t,
      },
      l = { ...o, transform: (t) => a(0, 1, t) },
      h = { ...o, default: 1 },
      u = (t) => Math.round(1e5 * t) / 1e5,
      c = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu,
      d =
        /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
      p = (t, e) => (i) =>
        !!(
          ("string" == typeof i && d.test(i) && i.startsWith(t)) ||
          (e && null != i && Object.prototype.hasOwnProperty.call(i, e))
        ),
      m = (t, e, i) => (s) => {
        if ("string" != typeof s) return s;
        let [n, r, a, o] = s.match(c);
        return {
          [t]: parseFloat(n),
          [e]: parseFloat(r),
          [i]: parseFloat(a),
          alpha: void 0 !== o ? parseFloat(o) : 1,
        };
      },
      f = { ...o, transform: (t) => Math.round(a(0, 255, t)) },
      g = {
        test: p("rgb", "red"),
        parse: m("red", "green", "blue"),
        transform: ({ red: t, green: e, blue: i, alpha: s = 1 }) =>
          "rgba(" +
          f.transform(t) +
          ", " +
          f.transform(e) +
          ", " +
          f.transform(i) +
          ", " +
          u(l.transform(s)) +
          ")",
      },
      x = {
        test: p("#"),
        parse: function (t) {
          let e = "",
            i = "",
            s = "",
            n = "";
          return (
            t.length > 5
              ? ((e = t.substring(1, 3)),
                (i = t.substring(3, 5)),
                (s = t.substring(5, 7)),
                (n = t.substring(7, 9)))
              : ((e = t.substring(1, 2)),
                (i = t.substring(2, 3)),
                (s = t.substring(3, 4)),
                (n = t.substring(4, 5)),
                (e += e),
                (i += i),
                (s += s),
                (n += n)),
            {
              red: parseInt(e, 16),
              green: parseInt(i, 16),
              blue: parseInt(s, 16),
              alpha: n ? parseInt(n, 16) / 255 : 1,
            }
          );
        },
        transform: g.transform,
      },
      y = (t) => ({
        test: (e) =>
          "string" == typeof e && e.endsWith(t) && 1 === e.split(" ").length,
        parse: parseFloat,
        transform: (e) => `${e}${t}`,
      }),
      v = y("deg"),
      b = y("%"),
      w = y("px"),
      j = y("vh"),
      T = y("vw"),
      k = {
        ...b,
        parse: (t) => b.parse(t) / 100,
        transform: (t) => b.transform(100 * t),
      },
      S = {
        test: p("hsl", "hue"),
        parse: m("hue", "saturation", "lightness"),
        transform: ({ hue: t, saturation: e, lightness: i, alpha: s = 1 }) =>
          "hsla(" +
          Math.round(t) +
          ", " +
          b.transform(u(e)) +
          ", " +
          b.transform(u(i)) +
          ", " +
          u(l.transform(s)) +
          ")",
      },
      P = {
        test: (t) => g.test(t) || x.test(t) || S.test(t),
        parse: (t) =>
          g.test(t) ? g.parse(t) : S.test(t) ? S.parse(t) : x.parse(t),
        transform: (t) =>
          "string" == typeof t
            ? t
            : t.hasOwnProperty("red")
            ? g.transform(t)
            : S.transform(t),
        getAnimatableNone: (t) => {
          let e = P.parse(t);
          return (e.alpha = 0), P.transform(e);
        },
      },
      A =
        /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,
      E = "number",
      M = "color",
      C =
        /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
    function N(t) {
      let e = t.toString(),
        i = [],
        s = { color: [], number: [], var: [] },
        n = [],
        r = 0,
        a = e
          .replace(
            C,
            (t) => (
              P.test(t)
                ? (s.color.push(r), n.push(M), i.push(P.parse(t)))
                : t.startsWith("var(")
                ? (s.var.push(r), n.push("var"), i.push(t))
                : (s.number.push(r), n.push(E), i.push(parseFloat(t))),
              ++r,
              "${}"
            )
          )
          .split("${}");
      return { values: i, split: a, indexes: s, types: n };
    }
    function V({ split: t, types: e }) {
      let i = t.length;
      return (s) => {
        let n = "";
        for (let r = 0; r < i; r++)
          if (((n += t[r]), void 0 !== s[r])) {
            let t = e[r];
            t === E
              ? (n += u(s[r]))
              : t === M
              ? (n += P.transform(s[r]))
              : (n += s[r]);
          }
        return n;
      };
    }
    let D = {
        test: function (t) {
          return (
            isNaN(t) &&
            "string" == typeof t &&
            (t.match(c)?.length || 0) + (t.match(A)?.length || 0) > 0
          );
        },
        parse: function (t) {
          return N(t).values;
        },
        createTransformer: function (t) {
          return V(N(t));
        },
        getAnimatableNone: function (t) {
          let e = N(t);
          return V(e)(
            e.values.map((t, i) =>
              ((t, e) =>
                "number" == typeof t
                  ? e?.trim().endsWith("/")
                    ? t
                    : 0
                  : "number" == typeof t
                  ? 0
                  : P.test(t)
                  ? P.getAnimatableNone(t)
                  : t)(t, e.split[i])
            )
          );
        },
      },
      L = new Set(["brightness", "contrast", "saturate", "opacity"]);
    function R(t) {
      let [e, i] = t.slice(0, -1).split("(");
      if ("drop-shadow" === e) return t;
      let [s] = i.match(c) || [];
      if (!s) return t;
      let n = i.replace(s, ""),
        r = +!!L.has(e);
      return s !== i && (r *= 100), e + "(" + r + n + ")";
    }
    let I = /\b([a-z-]*)\(.*?\)/gu,
      B = {
        ...D,
        getAnimatableNone: (t) => {
          let e = t.match(I);
          return e ? e.map(R).join(" ") : t;
        },
      },
      F = {
        ...D,
        getAnimatableNone: (t) => {
          let e = D.parse(t);
          return D.createTransformer(t)(
            e.map((t) =>
              "number" == typeof t
                ? 0
                : "object" == typeof t
                ? { ...t, alpha: 1 }
                : t
            )
          );
        },
      },
      O = { ...o, transform: Math.round },
      $ = {
        borderWidth: w,
        borderTopWidth: w,
        borderRightWidth: w,
        borderBottomWidth: w,
        borderLeftWidth: w,
        borderRadius: w,
        borderTopLeftRadius: w,
        borderTopRightRadius: w,
        borderBottomRightRadius: w,
        borderBottomLeftRadius: w,
        width: w,
        maxWidth: w,
        height: w,
        maxHeight: w,
        top: w,
        right: w,
        bottom: w,
        left: w,
        inset: w,
        insetBlock: w,
        insetBlockStart: w,
        insetBlockEnd: w,
        insetInline: w,
        insetInlineStart: w,
        insetInlineEnd: w,
        padding: w,
        paddingTop: w,
        paddingRight: w,
        paddingBottom: w,
        paddingLeft: w,
        paddingBlock: w,
        paddingBlockStart: w,
        paddingBlockEnd: w,
        paddingInline: w,
        paddingInlineStart: w,
        paddingInlineEnd: w,
        margin: w,
        marginTop: w,
        marginRight: w,
        marginBottom: w,
        marginLeft: w,
        marginBlock: w,
        marginBlockStart: w,
        marginBlockEnd: w,
        marginInline: w,
        marginInlineStart: w,
        marginInlineEnd: w,
        fontSize: w,
        backgroundPositionX: w,
        backgroundPositionY: w,
        rotate: v,
        pathRotation: v,
        rotateX: v,
        rotateY: v,
        rotateZ: v,
        scale: h,
        scaleX: h,
        scaleY: h,
        scaleZ: h,
        skew: v,
        skewX: v,
        skewY: v,
        distance: w,
        translateX: w,
        translateY: w,
        translateZ: w,
        x: w,
        y: w,
        z: w,
        perspective: w,
        transformPerspective: w,
        opacity: l,
        originX: k,
        originY: k,
        originZ: w,
        zIndex: O,
        fillOpacity: l,
        strokeOpacity: l,
        numOctaves: O,
      },
      W = {
        ...$,
        color: P,
        backgroundColor: P,
        outlineColor: P,
        fill: P,
        stroke: P,
        borderColor: P,
        borderTopColor: P,
        borderRightColor: P,
        borderBottomColor: P,
        borderLeftColor: P,
        filter: B,
        WebkitFilter: B,
        mask: F,
        WebkitMask: F,
      },
      z = (t) => W[t],
      _ = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
      U = () => ({ x: _(), y: _() }),
      H = () => ({ min: 0, max: 0 }),
      Y = () => ({ x: H(), y: H() }),
      X = (t) => !!(t && t.getVelocity),
      G = new Set(["width", "height", "top", "left", "right", "bottom", ...n]),
      K = (t) => (e) => e.test(t),
      q = [o, w, b, v, T, j, { test: (t) => "auto" === t, parse: (t) => t }],
      Z = (t) => q.find(K(t));
    var J,
      Q = t.i(90954);
    let tt = () => {},
      te = () => {};
    Q.default, t.s(["invariant", 0, te, "warning", 0, tt], 25542);
    let ti = (t) => (e) => "string" == typeof e && e.startsWith(t),
      ts = ti("--"),
      tn = ti("var(--"),
      tr = (t) => !!tn(t) && ta.test(t.split("/*")[0].trim()),
      ta =
        /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
    function to(t) {
      return "string" == typeof t && t.split("/*")[0].includes("var(--");
    }
    let tl = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u,
      th = (t) => (180 * t) / Math.PI,
      tu = (t) => td(th(Math.atan2(t[1], t[0]))),
      tc = {
        x: 4,
        y: 5,
        translateX: 4,
        translateY: 5,
        scaleX: 0,
        scaleY: 3,
        scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
        rotate: tu,
        rotateZ: tu,
        skewX: (t) => th(Math.atan(t[1])),
        skewY: (t) => th(Math.atan(t[2])),
        skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2,
      },
      td = (t) => ((t %= 360) < 0 && (t += 360), t),
      tp = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]),
      tm = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]),
      tf = {
        x: 12,
        y: 13,
        z: 14,
        translateX: 12,
        translateY: 13,
        translateZ: 14,
        scaleX: tp,
        scaleY: tm,
        scale: (t) => (tp(t) + tm(t)) / 2,
        rotateX: (t) => td(th(Math.atan2(t[6], t[5]))),
        rotateY: (t) => td(th(Math.atan2(-t[2], t[0]))),
        rotateZ: tu,
        rotate: tu,
        skewX: (t) => th(Math.atan(t[4])),
        skewY: (t) => th(Math.atan(t[1])),
        skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2,
      };
    function tg(t) {
      return +!!t.includes("scale");
    }
    function tx(t, e) {
      let i, s;
      if (!t || "none" === t) return tg(e);
      let n = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
      if (n) (i = tf), (s = n);
      else {
        let e = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        (i = tc), (s = e);
      }
      if (!s) return tg(e);
      let r = i[e],
        a = s[1].split(",").map(ty);
      return "function" == typeof r ? r(a) : a[r];
    }
    function ty(t) {
      return parseFloat(t.trim());
    }
    let tv = (t) => t === o || t === w,
      tb = new Set(["x", "y", "z"]),
      tw = n.filter((t) => !tb.has(t)),
      tj = {
        width: (
          { x: t },
          { paddingLeft: e = "0", paddingRight: i = "0", boxSizing: s }
        ) => {
          let n = t.max - t.min;
          return "border-box" === s ? n : n - parseFloat(e) - parseFloat(i);
        },
        height: (
          { y: t },
          { paddingTop: e = "0", paddingBottom: i = "0", boxSizing: s }
        ) => {
          let n = t.max - t.min;
          return "border-box" === s ? n : n - parseFloat(e) - parseFloat(i);
        },
        top: (t, { top: e }) => parseFloat(e),
        left: (t, { left: e }) => parseFloat(e),
        bottom: ({ y: t }, { top: e }) => parseFloat(e) + (t.max - t.min),
        right: ({ x: t }, { left: e }) => parseFloat(e) + (t.max - t.min),
        x: (t, { transform: e }) => tx(e, "x"),
        y: (t, { transform: e }) => tx(e, "y"),
      };
    (tj.translateX = tj.x), (tj.translateY = tj.y);
    let tT = (t) => t;
    t.s(["noop", 0, tT], 20194);
    let tk = {},
      tS = [
        "setup",
        "read",
        "resolveKeyframes",
        "preUpdate",
        "update",
        "preRender",
        "render",
        "postRender",
      ];
    function tP(t, e) {
      let i = !1,
        s = !0,
        n = { delta: 0, timestamp: 0, isProcessing: !1 },
        r = () => (i = !0),
        a = tS.reduce(
          (t, i) => (
            (t[i] = (function (t, e) {
              let i = new Set(),
                s = new Set(),
                n = !1,
                r = !1,
                a = new WeakSet(),
                o = { delta: 0, timestamp: 0, isProcessing: !1 },
                l = 0;
              function h(e) {
                a.has(e) && (u.schedule(e), t()), l++, e(o);
              }
              let u = {
                schedule: (t, e = !1, r = !1) => {
                  let o = r && n ? i : s;
                  return e && a.add(t), o.add(t), t;
                },
                cancel: (t) => {
                  s.delete(t), a.delete(t);
                },
                process: (t) => {
                  if (((o = t), n)) {
                    r = !0;
                    return;
                  }
                  n = !0;
                  let a = i;
                  (i = s),
                    (s = a),
                    i.forEach(h),
                    e,
                    (l = 0),
                    i.clear(),
                    (n = !1),
                    r && ((r = !1), u.process(t));
                },
              };
              return u;
            })(r, e ? i : void 0)),
            t
          ),
          {}
        ),
        {
          setup: o,
          read: l,
          resolveKeyframes: h,
          preUpdate: u,
          update: c,
          preRender: d,
          render: p,
          postRender: m,
        } = a,
        f = () => {
          let r = tk.useManualTiming,
            a = r ? n.timestamp : performance.now();
          (i = !1),
            r ||
              (n.delta = s
                ? 1e3 / 60
                : Math.max(Math.min(a - n.timestamp, 40), 1)),
            (n.timestamp = a),
            (n.isProcessing = !0),
            o.process(n),
            l.process(n),
            h.process(n),
            u.process(n),
            c.process(n),
            d.process(n),
            p.process(n),
            m.process(n),
            (n.isProcessing = !1),
            i && e && ((s = !1), t(f));
        };
      return {
        schedule: tS.reduce((e, r) => {
          let o = a[r];
          return (
            (e[r] = (e, r = !1, a = !1) => (
              !i && ((i = !0), (s = !0), n.isProcessing || t(f)),
              o.schedule(e, r, a)
            )),
            e
          );
        }, {}),
        cancel: (t) => {
          for (let e = 0; e < tS.length; e++) a[tS[e]].cancel(t);
        },
        state: n,
        steps: a,
      };
    }
    let {
      schedule: tA,
      cancel: tE,
      state: tM,
      steps: tC,
    } = tP("u" > typeof requestAnimationFrame ? requestAnimationFrame : tT, !0);
    t.s(
      [
        "cancelFrame",
        0,
        tE,
        "frame",
        0,
        tA,
        "frameData",
        0,
        tM,
        "frameSteps",
        0,
        tC,
      ],
      7953
    );
    let tN = new Set(),
      tV = !1,
      tD = !1,
      tL = !1;
    function tR() {
      if (tD) {
        let t = Array.from(tN).filter((t) => t.needsMeasurement),
          e = new Set(t.map((t) => t.element)),
          i = new Map();
        e.forEach((t) => {
          let e,
            s =
              ((e = []),
              tw.forEach((i) => {
                let s = t.getValue(i);
                void 0 !== s &&
                  (e.push([i, s.get()]), s.set(+!!i.startsWith("scale")));
              }),
              e);
          s.length && (i.set(t, s), t.render());
        }),
          t.forEach((t) => t.measureInitialState()),
          e.forEach((t) => {
            t.render();
            let e = i.get(t);
            e &&
              e.forEach(([e, i]) => {
                t.getValue(e)?.set(i);
              });
          }),
          t.forEach((t) => t.measureEndState()),
          t.forEach((t) => {
            void 0 !== t.suspendedScrollY &&
              window.scrollTo(0, t.suspendedScrollY);
          });
      }
      (tD = !1), (tV = !1), tN.forEach((t) => t.complete(tL)), tN.clear();
    }
    function tI() {
      tN.forEach((t) => {
        t.readKeyframes(), t.needsMeasurement && (tD = !0);
      });
    }
    class tB {
      constructor(t, e, i, s, n, r = !1) {
        (this.state = "pending"),
          (this.isAsync = !1),
          (this.needsMeasurement = !1),
          (this.unresolvedKeyframes = [...t]),
          (this.onComplete = e),
          (this.name = i),
          (this.motionValue = s),
          (this.element = n),
          (this.isAsync = r);
      }
      scheduleResolve() {
        (this.state = "scheduled"),
          this.isAsync
            ? (tN.add(this),
              tV || ((tV = !0), tA.read(tI), tA.resolveKeyframes(tR)))
            : (this.readKeyframes(), this.complete());
      }
      readKeyframes() {
        let {
          unresolvedKeyframes: t,
          name: e,
          element: i,
          motionValue: s,
        } = this;
        if (null === t[0]) {
          let n = s?.get(),
            r = t[t.length - 1];
          if (void 0 !== n) t[0] = n;
          else if (i && e) {
            let s = i.readValue(e, r);
            null != s && (t[0] = s);
          }
          void 0 === t[0] && (t[0] = r), s && void 0 === n && s.set(t[0]);
        }
        for (let e = 1; e < t.length; e++) t[e] ?? (t[e] = t[e - 1]);
      }
      setFinalKeyframe() {}
      measureInitialState() {}
      renderEndStyles() {}
      measureEndState() {}
      complete(t = !1) {
        (this.state = "complete"),
          this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
          tN.delete(this);
      }
      cancel() {
        "scheduled" === this.state &&
          (tN.delete(this), (this.state = "pending"));
      }
      resume() {
        "pending" === this.state && this.scheduleResolve();
      }
    }
    let tF = new Set([B, F]);
    function tO(t, e) {
      let i = z(t);
      return (
        tF.has(i) || (i = D),
        i.getAnimatableNone ? i.getAnimatableNone(e) : void 0
      );
    }
    let t$ = new Set(["auto", "none", "0"]);
    class tW extends tB {
      constructor(t, e, i, s, n) {
        super(t, e, i, s, n, !0);
      }
      readKeyframes() {
        let { unresolvedKeyframes: t, element: e, name: i } = this;
        if (!e || !e.current) return;
        super.readKeyframes();
        for (let i = 0; i < t.length; i++) {
          let s = t[i];
          if ("string" == typeof s && tr((s = s.trim()))) {
            let n = (function t(e, i, s = 1) {
              te(
                s <= 4,
                `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`,
                "max-css-var-depth"
              );
              let [n, r] = (function (t) {
                let e = tl.exec(t);
                if (!e) return [,];
                let [, i, s, n] = e;
                return [`--${i ?? s}`, n];
              })(e);
              if (!n) return;
              let a = window.getComputedStyle(i).getPropertyValue(n);
              if (a) {
                let t = a.trim();
                return /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t)
                  ? parseFloat(t)
                  : t;
              }
              return tr(r) ? t(r, i, s + 1) : r;
            })(s, e.current);
            void 0 !== n && (t[i] = n),
              i === t.length - 1 && (this.finalKeyframe = s);
          }
        }
        if ((this.resolveNoneKeyframes(), !G.has(i) || 2 !== t.length)) return;
        let [s, n] = t,
          r = Z(s),
          a = Z(n);
        if (to(s) !== to(n) && tj[i]) {
          this.needsMeasurement = !0;
          return;
        }
        if (r !== a)
          if (tv(r) && tv(a))
            for (let e = 0; e < t.length; e++) {
              let i = t[e];
              "string" == typeof i && (t[e] = parseFloat(i));
            }
          else tj[i] && (this.needsMeasurement = !0);
      }
      resolveNoneKeyframes() {
        let { unresolvedKeyframes: t, name: e } = this,
          i = [];
        for (let e = 0; e < t.length; e++)
          (null === t[e] ||
            (function (t) {
              if ("number" == typeof t) return 0 === t;
              if (null === t) return !0;
              return "none" === t || "0" === t || /^0[^.\s]+$/u.test(t);
            })(t[e])) &&
            i.push(e);
        i.length &&
          (function (t, e, i) {
            let s,
              n = 0;
            for (; n < t.length && !s; ) {
              let e = t[n];
              "string" == typeof e &&
                !t$.has(e) &&
                N(e).values.length &&
                (s = t[n]),
                n++;
            }
            if (s && i) for (let n of e) t[n] = tO(i, s);
          })(t, i, e);
      }
      measureInitialState() {
        let { element: t, unresolvedKeyframes: e, name: i } = this;
        if (!t || !t.current) return;
        "height" === i && (this.suspendedScrollY = window.pageYOffset),
          (this.measuredOrigin = tj[i](
            t.measureViewportBox(),
            window.getComputedStyle(t.current)
          )),
          (e[0] = this.measuredOrigin);
        let s = e[e.length - 1];
        void 0 !== s && t.getValue(i, s).jump(s, !1);
      }
      measureEndState() {
        let { element: t, name: e, unresolvedKeyframes: i } = this;
        if (!t || !t.current) return;
        let s = t.getValue(e);
        s && s.jump(this.measuredOrigin, !1);
        let n = i.length - 1,
          r = i[n];
        (i[n] = tj[e](
          t.measureViewportBox(),
          window.getComputedStyle(t.current)
        )),
          null !== r &&
            void 0 === this.finalKeyframe &&
            (this.finalKeyframe = r),
          this.removedTransforms?.length &&
            this.removedTransforms.forEach(([e, i]) => {
              t.getValue(e).set(i);
            }),
          this.resolveNoneKeyframes();
      }
    }
    let tz = (t) => 1e3 * t;
    function t_(t, e) {
      -1 === t.indexOf(e) && t.push(e);
    }
    function tU(t, e) {
      let i = t.indexOf(e);
      i > -1 && t.splice(i, 1);
    }
    class tH {
      constructor() {
        this.subscriptions = [];
      }
      add(t) {
        return t_(this.subscriptions, t), () => tU(this.subscriptions, t);
      }
      notify(t, e, i) {
        let s = this.subscriptions.length;
        if (s)
          if (1 === s) this.subscriptions[0](t, e, i);
          else
            for (let n = 0; n < s; n++) {
              let s = this.subscriptions[n];
              s && s(t, e, i);
            }
      }
      getSize() {
        return this.subscriptions.length;
      }
      clear() {
        this.subscriptions.length = 0;
      }
    }
    function tY(t, e, i) {
      e.startsWith("--") ? t.style.setProperty(e, i) : (t.style[e] = i);
    }
    function tX(t) {
      let e;
      return () => (void 0 === e && (e = t()), e);
    }
    let tG = {};
    function tK(t, e) {
      let i = tX(t);
      return () => tG[e] ?? i();
    }
    let tq = tK(() => void 0 !== window.ScrollTimeline, "scrollTimeline"),
      tZ = tK(() => void 0 !== window.ViewTimeline, "viewTimeline");
    t.s(
      ["supportsScrollTimeline", 0, tq, "supportsViewTimeline", 0, tZ],
      75796
    );
    let tJ = (t) => null !== t;
    function tQ(t, { repeat: e, repeatType: i = "loop" }, s, n = 1) {
      let r = t.filter(tJ),
        a = n < 0 || (e && "loop" !== i && e % 2 == 1) ? 0 : r.length - 1;
      return a && void 0 !== s ? s : r[a];
    }
    class t0 {
      constructor() {
        this.updateFinished();
      }
      get finished() {
        return this._finished;
      }
      updateFinished() {
        this._finished = new Promise((t) => {
          this.resolve = t;
        });
      }
      notifyFinished() {
        this.resolve();
      }
      then(t, e) {
        return this.finished.then(t, e);
      }
    }
    let t1 = { layout: 0, mainThread: 0, waapi: 0 },
      t2 = (t) => Array.isArray(t) && "number" == typeof t[0],
      t5 = tK(() => {
        try {
          document
            .createElement("div")
            .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
        } catch (t) {
          return !1;
        }
        return !0;
      }, "linearEasing"),
      t3 = (t, e, i = 10) => {
        let s = "",
          n = Math.max(Math.round(e / i), 2);
        for (let e = 0; e < n; e++)
          s += Math.round(1e4 * t(e / (n - 1))) / 1e4 + ", ";
        return `linear(${s.substring(0, s.length - 2)})`;
      },
      t4 = ([t, e, i, s]) => `cubic-bezier(${t}, ${e}, ${i}, ${s})`,
      t6 = {
        linear: "linear",
        ease: "ease",
        easeIn: "ease-in",
        easeOut: "ease-out",
        easeInOut: "ease-in-out",
        circIn: t4([0, 0.65, 0.55, 1]),
        circOut: t4([0.55, 0, 1, 0.45]),
        backIn: t4([0.31, 0.01, 0.66, -0.59]),
        backOut: t4([0.33, 1.53, 0.69, 0.99]),
      };
    function t8(t) {
      return "function" == typeof t && "applyToOptions" in t;
    }
    class t7 extends t0 {
      constructor(t) {
        if (
          (super(),
          (this.finishedTime = null),
          (this.isStopped = !1),
          (this.manualStartTime = null),
          !t)
        )
          return;
        const {
          element: e,
          name: i,
          keyframes: s,
          pseudoElement: n,
          allowFlatten: r = !1,
          finalKeyframe: a,
          onComplete: o,
        } = t;
        (this.isPseudoElement = !!n),
          (this.allowFlatten = r),
          (this.options = t),
          te(
            "string" != typeof t.type,
            'Mini animate() doesn\'t support "type" as a string.',
            "mini-spring"
          );
        const l = (function ({ type: t, ...e }) {
          return t8(t) && t5()
            ? t.applyToOptions(e)
            : (e.duration ?? (e.duration = 300),
              e.ease ?? (e.ease = "easeOut"),
              e);
        })(t);
        (this.animation = (function (
          t,
          e,
          i,
          {
            delay: s = 0,
            duration: n = 300,
            repeat: r = 0,
            repeatType: a = "loop",
            ease: o = "easeOut",
            times: l,
          } = {},
          h
        ) {
          let u = { [e]: i };
          l && (u.offset = l);
          let c = (function t(e, i) {
            if (e)
              return "function" == typeof e
                ? t5()
                  ? t3(e, i)
                  : "ease-out"
                : t2(e)
                ? t4(e)
                : Array.isArray(e)
                ? e.map((e) => t(e, i) || t6.easeOut)
                : t6[e];
          })(o, n);
          Array.isArray(c) && (u.easing = c);
          let d = {
            delay: s,
            duration: n,
            easing: Array.isArray(c) ? "linear" : c,
            fill: "both",
            iterations: r + 1,
            direction: "reverse" === a ? "alternate" : "normal",
          };
          h && (d.pseudoElement = h);
          let p = t.animate(u, d);
          return p;
        })(e, i, s, l, n)),
          !1 === l.autoplay && this.animation.pause(),
          (this.animation.onfinish = () => {
            if (((this.finishedTime = this.time), !n)) {
              let t = tQ(s, this.options, a, this.speed);
              this.updateMotionValue && this.updateMotionValue(t),
                tY(e, i, t),
                this.animation.cancel();
            }
            o?.(), this.notifyFinished();
          });
      }
      play() {
        this.isStopped ||
          ((this.manualStartTime = null),
          this.animation.play(),
          "finished" === this.state && this.updateFinished());
      }
      pause() {
        this.animation.pause();
      }
      complete() {
        this.animation.finish?.();
      }
      cancel() {
        try {
          this.animation.cancel();
        } catch (t) {}
      }
      stop() {
        if (this.isStopped) return;
        this.isStopped = !0;
        let { state: t } = this;
        "idle" !== t &&
          "finished" !== t &&
          (this.updateMotionValue
            ? this.updateMotionValue()
            : this.commitStyles(),
          this.isPseudoElement || this.cancel());
      }
      commitStyles() {
        let t = this.options?.element;
        !this.isPseudoElement &&
          t?.isConnected &&
          this.animation.commitStyles?.();
      }
      get duration() {
        return (
          Number(this.animation.effect?.getComputedTiming?.().duration || 0) /
          1e3
        );
      }
      get iterationDuration() {
        let { delay: t = 0 } = this.options || {};
        return this.duration + t / 1e3;
      }
      get time() {
        return (Number(this.animation.currentTime) || 0) / 1e3;
      }
      set time(t) {
        let e = null !== this.finishedTime;
        (this.manualStartTime = null),
          (this.finishedTime = null),
          (this.animation.currentTime = tz(t)),
          e && this.animation.pause();
      }
      get speed() {
        return this.animation.playbackRate;
      }
      set speed(t) {
        t < 0 && (this.finishedTime = null), (this.animation.playbackRate = t);
      }
      get state() {
        return null !== this.finishedTime
          ? "finished"
          : this.animation.playState;
      }
      get startTime() {
        return this.manualStartTime ?? Number(this.animation.startTime);
      }
      set startTime(t) {
        this.manualStartTime = this.animation.startTime = t;
      }
      attachTimeline({ timeline: t, rangeStart: e, rangeEnd: i, observe: s }) {
        return (this.allowFlatten &&
          this.animation.effect?.updateTiming({ easing: "linear" }),
        (this.animation.onfinish = null),
        t && tq())
          ? ((this.animation.timeline = t),
            e && (this.animation.rangeStart = e),
            i && (this.animation.rangeEnd = i),
            tT)
          : s(this);
      }
    }
    let t9 = new Set(["opacity", "clipPath", "filter", "transform"]),
      { schedule: et, cancel: ee } = tP(queueMicrotask, !1);
    function ei() {
      e = void 0;
    }
    t.s(["cancelMicrotask", 0, ee, "microtask", 0, et], 54012);
    let es = {
        now: () => (
          void 0 === e &&
            es.set(
              tM.isProcessing || tk.useManualTiming
                ? tM.timestamp
                : performance.now()
            ),
          e
        ),
        set: (t) => {
          (e = t), queueMicrotask(ei);
        },
      },
      en = (t, e) => (e ? (1e3 / e) * t : 0);
    t.s(["velocityPerSecond", 0, en], 98361);
    let er = { current: void 0 };
    class ea {
      constructor(t, e = {}) {
        (this.canTrackVelocity = null),
          (this.events = {}),
          (this.updateAndNotify = (t) => {
            let e = es.now();
            if (
              (this.updatedAt !== e && this.setPrevFrameValue(),
              (this.prev = this.current),
              this.setCurrent(t),
              this.current !== this.prev &&
                (this.events.change?.notify(this.current), this.dependents))
            )
              for (let t of this.dependents) t.dirty();
          }),
          (this.hasAnimated = !1),
          this.setCurrent(t),
          (this.owner = e.owner);
      }
      setCurrent(t) {
        (this.current = t),
          (this.updatedAt = es.now()),
          null === this.canTrackVelocity &&
            void 0 !== t &&
            (this.canTrackVelocity = !isNaN(parseFloat(this.current)));
      }
      setPrevFrameValue(t = this.current) {
        (this.prevFrameValue = t), (this.prevUpdatedAt = this.updatedAt);
      }
      onChange(t) {
        return this.on("change", t);
      }
      on(t, e) {
        this.events[t] || (this.events[t] = new tH());
        let i = this.events[t].add(e);
        return "change" === t
          ? () => {
              i(),
                tA.read(() => {
                  this.events.change.getSize() || this.stop();
                });
            }
          : i;
      }
      clearListeners() {
        for (let t in this.events) this.events[t].clear();
      }
      attach(t, e) {
        (this.passiveEffect = t), (this.stopPassiveEffect = e);
      }
      set(t) {
        this.passiveEffect
          ? this.passiveEffect(t, this.updateAndNotify)
          : this.updateAndNotify(t);
      }
      setWithVelocity(t, e, i) {
        this.set(e),
          (this.prev = void 0),
          (this.prevFrameValue = t),
          (this.prevUpdatedAt = this.updatedAt - i);
      }
      jump(t, e = !0) {
        this.updateAndNotify(t),
          (this.prev = t),
          (this.prevUpdatedAt = this.prevFrameValue = void 0),
          e && this.stop(),
          this.stopPassiveEffect && this.stopPassiveEffect();
      }
      dirty() {
        this.events.change?.notify(this.current);
      }
      addDependent(t) {
        this.dependents || (this.dependents = new Set()),
          this.dependents.add(t);
      }
      removeDependent(t) {
        this.dependents && this.dependents.delete(t);
      }
      get() {
        return er.current && er.current.push(this), this.current;
      }
      getPrevious() {
        return this.prev;
      }
      getVelocity() {
        let t = es.now();
        if (
          !this.canTrackVelocity ||
          void 0 === this.prevFrameValue ||
          t - this.updatedAt > 30
        )
          return 0;
        let e = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
        return en(
          parseFloat(this.current) - parseFloat(this.prevFrameValue),
          e
        );
      }
      start(t) {
        return (
          this.stop(),
          new Promise((e) => {
            (this.hasAnimated = !0),
              (this.animation = t(e)),
              this.events.animationStart && this.events.animationStart.notify();
          }).then(() => {
            this.events.animationComplete &&
              this.events.animationComplete.notify(),
              this.clearAnimation();
          })
        );
      }
      stop() {
        this.animation &&
          (this.animation.stop(),
          this.events.animationCancel && this.events.animationCancel.notify()),
          this.clearAnimation();
      }
      isAnimating() {
        return !!this.animation;
      }
      clearAnimation() {
        delete this.animation;
      }
      destroy() {
        this.dependents?.clear(),
          this.events.destroy?.notify(),
          this.clearListeners(),
          this.stop(),
          this.stopPassiveEffect && this.stopPassiveEffect();
      }
    }
    function eo(t, e) {
      return new ea(t, e);
    }
    t.s(["collectMotionValues", 0, er, "motionValue", 0, eo], 64355);
    let el = [...q, P, D],
      eh = new WeakMap();
    function eu(t) {
      return null !== t && "object" == typeof t && "function" == typeof t.start;
    }
    function ec(t) {
      return "string" == typeof t || Array.isArray(t);
    }
    let ed = [
        "animate",
        "whileInView",
        "whileFocus",
        "whileHover",
        "whileTap",
        "whileDrag",
        "exit",
      ],
      ep = ["initial", ...ed];
    function em(t) {
      return eu(t.animate) || ep.some((e) => ec(t[e]));
    }
    function ef(t) {
      return !!(em(t) || t.variants);
    }
    let eg = { current: null },
      ex = { current: !1 },
      ey = "u" > typeof window;
    function ev(t) {
      let e = [{}, {}];
      return (
        t?.values.forEach((t, i) => {
          (e[0][i] = t.get()), (e[1][i] = t.getVelocity());
        }),
        e
      );
    }
    function eb(t, e, i, s) {
      if ("function" == typeof e) {
        let [n, r] = ev(s);
        e = e(void 0 !== i ? i : t.custom, n, r);
      }
      if (
        ("string" == typeof e && (e = t.variants && t.variants[e]),
        "function" == typeof e)
      ) {
        let [n, r] = ev(s);
        e = e(void 0 !== i ? i : t.custom, n, r);
      }
      return e;
    }
    let ew = [
        "AnimationStart",
        "AnimationComplete",
        "Update",
        "BeforeLayoutMeasure",
        "LayoutMeasure",
        "LayoutAnimationStart",
        "LayoutAnimationComplete",
      ],
      ej = {};
    class eT {
      scrapeMotionValuesFromProps(t, e, i) {
        return {};
      }
      constructor(
        {
          parent: t,
          props: e,
          presenceContext: i,
          reducedMotionConfig: s,
          skipAnimations: n,
          blockInitialAnimation: r,
          visualState: a,
        },
        o = {}
      ) {
        (this.current = null),
          (this.children = new Set()),
          (this.isVariantNode = !1),
          (this.isControllingVariants = !1),
          (this.shouldReduceMotion = null),
          (this.shouldSkipAnimations = !1),
          (this.values = new Map()),
          (this.KeyframeResolver = tB),
          (this.features = {}),
          (this.valueSubscriptions = new Map()),
          (this.prevMotionValues = {}),
          (this.hasBeenMounted = !1),
          (this.events = {}),
          (this.propEventSubscriptions = {}),
          (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
          (this.render = () => {
            this.current &&
              (this.triggerBuild(),
              this.renderInstance(
                this.current,
                this.renderState,
                this.props.style,
                this.projection
              ));
          }),
          (this.renderScheduledAt = 0),
          (this.scheduleRender = () => {
            let t = es.now();
            this.renderScheduledAt < t &&
              ((this.renderScheduledAt = t), tA.render(this.render, !1, !0));
          });
        const { latestValues: l, renderState: h } = a;
        (this.latestValues = l),
          (this.baseTarget = { ...l }),
          (this.initialValues = e.initial ? { ...l } : {}),
          (this.renderState = h),
          (this.parent = t),
          (this.props = e),
          (this.presenceContext = i),
          (this.depth = t ? t.depth + 1 : 0),
          (this.reducedMotionConfig = s),
          (this.skipAnimationsConfig = n),
          (this.options = o),
          (this.blockInitialAnimation = !!r),
          (this.isControllingVariants = em(e)),
          (this.isVariantNode = ef(e)),
          this.isVariantNode && (this.variantChildren = new Set()),
          (this.manuallyAnimateOnMount = !!(t && t.current));
        const { willChange: u, ...c } = this.scrapeMotionValuesFromProps(
          e,
          {},
          this
        );
        for (const t in c) {
          const e = c[t];
          void 0 !== l[t] && X(e) && e.set(l[t]);
        }
      }
      mount(t) {
        if (this.hasBeenMounted)
          for (let t in this.initialValues)
            this.values.get(t)?.jump(this.initialValues[t]),
              (this.latestValues[t] = this.initialValues[t]);
        (this.current = t),
          eh.set(t, this),
          this.projection &&
            !this.projection.instance &&
            this.projection.mount(t),
          this.parent &&
            this.isVariantNode &&
            !this.isControllingVariants &&
            (this.removeFromVariantTree = this.parent.addVariantChild(this)),
          this.values.forEach((t, e) => this.bindToMotionValue(e, t)),
          "never" === this.reducedMotionConfig
            ? (this.shouldReduceMotion = !1)
            : "always" === this.reducedMotionConfig
            ? (this.shouldReduceMotion = !0)
            : (ex.current ||
                (function () {
                  if (((ex.current = !0), ey))
                    if (window.matchMedia) {
                      let t = window.matchMedia("(prefers-reduced-motion)"),
                        e = () => (eg.current = t.matches);
                      t.addEventListener("change", e), e();
                    } else eg.current = !1;
                })(),
              (this.shouldReduceMotion = eg.current)),
          (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
          this.parent?.addChild(this),
          this.update(this.props, this.presenceContext),
          (this.hasBeenMounted = !0);
      }
      unmount() {
        for (let t in (this.projection && this.projection.unmount(),
        tE(this.notifyUpdate),
        tE(this.render),
        this.valueSubscriptions.forEach((t) => t()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        this.parent?.removeChild(this),
        this.events))
          this.events[t].clear();
        for (let t in this.features) {
          let e = this.features[t];
          e && (e.unmount(), (e.isMounted = !1));
        }
        this.current = null;
      }
      addChild(t) {
        this.children.add(t),
          this.enteringChildren ?? (this.enteringChildren = new Set()),
          this.enteringChildren.add(t);
      }
      removeChild(t) {
        this.children.delete(t),
          this.enteringChildren && this.enteringChildren.delete(t);
      }
      bindToMotionValue(t, e) {
        let i;
        if (
          (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(),
          e.accelerate && t9.has(t) && this.current instanceof HTMLElement)
        ) {
          let {
              factory: i,
              keyframes: s,
              times: n,
              ease: r,
              duration: a,
            } = e.accelerate,
            o = new t7({
              element: this.current,
              name: t,
              keyframes: s,
              times: n,
              ease: r,
              duration: tz(a),
            }),
            l = i(o);
          this.valueSubscriptions.set(t, () => {
            l(), o.cancel();
          });
          return;
        }
        let s = r.has(t);
        s && this.onBindTransform && this.onBindTransform();
        let n = e.on("change", (e) => {
          (this.latestValues[t] = e),
            this.props.onUpdate && tA.preRender(this.notifyUpdate),
            s && this.projection && (this.projection.isTransformDirty = !0),
            this.scheduleRender();
        });
        "u" > typeof window &&
          window.MotionCheckAppearSync &&
          (i = window.MotionCheckAppearSync(this, t, e)),
          this.valueSubscriptions.set(t, () => {
            n(), i && i();
          });
      }
      sortNodePosition(t) {
        return this.current &&
          this.sortInstanceNodePosition &&
          this.type === t.type
          ? this.sortInstanceNodePosition(this.current, t.current)
          : 0;
      }
      updateFeatures() {
        let t = "animation";
        for (t in ej) {
          let e = ej[t];
          if (!e) continue;
          let { isEnabled: i, Feature: s } = e;
          if (
            (!this.features[t] &&
              s &&
              i(this.props) &&
              (this.features[t] = new s(this)),
            this.features[t])
          ) {
            let e = this.features[t];
            e.isMounted ? e.update() : (e.mount(), (e.isMounted = !0));
          }
        }
      }
      triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props);
      }
      measureViewportBox() {
        return this.current
          ? this.measureInstanceViewportBox(this.current, this.props)
          : Y();
      }
      getStaticValue(t) {
        return this.latestValues[t];
      }
      setStaticValue(t, e) {
        this.latestValues[t] = e;
      }
      update(t, e) {
        (t.transformTemplate || this.props.transformTemplate) &&
          this.scheduleRender(),
          (this.prevProps = this.props),
          (this.props = t),
          (this.prevPresenceContext = this.presenceContext),
          (this.presenceContext = e);
        for (let e = 0; e < ew.length; e++) {
          let i = ew[e];
          this.propEventSubscriptions[i] &&
            (this.propEventSubscriptions[i](),
            delete this.propEventSubscriptions[i]);
          let s = t["on" + i];
          s && (this.propEventSubscriptions[i] = this.on(i, s));
        }
        (this.prevMotionValues = (function (t, e, i) {
          for (let s in e) {
            let n = e[s],
              r = i[s];
            if (X(n)) t.addValue(s, n);
            else if (X(r)) t.addValue(s, eo(n, { owner: t }));
            else if (r !== n)
              if (t.hasValue(s)) {
                let e = t.getValue(s);
                !0 === e.liveStyle ? e.jump(n) : e.hasAnimated || e.set(n);
              } else {
                let e = t.getStaticValue(s);
                t.addValue(s, eo(void 0 !== e ? e : n, { owner: t }));
              }
          }
          for (let s in i) void 0 === e[s] && t.removeValue(s);
          return e;
        })(
          this,
          this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this),
          this.prevMotionValues
        )),
          this.handleChildMotionValue && this.handleChildMotionValue();
      }
      getProps() {
        return this.props;
      }
      getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0;
      }
      getDefaultTransition() {
        return this.props.transition;
      }
      getTransformPagePoint() {
        return this.props.transformPagePoint;
      }
      getClosestVariantNode() {
        return this.isVariantNode
          ? this
          : this.parent
          ? this.parent.getClosestVariantNode()
          : void 0;
      }
      addVariantChild(t) {
        let e = this.getClosestVariantNode();
        if (e)
          return (
            e.variantChildren && e.variantChildren.add(t),
            () => e.variantChildren.delete(t)
          );
      }
      addValue(t, e) {
        let i = this.values.get(t);
        e !== i &&
          (i && this.removeValue(t),
          this.bindToMotionValue(t, e),
          this.values.set(t, e),
          (this.latestValues[t] = e.get()));
      }
      removeValue(t) {
        this.values.delete(t);
        let e = this.valueSubscriptions.get(t);
        e && (e(), this.valueSubscriptions.delete(t)),
          delete this.latestValues[t],
          this.removeValueFromRenderState(t, this.renderState);
      }
      hasValue(t) {
        return this.values.has(t);
      }
      getValue(t, e) {
        if (this.props.values && this.props.values[t])
          return this.props.values[t];
        let i = this.values.get(t);
        return (
          void 0 === i &&
            void 0 !== e &&
            ((i = eo(null === e ? void 0 : e, { owner: this })),
            this.addValue(t, i)),
          i
        );
      }
      readValue(t, e) {
        let i =
          void 0 === this.latestValues[t] && this.current
            ? this.getBaseTargetFromProps(this.props, t) ??
              this.readValueFromInstance(this.current, t, this.options)
            : this.latestValues[t];
        if (null != i) {
          let s, n;
          if (
            "string" == typeof i &&
            ((s = i),
            /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(s) ||
              ((n = i), /^0[^.\s]+$/u.test(n)))
          )
            i = parseFloat(i);
          else {
            let s;
            (s = i), !el.find(K(s)) && D.test(e) && (i = tO(t, e));
          }
          this.setBaseTarget(t, X(i) ? i.get() : i);
        }
        return X(i) ? i.get() : i;
      }
      setBaseTarget(t, e) {
        this.baseTarget[t] = e;
      }
      getBaseTarget(t) {
        let e,
          { initial: i } = this.props;
        if ("string" == typeof i || "object" == typeof i) {
          let s = eb(this.props, i, this.presenceContext?.custom);
          s && (e = s[t]);
        }
        if (i && void 0 !== e) return e;
        let s = this.getBaseTargetFromProps(this.props, t);
        return void 0 === s || X(s)
          ? void 0 !== this.initialValues[t] && void 0 === e
            ? void 0
            : this.baseTarget[t]
          : s;
      }
      on(t, e) {
        return (
          this.events[t] || (this.events[t] = new tH()), this.events[t].add(e)
        );
      }
      notify(t, ...e) {
        this.events[t] && this.events[t].notify(...e);
      }
      scheduleRenderMicrotask() {
        et.render(this.render);
      }
    }
    class ek extends eT {
      constructor() {
        super(...arguments), (this.KeyframeResolver = tW);
      }
      sortInstanceNodePosition(t, e) {
        return 2 & t.compareDocumentPosition(e) ? 1 : -1;
      }
      getBaseTargetFromProps(t, e) {
        let i = t.style;
        return i ? i[e] : void 0;
      }
      removeValueFromRenderState(t, { vars: e, style: i }) {
        delete e[t], delete i[t];
      }
      handleChildMotionValue() {
        this.childSubscription &&
          (this.childSubscription(), delete this.childSubscription);
        let { children: t } = this.props;
        X(t) &&
          (this.childSubscription = t.on("change", (t) => {
            this.current && (this.current.textContent = `${t}`);
          }));
      }
    }
    function eS(t) {
      return t.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
    }
    let eP = (t, e) => (e && "number" == typeof t ? e.transform(t) : t),
      eA = {
        x: "translateX",
        y: "translateY",
        z: "translateZ",
        transformPerspective: "perspective",
      },
      eE = n.length;
    function eM(t, e, i) {
      let { style: s, vars: a, transformOrigin: o } = t,
        l = !1,
        h = !1;
      for (let t in e) {
        let i = e[t];
        if (r.has(t)) {
          l = !0;
          continue;
        }
        if (ts(t)) {
          a[t] = i;
          continue;
        }
        {
          let e = eP(i, $[t]);
          t.startsWith("origin") ? ((h = !0), (o[t] = e)) : (s[t] = e);
        }
      }
      if (
        (!e.transform &&
          (l || i
            ? (s.transform = (function (t, e, i) {
                let s = "",
                  r = !0;
                for (let a = 0; a < eE; a++) {
                  let o = n[a],
                    l = t[o];
                  if (void 0 === l) continue;
                  let h = !0;
                  if ("number" == typeof l) h = l === +!!o.startsWith("scale");
                  else {
                    let t = parseFloat(l);
                    h = o.startsWith("scale") ? 1 === t : 0 === t;
                  }
                  if (!h || i) {
                    let t = eP(l, $[o]);
                    if (!h) {
                      r = !1;
                      let e = eA[o] || o;
                      s += `${e}(${t}) `;
                    }
                    i && (e[o] = t);
                  }
                }
                let a = t.pathRotation;
                return (
                  a && ((r = !1), (s += `rotate(${eP(a, $.pathRotation)}) `)),
                  (s = s.trim()),
                  i ? (s = i(e, r ? "" : s)) : r && (s = "none"),
                  s
                );
              })(e, t.transform, i))
            : s.transform && (s.transform = "none")),
        h)
      ) {
        let { originX: t = "50%", originY: e = "50%", originZ: i = 0 } = o;
        s.transformOrigin = `${t} ${e} ${i}`;
      }
    }
    let eC = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
      eN = { offset: "strokeDashoffset", array: "strokeDasharray" },
      eV = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
    function eD(
      t,
      {
        attrX: e,
        attrY: i,
        attrScale: s,
        pathLength: n,
        pathSpacing: r = 1,
        pathOffset: a = 0,
        ...o
      },
      l,
      h,
      u
    ) {
      if ((eM(t, o, h), l)) {
        t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
        return;
      }
      (t.attrs = t.style), (t.style = {});
      let { attrs: c, style: d } = t;
      for (let t of (c.transform &&
        ((d.transform = c.transform), delete c.transform),
      (d.transform || c.transformOrigin) &&
        ((d.transformOrigin = c.transformOrigin ?? "50% 50%"),
        delete c.transformOrigin),
      d.transform &&
        ((d.transformBox = u?.transformBox ?? "fill-box"),
        delete c.transformBox),
      eV))
        void 0 !== c[t] && ((d[t] = c[t]), delete c[t]);
      void 0 !== e && (c.x = e),
        void 0 !== i && (c.y = i),
        void 0 !== s && (c.scale = s),
        void 0 !== n &&
          (function (t, e, i = 1, s = 0, n = !0) {
            t.pathLength = 1;
            let r = n ? eC : eN;
            (t[r.offset] = `${-s}`), (t[r.array] = `${e} ${i}`);
          })(c, n, r, a, !1);
    }
    let eL = new Set([
        "baseFrequency",
        "diffuseConstant",
        "kernelMatrix",
        "kernelUnitLength",
        "keySplines",
        "keyTimes",
        "limitingConeAngle",
        "markerHeight",
        "markerWidth",
        "numOctaves",
        "targetX",
        "targetY",
        "surfaceScale",
        "specularConstant",
        "specularExponent",
        "stdDeviation",
        "tableValues",
        "viewBox",
        "gradientTransform",
        "pathLength",
        "startOffset",
        "textLength",
        "lengthAdjust",
      ]),
      eR = (t) => "string" == typeof t && "svg" === t.toLowerCase();
    function eI(t, { style: e, vars: i }, s, n) {
      let r,
        a = t.style;
      for (r in e) a[r] = e[r];
      for (r in (n?.applyProjectionStyles(a, s), i)) a.setProperty(r, i[r]);
    }
    function eB(t, e) {
      return e.max === e.min ? 0 : (t / (e.max - e.min)) * 100;
    }
    let eF = {
        correct: (t, e) => {
          if (!e.target) return t;
          if ("string" == typeof t)
            if (!w.test(t)) return t;
            else t = parseFloat(t);
          let i = eB(t, e.target.x),
            s = eB(t, e.target.y);
          return `${i}% ${s}%`;
        },
      },
      eO = (t, e, i) => t + (e - t) * i,
      e$ = {
        borderRadius: {
          ...eF,
          applyTo: [
            "borderTopLeftRadius",
            "borderTopRightRadius",
            "borderBottomLeftRadius",
            "borderBottomRightRadius",
          ],
        },
        borderTopLeftRadius: eF,
        borderTopRightRadius: eF,
        borderBottomLeftRadius: eF,
        borderBottomRightRadius: eF,
        boxShadow: {
          correct: (t, { treeScale: e, projectionDelta: i }) => {
            let s = D.parse(t);
            if (s.length > 5) return t;
            let n = D.createTransformer(t),
              r = +("number" != typeof s[0]),
              a = i.x.scale * e.x,
              o = i.y.scale * e.y;
            (s[0 + r] /= a), (s[1 + r] /= o);
            let l = eO(a, o, 0.5);
            return (
              "number" == typeof s[2 + r] && (s[2 + r] /= l),
              "number" == typeof s[3 + r] && (s[3 + r] /= l),
              n(s)
            );
          },
        },
      };
    function eW(t, { layout: e, layoutId: i }) {
      return (
        r.has(t) ||
        t.startsWith("origin") ||
        ((e || void 0 !== i) && (!!e$[t] || "opacity" === t))
      );
    }
    function ez(t, e, i) {
      let s = t.style,
        n = e?.style,
        r = {};
      if (!s) return r;
      for (let e in s)
        (X(s[e]) ||
          (n && X(n[e])) ||
          eW(e, t) ||
          i?.getValue(e)?.liveStyle !== void 0) &&
          (r[e] = s[e]);
      return r;
    }
    function e_(t, e, i) {
      let s = ez(t, e, i);
      for (let i in t)
        (X(t[i]) || X(e[i])) &&
          (s[
            -1 !== n.indexOf(i)
              ? "attr" + i.charAt(0).toUpperCase() + i.substring(1)
              : i
          ] = t[i]);
      return s;
    }
    class eU extends ek {
      constructor() {
        super(...arguments),
          (this.type = "svg"),
          (this.isSVGTag = !1),
          (this.measureInstanceViewportBox = Y);
      }
      getBaseTargetFromProps(t, e) {
        return t[e];
      }
      readValueFromInstance(t, e) {
        if (r.has(e)) {
          let t = z(e);
          return (t && t.default) || 0;
        }
        return (e = eL.has(e) ? e : eS(e)), t.getAttribute(e);
      }
      scrapeMotionValuesFromProps(t, e, i) {
        return e_(t, e, i);
      }
      build(t, e, i) {
        eD(t, e, this.isSVGTag, i.transformTemplate, i.style);
      }
      renderInstance(t, e, i, s) {
        for (let i in (eI(t, e, void 0, s), e.attrs))
          t.setAttribute(eL.has(i) ? i : eS(i), e.attrs[i]);
      }
      mount(t) {
        (this.isSVGTag = eR(t.tagName)), super.mount(t);
      }
    }
    function eH({ top: t, left: e, right: i, bottom: s }) {
      return { x: { min: e, max: i }, y: { min: t, max: s } };
    }
    function eY(t) {
      return void 0 === t || 1 === t;
    }
    function eX({ scale: t, scaleX: e, scaleY: i }) {
      return !eY(t) || !eY(e) || !eY(i);
    }
    function eG(t) {
      return (
        eX(t) ||
        eK(t) ||
        t.z ||
        t.rotate ||
        t.rotateX ||
        t.rotateY ||
        t.skewX ||
        t.skewY
      );
    }
    function eK(t) {
      var e, i;
      return ((e = t.x) && "0%" !== e) || ((i = t.y) && "0%" !== i);
    }
    function eq(t, e, i, s, n) {
      return void 0 !== n && (t = s + n * (t - s)), s + i * (t - s) + e;
    }
    function eZ(t, e = 0, i = 1, s, n) {
      (t.min = eq(t.min, e, i, s, n)), (t.max = eq(t.max, e, i, s, n));
    }
    function eJ(t, { x: e, y: i }) {
      eZ(t.x, e.translate, e.scale, e.originPoint),
        eZ(t.y, i.translate, i.scale, i.originPoint);
    }
    function eQ(t, e) {
      (t.min += e), (t.max += e);
    }
    function e0(t, e, i, s, n = 0.5) {
      let r = eO(t.min, t.max, n);
      eZ(t, e, i, r, s);
    }
    function e1(t, e) {
      return "string" == typeof t ? (parseFloat(t) / 100) * (e.max - e.min) : t;
    }
    function e2(t, e, i) {
      let s = i ?? t;
      e0(t.x, e1(e.x, s.x), e.scaleX, e.scale, e.originX),
        e0(t.y, e1(e.y, s.y), e.scaleY, e.scale, e.originY);
    }
    function e5(t, e) {
      return eH(
        (function (t, e) {
          if (!e) return t;
          let i = e({ x: t.left, y: t.top }),
            s = e({ x: t.right, y: t.bottom });
          return { top: i.y, left: i.x, bottom: s.y, right: s.x };
        })(t.getBoundingClientRect(), e)
      );
    }
    class e3 extends ek {
      constructor() {
        super(...arguments), (this.type = "html"), (this.renderInstance = eI);
      }
      readValueFromInstance(t, e) {
        if (r.has(e))
          return this.projection?.isProjecting
            ? tg(e)
            : ((t, e) => {
                let { transform: i = "none" } = getComputedStyle(t);
                return tx(i, e);
              })(t, e);
        {
          let i = window.getComputedStyle(t),
            s = (ts(e) ? i.getPropertyValue(e) : i[e]) || 0;
          return "string" == typeof s ? s.trim() : s;
        }
      }
      measureInstanceViewportBox(t, { transformPagePoint: e }) {
        return e5(t, e);
      }
      build(t, e, i) {
        eM(t, e, i.transformTemplate);
      }
      scrapeMotionValuesFromProps(t, e, i) {
        return ez(t, e, i);
      }
    }
    var e4 = t.i(73576);
    let e6 = [
      "animate",
      "circle",
      "defs",
      "desc",
      "ellipse",
      "g",
      "image",
      "line",
      "filter",
      "marker",
      "mask",
      "metadata",
      "path",
      "pattern",
      "polygon",
      "polyline",
      "rect",
      "stop",
      "switch",
      "symbol",
      "svg",
      "text",
      "tspan",
      "use",
      "view",
    ];
    function e8(t) {
      if ("string" != typeof t || t.includes("-"));
      else if (e6.indexOf(t) > -1 || /[A-Z]/u.test(t)) return !0;
      return !1;
    }
    var e7 = t.i(76350);
    let e9 = (0, e4.createContext)({});
    t.s(["LayoutGroupContext", 0, e9], 20575);
    let it = (0, e4.createContext)({ strict: !1 }),
      ie = (0, e4.createContext)({
        transformPagePoint: (t) => t,
        isStatic: !1,
        reducedMotion: "never",
      });
    t.s(["MotionConfigContext", 0, ie], 64896);
    let ii = (0, e4.createContext)({});
    function is(t) {
      return Array.isArray(t) ? t.join(" ") : t;
    }
    let ir = () => ({
      style: {},
      transform: {},
      transformOrigin: {},
      vars: {},
    });
    function ia(t, e, i) {
      for (let s in e) X(e[s]) || eW(s, i) || (t[s] = e[s]);
    }
    let io = () => ({ ...ir(), attrs: {} }),
      il = new Set([
        "animate",
        "exit",
        "variants",
        "initial",
        "style",
        "values",
        "variants",
        "transition",
        "transformTemplate",
        "custom",
        "inherit",
        "onBeforeLayoutMeasure",
        "onAnimationStart",
        "onAnimationComplete",
        "onUpdate",
        "onDragStart",
        "onDrag",
        "onDragEnd",
        "onMeasureDragConstraints",
        "onDirectionLock",
        "onDragTransitionEnd",
        "_dragX",
        "_dragY",
        "onHoverStart",
        "onHoverEnd",
        "onViewportEnter",
        "onViewportLeave",
        "globalTapTarget",
        "propagate",
        "ignoreStrict",
        "viewport",
      ]);
    function ih(t) {
      return (
        t.startsWith("while") ||
        (t.startsWith("drag") && "draggable" !== t) ||
        t.startsWith("layout") ||
        t.startsWith("onTap") ||
        t.startsWith("onPan") ||
        t.startsWith("onLayout") ||
        il.has(t)
      );
    }
    let iu = (t) => !ih(t);
    try {
      (J = (() => {
        let t = Error("Cannot find module '@emotion/is-prop-valid'");
        throw ((t.code = "MODULE_NOT_FOUND"), t);
      })().default),
        "function" == typeof J &&
          (iu = (t) => (t.startsWith("on") ? !ih(t) : J(t)));
    } catch {}
    function ic(t) {
      return X(t) ? t.get() : t;
    }
    let id = (0, e4.createContext)(null);
    function ip(t) {
      let e = (0, e4.useRef)(null);
      return null === e.current && (e.current = t()), e.current;
    }
    t.s(["PresenceContext", 0, id], 53821), t.s(["useConstant", 0, ip], 87775);
    let im = (t) => (e, i) => {
        let s = (0, e4.useContext)(ii),
          n = (0, e4.useContext)(id),
          r = () =>
            (function (
              { scrapeMotionValuesFromProps: t, createRenderState: e },
              i,
              s,
              n
            ) {
              return {
                latestValues: (function (t, e, i, s) {
                  let n = {},
                    r = s(t, {});
                  for (let t in r) n[t] = ic(r[t]);
                  let { initial: a, animate: o } = t,
                    l = em(t),
                    h = ef(t);
                  e &&
                    h &&
                    !l &&
                    !1 !== t.inherit &&
                    (void 0 === a && (a = e.initial),
                    void 0 === o && (o = e.animate));
                  let u = !!i && !1 === i.initial,
                    c = (u = u || !1 === a) ? o : a;
                  if (c && "boolean" != typeof c && !eu(c)) {
                    let e = Array.isArray(c) ? c : [c];
                    for (let i = 0; i < e.length; i++) {
                      let s = eb(t, e[i]);
                      if (s) {
                        let { transitionEnd: t, transition: e, ...i } = s;
                        for (let t in i) {
                          let e = i[t];
                          if (Array.isArray(e)) {
                            let t = u ? e.length - 1 : 0;
                            e = e[t];
                          }
                          null !== e && (n[t] = e);
                        }
                        for (let e in t) n[e] = t[e];
                      }
                    }
                  }
                  return n;
                })(i, s, n, t),
                renderState: e(),
              };
            })(t, e, s, n);
        return i ? r() : ip(r);
      },
      ig = im({ scrapeMotionValuesFromProps: ez, createRenderState: ir }),
      ix = im({ scrapeMotionValuesFromProps: e_, createRenderState: io }),
      iy = {
        animation: [
          "animate",
          "variants",
          "whileHover",
          "whileTap",
          "exit",
          "whileInView",
          "whileFocus",
          "whileDrag",
        ],
        exit: ["exit"],
        drag: ["drag", "dragControls"],
        focus: ["whileFocus"],
        hover: ["whileHover", "onHoverStart", "onHoverEnd"],
        tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
        pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
        inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
        layout: ["layout", "layoutId"],
      },
      iv = !1;
    function ib() {
      return (
        !(function () {
          if (iv) return;
          let t = {};
          for (let e in iy)
            t[e] = { isEnabled: (t) => iy[e].some((e) => !!t[e]) };
          (ej = t), (iv = !0);
        })(),
        ej
      );
    }
    let iw = Symbol.for("motionComponentSymbol"),
      ij = "data-" + eS("framerAppearId"),
      iT = (0, e4.createContext)({});
    function ik(t) {
      return (
        t &&
        "object" == typeof t &&
        Object.prototype.hasOwnProperty.call(t, "current")
      );
    }
    let iS = "u" > typeof window ? e4.useLayoutEffect : e4.useEffect;
    function iP(t, { forwardMotionProps: e = !1, type: i } = {}, s, n) {
      s &&
        (function (t) {
          let e = ib();
          for (let i in t) e[i] = { ...e[i], ...t[i] };
          ej = e;
        })(s);
      let r = i ? "svg" === i : e8(t),
        a = r ? ix : ig;
      function o(i, s) {
        var o;
        let l,
          h,
          u,
          c = {
            ...(0, e4.useContext)(ie),
            ...i,
            layoutId: (function ({ layoutId: t }) {
              let e = (0, e4.useContext)(e9).id;
              return e && void 0 !== t ? e + "-" + t : t;
            })(i),
          },
          { isStatic: d } = c,
          p = (function (t) {
            let { initial: e, animate: i } = (function (t, e) {
              if (em(t)) {
                let { initial: e, animate: i } = t;
                return {
                  initial: !1 === e || ec(e) ? e : void 0,
                  animate: ec(i) ? i : void 0,
                };
              }
              return !1 !== t.inherit ? e : {};
            })(t, (0, e4.useContext)(ii));
            return (0, e4.useMemo)(
              () => ({ initial: e, animate: i }),
              [is(e), is(i)]
            );
          })(i),
          m = a(i, d);
        if (!d && "u" > typeof window) {
          (0, e4.useContext)(it).strict;
          let e = (function (t) {
            let { drag: e, layout: i } = ib();
            if (!e && !i) return {};
            let s = { ...e, ...i };
            return {
              MeasureLayout:
                e?.isEnabled(t) || i?.isEnabled(t) ? s.MeasureLayout : void 0,
              ProjectionNode: s.ProjectionNode,
            };
          })(c);
          (l = e.MeasureLayout),
            (p.visualElement = (function (t, e, i, s, n, r) {
              let { visualElement: a } = (0, e4.useContext)(ii),
                o = (0, e4.useContext)(it),
                l = (0, e4.useContext)(id),
                h = (0, e4.useContext)(ie),
                u = h.reducedMotion,
                c = h.skipAnimations,
                d = (0, e4.useRef)(null),
                p = (0, e4.useRef)(!1);
              (s = s || o.renderer),
                !d.current &&
                  s &&
                  ((d.current = s(t, {
                    visualState: e,
                    parent: a,
                    props: i,
                    presenceContext: l,
                    blockInitialAnimation: !!l && !1 === l.initial,
                    reducedMotionConfig: u,
                    skipAnimations: c,
                    isSVG: r,
                  })),
                  p.current &&
                    d.current &&
                    (d.current.manuallyAnimateOnMount = !0));
              let m = d.current,
                f = (0, e4.useContext)(iT);
              m &&
                !m.projection &&
                n &&
                ("html" === m.type || "svg" === m.type) &&
                (function (t, e, i, s) {
                  let {
                    layoutId: n,
                    layout: r,
                    drag: a,
                    dragConstraints: o,
                    layoutScroll: l,
                    layoutRoot: h,
                    layoutAnchor: u,
                    layoutCrossfade: c,
                  } = e;
                  (t.projection = new i(
                    t.latestValues,
                    e["data-framer-portal-id"]
                      ? void 0
                      : (function t(e) {
                          if (e)
                            return !1 !== e.options.allowProjection
                              ? e.projection
                              : t(e.parent);
                        })(t.parent)
                  )),
                    t.projection.setOptions({
                      layoutId: n,
                      layout: r,
                      alwaysMeasureLayout: !!a || (o && ik(o)),
                      visualElement: t,
                      animationType: "string" == typeof r ? r : "both",
                      initialPromotionConfig: s,
                      crossfade: c,
                      layoutScroll: l,
                      layoutRoot: h,
                      layoutAnchor: u,
                    });
                })(d.current, i, n, f);
              let g = (0, e4.useRef)(!1);
              (0, e4.useInsertionEffect)(() => {
                m && g.current && m.update(i, l);
              });
              let x = i[ij],
                y = (0, e4.useRef)(
                  !!x &&
                    "u" > typeof window &&
                    !window.MotionHandoffIsComplete?.(x) &&
                    window.MotionHasOptimisedAnimation?.(x)
                );
              return (
                iS(() => {
                  (p.current = !0),
                    m &&
                      ((g.current = !0),
                      (window.MotionIsMounted = !0),
                      m.updateFeatures(),
                      m.scheduleRenderMicrotask(),
                      y.current &&
                        m.animationState &&
                        m.animationState.animateChanges());
                }),
                (0, e4.useEffect)(() => {
                  m &&
                    (!y.current &&
                      m.animationState &&
                      m.animationState.animateChanges(),
                    y.current &&
                      (queueMicrotask(() => {
                        window.MotionHandoffMarkAsComplete?.(x);
                      }),
                      (y.current = !1)),
                    (m.enteringChildren = void 0));
                }),
                m
              );
            })(t, m, c, n, e.ProjectionNode, r));
        }
        return (0, e7.jsxs)(ii.Provider, {
          value: p,
          children: [
            l && p.visualElement
              ? (0, e7.jsx)(l, { visualElement: p.visualElement, ...c })
              : null,
            (function (t, e, i, { latestValues: s }, n, r = !1, a) {
              let o = (
                  a ?? e8(t)
                    ? function (t, e, i, s) {
                        let n = (0, e4.useMemo)(() => {
                          let i = io();
                          return (
                            eD(i, e, eR(s), t.transformTemplate, t.style),
                            { ...i.attrs, style: { ...i.style } }
                          );
                        }, [e]);
                        if (t.style) {
                          let e = {};
                          ia(e, t.style, t), (n.style = { ...e, ...n.style });
                        }
                        return n;
                      }
                    : function (t, e) {
                        let i,
                          s,
                          n = {},
                          r =
                            ((i = t.style || {}),
                            ia((s = {}), i, t),
                            Object.assign(
                              s,
                              (function ({ transformTemplate: t }, e) {
                                return (0, e4.useMemo)(() => {
                                  let i = ir();
                                  return (
                                    eM(i, e, t),
                                    Object.assign({}, i.vars, i.style)
                                  );
                                }, [e]);
                              })(t, e)
                            ),
                            s);
                        return (
                          t.drag &&
                            !1 !== t.dragListener &&
                            ((n.draggable = !1),
                            (r.userSelect =
                              r.WebkitUserSelect =
                              r.WebkitTouchCallout =
                                "none"),
                            (r.touchAction =
                              !0 === t.drag
                                ? "none"
                                : `pan-${"x" === t.drag ? "y" : "x"}`)),
                          void 0 === t.tabIndex &&
                            (t.onTap || t.onTapStart || t.whileTap) &&
                            (n.tabIndex = 0),
                          (n.style = r),
                          n
                        );
                      }
                )(e, s, n, t),
                l = (function (t, e, i) {
                  let s = {};
                  for (let n in t)
                    ("values" !== n || "object" != typeof t.values) &&
                      !X(t[n]) &&
                      (iu(n) ||
                        (!0 === i && ih(n)) ||
                        (!e && !ih(n)) ||
                        (t.draggable && n.startsWith("onDrag"))) &&
                      (s[n] = t[n]);
                  return s;
                })(e, "string" == typeof t, r),
                h = t !== e4.Fragment ? { ...l, ...o, ref: i } : {},
                { children: u } = e,
                c = (0, e4.useMemo)(() => (X(u) ? u.get() : u), [u]);
              return (0, e4.createElement)(t, { ...h, children: c });
            })(
              t,
              i,
              ((o = p.visualElement),
              (h = (0, e4.useRef)(s)),
              (0, e4.useInsertionEffect)(() => {
                h.current = s;
              }),
              (u = (0, e4.useRef)(null)),
              (0, e4.useCallback)(
                (t) => {
                  t && m.onMount?.(t), o && (t ? o.mount(t) : o.unmount());
                  let e = h.current;
                  if ("function" == typeof e)
                    if (t) {
                      let i = e(t);
                      "function" == typeof i && (u.current = i);
                    } else u.current ? (u.current(), (u.current = null)) : e(t);
                  else e && (e.current = t);
                },
                [o]
              )),
              m,
              d,
              e,
              r
            ),
          ],
        });
      }
      o.displayName = `motion.${
        "string" == typeof t ? t : `create(${t.displayName ?? t.name ?? ""})`
      }`;
      let l = (0, e4.forwardRef)(o);
      return (l[iw] = t), l;
    }
    t.s(["useIsomorphicLayoutEffect", 0, iS], 197);
    class iA {
      constructor(t) {
        (this.isMounted = !1), (this.node = t);
      }
      update() {}
    }
    function iE(t, e, i) {
      let s = t.getProps();
      return eb(s, e, void 0 !== i ? i : s.custom, t);
    }
    function iM(t, e) {
      if (t?.inherit && e) {
        let { inherit: i, ...s } = t;
        return { ...e, ...s };
      }
      return t;
    }
    function iC(t, e) {
      let i = t?.[e] ?? t?.default ?? t;
      return i !== t ? iM(i, t) : i;
    }
    let iN = (t) => Array.isArray(t);
    function iV(t, e) {
      let i = t.getValue("willChange");
      if (X(i) && i.add) return i.add(e);
      if (!i && tk.WillChange) {
        let i = new tk.WillChange("auto");
        t.addValue("willChange", i), i.add(e);
      }
    }
    let iD = (...t) => t.reduce((t, e) => (i) => e(t(i)));
    function iL(t, e, i) {
      return (i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6)
        ? t + (e - t) * 6 * i
        : i < 0.5
        ? e
        : i < 2 / 3
        ? t + (e - t) * (2 / 3 - i) * 6
        : t;
    }
    function iR(t, e) {
      return (i) => (i > 0 ? e : t);
    }
    let iI = (t, e, i) => {
        let s = t * t,
          n = i * (e * e - s) + s;
        return n < 0 ? 0 : Math.sqrt(n);
      },
      iB = [x, g, S];
    function iF(t) {
      let e = iB.find((e) => e.test(t));
      if (
        (tt(
          !!e,
          `'${t}' is not an animatable color. Use the equivalent color code instead.`,
          "color-not-animatable"
        ),
        !e)
      )
        return !1;
      let i = e.parse(t);
      return (
        e === S &&
          (i = (function ({ hue: t, saturation: e, lightness: i, alpha: s }) {
            (t /= 360), (i /= 100);
            let n = 0,
              r = 0,
              a = 0;
            if ((e /= 100)) {
              let s = i < 0.5 ? i * (1 + e) : i + e - i * e,
                o = 2 * i - s;
              (n = iL(o, s, t + 1 / 3)),
                (r = iL(o, s, t)),
                (a = iL(o, s, t - 1 / 3));
            } else n = r = a = i;
            return {
              red: Math.round(255 * n),
              green: Math.round(255 * r),
              blue: Math.round(255 * a),
              alpha: s,
            };
          })(i)),
        i
      );
    }
    let iO = (t, e) => {
        let i = iF(t),
          s = iF(e);
        if (!i || !s) return iR(t, e);
        let n = { ...i };
        return (t) => (
          (n.red = iI(i.red, s.red, t)),
          (n.green = iI(i.green, s.green, t)),
          (n.blue = iI(i.blue, s.blue, t)),
          (n.alpha = eO(i.alpha, s.alpha, t)),
          g.transform(n)
        );
      },
      i$ = new Set(["none", "hidden"]);
    function iW(t, e) {
      return (i) => eO(t, e, i);
    }
    function iz(t) {
      return "number" == typeof t
        ? iW
        : "string" == typeof t
        ? tr(t)
          ? iR
          : P.test(t)
          ? iO
          : iH
        : Array.isArray(t)
        ? i_
        : "object" == typeof t
        ? P.test(t)
          ? iO
          : iU
        : iR;
    }
    function i_(t, e) {
      let i = [...t],
        s = i.length,
        n = t.map((t, i) => iz(t)(t, e[i]));
      return (t) => {
        for (let e = 0; e < s; e++) i[e] = n[e](t);
        return i;
      };
    }
    function iU(t, e) {
      let i = { ...t, ...e },
        s = {};
      for (let n in i)
        void 0 !== t[n] && void 0 !== e[n] && (s[n] = iz(t[n])(t[n], e[n]));
      return (t) => {
        for (let e in s) i[e] = s[e](t);
        return i;
      };
    }
    let iH = (t, e) => {
      let i = D.createTransformer(e),
        s = N(t),
        n = N(e);
      if (
        !(
          s.indexes.var.length === n.indexes.var.length &&
          s.indexes.color.length === n.indexes.color.length &&
          s.indexes.number.length >= n.indexes.number.length
        )
      )
        return (
          tt(
            !0,
            `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,
            "complex-values-different"
          ),
          iR(t, e)
        );
      if ((i$.has(t) && !n.values.length) || (i$.has(e) && !s.values.length))
        return i$.has(t) ? (i) => (i <= 0 ? t : e) : (i) => (i >= 1 ? e : t);
      return iD(
        i_(
          (function (t, e) {
            let i = [],
              s = { color: 0, var: 0, number: 0 };
            for (let n = 0; n < e.values.length; n++) {
              let r = e.types[n],
                a = t.indexes[r][s[r]],
                o = t.values[a] ?? 0;
              (i[n] = o), s[r]++;
            }
            return i;
          })(s, n),
          n.values
        ),
        i
      );
    };
    function iY(t, e, i) {
      return "number" == typeof t &&
        "number" == typeof e &&
        "number" == typeof i
        ? eO(t, e, i)
        : iz(t)(t, e);
    }
    let iX = (t) => {
      let e = ({ timestamp: e }) => t(e);
      return {
        start: (t = !0) => tA.update(e, t),
        stop: () => tE(e),
        now: () => (tM.isProcessing ? tM.timestamp : es.now()),
      };
    };
    function iG(t) {
      let e = 0,
        i = t.next(e);
      for (; !i.done && e < 2e4; ) (e += 50), (i = t.next(e));
      return e >= 2e4 ? 1 / 0 : e;
    }
    let iK = 0.01,
      iq = 2,
      iZ = 0.005,
      iJ = 0.5;
    function iQ(t, e) {
      return t * Math.sqrt(1 - e * e);
    }
    let i0 = ["duration", "bounce"],
      i1 = ["stiffness", "damping", "mass"];
    function i2(t, e) {
      return e.some((e) => void 0 !== t[e]);
    }
    function i5(t = 0.3, e = 0.3) {
      let i,
        s,
        n,
        r,
        o,
        l,
        h =
          "object" != typeof t
            ? { visualDuration: t, keyframes: [0, 1], bounce: e }
            : t,
        { restSpeed: u, restDelta: c } = h,
        d = h.keyframes[0],
        p = h.keyframes[h.keyframes.length - 1],
        m = { done: !1, value: d },
        {
          stiffness: f,
          damping: g,
          mass: x,
          duration: y,
          velocity: v,
          isResolvedFromDuration: b,
        } = (function (t) {
          let e = {
            velocity: 0,
            stiffness: 100,
            damping: 10,
            mass: 1,
            isResolvedFromDuration: !1,
            ...t,
          };
          if (!i2(t, i1) && i2(t, i0))
            if (((e.velocity = 0), t.visualDuration)) {
              let i = (2 * Math.PI) / (1.2 * t.visualDuration),
                s = i * i,
                n = 2 * a(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(s);
              e = { ...e, mass: 1, stiffness: s, damping: n };
            } else {
              let i = (function ({
                duration: t = 800,
                bounce: e = 0.3,
                velocity: i = 0,
                mass: s = 1,
              }) {
                let n, r;
                tt(
                  t <= tz(10),
                  "Spring duration must be 10 seconds or less",
                  "spring-duration-limit"
                );
                let o = 1 - e;
                (o = a(0.05, 1, o)),
                  (t = a(0.01, 10, t / 1e3)),
                  o < 1
                    ? ((n = (e) => {
                        let s = e * o,
                          n = s * t;
                        return 0.001 - ((s - i) / iQ(e, o)) * Math.exp(-n);
                      }),
                      (r = (e) => {
                        let s = e * o * t,
                          r = Math.pow(o, 2) * Math.pow(e, 2) * t,
                          a = Math.exp(-s),
                          l = iQ(Math.pow(e, 2), o);
                        return (
                          ((s * i + i - r) * a * (-n(e) + 0.001 > 0 ? -1 : 1)) /
                          l
                        );
                      }))
                    : ((n = (e) =>
                        -0.001 + Math.exp(-e * t) * ((e - i) * t + 1)),
                      (r = (e) => t * t * (i - e) * Math.exp(-e * t)));
                let l = (function (t, e, i) {
                  let s = i;
                  for (let i = 1; i < 12; i++) s -= t(s) / e(s);
                  return s;
                })(n, r, 5 / t);
                if (((t = tz(t)), isNaN(l)))
                  return { stiffness: 100, damping: 10, duration: t };
                {
                  let e = Math.pow(l, 2) * s;
                  return {
                    stiffness: e,
                    damping: 2 * o * Math.sqrt(s * e),
                    duration: t,
                  };
                }
              })({ ...t, velocity: 0 });
              (e = { ...e, ...i, mass: 1 }).isResolvedFromDuration = !0;
            }
          return e;
        })({ ...h, velocity: -((h.velocity || 0) / 1e3) }),
        w = v || 0,
        j = g / (2 * Math.sqrt(f * x)),
        T = p - d,
        k = Math.sqrt(f / x) / 1e3,
        S = 5 > Math.abs(T);
      if ((u || (u = S ? iK : iq), c || (c = S ? iZ : iJ), j < 1))
        (n = iQ(k, j)),
          (r = (w + j * k * T) / n),
          (i = (t) =>
            p -
            Math.exp(-j * k * t) * (r * Math.sin(n * t) + T * Math.cos(n * t))),
          (o = j * k * r + T * n),
          (l = j * k * T - r * n),
          (s = (t) =>
            Math.exp(-j * k * t) * (o * Math.sin(n * t) + l * Math.cos(n * t)));
      else if (1 === j) {
        i = (t) => p - Math.exp(-k * t) * (T + (w + k * T) * t);
        let t = w + k * T;
        s = (e) => Math.exp(-k * e) * (k * t * e - w);
      } else {
        let t = k * Math.sqrt(j * j - 1);
        i = (e) => {
          let i = Math.exp(-j * k * e),
            s = Math.min(t * e, 300);
          return (
            p -
            (i * ((w + j * k * T) * Math.sinh(s) + t * T * Math.cosh(s))) / t
          );
        };
        let e = (w + j * k * T) / t,
          n = j * k * e - T * t,
          r = j * k * T - e * t;
        s = (e) => {
          let i = Math.exp(-j * k * e),
            s = Math.min(t * e, 300);
          return i * (n * Math.sinh(s) + r * Math.cosh(s));
        };
      }
      let P = {
        calculatedDuration: (b && y) || null,
        velocity: (t) => tz(s(t)),
        next: (t) => {
          if (!b && j < 1) {
            let e = Math.exp(-j * k * t),
              i = Math.sin(n * t),
              s = Math.cos(n * t),
              a = p - e * (r * i + T * s);
            return (
              (m.done =
                Math.abs(tz(e * (o * i + l * s))) <= u && Math.abs(p - a) <= c),
              (m.value = m.done ? p : a),
              m
            );
          }
          let e = i(t);
          return (
            b
              ? (m.done = t >= y)
              : (m.done = Math.abs(tz(s(t))) <= u && Math.abs(p - e) <= c),
            (m.value = m.done ? p : e),
            m
          );
        },
        toString: () => {
          let t = Math.min(iG(P), 2e4),
            e = t3((e) => P.next(t * e).value, t, 30);
          return t + "ms " + e;
        },
        toTransition: () => {},
      };
      return P;
    }
    function i3(t, e, i) {
      let s = Math.max(e - 5, 0);
      return en(i - t(s), e - s);
    }
    function i4({
      keyframes: t,
      velocity: e = 0,
      power: i = 0.8,
      timeConstant: s = 325,
      bounceDamping: n = 10,
      bounceStiffness: r = 500,
      modifyTarget: a,
      min: o,
      max: l,
      restDelta: h = 0.5,
      restSpeed: u,
    }) {
      let c,
        d,
        p = t[0],
        m = { done: !1, value: p },
        f = i * e,
        g = p + f,
        x = void 0 === a ? g : a(g);
      x !== g && (f = x - p);
      let y = (t) => -f * Math.exp(-t / s),
        v = (t) => x + y(t),
        b = (t) => {
          let e = y(t),
            i = v(t);
          (m.done = Math.abs(e) <= h), (m.value = m.done ? x : i);
        },
        w = (t) => {
          let e;
          if (
            ((e = m.value), (void 0 !== o && e < o) || (void 0 !== l && e > l))
          ) {
            var i;
            (c = t),
              (d = i5({
                keyframes: [
                  m.value,
                  ((i = m.value),
                  void 0 === o
                    ? l
                    : void 0 === l || Math.abs(o - i) < Math.abs(l - i)
                    ? o
                    : l),
                ],
                velocity: i3(v, t, m.value),
                damping: n,
                stiffness: r,
                restDelta: h,
                restSpeed: u,
              }));
          }
        };
      return (
        w(0),
        {
          calculatedDuration: null,
          next: (t) => {
            let e = !1;
            return (d || void 0 !== c || ((e = !0), b(t), w(t)),
            void 0 !== c && t >= c)
              ? d.next(t - c)
              : (e || b(t), m);
          },
        }
      );
    }
    i5.applyToOptions = (t) => {
      let e = (function (t, e = 100, i) {
        let s = i({ ...t, keyframes: [0, e] }),
          n = Math.min(iG(s), 2e4);
        return {
          type: "keyframes",
          ease: (t) => s.next(n * t).value / e,
          duration: n / 1e3,
        };
      })(t, 100, i5);
      return (
        (t.ease = e.ease),
        (t.duration = tz(e.duration)),
        (t.type = "keyframes"),
        t
      );
    };
    let i6 = (t, e, i) =>
      (((1 - 3 * i + 3 * e) * t + (3 * i - 6 * e)) * t + 3 * e) * t;
    function i8(t, e, i, s) {
      return t === e && i === s
        ? tT
        : (n) =>
            0 === n || 1 === n
              ? n
              : i6(
                  (function (t, e, i, s, n) {
                    let r,
                      a,
                      o = 0;
                    do
                      (r = i6((a = e + (i - e) / 2), s, n) - t) > 0
                        ? (i = a)
                        : (e = a);
                    while (Math.abs(r) > 1e-7 && ++o < 12);
                    return a;
                  })(n, 0, 1, t, i),
                  e,
                  s
                );
    }
    let i7 = i8(0.42, 0, 1, 1),
      i9 = i8(0, 0, 0.58, 1),
      st = i8(0.42, 0, 0.58, 1),
      se = (t) => (e) => e <= 0.5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2,
      si = (t) => (e) => 1 - t(1 - e),
      ss = i8(0.33, 1.53, 0.69, 0.99),
      sn = si(ss),
      sr = se(sn),
      sa = (t) =>
        t >= 1
          ? 1
          : (t *= 2) < 1
          ? 0.5 * sn(t)
          : 0.5 * (2 - Math.pow(2, -10 * (t - 1))),
      so = (t) => 1 - Math.sin(Math.acos(t)),
      sl = si(so),
      sh = se(so),
      su = {
        linear: tT,
        easeIn: i7,
        easeInOut: st,
        easeOut: i9,
        circIn: so,
        circInOut: sh,
        circOut: sl,
        backIn: sn,
        backInOut: sr,
        backOut: ss,
        anticipate: sa,
      },
      sc = (t) => {
        if (t2(t)) {
          te(
            4 === t.length,
            "Cubic bezier arrays must contain four numerical values.",
            "cubic-bezier-length"
          );
          let [e, i, s, n] = t;
          return i8(e, i, s, n);
        }
        return "string" == typeof t
          ? (te(
              void 0 !== su[t],
              `Invalid easing type '${t}'`,
              "invalid-easing-type"
            ),
            su[t])
          : t;
      },
      sd = (t, e, i) => {
        let s = e - t;
        return s ? (i - t) / s : 1;
      };
    function sp(t, e, { clamp: i = !0, ease: s, mixer: n } = {}) {
      let r = t.length;
      if (
        (te(
          r === e.length,
          "Both input and output ranges must be the same length",
          "range-length"
        ),
        1 === r)
      )
        return () => e[0];
      if (2 === r && e[0] === e[1]) return () => e[1];
      let o = t[0] === t[1];
      t[0] > t[r - 1] && ((t = [...t].reverse()), (e = [...e].reverse()));
      let l = (function (t, e, i) {
          let s = [],
            n = i || tk.mix || iY,
            r = t.length - 1;
          for (let i = 0; i < r; i++) {
            let r = n(t[i], t[i + 1]);
            e && (r = iD(Array.isArray(e) ? e[i] || tT : e, r)), s.push(r);
          }
          return s;
        })(e, s, n),
        h = l.length,
        u = (i) => {
          if (o && i < t[0]) return e[0];
          let s = 0;
          if (h > 1) for (; s < t.length - 2 && !(i < t[s + 1]); s++);
          let n = sd(t[s], t[s + 1], i);
          return l[s](n);
        };
      return i ? (e) => u(a(t[0], t[r - 1], e)) : u;
    }
    function sm(t) {
      let e = [0];
      return (
        !(function (t, e) {
          let i = t[t.length - 1];
          for (let s = 1; s <= e; s++) {
            let n = sd(0, e, s);
            t.push(eO(i, 1, n));
          }
        })(e, t.length - 1),
        e
      );
    }
    function sf({
      duration: t = 300,
      keyframes: e,
      times: i,
      ease: s = "easeInOut",
    }) {
      var n;
      let r = Array.isArray(s) && "number" != typeof s[0] ? s.map(sc) : sc(s),
        a = { done: !1, value: e[0] },
        o = sp(
          ((n = i && i.length === e.length ? i : sm(e)), n.map((e) => e * t)),
          e,
          {
            ease: Array.isArray(r)
              ? r
              : e.map(() => r || st).splice(0, e.length - 1),
          }
        );
      return {
        calculatedDuration: t,
        next: (e) => ((a.value = o(e)), (a.done = e >= t), a),
      };
    }
    t.s(["progress", 0, sd], 70934),
      t.s(["interpolate", 0, sp], 62667),
      t.s(["defaultOffset", 0, sm], 31224);
    let sg = { decay: i4, inertia: i4, tween: sf, keyframes: sf, spring: i5 };
    function sx(t) {
      "string" == typeof t.type && (t.type = sg[t.type]);
    }
    let sy = (t) => t / 100;
    class sv extends t0 {
      constructor(t) {
        super(),
          (this.state = "idle"),
          (this.startTime = null),
          (this.isStopped = !1),
          (this.currentTime = 0),
          (this.holdTime = null),
          (this.playbackSpeed = 1),
          (this.delayState = { done: !1, value: void 0 }),
          (this.stop = () => {
            let { motionValue: t } = this.options;
            t && t.updatedAt !== es.now() && this.tick(es.now()),
              (this.isStopped = !0),
              "idle" !== this.state &&
                (this.teardown(), this.options.onStop?.());
          }),
          t1.mainThread++,
          (this.options = t),
          this.initAnimation(),
          this.play(),
          !1 === t.autoplay && this.pause();
      }
      initAnimation() {
        let { options: t } = this;
        sx(t);
        let {
            type: e = sf,
            repeat: i = 0,
            repeatDelay: s = 0,
            repeatType: n,
            velocity: r = 0,
          } = t,
          { keyframes: a } = t,
          o = e || sf;
        o !== sf &&
          "number" != typeof a[0] &&
          ((this.mixKeyframes = iD(sy, iY(a[0], a[1]))), (a = [0, 100]));
        let l = o({ ...t, keyframes: a });
        "mirror" === n &&
          (this.mirroredGenerator = o({
            ...t,
            keyframes: [...a].reverse(),
            velocity: -r,
          })),
          null === l.calculatedDuration && (l.calculatedDuration = iG(l));
        let { calculatedDuration: h } = l;
        (this.calculatedDuration = h),
          (this.resolvedDuration = h + s),
          (this.totalDuration = this.resolvedDuration * (i + 1) - s),
          (this.generator = l);
      }
      updateTime(t) {
        let e = Math.round(t - this.startTime) * this.playbackSpeed;
        null !== this.holdTime
          ? (this.currentTime = this.holdTime)
          : (this.currentTime = e);
      }
      tick(t, e = !1) {
        let i,
          {
            generator: s,
            totalDuration: n,
            mixKeyframes: r,
            mirroredGenerator: o,
            resolvedDuration: l,
            calculatedDuration: h,
          } = this;
        if (null === this.startTime) return s.next(0);
        let {
          delay: u = 0,
          keyframes: c,
          repeat: d,
          repeatType: p,
          repeatDelay: m,
          type: f,
          onUpdate: g,
          finalKeyframe: x,
        } = this.options;
        this.speed > 0
          ? (this.startTime = Math.min(this.startTime, t))
          : this.speed < 0 &&
            (this.startTime = Math.min(t - n / this.speed, this.startTime)),
          e ? (this.currentTime = t) : this.updateTime(t);
        let y = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1),
          v = this.playbackSpeed >= 0 ? y < 0 : y > n;
        (this.currentTime = Math.max(y, 0)),
          "finished" === this.state &&
            null === this.holdTime &&
            (this.currentTime = n);
        let b = this.currentTime,
          w = s;
        if (d) {
          let t = Math.min(this.currentTime, n) / l,
            e = Math.floor(t),
            i = t % 1;
          !i && t >= 1 && (i = 1),
            1 === i && e--,
            (e = Math.min(e, d + 1)) % 2 &&
              ("reverse" === p
                ? ((i = 1 - i), m && (i -= m / l))
                : "mirror" === p && (w = o)),
            (b = a(0, 1, i) * l);
        }
        v
          ? ((this.delayState.value = c[0]), (i = this.delayState))
          : (i = w.next(b)),
          r && !v && (i.value = r(i.value));
        let { done: j } = i;
        v ||
          null === h ||
          (j =
            this.playbackSpeed >= 0
              ? this.currentTime >= n
              : this.currentTime <= 0);
        let T =
          null === this.holdTime &&
          ("finished" === this.state || ("running" === this.state && j));
        return (
          T && f !== i4 && (i.value = tQ(c, this.options, x, this.speed)),
          g && g(i.value),
          T && this.finish(),
          i
        );
      }
      then(t, e) {
        return this.finished.then(t, e);
      }
      get duration() {
        return this.calculatedDuration / 1e3;
      }
      get iterationDuration() {
        let { delay: t = 0 } = this.options || {};
        return this.duration + t / 1e3;
      }
      get time() {
        return this.currentTime / 1e3;
      }
      set time(t) {
        (t = tz(t)),
          (this.currentTime = t),
          null === this.startTime ||
          null !== this.holdTime ||
          0 === this.playbackSpeed
            ? (this.holdTime = t)
            : this.driver &&
              (this.startTime = this.driver.now() - t / this.playbackSpeed),
          this.driver
            ? this.driver.start(!1)
            : ((this.startTime = 0),
              (this.state = "paused"),
              (this.holdTime = t),
              this.tick(t));
      }
      getGeneratorVelocity() {
        let t = this.currentTime;
        if (t <= 0) return this.options.velocity || 0;
        if (this.generator.velocity) return this.generator.velocity(t);
        let e = this.generator.next(t).value;
        return i3((t) => this.generator.next(t).value, t, e);
      }
      get speed() {
        return this.playbackSpeed;
      }
      set speed(t) {
        let e = this.playbackSpeed !== t;
        e && this.driver && this.updateTime(es.now()),
          (this.playbackSpeed = t),
          e && this.driver && (this.time = this.currentTime / 1e3);
      }
      play() {
        if (this.isStopped) return;
        let { driver: t = iX, startTime: e } = this.options;
        this.driver || (this.driver = t((t) => this.tick(t))),
          this.options.onPlay?.();
        let i = this.driver.now();
        "finished" === this.state
          ? (this.updateFinished(), (this.startTime = i))
          : null !== this.holdTime
          ? (this.startTime = i - this.holdTime)
          : this.startTime || (this.startTime = e ?? i),
          "finished" === this.state &&
            this.speed < 0 &&
            (this.startTime += this.calculatedDuration),
          (this.holdTime = null),
          (this.state = "running"),
          this.driver.start();
      }
      pause() {
        (this.state = "paused"),
          this.updateTime(es.now()),
          (this.holdTime = this.currentTime);
      }
      complete() {
        "running" !== this.state && this.play(),
          (this.state = "finished"),
          (this.holdTime = null);
      }
      finish() {
        this.notifyFinished(),
          this.teardown(),
          (this.state = "finished"),
          this.options.onComplete?.();
      }
      cancel() {
        (this.holdTime = null),
          (this.startTime = 0),
          this.tick(0),
          this.teardown(),
          this.options.onCancel?.();
      }
      teardown() {
        (this.state = "idle"),
          this.stopDriver(),
          (this.startTime = this.holdTime = null),
          t1.mainThread--;
      }
      stopDriver() {
        this.driver && (this.driver.stop(), (this.driver = void 0));
      }
      sample(t) {
        return (this.startTime = 0), this.tick(t, !0);
      }
      attachTimeline(t) {
        return (
          this.options.allowFlatten &&
            ((this.options.type = "keyframes"),
            (this.options.ease = "linear"),
            this.initAnimation()),
          this.driver?.stop(),
          t.observe(this)
        );
      }
    }
    let sb = { anticipate: sa, backInOut: sr, circInOut: sh };
    class sw extends t7 {
      constructor(t) {
        !(function (t) {
          "string" == typeof t.ease && t.ease in sb && (t.ease = sb[t.ease]);
        })(t),
          sx(t),
          super(t),
          void 0 !== t.startTime &&
            !1 !== t.autoplay &&
            (this.startTime = t.startTime),
          (this.options = t);
      }
      updateMotionValue(t) {
        let {
          motionValue: e,
          onUpdate: i,
          onComplete: s,
          element: n,
          ...r
        } = this.options;
        if (!e) return;
        if (void 0 !== t) return void e.set(t);
        let o = new sv({ ...r, autoplay: !1 }),
          l = Math.max(10, es.now() - this.startTime),
          h = a(0, 10, l - 10),
          u = o.sample(l).value,
          { name: c } = this.options;
        n && c && tY(n, c, u),
          e.setWithVelocity(o.sample(Math.max(0, l - h)).value, u, h),
          o.stop();
      }
    }
    let sj = (t, e) =>
      "zIndex" !== e &&
      !!(
        "number" == typeof t ||
        Array.isArray(t) ||
        ("string" == typeof t &&
          (D.test(t) || "0" === t) &&
          !t.startsWith("url("))
      );
    function sT(t) {
      (t.duration = 0), (t.type = "keyframes");
    }
    let sk = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,
      sS = new Set([
        "color",
        "backgroundColor",
        "outlineColor",
        "fill",
        "stroke",
        "borderColor",
        "borderTopColor",
        "borderRightColor",
        "borderBottomColor",
        "borderLeftColor",
      ]),
      sP = tX(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
    class sA extends t0 {
      constructor({
        autoplay: t = !0,
        delay: e = 0,
        type: i = "keyframes",
        repeat: s = 0,
        repeatDelay: n = 0,
        repeatType: r = "loop",
        keyframes: a,
        name: o,
        motionValue: l,
        element: h,
        ...u
      }) {
        super(),
          (this.stop = () => {
            this._animation && (this._animation.stop(), this.stopTimeline?.()),
              this.keyframeResolver?.cancel();
          }),
          (this.createdAt = es.now());
        const c = {
            autoplay: t,
            delay: e,
            type: i,
            repeat: s,
            repeatDelay: n,
            repeatType: r,
            name: o,
            motionValue: l,
            element: h,
            ...u,
          },
          d = h?.KeyframeResolver || tB;
        (this.keyframeResolver = new d(
          a,
          (t, e, i) => this.onKeyframesResolved(t, e, c, !i),
          o,
          l,
          h
        )),
          this.keyframeResolver?.scheduleResolve();
      }
      onKeyframesResolved(t, e, i, s) {
        let n;
        this.keyframeResolver = void 0;
        let {
          name: r,
          type: a,
          velocity: o,
          delay: l,
          isHandoff: h,
          onUpdate: u,
        } = i;
        this.resolvedAt = es.now();
        let c = !0;
        !(function (t, e, i, s) {
          let n = t[0];
          if (null === n) return !1;
          if ("display" === e || "visibility" === e) return !0;
          let r = t[t.length - 1],
            a = sj(n, e),
            o = sj(r, e);
          return (
            tt(
              a === o,
              `You are trying to animate ${e} from "${n}" to "${r}". "${
                a ? r : n
              }" is not an animatable value.`,
              "value-not-animatable"
            ),
            !!a &&
              !!o &&
              ((function (t) {
                let e = t[0];
                if (1 === t.length) return !0;
                for (let i = 0; i < t.length; i++) if (t[i] !== e) return !0;
              })(t) ||
                (("spring" === i || t8(i)) && s))
          );
        })(t, r, a, o) &&
          ((c = !1),
          (tk.instantAnimations || !l) && u?.(tQ(t, i, e)),
          (t[0] = t[t.length - 1]),
          sT(i),
          (i.repeat = 0));
        let d = {
            startTime: s
              ? this.resolvedAt && this.resolvedAt - this.createdAt > 40
                ? this.resolvedAt
                : this.createdAt
              : void 0,
            finalKeyframe: e,
            ...i,
            keyframes: t,
          },
          p =
            c &&
            !h &&
            (function (t) {
              let {
                motionValue: e,
                name: i,
                repeatDelay: s,
                repeatType: n,
                damping: r,
                type: a,
                keyframes: o,
              } = t;
              if (!(e?.owner?.current instanceof HTMLElement)) return !1;
              let { onUpdate: l, transformTemplate: h } = e.owner.getProps();
              return (
                sP() &&
                i &&
                (t9.has(i) ||
                  (sS.has(i) &&
                    (function (t) {
                      for (let e = 0; e < t.length; e++)
                        if ("string" == typeof t[e] && sk.test(t[e])) return !0;
                      return !1;
                    })(o))) &&
                ("transform" !== i || !h) &&
                !l &&
                !s &&
                "mirror" !== n &&
                0 !== r &&
                "inertia" !== a
              );
            })(d),
          m = d.motionValue?.owner?.current;
        if (p)
          try {
            n = new sw({ ...d, element: m });
          } catch {
            n = new sv(d);
          }
        else n = new sv(d);
        n.finished
          .then(() => {
            this.notifyFinished();
          })
          .catch(tT),
          this.pendingTimeline &&
            ((this.stopTimeline = n.attachTimeline(this.pendingTimeline)),
            (this.pendingTimeline = void 0)),
          (this._animation = n);
      }
      get finished() {
        return this._animation ? this.animation.finished : this._finished;
      }
      then(t, e) {
        return this.finished.finally(t).then(() => {});
      }
      get animation() {
        return (
          this._animation ||
            (this.keyframeResolver?.resume(), (tL = !0), tI(), tR(), (tL = !1)),
          this._animation
        );
      }
      get duration() {
        return this.animation.duration;
      }
      get iterationDuration() {
        return this.animation.iterationDuration;
      }
      get time() {
        return this.animation.time;
      }
      set time(t) {
        this.animation.time = t;
      }
      get speed() {
        return this.animation.speed;
      }
      get state() {
        return this.animation.state;
      }
      set speed(t) {
        this.animation.speed = t;
      }
      get startTime() {
        return this.animation.startTime;
      }
      attachTimeline(t) {
        return (
          this._animation
            ? (this.stopTimeline = this.animation.attachTimeline(t))
            : (this.pendingTimeline = t),
          () => this.stop()
        );
      }
      play() {
        this.animation.play();
      }
      pause() {
        this.animation.pause();
      }
      complete() {
        this.animation.complete();
      }
      cancel() {
        this._animation && this.animation.cancel(),
          this.keyframeResolver?.cancel();
      }
    }
    let sE = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
      sM = { type: "keyframes", duration: 0.8 },
      sC = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
      sN = new Set([
        "when",
        "delay",
        "delayChildren",
        "staggerChildren",
        "staggerDirection",
        "repeat",
        "repeatType",
        "repeatDelay",
        "from",
        "elapsed",
      ]),
      sV =
        (t, e, i, s = {}, n, a) =>
        (o) => {
          let l = iC(s, t) || {},
            h = l.delay || s.delay || 0,
            { elapsed: u = 0 } = s;
          u -= tz(h);
          let c = {
            keyframes: Array.isArray(i) ? i : [null, i],
            ease: "easeOut",
            velocity: e.getVelocity(),
            ...l,
            delay: -u,
            onUpdate: (t) => {
              e.set(t), l.onUpdate && l.onUpdate(t);
            },
            onComplete: () => {
              o(), l.onComplete && l.onComplete();
            },
            name: t,
            motionValue: e,
            element: a ? void 0 : n,
          };
          !(function (t) {
            for (let e in t) if (!sN.has(e)) return !0;
            return !1;
          })(l) &&
            Object.assign(
              c,
              ((t, { keyframes: e }) =>
                e.length > 2
                  ? sM
                  : r.has(t)
                  ? t.startsWith("scale")
                    ? {
                        type: "spring",
                        stiffness: 550,
                        damping: 0 === e[1] ? 2 * Math.sqrt(550) : 30,
                        restSpeed: 10,
                      }
                    : sE
                  : sC)(t, c)
            ),
            c.duration && (c.duration = tz(c.duration)),
            c.repeatDelay && (c.repeatDelay = tz(c.repeatDelay)),
            void 0 !== c.from && (c.keyframes[0] = c.from);
          let d = !1;
          if (
            ((!1 !== c.type && (0 !== c.duration || c.repeatDelay)) ||
              (sT(c), 0 === c.delay && (d = !0)),
            (tk.instantAnimations ||
              tk.skipAnimations ||
              n?.shouldSkipAnimations ||
              l.skipAnimations) &&
              ((d = !0), sT(c), (c.delay = 0)),
            (c.allowFlatten = !l.type && !l.ease),
            d && !a && void 0 !== e.get())
          ) {
            let t = tQ(c.keyframes, l);
            if (void 0 !== t)
              return void tA.update(() => {
                c.onUpdate(t), c.onComplete();
              });
          }
          return l.isSync ? new sv(c) : new sA(c);
        };
    function sD(t, e, { delay: i = 0, transitionOverride: s, type: n } = {}) {
      let { transition: r, transitionEnd: a, ...o } = e,
        l = t.getDefaultTransition();
      r = r ? iM(r, l) : l;
      let h = r?.reduceMotion,
        u = r?.skipAnimations;
      s && (r = s);
      let c = [],
        d = n && t.animationState && t.animationState.getState()[n],
        p = r?.path;
      for (let e in (p && p.animateVisualElement(t, o, r, i, c), o)) {
        let s = t.getValue(e, t.latestValues[e] ?? null),
          n = o[e];
        if (
          void 0 === n ||
          (d &&
            (function ({ protectedKeys: t, needsAnimating: e }, i) {
              let s = t.hasOwnProperty(i) && !0 !== e[i];
              return (e[i] = !1), s;
            })(d, e))
        )
          continue;
        let a = { delay: i, ...iC(r || {}, e) };
        u && (a.skipAnimations = !0);
        let l = s.get();
        if (
          void 0 !== l &&
          !s.isAnimating() &&
          !Array.isArray(n) &&
          n === l &&
          !a.velocity
        ) {
          tA.update(() => s.set(n));
          continue;
        }
        let p = !1;
        if (window.MotionHandoffAnimation) {
          let i = t.props[ij];
          if (i) {
            let t = window.MotionHandoffAnimation(i, e, tA);
            null !== t && ((a.startTime = t), (p = !0));
          }
        }
        iV(t, e);
        let m = h ?? t.shouldReduceMotion;
        s.start(sV(e, s, n, m && G.has(e) ? { type: !1 } : a, t, p));
        let f = s.animation;
        f && c.push(f);
      }
      if (a) {
        let e = () =>
          tA.update(() => {
            a &&
              (function (t, e) {
                let {
                  transitionEnd: i = {},
                  transition: s = {},
                  ...n
                } = iE(t, e) || {};
                for (let e in (n = { ...n, ...i })) {
                  var r;
                  let i = iN((r = n[e])) ? r[r.length - 1] || 0 : r;
                  t.hasValue(e) ? t.getValue(e).set(i) : t.addValue(e, eo(i));
                }
              })(t, a);
          });
        c.length ? Promise.all(c).then(e) : e();
      }
      return c;
    }
    function sL(t, e, i, s = 0, n = 1) {
      let r = Array.from(t)
          .sort((t, e) => t.sortNodePosition(e))
          .indexOf(e),
        a = t.size,
        o = (a - 1) * s;
      return "function" == typeof i ? i(r, a) : 1 === n ? r * s : o - r * s;
    }
    function sR(t, e, i = {}) {
      let s = iE(t, e, "exit" === i.type ? t.presenceContext?.custom : void 0),
        { transition: n = t.getDefaultTransition() || {} } = s || {};
      i.transitionOverride && (n = i.transitionOverride);
      let r = s ? () => Promise.all(sD(t, s, i)) : () => Promise.resolve(),
        a =
          t.variantChildren && t.variantChildren.size
            ? (s = 0) => {
                let {
                  delayChildren: r = 0,
                  staggerChildren: a,
                  staggerDirection: o,
                } = n;
                return (function (t, e, i = 0, s = 0, n = 0, r = 1, a) {
                  let o = [];
                  for (let l of t.variantChildren)
                    l.notify("AnimationStart", e),
                      o.push(
                        sR(l, e, {
                          ...a,
                          delay:
                            i +
                            ("function" == typeof s ? 0 : s) +
                            sL(t.variantChildren, l, s, n, r),
                        }).then(() => l.notify("AnimationComplete", e))
                      );
                  return Promise.all(o);
                })(t, e, s, r, a, o, i);
              }
            : () => Promise.resolve(),
        { when: o } = n;
      if (!o) return Promise.all([r(), a(i.delay)]);
      {
        let [t, e] = "beforeChildren" === o ? [r, a] : [a, r];
        return t().then(() => e());
      }
    }
    let sI = ep.length;
    function sB(t, e) {
      if (!Array.isArray(e)) return !1;
      let i = e.length;
      if (i !== t.length) return !1;
      for (let s = 0; s < i; s++) if (e[s] !== t[s]) return !1;
      return !0;
    }
    let sF = [...ed].reverse(),
      sO = ed.length;
    function s$(t = !1) {
      return {
        isActive: t,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {},
      };
    }
    function sW() {
      return {
        animate: s$(!0),
        whileInView: s$(),
        whileHover: s$(),
        whileTap: s$(),
        whileDrag: s$(),
        whileFocus: s$(),
        exit: s$(),
      };
    }
    let sz = 0;
    function s_(t) {
      return [t("x"), t("y")];
    }
    function sU(t, e, i, s = { passive: !0 }) {
      return t.addEventListener(e, i, s), () => t.removeEventListener(e, i);
    }
    let sH = { x: !1, y: !1 };
    function sY(t) {
      return t.max - t.min;
    }
    function sX(t, e, i, s = 0.5) {
      (t.origin = s),
        (t.originPoint = eO(e.min, e.max, t.origin)),
        (t.scale = sY(i) / sY(e)),
        (t.translate = eO(i.min, i.max, t.origin) - t.originPoint),
        ((t.scale >= 0.9999 && t.scale <= 1.0001) || isNaN(t.scale)) &&
          (t.scale = 1),
        ((t.translate >= -0.01 && t.translate <= 0.01) || isNaN(t.translate)) &&
          (t.translate = 0);
    }
    function sG(t, e, i, s) {
      sX(t.x, e.x, i.x, s ? s.originX : void 0),
        sX(t.y, e.y, i.y, s ? s.originY : void 0);
    }
    function sK(t, e, i, s = 0) {
      (t.min = (s ? eO(i.min, i.max, s) : i.min) + e.min),
        (t.max = t.min + sY(e));
    }
    function sq(t, e, i, s = 0) {
      let n = s ? eO(i.min, i.max, s) : i.min;
      (t.min = e.min - n), (t.max = t.min + sY(e));
    }
    function sZ(t, e, i, s) {
      sq(t.x, e.x, i.x, s?.x), sq(t.y, e.y, i.y, s?.y);
    }
    let sJ = (t) => "object" == typeof t && null !== t;
    function sQ(t) {
      return sJ(t) && "ownerSVGElement" in t;
    }
    function s0(t, e, i) {
      if (null == t) return [];
      if (t instanceof EventTarget) return [t];
      if ("string" == typeof t) {
        let s = document;
        e && (s = e.current);
        let n = i?.[t] ?? s.querySelectorAll(t);
        return n ? Array.from(n) : [];
      }
      return Array.from(t).filter((t) => null != t);
    }
    t.s(["resolveElements", 0, s0], 88133);
    let s1 = new WeakMap(),
      s2 = (t, e, i) => (s, n) =>
        n && n[0]
          ? n[0][t + "Size"]
          : sQ(s) && "getBBox" in s
          ? s.getBBox()[e]
          : s[i],
      s5 = s2("inline", "width", "offsetWidth"),
      s3 = s2("block", "height", "offsetHeight");
    function s4({ target: t, borderBoxSize: e }) {
      s1.get(t)?.forEach((i) => {
        i(t, {
          get width() {
            return s5(t, e);
          },
          get height() {
            return s3(t, e);
          },
        });
      });
    }
    function s6(t) {
      t.forEach(s4);
    }
    let s8 = new Set();
    function s7(t, e) {
      let n;
      return "function" == typeof t
        ? (s8.add(t),
          s ||
            ((s = () => {
              let t = {
                get width() {
                  return window.innerWidth;
                },
                get height() {
                  return window.innerHeight;
                },
              };
              s8.forEach((e) => e(t));
            }),
            window.addEventListener("resize", s)),
          () => {
            s8.delete(t),
              s8.size ||
                "function" != typeof s ||
                (window.removeEventListener("resize", s), (s = void 0));
          })
        : (!i && "u" > typeof ResizeObserver && (i = new ResizeObserver(s6)),
          (n = s0(t)).forEach((t) => {
            let s = s1.get(t);
            s || ((s = new Set()), s1.set(t, s)), s.add(e), i?.observe(t);
          }),
          () => {
            n.forEach((t) => {
              let s = s1.get(t);
              s?.delete(e), s?.size || i?.unobserve(t);
            });
          });
    }
    t.s(["resize", 0, s7], 62337);
    let s9 = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]),
      nt = new Set(["INPUT", "SELECT", "TEXTAREA"]),
      ne = (t) =>
        "mouse" === t.pointerType
          ? "number" != typeof t.button || t.button <= 0
          : !1 !== t.isPrimary;
    function ni(t) {
      return { point: { x: t.pageX, y: t.pageY } };
    }
    function ns(t, e, i, s) {
      return sU(t, e, (t) => ne(t) && i(t, ni(t)), s);
    }
    let nn = ({ current: t }) => (t ? t.ownerDocument.defaultView : null),
      nr = (t, e) => Math.abs(t - e),
      na = new Set(["auto", "scroll"]);
    class no {
      constructor(
        t,
        e,
        {
          transformPagePoint: i,
          contextWindow: s = window,
          dragSnapToOrigin: n = !1,
          distanceThreshold: r = 3,
          element: a,
        } = {}
      ) {
        if (
          ((this.startEvent = null),
          (this.lastMoveEvent = null),
          (this.lastMoveEventInfo = null),
          (this.lastRawMoveEventInfo = null),
          (this.handlers = {}),
          (this.contextWindow = window),
          (this.scrollPositions = new Map()),
          (this.removeScrollListeners = null),
          (this.onElementScroll = (t) => {
            this.handleScroll(t.target);
          }),
          (this.onWindowScroll = () => {
            this.handleScroll(window);
          }),
          (this.updatePoint = () => {
            var t, e;
            if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
            this.lastRawMoveEventInfo &&
              (this.lastMoveEventInfo = nl(
                this.lastRawMoveEventInfo,
                this.transformPagePoint
              ));
            let i = nu(this.lastMoveEventInfo, this.history),
              s = null !== this.startEvent,
              n =
                ((t = i.offset),
                (e = { x: 0, y: 0 }),
                Math.sqrt(nr(t.x, e.x) ** 2 + nr(t.y, e.y) ** 2) >=
                  this.distanceThreshold);
            if (!s && !n) return;
            let { point: r } = i,
              { timestamp: a } = tM;
            this.history.push({ ...r, timestamp: a });
            let { onStart: o, onMove: l } = this.handlers;
            s ||
              (o && o(this.lastMoveEvent, i),
              (this.startEvent = this.lastMoveEvent)),
              l && l(this.lastMoveEvent, i);
          }),
          (this.handlePointerMove = (t, e) => {
            (this.lastMoveEvent = t),
              (this.lastRawMoveEventInfo = e),
              (this.lastMoveEventInfo = nl(e, this.transformPagePoint)),
              tA.update(this.updatePoint, !0);
          }),
          (this.handlePointerUp = (t, e) => {
            this.end();
            let {
              onEnd: i,
              onSessionEnd: s,
              resumeAnimation: n,
            } = this.handlers;
            if (
              ((this.dragSnapToOrigin || !this.startEvent) && n && n(),
              !(this.lastMoveEvent && this.lastMoveEventInfo))
            )
              return;
            let r = nu(
              "pointercancel" === t.type
                ? this.lastMoveEventInfo
                : nl(e, this.transformPagePoint),
              this.history
            );
            this.startEvent && i && i(t, r), s && s(t, r);
          }),
          !ne(t))
        )
          return;
        (this.dragSnapToOrigin = n),
          (this.handlers = e),
          (this.transformPagePoint = i),
          (this.distanceThreshold = r),
          (this.contextWindow = s || window);
        const o = nl(ni(t), this.transformPagePoint),
          { point: l } = o,
          { timestamp: h } = tM;
        this.history = [{ ...l, timestamp: h }];
        const { onSessionStart: u } = e;
        u && u(t, nu(o, this.history)),
          (this.removeListeners = iD(
            ns(this.contextWindow, "pointermove", this.handlePointerMove),
            ns(this.contextWindow, "pointerup", this.handlePointerUp),
            ns(this.contextWindow, "pointercancel", this.handlePointerUp)
          )),
          a && this.startScrollTracking(a);
      }
      startScrollTracking(t) {
        let e = t.parentElement;
        for (; e; ) {
          let t = getComputedStyle(e);
          (na.has(t.overflowX) || na.has(t.overflowY)) &&
            this.scrollPositions.set(e, { x: e.scrollLeft, y: e.scrollTop }),
            (e = e.parentElement);
        }
        this.scrollPositions.set(window, {
          x: window.scrollX,
          y: window.scrollY,
        }),
          window.addEventListener("scroll", this.onElementScroll, {
            capture: !0,
          }),
          window.addEventListener("scroll", this.onWindowScroll),
          (this.removeScrollListeners = () => {
            window.removeEventListener("scroll", this.onElementScroll, {
              capture: !0,
            }),
              window.removeEventListener("scroll", this.onWindowScroll);
          });
      }
      handleScroll(t) {
        let e = this.scrollPositions.get(t);
        if (!e) return;
        let i = t === window,
          s = i
            ? { x: window.scrollX, y: window.scrollY }
            : { x: t.scrollLeft, y: t.scrollTop },
          n = { x: s.x - e.x, y: s.y - e.y };
        (0 !== n.x || 0 !== n.y) &&
          (i
            ? this.lastMoveEventInfo &&
              ((this.lastMoveEventInfo.point.x += n.x),
              (this.lastMoveEventInfo.point.y += n.y))
            : this.history.length > 0 &&
              ((this.history[0].x -= n.x), (this.history[0].y -= n.y)),
          this.scrollPositions.set(t, s),
          tA.update(this.updatePoint, !0));
      }
      updateHandlers(t) {
        this.handlers = t;
      }
      end() {
        this.removeListeners && this.removeListeners(),
          this.removeScrollListeners && this.removeScrollListeners(),
          this.scrollPositions.clear(),
          tE(this.updatePoint);
      }
    }
    function nl(t, e) {
      return e ? { point: e(t.point) } : t;
    }
    function nh(t, e) {
      return { x: t.x - e.x, y: t.y - e.y };
    }
    function nu({ point: t }, e) {
      return {
        point: t,
        delta: nh(t, nc(e)),
        offset: nh(t, e[0]),
        velocity: (function (t) {
          if (t.length < 2) return { x: 0, y: 0 };
          let e = t.length - 1,
            i = null,
            s = nc(t);
          for (
            ;
            e >= 0 && ((i = t[e]), !(s.timestamp - i.timestamp > tz(0.1)));

          )
            e--;
          if (!i) return { x: 0, y: 0 };
          i === t[0] &&
            t.length > 2 &&
            s.timestamp - i.timestamp > 2 * tz(0.1) &&
            (i = t[1]);
          let n = (s.timestamp - i.timestamp) / 1e3;
          if (0 === n) return { x: 0, y: 0 };
          let r = { x: (s.x - i.x) / n, y: (s.y - i.y) / n };
          return r.x === 1 / 0 && (r.x = 0), r.y === 1 / 0 && (r.y = 0), r;
        })(e),
      };
    }
    function nc(t) {
      return t[t.length - 1];
    }
    function nd(t, e, i) {
      return {
        min: void 0 !== e ? t.min + e : void 0,
        max: void 0 !== i ? t.max + i - (t.max - t.min) : void 0,
      };
    }
    function np(t, e) {
      let i = e.min - t.min,
        s = e.max - t.max;
      return (
        e.max - e.min < t.max - t.min && ([i, s] = [s, i]), { min: i, max: s }
      );
    }
    function nm(t, e, i) {
      return { min: nf(t, e), max: nf(t, i) };
    }
    function nf(t, e) {
      return "number" == typeof t ? t : t[e] || 0;
    }
    let ng = new WeakMap();
    class nx {
      constructor(t) {
        (this.openDragLock = null),
          (this.isDragging = !1),
          (this.currentDirection = null),
          (this.originPoint = { x: 0, y: 0 }),
          (this.constraints = !1),
          (this.hasMutatedConstraints = !1),
          (this.elastic = Y()),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null),
          (this.visualElement = t);
      }
      start(t, { snapToCursor: e = !1, distanceThreshold: i } = {}) {
        let { presenceContext: s } = this.visualElement;
        if (s && !1 === s.isPresent) return;
        let n = (t) => {
            e && this.snapToCursor(ni(t).point), this.stopAnimation();
          },
          r = (t, e) => {
            let {
              drag: i,
              dragPropagation: s,
              onDragStart: n,
            } = this.getProps();
            if (
              i &&
              !s &&
              (this.openDragLock && this.openDragLock(),
              (this.openDragLock = (function (t) {
                if ("x" === t || "y" === t)
                  if (sH[t]) return null;
                  else
                    return (
                      (sH[t] = !0),
                      () => {
                        sH[t] = !1;
                      }
                    );
                return sH.x || sH.y
                  ? null
                  : ((sH.x = sH.y = !0),
                    () => {
                      sH.x = sH.y = !1;
                    });
              })(i)),
              !this.openDragLock)
            )
              return;
            (this.latestPointerEvent = t),
              (this.latestPanInfo = e),
              (this.isDragging = !0),
              (this.currentDirection = null),
              this.resolveConstraints(),
              this.visualElement.projection &&
                ((this.visualElement.projection.isAnimationBlocked = !0),
                (this.visualElement.projection.target = void 0)),
              s_((t) => {
                let e = this.getAxisMotionValue(t).get() || 0;
                if (b.test(e)) {
                  let { projection: i } = this.visualElement;
                  if (i && i.layout) {
                    let s = i.layout.layoutBox[t];
                    s && (e = sY(s) * (parseFloat(e) / 100));
                  }
                }
                this.originPoint[t] = e;
              }),
              n && tA.update(() => n(t, e), !1, !0),
              iV(this.visualElement, "transform");
            let { animationState: r } = this.visualElement;
            r && r.setActive("whileDrag", !0);
          },
          a = (t, e) => {
            (this.latestPointerEvent = t), (this.latestPanInfo = e);
            let {
              dragPropagation: i,
              dragDirectionLock: s,
              onDirectionLock: n,
              onDrag: r,
            } = this.getProps();
            if (!i && !this.openDragLock) return;
            let { offset: a } = e;
            if (s && null === this.currentDirection) {
              (this.currentDirection = (function (t, e = 10) {
                let i = null;
                return (
                  Math.abs(t.y) > e
                    ? (i = "y")
                    : Math.abs(t.x) > e && (i = "x"),
                  i
                );
              })(a)),
                null !== this.currentDirection && n && n(this.currentDirection);
              return;
            }
            this.updateAxis("x", e.point, a),
              this.updateAxis("y", e.point, a),
              this.visualElement.render(),
              r && tA.update(() => r(t, e), !1, !0);
          },
          o = (t, e) => {
            (this.latestPointerEvent = t),
              (this.latestPanInfo = e),
              this.stop(t, e),
              (this.latestPointerEvent = null),
              (this.latestPanInfo = null);
          },
          l = () => {
            let { dragSnapToOrigin: t } = this.getProps();
            (t || this.constraints) && this.startAnimation({ x: 0, y: 0 });
          },
          { dragSnapToOrigin: h } = this.getProps();
        this.panSession = new no(
          t,
          {
            onSessionStart: n,
            onStart: r,
            onMove: a,
            onSessionEnd: o,
            resumeAnimation: l,
          },
          {
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: h,
            distanceThreshold: i,
            contextWindow: nn(this.visualElement),
            element: this.visualElement.current,
          }
        );
      }
      stop(t, e) {
        let i = t || this.latestPointerEvent,
          s = e || this.latestPanInfo,
          n = this.isDragging;
        if ((this.cancel(), !n || !s || !i)) return;
        let { velocity: r } = s;
        this.startAnimation(r);
        let { onDragEnd: a } = this.getProps();
        a && tA.postRender(() => a(i, s));
      }
      cancel() {
        this.isDragging = !1;
        let { projection: t, animationState: e } = this.visualElement;
        t && (t.isAnimationBlocked = !1), this.endPanSession();
        let { dragPropagation: i } = this.getProps();
        !i &&
          this.openDragLock &&
          (this.openDragLock(), (this.openDragLock = null)),
          e && e.setActive("whileDrag", !1);
      }
      endPanSession() {
        this.panSession && this.panSession.end(), (this.panSession = void 0);
      }
      updateAxis(t, e, i) {
        let { drag: s } = this.getProps();
        if (!i || !nv(t, s, this.currentDirection)) return;
        let n = this.getAxisMotionValue(t),
          r = this.originPoint[t] + i[t];
        this.constraints &&
          this.constraints[t] &&
          (r = (function (t, { min: e, max: i }, s) {
            return (
              void 0 !== e && t < e
                ? (t = s ? eO(e, t, s.min) : Math.max(t, e))
                : void 0 !== i &&
                  t > i &&
                  (t = s ? eO(i, t, s.max) : Math.min(t, i)),
              t
            );
          })(r, this.constraints[t], this.elastic[t])),
          n.set(r);
      }
      resolveConstraints() {
        let { dragConstraints: t, dragElastic: e } = this.getProps(),
          i =
            this.visualElement.projection &&
            !this.visualElement.projection.layout
              ? this.visualElement.projection.measure(!1)
              : this.visualElement.projection?.layout,
          s = this.constraints;
        t && ik(t)
          ? this.constraints ||
            (this.constraints = this.resolveRefConstraints())
          : t && i
          ? (this.constraints = (function (
              t,
              { top: e, left: i, bottom: s, right: n }
            ) {
              return { x: nd(t.x, i, n), y: nd(t.y, e, s) };
            })(i.layoutBox, t))
          : (this.constraints = !1),
          (this.elastic = (function (t = 0.35) {
            return (
              !1 === t ? (t = 0) : !0 === t && (t = 0.35),
              { x: nm(t, "left", "right"), y: nm(t, "top", "bottom") }
            );
          })(e)),
          s !== this.constraints &&
            !ik(t) &&
            i &&
            this.constraints &&
            !this.hasMutatedConstraints &&
            s_((t) => {
              var e, s;
              let n;
              !1 !== this.constraints &&
                this.getAxisMotionValue(t) &&
                (this.constraints[t] =
                  ((e = i.layoutBox[t]),
                  (s = this.constraints[t]),
                  (n = {}),
                  void 0 !== s.min && (n.min = s.min - e.min),
                  void 0 !== s.max && (n.max = s.max - e.min),
                  n));
            });
      }
      resolveRefConstraints() {
        var t;
        let { dragConstraints: e, onMeasureDragConstraints: i } =
          this.getProps();
        if (!e || !ik(e)) return !1;
        let s = e.current;
        te(
          null !== s,
          "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.",
          "drag-constraints-ref"
        );
        let { projection: n } = this.visualElement;
        if (!n || !n.layout) return !1;
        n.root && ((n.root.scroll = void 0), n.root.updateScroll());
        let r = (function (t, e, i) {
            let s = e5(t, i),
              { scroll: n } = e;
            return n && (eQ(s.x, n.offset.x), eQ(s.y, n.offset.y)), s;
          })(s, n.root, this.visualElement.getTransformPagePoint()),
          a = ((t = n.layout.layoutBox), { x: np(t.x, r.x), y: np(t.y, r.y) });
        if (i) {
          let t = i(
            (function ({ x: t, y: e }) {
              return { top: e.min, right: t.max, bottom: e.max, left: t.min };
            })(a)
          );
          (this.hasMutatedConstraints = !!t), t && (a = eH(t));
        }
        return a;
      }
      startAnimation(t) {
        let {
            drag: e,
            dragMomentum: i,
            dragElastic: s,
            dragTransition: n,
            dragSnapToOrigin: r,
            onDragTransitionEnd: a,
          } = this.getProps(),
          o = this.constraints || {};
        return Promise.all(
          s_((a) => {
            if (!nv(a, e, this.currentDirection)) return;
            let l = (o && o[a]) || {};
            (!0 === r || r === a) && (l = { min: 0, max: 0 });
            let h = {
              type: "inertia",
              velocity: i ? t[a] : 0,
              bounceStiffness: s ? 200 : 1e6,
              bounceDamping: s ? 40 : 1e7,
              timeConstant: 750,
              restDelta: 1,
              restSpeed: 10,
              ...n,
              ...l,
            };
            return this.startAxisValueAnimation(a, h);
          })
        ).then(a);
      }
      startAxisValueAnimation(t, e) {
        let i = this.getAxisMotionValue(t);
        return (
          iV(this.visualElement, t),
          i.start(sV(t, i, 0, e, this.visualElement, !1))
        );
      }
      stopAnimation() {
        s_((t) => this.getAxisMotionValue(t).stop());
      }
      getAxisMotionValue(t) {
        let e = `_drag${t.toUpperCase()}`;
        return (
          this.visualElement.getProps()[e] ||
          this.visualElement.getValue(
            t,
            this.visualElement.latestValues[t] ?? 0
          )
        );
      }
      snapToCursor(t) {
        s_((e) => {
          let { drag: i } = this.getProps();
          if (!nv(e, i, this.currentDirection)) return;
          let { projection: s } = this.visualElement,
            n = this.getAxisMotionValue(e);
          if (s && s.layout) {
            let { min: i, max: r } = s.layout.layoutBox[e],
              a = n.get() || 0;
            n.set(t[e] - eO(i, r, 0.5) + a);
          }
        });
      }
      scalePositionWithinConstraints() {
        if (!this.visualElement.current) return;
        let { drag: t, dragConstraints: e } = this.getProps(),
          { projection: i } = this.visualElement;
        if (!ik(e) || !i || !this.constraints) return;
        this.stopAnimation();
        let s = { x: 0, y: 0 };
        s_((t) => {
          let e = this.getAxisMotionValue(t);
          if (e && !1 !== this.constraints) {
            var i, n;
            let r,
              o,
              l,
              h = e.get();
            s[t] =
              ((i = { min: h, max: h }),
              (n = this.constraints[t]),
              (r = 0.5),
              (o = sY(i)),
              (l = sY(n)) > o
                ? (r = sd(n.min, n.max - o, i.min))
                : o > l && (r = sd(i.min, i.max - l, n.min)),
              a(0, 1, r));
          }
        });
        let { transformTemplate: n } = this.visualElement.getProps();
        (this.visualElement.current.style.transform = n ? n({}, "") : "none"),
          i.root && i.root.updateScroll(),
          i.updateLayout(),
          (this.constraints = !1),
          this.resolveConstraints(),
          s_((e) => {
            if (!nv(e, t, null)) return;
            let i = this.getAxisMotionValue(e),
              { min: n, max: r } = this.constraints[e];
            i.set(eO(n, r, s[e]));
          }),
          this.visualElement.render();
      }
      addListeners() {
        let t;
        if (!this.visualElement.current) return;
        ng.set(this.visualElement, this);
        let e = this.visualElement.current,
          i = ns(e, "pointerdown", (t) => {
            let { drag: i, dragListener: s = !0 } = this.getProps(),
              n = t.target,
              r = n !== e && (nt.has(n.tagName) || !0 === n.isContentEditable);
            i && s && !r && this.start(t);
          }),
          s = () => {
            var i, s, n;
            let r,
              a,
              { dragConstraints: o } = this.getProps();
            ik(o) &&
              o.current &&
              ((this.constraints = this.resolveRefConstraints()),
              t ||
                ((i = e),
                (s = o.current),
                (r = s7(
                  i,
                  ny((n = () => this.scalePositionWithinConstraints()))
                )),
                (a = s7(s, ny(n))),
                (t = () => {
                  r(), a();
                })));
          },
          { projection: n } = this.visualElement,
          r = n.addEventListener("measure", s);
        n && !n.layout && (n.root && n.root.updateScroll(), n.updateLayout()),
          tA.read(s);
        let a = sU(window, "resize", () =>
            this.scalePositionWithinConstraints()
          ),
          o = n.addEventListener(
            "didUpdate",
            ({ delta: t, hasLayoutChanged: e }) => {
              this.isDragging &&
                e &&
                (s_((e) => {
                  let i = this.getAxisMotionValue(e);
                  i &&
                    ((this.originPoint[e] += t[e].translate),
                    i.set(i.get() + t[e].translate));
                }),
                this.visualElement.render());
            }
          );
        return () => {
          a(), i(), r(), o && o(), t && t();
        };
      }
      getProps() {
        let t = this.visualElement.getProps(),
          {
            drag: e = !1,
            dragDirectionLock: i = !1,
            dragPropagation: s = !1,
            dragConstraints: n = !1,
            dragElastic: r = 0.35,
            dragMomentum: a = !0,
          } = t;
        return {
          ...t,
          drag: e,
          dragDirectionLock: i,
          dragPropagation: s,
          dragConstraints: n,
          dragElastic: r,
          dragMomentum: a,
        };
      }
    }
    function ny(t) {
      let e = !0;
      return () => {
        if (e) {
          e = !1;
          return;
        }
        t();
      };
    }
    function nv(t, e, i) {
      return (!0 === e || e === t) && (null === i || i === t);
    }
    let nb = (t) => (e, i) => {
        t && tA.update(() => t(e, i), !1, !0);
      },
      nw = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
    var nj = e4;
    function nT(t = !0) {
      let e = (0, e4.useContext)(id);
      if (null === e) return [!0, null];
      let { isPresent: i, onExitComplete: s, register: n } = e,
        r = (0, e4.useId)();
      (0, e4.useEffect)(() => {
        if (t) return n(r);
      }, [t]);
      let a = (0, e4.useCallback)(() => t && s && s(r), [r, s, t]);
      return !i && s ? [!1, a] : [!0];
    }
    t.s(["usePresence", 0, nT], 30385);
    let nk = !1;
    class nS extends nj.Component {
      componentDidMount() {
        let {
            visualElement: t,
            layoutGroup: e,
            switchLayoutGroup: i,
            layoutId: s,
          } = this.props,
          { projection: n } = t;
        n &&
          (e.group && e.group.add(n),
          i && i.register && s && i.register(n),
          nk && n.root.didUpdate(),
          n.addEventListener("animationComplete", () => {
            this.safeToRemove();
          }),
          n.setOptions({
            ...n.options,
            layoutDependency: this.props.layoutDependency,
            onExitComplete: () => this.safeToRemove(),
          })),
          (nw.hasEverUpdated = !0);
      }
      getSnapshotBeforeUpdate(t) {
        let {
            layoutDependency: e,
            visualElement: i,
            drag: s,
            isPresent: n,
          } = this.props,
          { projection: r } = i;
        return (
          r &&
            ((r.isPresent = n),
            t.layoutDependency !== e &&
              r.setOptions({ ...r.options, layoutDependency: e }),
            (nk = !0),
            s || t.layoutDependency !== e || void 0 === e || t.isPresent !== n
              ? r.willUpdate()
              : this.safeToRemove(),
            t.isPresent !== n &&
              (n
                ? r.promote()
                : r.relegate() ||
                  tA.postRender(() => {
                    let t = r.getStack();
                    (t && t.members.length) || this.safeToRemove();
                  }))),
          null
        );
      }
      componentDidUpdate() {
        let { visualElement: t, layoutAnchor: e } = this.props,
          { projection: i } = t;
        i &&
          ((i.options.layoutAnchor = e),
          i.root.didUpdate(),
          et.postRender(() => {
            !i.currentAnimation && i.isLead() && this.safeToRemove();
          }));
      }
      componentWillUnmount() {
        let {
            visualElement: t,
            layoutGroup: e,
            switchLayoutGroup: i,
          } = this.props,
          { projection: s } = t;
        (nk = !0),
          s &&
            (s.scheduleCheckAfterUnmount(),
            e && e.group && e.group.remove(s),
            i && i.deregister && i.deregister(s));
      }
      safeToRemove() {
        let { safeToRemove: t } = this.props;
        t && t();
      }
      render() {
        return null;
      }
    }
    function nP(t) {
      let [e, i] = nT(),
        s = (0, nj.useContext)(e9);
      return (0, e7.jsx)(nS, {
        ...t,
        layoutGroup: s,
        switchLayoutGroup: (0, nj.useContext)(iT),
        isPresent: e,
        safeToRemove: i,
      });
    }
    let nA = [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
      ],
      nE = nA.length,
      nM = (t) => ("string" == typeof t ? parseFloat(t) : t),
      nC = (t) => "number" == typeof t || w.test(t);
    function nN(t, e) {
      return void 0 !== t[e] ? t[e] : t.borderRadius;
    }
    let nV = nL(0, 0.5, sl),
      nD = nL(0.5, 0.95, tT);
    function nL(t, e, i) {
      return (s) => (s < t ? 0 : s > e ? 1 : i(sd(t, e, s)));
    }
    function nR(t, e) {
      (t.min = e.min), (t.max = e.max);
    }
    function nI(t, e) {
      nR(t.x, e.x), nR(t.y, e.y);
    }
    function nB(t, e) {
      (t.translate = e.translate),
        (t.scale = e.scale),
        (t.originPoint = e.originPoint),
        (t.origin = e.origin);
    }
    function nF(t, e, i, s, n) {
      return (
        (t -= e),
        (t = s + (1 / i) * (t - s)),
        void 0 !== n && (t = s + (1 / n) * (t - s)),
        t
      );
    }
    function nO(t, e, [i, s, n], r, a) {
      !(function (t, e = 0, i = 1, s = 0.5, n, r = t, a = t) {
        if (
          (b.test(e) &&
            ((e = parseFloat(e)), (e = eO(a.min, a.max, e / 100) - a.min)),
          "number" != typeof e)
        )
          return;
        let o = eO(r.min, r.max, s);
        t === r && (o -= e),
          (t.min = nF(t.min, e, i, o, n)),
          (t.max = nF(t.max, e, i, o, n));
      })(t, e[i], e[s], e[n], e.scale, r, a);
    }
    let n$ = ["x", "scaleX", "originX"],
      nW = ["y", "scaleY", "originY"];
    function nz(t, e, i, s) {
      nO(t.x, e, n$, i ? i.x : void 0, s ? s.x : void 0),
        nO(t.y, e, nW, i ? i.y : void 0, s ? s.y : void 0);
    }
    function n_(t) {
      return 0 === t.translate && 1 === t.scale;
    }
    function nU(t) {
      return n_(t.x) && n_(t.y);
    }
    function nH(t, e) {
      return t.min === e.min && t.max === e.max;
    }
    function nY(t, e) {
      return (
        Math.round(t.min) === Math.round(e.min) &&
        Math.round(t.max) === Math.round(e.max)
      );
    }
    function nX(t, e) {
      return nY(t.x, e.x) && nY(t.y, e.y);
    }
    function nG(t) {
      return sY(t.x) / sY(t.y);
    }
    function nK(t, e) {
      return (
        t.translate === e.translate &&
        t.scale === e.scale &&
        t.originPoint === e.originPoint
      );
    }
    class nq {
      constructor() {
        this.members = [];
      }
      add(t) {
        t_(this.members, t);
        for (let e = this.members.length - 1; e >= 0; e--) {
          let i = this.members[e];
          if (i === t || i === this.lead || i === this.prevLead) continue;
          let s = i.instance;
          (s && !1 !== s.isConnected) ||
            i.snapshot ||
            (tU(this.members, i), i.unmount());
        }
        t.scheduleRender();
      }
      remove(t) {
        if (
          (tU(this.members, t),
          t === this.prevLead && (this.prevLead = void 0),
          t === this.lead)
        ) {
          let t = this.members[this.members.length - 1];
          t && this.promote(t);
        }
      }
      relegate(t) {
        for (let e = this.members.indexOf(t) - 1; e >= 0; e--) {
          let t = this.members[e];
          if (!1 !== t.isPresent && t.instance?.isConnected !== !1)
            return this.promote(t), !0;
        }
        return !1;
      }
      promote(t, e) {
        let i = this.lead;
        if (t !== i && ((this.prevLead = i), (this.lead = t), t.show(), i)) {
          i.updateSnapshot(), t.scheduleRender();
          let { layoutDependency: s } = i.options,
            { layoutDependency: n } = t.options;
          (void 0 === s || s !== n) &&
            ((t.resumeFrom = i),
            e && (i.preserveOpacity = !0),
            i.snapshot &&
              ((t.snapshot = i.snapshot),
              (t.snapshot.latestValues = i.animationValues || i.latestValues)),
            t.root?.isUpdating && (t.isLayoutDirty = !0)),
            !1 === t.options.crossfade && i.hide();
        }
      }
      exitAnimationComplete() {
        this.members.forEach((t) => {
          t.options.onExitComplete?.(),
            t.resumingFrom?.options.onExitComplete?.();
        });
      }
      scheduleRender() {
        this.members.forEach((t) => t.instance && t.scheduleRender(!1));
      }
      removeLeadSnapshot() {
        this.lead?.snapshot && (this.lead.snapshot = void 0);
      }
    }
    let nZ = (t, e) => t.depth - e.depth;
    class nJ {
      constructor() {
        (this.children = []), (this.isDirty = !1);
      }
      add(t) {
        t_(this.children, t), (this.isDirty = !0);
      }
      remove(t) {
        tU(this.children, t), (this.isDirty = !0);
      }
      forEach(t) {
        this.isDirty && this.children.sort(nZ),
          (this.isDirty = !1),
          this.children.forEach(t);
      }
    }
    let nQ = ["", "X", "Y", "Z"],
      n0 = 0;
    function n1(t, e, i, s) {
      let { latestValues: n } = e;
      n[t] && ((i[t] = n[t]), e.setStaticValue(t, 0), s && (s[t] = 0));
    }
    function n2({
      attachResizeListener: t,
      defaultParent: e,
      measureScroll: i,
      checkIsScrollRoot: s,
      resetTransform: n,
    }) {
      return class {
        constructor(t = {}, i = e?.()) {
          (this.id = n0++),
            (this.animationId = 0),
            (this.animationCommitId = 0),
            (this.children = new Set()),
            (this.options = {}),
            (this.isTreeAnimating = !1),
            (this.isAnimationBlocked = !1),
            (this.isLayoutDirty = !1),
            (this.isProjectionDirty = !1),
            (this.isSharedProjectionDirty = !1),
            (this.isTransformDirty = !1),
            (this.updateManuallyBlocked = !1),
            (this.updateBlockedByResize = !1),
            (this.isUpdating = !1),
            (this.isSVG = !1),
            (this.needsReset = !1),
            (this.shouldResetTransform = !1),
            (this.hasCheckedOptimisedAppear = !1),
            (this.treeScale = { x: 1, y: 1 }),
            (this.eventHandlers = new Map()),
            (this.hasTreeAnimated = !1),
            (this.layoutVersion = 0),
            (this.updateScheduled = !1),
            (this.scheduleUpdate = () => this.update()),
            (this.projectionUpdateScheduled = !1),
            (this.checkUpdateFailed = () => {
              this.isUpdating &&
                ((this.isUpdating = !1), this.clearAllSnapshots());
            }),
            (this.updateProjection = () => {
              (this.projectionUpdateScheduled = !1),
                this.nodes.forEach(n4),
                this.nodes.forEach(rn),
                this.nodes.forEach(rr),
                this.nodes.forEach(n6);
            }),
            (this.resolvedRelativeTargetAt = 0),
            (this.linkedParentVersion = 0),
            (this.hasProjected = !1),
            (this.isVisible = !0),
            (this.animationProgress = 0),
            (this.sharedNodes = new Map()),
            (this.latestValues = t),
            (this.root = i ? i.root || i : this),
            (this.path = i ? [...i.path, i] : []),
            (this.parent = i),
            (this.depth = i ? i.depth + 1 : 0);
          for (let t = 0; t < this.path.length; t++)
            this.path[t].shouldResetTransform = !0;
          this.root === this && (this.nodes = new nJ());
        }
        addEventListener(t, e) {
          return (
            this.eventHandlers.has(t) || this.eventHandlers.set(t, new tH()),
            this.eventHandlers.get(t).add(e)
          );
        }
        notifyListeners(t, ...e) {
          let i = this.eventHandlers.get(t);
          i && i.notify(...e);
        }
        hasListeners(t) {
          return this.eventHandlers.has(t);
        }
        mount(e) {
          if (this.instance) return;
          (this.isSVG = sQ(e) && !(sQ(e) && "svg" === e.tagName)),
            (this.instance = e);
          let { layoutId: i, layout: s, visualElement: n } = this.options;
          if (
            (n && !n.current && n.mount(e),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            this.root.hasTreeAnimated && (s || i) && (this.isLayoutDirty = !0),
            t)
          ) {
            let i,
              s = 0,
              n = () => (this.root.updateBlockedByResize = !1);
            tA.read(() => {
              s = window.innerWidth;
            }),
              t(e, () => {
                let t = window.innerWidth;
                if (t !== s) {
                  let e, r;
                  (s = t),
                    (this.root.updateBlockedByResize = !0),
                    i && i(),
                    (e = es.now()),
                    (r = ({ timestamp: t }) => {
                      let i = t - e;
                      i >= 250 && (tE(r), n(i - 250));
                    }),
                    tA.setup(r, !0),
                    (i = () => tE(r)),
                    nw.hasAnimatedSinceResize &&
                      ((nw.hasAnimatedSinceResize = !1),
                      this.nodes.forEach(rs));
                }
              });
          }
          i && this.root.registerSharedNode(i, this),
            !1 !== this.options.animate &&
              n &&
              (i || s) &&
              this.addEventListener(
                "didUpdate",
                ({
                  delta: t,
                  hasLayoutChanged: e,
                  hasRelativeLayoutChanged: i,
                  layout: s,
                }) => {
                  if (this.isTreeAnimationBlocked()) {
                    (this.target = void 0), (this.relativeTarget = void 0);
                    return;
                  }
                  let r =
                      this.options.transition || n.getDefaultTransition() || rc,
                    {
                      onLayoutAnimationStart: a,
                      onLayoutAnimationComplete: o,
                    } = n.getProps(),
                    l = !this.targetLayout || !nX(this.targetLayout, s),
                    h = !e && i;
                  if (
                    this.options.layoutRoot ||
                    this.resumeFrom ||
                    h ||
                    (e && (l || !this.currentAnimation))
                  ) {
                    this.resumeFrom &&
                      ((this.resumingFrom = this.resumeFrom),
                      (this.resumingFrom.resumingFrom = void 0));
                    let e = { ...iC(r, "layout"), onPlay: a, onComplete: o };
                    (n.shouldReduceMotion || this.options.layoutRoot) &&
                      ((e.delay = 0), (e.type = !1)),
                      this.startAnimation(e),
                      this.setAnimationOrigin(t, h, e.path);
                  } else
                    e || rs(this),
                      this.isLead() &&
                        this.options.onExitComplete &&
                        this.options.onExitComplete();
                  this.targetLayout = s;
                }
              );
        }
        unmount() {
          this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
          let t = this.getStack();
          t && t.remove(this),
            this.parent && this.parent.children.delete(this),
            (this.instance = void 0),
            this.eventHandlers.clear(),
            tE(this.updateProjection);
        }
        blockUpdate() {
          this.updateManuallyBlocked = !0;
        }
        unblockUpdate() {
          this.updateManuallyBlocked = !1;
        }
        isUpdateBlocked() {
          return this.updateManuallyBlocked || this.updateBlockedByResize;
        }
        isTreeAnimationBlocked() {
          return (
            this.isAnimationBlocked ||
            (this.parent && this.parent.isTreeAnimationBlocked()) ||
            !1
          );
        }
        startUpdate() {
          !this.isUpdateBlocked() &&
            ((this.isUpdating = !0),
            this.nodes && this.nodes.forEach(ra),
            this.animationId++);
        }
        getTransformTemplate() {
          let { visualElement: t } = this.options;
          return t && t.getProps().transformTemplate;
        }
        willUpdate(t = !0) {
          if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
            this.options.onExitComplete && this.options.onExitComplete();
            return;
          }
          if (
            (window.MotionCancelOptimisedAnimation &&
              !this.hasCheckedOptimisedAppear &&
              (function t(e) {
                if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
                let { visualElement: i } = e.options;
                if (!i) return;
                let s = i.props[ij];
                if (window.MotionHasOptimisedAnimation(s, "transform")) {
                  let { layout: t, layoutId: i } = e.options;
                  window.MotionCancelOptimisedAnimation(
                    s,
                    "transform",
                    tA,
                    !(t || i)
                  );
                }
                let { parent: n } = e;
                n && !n.hasCheckedOptimisedAppear && t(n);
              })(this),
            this.root.isUpdating || this.root.startUpdate(),
            this.isLayoutDirty)
          )
            return;
          this.isLayoutDirty = !0;
          for (let t = 0; t < this.path.length; t++) {
            let e = this.path[t];
            (e.shouldResetTransform = !0),
              ("string" == typeof e.latestValues.x ||
                "string" == typeof e.latestValues.y) &&
                (e.isLayoutDirty = !0),
              e.updateScroll("snapshot"),
              e.options.layoutRoot && e.willUpdate(!1);
          }
          let { layoutId: e, layout: i } = this.options;
          if (void 0 === e && !i) return;
          let s = this.getTransformTemplate();
          (this.prevTransformTemplateValue = s
            ? s(this.latestValues, "")
            : void 0),
            this.updateSnapshot(),
            t && this.notifyListeners("willUpdate");
        }
        update() {
          if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
            let t = this.updateBlockedByResize;
            this.unblockUpdate(),
              (this.updateBlockedByResize = !1),
              this.clearAllSnapshots(),
              t && this.nodes.forEach(n9),
              this.nodes.forEach(n7);
            return;
          }
          if (this.animationId <= this.animationCommitId)
            return void this.nodes.forEach(rt);
          (this.animationCommitId = this.animationId),
            this.isUpdating
              ? ((this.isUpdating = !1),
                this.nodes.forEach(re),
                this.nodes.forEach(ri),
                this.nodes.forEach(n5),
                this.nodes.forEach(n3))
              : this.nodes.forEach(rt),
            this.clearAllSnapshots();
          let t = es.now();
          (tM.delta = a(0, 1e3 / 60, t - tM.timestamp)),
            (tM.timestamp = t),
            (tM.isProcessing = !0),
            tC.update.process(tM),
            tC.preRender.process(tM),
            tC.render.process(tM),
            (tM.isProcessing = !1);
        }
        didUpdate() {
          this.updateScheduled ||
            ((this.updateScheduled = !0), et.read(this.scheduleUpdate));
        }
        clearAllSnapshots() {
          this.nodes.forEach(n8), this.sharedNodes.forEach(ro);
        }
        scheduleUpdateProjection() {
          this.projectionUpdateScheduled ||
            ((this.projectionUpdateScheduled = !0),
            tA.preRender(this.updateProjection, !1, !0));
        }
        scheduleCheckAfterUnmount() {
          tA.postRender(() => {
            this.isLayoutDirty
              ? this.root.didUpdate()
              : this.root.checkUpdateFailed();
          });
        }
        updateSnapshot() {
          !this.snapshot &&
            this.instance &&
            ((this.snapshot = this.measure()),
            !this.snapshot ||
              sY(this.snapshot.measuredBox.x) ||
              sY(this.snapshot.measuredBox.y) ||
              (this.snapshot = void 0));
        }
        updateLayout() {
          if (
            !this.instance ||
            (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) &&
              !this.isLayoutDirty)
          )
            return;
          if (this.resumeFrom && !this.resumeFrom.instance)
            for (let t = 0; t < this.path.length; t++)
              this.path[t].updateScroll();
          let t = this.layout;
          (this.layout = this.measure(!1)),
            this.layoutVersion++,
            this.layoutCorrected || (this.layoutCorrected = Y()),
            (this.isLayoutDirty = !1),
            (this.projectionDelta = void 0),
            this.notifyListeners("measure", this.layout.layoutBox);
          let { visualElement: e } = this.options;
          e &&
            e.notify(
              "LayoutMeasure",
              this.layout.layoutBox,
              t ? t.layoutBox : void 0
            );
        }
        updateScroll(t = "measure") {
          let e = !!(this.options.layoutScroll && this.instance);
          if (
            (this.scroll &&
              this.scroll.animationId === this.root.animationId &&
              this.scroll.phase === t &&
              (e = !1),
            e && this.instance)
          ) {
            let e = s(this.instance);
            this.scroll = {
              animationId: this.root.animationId,
              phase: t,
              isRoot: e,
              offset: i(this.instance),
              wasRoot: this.scroll ? this.scroll.isRoot : e,
            };
          }
        }
        resetTransform() {
          if (!n) return;
          let t =
              this.isLayoutDirty ||
              this.shouldResetTransform ||
              this.options.alwaysMeasureLayout,
            e = this.projectionDelta && !nU(this.projectionDelta),
            i = this.getTransformTemplate(),
            s = i ? i(this.latestValues, "") : void 0,
            r = s !== this.prevTransformTemplateValue;
          t &&
            this.instance &&
            (e || eG(this.latestValues) || r) &&
            (n(this.instance, s),
            (this.shouldResetTransform = !1),
            this.scheduleRender());
        }
        measure(t = !0) {
          var e;
          let i = this.measurePageBox(),
            s = this.removeElementScroll(i);
          return (
            t && (s = this.removeTransform(s)),
            rm((e = s).x),
            rm(e.y),
            {
              animationId: this.root.animationId,
              measuredBox: i,
              layoutBox: s,
              latestValues: {},
              source: this.id,
            }
          );
        }
        measurePageBox() {
          let { visualElement: t } = this.options;
          if (!t) return Y();
          let e = t.measureViewportBox();
          if (!(this.scroll?.wasRoot || this.path.some(rg))) {
            let { scroll: t } = this.root;
            t && (eQ(e.x, t.offset.x), eQ(e.y, t.offset.y));
          }
          return e;
        }
        removeElementScroll(t) {
          let e = Y();
          if ((nI(e, t), this.scroll?.wasRoot)) return e;
          for (let i = 0; i < this.path.length; i++) {
            let s = this.path[i],
              { scroll: n, options: r } = s;
            s !== this.root &&
              n &&
              r.layoutScroll &&
              (n.wasRoot && nI(e, t), eQ(e.x, n.offset.x), eQ(e.y, n.offset.y));
          }
          return e;
        }
        applyTransform(t, e = !1, i) {
          let s = i || Y();
          nI(s, t);
          for (let t = 0; t < this.path.length; t++) {
            let i = this.path[t];
            !e &&
              i.options.layoutScroll &&
              i.scroll &&
              i !== i.root &&
              (eQ(s.x, -i.scroll.offset.x), eQ(s.y, -i.scroll.offset.y)),
              eG(i.latestValues) && e2(s, i.latestValues, i.layout?.layoutBox);
          }
          return (
            eG(this.latestValues) &&
              e2(s, this.latestValues, this.layout?.layoutBox),
            s
          );
        }
        removeTransform(t) {
          let e = Y();
          nI(e, t);
          for (let t = 0; t < this.path.length; t++) {
            let i,
              s = this.path[t];
            eG(s.latestValues) &&
              (s.instance &&
                (eX(s.latestValues) && s.updateSnapshot(),
                nI((i = Y()), s.measurePageBox())),
              nz(e, s.latestValues, s.snapshot?.layoutBox, i));
          }
          return eG(this.latestValues) && nz(e, this.latestValues), e;
        }
        setTargetDelta(t) {
          (this.targetDelta = t),
            this.root.scheduleUpdateProjection(),
            (this.isProjectionDirty = !0);
        }
        setOptions(t) {
          this.options = {
            ...this.options,
            ...t,
            crossfade: void 0 === t.crossfade || t.crossfade,
          };
        }
        clearMeasurements() {
          (this.scroll = void 0),
            (this.layout = void 0),
            (this.snapshot = void 0),
            (this.prevTransformTemplateValue = void 0),
            (this.targetDelta = void 0),
            (this.target = void 0),
            (this.isLayoutDirty = !1);
        }
        forceRelativeParentToResolveTarget() {
          this.relativeParent &&
            this.relativeParent.resolvedRelativeTargetAt !== tM.timestamp &&
            this.relativeParent.resolveTargetDelta(!0);
        }
        resolveTargetDelta(t = !1) {
          let e = this.getLead();
          this.isProjectionDirty ||
            (this.isProjectionDirty = e.isProjectionDirty),
            this.isTransformDirty ||
              (this.isTransformDirty = e.isTransformDirty),
            this.isSharedProjectionDirty ||
              (this.isSharedProjectionDirty = e.isSharedProjectionDirty);
          let i = !!this.resumingFrom || this !== e;
          if (
            !(
              t ||
              (i && this.isSharedProjectionDirty) ||
              this.isProjectionDirty ||
              this.parent?.isProjectionDirty ||
              this.attemptToResolveRelativeTarget ||
              this.root.updateBlockedByResize
            )
          )
            return;
          let { layout: s, layoutId: n } = this.options;
          if (!this.layout || !(s || n)) return;
          this.resolvedRelativeTargetAt = tM.timestamp;
          let r = this.getClosestProjectingParent();
          if (
            (r &&
              this.linkedParentVersion !== r.layoutVersion &&
              !r.options.layoutRoot &&
              this.removeRelativeTarget(),
            this.targetDelta ||
              this.relativeTarget ||
              (!1 !== this.options.layoutAnchor && r && r.layout
                ? this.createRelativeTarget(
                    r,
                    this.layout.layoutBox,
                    r.layout.layoutBox
                  )
                : this.removeRelativeTarget()),
            this.relativeTarget || this.targetDelta)
          ) {
            if (
              (this.target ||
                ((this.target = Y()), (this.targetWithTransforms = Y())),
              this.relativeTarget &&
                this.relativeTargetOrigin &&
                this.relativeParent &&
                this.relativeParent.target)
            ) {
              var a, o, l, h;
              this.forceRelativeParentToResolveTarget(),
                (a = this.target),
                (o = this.relativeTarget),
                (l = this.relativeParent.target),
                (h = this.options.layoutAnchor || void 0),
                sK(a.x, o.x, l.x, h?.x),
                sK(a.y, o.y, l.y, h?.y);
            } else
              this.targetDelta
                ? (this.resumingFrom
                    ? this.applyTransform(
                        this.layout.layoutBox,
                        !1,
                        this.target
                      )
                    : nI(this.target, this.layout.layoutBox),
                  eJ(this.target, this.targetDelta))
                : nI(this.target, this.layout.layoutBox);
            this.attemptToResolveRelativeTarget &&
              ((this.attemptToResolveRelativeTarget = !1),
              !1 !== this.options.layoutAnchor &&
              r &&
              !!r.resumingFrom == !!this.resumingFrom &&
              !r.options.layoutScroll &&
              r.target &&
              1 !== this.animationProgress
                ? this.createRelativeTarget(r, this.target, r.target)
                : (this.relativeParent = this.relativeTarget = void 0));
          }
        }
        getClosestProjectingParent() {
          if (
            !(
              !this.parent ||
              eX(this.parent.latestValues) ||
              eK(this.parent.latestValues)
            )
          )
            if (this.parent.isProjecting()) return this.parent;
            else return this.parent.getClosestProjectingParent();
        }
        isProjecting() {
          return !!(
            (this.relativeTarget ||
              this.targetDelta ||
              this.options.layoutRoot) &&
            this.layout
          );
        }
        createRelativeTarget(t, e, i) {
          (this.relativeParent = t),
            (this.linkedParentVersion = t.layoutVersion),
            this.forceRelativeParentToResolveTarget(),
            (this.relativeTarget = Y()),
            (this.relativeTargetOrigin = Y()),
            sZ(
              this.relativeTargetOrigin,
              e,
              i,
              this.options.layoutAnchor || void 0
            ),
            nI(this.relativeTarget, this.relativeTargetOrigin);
        }
        removeRelativeTarget() {
          this.relativeParent = this.relativeTarget = void 0;
        }
        calcProjection() {
          let t = this.getLead(),
            e = !!this.resumingFrom || this !== t,
            i = !0;
          if (
            ((this.isProjectionDirty || this.parent?.isProjectionDirty) &&
              (i = !1),
            e &&
              (this.isSharedProjectionDirty || this.isTransformDirty) &&
              (i = !1),
            this.resolvedRelativeTargetAt === tM.timestamp && (i = !1),
            i)
          )
            return;
          let { layout: s, layoutId: n } = this.options;
          if (
            ((this.isTreeAnimating = !!(
              (this.parent && this.parent.isTreeAnimating) ||
              this.currentAnimation ||
              this.pendingAnimation
            )),
            this.isTreeAnimating ||
              (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(s || n))
          )
            return;
          nI(this.layoutCorrected, this.layout.layoutBox);
          let r = this.treeScale.x,
            a = this.treeScale.y;
          !(function (t, e, i, s = !1) {
            let n,
              r,
              a = i.length;
            if (a) {
              e.x = e.y = 1;
              for (let o = 0; o < a; o++) {
                r = (n = i[o]).projectionDelta;
                let { visualElement: a } = n.options;
                (!a ||
                  !a.props.style ||
                  "contents" !== a.props.style.display) &&
                  (s &&
                    n.options.layoutScroll &&
                    n.scroll &&
                    n !== n.root &&
                    (eQ(t.x, -n.scroll.offset.x), eQ(t.y, -n.scroll.offset.y)),
                  r && ((e.x *= r.x.scale), (e.y *= r.y.scale), eJ(t, r)),
                  s &&
                    eG(n.latestValues) &&
                    e2(t, n.latestValues, n.layout?.layoutBox));
              }
              e.x < 1.0000000000001 && e.x > 0.999999999999 && (e.x = 1),
                e.y < 1.0000000000001 && e.y > 0.999999999999 && (e.y = 1);
            }
          })(this.layoutCorrected, this.treeScale, this.path, e),
            t.layout &&
              !t.target &&
              (1 !== this.treeScale.x || 1 !== this.treeScale.y) &&
              ((t.target = t.layout.layoutBox), (t.targetWithTransforms = Y()));
          let { target: o } = t;
          if (!o) {
            this.prevProjectionDelta &&
              (this.createProjectionDeltas(), this.scheduleRender());
            return;
          }
          this.projectionDelta && this.prevProjectionDelta
            ? (nB(this.prevProjectionDelta.x, this.projectionDelta.x),
              nB(this.prevProjectionDelta.y, this.projectionDelta.y))
            : this.createProjectionDeltas(),
            sG(
              this.projectionDelta,
              this.layoutCorrected,
              o,
              this.latestValues
            ),
            (this.treeScale.x === r &&
              this.treeScale.y === a &&
              nK(this.projectionDelta.x, this.prevProjectionDelta.x) &&
              nK(this.projectionDelta.y, this.prevProjectionDelta.y)) ||
              ((this.hasProjected = !0),
              this.scheduleRender(),
              this.notifyListeners("projectionUpdate", o));
        }
        hide() {
          this.isVisible = !1;
        }
        show() {
          this.isVisible = !0;
        }
        scheduleRender(t = !0) {
          if ((this.options.visualElement?.scheduleRender(), t)) {
            let t = this.getStack();
            t && t.scheduleRender();
          }
          this.resumingFrom &&
            !this.resumingFrom.instance &&
            (this.resumingFrom = void 0);
        }
        createProjectionDeltas() {
          (this.prevProjectionDelta = U()),
            (this.projectionDelta = U()),
            (this.projectionDeltaWithTransform = U());
        }
        setAnimationOrigin(t, e = !1, i) {
          let s,
            n = this.snapshot,
            r = n ? n.latestValues : {},
            a = { ...this.latestValues },
            o = U();
          (this.relativeParent && this.relativeParent.options.layoutRoot) ||
            (this.relativeTarget = this.relativeTargetOrigin = void 0),
            (this.attemptToResolveRelativeTarget = !e);
          let l = Y(),
            h =
              (n ? n.source : void 0) !==
              (this.layout ? this.layout.source : void 0),
            u = this.getStack(),
            c = !u || u.members.length <= 1,
            d = !!(
              h &&
              !c &&
              !0 === this.options.crossfade &&
              !this.path.some(ru)
            );
          this.animationProgress = 0;
          let p = i?.interpolateProjection(t);
          (this.mixTargetDelta = (e) => {
            let i = e / 1e3,
              n = p?.(i);
            if (
              (n
                ? ((o.x.translate = n.x),
                  (o.x.scale = eO(t.x.scale, 1, i)),
                  (o.x.origin = t.x.origin),
                  (o.x.originPoint = t.x.originPoint),
                  (o.y.translate = n.y),
                  (o.y.scale = eO(t.y.scale, 1, i)),
                  (o.y.origin = t.y.origin),
                  (o.y.originPoint = t.y.originPoint))
                : (rl(o.x, t.x, i), rl(o.y, t.y, i)),
              this.setTargetDelta(o),
              this.relativeTarget &&
                this.relativeTargetOrigin &&
                this.layout &&
                this.relativeParent &&
                this.relativeParent.layout)
            ) {
              var u, m, f, g, x, y;
              sZ(
                l,
                this.layout.layoutBox,
                this.relativeParent.layout.layoutBox,
                this.options.layoutAnchor || void 0
              ),
                (f = this.relativeTarget),
                (g = this.relativeTargetOrigin),
                (x = l),
                (y = i),
                rh(f.x, g.x, x.x, y),
                rh(f.y, g.y, x.y, y),
                s &&
                  ((u = this.relativeTarget),
                  (m = s),
                  nH(u.x, m.x) && nH(u.y, m.y)) &&
                  (this.isProjectionDirty = !1),
                s || (s = Y()),
                nI(s, this.relativeTarget);
            }
            h &&
              ((this.animationValues = a),
              (function (t, e, i, s, n, r) {
                n
                  ? ((t.opacity = eO(0, i.opacity ?? 1, nV(s))),
                    (t.opacityExit = eO(e.opacity ?? 1, 0, nD(s))))
                  : r && (t.opacity = eO(e.opacity ?? 1, i.opacity ?? 1, s));
                for (let n = 0; n < nE; n++) {
                  let r = nA[n],
                    a = nN(e, r),
                    o = nN(i, r);
                  (void 0 !== a || void 0 !== o) &&
                    (a || (a = 0),
                    o || (o = 0),
                    0 === a || 0 === o || nC(a) === nC(o)
                      ? ((t[r] = Math.max(eO(nM(a), nM(o), s), 0)),
                        (b.test(o) || b.test(a)) && (t[r] += "%"))
                      : (t[r] = o));
                }
                (e.rotate || i.rotate) &&
                  (t.rotate = eO(e.rotate || 0, i.rotate || 0, s));
              })(a, r, this.latestValues, i, d, c)),
              n &&
                void 0 !== n.rotate &&
                (this.animationValues || (this.animationValues = a),
                (this.animationValues.pathRotation = n.rotate)),
              this.root.scheduleUpdateProjection(),
              this.scheduleRender(),
              (this.animationProgress = i);
          }),
            this.mixTargetDelta(1e3 * !!this.options.layoutRoot);
        }
        startAnimation(t) {
          this.notifyListeners("animationStart"),
            this.currentAnimation?.stop(),
            this.resumingFrom?.currentAnimation?.stop(),
            this.pendingAnimation &&
              (tE(this.pendingAnimation), (this.pendingAnimation = void 0)),
            (this.pendingAnimation = tA.update(() => {
              var e, i, s;
              let n;
              (nw.hasAnimatedSinceResize = !0),
                t1.layout++,
                this.motionValue || (this.motionValue = eo(0)),
                this.motionValue.jump(0, !1),
                (this.currentAnimation =
                  ((e = this.motionValue),
                  (i = [0, 1e3]),
                  (s = {
                    ...t,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: (e) => {
                      this.mixTargetDelta(e), t.onUpdate && t.onUpdate(e);
                    },
                    onStop: () => {
                      t1.layout--;
                    },
                    onComplete: () => {
                      t1.layout--,
                        t.onComplete && t.onComplete(),
                        this.completeAnimation();
                    },
                  }),
                  (n = X(e) ? e : eo(e)).start(sV("", n, i, s)),
                  n.animation)),
                this.resumingFrom &&
                  (this.resumingFrom.currentAnimation = this.currentAnimation),
                (this.pendingAnimation = void 0);
            }));
        }
        completeAnimation() {
          this.resumingFrom &&
            ((this.resumingFrom.currentAnimation = void 0),
            (this.resumingFrom.preserveOpacity = void 0));
          let t = this.getStack();
          t && t.exitAnimationComplete(),
            (this.resumingFrom =
              this.currentAnimation =
              this.animationValues =
                void 0),
            this.notifyListeners("animationComplete");
        }
        finishAnimation() {
          this.currentAnimation &&
            (this.mixTargetDelta && this.mixTargetDelta(1e3),
            this.currentAnimation.stop()),
            this.completeAnimation();
        }
        applyTransformsToTarget() {
          let t = this.getLead(),
            {
              targetWithTransforms: e,
              target: i,
              layout: s,
              latestValues: n,
            } = t;
          if (e && i && s) {
            if (
              this !== t &&
              this.layout &&
              s &&
              rf(this.options.animationType, this.layout.layoutBox, s.layoutBox)
            ) {
              i = this.target || Y();
              let e = sY(this.layout.layoutBox.x);
              (i.x.min = t.target.x.min), (i.x.max = i.x.min + e);
              let s = sY(this.layout.layoutBox.y);
              (i.y.min = t.target.y.min), (i.y.max = i.y.min + s);
            }
            nI(e, i),
              e2(e, n),
              sG(this.projectionDeltaWithTransform, this.layoutCorrected, e, n);
          }
        }
        registerSharedNode(t, e) {
          this.sharedNodes.has(t) || this.sharedNodes.set(t, new nq()),
            this.sharedNodes.get(t).add(e);
          let i = e.options.initialPromotionConfig;
          e.promote({
            transition: i ? i.transition : void 0,
            preserveFollowOpacity:
              i && i.shouldPreserveFollowOpacity
                ? i.shouldPreserveFollowOpacity(e)
                : void 0,
          });
        }
        isLead() {
          let t = this.getStack();
          return !t || t.lead === this;
        }
        getLead() {
          let { layoutId: t } = this.options;
          return (t && this.getStack()?.lead) || this;
        }
        getPrevLead() {
          let { layoutId: t } = this.options;
          return t ? this.getStack()?.prevLead : void 0;
        }
        getStack() {
          let { layoutId: t } = this.options;
          if (t) return this.root.sharedNodes.get(t);
        }
        promote({
          needsReset: t,
          transition: e,
          preserveFollowOpacity: i,
        } = {}) {
          let s = this.getStack();
          s && s.promote(this, i),
            t && ((this.projectionDelta = void 0), (this.needsReset = !0)),
            e && this.setOptions({ transition: e });
        }
        relegate() {
          let t = this.getStack();
          return !!t && t.relegate(this);
        }
        resetSkewAndRotation() {
          let { visualElement: t } = this.options;
          if (!t) return;
          let e = !1,
            { latestValues: i } = t;
          if (
            ((i.z ||
              i.rotate ||
              i.rotateX ||
              i.rotateY ||
              i.rotateZ ||
              i.skewX ||
              i.skewY) &&
              (e = !0),
            !e)
          )
            return;
          let s = {};
          i.z && n1("z", t, s, this.animationValues);
          for (let e = 0; e < nQ.length; e++)
            n1(`rotate${nQ[e]}`, t, s, this.animationValues),
              n1(`skew${nQ[e]}`, t, s, this.animationValues);
          for (let e in (t.render(), s))
            t.setStaticValue(e, s[e]),
              this.animationValues && (this.animationValues[e] = s[e]);
          t.scheduleRender();
        }
        applyProjectionStyles(t, e) {
          if (!this.instance || this.isSVG) return;
          if (!this.isVisible) {
            t.visibility = "hidden";
            return;
          }
          let i = this.getTransformTemplate();
          if (this.needsReset) {
            (this.needsReset = !1),
              (t.visibility = ""),
              (t.opacity = ""),
              (t.pointerEvents = ic(e?.pointerEvents) || ""),
              (t.transform = i ? i(this.latestValues, "") : "none");
            return;
          }
          let s = this.getLead();
          if (!this.projectionDelta || !this.layout || !s.target) {
            this.options.layoutId &&
              ((t.opacity =
                void 0 !== this.latestValues.opacity
                  ? this.latestValues.opacity
                  : 1),
              (t.pointerEvents = ic(e?.pointerEvents) || "")),
              this.hasProjected &&
                !eG(this.latestValues) &&
                ((t.transform = i ? i({}, "") : "none"),
                (this.hasProjected = !1));
            return;
          }
          t.visibility = "";
          let n = s.animationValues || s.latestValues;
          this.applyTransformsToTarget();
          let r = (function (t, e, i) {
            let s = "",
              n = t.x.translate / e.x,
              r = t.y.translate / e.y,
              a = i?.z || 0;
            if (
              ((n || r || a) && (s = `translate3d(${n}px, ${r}px, ${a}px) `),
              (1 !== e.x || 1 !== e.y) &&
                (s += `scale(${1 / e.x}, ${1 / e.y}) `),
              i)
            ) {
              let {
                transformPerspective: t,
                rotate: e,
                pathRotation: n,
                rotateX: r,
                rotateY: a,
                skewX: o,
                skewY: l,
              } = i;
              t && (s = `perspective(${t}px) ${s}`),
                e && (s += `rotate(${e}deg) `),
                n && (s += `rotate(${n}deg) `),
                r && (s += `rotateX(${r}deg) `),
                a && (s += `rotateY(${a}deg) `),
                o && (s += `skewX(${o}deg) `),
                l && (s += `skewY(${l}deg) `);
            }
            let o = t.x.scale * e.x,
              l = t.y.scale * e.y;
            return (
              (1 !== o || 1 !== l) && (s += `scale(${o}, ${l})`), s || "none"
            );
          })(this.projectionDeltaWithTransform, this.treeScale, n);
          i && (r = i(n, r)), (t.transform = r);
          let { x: a, y: o } = this.projectionDelta;
          for (let e in ((t.transformOrigin = `${100 * a.origin}% ${
            100 * o.origin
          }% 0`),
          s.animationValues
            ? (t.opacity =
                s === this
                  ? n.opacity ?? this.latestValues.opacity ?? 1
                  : this.preserveOpacity
                  ? this.latestValues.opacity
                  : n.opacityExit)
            : (t.opacity =
                s === this
                  ? void 0 !== n.opacity
                    ? n.opacity
                    : ""
                  : void 0 !== n.opacityExit
                  ? n.opacityExit
                  : 0),
          e$)) {
            if (void 0 === n[e]) continue;
            let { correct: i, applyTo: a, isCSSVariable: o } = e$[e],
              l = "none" === r ? n[e] : i(n[e], s);
            if (a) {
              let e = a.length;
              for (let i = 0; i < e; i++) t[a[i]] = l;
            } else
              o
                ? (this.options.visualElement.renderState.vars[e] = l)
                : (t[e] = l);
          }
          this.options.layoutId &&
            (t.pointerEvents =
              s === this ? ic(e?.pointerEvents) || "" : "none");
        }
        clearSnapshot() {
          this.resumeFrom = this.snapshot = void 0;
        }
        resetTree() {
          this.root.nodes.forEach((t) => t.currentAnimation?.stop()),
            this.root.nodes.forEach(n7),
            this.root.sharedNodes.clear();
        }
      };
    }
    function n5(t) {
      t.updateLayout();
    }
    function n3(t) {
      let e = t.resumeFrom?.snapshot || t.snapshot;
      if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
        let { layoutBox: i, measuredBox: s } = t.layout,
          { animationType: n } = t.options,
          r = e.source !== t.layout.source;
        if ("size" === n)
          s_((t) => {
            let s = r ? e.measuredBox[t] : e.layoutBox[t],
              n = sY(s);
            (s.min = i[t].min), (s.max = s.min + n);
          });
        else if ("x" === n || "y" === n) {
          let t = "x" === n ? "y" : "x";
          nR(r ? e.measuredBox[t] : e.layoutBox[t], i[t]);
        } else
          rf(n, e.layoutBox, i) &&
            s_((s) => {
              let n = r ? e.measuredBox[s] : e.layoutBox[s],
                a = sY(i[s]);
              (n.max = n.min + a),
                t.relativeTarget &&
                  !t.currentAnimation &&
                  ((t.isProjectionDirty = !0),
                  (t.relativeTarget[s].max = t.relativeTarget[s].min + a));
            });
        let a = U();
        sG(a, i, e.layoutBox);
        let o = U();
        r
          ? sG(o, t.applyTransform(s, !0), e.measuredBox)
          : sG(o, i, e.layoutBox);
        let l = !nU(a),
          h = !1;
        if (!t.resumeFrom) {
          let s = t.getClosestProjectingParent();
          if (s && !s.resumeFrom) {
            let { snapshot: n, layout: r } = s;
            if (n && r) {
              let a = t.options.layoutAnchor || void 0,
                o = Y();
              sZ(o, e.layoutBox, n.layoutBox, a);
              let l = Y();
              sZ(l, i, r.layoutBox, a),
                nX(o, l) || (h = !0),
                s.options.layoutRoot &&
                  ((t.relativeTarget = l),
                  (t.relativeTargetOrigin = o),
                  (t.relativeParent = s));
            }
          }
        }
        t.notifyListeners("didUpdate", {
          layout: i,
          snapshot: e,
          delta: o,
          layoutDelta: a,
          hasLayoutChanged: l,
          hasRelativeLayoutChanged: h,
        });
      } else if (t.isLead()) {
        let { onExitComplete: e } = t.options;
        e && e();
      }
      t.options.transition = void 0;
    }
    function n4(t) {
      t.parent &&
        (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty),
        t.isSharedProjectionDirty ||
          (t.isSharedProjectionDirty = !!(
            t.isProjectionDirty ||
            t.parent.isProjectionDirty ||
            t.parent.isSharedProjectionDirty
          )),
        t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
    }
    function n6(t) {
      t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
    }
    function n8(t) {
      t.clearSnapshot();
    }
    function n7(t) {
      t.clearMeasurements();
    }
    function n9(t) {
      (t.isLayoutDirty = !0), t.updateLayout();
    }
    function rt(t) {
      t.isLayoutDirty = !1;
    }
    function re(t) {
      t.isAnimationBlocked &&
        t.layout &&
        !t.isLayoutDirty &&
        ((t.snapshot = t.layout), (t.isLayoutDirty = !0));
    }
    function ri(t) {
      let { visualElement: e } = t.options;
      e &&
        e.getProps().onBeforeLayoutMeasure &&
        e.notify("BeforeLayoutMeasure"),
        t.resetTransform();
    }
    function rs(t) {
      t.finishAnimation(),
        (t.targetDelta = t.relativeTarget = t.target = void 0),
        (t.isProjectionDirty = !0);
    }
    function rn(t) {
      t.resolveTargetDelta();
    }
    function rr(t) {
      t.calcProjection();
    }
    function ra(t) {
      t.resetSkewAndRotation();
    }
    function ro(t) {
      t.removeLeadSnapshot();
    }
    function rl(t, e, i) {
      (t.translate = eO(e.translate, 0, i)),
        (t.scale = eO(e.scale, 1, i)),
        (t.origin = e.origin),
        (t.originPoint = e.originPoint);
    }
    function rh(t, e, i, s) {
      (t.min = eO(e.min, i.min, s)), (t.max = eO(e.max, i.max, s));
    }
    function ru(t) {
      return t.animationValues && void 0 !== t.animationValues.opacityExit;
    }
    let rc = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
      rd = (t) =>
        "u" > typeof navigator &&
        navigator.userAgent &&
        navigator.userAgent.toLowerCase().includes(t),
      rp = rd("applewebkit/") && !rd("chrome/") ? Math.round : tT;
    function rm(t) {
      (t.min = rp(t.min)), (t.max = rp(t.max));
    }
    function rf(t, e, i) {
      return (
        "position" === t ||
        ("preserve-aspect" === t && !(0.2 >= Math.abs(nG(e) - nG(i))))
      );
    }
    function rg(t) {
      return t !== t.root && t.scroll?.wasRoot;
    }
    let rx = n2({
        attachResizeListener: (t, e) => sU(t, "resize", e),
        measureScroll: () => ({
          x:
            document.documentElement.scrollLeft ||
            document.body?.scrollLeft ||
            0,
          y:
            document.documentElement.scrollTop || document.body?.scrollTop || 0,
        }),
        checkIsScrollRoot: () => !0,
      }),
      ry = { current: void 0 },
      rv = n2({
        measureScroll: (t) => ({ x: t.scrollLeft, y: t.scrollTop }),
        defaultParent: () => {
          if (!ry.current) {
            let t = new rx({});
            t.mount(window),
              t.setOptions({ layoutScroll: !0 }),
              (ry.current = t);
          }
          return ry.current;
        },
        resetTransform: (t, e) => {
          t.style.transform = void 0 !== e ? e : "none";
        },
        checkIsScrollRoot: (t) =>
          "fixed" === window.getComputedStyle(t).position,
      });
    function rb(t, e) {
      let i = s0(t),
        s = new AbortController();
      return [i, { passive: !0, ...e, signal: s.signal }, () => s.abort()];
    }
    function rw(t, e, i) {
      let { props: s } = t;
      t.animationState &&
        s.whileHover &&
        t.animationState.setActive("whileHover", "Start" === i);
      let n = s["onHover" + i];
      n && tA.postRender(() => n(e, ni(e)));
    }
    function rj(t) {
      return sJ(t) && "offsetHeight" in t && !("ownerSVGElement" in t);
    }
    t.s(["isHTMLElement", 0, rj], 61427);
    let rT = (t, e) => !!e && (t === e || rT(t, e.parentElement)),
      rk = new WeakSet();
    function rS(t) {
      return (e) => {
        "Enter" === e.key && t(e);
      };
    }
    function rP(t, e) {
      t.dispatchEvent(
        new PointerEvent("pointer" + e, { isPrimary: !0, bubbles: !0 })
      );
    }
    function rA(t) {
      return ne(t) && !(sH.x || sH.y);
    }
    let rE = new WeakSet();
    function rM(t, e, i) {
      let { props: s } = t;
      if (t.current instanceof HTMLButtonElement && t.current.disabled) return;
      t.animationState &&
        s.whileTap &&
        t.animationState.setActive("whileTap", "Start" === i);
      let n = s["onTap" + ("End" === i ? "" : i)];
      n && tA.postRender(() => n(e, ni(e)));
    }
    let rC = new WeakMap(),
      rN = new WeakMap(),
      rV = (t) => {
        let e = rC.get(t.target);
        e && e(t);
      },
      rD = (t) => {
        t.forEach(rV);
      },
      rL = { some: 0, all: 1 },
      rR = (function (t, e) {
        if ("u" < typeof Proxy) return iP;
        let i = new Map(),
          s = (i, s) => iP(i, s, t, e);
        return new Proxy((t, e) => s(t, e), {
          get: (n, r) =>
            "create" === r
              ? s
              : (i.has(r) || i.set(r, iP(r, void 0, t, e)), i.get(r)),
        });
      })(
        {
          animation: {
            Feature: class extends iA {
              constructor(t) {
                super(t),
                  t.animationState ||
                    (t.animationState = (function (t) {
                      let e = (e) =>
                          Promise.all(
                            e.map(({ animation: e, options: i }) =>
                              (function (t, e, i = {}) {
                                let s;
                                if (
                                  (t.notify("AnimationStart", e),
                                  Array.isArray(e))
                                )
                                  s = Promise.all(e.map((e) => sR(t, e, i)));
                                else if ("string" == typeof e) s = sR(t, e, i);
                                else {
                                  let n =
                                    "function" == typeof e
                                      ? iE(t, e, i.custom)
                                      : e;
                                  s = Promise.all(sD(t, n, i));
                                }
                                return s.then(() => {
                                  t.notify("AnimationComplete", e);
                                });
                              })(t, e, i)
                            )
                          ),
                        i = sW(),
                        s = !0,
                        n = !1,
                        r = (e) => (i, s) => {
                          let n = iE(
                            t,
                            s,
                            "exit" === e ? t.presenceContext?.custom : void 0
                          );
                          if (n) {
                            let { transition: t, transitionEnd: e, ...s } = n;
                            i = { ...i, ...s, ...e };
                          }
                          return i;
                        };
                      function a(a) {
                        let { props: o } = t,
                          l =
                            (function t(e) {
                              if (!e) return;
                              if (!e.isControllingVariants) {
                                let i = (e.parent && t(e.parent)) || {};
                                return (
                                  void 0 !== e.props.initial &&
                                    (i.initial = e.props.initial),
                                  i
                                );
                              }
                              let i = {};
                              for (let t = 0; t < sI; t++) {
                                let s = ep[t],
                                  n = e.props[s];
                                (ec(n) || !1 === n) && (i[s] = n);
                              }
                              return i;
                            })(t.parent) || {},
                          h = [],
                          u = new Set(),
                          c = {},
                          d = 1 / 0;
                        for (let e = 0; e < sO; e++) {
                          var p, m;
                          let f = sF[e],
                            g = i[f],
                            x = void 0 !== o[f] ? o[f] : l[f],
                            y = ec(x),
                            v = f === a ? g.isActive : null;
                          !1 === v && (d = e);
                          let b = x === l[f] && x !== o[f] && y;
                          if (
                            (b &&
                              (s || n) &&
                              t.manuallyAnimateOnMount &&
                              (b = !1),
                            (g.protectedKeys = { ...c }),
                            (!g.isActive && null === v) ||
                              (!x && !g.prevProp) ||
                              eu(x) ||
                              "boolean" == typeof x)
                          )
                            continue;
                          if ("exit" === f && g.isActive && !0 !== v) {
                            g.prevResolvedValues &&
                              (c = { ...c, ...g.prevResolvedValues });
                            continue;
                          }
                          let w =
                              ((p = g.prevProp),
                              "string" == typeof (m = x)
                                ? m !== p
                                : !!Array.isArray(m) && !sB(m, p)),
                            j =
                              w ||
                              (f === a && g.isActive && !b && y) ||
                              (e > d && y),
                            T = !1,
                            k = Array.isArray(x) ? x : [x],
                            S = k.reduce(r(f), {});
                          !1 === v && (S = {});
                          let { prevResolvedValues: P = {} } = g,
                            A = { ...P, ...S },
                            E = (e) => {
                              (j = !0),
                                u.has(e) && ((T = !0), u.delete(e)),
                                (g.needsAnimating[e] = !0);
                              let i = t.getValue(e);
                              i && (i.liveStyle = !1);
                            };
                          for (let t in A) {
                            let e = S[t],
                              i = P[t];
                            if (!c.hasOwnProperty(t))
                              (iN(e) && iN(i) ? !sB(e, i) || w : e !== i)
                                ? null != e
                                  ? E(t)
                                  : u.add(t)
                                : void 0 !== e && u.has(t)
                                ? E(t)
                                : (g.protectedKeys[t] = !0);
                          }
                          (g.prevProp = x),
                            (g.prevResolvedValues = S),
                            g.isActive && (c = { ...c, ...S }),
                            (s || n) && t.blockInitialAnimation && (j = !1);
                          let M = b && w,
                            C = !M || T;
                          j &&
                            C &&
                            h.push(
                              ...k.map((e) => {
                                let i = { type: f };
                                if (
                                  "string" == typeof e &&
                                  (s || n) &&
                                  !M &&
                                  t.manuallyAnimateOnMount &&
                                  t.parent
                                ) {
                                  let { parent: s } = t,
                                    n = iE(s, e);
                                  if (s.enteringChildren && n) {
                                    let { delayChildren: e } =
                                      n.transition || {};
                                    i.delay = sL(s.enteringChildren, t, e);
                                  }
                                }
                                return { animation: e, options: i };
                              })
                            );
                        }
                        if (u.size) {
                          let e = {};
                          if ("boolean" != typeof o.initial) {
                            let i = iE(
                              t,
                              Array.isArray(o.initial)
                                ? o.initial[0]
                                : o.initial
                            );
                            i && i.transition && (e.transition = i.transition);
                          }
                          u.forEach((i) => {
                            let s = t.getBaseTarget(i),
                              n = t.getValue(i);
                            n && (n.liveStyle = !0), (e[i] = s ?? null);
                          }),
                            h.push({ animation: e });
                        }
                        let f = !!h.length;
                        return (
                          s &&
                            (!1 === o.initial || o.initial === o.animate) &&
                            !t.manuallyAnimateOnMount &&
                            (f = !1),
                          (s = !1),
                          (n = !1),
                          f ? e(h) : Promise.resolve()
                        );
                      }
                      return {
                        animateChanges: a,
                        setActive: function (e, s) {
                          if (i[e].isActive === s) return Promise.resolve();
                          t.variantChildren?.forEach((t) =>
                            t.animationState?.setActive(e, s)
                          ),
                            (i[e].isActive = s);
                          let n = a(e);
                          for (let t in i) i[t].protectedKeys = {};
                          return n;
                        },
                        setAnimateFunction: function (i) {
                          e = i(t);
                        },
                        getState: () => i,
                        reset: () => {
                          (i = sW()), (n = !0);
                        },
                      };
                    })(t));
              }
              updateAnimationControlsSubscription() {
                let { animate: t } = this.node.getProps();
                eu(t) && (this.unmountControls = t.subscribe(this.node));
              }
              mount() {
                this.updateAnimationControlsSubscription();
              }
              update() {
                let { animate: t } = this.node.getProps(),
                  { animate: e } = this.node.prevProps || {};
                t !== e && this.updateAnimationControlsSubscription();
              }
              unmount() {
                this.node.animationState.reset(), this.unmountControls?.();
              }
            },
          },
          exit: {
            Feature: class extends iA {
              constructor() {
                super(...arguments),
                  (this.id = sz++),
                  (this.isExitComplete = !1);
              }
              update() {
                if (!this.node.presenceContext) return;
                let { isPresent: t, onExitComplete: e } =
                    this.node.presenceContext,
                  { isPresent: i } = this.node.prevPresenceContext || {};
                if (!this.node.animationState || t === i) return;
                if (t && !1 === i) {
                  if (this.isExitComplete) {
                    let { initial: t, custom: e } = this.node.getProps();
                    if (
                      "string" == typeof t ||
                      ("object" == typeof t && null !== t && !Array.isArray(t))
                    ) {
                      let i = iE(this.node, t, e);
                      if (i) {
                        let { transition: t, transitionEnd: e, ...s } = i;
                        for (let t in s) this.node.getValue(t)?.jump(s[t]);
                      }
                    }
                    this.node.animationState.reset(),
                      this.node.animationState.animateChanges();
                  } else this.node.animationState.setActive("exit", !1);
                  this.isExitComplete = !1;
                  return;
                }
                let s = this.node.animationState.setActive("exit", !t);
                e &&
                  !t &&
                  s.then(() => {
                    (this.isExitComplete = !0), e(this.id);
                  });
              }
              mount() {
                let { register: t, onExitComplete: e } =
                  this.node.presenceContext || {};
                e && e(this.id), t && (this.unmount = t(this.id));
              }
              unmount() {}
            },
          },
          inView: {
            Feature: class extends iA {
              constructor() {
                super(...arguments),
                  (this.hasEnteredView = !1),
                  (this.isInView = !1);
              }
              startObserver() {
                var t;
                let e;
                this.stopObserver?.();
                let { viewport: i = {} } = this.node.getProps(),
                  { root: s, margin: n, amount: r = "some", once: a } = i,
                  o = {
                    root: s ? s.current : void 0,
                    rootMargin: n,
                    threshold: "number" == typeof r ? r : rL[r],
                  },
                  l = (t) => {
                    let { isIntersecting: e } = t;
                    if (
                      this.isInView === e ||
                      ((this.isInView = e), a && !e && this.hasEnteredView)
                    )
                      return;
                    e && (this.hasEnteredView = !0),
                      this.node.animationState &&
                        this.node.animationState.setActive("whileInView", e);
                    let { onViewportEnter: i, onViewportLeave: s } =
                        this.node.getProps(),
                      n = e ? i : s;
                    n && n(t);
                  };
                this.stopObserver =
                  ((t = this.node.current),
                  (e = (function ({ root: t, ...e }) {
                    let i = t || document;
                    rN.has(i) || rN.set(i, {});
                    let s = rN.get(i),
                      n = JSON.stringify(e);
                    return (
                      s[n] ||
                        (s[n] = new IntersectionObserver(rD, {
                          root: t,
                          ...e,
                        })),
                      s[n]
                    );
                  })(o)),
                  rC.set(t, l),
                  e.observe(t),
                  () => {
                    rC.delete(t), e.unobserve(t);
                  });
              }
              mount() {
                this.startObserver();
              }
              update() {
                if ("u" < typeof IntersectionObserver) return;
                let { props: t, prevProps: e } = this.node;
                ["amount", "margin", "root"].some(
                  (function ({ viewport: t = {} }, { viewport: e = {} } = {}) {
                    return (i) => t[i] !== e[i];
                  })(t, e)
                ) && this.startObserver();
              }
              unmount() {
                this.stopObserver?.(),
                  (this.hasEnteredView = !1),
                  (this.isInView = !1);
              }
            },
          },
          tap: {
            Feature: class extends iA {
              mount() {
                let { current: t } = this.node;
                if (!t) return;
                let { globalTapTarget: e, propagate: i } = this.node.props;
                this.unmount = (function (t, e, i = {}) {
                  let [s, n, r] = rb(t, i),
                    a = (t) => {
                      let s = t.currentTarget;
                      if (!rA(t) || rE.has(t)) return;
                      rk.add(s), i.stopPropagation && rE.add(t);
                      let r = e(s, t),
                        a = (t, e) => {
                          window.removeEventListener("pointerup", o),
                            window.removeEventListener("pointercancel", l),
                            rk.has(s) && rk.delete(s),
                            rA(t) &&
                              "function" == typeof r &&
                              r(t, { success: e });
                        },
                        o = (t) => {
                          a(
                            t,
                            s === window ||
                              s === document ||
                              i.useGlobalTarget ||
                              rT(s, t.target)
                          );
                        },
                        l = (t) => {
                          a(t, !1);
                        };
                      window.addEventListener("pointerup", o, n),
                        window.addEventListener("pointercancel", l, n);
                    };
                  return (
                    s.forEach((t) => {
                      ((i.useGlobalTarget ? window : t).addEventListener(
                        "pointerdown",
                        a,
                        n
                      ),
                      rj(t)) &&
                        (t.addEventListener("focus", (t) =>
                          ((t, e) => {
                            let i = t.currentTarget;
                            if (!i) return;
                            let s = rS(() => {
                              if (rk.has(i)) return;
                              rP(i, "down");
                              let t = rS(() => {
                                rP(i, "up");
                              });
                              i.addEventListener("keyup", t, e),
                                i.addEventListener(
                                  "blur",
                                  () => rP(i, "cancel"),
                                  e
                                );
                            });
                            i.addEventListener("keydown", s, e),
                              i.addEventListener(
                                "blur",
                                () => i.removeEventListener("keydown", s),
                                e
                              );
                          })(t, n)
                        ),
                        s9.has(t.tagName) ||
                          !0 === t.isContentEditable ||
                          t.hasAttribute("tabindex") ||
                          (t.tabIndex = 0));
                    }),
                    r
                  );
                })(
                  t,
                  (t, e) => (
                    rM(this.node, e, "Start"),
                    (t, { success: e }) =>
                      rM(this.node, t, e ? "End" : "Cancel")
                  ),
                  { useGlobalTarget: e, stopPropagation: i?.tap === !1 }
                );
              }
              unmount() {}
            },
          },
          focus: {
            Feature: class extends iA {
              constructor() {
                super(...arguments), (this.isActive = !1);
              }
              onFocus() {
                let t = !1;
                try {
                  t = this.node.current.matches(":focus-visible");
                } catch (e) {
                  t = !0;
                }
                t &&
                  this.node.animationState &&
                  (this.node.animationState.setActive("whileFocus", !0),
                  (this.isActive = !0));
              }
              onBlur() {
                this.isActive &&
                  this.node.animationState &&
                  (this.node.animationState.setActive("whileFocus", !1),
                  (this.isActive = !1));
              }
              mount() {
                this.unmount = iD(
                  sU(this.node.current, "focus", () => this.onFocus()),
                  sU(this.node.current, "blur", () => this.onBlur())
                );
              }
              unmount() {}
            },
          },
          hover: {
            Feature: class extends iA {
              mount() {
                let { current: t } = this.node;
                t &&
                  (this.unmount = (function (t, e, i = {}) {
                    let [s, n, r] = rb(t, i);
                    return (
                      s.forEach((t) => {
                        let i,
                          s = !1,
                          r = !1,
                          a = (e) => {
                            i && (i(e), (i = void 0)),
                              t.removeEventListener("pointerleave", l);
                          },
                          o = (t) => {
                            (s = !1),
                              window.removeEventListener("pointerup", o),
                              window.removeEventListener("pointercancel", o),
                              r && ((r = !1), a(t));
                          },
                          l = (t) => {
                            if ("touch" !== t.pointerType) {
                              if (s) {
                                r = !0;
                                return;
                              }
                              a(t);
                            }
                          };
                        t.addEventListener(
                          "pointerenter",
                          (s) => {
                            if ("touch" === s.pointerType || sH.x || sH.y)
                              return;
                            r = !1;
                            let a = e(t, s);
                            "function" == typeof a &&
                              ((i = a),
                              t.addEventListener("pointerleave", l, n));
                          },
                          n
                        ),
                          t.addEventListener(
                            "pointerdown",
                            () => {
                              (s = !0),
                                window.addEventListener("pointerup", o, n),
                                window.addEventListener("pointercancel", o, n);
                            },
                            n
                          );
                      }),
                      r
                    );
                  })(
                    t,
                    (t, e) => (
                      rw(this.node, e, "Start"), (t) => rw(this.node, t, "End")
                    )
                  ));
              }
              unmount() {}
            },
          },
          pan: {
            Feature: class extends iA {
              constructor() {
                super(...arguments), (this.removePointerDownListener = tT);
              }
              onPointerDown(t) {
                this.session = new no(t, this.createPanHandlers(), {
                  transformPagePoint: this.node.getTransformPagePoint(),
                  contextWindow: nn(this.node),
                });
              }
              createPanHandlers() {
                let {
                  onPanSessionStart: t,
                  onPanStart: e,
                  onPan: i,
                  onPanEnd: s,
                } = this.node.getProps();
                return {
                  onSessionStart: nb(t),
                  onStart: nb(e),
                  onMove: nb(i),
                  onEnd: (t, e) => {
                    delete this.session, s && tA.postRender(() => s(t, e));
                  },
                };
              }
              mount() {
                this.removePointerDownListener = ns(
                  this.node.current,
                  "pointerdown",
                  (t) => this.onPointerDown(t)
                );
              }
              update() {
                this.session &&
                  this.session.updateHandlers(this.createPanHandlers());
              }
              unmount() {
                this.removePointerDownListener(),
                  this.session && this.session.end();
              }
            },
          },
          drag: {
            Feature: class extends iA {
              constructor(t) {
                super(t),
                  (this.removeGroupControls = tT),
                  (this.removeListeners = tT),
                  (this.controls = new nx(t));
              }
              mount() {
                let { dragControls: t } = this.node.getProps();
                t && (this.removeGroupControls = t.subscribe(this.controls)),
                  (this.removeListeners = this.controls.addListeners() || tT);
              }
              update() {
                let { dragControls: t } = this.node.getProps(),
                  { dragControls: e } = this.node.prevProps || {};
                t !== e &&
                  (this.removeGroupControls(),
                  t && (this.removeGroupControls = t.subscribe(this.controls)));
              }
              unmount() {
                this.removeGroupControls(),
                  this.removeListeners(),
                  this.controls.isDragging || this.controls.endPanSession();
              }
            },
            ProjectionNode: rv,
            MeasureLayout: nP,
          },
          layout: { ProjectionNode: rv, MeasureLayout: nP },
        },
        (t, e) =>
          e.isSVG ?? e8(t)
            ? new eU(e)
            : new e3(e, { allowProjection: t !== e4.Fragment })
      );
    t.s(["motion", 0, rR], 50245);
  },
  97679,
  (t) => {
    "use strict";
    var e = t.i(54012),
      i = t.i(75796),
      s = t.i(64355),
      n = t.i(25542),
      r = t.i(73576),
      a = t.i(20194),
      o = t.i(7953);
    function l(t, e) {
      let i,
        s = () => {
          let { currentTime: s } = e,
            n = (null === s ? 0 : s.value) / 100;
          i !== n && t(n), (i = n);
        };
      return o.frame.preUpdate(s, !0), () => (0, o.cancelFrame)(s);
    }
    function h(t) {
      return (
        !("u" < typeof window) &&
        (t ? (0, i.supportsViewTimeline)() : (0, i.supportsScrollTimeline)())
      );
    }
    var u = t.i(62337),
      c = t.i(70934),
      d = t.i(98361);
    let p = () => ({
        current: 0,
        offset: [],
        progress: 0,
        scrollLength: 0,
        targetOffset: 0,
        targetLength: 0,
        containerLength: 0,
        velocity: 0,
      }),
      m = {
        x: { length: "Width", position: "Left" },
        y: { length: "Height", position: "Top" },
      };
    function f(t, e, i, s) {
      let n = i[e],
        { length: r, position: a } = m[e],
        o = n.current,
        l = i.time;
      (n.current = Math.abs(t[`scroll${a}`])),
        (n.scrollLength = t[`scroll${r}`] - t[`client${r}`]),
        (n.offset.length = 0),
        (n.offset[0] = 0),
        (n.offset[1] = n.scrollLength),
        (n.progress = (0, c.progress)(0, n.scrollLength, n.current));
      let h = s - l;
      n.velocity = h > 50 ? 0 : (0, d.velocityPerSecond)(n.current - o, h);
    }
    t.i(90954);
    var g = t.i(62667),
      x = t.i(31224),
      y = t.i(8983),
      v = t.i(61427);
    let b = { start: 0, center: 0.5, end: 1 };
    function w(t, e, i = 0) {
      let s = 0;
      if ((t in b && (t = b[t]), "string" == typeof t)) {
        let e = parseFloat(t);
        t.endsWith("px")
          ? (s = e)
          : t.endsWith("%")
          ? (t = e / 100)
          : t.endsWith("vw")
          ? (s = (e / 100) * document.documentElement.clientWidth)
          : t.endsWith("vh")
          ? (s = (e / 100) * document.documentElement.clientHeight)
          : (t = e);
      }
      return "number" == typeof t && (s = e * t), i + s;
    }
    let j = [0, 0],
      T = [
        [0, 0],
        [1, 1],
      ],
      k = { x: 0, y: 0 },
      S = new WeakMap(),
      P = new WeakMap(),
      A = new WeakMap(),
      E = new WeakMap(),
      M = new WeakMap(),
      C = (t) => (t === document.scrollingElement ? window : t);
    function N(
      t,
      {
        container: e = document.scrollingElement,
        trackContentSize: i = !1,
        ...s
      } = {}
    ) {
      if (!e) return a.noop;
      let n = A.get(e);
      n || ((n = new Set()), A.set(e, n));
      let r = (function (t, e, i, s = {}) {
        return {
          measure: (e) => {
            !(function (t, e = t, i) {
              if (((i.x.targetOffset = 0), (i.y.targetOffset = 0), e !== t)) {
                let s = e;
                for (; s && s !== t; )
                  (i.x.targetOffset += s.offsetLeft),
                    (i.y.targetOffset += s.offsetTop),
                    (s = s.offsetParent);
              }
              (i.x.targetLength = e === t ? e.scrollWidth : e.clientWidth),
                (i.y.targetLength = e === t ? e.scrollHeight : e.clientHeight),
                (i.x.containerLength = t.clientWidth),
                (i.y.containerLength = t.clientHeight);
            })(t, s.target, i),
              f(t, "x", i, e),
              f(t, "y", i, e),
              (i.time = e),
              (s.offset || s.target) &&
                (function (t, e, i) {
                  let { offset: s = T } = i,
                    { target: n = t, axis: r = "y" } = i,
                    a = "y" === r ? "height" : "width",
                    o =
                      n !== t
                        ? (function (t, e) {
                            let i = { x: 0, y: 0 },
                              s = t;
                            for (; s && s !== e; )
                              if ((0, v.isHTMLElement)(s))
                                (i.x += s.offsetLeft),
                                  (i.y += s.offsetTop),
                                  (s = s.offsetParent);
                              else if ("svg" === s.tagName) {
                                let t = s.getBoundingClientRect(),
                                  e = (s =
                                    s.parentElement).getBoundingClientRect();
                                (i.x += t.left - e.left),
                                  (i.y += t.top - e.top);
                              } else if (s instanceof SVGGraphicsElement) {
                                let { x: t, y: e } = s.getBBox();
                                (i.x += t), (i.y += e);
                                let n = null,
                                  r = s.parentNode;
                                for (; !n; )
                                  "svg" === r.tagName && (n = r),
                                    (r = s.parentNode);
                                s = n;
                              } else break;
                            return i;
                          })(n, t)
                        : k,
                    l =
                      n === t
                        ? { width: t.scrollWidth, height: t.scrollHeight }
                        : "getBBox" in n && "svg" !== n.tagName
                        ? n.getBBox()
                        : { width: n.clientWidth, height: n.clientHeight },
                    h = { width: t.clientWidth, height: t.clientHeight };
                  e[r].offset.length = 0;
                  let u = !e[r].interpolate,
                    c = s.length;
                  for (let t = 0; t < c; t++) {
                    let i = (function (t, e, i, s) {
                      let n = Array.isArray(t) ? t : j,
                        r = 0;
                      return (
                        "number" == typeof t
                          ? (n = [t, t])
                          : "string" == typeof t &&
                            (n = (t = t.trim()).includes(" ")
                              ? t.split(" ")
                              : [t, b[t] ? t : "0"]),
                        (r = w(n[0], i, s)) - w(n[1], e)
                      );
                    })(s[t], h[a], l[a], o[r]);
                    u || i === e[r].interpolatorOffsets[t] || (u = !0),
                      (e[r].offset[t] = i);
                  }
                  u &&
                    ((e[r].interpolate = (0, g.interpolate)(
                      e[r].offset,
                      (0, x.defaultOffset)(s),
                      { clamp: !1 }
                    )),
                    (e[r].interpolatorOffsets = [...e[r].offset])),
                    (e[r].progress = (0, y.clamp)(
                      0,
                      1,
                      e[r].interpolate(e[r].current)
                    ));
                })(t, i, s);
          },
          notify: () => e(i),
        };
      })(e, t, { time: 0, x: p(), y: p() }, s);
      if ((n.add(r), !S.has(e))) {
        let t = () => {
            for (let t of n) t.measure(o.frameData.timestamp);
            o.frame.preUpdate(i);
          },
          i = () => {
            for (let t of n) t.notify();
          },
          s = () => o.frame.read(t);
        S.set(e, s);
        let r = C(e);
        window.addEventListener("resize", s),
          e !== document.documentElement && P.set(e, (0, u.resize)(e, s)),
          r.addEventListener("scroll", s),
          s();
      }
      if (i && !M.has(e)) {
        let t = S.get(e),
          i = { width: e.scrollWidth, height: e.scrollHeight };
        E.set(e, i);
        let s = o.frame.read(() => {
          let s = e.scrollWidth,
            n = e.scrollHeight;
          (i.width !== s || i.height !== n) &&
            (t(), (i.width = s), (i.height = n));
        }, !0);
        M.set(e, s);
      }
      let l = S.get(e);
      return (
        o.frame.read(l, !1, !0),
        () => {
          (0, o.cancelFrame)(l);
          let t = A.get(e);
          if (!t || (t.delete(r), t.size)) return;
          let i = S.get(e);
          S.delete(e),
            i &&
              (C(e).removeEventListener("scroll", i),
              P.get(e)?.(),
              window.removeEventListener("resize", i));
          let s = M.get(e);
          s && ((0, o.cancelFrame)(s), M.delete(e)), E.delete(e);
        }
      );
    }
    let V = [
        [
          [
            [0, 1],
            [1, 1],
          ],
          "entry",
        ],
        [
          [
            [0, 0],
            [1, 0],
          ],
          "exit",
        ],
        [
          [
            [1, 0],
            [0, 1],
          ],
          "cover",
        ],
        [T, "contain"],
      ],
      D = { start: 0, end: 1 };
    function L(t) {
      if (!t) return { rangeStart: "contain 0%", rangeEnd: "contain 100%" };
      for (let [e, i] of V)
        if (
          (function (t, e) {
            let i = (function (t) {
              if (2 !== t.length) return;
              let e = [];
              for (let i of t)
                if (Array.isArray(i)) e.push(i);
                else {
                  if ("string" != typeof i) return;
                  let t = (function (t) {
                    let e = t.trim().split(/\s+/);
                    if (2 !== e.length) return;
                    let i = D[e[0]],
                      s = D[e[1]];
                    if (void 0 !== i && void 0 !== s) return [i, s];
                  })(i);
                  if (!t) return;
                  e.push(t);
                }
              return e;
            })(t);
            if (!i) return !1;
            for (let t = 0; t < 2; t++) {
              let s = i[t],
                n = e[t];
              if (s[0] !== n[0] || s[1] !== n[1]) return !1;
            }
            return !0;
          })(t, e)
        )
          return { rangeStart: `${i} 0%`, rangeEnd: `${i} 100%` };
    }
    let R = new Map();
    function I(t) {
      let e = { value: 0 },
        i = N((i) => {
          e.value = 100 * i[t.axis].progress;
        }, t);
      return { currentTime: e, cancel: i };
    }
    function B({ source: t, container: e, ...i }) {
      let { axis: s } = i;
      t && (e = t);
      let n = R.get(e);
      n || ((n = new Map()), R.set(e, n));
      let r = i.target ?? "self",
        a = n.get(r);
      a || ((a = {}), n.set(r, a));
      let o = s + (i.offset ?? []).join(",");
      return (
        a[o] ||
          (i.target && h(i.target)
            ? L(i.offset)
              ? (a[o] = new ViewTimeline({ subject: i.target, axis: s }))
              : (a[o] = I({ container: e, ...i }))
            : h()
            ? (a[o] = new ScrollTimeline({ source: e, axis: s }))
            : (a[o] = I({ container: e, ...i }))),
        a[o]
      );
    }
    function F(
      t,
      { axis: e = "y", container: i = document.scrollingElement, ...s } = {}
    ) {
      let n, r, o;
      if (!i) return a.noop;
      let u = { axis: e, container: i, ...s };
      return "function" == typeof t
        ? (function (t, e) {
            return 2 === t.length || (e && (e.target || e.offset))
              ? N((i) => {
                  t(i[e.axis].progress, i);
                }, e)
              : l(t, B(e));
          })(t, u)
        : ((n = B(u)),
          (r = u.target ? L(u.offset) : void 0),
          (o = u.target ? h(u.target) && !!r : h()),
          t.attachTimeline({
            timeline: o ? n : void 0,
            ...(r && o && { rangeStart: r.rangeStart, rangeEnd: r.rangeEnd }),
            observe: (t) => (
              t.pause(),
              l((e) => {
                t.time = t.iterationDuration * e;
              }, n)
            ),
          }));
    }
    var O = t.i(87775),
      $ = t.i(197);
    let W = () => ({
        scrollX: (0, s.motionValue)(0),
        scrollY: (0, s.motionValue)(0),
        scrollXProgress: (0, s.motionValue)(0),
        scrollYProgress: (0, s.motionValue)(0),
      }),
      z = (t) => !!t && !t.current;
    function _(t, i, s, n) {
      return {
        factory: (r) => {
          let a,
            o = () => {
              z(s) || z(n)
                ? e.microtask.read(o)
                : (a = F(r, {
                    ...i,
                    axis: t,
                    container: s?.current || void 0,
                    target: n?.current || void 0,
                  }));
            };
          return (
            e.microtask.read(o),
            () => {
              (0, e.cancelMicrotask)(o), a?.();
            }
          );
        },
        times: [0, 1],
        keyframes: [0, 1],
        ease: (t) => t,
        duration: 1,
      };
    }
    t.s(
      [
        "useScroll",
        0,
        function ({ container: t, target: s, ...a } = {}) {
          var o;
          let l = (0, O.useConstant)(W);
          (o = a.offset),
            !("u" < typeof window) &&
              (s
                ? (0, i.supportsViewTimeline)() && !!L(o)
                : (0, i.supportsScrollTimeline)()) &&
              ((l.scrollXProgress.accelerate = _("x", a, t, s)),
              (l.scrollYProgress.accelerate = _("y", a, t, s)));
          let h = (0, r.useRef)(null),
            u = (0, r.useRef)(!1),
            c = (0, r.useCallback)(
              () => (
                (h.current = F(
                  (t, { x: e, y: i }) => {
                    l.scrollX.set(e.current),
                      l.scrollXProgress.set(e.progress),
                      l.scrollY.set(i.current),
                      l.scrollYProgress.set(i.progress);
                  },
                  {
                    ...a,
                    container: t?.current || void 0,
                    target: s?.current || void 0,
                  }
                )),
                () => {
                  h.current?.();
                }
              ),
              [t, s, JSON.stringify(a.offset)]
            );
          return (
            (0, $.useIsomorphicLayoutEffect)(() => {
              if (((u.current = !1), !(z(t) || z(s)))) return c();
              u.current = !0;
            }, [c]),
            (0, r.useEffect)(() => {
              let i;
              if (!u.current) return;
              let r = () => {
                let e = z(t),
                  r = z(s);
                (0, n.invariant)(
                  !e,
                  "Container ref is defined but not hydrated",
                  "use-scroll-ref"
                ),
                  (0, n.invariant)(
                    !r,
                    "Target ref is defined but not hydrated",
                    "use-scroll-ref"
                  ),
                  e || r || (i = c());
              };
              return (
                e.microtask.read(r),
                () => {
                  (0, e.cancelMicrotask)(r), i?.();
                }
              );
            }, [c]),
            l
          );
        },
      ],
      97679
    );
  },
  10007,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(50245);
    t.s([
      "default",
      0,
      function ({
        children: t,
        href: s,
        variant: n = "gold",
        className: r = "",
        onClick: a,
      }) {
        let o = (0, e.jsxs)(e.Fragment, {
            children: [
              (0, e.jsx)("span", {
                className: "relative z-10 flex items-center gap-2",
                children: t,
              }),
              (0, e.jsx)("span", {
                className:
                  "absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full",
              }),
            ],
          }),
          l = `group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] transition-all duration-300 select-none ${
            {
              gold: "bg-gradient-to-r from-gold-soft via-gold to-gold-deep text-[#1a1200] shadow-[0_0_30px_rgba(246,197,68,0.4)] hover:shadow-[0_0_55px_rgba(246,197,68,0.7)]",
              green:
                "bg-gradient-to-r from-green-glow via-green to-green-deep text-[#021008] shadow-[0_0_30px_rgba(24,224,122,0.4)] hover:shadow-[0_0_55px_rgba(24,224,122,0.7)]",
              ghost: "glass text-paper hover:border-white/30 hover:bg-white/10",
            }[n]
          } ${r}`;
        return s
          ? (0, e.jsx)(i.motion.a, {
              href: s,
              target: s.startsWith("http") ? "_blank" : void 0,
              rel: s.startsWith("http") ? "noopener noreferrer" : void 0,
              className: l,
              whileHover: { scale: 1.05 },
              whileTap: { scale: 0.96 },
              children: o,
            })
          : (0, e.jsx)(i.motion.button, {
              onClick: a,
              className: l,
              whileHover: { scale: 1.05 },
              whileTap: { scale: 0.96 },
              children: o,
            });
      },
    ]);
  },
  84834,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(50245),
      s = t.i(97679),
      n = t.i(73576),
      r = t.i(10007);
    function a({ className: t = "" }) {
      return (0, e.jsxs)("span", {
        className: `inline-flex items-center gap-2.5 rounded-full border border-green/30 bg-black/50 px-4 py-2 ${t}`,
        children: [
          (0, e.jsxs)("span", {
            className: "relative flex h-2 w-2",
            children: [
              (0, e.jsx)("span", {
                className:
                  "absolute inline-flex h-full w-full animate-ping rounded-full bg-green/60",
              }),
              (0, e.jsx)("span", {
                className:
                  "relative inline-flex h-2 w-2 rounded-full bg-green shadow-[0_0_10px_#18e07a]",
              }),
            ],
          }),
          (0, e.jsx)("span", {
            className:
              "text-[11px] font-bold uppercase tracking-[0.25em] text-green",
            children: "Live",
          }),
          (0, e.jsx)("span", {
            className:
              "font-display text-sm tracking-wider text-gold-soft tabular-nums",
            children: "26'",
          }),
        ],
      });
    }
    t.s(
      [
        "default",
        0,
        function () {
          var t, o;
          let { scrollY: l } = (0, s.useScroll)(),
            [h, u] = (0, n.useState)(!1);
          return (
            (t = "change"),
            (o = (t) => {
              u(t > 60);
            }),
            (0, n.useInsertionEffect)(() => l.on(t, o), [l, t, o]),
            (0, e.jsx)(i.motion.header, {
              initial: { y: -80, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              transition: {
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.2,
              },
              className: `fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
                h
                  ? "border-b border-white/10 bg-ink/90"
                  : "border-b border-transparent"
              }`,
              children: (0, e.jsxs)("div", {
                className:
                  "mx-auto flex max-w-7xl items-center justify-between px-6 py-4",
                children: [
                  (0, e.jsxs)("div", {
                    className: "flex items-center gap-4",
                    children: [
                      (0, e.jsx)("a", {
                        href: "#",
                        className:
                          "font-display text-2xl tracking-wide shimmer-text",
                        children: "$WORLDCUP",
                      }),
                      (0, e.jsx)("div", {
                        className: "hidden lg:block",
                        children: (0, e.jsx)(a, {}),
                      }),
                    ],
                  }),
                  (0, e.jsxs)("nav", {
                    className:
                      "hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-white/55 md:flex",
                    children: [
                      (0, e.jsx)("a", {
                        href: "#wave",
                        className: "transition-colors hover:text-gold",
                        children: "The Moment",
                      }),
                      (0, e.jsx)("a", {
                        href: "#token",
                        className: "transition-colors hover:text-gold",
                        children: "Token",
                      }),
                      (0, e.jsx)("a", {
                        href: "https://x.com/worldcupethcoin",
                        className: "transition-colors hover:text-gold",
                        children: "X",
                      }),
                      (0, e.jsx)("a", {
                        href: "https://t.me/worldcupcoin_Portal",
                        className: "transition-colors hover:text-gold",
                        children: "Telegram",
                      }),
                    ],
                  }),
                  (0, e.jsx)(r.default, {
                    href: "https://app.uniswap.org/swap?chain=mainnet&inputCurrency=NATIVE&outputCurrency=0xComingSoon",
                    variant: "gold",
                    className: "!px-6 !py-2.5 !text-xs",
                    children: "Buy $WORLDCUP",
                  }),
                ],
              }),
            })
          );
        },
      ],
      84834
    );
  },
  11818,
  (t) => {
    "use strict";
    t.i(90954);
    var e = t.i(76350),
      i = t.i(73576),
      s = t.i(20575),
      n = t.i(87775),
      r = t.i(197),
      a = t.i(53821),
      o = t.i(61427),
      l = i,
      h = t.i(64896);
    function u(t, e) {
      if ("function" == typeof t) return t(e);
      null != t && (t.current = e);
    }
    class c extends l.Component {
      getSnapshotBeforeUpdate(t) {
        let e = this.props.childRef.current;
        if (
          (0, o.isHTMLElement)(e) &&
          t.isPresent &&
          !this.props.isPresent &&
          !1 !== this.props.pop
        ) {
          let t = e.offsetParent,
            i = ((0, o.isHTMLElement)(t) && t.offsetWidth) || 0,
            s = ((0, o.isHTMLElement)(t) && t.offsetHeight) || 0,
            n = getComputedStyle(e),
            r = this.props.sizeRef.current;
          (r.height = parseFloat(n.height)),
            (r.width = parseFloat(n.width)),
            (r.top = e.offsetTop),
            (r.left = e.offsetLeft),
            (r.right = i - r.width - r.left),
            (r.bottom = s - r.height - r.top),
            (r.direction = n.direction);
        }
        return null;
      }
      componentDidUpdate() {}
      render() {
        return this.props.children;
      }
    }
    function d({
      children: t,
      isPresent: s,
      anchorX: n,
      anchorY: r,
      root: a,
      pop: o,
    }) {
      let p = (0, l.useId)(),
        m = (0, l.useRef)(null),
        f = (0, l.useRef)({
          width: 0,
          height: 0,
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          direction: "ltr",
        }),
        { nonce: g } = (0, l.useContext)(h.MotionConfigContext),
        x = (function (...t) {
          return i.useCallback(
            (function (...t) {
              return (e) => {
                let i = !1,
                  s = t.map((t) => {
                    let s = u(t, e);
                    return i || "function" != typeof s || (i = !0), s;
                  });
                if (i)
                  return () => {
                    for (let e = 0; e < s.length; e++) {
                      let i = s[e];
                      "function" == typeof i ? i() : u(t[e], null);
                    }
                  };
              };
            })(...t),
            t
          );
        })(m, t.props?.ref ?? t?.ref);
      return (
        (0, l.useInsertionEffect)(() => {
          let {
            width: t,
            height: e,
            top: i,
            left: l,
            right: h,
            bottom: u,
            direction: c,
          } = f.current;
          if (s || !1 === o || !m.current || !t || !e) return;
          let d = "rtl" === c,
            x =
              "left" === n
                ? d
                  ? `right: ${h}`
                  : `left: ${l}`
                : d
                ? `left: ${l}`
                : `right: ${h}`,
            y = "bottom" === r ? `bottom: ${u}` : `top: ${i}`;
          m.current.dataset.motionPopId = p;
          let v = document.createElement("style");
          g && (v.nonce = g);
          let b = a ?? document.head;
          return (
            b.appendChild(v),
            v.sheet &&
              v.sheet.insertRule(`
          [data-motion-pop-id="${p}"] {
            position: absolute !important;
            width: ${t}px !important;
            height: ${e}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `),
            () => {
              m.current?.removeAttribute("data-motion-pop-id"),
                b.contains(v) && b.removeChild(v);
            }
          );
        }, [s]),
        (0, e.jsx)(c, {
          isPresent: s,
          childRef: m,
          sizeRef: f,
          pop: o,
          children: !1 === o ? t : l.cloneElement(t, { ref: x }),
        })
      );
    }
    let p = ({
      children: t,
      initial: s,
      isPresent: r,
      onExitComplete: o,
      custom: l,
      presenceAffectsLayout: h,
      mode: u,
      anchorX: c,
      anchorY: p,
      root: f,
    }) => {
      let g = (0, n.useConstant)(m),
        x = (0, i.useId)(),
        y = !0,
        v = (0, i.useMemo)(
          () => (
            (y = !1),
            {
              id: x,
              initial: s,
              isPresent: r,
              custom: l,
              onExitComplete: (t) => {
                for (let e of (g.set(t, !0), g.values())) if (!e) return;
                o && o();
              },
              register: (t) => (g.set(t, !1), () => g.delete(t)),
            }
          ),
          [r, g, o]
        );
      return (
        h && y && (v = { ...v }),
        (0, i.useMemo)(() => {
          g.forEach((t, e) => g.set(e, !1));
        }, [r]),
        i.useEffect(() => {
          r || g.size || !o || o();
        }, [r]),
        (t = (0, e.jsx)(d, {
          pop: "popLayout" === u,
          isPresent: r,
          anchorX: c,
          anchorY: p,
          root: f,
          children: t,
        })),
        (0, e.jsx)(a.PresenceContext.Provider, { value: v, children: t })
      );
    };
    function m() {
      return new Map();
    }
    var f = t.i(30385);
    let g = (t) => t.key || "";
    function x(t) {
      let e = [];
      return (
        i.Children.forEach(t, (t) => {
          (0, i.isValidElement)(t) && e.push(t);
        }),
        e
      );
    }
    t.s(
      [
        "AnimatePresence",
        0,
        ({
          children: t,
          custom: a,
          initial: o = !0,
          onExitComplete: l,
          presenceAffectsLayout: h = !0,
          mode: u = "sync",
          propagate: c = !1,
          anchorX: d = "left",
          anchorY: m = "top",
          root: y,
        }) => {
          let [v, b] = (0, f.usePresence)(c),
            w = (0, i.useMemo)(() => x(t), [t]),
            j = c && !v ? [] : w.map(g),
            T = (0, i.useRef)(!0),
            k = (0, i.useRef)(w),
            S = (0, n.useConstant)(() => new Map()),
            P = (0, i.useRef)(new Set()),
            [A, E] = (0, i.useState)(w),
            [M, C] = (0, i.useState)(w);
          (0, r.useIsomorphicLayoutEffect)(() => {
            (T.current = !1), (k.current = w);
            for (let t = 0; t < M.length; t++) {
              let e = g(M[t]);
              j.includes(e)
                ? (S.delete(e), P.current.delete(e))
                : !0 !== S.get(e) && S.set(e, !1);
            }
          }, [M, j.length, j.join("-")]);
          let N = [];
          if (w !== A) {
            let t = [...w];
            for (let e = 0; e < M.length; e++) {
              let i = M[e],
                s = g(i);
              j.includes(s) || (t.splice(e, 0, i), N.push(i));
            }
            return "wait" === u && N.length && (t = N), C(x(t)), E(w), null;
          }
          let { forceRender: V } = (0, i.useContext)(s.LayoutGroupContext);
          return (0, e.jsx)(e.Fragment, {
            children: M.map((t) => {
              let i = g(t),
                s = (!c || !!v) && (w === M || j.includes(i));
              return (0, e.jsx)(
                p,
                {
                  isPresent: s,
                  initial: (!T.current || !!o) && void 0,
                  custom: a,
                  presenceAffectsLayout: h,
                  mode: u,
                  root: y,
                  onExitComplete: s
                    ? void 0
                    : () => {
                        if (P.current.has(i) || !S.has(i)) return;
                        P.current.add(i), S.set(i, !0);
                        let t = !0;
                        S.forEach((e) => {
                          e || (t = !1);
                        }),
                          t && (V?.(), C(k.current), c && b?.(), l && l());
                      },
                  anchorX: d,
                  anchorY: m,
                  children: t,
                },
                i
              );
            }),
          });
        },
      ],
      11818
    );
  },
  48172,
  (t) => {
    "use strict";
    var e = t.i(62667),
      i = t.i(87775),
      s = t.i(7953),
      n = t.i(197),
      r = t.i(64355),
      a = t.i(73576),
      o = t.i(64896);
    function l(t, e) {
      let l = (function (t) {
          let e = (0, i.useConstant)(() => (0, r.motionValue)(t)),
            { isStatic: s } = (0, a.useContext)(o.MotionConfigContext);
          if (s) {
            let [, i] = (0, a.useState)(t);
            (0, a.useEffect)(() => e.on("change", i), []);
          }
          return e;
        })(e()),
        h = () => l.set(e());
      return (
        h(),
        (0, n.useIsomorphicLayoutEffect)(() => {
          let e = () => s.frame.preRender(h, !1, !0),
            i = t.map((t) => t.on("change", e));
          return () => {
            i.forEach((t) => t()), (0, s.cancelFrame)(h);
          };
        }),
        l
      );
    }
    function h(t, e) {
      let s = (0, i.useConstant)(() => []);
      return l(t, () => {
        s.length = 0;
        let i = t.length;
        for (let e = 0; e < i; e++) s[e] = t[e].get();
        return e(s);
      });
    }
    t.s(
      [
        "useTransform",
        0,
        function t(s, n, a, o) {
          if ("function" == typeof s) {
            let t;
            return (
              (r.collectMotionValues.current = []),
              s(),
              (t = l(r.collectMotionValues.current, s)),
              (r.collectMotionValues.current = void 0),
              t
            );
          }
          if (void 0 !== a && !Array.isArray(a) && "function" != typeof n) {
            var u = s,
              c = n,
              d = a,
              p = o;
            let e = (0, i.useConstant)(() => Object.keys(d)),
              r = (0, i.useConstant)(() => ({}));
            for (let i of e) r[i] = t(u, c, d[i], p);
            return r;
          }
          let m =
              "function" == typeof n
                ? n
                : (function (...t) {
                    let i = !Array.isArray(t[0]),
                      s = i ? 0 : -1,
                      n = t[0 + s],
                      r = t[1 + s],
                      a = t[2 + s],
                      o = t[3 + s],
                      l = (0, e.interpolate)(r, a, o);
                    return i ? l(n) : l;
                  })(n, a, o),
            f = Array.isArray(s) ? h(s, m) : h([s], ([t]) => m(t)),
            g = Array.isArray(s) ? void 0 : s.accelerate;
          return (
            g &&
              !g.isTransformed &&
              "function" != typeof n &&
              Array.isArray(a) &&
              o?.clamp !== !1 &&
              (f.accelerate = {
                ...g,
                times: n,
                keyframes: a,
                isTransformed: !0,
                ...(o?.ease ? { ease: o.ease } : {}),
              }),
            f
          );
        },
      ],
      48172
    );
  },
  75750,
  20820,
  (t) => {
    "use strict";
    var e = t.i(73576),
      i = {
        color: void 0,
        size: void 0,
        className: void 0,
        style: void 0,
        attr: void 0,
      },
      s = e.default.createContext && e.default.createContext(i),
      n = ["attr", "size", "title"];
    function r() {
      return (r = Object.assign.bind()).apply(null, arguments);
    }
    function a(t, e) {
      var i = Object.keys(t);
      if (Object.getOwnPropertySymbols) {
        var s = Object.getOwnPropertySymbols(t);
        e &&
          (s = s.filter(function (e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable;
          })),
          i.push.apply(i, s);
      }
      return i;
    }
    function o(t) {
      for (var e = 1; e < arguments.length; e++) {
        var i = null != arguments[e] ? arguments[e] : {};
        e % 2
          ? a(Object(i), !0).forEach(function (e) {
              var s, n, r;
              (s = t),
                (n = e),
                (r = i[e]),
                (n = (function (t) {
                  var e = (function (t, e) {
                    if ("object" != typeof t || !t) return t;
                    var i = t[Symbol.toPrimitive];
                    if (void 0 !== i) {
                      var s = i.call(t, e || "default");
                      if ("object" != typeof s) return s;
                      throw TypeError(
                        "@@toPrimitive must return a primitive value."
                      );
                    }
                    return ("string" === e ? String : Number)(t);
                  })(t, "string");
                  return "symbol" == typeof e ? e : e + "";
                })(n)) in s
                  ? Object.defineProperty(s, n, {
                      value: r,
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                    })
                  : (s[n] = r);
            })
          : Object.getOwnPropertyDescriptors
          ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(i))
          : a(Object(i)).forEach(function (e) {
              Object.defineProperty(
                t,
                e,
                Object.getOwnPropertyDescriptor(i, e)
              );
            });
      }
      return t;
    }
    function l(t) {
      return (i) =>
        e.default.createElement(
          h,
          r({ attr: o({}, t.attr) }, i),
          (function t(i) {
            return (
              i &&
              i.map((i, s) =>
                e.default.createElement(
                  i.tag,
                  o({ key: s }, i.attr),
                  t(i.child)
                )
              )
            );
          })(t.child)
        );
    }
    function h(t) {
      var a = (i) => {
        var s,
          { attr: a, size: l, title: h } = t,
          u = (function (t, e) {
            if (null == t) return {};
            var i,
              s,
              n = (function (t, e) {
                if (null == t) return {};
                var i = {};
                for (var s in t)
                  if ({}.hasOwnProperty.call(t, s)) {
                    if (-1 !== e.indexOf(s)) continue;
                    i[s] = t[s];
                  }
                return i;
              })(t, e);
            if (Object.getOwnPropertySymbols) {
              var r = Object.getOwnPropertySymbols(t);
              for (s = 0; s < r.length; s++)
                (i = r[s]),
                  -1 === e.indexOf(i) &&
                    {}.propertyIsEnumerable.call(t, i) &&
                    (n[i] = t[i]);
            }
            return n;
          })(t, n),
          c = l || i.size || "1em";
        return (
          i.className && (s = i.className),
          t.className && (s = (s ? s + " " : "") + t.className),
          e.default.createElement(
            "svg",
            r(
              {
                stroke: "currentColor",
                fill: "currentColor",
                strokeWidth: "0",
              },
              i.attr,
              a,
              u,
              {
                className: s,
                style: o(o({ color: t.color || i.color }, i.style), t.style),
                height: c,
                width: c,
                xmlns: "http://www.w3.org/2000/svg",
              }
            ),
            h && e.default.createElement("title", null, h),
            t.children
          )
        );
      };
      return void 0 !== s
        ? e.default.createElement(s.Consumer, null, (t) => a(t))
        : a(i);
    }
    t.s(["GenIcon", 0, l], 20820),
      t.s(
        [
          "FaCheck",
          0,
          function (t) {
            return l({
              tag: "svg",
              attr: { viewBox: "0 0 448 512" },
              child: [
                {
                  tag: "path",
                  attr: {
                    d: "M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z",
                  },
                  child: [],
                },
              ],
            })(t);
          },
          "FaCoins",
          0,
          function (t) {
            return l({
              tag: "svg",
              attr: { viewBox: "0 0 512 512" },
              child: [
                {
                  tag: "path",
                  attr: {
                    d: "M512 80c0 18-14.3 34.6-38.4 48c-29.1 16.1-72.5 27.5-122.3 30.9c-3.7-1.8-7.4-3.5-11.3-5C300.6 137.4 248.2 128 192 128c-8.3 0-16.4 .2-24.5 .6l-1.1-.6C142.3 114.6 128 98 128 80c0-44.2 86-80 192-80S512 35.8 512 80zM160.7 161.1c10.2-.7 20.7-1.1 31.3-1.1c62.2 0 117.4 12.3 152.5 31.4C369.3 204.9 384 221.7 384 240c0 4-.7 7.9-2.1 11.7c-4.6 13.2-17 25.3-35 35.5c0 0 0 0 0 0c-.1 .1-.3 .1-.4 .2c0 0 0 0 0 0s0 0 0 0c-.3 .2-.6 .3-.9 .5c-35 19.4-90.8 32-153.6 32c-59.6 0-112.9-11.3-148.2-29.1c-1.9-.9-3.7-1.9-5.5-2.9C14.3 274.6 0 258 0 240c0-34.8 53.4-64.5 128-75.4c10.5-1.5 21.4-2.7 32.7-3.5zM416 240c0-21.9-10.6-39.9-24.1-53.4c28.3-4.4 54.2-11.4 76.2-20.5c16.3-6.8 31.5-15.2 43.9-25.5l0 35.4c0 19.3-16.5 37.1-43.8 50.9c-14.6 7.4-32.4 13.7-52.4 18.5c.1-1.8 .2-3.5 .2-5.3zm-32 96c0 18-14.3 34.6-38.4 48c-1.8 1-3.6 1.9-5.5 2.9C304.9 404.7 251.6 416 192 416c-62.8 0-118.6-12.6-153.6-32C14.3 370.6 0 354 0 336l0-35.4c12.5 10.3 27.6 18.7 43.9 25.5C83.4 342.6 135.8 352 192 352s108.6-9.4 148.1-25.9c7.8-3.2 15.3-6.9 22.4-10.9c6.1-3.4 11.8-7.2 17.2-11.2c1.5-1.1 2.9-2.3 4.3-3.4l0 3.4 0 5.7 0 26.3zm32 0l0-32 0-25.9c19-4.2 36.5-9.5 52.1-16c16.3-6.8 31.5-15.2 43.9-25.5l0 35.4c0 10.5-5 21-14.9 30.9c-16.3 16.3-45 29.7-81.3 38.4c.1-1.7 .2-3.5 .2-5.3zM192 448c56.2 0 108.6-9.4 148.1-25.9c16.3-6.8 31.5-15.2 43.9-25.5l0 35.4c0 44.2-86 80-192 80S0 476.2 0 432l0-35.4c12.5 10.3 27.6 18.7 43.9 25.5C83.4 438.6 135.8 448 192 448z",
                  },
                  child: [],
                },
              ],
            })(t);
          },
          "FaFire",
          0,
          function (t) {
            return l({
              tag: "svg",
              attr: { viewBox: "0 0 448 512" },
              child: [
                {
                  tag: "path",
                  attr: {
                    d: "M159.3 5.4c7.8-7.3 19.9-7.2 27.7 .1c27.6 25.9 53.5 53.8 77.7 84c11-14.4 23.5-30.1 37-42.9c7.9-7.4 20.1-7.4 28 .1c34.6 33 63.9 76.6 84.5 118c20.3 40.8 33.8 82.5 33.8 111.9C448 404.2 348.2 512 224 512C98.4 512 0 404.1 0 276.5c0-38.4 17.8-85.3 45.4-131.7C73.3 97.7 112.7 48.6 159.3 5.4zM225.7 416c25.3 0 47.7-7 68.8-21c42.1-29.4 53.4-88.2 28.1-134.4c-4.5-9-16-9.6-22.5-2l-25.2 29.3c-6.6 7.6-18.5 7.4-24.7-.5c-16.5-21-46-58.5-62.8-79.8c-6.3-8-18.3-8.1-24.7-.1c-33.8 42.5-50.8 69.3-50.8 99.4C112 375.4 162.6 416 225.7 416z",
                  },
                  child: [],
                },
              ],
            })(t);
          },
          "FaFutbol",
          0,
          function (t) {
            return l({
              tag: "svg",
              attr: { viewBox: "0 0 512 512" },
              child: [
                {
                  tag: "path",
                  attr: {
                    d: "M417.3 360.1l-71.6-4.8c-5.2-.3-10.3 1.1-14.5 4.2s-7.2 7.4-8.4 12.5l-17.6 69.6C289.5 445.8 273 448 256 448s-33.5-2.2-49.2-6.4L189.2 372c-1.3-5-4.3-9.4-8.4-12.5s-9.3-4.5-14.5-4.2l-71.6 4.8c-17.6-27.2-28.5-59.2-30.4-93.6L125 228.3c4.4-2.8 7.6-7 9.2-11.9s1.4-10.2-.5-15l-26.7-66.6C128 109.2 155.3 89 186.7 76.9l55.2 46c4 3.3 9 5.1 14.1 5.1s10.2-1.8 14.1-5.1l55.2-46c31.3 12.1 58.7 32.3 79.6 57.9l-26.7 66.6c-1.9 4.8-2.1 10.1-.5 15s4.9 9.1 9.2 11.9l60.7 38.2c-1.9 34.4-12.8 66.4-30.4 93.6zM256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm14.1-325.7c-8.4-6.1-19.8-6.1-28.2 0L194 221c-8.4 6.1-11.9 16.9-8.7 26.8l18.3 56.3c3.2 9.9 12.4 16.6 22.8 16.6l59.2 0c10.4 0 19.6-6.7 22.8-16.6l18.3-56.3c3.2-9.9-.3-20.7-8.7-26.8l-47.9-34.8z",
                  },
                  child: [],
                },
              ],
            })(t);
          },
          "FaGlobe",
          0,
          function (t) {
            return l({
              tag: "svg",
              attr: { viewBox: "0 0 512 512" },
              child: [
                {
                  tag: "path",
                  attr: {
                    d: "M352 256c0 22.2-1.2 43.6-3.3 64l-185.3 0c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64l185.3 0c2.2 20.4 3.3 41.8 3.3 64zm28.8-64l123.1 0c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64l-123.1 0c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32l-116.7 0c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0l-176.6 0c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0L18.6 160C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192l123.1 0c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64L8.1 320C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6l176.6 0c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352l116.7 0zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6l116.7 0z",
                  },
                  child: [],
                },
              ],
            })(t);
          },
          "FaMusic",
          0,
          function (t) {
            return l({
              tag: "svg",
              attr: { viewBox: "0 0 512 512" },
              child: [
                {
                  tag: "path",
                  attr: {
                    d: "M499.1 6.3c8.1 6 12.9 15.6 12.9 25.7l0 72 0 264c0 44.2-43 80-96 80s-96-35.8-96-80s43-80 96-80c11.2 0 22 1.6 32 4.6L448 147 192 223.8 192 432c0 44.2-43 80-96 80s-96-35.8-96-80s43-80 96-80c11.2 0 22 1.6 32 4.6L128 200l0-72c0-14.1 9.3-26.6 22.8-30.7l320-96c9.7-2.9 20.2-1.1 28.3 5z",
                  },
                  child: [],
                },
              ],
            })(t);
          },
          "FaPlay",
          0,
          function (t) {
            return l({
              tag: "svg",
              attr: { viewBox: "0 0 384 512" },
              child: [
                {
                  tag: "path",
                  attr: {
                    d: "M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z",
                  },
                  child: [],
                },
              ],
            })(t);
          },
          "FaRegCopy",
          0,
          function (t) {
            return l({
              tag: "svg",
              attr: { viewBox: "0 0 448 512" },
              child: [
                {
                  tag: "path",
                  attr: {
                    d: "M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l140.1 0L400 115.9 400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-204.1c0-12.7-5.1-24.9-14.1-33.9L366.1 14.1c-9-9-21.2-14.1-33.9-14.1L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-32-48 0 0 32c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l32 0 0-48-32 0z",
                  },
                  child: [],
                },
              ],
            })(t);
          },
          "FaRocket",
          0,
          function (t) {
            return l({
              tag: "svg",
              attr: { viewBox: "0 0 512 512" },
              child: [
                {
                  tag: "path",
                  attr: {
                    d: "M156.6 384.9L125.7 354c-8.5-8.5-11.5-20.8-7.7-32.2c3-8.9 7-20.5 11.8-33.8L24 288c-8.6 0-16.6-4.6-20.9-12.1s-4.2-16.7 .2-24.1l52.5-88.5c13-21.9 36.5-35.3 61.9-35.3l82.3 0c2.4-4 4.8-7.7 7.2-11.3C289.1-4.1 411.1-8.1 483.9 5.3c11.6 2.1 20.6 11.2 22.8 22.8c13.4 72.9 9.3 194.8-111.4 276.7c-3.5 2.4-7.3 4.8-11.3 7.2l0 82.3c0 25.4-13.4 49-35.3 61.9l-88.5 52.5c-7.4 4.4-16.6 4.5-24.1 .2s-12.1-12.2-12.1-20.9l0-107.2c-14.1 4.9-26.4 8.9-35.7 11.9c-11.2 3.6-23.4 .5-31.8-7.8zM384 168a40 40 0 1 0 0-80 40 40 0 1 0 0 80z",
                  },
                  child: [],
                },
              ],
            })(t);
          },
          "FaVolumeHigh",
          0,
          function (t) {
            return l({
              tag: "svg",
              attr: { viewBox: "0 0 640 512" },
              child: [
                {
                  tag: "path",
                  attr: {
                    d: "M533.6 32.5C598.5 85.2 640 165.8 640 256s-41.5 170.7-106.4 223.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C557.5 398.2 592 331.2 592 256s-34.5-142.2-88.7-186.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM473.1 107c43.2 35.2 70.9 88.9 70.9 149s-27.7 113.8-70.9 149c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C475.3 341.3 496 301.1 496 256s-20.7-85.3-53.2-111.8c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zm-60.5 74.5C434.1 199.1 448 225.9 448 256s-13.9 56.9-35.4 74.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C393.1 284.4 400 271 400 256s-6.9-28.4-17.7-37.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM301.1 34.8C312.6 40 320 51.4 320 64l0 384c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352 64 352c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l67.8 0L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3z",
                  },
                  child: [],
                },
              ],
            })(t);
          },
          "FaVolumeXmark",
          0,
          function (t) {
            return l({
              tag: "svg",
              attr: { viewBox: "0 0 576 512" },
              child: [
                {
                  tag: "path",
                  attr: {
                    d: "M301.1 34.8C312.6 40 320 51.4 320 64l0 384c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352 64 352c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l67.8 0L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3zM425 167l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0z",
                  },
                  child: [],
                },
              ],
            })(t);
          },
        ],
        75750
      );
  },
  864,
  (t) => {
    "use strict";
    var e = t.i(76350);
    t.s([
      "default",
      0,
      function ({ className: t = "", spin: i = !1 }) {
        return (0, e.jsxs)("svg", {
          viewBox: "0 0 100 100",
          className: `${t} ${i ? "animate-spin [animation-duration:16s]" : ""}`,
          "aria-hidden": !0,
          children: [
            (0, e.jsx)("defs", {
              children: (0, e.jsxs)("radialGradient", {
                id: "ballSheen",
                cx: "38%",
                cy: "32%",
                r: "75%",
                children: [
                  (0, e.jsx)("stop", { offset: "0%", stopColor: "#ffffff" }),
                  (0, e.jsx)("stop", { offset: "60%", stopColor: "#e9f3ec" }),
                  (0, e.jsx)("stop", { offset: "100%", stopColor: "#a9b8b0" }),
                ],
              }),
            }),
            (0, e.jsx)("circle", {
              cx: "50",
              cy: "50",
              r: "48",
              fill: "url(#ballSheen)",
              stroke: "#0b0f0d",
              strokeWidth: "1.5",
            }),
            [
              [50, 38, 50, 17],
              [61.41, 46.29, 81.38, 39.8],
              [57.05, 59.71, 69.39, 76.7],
              [42.95, 59.71, 30.61, 76.7],
              [38.59, 46.29, 18.62, 39.8],
            ].map((t, i) =>
              (0, e.jsx)(
                "line",
                {
                  x1: t[0],
                  y1: t[1],
                  x2: t[2],
                  y2: t[3],
                  stroke: "#0b0f0d",
                  strokeWidth: "2",
                },
                i
              )
            ),
            (0, e.jsx)("polygon", {
              points: "50,38 61.41,46.29 57.05,59.71 42.95,59.71 38.59,46.29",
              fill: "#0b0f0d",
            }),
            [
              { x: 50, y: 17 },
              { x: 81.38, y: 39.8 },
              { x: 69.39, y: 76.7 },
              { x: 30.61, y: 76.7 },
              { x: 18.62, y: 39.8 },
            ].map((t, i) => {
              let s, n;
              return (0, e.jsx)(
                "polygon",
                {
                  points:
                    ((s = t.x),
                    (n = t.y),
                    [
                      [0, -8],
                      [7.61, -2.47],
                      [4.7, 6.47],
                      [-4.7, 6.47],
                      [-7.61, -2.47],
                    ]
                      .map(
                        ([t, e]) =>
                          `${(s + t).toFixed(2)},${(n + e).toFixed(2)}`
                      )
                      .join(" ")),
                  fill: "#0b0f0d",
                },
                i
              );
            }),
          ],
        });
      },
    ]);
  },
  83029,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(864);
    function s(t, e) {
      let i = 43758.5453 * Math.sin((t + 1) * 12.9898 + 78.233 * e);
      return i - Math.floor(i);
    }
    t.s([
      "default",
      0,
      function ({ count: t = 22 }) {
        let n = Array.from({ length: t }, (t, e) => {
          let i = 8 + 20 * s(e, 3),
            n = e % 4 == 0 ? "ball" : "spark",
            r = ("ball" === n ? i : 0.4 * i).toFixed(2);
          return {
            left: (100 * s(e, 1)).toFixed(3),
            top: (100 * s(e, 2)).toFixed(3),
            dim: r,
            delay: (9 * s(e, 4)).toFixed(2),
            duration: (7 + 9 * s(e, 5)).toFixed(2),
            kind: n,
          };
        });
        return (0, e.jsx)("div", {
          "aria-hidden": !0,
          className: "pointer-events-none absolute inset-0 overflow-hidden",
          children: n.map((t, s) =>
            (0, e.jsx)(
              "span",
              {
                className: "animate-float-up absolute block",
                style: {
                  left: `${t.left}%`,
                  top: `${t.top}%`,
                  width: `${t.dim}px`,
                  height: `${t.dim}px`,
                  animationDelay: `${t.delay}s`,
                  animationDuration: `${t.duration}s`,
                },
                children:
                  "ball" === t.kind
                    ? (0, e.jsx)(i.default, {
                        className:
                          "h-full w-full opacity-25 drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]",
                      })
                    : (0, e.jsx)("span", {
                        className:
                          "block h-full w-full rounded-full bg-gold opacity-40 shadow-[0_0_12px_rgba(246,197,68,0.7)]",
                      }),
              },
              s
            )
          ),
        });
      },
    ]);
  },
  72801,
  78416,
  (t) => {
    "use strict";
    var e = t.i(76350);
    t.s(
      [
        "default",
        0,
        function ({ intensity: t = 1 }) {
          return (0, e.jsxs)("div", {
            "aria-hidden": !0,
            className: "pointer-events-none absolute inset-0 overflow-hidden",
            children: [
              (0, e.jsx)("div", {
                className:
                  "absolute -top-40 left-1/4 h-[60vh] w-[60vh] rounded-full blur-[120px]",
                style: {
                  background:
                    "radial-gradient(circle, rgba(24,224,122,0.22), transparent 70%)",
                  opacity: 0.7 * t,
                },
              }),
              (0, e.jsx)("div", {
                className:
                  "absolute -top-32 right-1/4 h-[55vh] w-[55vh] rounded-full blur-[120px]",
                style: {
                  background:
                    "radial-gradient(circle, rgba(246,197,68,0.22), transparent 70%)",
                  opacity: 0.7 * t,
                },
              }),
              (0, e.jsx)("div", {
                className:
                  "absolute -top-1/2 left-0 h-[200%] w-[35%] animate-flicker",
                style: {
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.10), transparent 70%)",
                  clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0% 100%)",
                  opacity: 0.5 * t,
                  animation: "light-sweep 14s ease-in-out infinite",
                },
              }),
              (0, e.jsx)("div", {
                className: "absolute -top-1/2 right-0 h-[200%] w-[35%]",
                style: {
                  background:
                    "linear-gradient(180deg, rgba(246,197,68,0.10), transparent 70%)",
                  clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0% 100%)",
                  opacity: 0.45 * t,
                  animation: "light-sweep 18s ease-in-out infinite reverse",
                },
              }),
              (0, e.jsx)("div", {
                className: "absolute bottom-0 left-0 right-0 h-1/3",
                style: {
                  background:
                    "linear-gradient(0deg, rgba(10,127,71,0.18), transparent)",
                },
              }),
            ],
          });
        },
      ],
      72801
    ),
      t.s(
        [
          "default",
          0,
          function ({ className: t = "", opacity: i = 0.14 }) {
            let s = `rgba(255,255,255,${i})`;
            return (0, e.jsxs)("svg", {
              viewBox: "0 0 1000 640",
              preserveAspectRatio: "xMidYMid meet",
              className: t,
              "aria-hidden": !0,
              fill: "none",
              stroke: s,
              strokeWidth: 2,
              children: [
                (0, e.jsx)("rect", {
                  x: "20",
                  y: "20",
                  width: "960",
                  height: "600",
                  rx: "4",
                }),
                (0, e.jsx)("line", {
                  x1: "500",
                  y1: "20",
                  x2: "500",
                  y2: "620",
                }),
                (0, e.jsx)("circle", { cx: "500", cy: "320", r: "92" }),
                (0, e.jsx)("circle", { cx: "500", cy: "320", r: "4", fill: s }),
                (0, e.jsx)("rect", {
                  x: "20",
                  y: "170",
                  width: "150",
                  height: "300",
                }),
                (0, e.jsx)("rect", {
                  x: "20",
                  y: "240",
                  width: "60",
                  height: "160",
                }),
                (0, e.jsx)("path", { d: "M170 250 A 70 70 0 0 1 170 390" }),
                (0, e.jsx)("circle", {
                  cx: "120",
                  cy: "320",
                  r: "3.5",
                  fill: s,
                }),
                (0, e.jsx)("rect", {
                  x: "830",
                  y: "170",
                  width: "150",
                  height: "300",
                }),
                (0, e.jsx)("rect", {
                  x: "920",
                  y: "240",
                  width: "60",
                  height: "160",
                }),
                (0, e.jsx)("path", { d: "M830 250 A 70 70 0 0 0 830 390" }),
                (0, e.jsx)("circle", {
                  cx: "880",
                  cy: "320",
                  r: "3.5",
                  fill: s,
                }),
                (0, e.jsx)("path", { d: "M20 40 A 20 20 0 0 1 40 20" }),
                (0, e.jsx)("path", { d: "M960 20 A 20 20 0 0 1 980 40" }),
                (0, e.jsx)("path", { d: "M20 600 A 20 20 0 0 0 40 620" }),
                (0, e.jsx)("path", { d: "M980 600 A 20 20 0 0 1 960 620" }),
              ],
            });
          },
        ],
        78416
      );
  },
  32177,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(11818),
      s = t.i(50245),
      n = t.i(97679),
      r = t.i(48172),
      a = t.i(73576),
      o = t.i(75750);
    function l({ className: t = "" }) {
      return (0, e.jsxs)(s.motion.div, {
        className: `relative ${t}`,
        initial: { opacity: 0, scale: 0.6, y: 60 },
        animate: { opacity: 1, scale: 1, y: 0 },
        transition: { duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 },
        children: [
          (0, e.jsx)("div", {
            className:
              "absolute left-1/2 top-1/2 -z-10 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px]",
            style: {
              background:
                "radial-gradient(circle, rgba(246,197,68,0.55), rgba(24,224,122,0.18) 50%, transparent 72%)",
              animation: "pulse-glow 5s ease-in-out infinite",
            },
          }),
          (0, e.jsx)(s.motion.div, {
            animate: { y: [0, -14, 0] },
            transition: { duration: 6, repeat: 1 / 0, ease: "easeInOut" },
            children: (0, e.jsxs)("svg", {
              viewBox: "0 0 300 290",
              className:
                "h-[46vh] w-auto max-h-[520px] drop-shadow-[0_0_40px_rgba(246,197,68,0.5)]",
              "aria-label": "Golden trophy",
              children: [
                (0, e.jsx)("image", {
                  href: "./hero.png",
                  x: "0",
                  y: "0",
                  width: "300",
                  height: "300",
                  preserveAspectRatio: "xMidYMid meet",
                }),
              ],
            }),
          }),
        ],
      });
    }
    function h() {
      return (0, e.jsx)("div", {
        "aria-hidden": !0,
        className: "pointer-events-none absolute inset-0 overflow-hidden",
        children: [
          { top: "12%", dur: "30s", delay: "0s", size: "text-[14vw]" },
          { top: "34%", dur: "38s", delay: "-6s", size: "text-[10vw]" },
          { top: "56%", dur: "26s", delay: "-12s", size: "text-[16vw]" },
          { top: "76%", dur: "34s", delay: "-3s", size: "text-[9vw]" },
        ].map((t, i) =>
          (0, e.jsx)(
            "div",
            {
              className: "absolute left-0 w-full whitespace-nowrap",
              style: {
                top: t.top,
                animation: `chant-drift ${t.dur} ease-in-out ${t.delay} infinite`,
              },
              children: (0, e.jsx)("span", {
                className: `font-display ${t.size} text-stroke select-none tracking-tight`,
                children: "FWC26 FWC26 FWC26 FWC26 FWC26 FWC26 FWC26",
              }),
            },
            i
          )
        ),
      });
    }
    var u = t.i(72801),
      c = t.i(83029),
      d = t.i(10007),
      p = t.i(78416),
      m = t.i(864);
    let f = [0.16, 1, 0.3, 1],
      g = "0xComingSoon",
      x = `${g.slice(0, 6)}…${g.slice(-6)}`;
    t.s(
      [
        "default",
        0,
        function () {
          let t = (0, a.useRef)(null),
            [y, v] = (0, a.useState)(!1);
          async function b() {
            try {
              await navigator.clipboard.writeText(g),
                v(!0),
                setTimeout(() => v(!1), 1600);
            } catch {}
          }
          let { scrollYProgress: w } = (0, n.useScroll)({
              target: t,
              offset: ["start start", "end start"],
            }),
            j = (0, r.useTransform)(w, [0, 1], [0, 180]),
            T = (0, r.useTransform)(w, [0, 1], [0, 90]),
            k = (0, r.useTransform)(w, [0, 0.7], [1, 0]);
          return (0, e.jsxs)("section", {
            ref: t,
            className:
              "relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-ink noise-overlay",
            children: [
              (0, e.jsx)("video", {
                className: "absolute top-0 left-0 w-full h-full object-cover",
                src: "/dai.mp4",
                style: { zIndex: 1, opacity: 0.1 },
                autoPlay: !0,
                loop: !0,
                muted: !0,
              }),
              (0, e.jsx)("div", {
                className: "absolute inset-0",
                style: {
                  background:
                    "radial-gradient(120% 80% at 50% 0%, #0d1714 0%, #050807 45%, #020303 100%)",
                },
              }),
              (0, e.jsx)("div", {
                className:
                  "absolute bottom-0 left-1/2 h-[45vh] w-[160vw] -translate-x-1/2 rounded-[50%]",
                style: {
                  background:
                    "radial-gradient(60% 100% at 50% 100%, rgba(10,127,71,0.28), transparent 70%)",
                  transform:
                    "translateX(-50%) perspective(600px) rotateX(60deg)",
                },
              }),
              (0, e.jsx)("div", {
                className:
                  "absolute bottom-[-6vh] left-1/2 h-[52vh] w-[150vw] -translate-x-1/2",
                style: {
                  transform:
                    "translateX(-50%) perspective(700px) rotateX(64deg)",
                  transformOrigin: "center bottom",
                  maskImage:
                    "linear-gradient(to top, black 30%, transparent 95%)",
                  WebkitMaskImage:
                    "linear-gradient(to top, black 30%, transparent 95%)",
                },
                children: (0, e.jsx)(p.default, {
                  className: "h-full w-full",
                  opacity: 0.16,
                }),
              }),
              (0, e.jsx)(h, {}),
              (0, e.jsx)(u.default, {}),
              (0, e.jsx)(c.default, { count: 12 }),
              (0, e.jsx)(s.motion.div, {
                style: { y: j },
                className:
                  "absolute top-[14%] left-1/2 -translate-x-1/2 opacity-90",
                children: (0, e.jsx)(l, {}),
              }),
              (0, e.jsx)(s.motion.div, {
                initial: { opacity: 0, scale: 0.4, y: 20 },
                animate: { opacity: 1, scale: 1, y: 0 },
                transition: { duration: 1.2, ease: f, delay: 1.2 },
                className:
                  "pointer-events-none absolute bottom-[13%] left-1/2 z-10 -translate-x-1/2",
                children: (0, e.jsx)(m.default, {
                  spin: !0,
                  className:
                    "h-12 w-12 drop-shadow-[0_10px_22px_rgba(0,0,0,0.6)] md:h-16 md:w-16",
                }),
              }),
              (0, e.jsxs)(s.motion.div, {
                style: { y: T, opacity: k },
                className:
                  "relative z-20 mx-auto flex max-w-5xl flex-col items-center px-6 text-center",
                children: [
                  (0, e.jsxs)("h1", {
                    className:
                      "font-display text-[13vw] leading-[0.9] sm:text-[10vw] md:text-[7.5vw] lg:text-8xl",
                    children: [
                      (0, e.jsx)(s.motion.span, {
                        className: "block text-paper text-glow-green",
                        initial: { opacity: 0, y: 80, filter: "blur(12px)" },
                        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                        transition: { duration: 1.1, ease: f, delay: 0.35 },
                        children: "WORLDCUP COIN",
                      }),
                      (0, e.jsx)(s.motion.span, {
                        className: "mt-2 block shimmer-text",
                        initial: { opacity: 0, y: 80, filter: "blur(12px)" },
                        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                        transition: { duration: 1.1, ease: f, delay: 0.6 },
                        children: "$WORLDCUP",
                      }),
                    ],
                  }),
                  (0, e.jsx)(s.motion.p, {
                    initial: { opacity: 0, y: 30 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 1, ease: f, delay: 0.9 },
                    className:
                      "mt-8 max-w-xl text-balance text-base leading-relaxed text-white/70 sm:text-lg",
                    children:
                      "The FIFA World Cup 2026 is the biggest sporting event on the planet, and “26” locks this narrative to a specific global moment.",
                  }),
                  (0, e.jsxs)(s.motion.button, {
                    type: "button",
                    onClick: b,
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 1, ease: f, delay: 1 },
                    whileTap: { scale: 0.97 },
                    "aria-label": `Copy contract address ${g}`,
                    className:
                      "group mt-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-white/70 backdrop-blur transition-colors hover:border-gold/40 hover:bg-gold/10 hover:text-gold-soft sm:text-sm",
                    children: [
                      (0, e.jsx)("span", {
                        className: "truncate sm:hidden",
                        children: x,
                      }),
                      (0, e.jsx)("span", {
                        className: "hidden truncate sm:inline",
                        children: g,
                      }),
                      (0, e.jsx)(i.AnimatePresence, {
                        mode: "wait",
                        initial: !1,
                        children: (0, e.jsx)(
                          s.motion.span,
                          {
                            initial: { y: 8, opacity: 0 },
                            animate: { y: 0, opacity: 1 },
                            exit: { y: -8, opacity: 0 },
                            transition: { duration: 0.18 },
                            className: "flex shrink-0 items-center",
                            children: y
                              ? (0, e.jsx)(o.FaCheck, { "aria-hidden": !0 })
                              : (0, e.jsx)(o.FaRegCopy, { "aria-hidden": !0 }),
                          },
                          y ? "yes" : "no"
                        ),
                      }),
                    ],
                  }),
                  (0, e.jsxs)(s.motion.div, {
                    initial: { opacity: 0, y: 30 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 1, ease: f, delay: 1.1 },
                    className:
                      "mt-10 flex flex-col items-center gap-4 sm:flex-row",
                    children: [
                      (0, e.jsx)(d.default, {
                        href: "https://app.uniswap.org/swap?chain=mainnet&inputCurrency=NATIVE&outputCurrency=0xComingSoon",
                        variant: "gold",
                        children: "Buy $WORLDCUP",
                      }),
                      (0, e.jsxs)(d.default, {
                        href: "#moment",
                        variant: "ghost",
                        children: [
                          (0, e.jsx)(o.FaPlay, { "aria-hidden": !0 }),
                          " Watch The Moment",
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, e.jsx)(s.motion.div, {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 1.6, duration: 1 },
                className: "absolute bottom-8 left-1/2 z-20 -translate-x-1/2",
                children: (0, e.jsxs)(s.motion.div, {
                  animate: { y: [0, 10, 0] },
                  transition: {
                    duration: 1.8,
                    repeat: 1 / 0,
                    ease: "easeInOut",
                  },
                  className:
                    "flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/40",
                  children: [
                    "Scroll",
                    (0, e.jsx)("span", {
                      className:
                        "h-10 w-[1px] bg-gradient-to-b from-gold to-transparent",
                    }),
                  ],
                }),
              }),
              (0, e.jsx)("div", {
                className:
                  "absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-ink",
              }),
            ],
          });
        },
      ],
      32177
    );
  },
  49873,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(864);
    t.s([
      "default",
      0,
      function ({ reverse: t = !1, tone: s = "gold" }) {
        let n = Array.from({ length: 12 }),
          r = "gold" === s ? "gold-gradient" : "green-gradient";
        return (0, e.jsxs)("div", {
          className:
            "relative w-full overflow-hidden border-y border-white/15 py-5",
          children: [
            (0, e.jsx)("div", {
              "aria-hidden": !0,
              className: "absolute inset-0",
              style: {
                background:
                  "repeating-linear-gradient(90deg, rgba(10,127,71,0.16) 0 48px, rgba(10,127,71,0.05) 48px 96px), linear-gradient(0deg, #050807, #050807)",
              },
            }),
            (0, e.jsx)("div", {
              "aria-hidden": !0,
              className:
                "absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10",
            }),
            (0, e.jsx)("div", {
              className:
                "relative flex w-max animate-marquee whitespace-nowrap",
              style: { animationDirection: t ? "reverse" : "normal" },
              children: [0, 1].map((t) =>
                (0, e.jsx)(
                  "div",
                  {
                    className: "flex shrink-0 items-center",
                    children: n.map((t, s) =>
                      (0, e.jsxs)(
                        "span",
                        {
                          className: "flex items-center",
                          children: [
                            (0, e.jsx)("span", {
                              className: `font-display text-2xl tracking-wider md:text-4xl ${r}`,
                              children: "WORLDCUP",
                            }),
                            (0, e.jsx)(i.default, {
                              className:
                                "mx-5 h-5 w-5 shrink-0 drop-shadow-[0_0_6px_rgba(255,255,255,0.25)] md:mx-7 md:h-7 md:w-7",
                            }),
                          ],
                        },
                        s
                      )
                    ),
                  },
                  t
                )
              ),
            }),
          ],
        });
      },
    ]);
  },
  59185,
  (t) => {
    "use strict";
    var e = t.i(20820);
    t.s([
      "GiGoat",
      0,
      function (t) {
        return (0, e.GenIcon)({
          tag: "svg",
          attr: { viewBox: "0 0 512 512" },
          child: [
            {
              tag: "path",
              attr: {
                d: "M273 459l7.79-20 6.21 20 5.79-23.33-4.25-48c-7.76 7.94-17.54 17.85-29.74 30.27zm38.5-380.86a115.06 115.06 0 0 0-21.13-19.6c-17.315-11.88-35.418-18.913-55.08-22.14-18.751-3.067-37.99-2.743-56.33.12A203.86 203.86 0 0 0 133 49.42a184.2 184.2 0 0 0-29.62 15.36c-12.304 8.597-10.431 6.828.95 1.82a179.6 179.6 0 0 1 30.9-10c50.427-4.832 98.41-7.579 134.17 27.17a80 80 0 0 1 12.28 16c4.714 8.06 7.805 16.877 9.66 25.59l45.69 2.84c-5.032-17.752-15.256-37.574-25.53-50.06zm50.05 26.63c-8.531-13.217-18.495-25.428-29.66-34.88a78.24 78.24 0 0 0-15.79-10.38c2.67 2.68 5.22 5.45 7.61 8.32a138.13 138.13 0 0 1 9.13 12.11l.1.14.09.14c9.772 15.14 17.164 33.862 20.78 49.15l22.19 1.3a253.49 253.49 0 0 0-14.43-25.91zm29.89 43l70 179.4-11.82 28.37-65.77-37.94-8 13.86 67.56 39-4.327 5.754L394.12 372l-65.33-31.47a42.41 42.41 0 0 0-9.29-1.43c-5.71 0-9.52 2.06-12.71 6.62-2.53 3.61-78.5 80.52-147.64 150.28H16V243.73l92.85 3.85 96.61-33.26 10.13-11a214.71 214.71 0 0 1 38 24.27 18.57 18.57 0 0 0 11.61 3.93c13.792-1.574 22.025-9.12 32.83-17.83-3.267-21.244-6.724-43.71-9.56-62.1-6.463-2.155-12.926-4.308-19.39-6.46l4.39-4.78zm-37.25 65.02c-4.024-14.705-20.114-19.427-30.58-18.14-3.073.432-6.167 1.427-8.77 2.68.868 3.09 2.17 7.87 3.79 10.35 6.527 9.211 17.348 13.898 27.64 12.51 3.967-.672 8.94-3.676 7.92-7.4zm61.63 105.47l19 20 11.6-11-19-20zM475 172.99s-40.54-27.8-57-1.2l11.25 28.83zM294 382.05l13.4 22.28-.4-35.64c-3.29 3.45-7.53 7.82-12.95 13.36zm-30.6-167c5.858 1.872 17.61-6.048 17.33-8.01l-6.67-43.33-28-9.31c-17.65-2.861-58.224-4.989-67.27 9.28 39.596 39.732 39.526 16.87 84.61 51.37zm127.08 172.89c-15.313-7.704-30.838-14.996-46.28-22.44 5.153 29.387 10.895 58.672 15.75 88.11l25.26 37.33-2.6-34L400 469.61v-28.67l10.19-41.95 6.67-11.05z",
              },
              child: [],
            },
          ],
        })(t);
      },
    ]);
  },
  96199,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(50245);
    let s = [0.16, 1, 0.3, 1];
    t.s([
      "default",
      0,
      function ({
        children: t,
        delay: n = 0,
        y: r = 50,
        className: a = "",
        once: o = !0,
      }) {
        return (0, e.jsx)(i.motion.div, {
          className: a,
          initial: { opacity: 0, y: r, filter: "blur(8px)" },
          whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
          viewport: { once: o, margin: "-80px" },
          transition: { duration: 0.9, ease: s, delay: n },
          children: t,
        });
      },
    ]);
  },
  93280,
  (t) => {
    "use strict";
    var e = t.i(76350);
    t.s([
      "default",
      0,
      function ({ children: t, tone: i = "green" }) {
        return (0, e.jsxs)("span", {
          className:
            "inline-flex items-center gap-2 rounded-md border border-white/10 bg-black/60 px-3 py-1.5",
          children: [
            (0, e.jsx)("span", {
              className: `h-1.5 w-1.5 rounded-full ${
                "gold" === i
                  ? "bg-gold shadow-[0_0_10px_#f6c544]"
                  : "bg-green shadow-[0_0_10px_#18e07a]"
              }`,
            }),
            (0, e.jsx)("span", {
              className: `text-[10px] font-bold uppercase tracking-[0.35em] ${
                "gold" === i ? "text-gold" : "text-green"
              }`,
              children: t,
            }),
          ],
        });
      },
    ]);
  },
  21278,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(50245),
      s = t.i(97679),
      n = t.i(48172),
      r = t.i(73576),
      a = t.i(75750),
      o = t.i(59185),
      l = t.i(96199),
      h = t.i(93280);
    let u = [
      {
        Icon: a.FaMusic,
        title: "The Anthem",
        text: "The official World Cup song chants “DAI DAI” to the entire planet.",
      },
      {
        Icon: a.FaFutbol,
        title: "The Biggest Stage",
        text: "World Cup 2026 becomes the largest sporting event in human history.",
      },
      {
        Icon: o.GiGoat,
        title: "The Icons",
        text: "Football superstars dominate every screen and every feed on Earth.",
      },
      {
        Icon: a.FaGlobe,
        title: "Billions Listen",
        text: "Billions of people hear the chant — over and over and over again.",
      },
      {
        Icon: a.FaCoins,
        title: "Crypto Tunes In",
        text: "Crypto doesn’t hear a chant. Crypto hears a ticker: $FWC26.",
      },
      {
        Icon: a.FaRocket,
        title: "$WORLDCUP Is Born",
        text: "One narrative. One word. One global meme — and it just launched.",
      },
    ];
    t.s([
      "default",
      0,
      function () {
        let t = (0, r.useRef)(null),
          { scrollYProgress: a } = (0, s.useScroll)({
            target: t,
            offset: ["start center", "end center"],
          }),
          o = (0, n.useTransform)(a, [0, 1], [0, 1]);
        return (0, e.jsxs)("section", {
          className:
            "cv-section relative overflow-hidden bg-ink py-28 md:py-40",
          children: [
            (0, e.jsx)("div", {
              className: "absolute inset-0 opacity-40",
              style: {
                background:
                  "radial-gradient(80% 50% at 50% 0%, rgba(24,224,122,0.10), transparent 70%)",
              },
            }),
            (0, e.jsxs)("div", {
              className: "relative mx-auto max-w-6xl px-6",
              children: [
                (0, e.jsxs)(l.default, {
                  className: "mb-20 text-center",
                  children: [
                    (0, e.jsx)("div", {
                      className: "mb-5 flex justify-center",
                      children: (0, e.jsx)(h.default, {
                        tone: "green",
                        children: "Kick Off",
                      }),
                    }),
                    (0, e.jsxs)("h2", {
                      className:
                        "font-display text-5xl leading-[0.95] sm:text-6xl md:text-7xl",
                      children: [
                        (0, e.jsx)("span", {
                          className: "block text-paper",
                          children: "TIMESTAMP OF THE WORLD",
                        }),
                        (0, e.jsx)("span", {
                          className: "block gold-gradient",
                          children: "A SIGNAL TO CRYPTO.",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, e.jsxs)("div", {
                  ref: t,
                  className: "relative",
                  children: [
                    (0, e.jsx)("div", {
                      className:
                        "absolute left-5 top-0 h-full w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2",
                      children: (0, e.jsx)(i.motion.div, {
                        style: { scaleY: o },
                        className:
                          "h-full w-full origin-top bg-gradient-to-b from-green via-gold to-green-deep shadow-[0_0_20px_rgba(246,197,68,0.6)]",
                      }),
                    }),
                    (0, e.jsx)("div", {
                      className: "space-y-12 md:space-y-2",
                      children: u.map((t, s) => {
                        let n = s % 2 == 0;
                        return (0, e.jsxs)(
                          "div",
                          {
                            className: `relative flex items-center md:min-h-[140px] ${
                              n ? "md:justify-start" : "md:justify-end"
                            }`,
                            children: [
                              (0, e.jsxs)("span", {
                                className:
                                  "absolute left-5 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center md:left-1/2",
                                children: [
                                  (0, e.jsx)("span", {
                                    className:
                                      "h-3 w-3 rounded-full bg-gold shadow-[0_0_16px_rgba(246,197,68,0.9)]",
                                  }),
                                  (0, e.jsx)("span", {
                                    className:
                                      "absolute h-4 w-4 animate-ping rounded-full bg-gold/40",
                                  }),
                                ],
                              }),
                              (0, e.jsx)(l.default, {
                                delay: 0.05 * s,
                                y: 40,
                                className: `ml-12 w-full md:ml-0 md:w-[44%] ${
                                  n ? "md:pr-10 md:text-right" : "md:pl-10"
                                }`,
                                children: (0, e.jsxs)(i.motion.div, {
                                  whileHover: { y: -6 },
                                  className:
                                    "glass rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(24,224,122,0.25)]",
                                  children: [
                                    (0, e.jsxs)("div", {
                                      className: `mb-3 flex items-center gap-3 ${
                                        n ? "md:flex-row-reverse" : ""
                                      }`,
                                      children: [
                                        (0, e.jsx)("span", {
                                          className: "text-3xl text-gold",
                                          children: (0, e.jsx)(t.Icon, {}),
                                        }),
                                        (0, e.jsx)("h3", {
                                          className:
                                            "font-display text-2xl tracking-wide text-paper",
                                          children: t.title,
                                        }),
                                      ],
                                    }),
                                    (0, e.jsx)("p", {
                                      className:
                                        "text-sm leading-relaxed text-white/65",
                                      children: t.text,
                                    }),
                                  ],
                                }),
                              }),
                            ],
                          },
                          s
                        );
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      },
    ]);
  },
  4253,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(50245),
      s = t.i(73576),
      n = t.i(75750),
      r = t.i(59185),
      a = t.i(96199),
      o = t.i(93280);
    let l = [
      {
        Icon: n.FaFutbol,
        title: "World Cup 2026",
        text: "The single largest live audience the planet has ever assembled.",
        tone: "green",
      },
      {
        Icon: n.FaMusic,
        title: "WORLDCUP WORLDCUP Chant",
        text: "A hook so catchy the whole world repeats it without thinking.",
        tone: "gold",
      },
      {
        Icon: r.GiGoat,
        title: "Messi Moment",
        text: "Legends on the biggest stage, manufacturing pure cultural gravity.",
        tone: "green",
      },
      {
        Icon: n.FaFire,
        title: "Viral Narrative",
        text: "Sport, music, and crypto colliding into one unstoppable meme.",
        tone: "gold",
      },
      {
        Icon: n.FaGlobe,
        title: "Global Audience",
        text: "Billions of impressions — already chanting the ticker for free.",
        tone: "green",
      },
      {
        Icon: n.FaRocket,
        title: "Massive Runway",
        text: "The tournament hasn’t even peaked. The narrative is just kicking off.",
        tone: "gold",
      },
    ];
    function h({ card: t, index: n }) {
      let r = (0, s.useRef)(null),
        o =
          "gold" === t.tone ? "rgba(246,197,68,0.22)" : "rgba(24,224,122,0.22)",
        l =
          "gold" === t.tone
            ? "hover:shadow-[0_0_45px_rgba(246,197,68,0.35)]"
            : "hover:shadow-[0_0_45px_rgba(24,224,122,0.35)]";
      return (0, e.jsx)(a.default, {
        delay: (n % 3) * 0.08,
        y: 50,
        children: (0, e.jsxs)(i.motion.div, {
          ref: r,
          onMouseMove: function (t) {
            let e = r.current;
            if (!e) return;
            let i = e.getBoundingClientRect();
            e.style.setProperty("--mx", `${t.clientX - i.left}px`),
              e.style.setProperty("--my", `${t.clientY - i.top}px`);
          },
          whileHover: { y: -8 },
          transition: { type: "spring", stiffness: 250, damping: 20 },
          className: `group relative h-full overflow-hidden rounded-3xl glass p-7 transition-shadow duration-300 ${l}`,
          children: [
            (0, e.jsx)("div", {
              className:
                "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
              style: {
                background: `radial-gradient(380px circle at var(--mx) var(--my), ${o}, transparent 60%)`,
              },
            }),
            (0, e.jsxs)("div", {
              className: "relative",
              children: [
                (0, e.jsx)("div", {
                  className: `mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/40 text-3xl shadow-inner ${
                    "gold" === t.tone ? "text-gold" : "text-green"
                  }`,
                  children: (0, e.jsx)(t.Icon, {}),
                }),
                (0, e.jsx)("h3", {
                  className: "font-display text-2xl tracking-wide text-paper",
                  children: t.title,
                }),
                (0, e.jsx)("p", {
                  className: "mt-3 text-sm leading-relaxed text-white/60",
                  children: t.text,
                }),
              ],
            }),
            (0, e.jsx)("span", {
              className: `absolute -bottom-px left-6 right-6 h-px ${
                "gold" === t.tone
                  ? "bg-gradient-to-r from-transparent via-gold to-transparent"
                  : "bg-gradient-to-r from-transparent via-green to-transparent"
              } opacity-0 transition-opacity duration-300 group-hover:opacity-100`,
            }),
          ],
        }),
      });
    }
    t.s([
      "default",
      0,
      function () {
        return (0, e.jsx)("section", {
          className:
            "cv-section relative overflow-hidden bg-ink py-24 md:py-32",
          children: (0, e.jsxs)("div", {
            className: "mx-auto max-w-6xl px-6",
            children: [
              (0, e.jsxs)(a.default, {
                className: "mb-14 text-center",
                children: [
                  (0, e.jsx)("div", {
                    className: "mb-5 flex justify-center",
                    children: (0, e.jsx)(o.default, {
                      tone: "gold",
                      children: "The Squad",
                    }),
                  }),
                  (0, e.jsxs)("h2", {
                    className:
                      "font-display text-4xl leading-[0.95] text-paper sm:text-5xl md:text-6xl",
                    children: [
                      "EVERY EDGE, ",
                      (0, e.jsx)("span", {
                        className: "green-gradient",
                        children: "STACKED.",
                      }),
                    ],
                  }),
                ],
              }),
              (0, e.jsx)("div", {
                className:
                  "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
                children: l.map((t, i) =>
                  (0, e.jsx)(h, { card: t, index: i }, t.title)
                ),
              }),
            ],
          }),
        });
      },
    ]);
  },
  85105,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(50245),
      s = t.i(83029);
    let n = [0.16, 1, 0.3, 1];
    function r({ words: t, highlight: s, baseDelay: a }) {
      return (0, e.jsx)("div", {
        className: "flex flex-wrap justify-center gap-x-[0.28em]",
        children: t.map((t, r) => {
          let o = t.replace(/[.]/g, "") === s;
          return (0, e.jsx)(
            i.motion.span,
            {
              initial: { opacity: 0, y: 80, rotateX: -90 },
              whileInView: { opacity: 1, y: 0, rotateX: 0 },
              viewport: { once: !0 },
              transition: { duration: 0.8, ease: n, delay: a + 0.12 * r },
              className: o
                ? "shimmer-text font-display"
                : "font-display text-paper text-glow-green",
              children: t,
            },
            r
          );
        }),
      });
    }
    t.s([
      "default",
      0,
      function () {
        return (0, e.jsxs)("section", {
          className:
            "cv-section relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-black",
          children: [
            (0, e.jsx)("div", {
              className: "absolute inset-0",
              style: {
                background:
                  "radial-gradient(70% 60% at 50% 50%, rgba(10,127,71,0.18), transparent 70%)",
              },
            }),
            (0, e.jsx)(s.default, { count: 10 }),
            (0, e.jsx)("span", {
              className:
                "pointer-events-none absolute select-none font-display text-[40vw] text-stroke-gold opacity-[0.06]",
              children: "FWC26",
            }),
            (0, e.jsxs)("div", {
              className:
                "relative z-10 px-6 text-center text-[12vw] leading-[0.95] sm:text-[9vw] md:text-[7.5vw] lg:text-[6.5rem]",
              children: [
                (0, e.jsx)(r, {
                  words: ["WORLDCUP", "WORLDCUP."],
                  highlight: "FWC26",
                  baseDelay: 0,
                }),
                (0, e.jsx)("div", { className: "h-4 md:h-8" }),
                (0, e.jsx)(r, {
                  words: ["WE", "HEARD", "DAI", "DAI."],
                  highlight: "BUY",
                  baseDelay: 0.5,
                }),
              ],
            }),
          ],
        });
      },
    ]);
  },
  64405,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(73576),
      s = t.i(50245),
      n = t.i(75750),
      r = t.i(96199);
    t.s([
      "default",
      0,
      function () {
        let t = (0, i.useRef)(null),
          a = (0, i.useRef)(null),
          [o, l] = (0, i.useState)(!1),
          [h, u] = (0, i.useState)(!1),
          [c, d] = (0, i.useState)(!0);
        return (
          (0, i.useEffect)(() => {
            let e = t.current;
            if (!e) return;
            let i = new IntersectionObserver(
              ([t]) => {
                t.isIntersecting && l(!0), u(t.isIntersecting);
              },
              { rootMargin: "200px" }
            );
            return i.observe(e), () => i.disconnect();
          }, []),
          (0, i.useEffect)(() => {
            let t = a.current;
            t && o && (h ? t.play().catch(() => {}) : t.pause());
          }, [h, o]),
          (0, e.jsxs)("section", {
            id: "moment",
            ref: t,
            className:
              "cv-section relative overflow-hidden bg-ink py-24 md:py-32",
            children: [
              (0, e.jsx)("div", {
                className:
                  "absolute left-1/2 top-1/4 h-[70vh] w-[70vh] -translate-x-1/2 rounded-full blur-[100px]",
                style: {
                  background:
                    "radial-gradient(circle, rgba(246,197,68,0.14), transparent 70%)",
                },
              }),
              (0, e.jsxs)("div", {
                className: "relative mx-auto max-w-4xl px-6",
                children: [
                  (0, e.jsxs)(r.default, {
                    className: "mb-12 text-center",
                    children: [
                      (0, e.jsx)("p", {
                        className:
                          "mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-gold",
                        children: "Watch The Moment",
                      }),
                      (0, e.jsxs)("h2", {
                        className:
                          "font-display text-4xl leading-[0.95] text-paper sm:text-5xl md:text-6xl",
                        children: [
                          "HEAR THE WORLD ",
                          (0, e.jsx)("span", {
                            className: "gold-gradient",
                            children: "CHANT IT.",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, e.jsx)(r.default, {
                    delay: 0.1,
                    children: (0, e.jsxs)("div", {
                      className: "relative mx-auto",
                      children: [
                        (0, e.jsx)("div", {
                          className:
                            "absolute -inset-6 rounded-[2rem] blur-2xl",
                          style: {
                            background:
                              "radial-gradient(60% 60% at 50% 40%, rgba(246,197,68,0.35), rgba(24,224,122,0.15) 60%, transparent 75%)",
                          },
                        }),
                        (0, e.jsxs)("div", {
                          className:
                            "relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-black p-2 shadow-[0_0_60px_rgba(0,0,0,0.7)]",
                          children: [
                            (0, e.jsxs)("div", {
                              className:
                                "mb-2 flex items-center justify-between rounded-xl bg-gradient-to-r from-green-deep/30 via-black to-gold-deep/30 px-4 py-2",
                              children: [
                                (0, e.jsxs)("span", {
                                  className:
                                    "flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-green",
                                  children: [
                                    (0, e.jsx)("span", {
                                      className:
                                        "h-2 w-2 animate-pulse rounded-full bg-green shadow-[0_0_10px_#18e07a]",
                                    }),
                                    "Live",
                                  ],
                                }),
                                (0, e.jsx)("span", {
                                  className:
                                    "font-display text-sm tracking-[0.3em] text-white/60",
                                  children: "$WORLDCUP · THE MOMENT",
                                }),
                              ],
                            }),
                            (0, e.jsxs)("div", {
                              className:
                                "relative overflow-hidden rounded-xl bg-black",
                              children: [
                                (0, e.jsx)("video", {
                                  ref: a,
                                  className: "h-full w-full object-cover",
                                  poster: "/dai-poster.jpg",
                                  muted: c,
                                  loop: !0,
                                  playsInline: !0,
                                  preload: "none",
                                  children:
                                    o &&
                                    (0, e.jsx)("source", {
                                      src: "/hero.mp4",
                                      type: "video/mp4",
                                    }),
                                }),
                                (0, e.jsx)("div", {
                                  className:
                                    "pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/30",
                                }),
                                (0, e.jsx)(s.motion.button, {
                                  onClick: function () {
                                    let t = a.current;
                                    if (!t) return;
                                    let e = !c;
                                    d(e),
                                      (t.muted = e),
                                      e || t.play().catch(() => {});
                                  },
                                  whileTap: { scale: 0.94 },
                                  className:
                                    "absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-gold/40 bg-black/60 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-soft backdrop-blur-sm transition-colors hover:bg-black/80",
                                  children: c
                                    ? (0, e.jsxs)(e.Fragment, {
                                        children: [
                                          (0, e.jsx)(n.FaVolumeXmark, {
                                            "aria-hidden": !0,
                                          }),
                                          " Tap for sound",
                                        ],
                                      })
                                    : (0, e.jsxs)(e.Fragment, {
                                        children: [
                                          (0, e.jsx)(n.FaVolumeHigh, {
                                            "aria-hidden": !0,
                                          }),
                                          " Sound on",
                                        ],
                                      }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  (0, e.jsx)(r.default, {
                    delay: 0.2,
                    className: "mt-6 text-center",
                    children: (0, e.jsx)("p", {
                      className: "text-sm text-white/50",
                      children:
                        "Turn the sound on. That chant? That's the ticker.",
                    }),
                  }),
                ],
              }),
            ],
          })
        );
      },
    ]);
  },
  55575,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(73576),
      s = t.i(50245),
      n = t.i(88133);
    let r = { some: 0, all: 1 };
    var a = t.i(96199),
      o = t.i(93280);
    t.s(
      [
        "default",
        0,
        function () {
          let t = (0, i.useRef)(null),
            l = (function (
              t,
              {
                root: e,
                margin: s,
                amount: a,
                once: o = !1,
                initial: l = !1,
              } = {}
            ) {
              let [h, u] = (0, i.useState)(l);
              return (
                (0, i.useEffect)(() => {
                  if (!t.current || (o && h)) return;
                  let i = {
                    root: (e && e.current) || void 0,
                    margin: s,
                    amount: a,
                  };
                  return (function (
                    t,
                    e,
                    { root: i, margin: s, amount: a = "some" } = {}
                  ) {
                    let o = (0, n.resolveElements)(t),
                      l = new WeakMap(),
                      h = new IntersectionObserver(
                        (t) => {
                          t.forEach((t) => {
                            let i = l.get(t.target);
                            if (!!i !== t.isIntersecting)
                              if (t.isIntersecting) {
                                let i = e(t.target, t);
                                "function" == typeof i
                                  ? l.set(t.target, i)
                                  : h.unobserve(t.target);
                              } else
                                "function" == typeof i &&
                                  (i(t), l.delete(t.target));
                          });
                        },
                        {
                          root: i,
                          rootMargin: s,
                          threshold: "number" == typeof a ? a : r[a],
                        }
                      );
                    return o.forEach((t) => h.observe(t)), () => h.disconnect();
                  })(t.current, () => (u(!0), o ? void 0 : () => u(!1)), i);
                }, [e, t, s, o, a]),
                h
              );
            })(t, { margin: "-120px" }),
            [h, u] = (0, i.useState)(0);
          return (
            (0, i.useEffect)(() => {
              if (!l) return;
              let t = setInterval(() => {
                u((t) => (t + 1) % 8);
              }, 420);
              return () => clearInterval(t);
            }, [l]),
            (0, e.jsxs)("section", {
              id: "wave",
              className:
                "cv-section relative overflow-hidden bg-ink py-24 md:py-32",
              children: [
                (0, e.jsx)("div", {
                  className: "absolute inset-0 opacity-60",
                  style: {
                    background:
                      "radial-gradient(90% 60% at 50% 100%, rgba(10,127,71,0.18), transparent 70%)",
                  },
                }),
                (0, e.jsxs)("div", {
                  className: "relative mx-auto max-w-6xl px-6",
                  children: [
                    (0, e.jsxs)(a.default, {
                      className: "mb-4 text-center",
                      children: [
                        (0, e.jsx)("div", {
                          className: "mb-5 flex justify-center",
                          children: (0, e.jsx)(o.default, {
                            tone: "green",
                            children: "Second Half",
                          }),
                        }),
                        (0, e.jsxs)("h2", {
                          className:
                            "font-display text-4xl leading-[0.95] text-paper sm:text-5xl md:text-6xl",
                          children: [
                            "FEEL THE ",
                            (0, e.jsx)("span", {
                              className: "gold-gradient",
                              children: "WAVE.",
                            }),
                          ],
                        }),
                        (0, e.jsx)("p", {
                          className:
                            "mx-auto mt-5 max-w-md text-sm text-white/55",
                          children:
                            "Watch the stadium chant ripple across the stands — section by section, the whole world calling the ticker.",
                        }),
                      ],
                    }),
                    (0, e.jsx)("div", {
                      ref: t,
                      className:
                        "relative mt-14 flex items-end justify-center gap-2 sm:gap-3",
                      style: { perspective: "900px" },
                      children: Array.from({ length: 8 }).map((t, i) => {
                        let n = i === h,
                          r = 1 === Math.abs(i - h),
                          a = 10 * Math.abs(i - 3.5),
                          o = (i - 3.5) * 4;
                        return (0, e.jsxs)(
                          s.motion.div,
                          {
                            className: "relative flex flex-col items-center",
                            style: {
                              marginBottom: `${a}px`,
                              transform: `rotateY(${o}deg)`,
                            },
                            animate: { y: n ? -22 : r ? -10 : 0 },
                            transition: {
                              type: "spring",
                              stiffness: 200,
                              damping: 16,
                            },
                            children: [
                              (0, e.jsx)("span", {
                                className: `mb-2 font-display text-lg transition-all duration-300 sm:text-2xl ${
                                  n
                                    ? "scale-125 text-gold text-glow-gold"
                                    : "scale-90 text-white/20"
                                }`,
                                children: "DAI DAI",
                              }),
                              (0, e.jsx)("div", {
                                className: `grid gap-[3px] rounded-lg border p-2 transition-all duration-300 ${
                                  n
                                    ? "border-gold/60 bg-gold/10 shadow-[0_0_30px_rgba(246,197,68,0.45)]"
                                    : r
                                    ? "border-green/40 bg-green/5"
                                    : "border-white/10 bg-white/[0.02]"
                                }`,
                                style: {
                                  gridTemplateColumns:
                                    "repeat(9, minmax(0,1fr))",
                                },
                                children: Array.from({ length: 36 }).map(
                                  (t, i) =>
                                    (0, e.jsx)(
                                      "span",
                                      {
                                        className: `h-1.5 w-1.5 rounded-full transition-colors duration-300 sm:h-2 sm:w-2 ${
                                          n
                                            ? "bg-gold shadow-[0_0_6px_rgba(246,197,68,0.9)]"
                                            : r
                                            ? "bg-green/70"
                                            : "bg-white/15"
                                        }`,
                                      },
                                      i
                                    )
                                ),
                              }),
                            ],
                          },
                          i
                        );
                      }),
                    }),
                    (0, e.jsx)("div", {
                      className:
                        "mx-auto mt-6 h-24 max-w-3xl rounded-[50%] blur-2xl",
                      style: {
                        background:
                          "radial-gradient(60% 100% at 50% 0%, rgba(24,224,122,0.25), transparent 70%)",
                      },
                    }),
                  ],
                }),
              ],
            })
          );
        },
      ],
      55575
    );
  },
  70042,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(50245),
      s = t.i(96199),
      n = t.i(93280);
    let r = [
      {
        n: "1 Billion",
        title: "Total Supply",
        // text: "Built on the most-watched event on Earth — distribution money can’t buy.",
      },
      {
        n: "Renounced",
        title: "Contract",
        // text: "No explaining required. If you’ve heard the song, you already get it.",
      },
      {
        n: "0/0",
        title: "Tax",
        // text: "One word. Three letters. A ticker the world is already shouting.",
      },
      {
        n: "BURNT",
        title: "LP tokens",
        // text: "Sport, music and crypto compounding into a single shareable moment.",
      },
    ];
    t.s([
      "default",
      0,
      function () {
        return (0, e.jsxs)("section", {
          className:
            "cv-section relative overflow-hidden bg-ink py-24 md:py-32",
          children: [
            (0, e.jsx)("div", {
              className: "absolute inset-0 opacity-50",
              style: {
                background:
                  "radial-gradient(70% 50% at 50% 0%, rgba(246,197,68,0.08), transparent 70%)",
              },
            }),
            (0, e.jsxs)("div", {
              className: "relative mx-auto max-w-6xl px-6",
              children: [
                (0, e.jsxs)(s.default, {
                  className: "mb-16 max-w-3xl",
                  children: [
                    (0, e.jsx)("div", {
                      className: "mb-5",
                      children: (0, e.jsx)(n.default, {
                        tone: "gold",
                        children: "Team Sheet",
                      }),
                    }),
                    (0, e.jsxs)("h2", {
                      className:
                        "font-display text-4xl leading-[0.95] sm:text-5xl md:text-6xl",
                      children: [
                        (0, e.jsx)("span", {
                          className: "text-paper",
                          children: "THE CLEANEST WORLD CUP",
                        }),
                        " ",
                        (0, e.jsx)("span", {
                          className: "green-gradient",
                          children: "TOKENOMICS",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, e.jsx)("div", {
                  className:
                    "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2",
                  children: r.map((t, n) =>
                    (0, e.jsx)(
                      s.default,
                      {
                        delay: (n % 3) * 0.07,
                        children: (0, e.jsxs)(i.motion.div, {
                          whileHover: { y: -8 },
                          transition: {
                            type: "spring",
                            stiffness: 250,
                            damping: 20,
                          },
                          className:
                            "group relative flex h-full flex-col items-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent px-6 pb-7 pt-5 text-center transition-shadow duration-300 hover:shadow-[0_0_45px_rgba(246,197,68,0.22)]",
                          children: [
                            (0, e.jsx)("div", {
                              "aria-hidden": !0,
                              className: "absolute inset-0 opacity-[0.05]",
                              style: {
                                backgroundImage:
                                  "repeating-linear-gradient(90deg,#ffffff 0 2px, transparent 2px 20px)",
                              },
                            }),
                            (0, e.jsx)("span", {
                              "aria-hidden": !0,
                              className:
                                "relative mb-4 h-3 w-12 rounded-b-2xl border-x border-b border-white/20",
                            }),
                            (0, e.jsx)("p", {
                              className:
                                "relative text-[11px] font-bold uppercase tracking-[0.32em] text-gold-soft",
                              children: t.title,
                            }),
                            (0, e.jsx)("span", {
                              className:
                                "relative my-1 font-display text-7xl leading-none text-paper transition-all duration-300 group-hover:text-glow-gold md:text-8xl",
                              children: t.n,
                            }),
                            (0, e.jsx)("p", {
                              className:
                                "relative mx-auto max-w-[24ch] text-sm leading-relaxed text-white/55",
                              children: t.text,
                            }),
                            (0, e.jsx)("span", {
                              className:
                                "pointer-events-none absolute -bottom-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                            }),
                          ],
                        }),
                      },
                      t.n
                    )
                  ),
                }),
              ],
            }),
          ],
        });
      },
    ]);
  },
  27594,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(50245),
      s = t.i(11818),
      n = t.i(73576),
      r = t.i(75750),
      a = t.i(96199);
    function o({ label: t, value: a, mono: l = !1 }) {
      let [h, u] = (0, n.useState)(!1);
      async function c() {
        try {
          await navigator.clipboard.writeText(a),
            u(!0),
            setTimeout(() => u(!1), 1600);
        } catch {}
      }
      return (0, e.jsxs)("div", {
        className:
          "flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center sm:justify-between",
        children: [
          (0, e.jsxs)("div", {
            className: "min-w-0",
            children: [
              (0, e.jsx)("p", {
                className:
                  "text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40",
                children: t,
              }),
              (0, e.jsx)("p", {
                className: `mt-1 truncate text-lg text-paper ${
                  l
                    ? "font-mono text-sm sm:text-base"
                    : "font-display tracking-wide"
                }`,
                children: a,
              }),
            ],
          }),
          (0, e.jsx)(i.motion.button, {
            onClick: c,
            whileTap: { scale: 0.94 },
            className:
              "relative shrink-0 overflow-hidden rounded-full border border-gold/40 bg-gold/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-soft transition-colors hover:bg-gold/20",
            children: (0, e.jsx)(s.AnimatePresence, {
              mode: "wait",
              initial: !1,
              children: (0, e.jsx)(
                i.motion.span,
                {
                  initial: { y: 14, opacity: 0 },
                  animate: { y: 0, opacity: 1 },
                  exit: { y: -14, opacity: 0 },
                  transition: { duration: 0.2 },
                  className: "flex items-center gap-1.5",
                  children: h
                    ? (0, e.jsxs)(e.Fragment, {
                        children: [
                          "Copied ",
                          (0, e.jsx)(r.FaCheck, { "aria-hidden": !0 }),
                        ],
                      })
                    : "Copy",
                },
                h ? "yes" : "no"
              ),
            }),
          }),
        ],
      });
    }
    t.s([
      "default",
      0,
      function () {
        return (0, e.jsxs)("section", {
          id: "token",
          className: "relative overflow-hidden bg-ink py-24 md:py-32",
          children: [
            (0, e.jsx)("div", {
              className:
                "absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]",
              style: {
                background:
                  "radial-gradient(circle, rgba(246,197,68,0.12), transparent 70%)",
              },
            }),
            (0, e.jsxs)("div", {
              className: "relative mx-auto max-w-3xl px-6",
              children: [
                (0, e.jsxs)(a.default, {
                  className: "mb-12 text-center",
                  children: [
                    (0, e.jsx)("p", {
                      className:
                        "mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-green",
                      children: "The Token",
                    }),
                    (0, e.jsx)("h2", {
                      className:
                        "font-display text-6xl shimmer-text sm:text-7xl md:text-8xl",
                      children: "$WORLDCUP",
                    }),
                    (0, e.jsx)("p", {
                      className: "mt-4 text-sm text-white/55",
                      children:
                        "Three letters. One global chant. Zero complications.",
                    }),
                  ],
                }),
                (0, e.jsxs)("div", {
                  className: "space-y-4",
                  children: [
                    (0, e.jsx)(a.default, {
                      delay: 0.05,
                      children: (0, e.jsx)(o, {
                        label: "Ticker",
                        value: "$WORLDCUP",
                      }),
                    }),
                    (0, e.jsx)(a.default, {
                      delay: 0.15,
                      children: (0, e.jsx)(o, {
                        label: "Contract Address",
                        value: "0xComingSoon",
                        mono: !0,
                      }),
                    }),
                  ],
                }),
                (0, e.jsx)(a.default, {
                  delay: 0.2,
                  className: "mt-8",
                  children: (0, e.jsx)("div", {
                    className:
                      "overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]",
                    children: (0, e.jsx)("div", {
                      className: "relative w-full",
                      style: { paddingBottom: "125%" },
                      children: (0, e.jsx)("iframe", {
                        src: "https://dexscreener.com/solana/c7tfby6rkihwwzcs8p2pp1gfb4ittnryk552mktrbz7s?embed=1&theme=dark&trades=0&info=0",
                        title: "DexScreener $FWC26 chart",
                        className: "absolute inset-0 h-full w-full",
                        allow: "clipboard-write",
                      }),
                    }),
                  }),
                }),
              ],
            }),
          ],
        });
      },
    ]);
  },
  49476,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(50245),
      s = t.i(96199);
    let n = [
      {
        label: "Telegram",
        handle: "t.me/worldcupcoin_Portal",
        href: "https://t.me/worldcupcoin_Portal",
        icon: (0, e.jsx)("svg", {
          viewBox: "0 0 24 24",
          fill: "currentColor",
          className: "h-6 w-6",
          "aria-hidden": !0,
          children: (0, e.jsx)("path", {
            d: "M23.07 3.36 19.6 19.73c-.26 1.16-.95 1.44-1.92.9l-5.32-3.92-2.57 2.47c-.28.28-.52.52-1.07.52l.38-5.42 9.86-8.9c.43-.38-.09-.6-.67-.22L6.07 13.1l-5.25-1.64c-1.14-.36-1.16-1.14.24-1.69L21.6 1.7c.95-.35 1.78.22 1.47 1.66Z",
          }),
        }),
      },
      {
        label: "Twitter / X",
        handle: "@worldcupethcoin",
        href: "https://x.com/worldcupethcoin",
        icon: (0, e.jsx)("svg", {
          viewBox: "0 0 24 24",
          fill: "currentColor",
          className: "h-5 w-5",
          "aria-hidden": !0,
          children: (0, e.jsx)("path", {
            d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z",
          }),
        }),
      },
      {
        label: "DEX",
        handle: "Trade $FWC26",
        href: "https://dexscreener.com/ethereum/0xComingSoon",
        icon: (0, e.jsxs)("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 2,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          className: "h-6 w-6",
          "aria-hidden": !0,
          children: [
            (0, e.jsx)("path", { d: "M8 3 4 7l4 4" }),
            (0, e.jsx)("path", { d: "M4 7h16" }),
            (0, e.jsx)("path", { d: "m16 21 4-4-4-4" }),
            (0, e.jsx)("path", { d: "M20 17H4" }),
          ],
        }),
      },
      {
        label: "Chart",
        handle: "Live price",
        href: "https://www.dextools.io/app/ether/pair-explorer/0xComingSoon",
        icon: (0, e.jsxs)("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 2,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          className: "h-6 w-6",
          "aria-hidden": !0,
          children: [
            (0, e.jsx)("path", { d: "M9 5v4" }),
            (0, e.jsx)("rect", {
              width: "4",
              height: "6",
              x: "7",
              y: "9",
              rx: "1",
            }),
            (0, e.jsx)("path", { d: "M9 15v2" }),
            (0, e.jsx)("path", { d: "M17 3v2" }),
            (0, e.jsx)("rect", {
              width: "4",
              height: "8",
              x: "15",
              y: "5",
              rx: "1",
            }),
            (0, e.jsx)("path", { d: "M17 13v3" }),
            (0, e.jsx)("path", { d: "M3 3v18h18" }),
          ],
        }),
      },
    ];
    t.s([
      "default",
      0,
      function () {
        return (0, e.jsx)("section", {
          className:
            "cv-section relative overflow-hidden bg-ink py-24 md:py-32",
          children: (0, e.jsxs)("div", {
            className: "relative mx-auto max-w-5xl px-6",
            children: [
              (0, e.jsxs)(s.default, {
                className: "mb-12 text-center",
                children: [
                  (0, e.jsx)("p", {
                    className:
                      "mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-gold",
                    children: "The Stands",
                  }),
                  (0, e.jsxs)("h2", {
                    className:
                      "font-display text-4xl leading-[0.95] text-paper sm:text-5xl md:text-6xl",
                    children: [
                      "JOIN THE ",
                      (0, e.jsx)("span", {
                        className: "green-gradient",
                        children: "CROWD.",
                      }),
                    ],
                  }),
                ],
              }),
              (0, e.jsx)(s.default, {
                children: (0, e.jsxs)("div", {
                  className:
                    "rounded-3xl border border-white/10 bg-black/60 p-3 shadow-[0_0_60px_rgba(0,0,0,0.6)]",
                  children: [
                    (0, e.jsxs)("div", {
                      className:
                        "mb-3 flex items-center justify-between rounded-2xl bg-gradient-to-r from-green-deep/30 via-black to-gold-deep/30 px-5 py-3",
                      children: [
                        (0, e.jsx)("span", {
                          className:
                            "font-display text-sm tracking-[0.3em] text-white/60",
                          children: "LIVE",
                        }),
                        (0, e.jsxs)("span", {
                          className:
                            "flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-green",
                          children: [
                            (0, e.jsx)("span", {
                              className:
                                "h-2 w-2 animate-pulse rounded-full bg-green shadow-[0_0_10px_#18e07a]",
                            }),
                            "On Air",
                          ],
                        }),
                      ],
                    }),
                    (0, e.jsx)("div", {
                      className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
                      children: n.map((t, s) =>
                        (0, e.jsxs)(
                          i.motion.a,
                          {
                            href: t.href,
                            target: t.href.startsWith("http")
                              ? "_blank"
                              : void 0,
                            rel: "noopener noreferrer",
                            initial: { opacity: 0, rotateX: -70, y: 20 },
                            whileInView: { opacity: 1, rotateX: 0, y: 0 },
                            viewport: { once: !0 },
                            transition: {
                              duration: 0.6,
                              delay: 0.1 * s,
                              ease: [0.16, 1, 0.3, 1],
                            },
                            whileHover: { y: -4 },
                            className:
                              "group relative flex items-center justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#070b09] px-6 py-6 transition-colors hover:border-gold/40",
                            style: { transformStyle: "preserve-3d" },
                            children: [
                              (0, e.jsx)("span", {
                                className:
                                  "absolute inset-0 bg-gradient-to-b from-white/[0.06] to-transparent opacity-0 transition-opacity group-hover:opacity-100",
                              }),
                              (0, e.jsxs)("span", {
                                className: "relative flex items-center gap-4",
                                children: [
                                  (0, e.jsx)("span", {
                                    className:
                                      "flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black text-gold transition-transform group-hover:scale-110",
                                    children: t.icon,
                                  }),
                                  (0, e.jsxs)("span", {
                                    children: [
                                      (0, e.jsx)("span", {
                                        className:
                                          "block font-display text-2xl tracking-wide text-paper",
                                        children: t.label,
                                      }),
                                      (0, e.jsx)("span", {
                                        className:
                                          "block text-xs text-white/45",
                                        children: t.handle,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, e.jsx)("span", {
                                className:
                                  "relative font-display text-xl text-white/20 transition-all group-hover:translate-x-1 group-hover:text-gold",
                                children: "→",
                              }),
                            ],
                          },
                          t.label
                        )
                      ),
                    }),
                  ],
                }),
              }),
            ],
          }),
        });
      },
    ]);
  },
  40123,
  (t) => {
    "use strict";
    var e = t.i(76350),
      i = t.i(50245),
      s = t.i(72801),
      n = t.i(83029),
      r = t.i(10007),
      a = t.i(96199),
      o = t.i(78416),
      l = t.i(93280);
    let h = [0.16, 1, 0.3, 1];
    t.s([
      "default",
      0,
      function () {
        return (0, e.jsxs)("section", {
          className:
            "cv-section relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-black noise-overlay",
          children: [
            (0, e.jsx)("div", {
              className: "absolute inset-0",
              style: {
                background:
                  "radial-gradient(100% 70% at 50% 100%, #0a1812 0%, #040605 55%, #000 100%)",
              },
            }),
            (0, e.jsx)(s.default, { intensity: 1.2 }),
            (0, e.jsx)(n.default, { count: 12 }),
            (0, e.jsx)("div", {
              className:
                "pointer-events-none absolute bottom-[-8vh] left-1/2 h-[55vh] w-[150vw] -translate-x-1/2",
              style: {
                transform: "translateX(-50%) perspective(700px) rotateX(64deg)",
                transformOrigin: "center bottom",
                maskImage:
                  "linear-gradient(to top, black 25%, transparent 92%)",
                WebkitMaskImage:
                  "linear-gradient(to top, black 25%, transparent 92%)",
              },
              children: (0, e.jsx)(o.default, {
                className: "h-full w-full",
                opacity: 0.14,
              }),
            }),
            (0, e.jsx)(i.motion.div, {
              animate: { x: ["-10%", "10%", "-10%"] },
              transition: { duration: 22, repeat: 1 / 0, ease: "easeInOut" },
              className:
                "absolute bottom-0 left-1/2 h-[40vh] w-[120vw] -translate-x-1/2 rounded-[50%] blur-[70px]",
              style: {
                background:
                  "radial-gradient(50% 100% at 50% 100%, rgba(24,224,122,0.22), transparent 70%)",
              },
            }),
            (0, e.jsxs)("div", {
              className: "relative z-10 mx-auto max-w-4xl px-6 text-center",
              children: [
                (0, e.jsx)(a.default, {
                  className: "mb-6 flex justify-center",
                  children: (0, e.jsx)(l.default, {
                    tone: "gold",
                    children: "Full Time · 90+26'",
                  }),
                }),
                (0, e.jsx)(a.default, {
                  children: (0, e.jsxs)("h2", {
                    className:
                      "font-display text-[12vw] leading-[0.92] sm:text-[8vw] md:text-7xl lg:text-8xl",
                    children: [
                      (0, e.jsx)("span", {
                        className: "block text-paper text-glow-green",
                        children: "THE WORLD IS ALREADY",
                      }),
                      (0, e.jsx)("span", {
                        className: "block shimmer-text",
                        children: "CHANTING IT.",
                      }),
                    ],
                  }),
                }),
                (0, e.jsx)(i.motion.p, {
                  initial: { opacity: 0, y: 24 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: !0 },
                  transition: { duration: 0.9, ease: h, delay: 0.2 },
                  className:
                    "mx-auto mt-7 max-w-md text-base text-white/65 sm:text-lg",
                  children: "Join the movement before the next whistle blows.",
                }),
                (0, e.jsxs)(i.motion.div, {
                  initial: { opacity: 0, y: 24 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: !0 },
                  transition: { duration: 0.9, ease: h, delay: 0.35 },
                  className:
                    "mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row",
                  children: [
                    (0, e.jsx)(r.default, {
                      href: "https://app.uniswap.org/swap?inputCurrency=NATIVE&outputCurrency=0xComingSoon",
                      variant: "gold",
                      children: "BUY $WORLDCUP",
                    }),
                    (0, e.jsx)(r.default, {
                      href: "https://t.me/worldcupcoin_Portal",
                      variant: "green",
                      children: "Join Community",
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      },
    ]);
  },
]);
