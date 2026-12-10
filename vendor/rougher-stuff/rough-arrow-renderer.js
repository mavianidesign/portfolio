var RoughArrowRenderer = (() => {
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

  // rough-arrow-renderer-entry.js
  var rough_arrow_renderer_entry_exports = {};
  __export(rough_arrow_renderer_entry_exports, {
    RoughGenerator: () => N2
  });

  // local-roughjs:C:\Users\mfreitasa\OneDrive\Documents\Documentos pessoais\Porfólio\site\node_modules\@rougher-stuff\roughjs\bundled\operations-Cs2yQA65.mjs
  function e() {
    return [];
  }
  function n(e4, t3) {
    if (!t3) return Object.is(e4, -0) ? `0` : String(e4);
    let n4 = Math.round(e4 * t3) / t3;
    return Object.is(n4, -0) ? `0` : String(n4);
  }
  function i(e4, t3) {
    return a(e4, t3);
  }
  function a(e4, t3) {
    if (t3 !== void 0) {
      let r4 = 10 ** t3, i4 = ``;
      for (let t4 of e4.commands) i4 && (i4 += ` `), t4.type === `move` ? i4 += `M ${n(t4.data[0], r4)} ${n(t4.data[1], r4)}` : t4.type === `line` ? i4 += `L ${n(t4.data[0], r4)} ${n(t4.data[1], r4)}` : t4.type === `cubic` ? i4 += `C ${n(t4.data[0], r4)} ${n(t4.data[1], r4)} ${n(t4.data[2], r4)} ${n(t4.data[3], r4)} ${n(t4.data[4], r4)} ${n(t4.data[5], r4)}` : i4 += `Z`;
      return i4;
    }
    let r3 = ``;
    for (let t4 of e4.commands) t4.type === `move` ? r3 += `M${t4.data[0]} ${t4.data[1]} ` : t4.type === `line` ? r3 += `L${t4.data[0]} ${t4.data[1]} ` : t4.type === `cubic` ? r3 += `C${t4.data[0]} ${t4.data[1]}, ${t4.data[2]} ${t4.data[3]}, ${t4.data[4]} ${t4.data[5]} ` : r3 += `Z `;
    return r3.trim();
  }
  function o(e4) {
    let t3 = false;
    return { commands: e4.commands.filter((e5) => e5.type !== `move` || !t3 && (t3 = true, true)) };
  }
  function s(e4, t3) {
    return { commands: [...e4.commands, ...t3.commands] };
  }
  function c(t3, n4 = e()) {
    return { type: t3, path: { commands: n4 } };
  }

  // local-roughjs:C:\Users\mfreitasa\OneDrive\Documents\Documentos pessoais\Porfólio\site\node_modules\@rougher-stuff\roughjs\bundled\path-vhRGlgM2.mjs
  function n2(e4, t3) {
    let n4 = e4.x - t3.x, r3 = e4.y - t3.y;
    return n4 * n4 + r3 * r3;
  }
  function r(e4, t3) {
    return Math.sqrt(n2(e4, t3));
  }
  function i2(e4) {
    let t3 = e4.x + e4.width, n4 = e4.y + e4.height;
    return { minX: Math.min(e4.x, t3), minY: Math.min(e4.y, n4), maxX: Math.max(e4.x, t3), maxY: Math.max(e4.y, n4) };
  }
  function o2(e4, t3, r3) {
    let i4 = n2(t3, r3);
    if (i4 === 0) return n2(e4, t3);
    let a4 = Math.max(0, Math.min(1, ((e4.x - t3.x) * (r3.x - t3.x) + (e4.y - t3.y) * (r3.y - t3.y)) / i4)), o4 = t3.x + (r3.x - t3.x) * a4, s4 = t3.y + (r3.y - t3.y) * a4, c4 = e4.x - o4, l3 = e4.y - s4;
    return c4 * c4 + l3 * l3;
  }
  function s2(e4, t3, n4, r3, i4, a4) {
    let o4 = i4 - n4, s4 = a4 - r3, c4 = o4 * o4 + s4 * s4;
    if (c4 === 0) {
      let i5 = e4 - n4, a5 = t3 - r3;
      return i5 * i5 + a5 * a5;
    }
    let l3 = Math.max(0, Math.min(1, ((e4 - n4) * o4 + (t3 - r3) * s4) / c4)), u3 = e4 - (n4 + o4 * l3), d2 = t3 - (r3 + s4 * l3);
    return u3 * u3 + d2 * d2;
  }
  function c2(e4, t3, n4, r3, i4, a4, o4, l3, u3, d2, f3) {
    if (f3 === 12 || s2(r3, i4, t3, n4, l3, u3) <= d2 && s2(a4, o4, t3, n4, l3, u3) <= d2) {
      e4.push({ x: l3, y: u3 });
      return;
    }
    let p2 = (t3 + r3) / 2, m3 = (n4 + i4) / 2, h3 = (r3 + a4) / 2, g3 = (i4 + o4) / 2, _3 = (a4 + l3) / 2, v2 = (o4 + u3) / 2, y2 = (p2 + h3) / 2, b3 = (m3 + g3) / 2, x3 = (h3 + _3) / 2, S2 = (g3 + v2) / 2, C2 = (y2 + x3) / 2, w3 = (b3 + S2) / 2;
    c2(e4, t3, n4, p2, m3, y2, b3, C2, w3, d2, f3 + 1), c2(e4, C2, w3, x3, S2, _3, v2, l3, u3, d2, f3 + 1);
  }
  function l(e4, t3, n4, r3, i4, a4, o4, c4, u3, d2, f3) {
    if (f3 === 12 || s2(r3, i4, t3, n4, c4, u3) <= d2 && s2(a4, o4, t3, n4, c4, u3) <= d2) {
      e4.push(c4, u3);
      return;
    }
    let p2 = (t3 + r3) / 2, m3 = (n4 + i4) / 2, h3 = (r3 + a4) / 2, g3 = (i4 + o4) / 2, _3 = (a4 + c4) / 2, v2 = (o4 + u3) / 2, y2 = (p2 + h3) / 2, b3 = (m3 + g3) / 2, x3 = (h3 + _3) / 2, S2 = (g3 + v2) / 2, C2 = (y2 + x3) / 2, w3 = (b3 + S2) / 2;
    l(e4, t3, n4, p2, m3, y2, b3, C2, w3, d2, f3 + 1), l(e4, C2, w3, x3, S2, _3, v2, c4, u3, d2, f3 + 1);
  }
  function u(e4, t3) {
    let n4 = [], r3 = (i4, a4) => {
      let o4 = i4 * 2, c4 = a4 * 2, l3 = 0, u3 = i4;
      for (let t4 = i4 + 1; t4 < a4; t4++) {
        let n5 = t4 * 2, r4 = s2(e4[n5], e4[n5 + 1], e4[o4], e4[o4 + 1], e4[c4], e4[c4 + 1]);
        r4 > l3 && (l3 = r4, u3 = t4);
      }
      l3 > t3 * t3 ? (r3(i4, u3), r3(u3, a4)) : (n4.length || n4.push({ x: e4[o4], y: e4[o4 + 1] }), n4.push({ x: e4[c4], y: e4[c4 + 1] }));
    };
    return r3(0, e4.length / 2 - 1), n4;
  }
  function f(e4, t3, n4, r3, i4) {
    c2(e4, t3, n4, r3.data[0], r3.data[1], r3.data[2], r3.data[3], r3.data[4], r3.data[5], i4, 0);
  }
  function m(e4, t3, n4 = 0.5, r3) {
    let i4 = [{ x: e4.x, y: e4.y }], a4 = Math.max(1e-4, n4), o4 = a4 * a4, s4 = e4.x, c4 = e4.y;
    for (let e5 of t3) f(i4, s4, c4, e5, o4), s4 = e5.data[4], c4 = e5.data[5];
    return r3 && r3 > 0 ? g(i4, r3) : i4;
  }
  function h(e4, t3 = 0.5, n4, r3 = 0) {
    if (e4.length < 2) return e4.map((e5) => ({ x: e5.x, y: e5.y }));
    let i4 = [e4[0].x, e4[0].y], a4 = 1 - r3, o4 = Math.max(1e-4, t3), s4 = o4 * o4;
    for (let t4 = 0; t4 + 1 < e4.length; t4++) {
      let n5 = e4[t4 ? t4 - 1 : 0], r4 = e4[t4], o5 = e4[t4 + 1], c5 = e4[t4 + 2] || o5;
      l(i4, r4.x, r4.y, r4.x + (a4 * o5.x - a4 * n5.x) / 6, r4.y + (a4 * o5.y - a4 * n5.y) / 6, o5.x + (a4 * r4.x - a4 * c5.x) / 6, o5.y + (a4 * r4.y - a4 * c5.y) / 6, o5.x, o5.y, s4, 0);
    }
    if (n4 && n4 > 0) return u(i4, n4);
    let c4 = Array(i4.length / 2);
    for (let e5 = 0; e5 < c4.length; e5++) c4[e5] = { x: i4[e5 * 2], y: i4[e5 * 2 + 1] };
    return c4;
  }
  function g(e4, t3) {
    if (e4.length <= 2) return e4.map((e5) => ({ x: e5.x, y: e5.y }));
    let n4 = [], r3 = (i4, a4) => {
      let s4 = 0, c4 = i4;
      for (let t4 = i4 + 1; t4 < a4; t4 += 1) {
        let n5 = o2(e4[t4], e4[i4], e4[a4]);
        n5 > s4 && (s4 = n5, c4 = t4);
      }
      s4 > t3 * t3 ? (r3(i4, c4), r3(c4, a4)) : (n4.length || n4.push({ x: e4[i4].x, y: e4[i4].y }), n4.push({ x: e4[a4].x, y: e4[a4].y }));
    };
    return r3(0, e4.length - 1), n4;
  }
  function _(e4, t3 = 0) {
    if (e4.length < 3) throw Error(`A curve must have at least three points.`);
    if (e4.length === 3) return { start: { x: e4[0].x, y: e4[0].y }, segments: [{ type: `cubic`, data: [e4[1].x, e4[1].y, e4[2].x, e4[2].y, e4[2].x, e4[2].y] }] };
    let n4 = [e4[0], ...e4, e4[e4.length - 1]], r3 = 1 - t3, i4 = [];
    for (let e5 = 1; e5 + 2 < n4.length; e5 += 1) {
      let t4 = n4[e5], a4 = n4[e5 + 1];
      i4.push({ type: `cubic`, data: [t4.x + (r3 * a4.x - r3 * n4[e5 - 1].x) / 6, t4.y + (r3 * a4.y - r3 * n4[e5 - 1].y) / 6, a4.x + (r3 * t4.x - r3 * n4[e5 + 2].x) / 6, a4.y + (r3 * t4.y - r3 * n4[e5 + 2].y) / 6, a4.x, a4.y] });
    }
    return { start: { x: e4[0].x, y: e4[0].y }, segments: i4 };
  }
  function b(e4, t3 = 0.5, n4) {
    let r3 = [], i4 = Math.max(1e-4, t3), a4 = i4 * i4, o4, s4 = 0, c4 = 0, l3 = 0, u3 = 0, d2 = () => {
      o4 && (r3.push(n4 && n4 > 0 ? g(o4, n4) : o4), o4 = void 0);
    };
    for (let t4 of e4.commands) t4.type === `move` ? (d2(), s4 = l3 = t4.data[0], c4 = u3 = t4.data[1], o4 = [{ x: l3, y: u3 }]) : t4.type === `close` ? (o4 && (l3 !== s4 || u3 !== c4) && o4.push({ x: s4, y: c4 }), l3 = s4, u3 = c4) : (o4 || (s4 = l3, c4 = u3, o4 = [{ x: l3, y: u3 }]), t4.type === `line` ? o4.push({ x: t4.data[0], y: t4.data[1] }) : f(o4, l3, u3, t4, a4), l3 = t4.type === `line` ? t4.data[0] : t4.data[4], u3 = t4.type === `line` ? t4.data[1] : t4.data[5]);
    return d2(), r3;
  }
  function x(e4, t3 = 0.5, n4) {
    let r3 = e4.commands, i4 = r3[0];
    if (!i4 || i4.type !== `move`) return [];
    let a4 = Math.max(1e-4, t3), o4 = a4 * a4, s4 = i4.data[0], c4 = i4.data[1], l3 = s4, u3 = c4, d2 = [{ x: s4, y: c4 }];
    for (let e5 = 1; e5 < r3.length; e5 += 1) {
      let t4 = r3[e5];
      if (t4.type === `move`) break;
      if (t4.type === `close`) {
        (l3 !== s4 || u3 !== c4) && d2.push({ x: s4, y: c4 });
        break;
      }
      t4.type === `line` ? (l3 = t4.data[0], u3 = t4.data[1], d2.push({ x: l3, y: u3 })) : (f(d2, l3, u3, t4, o4), l3 = t4.data[4], u3 = t4.data[5]);
    }
    return n4 && n4 > 0 ? g(d2, n4) : d2;
  }
  function E(e4) {
    let t3 = 0;
    for (let n4 of e4.commands) n4.type === `move` && (t3 += 1);
    return t3;
  }

  // local-roughjs:C:\Users\mfreitasa\OneDrive\Documents\Documentos pessoais\Porfólio\site\node_modules\@rougher-stuff\roughjs\bundled\math.mjs
  function e2() {
    return Math.floor(Math.random() * 2 ** 31);
  }
  var t = class {
    constructor(e4) {
      this.seed = e4;
    }
    next() {
      return this.seed ? (2 ** 31 - 1 & (this.seed = Math.imul(48271, this.seed))) / 2 ** 31 : Math.random();
    }
  };

  // local-roughjs:C:\Users\mfreitasa\OneDrive\Documents\Documentos pessoais\Porfólio\site\node_modules\@rougher-stuff\roughjs\bundled\objectSpread2-BhLzUGl9.mjs
  function e3(t3) {
    "@babel/helpers - typeof";
    return e3 = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e4) {
      return typeof e4;
    } : function(e4) {
      return e4 && typeof Symbol == `function` && e4.constructor === Symbol && e4 !== Symbol.prototype ? `symbol` : typeof e4;
    }, e3(t3);
  }
  function t2(t3, n4) {
    if (e3(t3) != `object` || !t3) return t3;
    var r3 = t3[Symbol.toPrimitive];
    if (r3 !== void 0) {
      var i4 = r3.call(t3, n4 || `default`);
      if (e3(i4) != `object`) return i4;
      throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (n4 === `string` ? String : Number)(t3);
  }
  function n3(n4) {
    var r3 = t2(n4, `string`);
    return e3(r3) == `symbol` ? r3 : r3 + ``;
  }
  function r2(e4, t3, r3) {
    return (t3 = n3(t3)) in e4 ? Object.defineProperty(e4, t3, { value: r3, enumerable: true, configurable: true, writable: true }) : e4[t3] = r3, e4;
  }
  function i3(e4, t3) {
    var n4 = Object.keys(e4);
    if (Object.getOwnPropertySymbols) {
      var r3 = Object.getOwnPropertySymbols(e4);
      t3 && (r3 = r3.filter(function(t4) {
        return Object.getOwnPropertyDescriptor(e4, t4).enumerable;
      })), n4.push.apply(n4, r3);
    }
    return n4;
  }
  function a2(e4) {
    for (var t3 = 1; t3 < arguments.length; t3++) {
      var n4 = arguments[t3] == null ? {} : arguments[t3];
      t3 % 2 ? i3(Object(n4), true).forEach(function(t4) {
        r2(e4, t4, n4[t4]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e4, Object.getOwnPropertyDescriptors(n4)) : i3(Object(n4)).forEach(function(t4) {
        Object.defineProperty(e4, t4, Object.getOwnPropertyDescriptor(n4, t4));
      });
    }
    return e4;
  }

  // local-roughjs:C:\Users\mfreitasa\OneDrive\Documents\Documentos pessoais\Porfólio\site\node_modules\@rougher-stuff\roughjs\bundled\renderer-DGG9stXP.mjs
  function a3(e4, t3, n4) {
    let r3 = Math.cos(n4), i4 = Math.sin(n4);
    return [e4 * r3 - t3 * i4, e4 * i4 + t3 * r3];
  }
  function o3(e4, t3, n4, r3, i4, o4, s4, c4, l3) {
    let u3 = Math.abs(i4), d2 = Math.abs(o4);
    if (u3 === 0 || d2 === 0) return [{ type: `cubic`, data: [e4, t3, n4, r3, n4, r3] }];
    if (e4 === n4 && t3 === r3) return [];
    let f3 = Math.PI * s4 / 180, [p2, m3] = a3(e4, t3, -f3), [h3, g3] = a3(n4, r3, -f3), _3 = (p2 - h3) / 2, v2 = (m3 - g3) / 2, y2 = _3 * _3 / (u3 * u3) + v2 * v2 / (d2 * d2);
    y2 > 1 && (y2 = Math.sqrt(y2), u3 *= y2, d2 *= y2);
    let b3 = u3 * u3, x3 = d2 * d2, S2 = b3 * x3 - b3 * v2 * v2 - x3 * _3 * _3, C2 = b3 * v2 * v2 + x3 * _3 * _3, w3 = (c4 === l3 ? -1 : 1) * Math.sqrt(Math.max(0, S2 / C2)), T3 = w3 * u3 * v2 / d2 + (p2 + h3) / 2, E4 = w3 * -d2 * _3 / u3 + (m3 + g3) / 2, D3 = (e5, t4, n5, r4) => (e5 * r4 - t4 * n5 < 0 ? -1 : 1) * Math.acos(Math.max(-1, Math.min(1, (e5 * n5 + t4 * r4) / (Math.hypot(e5, t4) * Math.hypot(n5, r4))))), O3 = (p2 - T3) / u3, k3 = (m3 - E4) / d2, A3 = (h3 - T3) / u3, j3 = (g3 - E4) / d2, M3 = D3(1, 0, O3, k3), N3 = D3(O3, k3, A3, j3);
    !l3 && N3 > 0 && (N3 -= Math.PI * 2), l3 && N3 < 0 && (N3 += Math.PI * 2);
    let P2 = Math.ceil(Math.abs(N3) / (Math.PI * 2 / 3));
    N3 /= P2;
    let F2 = [];
    for (let e5 = 0; e5 < P2; e5 += 1) {
      let t4 = M3 + N3, i5 = 4 / 3 * Math.tan(N3 / 4), o5 = Math.cos(M3), s5 = Math.sin(M3), c5 = Math.cos(t4), l4 = Math.sin(t4), p3 = [T3 + u3 * (o5 - i5 * s5), E4 + d2 * (s5 + i5 * o5)], m4 = [T3 + u3 * (c5 + i5 * l4), E4 + d2 * (l4 - i5 * c5)], h4 = [T3 + u3 * c5, E4 + d2 * l4], g4 = a3(p3[0], p3[1], f3), _4 = a3(m4[0], m4[1], f3), v3 = a3(h4[0], h4[1], f3);
      F2.push({ type: `cubic`, data: [g4[0], g4[1], _4[0], _4[1], e5 === P2 - 1 ? n4 : v3[0], e5 === P2 - 1 ? r3 : v3[1]] }), M3 = t4;
    }
    return F2;
  }
  var s3 = { A: 7, C: 6, H: 1, L: 2, M: 2, Q: 4, S: 4, T: 2, V: 1, Z: 0 };
  var c3 = /[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?/y;
  function l2(e4, t3) {
    let n4 = t3;
    for (; n4 < e4.length; ) {
      let t4 = e4.charCodeAt(n4);
      if (t4 === 32 || t4 === 9 || t4 === 13 || t4 === 10 || t4 === 44) n4 += 1;
      else break;
    }
    return n4;
  }
  function u2(e4) {
    let t3 = [], n4 = false, r3 = 0, i4 = 0, a4 = 0, u3 = 0, d2 = 0, f3 = 0, p2 = ``, m3 = l2(e4, 0), h3 = ``;
    for (; m3 < e4.length && (m3 = l2(e4, m3), !(m3 >= e4.length)); ) {
      let g3 = `aAcChHlLmMqQsStTvVzZ`.includes(e4[m3]);
      g3 ? (h3 = e4[m3], m3 += 1) : h3 || (h3 = `M`);
      let _3 = h3.toUpperCase(), v2 = s3[_3];
      if (v2 === void 0 || !g3 && v2 === 0) throw Error(`Bad SVG path command: ${h3}`);
      let y2 = Array(v2);
      for (let t4 = 0; t4 < v2; t4 += 1) {
        m3 = l2(e4, m3), c3.lastIndex = m3;
        let n5 = c3.exec(e4);
        if (!n5) throw Error(m3 >= e4.length ? `Path data ended short` : `Parameter is not a number: ${h3}`);
        let r4 = Number(n5[0]);
        if (!Number.isFinite(r4)) throw Error(`Path coordinates must be finite`);
        y2[t4] = r4 === 0 ? 0 : r4, m3 = c3.lastIndex;
      }
      let b3 = h3 !== _3, x3 = (e5) => y2[e5] + (b3 ? e5 % 2 ? u3 : a4 : 0);
      if (_3 === `M`) a4 = x3(0), u3 = x3(1), r3 = a4, i4 = u3, t3.push({ type: `move`, data: [a4, u3] }), n4 = true, h3 = b3 ? `l` : `L`;
      else switch (n4 || (r3 = a4, i4 = u3, t3.push({ type: `move`, data: [a4, u3] }), n4 = true), _3) {
        case `L`:
          a4 = x3(0), u3 = x3(1), t3.push({ type: `line`, data: [a4, u3] });
          break;
        case `H`:
          a4 = y2[0] + (b3 ? a4 : 0), t3.push({ type: `line`, data: [a4, u3] });
          break;
        case `V`:
          u3 = y2[0] + (b3 ? u3 : 0), t3.push({ type: `line`, data: [a4, u3] });
          break;
        case `C`: {
          let e5 = x3(0), n5 = x3(1), r4 = x3(2), i5 = x3(3);
          a4 = x3(4), u3 = x3(5), t3.push({ type: `cubic`, data: [e5, n5, r4, i5, a4, u3] }), d2 = r4, f3 = i5;
          break;
        }
        case `S`: {
          let e5 = p2 === `C` || p2 === `S`, n5 = e5 ? 2 * a4 - d2 : a4, r4 = e5 ? 2 * u3 - f3 : u3, i5 = x3(0), o4 = x3(1);
          a4 = x3(2), u3 = x3(3), t3.push({ type: `cubic`, data: [n5, r4, i5, o4, a4, u3] }), d2 = i5, f3 = o4;
          break;
        }
        case `Q`:
        case `T`: {
          let e5 = _3 === `T`, n5 = p2 === `Q` || p2 === `T`, r4 = e5 ? n5 ? 2 * a4 - d2 : a4 : x3(0), i5 = e5 ? n5 ? 2 * u3 - f3 : u3 : x3(1), o4 = x3(e5 ? 0 : 2), s4 = x3(e5 ? 1 : 3);
          t3.push({ type: `cubic`, data: [a4 + 2 * (r4 - a4) / 3, u3 + 2 * (i5 - u3) / 3, o4 + 2 * (r4 - o4) / 3, s4 + 2 * (i5 - s4) / 3, o4, s4] }), d2 = r4, f3 = i5, a4 = o4, u3 = s4;
          break;
        }
        case `A`: {
          let e5 = y2[5] + (b3 ? a4 : 0), n5 = y2[6] + (b3 ? u3 : 0), r4 = o3(a4, u3, e5, n5, y2[0], y2[1], y2[2], y2[3], y2[4]);
          for (let e6 of r4) t3.push(e6);
          a4 = e5, u3 = n5;
          break;
        }
        case `Z`:
          t3.push({ type: `close`, data: [] }), a4 = r3, u3 = i4, n4 = false, h3 = ``;
      }
      p2 = _3;
    }
    return { commands: t3 };
  }
  function d(e4, t3, n4, r3, i4, a4) {
    let o4 = Math.max(Math.abs(t3), Math.abs(n4), Math.abs(r3), 1);
    Math.abs(n4 - t3) <= 2 ** -52 * o4 * 32 || e4(t3 * i4 + r3 * a4, -t3 * a4 + r3 * i4, n4 * i4 + r3 * a4, -n4 * a4 + r3 * i4);
  }
  function f2(e4, t3, n4, r3) {
    if (!e4.length) return;
    let i4 = e4[0].x * n4 - e4[0].y * r3, a4 = e4[0].x * r3 + e4[0].y * n4, o4 = i4, s4 = a4;
    for (let c4 = 1; c4 <= e4.length; c4 += 1) {
      let l3 = e4[c4], u3 = l3 ? l3.x * n4 - l3.y * r3 : i4, d2 = l3 ? l3.x * r3 + l3.y * n4 : a4;
      if (s4 !== d2) {
        let e5 = s4 < d2, n5 = e5 ? o4 : u3, r4 = e5 ? s4 : d2, i5 = e5 ? u3 : o4, a5 = e5 ? d2 : s4;
        t3.push({ ymin: r4, ymax: a5, x: n5, inverseSlope: (i5 - n5) / (a5 - r4), winding: e5 ? 1 : -1 });
      }
      o4 = u3, s4 = d2;
    }
  }
  function p(e4, t3, n4 = 0, r3 = `evenodd`, i4 = 1) {
    let a4 = [];
    return m2(e4, t3, n4, r3, i4, (e5, t4, n5, r4) => {
      a4.push({ from: { x: e5, y: t4 }, to: { x: n5, y: r4 } });
    }), a4;
  }
  function m2(e4, t3, n4 = 0, r3 = `evenodd`, i4 = 1, a4) {
    if (!Number.isFinite(t3)) throw RangeError(`hatch gap must be finite`);
    if (!Number.isFinite(n4)) throw RangeError(`hatch angle must be finite`);
    if (!Number.isFinite(i4)) throw RangeError(`hatch step must be finite`);
    for (let t4 = 0; t4 < e4.length; t4 += 1) {
      let n5 = e4[t4];
      for (let e5 = 0; e5 < n5.length; e5 += 1) {
        let r4 = n5[e5];
        if (!Number.isFinite(r4.x) || !Number.isFinite(r4.y)) throw RangeError(`contours[${t4}][${e5}] must be finite`);
      }
    }
    let o4 = Math.max(t3, 0.1), s4 = Math.max(i4, 1e-4), c4 = Math.cos(n4), l3 = Math.sin(n4), u3 = [];
    for (let t4 of e4) f2(t4, u3, c4, l3);
    if (u3.sort((e5, t4) => e5.ymin - t4.ymin || e5.x - t4.x || e5.ymax - t4.ymax), !u3.length) return;
    let p2 = [], m3 = 0, h3 = u3[0].ymin, g3 = h3, _3 = 0;
    for (; p2.length || m3 < u3.length; ) {
      if (++_3 > 1e7) throw RangeError(`hachure scan exceeded the iteration safety limit`);
      for (; m3 < u3.length && u3[m3].ymin <= h3; ) {
        let e6 = u3[m3++];
        e6.x += (h3 - e6.ymin) * e6.inverseSlope, p2.push(e6);
      }
      let e5 = 0;
      for (let t4 = 0; t4 < p2.length; t4++) {
        let n5 = p2[t4];
        n5.ymax > h3 && (p2[e5++] = n5);
      }
      if (p2.length = e5, p2.sort((e6, t4) => e6.x - t4.x || e6.winding - t4.winding), h3 + 1e-9 >= g3) {
        if (r3 === `evenodd`) for (let e6 = 0; e6 + 1 < p2.length; e6 += 2) d(a4, p2[e6].x, p2[e6 + 1].x, h3, c4, l3);
        else {
          let e6 = 0, t4;
          for (let n5 of p2) {
            let r4 = e6;
            e6 += n5.winding, r4 === 0 && e6 !== 0 ? t4 = n5.x : r4 !== 0 && e6 === 0 && t4 !== void 0 && (d(a4, t4, n5.x, h3, c4, l3), t4 = void 0);
          }
        }
        g3 += o4;
      }
      h3 += s4;
      for (let e6 of p2) e6.x += s4 * e6.inverseSlope;
    }
  }
  function h2(e4, t3) {
    let { angle: n4, gap: r3, skipOffset: i4 } = _2(t3);
    return p(e4, r3, n4, t3.fillRule, i4);
  }
  function g2(e4, t3, n4) {
    let { angle: r3, gap: i4, skipOffset: a4 } = _2(t3);
    m2(e4, i4, r3, t3.fillRule, a4, n4);
  }
  function _2(e4) {
    let t3 = e4.hachureAngle + 90, n4 = e4.hachureGap;
    n4 < 0 && (n4 = e4.strokeWidth * 4), n4 = Math.round(Math.max(n4, 0.1));
    let i4 = 1;
    return e4.roughness >= 1 && (e4.randomizer || (e4.randomizer = new t(e4.seed || 0)), e4.randomizer.next() > 0.7 && (i4 = n4)), { angle: t3 * Math.PI / 180, gap: n4, skipOffset: i4 || 1 };
  }
  function v(e4) {
    return Math.max(0, Math.min(1, e4));
  }
  function y(e4, t3) {
    let n4 = Math.imul(e4 ^ 2654435769, 2246822507) ^ Math.imul(t3 + 1, 3266489909);
    return n4 ^= n4 >>> 16, n4 = Math.imul(n4, 2146121005), n4 ^= n4 >>> 15, (n4 >>> 0) / 4294967296;
  }
  function b2(e4, t3) {
    let n4 = t3.angle * Math.PI / 180, r3 = Math.cos(n4), i4 = Math.sin(n4), a4 = 1 / 0, o4 = -1 / 0;
    for (let t4 of e4) for (let e5 of t4) {
      let t5 = e5.x * r3 + e5.y * i4;
      a4 = Math.min(a4, t5), o4 = Math.max(o4, t5);
    }
    let s4 = o4 - a4;
    return (e5, n5) => {
      let o5 = s4 <= 1e-9 ? 0.5 : (e5 * r3 + n5 * i4 - a4) / s4;
      return v(t3.from + (t3.to - t3.from) * Math.max(0, Math.min(1, o5)));
    };
  }
  function x2(e4) {
    return (t3, n4) => {
      let r3 = Math.hypot(t3 - e4.center.x, n4 - e4.center.y), i4 = Math.max(0, Math.min(1, r3 / e4.radius));
      return v(e4.from + (e4.to - e4.from) * i4);
    };
  }
  function S(e4, t3) {
    let n4 = t3.fillDensity;
    if (!n4) return;
    let r3 = Math.max(n4.from, n4.to);
    return { maximum: r3, sample: n4.type === `linear` ? b2(e4, n4) : x2(n4), accept: (e5, n5) => r3 > 0 && y(t3.seed || 0, n5) <= v(e5) / r3 };
  }
  function C(e4, t3) {
    if (!t3) return e4;
    let n4 = e4.hachureGap < 0 ? e4.strokeWidth * 4 : e4.hachureGap;
    return a2(a2({}, e4), {}, { hachureGap: t3.maximum > 0 ? Math.max(0.1, n4 / t3.maximum) : n4 });
  }
  var w = class {
    constructor(e4) {
      this.helper = e4;
    }
    fillPolygons(e4, t3) {
      return this._fillPolygons(e4, t3);
    }
    _fillPolygons(n4, r3) {
      let i4 = e(), a4 = S(n4, r3);
      if (!a4) return g2(n4, r3, (e4, t3, n5, a5) => {
        this.helper.doubleLineOps(e4, t3, n5, a5, r3, i4);
      }), c(`fillSketch`, i4);
      let o4 = C(r3, a4), s4 = 0;
      return g2(n4, o4, (e4, t3, n5, o5) => {
        let c4 = a4.accept(a4.sample((e4 + n5) / 2, (t3 + o5) / 2), s4);
        s4 += 1, c4 && this.helper.doubleLineOps(e4, t3, n5, o5, r3, i4);
      }), c(`fillSketch`, i4);
    }
    renderLines(t3, n4) {
      let r3 = e();
      for (let e4 of t3) this.helper.doubleLineOps(e4.from.x, e4.from.y, e4.to.x, e4.to.y, n4, r3);
      return r3;
    }
  };
  function T(e4) {
    return Math.sqrt((e4.from.x - e4.to.x) ** 2 + (e4.from.y - e4.to.y) ** 2);
  }
  var E2 = class extends w {
    fillPolygons(e4, n4) {
      let r3 = n4.hachureGap;
      r3 < 0 && (r3 = n4.strokeWidth * 4), r3 = Math.max(r3, 0.1);
      let i4 = h2(e4, Object.assign({}, n4, { hachureGap: r3 })), a4 = Math.PI / 180 * n4.hachureAngle, o4 = [], s4 = r3 * 0.5 * Math.cos(a4), c4 = r3 * 0.5 * Math.sin(a4);
      for (let { from: e5, to: t3 } of i4) T({ from: e5, to: t3 }) && o4.push({ from: { x: e5.x - s4, y: e5.y + c4 }, to: t3 }, { from: { x: e5.x + s4, y: e5.y - c4 }, to: t3 });
      return c(`fillSketch`, this.renderLines(o4, n4));
    }
  };
  var D = class extends w {
    fillPolygons(e4, t3) {
      let r3 = this._fillPolygons(e4, t3), i4 = Object.assign({}, t3, { hachureAngle: t3.hachureAngle + 90 }), a4 = this._fillPolygons(e4, i4);
      return { type: r3.type, path: s(r3.path, a4.path) };
    }
  };
  var O = class {
    constructor(e4) {
      this.helper = e4;
    }
    fillPolygons(e4, t3) {
      let n4 = S(e4, t3);
      if (!n4) {
        let n5 = h2(e4, Object.assign({}, t3, { hachureAngle: 0 }));
        return this.dotsOnLines(n5, t3);
      }
      t3 = Object.assign({}, C(t3, n4), { hachureAngle: 0 });
      let r3 = h2(e4, t3);
      return this.densityDotsOnLines(r3, t3, n4);
    }
    dotsOnLines(n4, r3) {
      let i4 = r3.hachureGap;
      i4 < 0 && (i4 = r3.strokeWidth * 4), i4 = Math.max(i4, 0.1);
      let a4 = e(), o4 = r3.fillWeight;
      o4 < 0 && (o4 = r3.strokeWidth / 2);
      let s4 = i4 / 4;
      for (let e4 of n4) {
        let t3 = T(e4), n5 = t3 / i4, c4 = Math.ceil(n5) - 1, l3 = t3 - c4 * i4, u3 = (e4.from.x + e4.to.x) / 2 - i4 / 4, d2 = Math.min(e4.from.y, e4.to.y);
        for (let e5 = 0; e5 < c4; e5++) {
          let t4 = d2 + l3 + e5 * i4, n6 = u3 + this.helper.randOffsetWithRange(-s4, s4, r3), c5 = t4 + this.helper.randOffsetWithRange(-s4, s4, r3);
          this.helper.ellipse(n6, c5, o4, o4, r3, a4);
        }
      }
      return c(`fillSketch`, a4);
    }
    densityDotsOnLines(n4, r3, i4) {
      let a4 = Math.max(r3.hachureGap < 0 ? r3.strokeWidth * 4 : r3.hachureGap, 0.1), o4 = r3.fillWeight < 0 ? r3.strokeWidth / 2 : r3.fillWeight, s4 = a4 / 4, c4 = e(), l3 = 0;
      for (let e4 of n4) {
        let t3 = T(e4), n5 = Math.ceil(t3 / a4) - 1, u3 = t3 - n5 * a4, d2 = (e4.from.x + e4.to.x) / 2 - a4 / 4, f3 = Math.min(e4.from.y, e4.to.y);
        for (let e5 = 0; e5 < n5; e5++) {
          let t4 = f3 + u3 + e5 * a4, n6 = i4.accept(i4.sample(d2, t4), l3);
          if (l3 += 1, !n6) continue;
          let p2 = d2 + this.helper.randOffsetWithRange(-s4, s4, r3), m3 = t4 + this.helper.randOffsetWithRange(-s4, s4, r3);
          this.helper.ellipse(p2, m3, o4, o4, r3, c4);
        }
      }
      return c(`fillSketch`, c4);
    }
  };
  var k = class {
    constructor(e4) {
      this.helper = e4;
    }
    fillPolygons(e4, n4) {
      let r3 = h2(e4, n4);
      return c(`fillSketch`, this.dashedLine(r3, n4));
    }
    dashedLine(t3, n4) {
      let r3 = n4.dashOffset < 0 ? n4.hachureGap < 0 ? n4.strokeWidth * 4 : n4.hachureGap : n4.dashOffset, i4 = n4.dashGap < 0 ? n4.hachureGap < 0 ? n4.strokeWidth * 4 : n4.hachureGap : n4.dashGap, a4 = e();
      return t3.forEach((e4) => {
        let t4 = T(e4), o4 = Math.floor(t4 / (r3 + i4)), s4 = (t4 + i4 - o4 * (r3 + i4)) / 2, c4 = e4.from, l3 = e4.to;
        c4.x > l3.x && (c4 = e4.to, l3 = e4.from);
        let u3 = Math.atan2(l3.y - c4.y, l3.x - c4.x), d2 = Math.cos(u3), f3 = Math.sin(u3), p2 = s4 * d2, m3 = s4 * f3, h3 = r3 + i4;
        for (let e5 = 0; e5 < o4; e5++) {
          let t5 = e5 * h3, i5 = t5 + r3;
          this.helper.doubleLineOps(c4.x + t5 * d2 + p2, c4.y + t5 * f3 + m3, c4.x + i5 * d2 + p2, c4.y + i5 * f3 + m3, n4, a4);
        }
      }), a4;
    }
  };
  var A = class {
    constructor(e4) {
      this.helper = e4;
    }
    fillPolygons(e4, n4) {
      let r3 = n4.hachureGap < 0 ? n4.strokeWidth * 4 : n4.hachureGap, i4 = n4.zigzagOffset < 0 ? r3 : n4.zigzagOffset;
      n4 = Object.assign({}, n4, { hachureGap: r3 + i4 });
      let a4 = h2(e4, n4);
      return c(`fillSketch`, this.zigzagLines(a4, i4, n4));
    }
    zigzagLines(t3, n4, r3) {
      let i4 = e(), a4 = 2 * n4, o4 = Math.sqrt(2 * n4 ** 2);
      return t3.forEach((e4) => {
        let t4 = T(e4), n5 = Math.round(t4 / a4), s4 = e4.from, c4 = e4.to;
        s4.x > c4.x && (s4 = e4.to, c4 = e4.from);
        let l3 = Math.atan2(c4.y - s4.y, c4.x - s4.x), u3 = Math.cos(l3), d2 = Math.sin(l3), f3 = Math.cos(l3 + Math.PI / 4), p2 = Math.sin(l3 + Math.PI / 4);
        for (let e5 = 0; e5 < n5; e5++) {
          let t5 = e5 * a4, n6 = (e5 + 1) * a4, c5 = s4.x + t5 * u3, l4 = s4.y + t5 * d2, m3 = s4.x + n6 * u3, h3 = s4.y + n6 * d2, g3 = c5 + o4 * f3, _3 = l4 + o4 * p2;
          this.helper.doubleLineOps(c5, l4, g3, _3, r3, i4), this.helper.doubleLineOps(g3, _3, m3, h3, r3, i4);
        }
      }), i4;
    }
  };
  var j = {};
  function M(e4, t3) {
    let n4 = e4.fillStyle || `hachure`;
    if (!j[n4]) switch (n4) {
      case `zigzag`:
        j[n4] || (j[n4] = new E2(t3));
        break;
      case `cross-hatch`:
        j[n4] || (j[n4] = new D(t3));
        break;
      case `dots`:
        j[n4] || (j[n4] = new O(t3));
        break;
      case `dashed`:
        j[n4] || (j[n4] = new k(t3));
        break;
      case `zigzag-line`:
        j[n4] || (j[n4] = new A(t3));
        break;
      default:
        n4 = `hachure`, j[n4] || (j[n4] = new w(t3));
    }
    return j[n4];
  }
  function N(e4, t3) {
    return { type: `move`, data: [e4, t3] };
  }
  function P(e4, t3) {
    return { type: `line`, data: [e4, t3] };
  }
  function F(e4, t3, n4, r3, i4, a4) {
    return { type: `cubic`, data: [e4, t3, n4, r3, i4, a4] };
  }
  var ee = { randOffset: U, randOffsetWithRange: W, ellipse: (t3, n4, r3, i4, a4, o4 = e()) => {
    B(t3, n4, a4, R(r3, i4, a4), false, o4);
  }, doubleLineOps: G };
  function te(e4, n4, r3, i4, a4) {
    return c(`path`, X(e4, n4, r3, i4, a4));
  }
  function I(n4, r3, i4) {
    let a4 = (n4 || []).length;
    if (a4 > 2) {
      let o4 = e();
      for (let e4 = 0; e4 < a4 - 1; e4++) X(n4[e4].x, n4[e4].y, n4[e4 + 1].x, n4[e4 + 1].y, i4, false, o4);
      return r3 && X(n4[a4 - 1].x, n4[a4 - 1].y, n4[0].x, n4[0].y, i4, false, o4), c(`path`, o4);
    }
    return a4 === 2 ? te(n4[0].x, n4[0].y, n4[1].x, n4[1].y, i4) : c(`path`);
  }
  function L(e4, t3) {
    return I(e4, true, t3);
  }
  function ne(e4, t3, n4, r3, i4) {
    return L([{ x: e4, y: t3 }, { x: e4 + n4, y: t3 }, { x: e4 + n4, y: t3 + r3 }, { x: e4, y: t3 + r3 }], i4);
  }
  function re(n4, r3) {
    if (n4.length) {
      let i4 = Array.isArray(n4[0]) ? n4 : [n4], a4 = Q(i4[0], 1 * (1 + r3.roughness * 0.2), r3), o4 = r3.disableMultiStroke ? e() : Q(i4[0], 1.5 * (1 + r3.roughness * 0.22), K(r3));
      for (let t3 = 1; t3 < i4.length; t3++) {
        let n5 = i4[t3];
        if (n5.length) {
          let t4 = Q(n5, 1 * (1 + r3.roughness * 0.2), r3), i5 = r3.disableMultiStroke ? e() : Q(n5, 1.5 * (1 + r3.roughness * 0.22), K(r3));
          for (let e4 of t4) e4.type !== `move` && a4.push(e4);
          for (let e4 of i5) e4.type !== `move` && o4.push(e4);
        }
      }
      return c(`path`, a4.concat(o4));
    }
    return c(`path`);
  }
  function R(e4, t3, n4) {
    let r3 = Math.sqrt(Math.PI * 2 * Math.sqrt(((e4 / 2) ** 2 + (t3 / 2) ** 2) / 2)), i4 = Math.ceil(Math.max(n4.curveStepCount, n4.curveStepCount / Math.sqrt(200) * r3)), a4 = Math.PI * 2 / i4, o4 = Math.abs(e4 / 2), s4 = Math.abs(t3 / 2), c4 = 1 - n4.curveFitting;
    return o4 += Y(o4 * c4, n4), s4 += Y(s4 * c4, n4), { increment: a4, rx: o4, ry: s4 };
  }
  function z(n4, r3, i4, a4, o4 = true, s4 = e()) {
    return { estimatedPoints: B(n4, r3, i4, a4, o4, s4), opset: c(`path`, s4) };
  }
  var ae = [];
  function B(e4, t3, n4, r3, i4, a4) {
    let o4 = r3.increment * J(0.1, J(0.4, 1, n4), n4), s4 = ae;
    if (i4) {
      let [i5, c4] = fe(r3.increment, e4, t3, r3.rx, r3.ry, 1, o4, n4);
      s4 = c4, de(i5, null, n4, a4);
    } else $(pe(r3.increment, e4, t3, r3.rx, r3.ry, 1, o4, n4), n4, a4);
    return !n4.disableMultiStroke && n4.roughness !== 0 && $(pe(r3.increment, e4, t3, r3.rx, r3.ry, 1.5, 0, n4), n4, a4), s4;
  }
  function oe(e4, n4, r3, i4, a4, o4, s4, c4, l3) {
    let u3 = e4, d2 = n4, f3 = Math.abs(r3 / 2), p2 = Math.abs(i4 / 2);
    f3 += Y(f3 * 0.01, l3), p2 += Y(p2 * 0.01, l3);
    let m3 = a4, h3 = o4;
    for (; m3 < 0; ) m3 += Math.PI * 2, h3 += Math.PI * 2;
    if (h3 - m3 > Math.PI * 2 && (m3 = 0, h3 = Math.PI * 2), h3 - m3 <= 2 ** -52) return c(`path`);
    let g3 = Math.PI * 2 / l3.curveStepCount, _3 = Math.min(g3 / 2, (h3 - m3) / 2), v2 = me(_3, u3, d2, f3, p2, m3, h3, 1, l3);
    return l3.disableMultiStroke || (v2 = v2.concat(me(_3, u3, d2, f3, p2, m3, h3, 1.5, l3))), s4 && (c4 ? (X(u3, d2, u3 + f3 * Math.cos(m3), d2 + p2 * Math.sin(m3), l3, false, v2), X(u3, d2, u3 + f3 * Math.cos(h3), d2 + p2 * Math.sin(h3), l3, false, v2)) : v2.push(P(u3, d2), P(u3 + f3 * Math.cos(m3), d2 + p2 * Math.sin(m3)))), c(`path`, v2);
  }
  function V(n4, r3) {
    let i4 = e(), a4 = { x: 0, y: 0 }, o4 = a4;
    for (let e4 of n4.commands) e4.type === `move` ? a4 = o4 = { x: e4.data[0], y: e4.data[1] } : e4.type === `line` ? (X(o4.x, o4.y, e4.data[0], e4.data[1], r3, false, i4), o4 = { x: e4.data[0], y: e4.data[1] }) : e4.type === `cubic` ? (he(e4.data[0], e4.data[1], e4.data[2], e4.data[3], e4.data[4], e4.data[5], o4, r3, i4), o4 = { x: e4.data[4], y: e4.data[5] }) : (X(o4.x, o4.y, a4.x, a4.y, r3, false, i4), o4 = a4);
    return c(`path`, i4);
  }
  function le(n4, r3) {
    let i4 = e();
    for (let e4 of n4) if (e4.length) {
      let t3 = r3.maxRandomnessOffset || 0, n5 = e4.length;
      if (n5 > 2) {
        i4.push(N(e4[0].x + Y(t3, r3), e4[0].y + Y(t3, r3)));
        for (let a4 = 1; a4 < n5; a4++) i4.push(P(e4[a4].x + Y(t3, r3), e4[a4].y + Y(t3, r3)));
      }
    }
    return c(`fillPath`, i4);
  }
  function H(e4, t3) {
    return M(t3, ee).fillPolygons(e4, t3);
  }
  function ue(e4, n4, r3, i4, a4, o4, s4) {
    let c4 = e4, l3 = n4, u3 = Math.abs(r3 / 2), d2 = Math.abs(i4 / 2);
    u3 += Y(u3 * 0.01, s4), d2 += Y(d2 * 0.01, s4);
    let f3 = a4, p2 = o4;
    for (; f3 < 0; ) f3 += Math.PI * 2, p2 += Math.PI * 2;
    if (p2 - f3 > Math.PI * 2 && (f3 = 0, p2 = Math.PI * 2), p2 - f3 <= 2 ** -52) return c(`fillSketch`);
    let m3 = (p2 - f3) / s4.curveStepCount, h3 = [];
    for (let e5 = f3; e5 <= p2; e5 += m3) h3.push({ x: c4 + u3 * Math.cos(e5), y: l3 + d2 * Math.sin(e5) });
    return h3.push({ x: c4 + u3 * Math.cos(p2), y: l3 + d2 * Math.sin(p2) }), h3.push({ x: c4, y: l3 }), H([h3], s4);
  }
  function U(e4, t3) {
    return Y(e4, t3);
  }
  function W(e4, t3, n4) {
    return J(e4, t3, n4);
  }
  function G(t3, n4, r3, i4, a4, o4 = e()) {
    return X(t3, n4, r3, i4, a4, true, o4);
  }
  function K(e4) {
    let t3 = a2({}, e4);
    return t3.randomizer = void 0, e4.seed && (t3.seed = e4.seed + 1), t3;
  }
  function q(e4) {
    return e4.randomizer || (e4.randomizer = new t(e4.seed || 0)), e4.randomizer.next();
  }
  function J(e4, t3, n4, r3 = 1) {
    return n4.roughness * r3 * (q(n4) * (t3 - e4) + e4);
  }
  function Y(e4, t3, n4 = 1) {
    return J(-e4, e4, t3, n4);
  }
  function X(t3, n4, r3, i4, a4, o4 = false, s4 = e()) {
    let c4 = o4 ? a4.disableMultiStrokeFill : a4.disableMultiStroke;
    return Z(t3, n4, r3, i4, a4, true, false, s4), c4 || Z(t3, n4, r3, i4, a4, true, true, s4), s4;
  }
  function Z(t3, n4, r3, i4, a4, o4, s4, c4 = e()) {
    let l3 = (t3 - r3) ** 2 + (n4 - i4) ** 2, u3 = Math.sqrt(l3), d2 = 1;
    d2 = u3 < 200 ? 1 : u3 > 500 ? 0.4 : -16668e-7 * u3 + 1.233334;
    let f3 = a4.maxRandomnessOffset || 0;
    f3 * f3 * 100 > l3 && (f3 = u3 / 10);
    let p2 = f3 / 2, m3 = 0.2 + q(a4) * 0.2, h3 = a4.bowing * a4.maxRandomnessOffset * (i4 - n4) / 200, g3 = a4.bowing * a4.maxRandomnessOffset * (t3 - r3) / 200;
    h3 = Y(h3, a4, d2), g3 = Y(g3, a4, d2);
    let _3 = a4.preserveVertices;
    return o4 && (s4 ? c4.push(N(t3 + (_3 ? 0 : Y(p2, a4, d2)), n4 + (_3 ? 0 : Y(p2, a4, d2)))) : c4.push(N(t3 + (_3 ? 0 : Y(f3, a4, d2)), n4 + (_3 ? 0 : Y(f3, a4, d2))))), s4 ? c4.push(F(h3 + t3 + (r3 - t3) * m3 + Y(p2, a4, d2), g3 + n4 + (i4 - n4) * m3 + Y(p2, a4, d2), h3 + t3 + 2 * (r3 - t3) * m3 + Y(p2, a4, d2), g3 + n4 + 2 * (i4 - n4) * m3 + Y(p2, a4, d2), r3 + (_3 ? 0 : Y(p2, a4, d2)), i4 + (_3 ? 0 : Y(p2, a4, d2)))) : c4.push(F(h3 + t3 + (r3 - t3) * m3 + Y(f3, a4, d2), g3 + n4 + (i4 - n4) * m3 + Y(f3, a4, d2), h3 + t3 + 2 * (r3 - t3) * m3 + Y(f3, a4, d2), g3 + n4 + 2 * (i4 - n4) * m3 + Y(f3, a4, d2), r3 + (_3 ? 0 : Y(f3, a4, d2)), i4 + (_3 ? 0 : Y(f3, a4, d2)))), c4;
  }
  function Q(t3, n4, r3) {
    if (!t3.length) return e();
    let i4 = Array((t3.length + 2) * 2), a4 = 0;
    i4[a4++] = t3[0].x + Y(n4, r3), i4[a4++] = t3[0].y + Y(n4, r3), i4[a4++] = t3[0].x + Y(n4, r3), i4[a4++] = t3[0].y + Y(n4, r3);
    for (let e4 = 1; e4 < t3.length; e4++) i4[a4++] = t3[e4].x + Y(n4, r3), i4[a4++] = t3[e4].y + Y(n4, r3), e4 === t3.length - 1 && (i4[a4++] = t3[e4].x + Y(n4, r3), i4[a4++] = t3[e4].y + Y(n4, r3));
    let o4 = e();
    return $(i4, r3, o4), o4;
  }
  function de(t3, n4, r3, i4) {
    let a4 = t3.length;
    if (i4 != null || (i4 = e()), a4 > 3) {
      let e4 = 1 - r3.curveTightness;
      i4.push(N(t3[1].x, t3[1].y));
      for (let n5 = 1; n5 + 2 < a4; n5++) {
        let r4 = t3[n5], a5 = t3[n5 + 1];
        i4.push(F(r4.x + (e4 * a5.x - e4 * t3[n5 - 1].x) / 6, r4.y + (e4 * a5.y - e4 * t3[n5 - 1].y) / 6, a5.x + (e4 * r4.x - e4 * t3[n5 + 2].x) / 6, a5.y + (e4 * r4.y - e4 * t3[n5 + 2].y) / 6, a5.x, a5.y));
      }
      if (n4) {
        let e5 = r3.maxRandomnessOffset;
        i4.push(P(n4.x + Y(e5, r3), n4.y + Y(e5, r3)));
      }
    } else a4 === 3 ? i4.push(N(t3[1].x, t3[1].y), F(t3[1].x, t3[1].y, t3[2].x, t3[2].y, t3[2].x, t3[2].y)) : a4 === 2 && Z(t3[0].x, t3[0].y, t3[1].x, t3[1].y, r3, true, true, i4);
    return i4;
  }
  function $(e4, t3, n4) {
    let r3 = e4.length / 2;
    if (r3 > 3) {
      let i4 = 1 - t3.curveTightness;
      n4.push(N(e4[2], e4[3]));
      for (let t4 = 1; t4 + 2 < r3; t4++) {
        let r4 = t4 * 2, a4 = r4 + 2;
        n4.push(F(e4[r4] + (i4 * e4[a4] - i4 * e4[r4 - 2]) / 6, e4[r4 + 1] + (i4 * e4[a4 + 1] - i4 * e4[r4 - 1]) / 6, e4[a4] + (i4 * e4[r4] - i4 * e4[r4 + 4]) / 6, e4[a4 + 1] + (i4 * e4[r4 + 1] - i4 * e4[r4 + 5]) / 6, e4[a4], e4[a4 + 1]));
      }
    }
  }
  function fe(e4, t3, n4, r3, i4, a4, o4, s4) {
    let c4 = s4.roughness === 0, l3 = [], u3 = [];
    if (c4) {
      e4 /= 4, u3.push({ x: t3 + r3 * Math.cos(-e4), y: n4 + i4 * Math.sin(-e4) });
      for (let a5 = 0; a5 <= Math.PI * 2; a5 += e4) {
        let e5 = { x: t3 + r3 * Math.cos(a5), y: n4 + i4 * Math.sin(a5) };
        l3.push(e5), u3.push(e5);
      }
      u3.push({ x: t3 + r3 * Math.cos(0), y: n4 + i4 * Math.sin(0) }), u3.push({ x: t3 + r3 * Math.cos(e4), y: n4 + i4 * Math.sin(e4) });
    } else {
      let c5 = Y(0.5, s4) - Math.PI / 2;
      u3.push({ x: Y(a4, s4) + t3 + 0.9 * r3 * Math.cos(c5 - e4), y: Y(a4, s4) + n4 + 0.9 * i4 * Math.sin(c5 - e4) });
      let d2 = Math.PI * 2 + c5 - 0.01;
      for (let o5 = c5; o5 < d2; o5 += e4) {
        let e5 = { x: Y(a4, s4) + t3 + r3 * Math.cos(o5), y: Y(a4, s4) + n4 + i4 * Math.sin(o5) };
        l3.push(e5), u3.push(e5);
      }
      u3.push({ x: Y(a4, s4) + t3 + r3 * Math.cos(c5 + Math.PI * 2 + o4 * 0.5), y: Y(a4, s4) + n4 + i4 * Math.sin(c5 + Math.PI * 2 + o4 * 0.5) }), u3.push({ x: Y(a4, s4) + t3 + 0.98 * r3 * Math.cos(c5 + o4), y: Y(a4, s4) + n4 + 0.98 * i4 * Math.sin(c5 + o4) }), u3.push({ x: Y(a4, s4) + t3 + 0.9 * r3 * Math.cos(c5 + o4 * 0.5), y: Y(a4, s4) + n4 + 0.9 * i4 * Math.sin(c5 + o4 * 0.5) });
    }
    return [u3, l3];
  }
  function pe(e4, t3, n4, r3, i4, a4, o4, s4) {
    let c4 = [];
    if (s4.roughness === 0) {
      e4 /= 4, c4.push(t3 + r3 * Math.cos(-e4), n4 + i4 * Math.sin(-e4));
      for (let a5 = 0; a5 <= Math.PI * 2; a5 += e4) c4.push(t3 + r3 * Math.cos(a5), n4 + i4 * Math.sin(a5));
      c4.push(t3 + r3 * Math.cos(0), n4 + i4 * Math.sin(0), t3 + r3 * Math.cos(e4), n4 + i4 * Math.sin(e4));
    } else {
      let l3 = Y(0.5, s4) - Math.PI / 2;
      c4.push(Y(a4, s4) + t3 + 0.9 * r3 * Math.cos(l3 - e4), Y(a4, s4) + n4 + 0.9 * i4 * Math.sin(l3 - e4));
      let u3 = Math.PI * 2 + l3 - 0.01;
      for (let o5 = l3; o5 < u3; o5 += e4) c4.push(Y(a4, s4) + t3 + r3 * Math.cos(o5), Y(a4, s4) + n4 + i4 * Math.sin(o5));
      c4.push(Y(a4, s4) + t3 + r3 * Math.cos(l3 + Math.PI * 2 + o4 * 0.5), Y(a4, s4) + n4 + i4 * Math.sin(l3 + Math.PI * 2 + o4 * 0.5), Y(a4, s4) + t3 + 0.98 * r3 * Math.cos(l3 + o4), Y(a4, s4) + n4 + 0.98 * i4 * Math.sin(l3 + o4), Y(a4, s4) + t3 + 0.9 * r3 * Math.cos(l3 + o4 * 0.5), Y(a4, s4) + n4 + 0.9 * i4 * Math.sin(l3 + o4 * 0.5));
    }
    return c4;
  }
  function me(e4, t3, n4, r3, i4, a4, o4, s4, c4) {
    let l3 = a4 + Y(0.1, c4), u3 = [];
    u3.push({ x: Y(s4, c4) + t3 + 0.9 * r3 * Math.cos(l3 - e4), y: Y(s4, c4) + n4 + 0.9 * i4 * Math.sin(l3 - e4) });
    for (let a5 = l3; a5 <= o4; a5 += e4) u3.push({ x: Y(s4, c4) + t3 + r3 * Math.cos(a5), y: Y(s4, c4) + n4 + i4 * Math.sin(a5) });
    return u3.push({ x: t3 + r3 * Math.cos(o4), y: n4 + i4 * Math.sin(o4) }), u3.push({ x: t3 + r3 * Math.cos(o4), y: n4 + i4 * Math.sin(o4) }), de(u3, null, c4);
  }
  function he(t3, n4, r3, i4, a4, o4, s4, c4, l3 = e()) {
    let u3 = [c4.maxRandomnessOffset || 1, (c4.maxRandomnessOffset || 1) + 0.3], d2 = 0, f3 = 0, p2 = c4.disableMultiStroke ? 1 : 2, m3 = c4.preserveVertices;
    for (let e4 = 0; e4 < p2; e4++) e4 === 0 ? l3.push(N(s4.x, s4.y)) : l3.push(N(s4.x + (m3 ? 0 : Y(u3[0], c4)), s4.y + (m3 ? 0 : Y(u3[0], c4)))), d2 = m3 ? a4 : a4 + Y(u3[e4], c4), f3 = m3 ? o4 : o4 + Y(u3[e4], c4), l3.push(F(t3 + Y(u3[e4], c4), n4 + Y(u3[e4], c4), r3 + Y(u3[e4], c4), i4 + Y(u3[e4], c4), d2, f3));
    return l3;
  }

  // local-roughjs:C:\Users\mfreitasa\OneDrive\Documents\Documentos pessoais\Porfólio\site\node_modules\@rougher-stuff\roughjs\bundled\generator-CnAtcSf8.mjs
  function w2(e4) {
    let t3 = [];
    for (let n4 of e4) {
      let e5 = t3[t3.length - 1];
      (!e5 || r(e5, n4) > 1e-8) && t3.push({ x: n4.x, y: n4.y });
    }
    return t3.length > 1 && r(t3[0], t3[t3.length - 1]) <= 1e-8 && t3.pop(), t3;
  }
  function T2(e4, t3, n4) {
    let i4 = r(e4, t3);
    return i4 === 0 ? { x: e4.x, y: e4.y } : { x: e4.x + (t3.x - e4.x) / i4 * n4, y: e4.y + (t3.y - e4.y) / i4 * n4 };
  }
  function E3(e4, t3) {
    var n4;
    let i4 = w2(e4);
    if (!i4.length) return { commands: [] };
    if (i4.length < 3) return { commands: i4.map((e5, t4) => ({ type: t4 === 0 ? `move` : `line`, data: [e5.x, e5.y] })) };
    let a4 = t3.radius, o4 = typeof a4 == `number` ? i4.map(() => Math.max(0, a4)) : i4.map((e5, t4) => {
      var n5;
      return Math.max(0, (n5 = a4[t4]) == null ? 0 : n5);
    }), s4 = i4.map((e5, t4) => {
      let n5 = i4[(t4 + i4.length - 1) % i4.length], a5 = i4[(t4 + 1) % i4.length], s5 = r(e5, n5), c5 = r(e5, a5), l4 = (n5.x - e5.x) / s5, u4 = (n5.y - e5.y) / s5, d3 = (a5.x - e5.x) / c5, f3 = (a5.y - e5.y) / c5, p2 = Math.acos(Math.max(-1, Math.min(1, l4 * d3 + u4 * f3)));
      if (Math.abs(Math.PI - p2) < 1e-5) return 0;
      let m3 = Math.tan(p2 / 2);
      return !Number.isFinite(m3) || m3 <= 1e-8 ? Math.min(s5, c5) / 2 : Math.min(o4[t4] / m3, s5 / 2, c5 / 2);
    });
    for (let e5 = 0; e5 < 2; e5 += 1) for (let e6 = 0; e6 < i4.length; e6 += 1) {
      let t4 = (e6 + 1) % i4.length, n5 = r(i4[e6], i4[t4]), a5 = s4[e6] + s4[t4];
      if (a5 > n5 && a5 > 0) {
        let r3 = n5 / a5;
        s4[e6] *= r3, s4[t4] *= r3;
      }
    }
    let c4 = i4.map((e5, t4) => T2(e5, i4[(t4 + i4.length - 1) % i4.length], s4[t4])), l3 = i4.map((e5, t4) => T2(e5, i4[(t4 + 1) % i4.length], s4[t4])), u3 = 2 / 3 + Math.max(0, Math.min(1, (n4 = t3.smoothing) == null ? 0 : n4)) * 1 / 6, d2 = [{ type: `move`, data: [c4[0].x, c4[0].y] }];
    for (let e5 = 0; e5 < i4.length; e5 += 1) {
      let t4 = i4[e5], n5 = c4[e5], a5 = l3[e5];
      s4[e5] > 0 ? d2.push({ type: `cubic`, data: [n5.x + (t4.x - n5.x) * u3, n5.y + (t4.y - n5.y) * u3, a5.x + (t4.x - a5.x) * u3, a5.y + (t4.y - a5.y) * u3, a5.x, a5.y] }) : r(n5, a5) > 1e-8 && d2.push({ type: `line`, data: [a5.x, a5.y] });
      let o5 = c4[(e5 + 1) % i4.length];
      r(a5, o5) > 1e-8 && d2.push({ type: `line`, data: [o5.x, o5.y] });
    }
    return d2.push({ type: `close`, data: [] }), { commands: d2 };
  }
  function D2(e4, t3 = 0) {
    let n4 = i2(e4), r3 = Math.min(n4.maxX - n4.minX, n4.maxY - n4.minY) / 2, a4 = (e5) => {
      var n5;
      return Math.min(r3, Math.max(0, typeof t3 == `number` ? t3 : (n5 = t3[e5]) == null ? 0 : n5));
    };
    return E3([{ x: n4.minX, y: n4.minY }, { x: n4.maxX, y: n4.minY }, { x: n4.maxX, y: n4.maxY }, { x: n4.minX, y: n4.maxY }], { radius: [a4(`topLeft`), a4(`topRight`), a4(`bottomRight`), a4(`bottomLeft`)] });
  }
  function O2(e4, t3, n4) {
    if (!Number.isFinite(e4)) throw RangeError(`${t3}(): ${n4} must be finite; received ${String(e4)}`);
  }
  function k2(e4, t3) {
    if (!Array.isArray(e4)) throw TypeError(`${t3}(): points must be an array`);
    for (let n4 = 0; n4 < e4.length; n4 += 1) {
      let r3 = e4[n4];
      if (!r3 || typeof r3 != `object`) throw TypeError(`${t3}(): points[${n4}] must be a point`);
      O2(r3.x, t3, `points[${n4}].x`), O2(r3.y, t3, `points[${n4}].y`);
    }
  }
  function A2(e4, t3) {
    if (!Array.isArray(e4)) throw TypeError(`${t3}(): points must be an array`);
    if (e4.length > 0 && Array.isArray(e4[0])) for (let n4 = 0; n4 < e4.length; n4 += 1) k2(e4[n4], `${t3}(): pointSets[${n4}]`);
    else k2(e4, t3);
  }
  function j2(e4) {
    if (!e4) return;
    for (let t4 of [`maxRandomnessOffset`, `roughness`, `bowing`, `strokeWidth`, `curveFitting`, `curveTightness`, `curveStepCount`, `fillWeight`, `hachureAngle`, `hachureGap`, `simplification`, `dashOffset`, `dashGap`, `zigzagOffset`, `seed`, `strokeLineDashOffset`, `fillLineDashOffset`, `fixedDecimalPlaceDigits`, `fillShapeRoughnessGain`, `cornerSmoothing`]) {
      let n5 = e4[t4];
      n5 !== void 0 && O2(n5, `geometry`, `options.${t4}`);
    }
    let t3 = e4.cornerRadius;
    if (typeof t3 == `number`) O2(t3, `geometry`, `options.cornerRadius`);
    else if (Array.isArray(t3)) for (let e5 = 0; e5 < t3.length; e5 += 1) O2(t3[e5], `geometry`, `options.cornerRadius[${e5}]`);
    else if (t3) {
      let e5 = t3;
      for (let t4 of [`topLeft`, `topRight`, `bottomRight`, `bottomLeft`]) {
        let n5 = e5[t4];
        n5 !== void 0 && O2(n5, `geometry`, `options.cornerRadius.${t4}`);
      }
    }
    for (let t4 of [`strokeLineDash`, `fillLineDash`]) {
      let n5 = e4[t4];
      if (n5) for (let e5 = 0; e5 < n5.length; e5 += 1) O2(n5[e5], `geometry`, `options.${t4}[${e5}]`);
    }
    if (e4.curveStepCount !== void 0 && e4.curveStepCount <= 0) throw RangeError(`geometry(): options.curveStepCount must be greater than zero`);
    if (e4.fillRule !== void 0 && e4.fillRule !== `nonzero` && e4.fillRule !== `evenodd`) throw RangeError(`geometry(): options.fillRule must be "nonzero" or "evenodd"`);
    let n4 = e4.fillDensity;
    if (n4) {
      if (O2(n4.from, `geometry`, `options.fillDensity.from`), O2(n4.to, `geometry`, `options.fillDensity.to`), n4.from < 0 || n4.from > 1 || n4.to < 0 || n4.to > 1) throw RangeError(`geometry(): fill density values must be between 0 and 1`);
      if (n4.type === `linear`) O2(n4.angle, `geometry`, `options.fillDensity.angle`);
      else if (O2(n4.center.x, `geometry`, `options.fillDensity.center.x`), O2(n4.center.y, `geometry`, `options.fillDensity.center.y`), O2(n4.radius, `geometry`, `options.fillDensity.radius`), n4.radius <= 0) throw RangeError(`geometry(): radial fill density radius must be greater than zero`);
    }
  }
  var M2 = `none`;
  var N2 = class {
    constructor(e4) {
      this.defaultOptions = { maxRandomnessOffset: 2, roughness: 1, bowing: 1, stroke: `#000`, strokeWidth: 1, curveTightness: 0, curveFitting: 0.95, curveStepCount: 9, fillStyle: `hachure`, fillRule: `nonzero`, fillWeight: -1, hachureAngle: -41, hachureGap: -1, dashOffset: -1, dashGap: -1, zigzagOffset: -1, seed: 0, disableMultiStroke: false, disableMultiStrokeFill: false, preserveVertices: false, fillShapeRoughnessGain: 0.8 }, this.config = e4 || {}, this.config.options && (this.defaultOptions = this._o(this.config.options));
    }
    static newSeed() {
      return e2();
    }
    _o(e4) {
      return j2(e4), e4 ? Object.assign({}, this.defaultOptions, e4) : this.defaultOptions;
    }
    _d(e4, t3, n4) {
      return { shape: e4, layers: t3 || [], options: n4 || this.defaultOptions };
    }
    line(e4, t3, n4, r3, i4) {
      O2(e4, `line`, `x1`), O2(t3, `line`, `y1`), O2(n4, `line`, `x2`), O2(r3, `line`, `y2`);
      let a4 = this._o(i4);
      return this._d(`line`, [te(e4, t3, n4, r3, a4)], a4);
    }
    rectangle(e4, t3, n4, r3, i4) {
      O2(e4, `rectangle`, `x`), O2(t3, `rectangle`, `y`), O2(n4, `rectangle`, `width`), O2(r3, `rectangle`, `height`);
      let a4 = this._o(i4);
      if (a4.cornerRadius !== void 0) {
        if (Array.isArray(a4.cornerRadius)) throw TypeError(`rectangle(): options.cornerRadius cannot be an array`);
        return this._roundedClosedShape(`rectangle`, D2({ x: e4, y: t3, width: n4, height: r3 }, a4.cornerRadius), a4);
      }
      let o4 = [], s4 = ne(e4, t3, n4, r3, a4);
      if (a4.fill) {
        let i5 = [{ x: e4, y: t3 }, { x: e4 + n4, y: t3 }, { x: e4 + n4, y: t3 + r3 }, { x: e4, y: t3 + r3 }];
        a4.fillStyle === `solid` ? o4.push(le([i5], a4)) : o4.push(H([i5], a4));
      }
      return a4.stroke !== M2 && o4.push(s4), this._d(`rectangle`, o4, a4);
    }
    roundedRectangle(e4, t3, n4, r3, i4, a4) {
      return this.rectangle(e4, t3, n4, r3, a2(a2({}, a4), {}, { cornerRadius: i4 }));
    }
    ellipse(e4, t3, n4, r3, i4) {
      O2(e4, `ellipse`, `x`), O2(t3, `ellipse`, `y`), O2(n4, `ellipse`, `width`), O2(r3, `ellipse`, `height`);
      let a4 = this._o(i4), o4 = [], s4 = R(n4, r3, a4), c4 = !!a4.fill && a4.fillStyle !== `solid`, l3 = z(e4, t3, a4, s4, c4);
      if (a4.fill) if (a4.fillStyle === `solid`) {
        let n5 = z(e4, t3, a4, s4, false).opset;
        o4.push({ type: `fillPath`, path: n5.path });
      } else o4.push(H([l3.estimatedPoints], a4));
      return a4.stroke !== M2 && o4.push(l3.opset), this._d(`ellipse`, o4, a4);
    }
    circle(e4, t3, n4, r3) {
      O2(e4, `circle`, `x`), O2(t3, `circle`, `y`), O2(n4, `circle`, `diameter`);
      let i4 = this.ellipse(e4, t3, n4, n4, r3);
      return i4.shape = `circle`, i4;
    }
    linearPath(e4, t3) {
      k2(e4, `linearPath`);
      let n4 = this._o(t3);
      return this._d(`linearPath`, [I(e4, false, n4)], n4);
    }
    arc(e4, t3, n4, r3, i4, a4, o4 = false, s4) {
      O2(e4, `arc`, `x`), O2(t3, `arc`, `y`), O2(n4, `arc`, `width`), O2(r3, `arc`, `height`), O2(i4, `arc`, `start`), O2(a4, `arc`, `stop`);
      let c4 = this._o(s4), l3 = [], u3 = oe(e4, t3, n4, r3, i4, a4, o4, true, c4);
      if (o4 && c4.fill) if (c4.fillStyle === `solid`) {
        let o5 = a2({}, c4);
        o5.disableMultiStroke = true;
        let s5 = oe(e4, t3, n4, r3, i4, a4, true, false, o5);
        l3.push({ type: `fillPath`, path: s5.path });
      } else l3.push(ue(e4, t3, n4, r3, i4, a4, c4));
      return c4.stroke !== M2 && l3.push(u3), this._d(`arc`, l3, c4);
    }
    curve(e4, t3) {
      A2(e4, `curve`);
      let r3 = this._o(t3), i4 = [], a4 = re(e4, r3);
      if (r3.fill && r3.fill !== M2) if (r3.fillStyle === `solid`) {
        let t4 = re(e4, a2(a2({}, r3), {}, { disableMultiStroke: true, roughness: r3.roughness ? r3.roughness + r3.fillShapeRoughnessGain : 0 }));
        i4.push({ type: `fillPath`, path: this._mergedShape(t4.path) });
      } else {
        let t4 = [], a5 = e4;
        if (a5.length) {
          let e5 = a5[0], i5 = Array.isArray(e5) ? a5 : [a5];
          for (let e6 of i5) if (e6.length < 3) t4.push(e6.slice());
          else if (e6.length === 3) {
            let n4 = [e6[0], e6[0], e6[1], e6[2]], i6 = _(n4);
            t4.push(m(i6.start, i6.segments, 10, (1 + r3.roughness) / 2));
          } else t4.push(h(e6, 10, (1 + r3.roughness) / 2));
        }
        let o4 = [];
        if (t4.length === 1) o4 = t4[0];
        else if (t4.length === 2) o4 = t4[0].concat(t4[1]);
        else if (t4.length > 2) {
          let e5 = 0;
          for (let n5 of t4) e5 += n5.length;
          o4 = Array(e5);
          let n4 = 0;
          for (let e6 of t4) for (let t5 = 0; t5 < e6.length; t5++) o4[n4++] = e6[t5];
        }
        o4.length && i4.push(H([o4], r3));
      }
      return r3.stroke !== M2 && i4.push(a4), this._d(`curve`, i4, r3);
    }
    polygon(e4, t3) {
      k2(e4, `polygon`);
      let n4 = this._o(t3);
      if (n4.cornerRadius !== void 0) {
        if (typeof n4.cornerRadius != `number` && !Array.isArray(n4.cornerRadius)) throw TypeError(`polygon(): options.cornerRadius must be a number or an array`);
        return this._roundedClosedShape(`polygon`, E3(e4, { radius: n4.cornerRadius, smoothing: n4.cornerSmoothing }), n4);
      }
      let r3 = [], i4 = I(e4, true, n4);
      return n4.fill && (n4.fillStyle === `solid` ? r3.push(le([e4], n4)) : r3.push(H([e4], n4))), n4.stroke !== M2 && r3.push(i4), this._d(`polygon`, r3, n4);
    }
    roundedPolygon(e4, t3, n4) {
      return this.polygon(e4, a2(a2({}, n4), {}, { cornerRadius: t3 }));
    }
    path(e4, t3) {
      let n4 = this._o(t3), r3 = [];
      if (!e4) return this._d(`path`, r3, n4);
      let i4 = n4.fill && n4.fill !== `transparent` && n4.fill !== M2, o4 = n4.stroke !== M2, s4 = !!(n4.simplification && n4.simplification < 1);
      if (!i4 && !o4) return this._d(`path`, r3, n4);
      let l3 = s4 ? 4 - 4 * (n4.simplification || 1) : (1 + n4.roughness) / 2, u3 = u2(e4), p2 = E(u3), m3 = [];
      (s4 || i4 && (n4.fillStyle !== `solid` || p2 !== 1)) && (m3 = b(u3, 1, l3));
      let h3 = V(u3, a2(a2({}, n4), {}, { preserveVertices: true }));
      if (i4) if (n4.fillStyle === `solid`) if (p2 === 1) {
        let e5 = V(u3, a2(a2({}, n4), {}, { disableMultiStroke: true, roughness: n4.roughness ? n4.roughness + n4.fillShapeRoughnessGain : 0 }));
        r3.push({ type: `fillPath`, path: this._mergedShape(e5.path) });
      } else r3.push(le(m3, n4));
      else r3.push(H(m3, n4));
      return o4 && (s4 ? m3.forEach((e5) => {
        r3.push(I(e5, false, n4));
      }) : r3.push(h3)), this._d(`path`, r3, n4);
    }
    roughenPath(e4, t3) {
      let n4 = this._o(t3);
      return this._d(`path`, [V(e4, n4)], n4);
    }
    opsToPath(t3, n4) {
      return i(t3.path, n4);
    }
    toPaths(e4) {
      let t3 = e4.layers || [], n4 = e4.options || this.defaultOptions, r3 = [];
      for (let e5 of t3) {
        let t4 = null;
        switch (e5.type) {
          case `path`:
            t4 = { d: this.opsToPath(e5), stroke: n4.stroke, strokeWidth: n4.strokeWidth, fill: M2 };
            break;
          case `fillPath`:
            t4 = { d: this.opsToPath(e5), stroke: M2, strokeWidth: 0, fill: n4.fill || M2, fillRule: n4.fillRule };
            break;
          case `fillSketch`:
            t4 = this.fillSketch(e5, n4);
        }
        t4 && r3.push(t4);
      }
      return r3;
    }
    fillSketch(e4, t3) {
      let n4 = t3.fillWeight;
      return n4 < 0 && (n4 = t3.strokeWidth / 2), { d: this.opsToPath(e4), stroke: t3.fill || M2, strokeWidth: n4, fill: M2 };
    }
    _roundedClosedShape(e4, t3, n4) {
      let r3 = [];
      if (n4.fill) if (n4.fillStyle === `solid`) {
        let e5 = V(t3, a2(a2({}, n4), {}, { disableMultiStroke: true, roughness: n4.roughness ? n4.roughness + n4.fillShapeRoughnessGain : 0, preserveVertices: true }));
        r3.push({ type: `fillPath`, path: this._mergedShape(e5.path) });
      } else r3.push(H([x(t3)], n4));
      return n4.stroke !== M2 && r3.push(V(t3, a2(a2({}, n4), {}, { preserveVertices: true }))), this._d(e4, r3, n4);
    }
    _mergedShape(e4) {
      return o(e4);
    }
  };
  return __toCommonJS(rough_arrow_renderer_entry_exports);
})();
