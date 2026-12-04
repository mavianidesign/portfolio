(() => {
  // node_modules/@rougher-stuff/perfect-arrows/bundled/points-CYmKOsEC.js
  function t(e, t2) {
    let n2 = t2.x - e.x, r2 = t2.y - e.y;
    return Math.sqrt(n2 * n2 + r2 * r2);
  }
  function n(e, t2, n2) {
    return { x: e.x + (t2.x - e.x) * n2, y: e.y + (t2.y - e.y) * n2 };
  }
  function r(e, t2, n2) {
    return { x: e.x + Math.cos(t2) * n2, y: e.y + Math.sin(t2) * n2 };
  }
  function i(e, t2) {
    let n2 = Math.sqrt(e * e + t2 * t2);
    return n2 < 1e-9 ? { x: 1, y: 0 } : { x: e / n2, y: t2 / n2 };
  }
  function a(e, t2, n2, r2) {
    return { x: e.x + t2.x * n2 - t2.y * r2, y: e.y + t2.y * n2 + t2.x * r2 };
  }

  // node_modules/@rougher-stuff/perfect-arrows/bundled/rectangles-FplDqASM.js
  function o(e, t2) {
    if (!t2) return Object.is(e, -0) ? `0` : String(e);
    let n2 = Math.round(e * t2) / t2;
    return Object.is(n2, -0) ? `0` : String(n2);
  }
  function s(e, t2 = 3) {
    let n2 = [], r2 = t2 === null ? 0 : 10 ** t2;
    for (let t3 of e.commands) t3.type === `move` ? n2.push(`M ${o(t3.data[0], r2)} ${o(t3.data[1], r2)}`) : t3.type === `line` ? n2.push(`L ${o(t3.data[0], r2)} ${o(t3.data[1], r2)}`) : t3.type === `cubic` ? n2.push(`C ${o(t3.data[0], r2)} ${o(t3.data[1], r2)} ${o(t3.data[2], r2)} ${o(t3.data[3], r2)} ${o(t3.data[4], r2)} ${o(t3.data[5], r2)}`) : n2.push(`Z`);
    return n2.join(` `);
  }
  function l(e, t2, n2) {
    e.minX = Math.min(e.minX, t2), e.minY = Math.min(e.minY, n2), e.maxX = Math.max(e.maxX, t2), e.maxY = Math.max(e.maxY, n2);
  }
  function u(e, t2, n2, r2, i3) {
    if (t2 <= 0 || t2 >= 1) return;
    let a3 = 1 - t2;
    l(e, a3 ** 3 * n2 + 3 * a3 ** 2 * t2 * i3.data[0] + 3 * a3 * t2 ** 2 * i3.data[2] + t2 ** 3 * i3.data[4], a3 ** 3 * r2 + 3 * a3 ** 2 * t2 * i3.data[1] + 3 * a3 * t2 ** 2 * i3.data[3] + t2 ** 3 * i3.data[5]);
  }
  function d(e) {
    if (!e.commands.length) return { minX: 0, minY: 0, maxX: 0, maxY: 0 };
    let t2 = { minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 }, n2 = 0, r2 = 0;
    for (let i3 of e.commands) {
      if (i3.type === `close`) continue;
      let e2 = i3.type === `cubic` ? i3.data[4] : i3.data[0], a3 = i3.type === `cubic` ? i3.data[5] : i3.data[1];
      if (i3.type === `cubic`) for (let e3 = 0; e3 < 2; e3 += 1) {
        let a4 = e3 === 0 ? n2 : r2, o3 = i3.data[e3], s3 = i3.data[e3 + 2], c3 = i3.data[e3 + 4], l3 = -a4 + 3 * o3 - 3 * s3 + c3, d3 = 2 * (a4 - 2 * o3 + s3), f3 = o3 - a4;
        if (Math.abs(l3) < 1e-12) Math.abs(d3) >= 1e-12 && u(t2, -f3 / d3, n2, r2, i3);
        else {
          let e4 = d3 * d3 - 4 * l3 * f3;
          if (e4 >= 0) {
            let a5 = Math.sqrt(e4), o4 = 2 * l3;
            u(t2, (-d3 + a5) / o4, n2, r2, i3), u(t2, (-d3 - a5) / o4, n2, r2, i3);
          }
        }
      }
      l(t2, e2, a3), n2 = e2, r2 = a3;
    }
    return t2.minX === 1 / 0 ? { minX: 0, minY: 0, maxX: 0, maxY: 0 } : t2;
  }
  function f(e, t2) {
    for (let n2 of t2) {
      let t3 = d(n2.path);
      e.minX = Math.min(e.minX, t3.minX), e.minY = Math.min(e.minY, t3.minY), e.maxX = Math.max(e.maxX, t3.maxX), e.maxY = Math.max(e.maxY, t3.maxY);
    }
  }
  function p(e, t2 = [], n2 = []) {
    let r2 = d(e);
    return f(r2, t2), f(r2, n2), r2;
  }

  // node_modules/@rougher-stuff/perfect-arrows/bundled/routes.mjs
  function i2(e, t2, n2) {
    return { x: e.x + Math.cos(t2) * n2, y: e.y + Math.sin(t2) * n2 };
  }
  function a2(e) {
    return { type: `line`, data: [e.x, e.y] };
  }
  function o2(e, t2, n2) {
    return { type: `cubic`, data: [e.x, e.y, t2.x, t2.y, n2.x, n2.y] };
  }
  function s2(e, t2, n2) {
    return { type: `cubic`, data: [e.x + (t2.x - e.x) * 2 / 3, e.y + (t2.y - e.y) * 2 / 3, n2.x + (t2.x - n2.x) * 2 / 3, n2.y + (t2.y - n2.y) * 2 / 3, n2.x, n2.y] };
  }
  function c(e, t2, n2, r2, i3, a3, o3) {
    return { type: `cubic`, data: [e.x + n2.x * r2 - n2.y * i3, e.y + n2.y * r2 + n2.x * i3, t2.x + n2.x * a3 - n2.y * o3, t2.y + n2.y * a3 + n2.x * o3, t2.x, t2.y] };
  }
  function l2(e, t2) {
    if (e.length === 0) return e;
    let r2 = t(t2.start, t2.end), a3 = Math.max(2, r2 * 0.45), o3 = e[0];
    if (o3.type === `cubic` && t2.startTangentHint !== void 0) {
      let e2 = Math.hypot(o3.data[0] - t2.start.x, o3.data[1] - t2.start.y), n2 = i2(t2.start, t2.startTangentHint, Math.min(a3, Math.max(2, e2 || r2 * 0.25))), s4 = o3.data;
      s4[0] = n2.x, s4[1] = n2.y;
    }
    let s3 = e[e.length - 1];
    if (s3.type === `cubic` && t2.endTangentHint !== void 0) {
      let e2 = Math.hypot(s3.data[2] - s3.data[4], s3.data[3] - s3.data[5]), n2 = t2.endTangentHint + Math.PI, i3 = Math.min(a3, Math.max(2, e2 || r2 * 0.25)), o4 = s3.data;
      o4[2] = s3.data[4] + Math.cos(n2) * i3, o4[3] = s3.data[5] + Math.sin(n2) * i3;
    }
    return e;
  }
  function u2(e, t2) {
    return Math.abs(e.x - t2.x) < 1e-7 && Math.abs(e.y - t2.y) < 1e-7;
  }
  function d2(e, t2) {
    let i3 = e.filter((t3, n2) => n2 === 0 || !u2(t3, e[n2 - 1]));
    if (i3.length < 2) return [];
    let o3 = [], c3 = i3[0];
    for (let e2 = 1; e2 < i3.length - 1; e2 += 1) {
      let l4 = i3[e2], d3 = i3[e2 + 1], f3 = t(c3, l4), p4 = t(l4, d3), m4 = Math.min(t2, f3 / 2, p4 / 2);
      if (m4 < 0.5) {
        o3.push(a2(l4)), c3 = l4;
        continue;
      }
      let h4 = n(l4, c3, m4 / f3), g4 = n(l4, d3, m4 / p4);
      u2(c3, h4) || o3.push(a2(h4)), o3.push(s2(h4, l4, g4)), c3 = g4;
    }
    let l3 = i3[i3.length - 1];
    return u2(c3, l3) || o3.push(a2(l3)), o3;
  }
  function f2(e) {
    return [a2(e.end)];
  }
  function p2(e, t2) {
    var r2;
    let i3 = t(e.start, e.end);
    if (i3 < 2) return f2(e);
    let a3 = e.end.x - e.start.x, o3 = e.end.y - e.start.y, s3 = a3 / i3, c3 = o3 / i3, l3 = Math.max(-1, Math.min(1, (r2 = t2.bend) == null ? 0.25 : r2)) * (t2.flip ? -1 : 1), u3 = e.start.x + a3 * 0.5 - c3 * i3 * l3, d3 = e.start.y + o3 * 0.5 + s3 * i3 * l3;
    return [{ type: `cubic`, data: [e.start.x + (u3 - e.start.x) * 2 / 3, e.start.y + (d3 - e.start.y) * 2 / 3, e.end.x + (u3 - e.end.x) * 2 / 3, e.end.y + (d3 - e.end.y) * 2 / 3, e.end.x, e.end.y] }];
  }
  function m(r2, i3) {
    var a3, s3, c3;
    let l3 = t(r2.start, r2.end);
    if (l3 < 12) return p2(r2, { type: `arc`, bend: ((a3 = i3.bend) == null ? 0.45 : a3) * 0.5, flip: i3.flip });
    let u3 = i(r2.end.x - r2.start.x, r2.end.y - r2.start.y), d3 = i3.flip ? -1 : 1, f3 = Math.max(-1, Math.min(1, (s3 = i3.bend) == null ? 0.45 : s3)) * l3 * d3, m4 = Math.max(0.2, Math.min(1, (c3 = i3.approach) == null ? 0.8 : c3));
    return [o2(a(r2.start, u3, l3 * 0.38, f3), a(r2.start, u3, l3 * m4, f3 * 0.12), r2.end)];
  }
  function h(r2, i3) {
    var a3, s3;
    let c3 = t(r2.start, r2.end);
    if (c3 < 16) return p2(r2, { type: `arc`, bend: 0.15, flip: i3.flip });
    let l3 = i(r2.end.x - r2.start.x, r2.end.y - r2.start.y), u3 = [r2.startTangentHint, r2.endTangentHint].reduce((e, t2) => t2 === void 0 ? e : e - l3.y * Math.cos(t2) + l3.x * Math.sin(t2), 0), d3 = (Math.abs(u3) < 1e-7 ? 1 : Math.sign(u3)) * (i3.flip ? -1 : 1), f3 = Math.min(c3 * 0.45, Math.max(0, (a3 = i3.amplitude) == null ? 24 : a3)) * d3, m4 = Math.max(0.2, Math.min(0.8, (s3 = i3.balance) == null ? 0.5 : s3)), h4 = a(r2.start, l3, c3 * m4, 0);
    return [o2(a(r2.start, l3, c3 * m4 * 0.35, f3), a(r2.start, l3, c3 * m4 * 0.7, f3), h4), o2(a(r2.start, l3, c3 * (m4 + (1 - m4) * 0.3), -f3), a(r2.start, l3, c3 * (m4 + (1 - m4) * 0.7), -f3), r2.end)];
  }
  function g(e, t2) {
    var o3;
    let c3 = e.end.x - e.start.x, l3 = e.end.y - e.start.y, u3 = t2.orientation === `auto` || !t2.orientation ? Math.abs(c3) >= Math.abs(l3) ? `horizontal-first` : `vertical-first` : t2.orientation;
    if (e.startTangentHint !== void 0 || e.endTangentHint !== void 0) {
      var f3;
      let r2 = t(e.start, e.end), a3 = Math.min(32, Math.max(8, r2 * 0.16)), o4 = e.startTangentHint === void 0 ? e.start : i2(e.start, e.startTangentHint, a3), s3 = e.endTangentHint === void 0 ? e.end : i2(e.end, e.endTangentHint + Math.PI, a3), c4 = u3 === `horizontal-first` ? { x: s3.x, y: o4.y } : { x: o4.x, y: s3.y };
      return d2([e.start, o4, c4, s3, e.end], Math.max(0, (f3 = t2.cornerRadius) == null ? 12 : f3));
    }
    let p4 = u3 === `horizontal-first` ? { x: e.end.x, y: e.start.y } : { x: e.start.x, y: e.end.y }, m4 = t(e.start, p4), h4 = t(p4, e.end), g4 = Math.min(Math.max(0, (o3 = t2.cornerRadius) == null ? 12 : o3), m4 / 2, h4 / 2);
    if (g4 < 0.5) return [a2(p4), a2(e.end)];
    let _3 = n(p4, e.start, g4 / m4), v3 = n(p4, e.end, g4 / h4);
    return [a2(_3), s2(_3, p4, v3), a2(e.end)];
  }
  function _(r2, i3) {
    var a3, s3, c3;
    let l3 = t(r2.start, r2.end);
    if (l3 < 18) return f2(r2);
    let u3 = i(r2.end.x - r2.start.x, r2.end.y - r2.start.y), d3 = Math.max(1, Math.min(8, Math.floor((a3 = i3.waves) == null ? 2 : a3), Math.floor(l3 / 18))), p4 = Math.min(Math.max(0, (s3 = i3.amplitude) == null ? 10 : s3), l3 / (d3 * 3)), m4 = Math.max(0, Math.min(1, (c3 = i3.decay) == null ? 0.25 : c3)), h4 = d3 * 4, g4 = [];
    for (let e = 0; e <= h4; e += 1) {
      let n2 = e / h4, i4 = 1 - m4 * n2, a4 = Math.sin(n2 * d3 * Math.PI * 2) * p4 * i4;
      g4.push(a(r2.start, u3, l3 * n2, a4));
    }
    g4[g4.length - 1] = r2.end;
    let _3 = [];
    for (let e = 0; e < g4.length - 1; e += 1) {
      let t2 = g4[Math.max(0, e - 1)], n2 = g4[e], r3 = g4[e + 1], i4 = g4[Math.min(g4.length - 1, e + 2)];
      _3.push(o2({ x: n2.x + (r3.x - t2.x) / 6, y: n2.y + (r3.y - t2.y) / 6 }, { x: r3.x - (i4.x - n2.x) / 6, y: r3.y - (i4.y - n2.y) / 6 }, r3));
    }
    return _3;
  }
  function v(r2, i3) {
    var a3, o3, s3, l3, u3;
    let d3 = t(r2.start, r2.end);
    if (d3 < 1e-9) return f2(r2);
    let p4 = Math.min(d3 * 0.12, Math.max(d3 * 0.03, (a3 = i3.radius) == null ? d3 * 0.06 : a3)), m4 = i(r2.end.x - r2.start.x, r2.end.y - r2.start.y), h4 = Math.max(1, Math.min(2, Math.round((o3 = i3.turns) == null ? 1 : o3))), g4 = Math.max(0.15, Math.min(0.65, (s3 = i3.position) == null ? 0.32 : s3)), _3 = Math.max(0.1, Math.min(0.9, (l3 = i3.tightness) == null ? 0.4 : l3)), v3 = i3.direction === `counter-clockwise` ? -1 : 1, y3 = d3 * Math.max(-0.15, Math.min(0.15, (u3 = i3.bend) == null ? 0.1 : u3)) * (i3.flip ? -1 : 1), b3 = (e, n2) => a(r2.start, m4, e, n2 + Math.sin(e / d3 * Math.PI) * y3), x2 = (e, t2) => ({ x: t2.x, y: t2.y + t2.x * (Math.cos(e / d3 * Math.PI) * Math.PI * y3 / d3) }), S2 = Math.min(d3 * g4, d3 - p4 * h4 * 2.5), C2 = [r2.start], w2 = [x2(0, { x: 1, y: 0 })], T = S2;
    C2.push(b3(T, 0)), w2.push(x2(T, { x: 1, y: 0 }));
    for (let e = 0; e < h4; e += 1) {
      let t2 = p4 * (1 - e * _3 * 0.3), n2 = t2 * (1.1 + _3 * 0.5);
      w2[w2.length - 1] = x2(T, { x: n2, y: 0 });
      for (let e2 = 1; e2 <= 8; e2 += 1) {
        let r3 = e2 / 8, i4 = r3 ** 3 * (r3 * (r3 * 6 - 15) + 10), a4 = 30 * r3 ** 2 * (r3 - 1) ** 2, o4 = i4 * Math.PI * 2, s4 = a4 * Math.PI * 2, c3 = T + n2 * r3 + Math.sin(o4) * t2;
        C2.push(b3(c3, v3 * (1 - Math.cos(o4)) * t2)), w2.push(x2(c3, { x: n2 + Math.cos(o4) * t2 * s4, y: v3 * Math.sin(o4) * t2 * s4 }));
      }
      T += n2;
    }
    C2.push(r2.end), w2.push(x2(d3, { x: 1, y: 0 }));
    let E = [];
    for (let e = 0; e < C2.length - 1; e += 1) {
      let t2 = C2[e], r3 = C2[e + 1], i4 = w2[e], a4 = w2[e + 1], o4 = e === 0 || e === C2.length - 2, s4 = t(t2, r3) * 0.35, l4 = o4 ? s4 / Math.hypot(i4.x, i4.y) : 1 / 8 / 3, u4 = o4 ? s4 / Math.hypot(a4.x, a4.y) : 1 / 8 / 3;
      E.push(c(t2, r3, m4, i4.x * l4, i4.y * l4, -a4.x * u4, -a4.y * u4));
    }
    return E;
  }
  function y(e, t2 = { type: `arc` }) {
    let n2;
    switch (t2.type) {
      case `straight`:
        n2 = f2(e);
        break;
      case `arc`:
        n2 = p2(e, t2);
        break;
      case `swoop`:
        n2 = m(e, t2);
        break;
      case `s-curve`:
        n2 = h(e, t2);
        break;
      case `elbow`:
        n2 = g(e, t2);
        break;
      case `wave`:
        n2 = _(e, t2);
        break;
      case `pigtail`:
        n2 = v(e, t2);
    }
    return l2(n2, e), { commands: [{ type: `move`, data: [e.start.x, e.start.y] }, ...n2] };
  }

  // node_modules/@rougher-stuff/perfect-arrows/bundled/index.mjs
  function p3(e, t2) {
    return { type: `line`, data: [e, t2] };
  }
  function m3(e, t2, n2, r2, i3, a3) {
    return { type: `cubic`, data: [e, t2, n2, r2, i3, a3] };
  }
  function h3(e, t2, n2 = false, r2 = false) {
    let i3 = [{ type: `move`, data: [e.x, e.y] }, ...t2];
    return r2 && i3.push({ type: `close`, data: [] }), { path: { commands: i3 }, filled: n2 };
  }
  function g3(e, t2, n2) {
    return { path: { commands: [{ type: `move`, data: [e.x, e.y] }, { type: `line`, data: [t2.x, t2.y] }, { type: `line`, data: [n2.x, n2.y] }] }, filled: false };
  }
  function _2(e, t2, n2) {
    let r2 = 0.5522847498307936, i3 = { x: e.x, y: e.y - t2 }, a3 = { x: e.x + t2, y: e.y }, o3 = { x: e.x, y: e.y + t2 }, s3 = { x: e.x - t2, y: e.y };
    return h3(i3, [m3(e.x + t2 * r2, i3.y, a3.x, e.y - t2 * r2, a3.x, a3.y), m3(a3.x, e.y + t2 * r2, e.x + t2 * r2, o3.y, o3.x, o3.y), m3(e.x - t2 * r2, o3.y, s3.x, e.y + t2 * r2, s3.x, s3.y), m3(s3.x, e.y - t2 * r2, e.x - t2 * r2, i3.y, i3.x, i3.y)], n2, true);
  }
  function v2(e, n2, r2) {
    if (!e || e.type === `none`) return [];
    switch (e.type) {
      case `open-arrow`:
      case `needle`: {
        var i3, a3;
        let o4 = (i3 = e.size) == null ? 12 : i3, s4 = ((a3 = e.angle) == null ? e.type === `needle` ? 16 : 28 : a3) * Math.PI / 180;
        return [g3(r(n2, r2 + Math.PI - s4, o4), n2, r(n2, r2 + Math.PI + s4, o4))];
      }
      case `triangle`: {
        var o3, s3;
        let i4 = (o3 = e.size) == null ? 10 : o3, a4 = r(n2, r2 + Math.PI, i4), c4 = r(a4, r2 - Math.PI / 2, i4 * 0.55), l4 = r(a4, r2 + Math.PI / 2, i4 * 0.55);
        return [h3(n2, [p3(c4.x, c4.y), p3(l4.x, l4.y)], (s3 = e.filled) != null && s3, true)];
      }
      case `dot`:
        var c3;
        return [_2(n2, (c3 = e.radius) == null ? 3 : c3, true)];
      case `circle`:
        var l3;
        return [_2(n2, (l3 = e.radius) == null ? 4 : l3, false)];
      case `bar`: {
        var u3;
        let i4 = ((u3 = e.width) == null ? 10 : u3) / 2, a4 = r(n2, r2 - Math.PI / 2, i4), o4 = r(n2, r2 + Math.PI / 2, i4);
        return [h3(a4, [p3(o4.x, o4.y)])];
      }
    }
  }
  function y2(e, t2, n2) {
    let r2 = [Math.abs(t2.y - e.y), Math.abs(t2.x - (e.x + e.width)), Math.abs(t2.y - (e.y + e.height)), Math.abs(t2.x - e.x)], i3 = 0;
    for (let e2 = 1; e2 < r2.length; e2 += 1) r2[e2] < r2[i3] && (i3 = e2);
    return [-Math.PI / 2, 0, Math.PI / 2, Math.PI][i3] + (n2 ? 0 : Math.PI);
  }
  function b2(e, t2) {
    let n2 = e.commands;
    for (let e2 = t2 ? 1 : n2.length - 1; t2 ? e2 < n2.length : e2 > 0; e2 += t2 ? 1 : -1) {
      let r2 = n2[e2];
      if (r2.type === `move` || r2.type === `close`) continue;
      let i3 = e2 - 1;
      for (; i3 >= 0 && n2[i3].type === `close`; ) --i3;
      let a3 = n2[i3];
      if (!a3 || a3.type === `close`) continue;
      let o3 = a3.type === `cubic` ? a3.data[4] : a3.data[0], s3 = a3.type === `cubic` ? a3.data[5] : a3.data[1], c3 = r2.type === `cubic` ? r2.data[4] : r2.data[0], l3 = r2.type === `cubic` ? r2.data[5] : r2.data[1], u3 = !t2 && r2.type === `cubic` ? r2.data[2] : o3, d3 = !t2 && r2.type === `cubic` ? r2.data[3] : s3, f3 = t2 && r2.type === `cubic` ? r2.data[0] : c3, p4 = t2 && r2.type === `cubic` ? r2.data[1] : l3;
      if ((f3 - u3) ** 2 + (p4 - d3) ** 2 > 1e-14) return Math.atan2(p4 - d3, f3 - u3);
    }
    return 0;
  }
  function x(t2, r2, i3, a3) {
    let o3 = t(t2, r2);
    if (o3 < 1e-9) return [{ x: t2.x, y: t2.y }, { x: r2.x, y: r2.y }];
    let s3 = Math.max(0, i3), c3 = Math.max(0, a3), l3 = s3 + c3, u3 = Math.min(l3, o3 * 0.9), d3 = l3 > 0 ? u3 / l3 : 0;
    return [n(t2, r2, s3 * d3 / o3), n(r2, t2, c3 * d3 / o3)];
  }
  function S(e, n2, r2, i3, a3, o3, s3) {
    var c3, u3, d3, f3, p4, m4, h4, g4, _3, S2, C2, w2, T, E, D, O;
    let [k, A] = x(n2, r2, (c3 = (u3 = e.padding) == null ? void 0 : u3.start) == null ? 0 : c3, (d3 = (f3 = e.padding) == null ? void 0 : f3.end) == null ? 0 : d3), j = (p4 = (m4 = e.routing) == null ? void 0 : m4.startRect) == null ? i3 : p4, M = (h4 = (g4 = e.routing) == null ? void 0 : g4.endRect) == null ? a3 : h4, N2 = { start: k, end: A, startTangentHint: (_3 = (S2 = (C2 = e.routing) == null ? void 0 : C2.startDirection) == null ? o3 : S2) == null ? j ? y2(j, k, true) : void 0 : _3, endTangentHint: (w2 = (T = (E = e.routing) == null ? void 0 : E.endDirection) == null ? s3 : T) == null ? M ? y2(M, A, false) : void 0 : w2 }, P = y(N2, e.route), F = b2(P, true), I = b2(P, false), L = Math.max(0, (D = e.endpointOverlap) == null ? 0 : D);
    return { body: P, start: k, end: A, startTangent: F, endTangent: I, startDecorations: v2(e.start, L ? r(k, F, L) : k, F + Math.PI), endDecorations: v2((O = e.end) == null ? { type: `open-arrow` } : O, L ? r(A, I, -L) : A, I) };
  }
  function C(e) {
    let t2 = e;
    return t2.bounds = p(e.body, e.startDecorations, e.endDecorations), t2;
  }
  function w(e) {
    return C(S(e, e.from, e.to));
  }
  function N(e) {
    return s(e);
  }

  // js/education-arrows.js
  var svgNamespace = "http://www.w3.org/2000/svg";
  var configurations = {
    first: { from: { x: 292, y: 52 }, to: { x: 18, y: 40 }, bend: -0.16 },
    second: { from: { x: 308, y: 32 }, to: { x: 18, y: 34 }, bend: 0.12 }
  };
  document.querySelectorAll("[data-education-arrow]").forEach((svg) => {
    const configuration = configurations[svg.dataset.educationArrow];
    if (!configuration) return;
    const arrow = w({
      from: configuration.from,
      to: configuration.to,
      route: { type: "swoop", bend: configuration.bend },
      // PONTA: altere size para aumentar ou diminuir a cabeça das duas setas.
      end: { type: "open-arrow", size: 26 }
    });
    [arrow.body, ...arrow.endDecorations.map((decoration) => decoration.path)].forEach((geometry, index) => {
      const path = document.createElementNS(svgNamespace, "path");
      path.setAttribute("d", N(geometry));
      path.classList.add(index === 0 ? "education-arrow__body" : "education-arrow__head");
      svg.append(path);
    });
  });
})();
