var PerfectArrows = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // node_modules/@rougher-stuff/perfect-arrows/bundled/index.mjs
  var index_exports = {};
  __export(index_exports, {
    createArrow: () => w2,
    createArrowBetweenOrientedRects: () => j,
    createArrowBetweenOrientedRectsWithoutBounds: () => M,
    createArrowBetweenRects: () => D,
    createArrowBetweenRectsWithoutBounds: () => O,
    createArrowWithoutBounds: () => T,
    createDecoration: () => v3,
    decorationToSvgPaths: () => P,
    generateRoute: () => y,
    getArrow: () => b2,
    getBoxToBoxArrow: () => w,
    pathBounds: () => p,
    routeGenerators: () => b,
    samplePath: () => F,
    toSvgPath: () => N
  });

  // node_modules/@rougher-stuff/perfect-arrows/bundled/points-CYmKOsEC.js
  function t(e3, t4) {
    let n4 = t4.x - e3.x, r4 = t4.y - e3.y;
    return Math.sqrt(n4 * n4 + r4 * r4);
  }
  function n(e3, t4, n4) {
    return { x: e3.x + (t4.x - e3.x) * n4, y: e3.y + (t4.y - e3.y) * n4 };
  }
  function r(e3, t4, n4) {
    return { x: e3.x + Math.cos(t4) * n4, y: e3.y + Math.sin(t4) * n4 };
  }
  function i(e3, t4) {
    let n4 = Math.sqrt(e3 * e3 + t4 * t4);
    return n4 < 1e-9 ? { x: 1, y: 0 } : { x: e3 / n4, y: t4 / n4 };
  }
  function a(e3, t4, n4, r4) {
    return { x: e3.x + t4.x * n4 - t4.y * r4, y: e3.y + t4.y * n4 + t4.x * r4 };
  }

  // node_modules/@rougher-stuff/perfect-arrows/bundled/rectangles-FplDqASM.js
  function e(e3, t4) {
    let n4 = e3.x - t4.x, r4 = e3.y - t4.y;
    return n4 * n4 + r4 * r4;
  }
  function t2(t4, n4, r4) {
    let i5 = e(n4, r4);
    if (i5 === 0) return e(t4, n4);
    let a5 = Math.max(0, Math.min(1, ((t4.x - n4.x) * (r4.x - n4.x) + (t4.y - n4.y) * (r4.y - n4.y)) / i5)), o4 = n4.x + (r4.x - n4.x) * a5, s4 = n4.y + (r4.y - n4.y) * a5, c4 = t4.x - o4, l4 = t4.y - s4;
    return c4 * c4 + l4 * l4;
  }
  function n2(e3, t4, n4, r4, i5, a5) {
    let o4 = i5 - n4, s4 = a5 - r4, c4 = o4 * o4 + s4 * s4;
    if (c4 === 0) {
      let i6 = e3 - n4, a6 = t4 - r4;
      return i6 * i6 + a6 * a6;
    }
    let l4 = Math.max(0, Math.min(1, ((e3 - n4) * o4 + (t4 - r4) * s4) / c4)), u4 = e3 - (n4 + o4 * l4), d4 = t4 - (r4 + s4 * l4);
    return u4 * u4 + d4 * d4;
  }
  function r2(e3, t4, i5, a5, o4, s4, c4, l4, u4, d4, f4) {
    if (f4 === 12 || n2(a5, o4, t4, i5, l4, u4) <= d4 && n2(s4, c4, t4, i5, l4, u4) <= d4) {
      e3.push({ x: l4, y: u4 });
      return;
    }
    let p5 = (t4 + a5) / 2, m5 = (i5 + o4) / 2, h5 = (a5 + s4) / 2, g5 = (o4 + c4) / 2, _4 = (s4 + l4) / 2, v4 = (c4 + u4) / 2, y4 = (p5 + h5) / 2, b4 = (m5 + g5) / 2, x3 = (h5 + _4) / 2, S3 = (g5 + v4) / 2, C3 = (y4 + x3) / 2, w3 = (b4 + S3) / 2;
    r2(e3, t4, i5, p5, m5, y4, b4, C3, w3, d4, f4 + 1), r2(e3, C3, w3, x3, S3, _4, v4, l4, u4, d4, f4 + 1);
  }
  function i2(e3, t4, n4, i5, a5) {
    r2(e3, t4, n4, i5.data[0], i5.data[1], i5.data[2], i5.data[3], i5.data[4], i5.data[5], a5, 0);
  }
  function a2(e3, n4) {
    if (e3.length <= 2) return e3.map((e4) => ({ x: e4.x, y: e4.y }));
    let r4 = [], i5 = (a5, o4) => {
      let s4 = 0, c4 = a5;
      for (let n5 = a5 + 1; n5 < o4; n5 += 1) {
        let r5 = t2(e3[n5], e3[a5], e3[o4]);
        r5 > s4 && (s4 = r5, c4 = n5);
      }
      s4 > n4 * n4 ? (i5(a5, c4), i5(c4, o4)) : (r4.length || r4.push({ x: e3[a5].x, y: e3[a5].y }), r4.push({ x: e3[o4].x, y: e3[o4].y }));
    };
    return i5(0, e3.length - 1), r4;
  }
  function o(e3, t4) {
    if (!t4) return Object.is(e3, -0) ? `0` : String(e3);
    let n4 = Math.round(e3 * t4) / t4;
    return Object.is(n4, -0) ? `0` : String(n4);
  }
  function s(e3, t4 = 3) {
    let n4 = [], r4 = t4 === null ? 0 : 10 ** t4;
    for (let t5 of e3.commands) t5.type === `move` ? n4.push(`M ${o(t5.data[0], r4)} ${o(t5.data[1], r4)}`) : t5.type === `line` ? n4.push(`L ${o(t5.data[0], r4)} ${o(t5.data[1], r4)}`) : t5.type === `cubic` ? n4.push(`C ${o(t5.data[0], r4)} ${o(t5.data[1], r4)} ${o(t5.data[2], r4)} ${o(t5.data[3], r4)} ${o(t5.data[4], r4)} ${o(t5.data[5], r4)}`) : n4.push(`Z`);
    return n4.join(` `);
  }
  function c(e3, t4 = 0.5, n4) {
    let r4 = e3.commands, o4 = r4[0];
    if (!o4 || o4.type !== `move`) return [];
    let s4 = Math.max(1e-4, t4), c4 = s4 * s4, l4 = o4.data[0], u4 = o4.data[1], d4 = l4, f4 = u4, p5 = [{ x: l4, y: u4 }];
    for (let e4 = 1; e4 < r4.length; e4 += 1) {
      let t5 = r4[e4];
      if (t5.type === `move`) break;
      if (t5.type === `close`) {
        (d4 !== l4 || f4 !== u4) && p5.push({ x: l4, y: u4 });
        break;
      }
      t5.type === `line` ? (d4 = t5.data[0], f4 = t5.data[1], p5.push({ x: d4, y: f4 })) : (i2(p5, d4, f4, t5, c4), d4 = t5.data[4], f4 = t5.data[5]);
    }
    return n4 && n4 > 0 ? a2(p5, n4) : p5;
  }
  function l(e3, t4, n4) {
    e3.minX = Math.min(e3.minX, t4), e3.minY = Math.min(e3.minY, n4), e3.maxX = Math.max(e3.maxX, t4), e3.maxY = Math.max(e3.maxY, n4);
  }
  function u(e3, t4, n4, r4, i5) {
    if (t4 <= 0 || t4 >= 1) return;
    let a5 = 1 - t4;
    l(e3, a5 ** 3 * n4 + 3 * a5 ** 2 * t4 * i5.data[0] + 3 * a5 * t4 ** 2 * i5.data[2] + t4 ** 3 * i5.data[4], a5 ** 3 * r4 + 3 * a5 ** 2 * t4 * i5.data[1] + 3 * a5 * t4 ** 2 * i5.data[3] + t4 ** 3 * i5.data[5]);
  }
  function d(e3) {
    if (!e3.commands.length) return { minX: 0, minY: 0, maxX: 0, maxY: 0 };
    let t4 = { minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 }, n4 = 0, r4 = 0;
    for (let i5 of e3.commands) {
      if (i5.type === `close`) continue;
      let e4 = i5.type === `cubic` ? i5.data[4] : i5.data[0], a5 = i5.type === `cubic` ? i5.data[5] : i5.data[1];
      if (i5.type === `cubic`) for (let e5 = 0; e5 < 2; e5 += 1) {
        let a6 = e5 === 0 ? n4 : r4, o4 = i5.data[e5], s4 = i5.data[e5 + 2], c4 = i5.data[e5 + 4], l4 = -a6 + 3 * o4 - 3 * s4 + c4, d4 = 2 * (a6 - 2 * o4 + s4), f4 = o4 - a6;
        if (Math.abs(l4) < 1e-12) Math.abs(d4) >= 1e-12 && u(t4, -f4 / d4, n4, r4, i5);
        else {
          let e6 = d4 * d4 - 4 * l4 * f4;
          if (e6 >= 0) {
            let a7 = Math.sqrt(e6), o5 = 2 * l4;
            u(t4, (-d4 + a7) / o5, n4, r4, i5), u(t4, (-d4 - a7) / o5, n4, r4, i5);
          }
        }
      }
      l(t4, e4, a5), n4 = e4, r4 = a5;
    }
    return t4.minX === 1 / 0 ? { minX: 0, minY: 0, maxX: 0, maxY: 0 } : t4;
  }
  function f(e3, t4) {
    for (let n4 of t4) {
      let t5 = d(n4.path);
      e3.minX = Math.min(e3.minX, t5.minX), e3.minY = Math.min(e3.minY, t5.minY), e3.maxX = Math.max(e3.maxX, t5.maxX), e3.maxY = Math.max(e3.maxY, t5.maxY);
    }
  }
  function p(e3, t4 = [], n4 = []) {
    let r4 = d(e3);
    return f(r4, t4), f(r4, n4), r4;
  }
  function m(e3) {
    return { x: e3.x + e3.width / 2, y: e3.y + e3.height / 2 };
  }
  function h(e3, t4, n4 = 0) {
    let r4 = Math.cos(-e3.rotation), i5 = Math.sin(-e3.rotation), a5 = t4.x - e3.center.x, o4 = t4.y - e3.center.y, s4 = { x: a5 * r4 - o4 * i5, y: a5 * i5 + o4 * r4 }, c4 = g({ x: -e3.width / 2, y: -e3.height / 2, width: e3.width, height: e3.height }, s4, n4), l4 = Math.cos(e3.rotation), u4 = Math.sin(e3.rotation);
    return { x: e3.center.x + c4.x * l4 - c4.y * u4, y: e3.center.y + c4.x * u4 + c4.y * l4 };
  }
  function g(e3, t4, n4 = 0) {
    let r4 = m(e3), i5 = t4.x - r4.x, a5 = t4.y - r4.y;
    if (Math.abs(i5) < 1e-9 && Math.abs(a5) < 1e-9) return r4;
    let o4 = Math.max(0, e3.width / 2 + n4), s4 = Math.max(0, e3.height / 2 + n4), c4 = Math.abs(i5) < 1e-9 ? 1 / 0 : o4 / Math.abs(i5), l4 = Math.abs(a5) < 1e-9 ? 1 / 0 : s4 / Math.abs(a5), u4 = Math.min(c4, l4);
    return { x: r4.x + i5 * u4, y: r4.y + a5 * u4 };
  }

  // node_modules/@rougher-stuff/perfect-arrows/bundled/routes.mjs
  function i3(e3, t4, n4) {
    return { x: e3.x + Math.cos(t4) * n4, y: e3.y + Math.sin(t4) * n4 };
  }
  function a3(e3) {
    return { type: `line`, data: [e3.x, e3.y] };
  }
  function o2(e3, t4, n4) {
    return { type: `cubic`, data: [e3.x, e3.y, t4.x, t4.y, n4.x, n4.y] };
  }
  function s2(e3, t4, n4) {
    return { type: `cubic`, data: [e3.x + (t4.x - e3.x) * 2 / 3, e3.y + (t4.y - e3.y) * 2 / 3, n4.x + (t4.x - n4.x) * 2 / 3, n4.y + (t4.y - n4.y) * 2 / 3, n4.x, n4.y] };
  }
  function c2(e3, t4, n4, r4, i5, a5, o4) {
    return { type: `cubic`, data: [e3.x + n4.x * r4 - n4.y * i5, e3.y + n4.y * r4 + n4.x * i5, t4.x + n4.x * a5 - n4.y * o4, t4.y + n4.y * a5 + n4.x * o4, t4.x, t4.y] };
  }
  function l2(e3, t4) {
    if (e3.length === 0) return e3;
    let r4 = t(t4.start, t4.end), a5 = Math.max(2, r4 * 0.45), o4 = e3[0];
    if (o4.type === `cubic` && t4.startTangentHint !== void 0) {
      let e4 = Math.hypot(o4.data[0] - t4.start.x, o4.data[1] - t4.start.y), n4 = i3(t4.start, t4.startTangentHint, Math.min(a5, Math.max(2, e4 || r4 * 0.25))), s5 = o4.data;
      s5[0] = n4.x, s5[1] = n4.y;
    }
    let s4 = e3[e3.length - 1];
    if (s4.type === `cubic` && t4.endTangentHint !== void 0) {
      let e4 = Math.hypot(s4.data[2] - s4.data[4], s4.data[3] - s4.data[5]), n4 = t4.endTangentHint + Math.PI, i5 = Math.min(a5, Math.max(2, e4 || r4 * 0.25)), o5 = s4.data;
      o5[2] = s4.data[4] + Math.cos(n4) * i5, o5[3] = s4.data[5] + Math.sin(n4) * i5;
    }
    return e3;
  }
  function u2(e3, t4) {
    return Math.abs(e3.x - t4.x) < 1e-7 && Math.abs(e3.y - t4.y) < 1e-7;
  }
  function d2(e3, t4) {
    let i5 = e3.filter((t5, n4) => n4 === 0 || !u2(t5, e3[n4 - 1]));
    if (i5.length < 2) return [];
    let o4 = [], c4 = i5[0];
    for (let e4 = 1; e4 < i5.length - 1; e4 += 1) {
      let l5 = i5[e4], d4 = i5[e4 + 1], f4 = t(c4, l5), p5 = t(l5, d4), m5 = Math.min(t4, f4 / 2, p5 / 2);
      if (m5 < 0.5) {
        o4.push(a3(l5)), c4 = l5;
        continue;
      }
      let h5 = n(l5, c4, m5 / f4), g5 = n(l5, d4, m5 / p5);
      u2(c4, h5) || o4.push(a3(h5)), o4.push(s2(h5, l5, g5)), c4 = g5;
    }
    let l4 = i5[i5.length - 1];
    return u2(c4, l4) || o4.push(a3(l4)), o4;
  }
  function f2(e3) {
    return [a3(e3.end)];
  }
  function p2(e3, t4) {
    var r4;
    let i5 = t(e3.start, e3.end);
    if (i5 < 2) return f2(e3);
    let a5 = e3.end.x - e3.start.x, o4 = e3.end.y - e3.start.y, s4 = a5 / i5, c4 = o4 / i5, l4 = Math.max(-1, Math.min(1, (r4 = t4.bend) == null ? 0.25 : r4)) * (t4.flip ? -1 : 1), u4 = e3.start.x + a5 * 0.5 - c4 * i5 * l4, d4 = e3.start.y + o4 * 0.5 + s4 * i5 * l4;
    return [{ type: `cubic`, data: [e3.start.x + (u4 - e3.start.x) * 2 / 3, e3.start.y + (d4 - e3.start.y) * 2 / 3, e3.end.x + (u4 - e3.end.x) * 2 / 3, e3.end.y + (d4 - e3.end.y) * 2 / 3, e3.end.x, e3.end.y] }];
  }
  function m2(r4, i5) {
    var a5, s4, c4;
    let l4 = t(r4.start, r4.end);
    if (l4 < 12) return p2(r4, { type: `arc`, bend: ((a5 = i5.bend) == null ? 0.45 : a5) * 0.5, flip: i5.flip });
    let u4 = i(r4.end.x - r4.start.x, r4.end.y - r4.start.y), d4 = i5.flip ? -1 : 1, f4 = Math.max(-1, Math.min(1, (s4 = i5.bend) == null ? 0.45 : s4)) * l4 * d4, m5 = Math.max(0.2, Math.min(1, (c4 = i5.approach) == null ? 0.8 : c4));
    return [o2(a(r4.start, u4, l4 * 0.38, f4), a(r4.start, u4, l4 * m5, f4 * 0.12), r4.end)];
  }
  function h2(r4, i5) {
    var a5, s4;
    let c4 = t(r4.start, r4.end);
    if (c4 < 16) return p2(r4, { type: `arc`, bend: 0.15, flip: i5.flip });
    let l4 = i(r4.end.x - r4.start.x, r4.end.y - r4.start.y), u4 = [r4.startTangentHint, r4.endTangentHint].reduce((e3, t4) => t4 === void 0 ? e3 : e3 - l4.y * Math.cos(t4) + l4.x * Math.sin(t4), 0), d4 = (Math.abs(u4) < 1e-7 ? 1 : Math.sign(u4)) * (i5.flip ? -1 : 1), f4 = Math.min(c4 * 0.45, Math.max(0, (a5 = i5.amplitude) == null ? 24 : a5)) * d4, m5 = Math.max(0.2, Math.min(0.8, (s4 = i5.balance) == null ? 0.5 : s4)), h5 = a(r4.start, l4, c4 * m5, 0);
    return [o2(a(r4.start, l4, c4 * m5 * 0.35, f4), a(r4.start, l4, c4 * m5 * 0.7, f4), h5), o2(a(r4.start, l4, c4 * (m5 + (1 - m5) * 0.3), -f4), a(r4.start, l4, c4 * (m5 + (1 - m5) * 0.7), -f4), r4.end)];
  }
  function g2(e3, t4) {
    var o4;
    let c4 = e3.end.x - e3.start.x, l4 = e3.end.y - e3.start.y, u4 = t4.orientation === `auto` || !t4.orientation ? Math.abs(c4) >= Math.abs(l4) ? `horizontal-first` : `vertical-first` : t4.orientation;
    if (e3.startTangentHint !== void 0 || e3.endTangentHint !== void 0) {
      var f4;
      let r4 = t(e3.start, e3.end), a5 = Math.min(32, Math.max(8, r4 * 0.16)), o5 = e3.startTangentHint === void 0 ? e3.start : i3(e3.start, e3.startTangentHint, a5), s4 = e3.endTangentHint === void 0 ? e3.end : i3(e3.end, e3.endTangentHint + Math.PI, a5), c5 = u4 === `horizontal-first` ? { x: s4.x, y: o5.y } : { x: o5.x, y: s4.y };
      return d2([e3.start, o5, c5, s4, e3.end], Math.max(0, (f4 = t4.cornerRadius) == null ? 12 : f4));
    }
    let p5 = u4 === `horizontal-first` ? { x: e3.end.x, y: e3.start.y } : { x: e3.start.x, y: e3.end.y }, m5 = t(e3.start, p5), h5 = t(p5, e3.end), g5 = Math.min(Math.max(0, (o4 = t4.cornerRadius) == null ? 12 : o4), m5 / 2, h5 / 2);
    if (g5 < 0.5) return [a3(p5), a3(e3.end)];
    let _4 = n(p5, e3.start, g5 / m5), v4 = n(p5, e3.end, g5 / h5);
    return [a3(_4), s2(_4, p5, v4), a3(e3.end)];
  }
  function _(r4, i5) {
    var a5, s4, c4;
    let l4 = t(r4.start, r4.end);
    if (l4 < 18) return f2(r4);
    let u4 = i(r4.end.x - r4.start.x, r4.end.y - r4.start.y), d4 = Math.max(1, Math.min(8, Math.floor((a5 = i5.waves) == null ? 2 : a5), Math.floor(l4 / 18))), p5 = Math.min(Math.max(0, (s4 = i5.amplitude) == null ? 10 : s4), l4 / (d4 * 3)), m5 = Math.max(0, Math.min(1, (c4 = i5.decay) == null ? 0.25 : c4)), h5 = d4 * 4, g5 = [];
    for (let e3 = 0; e3 <= h5; e3 += 1) {
      let n4 = e3 / h5, i6 = 1 - m5 * n4, a6 = Math.sin(n4 * d4 * Math.PI * 2) * p5 * i6;
      g5.push(a(r4.start, u4, l4 * n4, a6));
    }
    g5[g5.length - 1] = r4.end;
    let _4 = [];
    for (let e3 = 0; e3 < g5.length - 1; e3 += 1) {
      let t4 = g5[Math.max(0, e3 - 1)], n4 = g5[e3], r5 = g5[e3 + 1], i6 = g5[Math.min(g5.length - 1, e3 + 2)];
      _4.push(o2({ x: n4.x + (r5.x - t4.x) / 6, y: n4.y + (r5.y - t4.y) / 6 }, { x: r5.x - (i6.x - n4.x) / 6, y: r5.y - (i6.y - n4.y) / 6 }, r5));
    }
    return _4;
  }
  function v(r4, i5) {
    var a5, o4, s4, l4, u4;
    let d4 = t(r4.start, r4.end);
    if (d4 < 1e-9) return f2(r4);
    let p5 = Math.min(d4 * 0.12, Math.max(d4 * 0.03, (a5 = i5.radius) == null ? d4 * 0.06 : a5)), m5 = i(r4.end.x - r4.start.x, r4.end.y - r4.start.y), h5 = Math.max(1, Math.min(2, Math.round((o4 = i5.turns) == null ? 1 : o4))), g5 = Math.max(0.15, Math.min(0.65, (s4 = i5.position) == null ? 0.32 : s4)), _4 = Math.max(0.1, Math.min(0.9, (l4 = i5.tightness) == null ? 0.4 : l4)), v4 = i5.direction === `counter-clockwise` ? -1 : 1, y4 = d4 * Math.max(-0.15, Math.min(0.15, (u4 = i5.bend) == null ? 0.1 : u4)) * (i5.flip ? -1 : 1), b4 = (e3, n4) => a(r4.start, m5, e3, n4 + Math.sin(e3 / d4 * Math.PI) * y4), x3 = (e3, t4) => ({ x: t4.x, y: t4.y + t4.x * (Math.cos(e3 / d4 * Math.PI) * Math.PI * y4 / d4) }), S3 = Math.min(d4 * g5, d4 - p5 * h5 * 2.5), C3 = [r4.start], w3 = [x3(0, { x: 1, y: 0 })], T2 = S3;
    C3.push(b4(T2, 0)), w3.push(x3(T2, { x: 1, y: 0 }));
    for (let e3 = 0; e3 < h5; e3 += 1) {
      let t4 = p5 * (1 - e3 * _4 * 0.3), n4 = t4 * (1.1 + _4 * 0.5);
      w3[w3.length - 1] = x3(T2, { x: n4, y: 0 });
      for (let e4 = 1; e4 <= 8; e4 += 1) {
        let r5 = e4 / 8, i6 = r5 ** 3 * (r5 * (r5 * 6 - 15) + 10), a6 = 30 * r5 ** 2 * (r5 - 1) ** 2, o5 = i6 * Math.PI * 2, s5 = a6 * Math.PI * 2, c4 = T2 + n4 * r5 + Math.sin(o5) * t4;
        C3.push(b4(c4, v4 * (1 - Math.cos(o5)) * t4)), w3.push(x3(c4, { x: n4 + Math.cos(o5) * t4 * s5, y: v4 * Math.sin(o5) * t4 * s5 }));
      }
      T2 += n4;
    }
    C3.push(r4.end), w3.push(x3(d4, { x: 1, y: 0 }));
    let E2 = [];
    for (let e3 = 0; e3 < C3.length - 1; e3 += 1) {
      let t4 = C3[e3], r5 = C3[e3 + 1], i6 = w3[e3], a6 = w3[e3 + 1], o5 = e3 === 0 || e3 === C3.length - 2, s5 = t(t4, r5) * 0.35, l5 = o5 ? s5 / Math.hypot(i6.x, i6.y) : 1 / 8 / 3, u5 = o5 ? s5 / Math.hypot(a6.x, a6.y) : 1 / 8 / 3;
      E2.push(c2(t4, r5, m5, i6.x * l5, i6.y * l5, -a6.x * u5, -a6.y * u5));
    }
    return E2;
  }
  function y(e3, t4 = { type: `arc` }) {
    let n4;
    switch (t4.type) {
      case `straight`:
        n4 = f2(e3);
        break;
      case `arc`:
        n4 = p2(e3, t4);
        break;
      case `swoop`:
        n4 = m2(e3, t4);
        break;
      case `s-curve`:
        n4 = h2(e3, t4);
        break;
      case `elbow`:
        n4 = g2(e3, t4);
        break;
      case `wave`:
        n4 = _(e3, t4);
        break;
      case `pigtail`:
        n4 = v(e3, t4);
    }
    return l2(n4, e3), { commands: [{ type: `move`, data: [e3.start.x, e3.start.y] }, ...n4] };
  }
  var b = { straight: (e3) => y(e3, { type: `straight` }), arc: (e3, t4) => y(e3, t4), swoop: (e3, t4) => y(e3, t4), sCurve: (e3, t4) => y(e3, t4), elbow: (e3, t4) => y(e3, t4), wave: (e3, t4) => y(e3, t4), pigtail: (e3, t4) => y(e3, t4) };

  // node_modules/@rougher-stuff/perfect-arrows/bundled/legacy-Dz3bZKz4.js
  var e2 = Math.PI;
  function t3(e3, t4, n4, r4 = false) {
    let [i5, a5] = t4, [o4, s4] = n4, c4 = o4 + (e3 - i5) / (a5 - i5) * (s4 - o4);
    if (r4 === true) if (o4 < s4) {
      if (c4 < o4) return o4;
      if (c4 > s4) return s4;
    } else {
      if (c4 > o4) return o4;
      if (c4 < s4) return s4;
    }
    return c4;
  }
  function n3(e3, t4, n4, r4, i5) {
    let a5 = Math.sin(i5), o4 = Math.cos(i5), s4 = e3 - n4, c4 = t4 - r4, l4 = s4 * o4 - c4 * a5, u4 = s4 * a5 + c4 * o4;
    return [l4 + n4, u4 + r4];
  }
  function r3(e3, t4, n4, r4) {
    return Math.hypot(r4 - t4, n4 - e3);
  }
  function i4(e3, t4, n4, r4) {
    return Math.atan2(r4 - t4, n4 - e3);
  }
  function a4(e3, t4, n4, r4) {
    return [Math.cos(n4) * r4 + e3, Math.sin(n4) * r4 + t4];
  }
  function o3(e3, t4, n4, r4, i5 = 0.5) {
    return [e3 + (n4 - e3) * i5, t4 + (r4 - t4) * i5];
  }
  function s3(t4, n4 = 8) {
    return Math.floor(n4 * (0.5 + t4 / (e2 * 2) % n4));
  }
  function c3(e3, t4, n4, r4) {
    return Math.abs((n4 - e3) / 2 / ((r4 - t4) / 2));
  }
  function l3(e3, t4, n4, r4, i5, a5, o4, s4) {
    return !(e3 >= i5 + o4 || i5 >= e3 + n4 || t4 >= a5 + s4 || a5 >= t4 + r4);
  }
  function u3(e3, t4, n4, r4, i5, a5, o4) {
    let s4 = [a5 - r4, o4 - i5], c4 = [r4 - e3, i5 - t4], l4 = -2 * (s4[0] * c4[0] + s4[1] * c4[1]), u4 = 2 * (s4[0] * s4[0] + s4[1] * s4[1]), d4 = Math.sqrt(l4 * l4 - 2 * u4 * (c4[0] * c4[0] + c4[1] * c4[1] - n4 * n4));
    if (Number.isNaN(d4)) return [];
    let f4 = (l4 - d4) / u4, p5 = (l4 + d4) / u4, m5 = [];
    return f4 <= 1 && f4 >= 0 && m5.push([r4 + s4[0] * f4, i5 + s4[1] * f4]), p5 <= 1 && p5 >= 0 && m5.push([r4 + s4[0] * p5, i5 + s4[1] * p5]), m5;
  }
  function d3(t4) {
    return t4 - e2 * 2 * Math.floor(t4 / (e2 * 2));
  }
  function f3(e3, t4, n4, r4, i5, a5, o4, s4) {
    let c4, l4, u4;
    if (r4 * (o4 - i5) !== n4 * (s4 - a5) && (u4 = n4 * (s4 - a5) - r4 * (o4 - i5), u4 !== 0 && (c4 = ((t4 - a5) * (o4 - i5) - (e3 - i5) * (s4 - a5)) / u4, l4 = ((t4 - a5) * n4 - (e3 - i5) * r4) / u4, c4 >= 0 && l4 >= 0 && l4 <= 1))) return [e3 + c4 * n4, t4 + c4 * r4];
  }
  function p3(e3) {
    return [Math.cos(e3), Math.sin(e3)];
  }
  function m3(t4) {
    return Math.abs(Math.abs(t4 % (e2 / 2)) - e2 / 4) / (e2 / 4);
  }
  function h3(e3, t4, n4, r4, i5, a5, o4, s4, c4, l4) {
    let u4 = e3 + n4 / 2, d4 = t4 + r4 / 2, f4 = a5 + s4 / 2, p5 = o4 + c4 / 2, [[m5, h5]] = g3(u4, d4, f4 - u4, p5 - d4, e3, t4, n4, r4, i5) || [[u4, d4]], [[_4, v4]] = g3(f4, p5, u4 - f4, d4 - p5, a5, o4, s4, c4, l4) || [[f4, p5]];
    return [m5, h5, _4, v4];
  }
  function g3(e3, t4, n4, r4, a5, o4, s4, c4, l4) {
    let u4 = a5 + s4, p5 = o4 + c4, m5 = a5 + l4 - 1, h5 = o4 + l4 - 1, g5 = a5 + s4 - l4 + 1, _4 = o4 + c4 - l4 + 1, v4 = [[a5, _4, a5, h5], [m5, o4, g5, o4], [u4, h5, u4, _4], [g5, p5, m5, p5]], b4 = [[m5, h5, Math.PI, Math.PI * 1.5], [g5, h5, Math.PI * 1.5, Math.PI * 2], [g5, _4, 0, Math.PI * 0.5], [m5, _4, Math.PI * 0.5, Math.PI]], x3 = [];
    return v4.forEach((a6, o5) => {
      let [s5, c5, u5, p6] = a6, [m6, h6, g6, _5] = b4[o5];
      y2(m6, h6, l4, e3, t4, n4, r4).filter((e4) => {
        let t5 = d3(i4(m6, h6, e4[0], e4[1]));
        return t5 > g6 && t5 < _5;
      }).forEach((e4) => x3.push(e4));
      let v5 = f3(e3, t4, n4, r4, s5, c5, u5, p6);
      v5 && x3.push(v5);
    }), x3;
  }
  function _2(e3, t4, n4, r4, i5, a5, o4, s4) {
    return v2(e3, t4, n4, r4).find(([e4, t5, n5, r5]) => f3(i5, a5, o4, s4, e4, t5, n5, r5));
  }
  function v2(e3, t4, n4, r4) {
    return [[e3, t4, e3 + n4, t4], [e3 + n4, t4, e3 + n4, t4 + r4], [e3 + n4, t4 + r4, e3, t4 + r4], [e3, t4 + r4, e3, t4]];
  }
  function y2(e3, t4, n4, r4, i5, a5, o4) {
    return u3(e3, t4, n4, r4, i5, a5 * 999999, o4 * 999999);
  }
  function b2(e3, l4, u4, d4, f4 = {}) {
    let { bow: p5 = 0, stretch: m5 = 0.5, stretchMin: h5 = 0, stretchMax: g5 = 420, padStart: _4 = 0, padEnd: v4 = 0, flip: y4 = false, straights: b4 = true } = f4, x3 = i4(e3, l4, u4, d4), S3 = r3(e3, l4, u4, d4), ee2 = c3(e3, l4, u4, d4);
    if (S3 < (_4 + v4) * 2 || p5 === 0 && m5 === 0 || b4 && [0, 1, 1 / 0].includes(ee2)) {
      let t4 = Math.max(0, Math.min(S3 - _4, _4)), n4 = Math.max(0, Math.min(S3 - t4, v4)), [r4, i5] = a4(e3, l4, x3, t4), [s4, c4] = a4(u4, d4, x3 + Math.PI, n4), [f5, p6] = o3(r4, i5, s4, c4, 0.5);
      return [r4, i5, f5, p6, s4, c4, x3, x3, x3];
    }
    let C3 = (s3(x3) % 2 == 0 ? 1 : -1) * (y4 ? -1 : 1), w3 = p5 + t3(S3, [h5, g5], [1, 0], true) * m5, [T2, te] = o3(e3, l4, u4, d4, 0.5), [E2, D2] = o3(e3, l4, u4, d4, 0.5 - w3);
    [E2, D2] = n3(E2, D2, T2, te, Math.PI / 2 * C3);
    let [O2, k2] = a4(e3, l4, i4(e3, l4, E2, D2), _4), [A2, j2] = a4(u4, d4, i4(u4, d4, E2, D2), v4), ne = i4(E2, D2, e3, l4), M2 = i4(E2, D2, u4, d4), [N2, P2] = o3(O2, k2, A2, j2, 0.5), [F2, I] = o3(O2, k2, A2, j2, 0.5 - w3);
    [F2, I] = n3(F2, I, N2, P2, Math.PI / 2 * C3);
    let [L, R] = o3(E2, D2, F2, I, 0.5);
    return [O2, k2, L, R, A2, j2, M2, ne, x3];
  }
  var x = Math.PI;
  var S = x * 2;
  var ee = x / 24;
  function C(e3, t4, n4, r4, i5, a5, o4, s4, c4) {
    let l4 = g3(e3, t4, n4, r4, i5, a5, o4, s4, c4).find((e4) => Number.isFinite(e4[0]) && Number.isFinite(e4[1]));
    if (l4) return [l4[0], l4[1]];
    let u4 = Math.min(i5, i5 + o4), d4 = Math.max(i5, i5 + o4), f4 = Math.min(a5, a5 + s4), p5 = Math.max(a5, a5 + s4), m5 = [];
    if (n4 !== 0) for (let i6 of [u4, d4]) {
      let a6 = (i6 - e3) / n4, o5 = t4 + a6 * r4;
      a6 >= 0 && o5 >= f4 && o5 <= p5 && m5.push([a6, i6, o5]);
    }
    if (r4 !== 0) for (let i6 of [f4, p5]) {
      let a6 = (i6 - t4) / r4, o5 = e3 + a6 * n4;
      a6 >= 0 && o5 >= u4 && o5 <= d4 && m5.push([a6, o5, i6]);
    }
    return m5.sort((e4, t5) => e4[0] - t5[0]), m5.length ? [m5[0][1], m5[0][2]] : [e3, t4];
  }
  function w(e3, a5, c4, u4, f4, g5, v4, y4, b4 = {}) {
    let w3, T2, { bow: te = 0, stretch: E2 = 0.25, stretchMin: D2 = 50, stretchMax: O2 = 420, padStart: k2 = 0, padEnd: A2 = 20, flip: j2 = false, straights: ne = true } = b4, M2 = e3 - k2, N2 = a5 - k2, P2 = c4 + k2 * 2, F2 = u4 + k2 * 2, I = f4 - A2, L = g5 - A2, R = v4 + A2 * 2, z = y4 + A2 * 2, B = e3 + c4 / 2, V = a5 + u4 / 2, H = f4 + v4 / 2, U = g5 + y4 / 2, W = d3(i4(B, V, H, U)), G = r3(B, V, H, U);
    if (G === 0) {
      let [e4, t4] = [B, N2], [n4, r4] = [H, L], [a6, s4] = o3(e4, t4, n4, r4, 0.5), c5 = i4(e4, t4, n4, r4);
      return [e4, t4, a6, s4, n4, r4, c5, c5, c5];
    }
    let K = (s3(W) % 2 == 0 ? -1 : 1) * (j2 ? -1 : 1), q = m3(W);
    q < 1 && q > 0.85 && (q = 0.99);
    let J = l3(M2, N2, P2, F2, I, L, R, z), [re, ie, ae, oe] = h3(M2, N2, P2, F2, k2, I, L, R, z, A2), se = r3(re, ie, ae, oe);
    if (!J && ne && q % 0.5 == 0) {
      let [e4, t4] = o3(re, ie, ae, oe, 0.5);
      return [re, ie, e4, t4, ae, oe, W, W - x, W];
    }
    let Y = J ? t3(se, [0, G], [0, 1], true) : 0, X = 1 - se / G, Z = te + t3(se, [D2, O2], [1, 0], true) * E2, ce = t3(q * q, [0, 1], [x * 0.125, 0], true), le = J ? x * 0.5 * q : t3(X, [0.75, 1], [0, x * 0.5], true) * q, ue = le + ce * (J ? 1 - Y : 1), [de, fe] = p3(+((Y >= 0.5 ? W + x * K : W + Math.max(ee, ue) * K) % S).toPrecision(3)), [pe, me] = C(B, V, de, fe, M2, N2, P2, F2, k2), he = _2(M2, N2, P2, F2, B, V, de, fe), [ge, _e, ve, ye] = he == null ? [pe, me, pe, me] : he, [be, xe] = o3(ge, _e, ve, ye, 0.5), [Q, $] = o3(pe, me, be, xe, J ? Math.max(Y, 0.15) : 0.15);
    if (Z *= 1 + (Math.max(-2, Math.min(X, 2)) * q - Y) / 2, J && (Z = Z < 0 ? Math.min(Z, -0.5) : Math.max(Z, 0.5)), Y >= 0.5) {
      let [e4, t4] = p3(i4(B, V, be, xe));
      [w3, T2] = C(H, U, e4, t4, I, L, R, z, A2);
    } else {
      let e4 = t3(X, [0.75, 1], [0, 1], true), n4 = J ? t3(Y, [0, 1], [0, x / 8], true) : 0, r4 = t3(q * e4, [0, 1], [0, x / 16], true), i5 = x / 12 * X + (r4 + n4) + (le + ce) / 2, [a6, s4] = p3(+((Y >= 0.5 ? W + x * K : W + x - Math.max(i5, ee) * K) % S).toPrecision(3)), [c5, l4] = C(H, U, a6, s4, I, L, R, z, A2), u5 = _2(I, L, R, z, H, U, a6, s4), [d4, f5, m5, h5] = u5 == null ? [c5, l4, c5, l4] : u5, [g6, v5] = o3(d4, f5, m5, h5, 0.5);
      [w3, T2] = o3(c5, l4, g6, v5, 0.25 + Y * 0.25);
    }
    let [Se, Ce] = o3(Q, $, w3, T2, 0.5), [we, Te] = o3(Q, $, w3, T2, Math.max(-1, Math.min(1, 0.5 + Z))), [Ee, De] = n3(we, Te, Se, Ce, x / 2 * K), [Oe, ke] = n3(we, Te, Se, Ce, x / 2 * -K), [Ae, je] = J && r3(Ee, De, H, U) < r3(Oe, ke, H, U) ? [Oe, ke] : [Ee, De], Me = i4(Ae, je, Q, $), Ne = i4(Ae, je, w3, T2);
    return [Q, $, Ae, je, w3, T2, Ne, Me, i4(Q, $, w3, T2)];
  }

  // node_modules/@rougher-stuff/perfect-arrows/bundled/index.mjs
  function p4(e3, t4) {
    return { type: `line`, data: [e3, t4] };
  }
  function m4(e3, t4, n4, r4, i5, a5) {
    return { type: `cubic`, data: [e3, t4, n4, r4, i5, a5] };
  }
  function h4(e3, t4, n4 = false, r4 = false) {
    let i5 = [{ type: `move`, data: [e3.x, e3.y] }, ...t4];
    return r4 && i5.push({ type: `close`, data: [] }), { path: { commands: i5 }, filled: n4 };
  }
  function g4(e3, t4, n4) {
    return { path: { commands: [{ type: `move`, data: [e3.x, e3.y] }, { type: `line`, data: [t4.x, t4.y] }, { type: `line`, data: [n4.x, n4.y] }] }, filled: false };
  }
  function _3(e3, t4, n4) {
    let r4 = 0.5522847498307936, i5 = { x: e3.x, y: e3.y - t4 }, a5 = { x: e3.x + t4, y: e3.y }, o4 = { x: e3.x, y: e3.y + t4 }, s4 = { x: e3.x - t4, y: e3.y };
    return h4(i5, [m4(e3.x + t4 * r4, i5.y, a5.x, e3.y - t4 * r4, a5.x, a5.y), m4(a5.x, e3.y + t4 * r4, e3.x + t4 * r4, o4.y, o4.x, o4.y), m4(e3.x - t4 * r4, o4.y, s4.x, e3.y + t4 * r4, s4.x, s4.y), m4(s4.x, e3.y - t4 * r4, e3.x - t4 * r4, i5.y, i5.x, i5.y)], n4, true);
  }
  function v3(e3, n4, r4) {
    if (!e3 || e3.type === `none`) return [];
    switch (e3.type) {
      case `open-arrow`:
      case `needle`: {
        var i5, a5;
        let o5 = (i5 = e3.size) == null ? 12 : i5, s5 = ((a5 = e3.angle) == null ? e3.type === `needle` ? 16 : 28 : a5) * Math.PI / 180;
        return [g4(r(n4, r4 + Math.PI - s5, o5), n4, r(n4, r4 + Math.PI + s5, o5))];
      }
      case `triangle`: {
        var o4, s4;
        let i6 = (o4 = e3.size) == null ? 10 : o4, a6 = r(n4, r4 + Math.PI, i6), c5 = r(a6, r4 - Math.PI / 2, i6 * 0.55), l5 = r(a6, r4 + Math.PI / 2, i6 * 0.55);
        return [h4(n4, [p4(c5.x, c5.y), p4(l5.x, l5.y)], (s4 = e3.filled) != null && s4, true)];
      }
      case `dot`:
        var c4;
        return [_3(n4, (c4 = e3.radius) == null ? 3 : c4, true)];
      case `circle`:
        var l4;
        return [_3(n4, (l4 = e3.radius) == null ? 4 : l4, false)];
      case `bar`: {
        var u4;
        let i6 = ((u4 = e3.width) == null ? 10 : u4) / 2, a6 = r(n4, r4 - Math.PI / 2, i6), o5 = r(n4, r4 + Math.PI / 2, i6);
        return [h4(a6, [p4(o5.x, o5.y)])];
      }
    }
  }
  function y3(e3, t4, n4) {
    let r4 = [Math.abs(t4.y - e3.y), Math.abs(t4.x - (e3.x + e3.width)), Math.abs(t4.y - (e3.y + e3.height)), Math.abs(t4.x - e3.x)], i5 = 0;
    for (let e4 = 1; e4 < r4.length; e4 += 1) r4[e4] < r4[i5] && (i5 = e4);
    return [-Math.PI / 2, 0, Math.PI / 2, Math.PI][i5] + (n4 ? 0 : Math.PI);
  }
  function b3(e3, t4) {
    let n4 = e3.commands;
    for (let e4 = t4 ? 1 : n4.length - 1; t4 ? e4 < n4.length : e4 > 0; e4 += t4 ? 1 : -1) {
      let r4 = n4[e4];
      if (r4.type === `move` || r4.type === `close`) continue;
      let i5 = e4 - 1;
      for (; i5 >= 0 && n4[i5].type === `close`; ) --i5;
      let a5 = n4[i5];
      if (!a5 || a5.type === `close`) continue;
      let o4 = a5.type === `cubic` ? a5.data[4] : a5.data[0], s4 = a5.type === `cubic` ? a5.data[5] : a5.data[1], c4 = r4.type === `cubic` ? r4.data[4] : r4.data[0], l4 = r4.type === `cubic` ? r4.data[5] : r4.data[1], u4 = !t4 && r4.type === `cubic` ? r4.data[2] : o4, d4 = !t4 && r4.type === `cubic` ? r4.data[3] : s4, f4 = t4 && r4.type === `cubic` ? r4.data[0] : c4, p5 = t4 && r4.type === `cubic` ? r4.data[1] : l4;
      if ((f4 - u4) ** 2 + (p5 - d4) ** 2 > 1e-14) return Math.atan2(p5 - d4, f4 - u4);
    }
    return 0;
  }
  function x2(t4, r4, i5, a5) {
    let o4 = t(t4, r4);
    if (o4 < 1e-9) return [{ x: t4.x, y: t4.y }, { x: r4.x, y: r4.y }];
    let s4 = Math.max(0, i5), c4 = Math.max(0, a5), l4 = s4 + c4, u4 = Math.min(l4, o4 * 0.9), d4 = l4 > 0 ? u4 / l4 : 0;
    return [n(t4, r4, s4 * d4 / o4), n(r4, t4, c4 * d4 / o4)];
  }
  function S2(e3, n4, r4, i5, a5, o4, s4) {
    var c4, u4, d4, f4, p5, m5, h5, g5, _4, S3, C3, w3, T2, E2, D2, O2;
    let [k2, A2] = x2(n4, r4, (c4 = (u4 = e3.padding) == null ? void 0 : u4.start) == null ? 0 : c4, (d4 = (f4 = e3.padding) == null ? void 0 : f4.end) == null ? 0 : d4), j2 = (p5 = (m5 = e3.routing) == null ? void 0 : m5.startRect) == null ? i5 : p5, M2 = (h5 = (g5 = e3.routing) == null ? void 0 : g5.endRect) == null ? a5 : h5, N2 = { start: k2, end: A2, startTangentHint: (_4 = (S3 = (C3 = e3.routing) == null ? void 0 : C3.startDirection) == null ? o4 : S3) == null ? j2 ? y3(j2, k2, true) : void 0 : _4, endTangentHint: (w3 = (T2 = (E2 = e3.routing) == null ? void 0 : E2.endDirection) == null ? s4 : T2) == null ? M2 ? y3(M2, A2, false) : void 0 : w3 }, P2 = y(N2, e3.route), F2 = b3(P2, true), I = b3(P2, false), L = Math.max(0, (D2 = e3.endpointOverlap) == null ? 0 : D2);
    return { body: P2, start: k2, end: A2, startTangent: F2, endTangent: I, startDecorations: v3(e3.start, L ? r(k2, F2, L) : k2, F2 + Math.PI), endDecorations: v3((O2 = e3.end) == null ? { type: `open-arrow` } : O2, L ? r(A2, I, -L) : A2, I) };
  }
  function C2(e3) {
    let t4 = e3;
    return t4.bounds = p(e3.body, e3.startDecorations, e3.endDecorations), t4;
  }
  function w2(e3) {
    return C2(S2(e3, e3.from, e3.to));
  }
  function T(e3) {
    return S2(e3, e3.from, e3.to);
  }
  function E(t4) {
    let n4 = m(t4.from), r4 = m(t4.to), i5 = t(n4, r4) < 1e-9;
    return [g(t4.from, i5 ? { x: r4.x + 1, y: r4.y } : r4), g(t4.to, i5 ? { x: n4.x - 1, y: n4.y } : n4)];
  }
  function D(e3) {
    let [t4, n4] = E(e3);
    return C2(S2(e3, t4, n4, e3.from, e3.to));
  }
  function O(e3) {
    let [t4, n4] = E(e3);
    return S2(e3, t4, n4, e3.from, e3.to);
  }
  function k(e3, t4, n4) {
    let r4 = Math.cos(-e3.rotation), i5 = Math.sin(-e3.rotation), a5 = t4.x - e3.center.x, o4 = t4.y - e3.center.y, s4 = { x: a5 * r4 - o4 * i5, y: a5 * i5 + o4 * r4 };
    return y3({ x: -e3.width / 2, y: -e3.height / 2, width: e3.width, height: e3.height }, s4, n4) + e3.rotation;
  }
  function A(t4) {
    let n4 = t4.from.center, r4 = t4.to.center, i5 = t(n4, r4) < 1e-9;
    return [h(t4.from, i5 ? { x: r4.x + 1, y: r4.y } : r4), h(t4.to, i5 ? { x: n4.x - 1, y: n4.y } : n4)];
  }
  function j(e3) {
    let [t4, n4] = A(e3);
    return C2(S2(e3, t4, n4, void 0, void 0, k(e3.from, t4, true), k(e3.to, n4, false)));
  }
  function M(e3) {
    let [t4, n4] = A(e3);
    return S2(e3, t4, n4, void 0, void 0, k(e3.from, t4, true), k(e3.to, n4, false));
  }
  function N(e3) {
    return s(e3);
  }
  function P(e3) {
    return e3.map((e4) => s(e4.path));
  }
  function F(e3, t4 = {}) {
    return c(e3, t4.tolerance);
  }
  return __toCommonJS(index_exports);
})();
