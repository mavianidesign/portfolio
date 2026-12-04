var RoughNotation = (() => {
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

  // node_modules/@rougher-stuff/rough-notation/bundled/index.mjs
  var index_exports = {};
  __export(index_exports, {
    annotate: () => se2,
    annotationGroup: () => ce2,
    resolveAnnotationTarget: () => R2,
    targetRects: () => z2
  });

  // node_modules/@rougher-stuff/rough-notation/bundled/model.mjs
  var e = `http://www.w3.org/2000/svg`;

  // node_modules/@rougher-stuff/roughjs/bundled/operations-Cs2yQA65.mjs
  function e2() {
    return [];
  }
  function n(e4, t3) {
    if (!t3) return Object.is(e4, -0) ? `0` : String(e4);
    let n2 = Math.round(e4 * t3) / t3;
    return Object.is(n2, -0) ? `0` : String(n2);
  }
  function r(e4, t3) {
    let r2 = [], i2 = t3 === void 0 ? 0 : 10 ** t3;
    if (t3 === void 0) {
      let t4 = 0;
      for (let n2 of e4.commands) if (n2.type === `move` && ++t4 > 1) break;
      if (t4 <= 1) return e4.commands.length ? [a(e4)] : r2;
    }
    let o = [];
    for (let t4 of e4.commands) t4.type === `move` ? (o.length && r2.push(o.join(` `)), o = [`M ${n(t4.data[0], i2)} ${n(t4.data[1], i2)}`]) : t4.type === `line` ? o.push(`L ${n(t4.data[0], i2)} ${n(t4.data[1], i2)}`) : t4.type === `cubic` ? o.push(`C ${n(t4.data[0], i2)} ${n(t4.data[1], i2)} ${n(t4.data[2], i2)} ${n(t4.data[3], i2)} ${n(t4.data[4], i2)} ${n(t4.data[5], i2)}`) : o.push(`Z`);
    return o.length && r2.push(o.join(` `)), r2;
  }
  function a(e4, t3) {
    if (t3 !== void 0) {
      let r3 = 10 ** t3, i2 = ``;
      for (let t4 of e4.commands) i2 && (i2 += ` `), t4.type === `move` ? i2 += `M ${n(t4.data[0], r3)} ${n(t4.data[1], r3)}` : t4.type === `line` ? i2 += `L ${n(t4.data[0], r3)} ${n(t4.data[1], r3)}` : t4.type === `cubic` ? i2 += `C ${n(t4.data[0], r3)} ${n(t4.data[1], r3)} ${n(t4.data[2], r3)} ${n(t4.data[3], r3)} ${n(t4.data[4], r3)} ${n(t4.data[5], r3)}` : i2 += `Z`;
      return i2;
    }
    let r2 = ``;
    for (let t4 of e4.commands) t4.type === `move` ? r2 += `M${t4.data[0]} ${t4.data[1]} ` : t4.type === `line` ? r2 += `L${t4.data[0]} ${t4.data[1]} ` : t4.type === `cubic` ? r2 += `C${t4.data[0]} ${t4.data[1]}, ${t4.data[2]} ${t4.data[3]}, ${t4.data[4]} ${t4.data[5]} ` : r2 += `Z `;
    return r2.trim();
  }
  function c(t3, n2 = e2()) {
    return { type: t3, path: { commands: n2 } };
  }

  // node_modules/@rougher-stuff/roughjs/bundled/math.mjs
  function e3() {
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

  // node_modules/@rougher-stuff/roughjs/bundled/renderer-DGG9stXP.mjs
  function N(e4, t3) {
    return { type: `move`, data: [e4, t3] };
  }
  function P(e4, t3) {
    return { type: `line`, data: [e4, t3] };
  }
  function F(e4, t3, n2, r2, i2, a3) {
    return { type: `cubic`, data: [e4, t3, n2, r2, i2, a3] };
  }
  function te(e4, n2, r2, i2, a3) {
    return c(`path`, X(e4, n2, r2, i2, a3));
  }
  function I(n2, r2, i2) {
    let a3 = (n2 || []).length;
    if (a3 > 2) {
      let o = e2();
      for (let e4 = 0; e4 < a3 - 1; e4++) X(n2[e4].x, n2[e4].y, n2[e4 + 1].x, n2[e4 + 1].y, i2, false, o);
      return r2 && X(n2[a3 - 1].x, n2[a3 - 1].y, n2[0].x, n2[0].y, i2, false, o), c(`path`, o);
    }
    return a3 === 2 ? te(n2[0].x, n2[0].y, n2[1].x, n2[1].y, i2) : c(`path`);
  }
  function L(e4, t3) {
    return I(e4, true, t3);
  }
  function ne(e4, t3, n2, r2, i2) {
    return L([{ x: e4, y: t3 }, { x: e4 + n2, y: t3 }, { x: e4 + n2, y: t3 + r2 }, { x: e4, y: t3 + r2 }], i2);
  }
  function ie(t3, n2, r2, i2, a3, o = e2()) {
    return z(t3, n2, a3, R(r2, i2, a3), false, o).opset;
  }
  function R(e4, t3, n2) {
    let r2 = Math.sqrt(Math.PI * 2 * Math.sqrt(((e4 / 2) ** 2 + (t3 / 2) ** 2) / 2)), i2 = Math.ceil(Math.max(n2.curveStepCount, n2.curveStepCount / Math.sqrt(200) * r2)), a3 = Math.PI * 2 / i2, o = Math.abs(e4 / 2), s2 = Math.abs(t3 / 2), c2 = 1 - n2.curveFitting;
    return o += Y(o * c2, n2), s2 += Y(s2 * c2, n2), { increment: a3, rx: o, ry: s2 };
  }
  function z(n2, r2, i2, a3, o = true, s2 = e2()) {
    return { estimatedPoints: B(n2, r2, i2, a3, o, s2), opset: c(`path`, s2) };
  }
  var ae = [];
  function B(e4, t3, n2, r2, i2, a3) {
    let o = r2.increment * J(0.1, J(0.4, 1, n2), n2), s2 = ae;
    if (i2) {
      let [i3, c2] = fe(r2.increment, e4, t3, r2.rx, r2.ry, 1, o, n2);
      s2 = c2, de(i3, null, n2, a3);
    } else $(pe(r2.increment, e4, t3, r2.rx, r2.ry, 1, o, n2), n2, a3);
    return !n2.disableMultiStroke && n2.roughness !== 0 && $(pe(r2.increment, e4, t3, r2.rx, r2.ry, 1.5, 0, n2), n2, a3), s2;
  }
  function q(e4) {
    return e4.randomizer || (e4.randomizer = new t(e4.seed || 0)), e4.randomizer.next();
  }
  function J(e4, t3, n2, r2 = 1) {
    return n2.roughness * r2 * (q(n2) * (t3 - e4) + e4);
  }
  function Y(e4, t3, n2 = 1) {
    return J(-e4, e4, t3, n2);
  }
  function X(t3, n2, r2, i2, a3, o = false, s2 = e2()) {
    let c2 = o ? a3.disableMultiStrokeFill : a3.disableMultiStroke;
    return Z(t3, n2, r2, i2, a3, true, false, s2), c2 || Z(t3, n2, r2, i2, a3, true, true, s2), s2;
  }
  function Z(t3, n2, r2, i2, a3, o, s2, c2 = e2()) {
    let l = (t3 - r2) ** 2 + (n2 - i2) ** 2, u = Math.sqrt(l), d = 1;
    d = u < 200 ? 1 : u > 500 ? 0.4 : -16668e-7 * u + 1.233334;
    let f = a3.maxRandomnessOffset || 0;
    f * f * 100 > l && (f = u / 10);
    let p = f / 2, m2 = 0.2 + q(a3) * 0.2, h2 = a3.bowing * a3.maxRandomnessOffset * (i2 - n2) / 200, g2 = a3.bowing * a3.maxRandomnessOffset * (t3 - r2) / 200;
    h2 = Y(h2, a3, d), g2 = Y(g2, a3, d);
    let _2 = a3.preserveVertices;
    return o && (s2 ? c2.push(N(t3 + (_2 ? 0 : Y(p, a3, d)), n2 + (_2 ? 0 : Y(p, a3, d)))) : c2.push(N(t3 + (_2 ? 0 : Y(f, a3, d)), n2 + (_2 ? 0 : Y(f, a3, d))))), s2 ? c2.push(F(h2 + t3 + (r2 - t3) * m2 + Y(p, a3, d), g2 + n2 + (i2 - n2) * m2 + Y(p, a3, d), h2 + t3 + 2 * (r2 - t3) * m2 + Y(p, a3, d), g2 + n2 + 2 * (i2 - n2) * m2 + Y(p, a3, d), r2 + (_2 ? 0 : Y(p, a3, d)), i2 + (_2 ? 0 : Y(p, a3, d)))) : c2.push(F(h2 + t3 + (r2 - t3) * m2 + Y(f, a3, d), g2 + n2 + (i2 - n2) * m2 + Y(f, a3, d), h2 + t3 + 2 * (r2 - t3) * m2 + Y(f, a3, d), g2 + n2 + 2 * (i2 - n2) * m2 + Y(f, a3, d), r2 + (_2 ? 0 : Y(f, a3, d)), i2 + (_2 ? 0 : Y(f, a3, d)))), c2;
  }
  function de(t3, n2, r2, i2) {
    let a3 = t3.length;
    if (i2 != null || (i2 = e2()), a3 > 3) {
      let e4 = 1 - r2.curveTightness;
      i2.push(N(t3[1].x, t3[1].y));
      for (let n3 = 1; n3 + 2 < a3; n3++) {
        let r3 = t3[n3], a4 = t3[n3 + 1];
        i2.push(F(r3.x + (e4 * a4.x - e4 * t3[n3 - 1].x) / 6, r3.y + (e4 * a4.y - e4 * t3[n3 - 1].y) / 6, a4.x + (e4 * r3.x - e4 * t3[n3 + 2].x) / 6, a4.y + (e4 * r3.y - e4 * t3[n3 + 2].y) / 6, a4.x, a4.y));
      }
      if (n2) {
        let e5 = r2.maxRandomnessOffset;
        i2.push(P(n2.x + Y(e5, r2), n2.y + Y(e5, r2)));
      }
    } else a3 === 3 ? i2.push(N(t3[1].x, t3[1].y), F(t3[1].x, t3[1].y, t3[2].x, t3[2].y, t3[2].x, t3[2].y)) : a3 === 2 && Z(t3[0].x, t3[0].y, t3[1].x, t3[1].y, r2, true, true, i2);
    return i2;
  }
  function $(e4, t3, n2) {
    let r2 = e4.length / 2;
    if (r2 > 3) {
      let i2 = 1 - t3.curveTightness;
      n2.push(N(e4[2], e4[3]));
      for (let t4 = 1; t4 + 2 < r2; t4++) {
        let r3 = t4 * 2, a3 = r3 + 2;
        n2.push(F(e4[r3] + (i2 * e4[a3] - i2 * e4[r3 - 2]) / 6, e4[r3 + 1] + (i2 * e4[a3 + 1] - i2 * e4[r3 - 1]) / 6, e4[a3] + (i2 * e4[r3] - i2 * e4[r3 + 4]) / 6, e4[a3 + 1] + (i2 * e4[r3 + 1] - i2 * e4[r3 + 5]) / 6, e4[a3], e4[a3 + 1]));
      }
    }
  }
  function fe(e4, t3, n2, r2, i2, a3, o, s2) {
    let c2 = s2.roughness === 0, l = [], u = [];
    if (c2) {
      e4 /= 4, u.push({ x: t3 + r2 * Math.cos(-e4), y: n2 + i2 * Math.sin(-e4) });
      for (let a4 = 0; a4 <= Math.PI * 2; a4 += e4) {
        let e5 = { x: t3 + r2 * Math.cos(a4), y: n2 + i2 * Math.sin(a4) };
        l.push(e5), u.push(e5);
      }
      u.push({ x: t3 + r2 * Math.cos(0), y: n2 + i2 * Math.sin(0) }), u.push({ x: t3 + r2 * Math.cos(e4), y: n2 + i2 * Math.sin(e4) });
    } else {
      let c3 = Y(0.5, s2) - Math.PI / 2;
      u.push({ x: Y(a3, s2) + t3 + 0.9 * r2 * Math.cos(c3 - e4), y: Y(a3, s2) + n2 + 0.9 * i2 * Math.sin(c3 - e4) });
      let d = Math.PI * 2 + c3 - 0.01;
      for (let o2 = c3; o2 < d; o2 += e4) {
        let e5 = { x: Y(a3, s2) + t3 + r2 * Math.cos(o2), y: Y(a3, s2) + n2 + i2 * Math.sin(o2) };
        l.push(e5), u.push(e5);
      }
      u.push({ x: Y(a3, s2) + t3 + r2 * Math.cos(c3 + Math.PI * 2 + o * 0.5), y: Y(a3, s2) + n2 + i2 * Math.sin(c3 + Math.PI * 2 + o * 0.5) }), u.push({ x: Y(a3, s2) + t3 + 0.98 * r2 * Math.cos(c3 + o), y: Y(a3, s2) + n2 + 0.98 * i2 * Math.sin(c3 + o) }), u.push({ x: Y(a3, s2) + t3 + 0.9 * r2 * Math.cos(c3 + o * 0.5), y: Y(a3, s2) + n2 + 0.9 * i2 * Math.sin(c3 + o * 0.5) });
    }
    return [u, l];
  }
  function pe(e4, t3, n2, r2, i2, a3, o, s2) {
    let c2 = [];
    if (s2.roughness === 0) {
      e4 /= 4, c2.push(t3 + r2 * Math.cos(-e4), n2 + i2 * Math.sin(-e4));
      for (let a4 = 0; a4 <= Math.PI * 2; a4 += e4) c2.push(t3 + r2 * Math.cos(a4), n2 + i2 * Math.sin(a4));
      c2.push(t3 + r2 * Math.cos(0), n2 + i2 * Math.sin(0), t3 + r2 * Math.cos(e4), n2 + i2 * Math.sin(e4));
    } else {
      let l = Y(0.5, s2) - Math.PI / 2;
      c2.push(Y(a3, s2) + t3 + 0.9 * r2 * Math.cos(l - e4), Y(a3, s2) + n2 + 0.9 * i2 * Math.sin(l - e4));
      let u = Math.PI * 2 + l - 0.01;
      for (let o2 = l; o2 < u; o2 += e4) c2.push(Y(a3, s2) + t3 + r2 * Math.cos(o2), Y(a3, s2) + n2 + i2 * Math.sin(o2));
      c2.push(Y(a3, s2) + t3 + r2 * Math.cos(l + Math.PI * 2 + o * 0.5), Y(a3, s2) + n2 + i2 * Math.sin(l + Math.PI * 2 + o * 0.5), Y(a3, s2) + t3 + 0.98 * r2 * Math.cos(l + o), Y(a3, s2) + n2 + 0.98 * i2 * Math.sin(l + o), Y(a3, s2) + t3 + 0.9 * r2 * Math.cos(l + o * 0.5), Y(a3, s2) + n2 + 0.9 * i2 * Math.sin(l + o * 0.5));
    }
    return c2;
  }

  // node_modules/@rougher-stuff/geometry/lib/primitives.js
  function distanceSquared(first, second) {
    const deltaX = first.x - second.x;
    const deltaY = first.y - second.y;
    return deltaX * deltaX + deltaY * deltaY;
  }
  function distance(first, second) {
    return Math.sqrt(distanceSquared(first, second));
  }
  function unionBounds(bounds) {
    if (!bounds.length)
      return { minX: 0, minY: 0, maxX: 0, maxY: 0 };
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const item of bounds) {
      minX = Math.min(minX, item.minX);
      minY = Math.min(minY, item.minY);
      maxX = Math.max(maxX, item.maxX);
      maxY = Math.max(maxY, item.maxY);
    }
    return { minX, minY, maxX, maxY };
  }

  // node_modules/@rougher-stuff/geometry/lib/curve/index.js
  function distanceToSegmentSquared(point, start, end) {
    const lengthSquared = distanceSquared(start, end);
    if (lengthSquared === 0)
      return distanceSquared(point, start);
    const amount = Math.max(0, Math.min(1, ((point.x - start.x) * (end.x - start.x) + (point.y - start.y) * (end.y - start.y)) / lengthSquared));
    const projectionX = start.x + (end.x - start.x) * amount;
    const projectionY = start.y + (end.y - start.y) * amount;
    const deltaX = point.x - projectionX;
    const deltaY = point.y - projectionY;
    return deltaX * deltaX + deltaY * deltaY;
  }
  function distanceToSegmentSquaredScalars(pointX, pointY, startX, startY, endX, endY) {
    const deltaX = endX - startX;
    const deltaY = endY - startY;
    const lengthSquared = deltaX * deltaX + deltaY * deltaY;
    if (lengthSquared === 0) {
      const pointDeltaX = pointX - startX;
      const pointDeltaY = pointY - startY;
      return pointDeltaX * pointDeltaX + pointDeltaY * pointDeltaY;
    }
    const amount = Math.max(0, Math.min(1, ((pointX - startX) * deltaX + (pointY - startY) * deltaY) / lengthSquared));
    const projectionDeltaX = pointX - (startX + deltaX * amount);
    const projectionDeltaY = pointY - (startY + deltaY * amount);
    return projectionDeltaX * projectionDeltaX + projectionDeltaY * projectionDeltaY;
  }
  function flattenCubicRecursive(output, fromX, fromY, control1X, control1Y, control2X, control2Y, toX, toY, toleranceSquared, depth) {
    if (depth === 12 || distanceToSegmentSquaredScalars(control1X, control1Y, fromX, fromY, toX, toY) <= toleranceSquared && distanceToSegmentSquaredScalars(control2X, control2Y, fromX, fromY, toX, toY) <= toleranceSquared) {
      output.push({ x: toX, y: toY });
      return;
    }
    const firstMiddleX = (fromX + control1X) / 2;
    const firstMiddleY = (fromY + control1Y) / 2;
    const controlMiddleX = (control1X + control2X) / 2;
    const controlMiddleY = (control1Y + control2Y) / 2;
    const lastMiddleX = (control2X + toX) / 2;
    const lastMiddleY = (control2Y + toY) / 2;
    const leftControlX = (firstMiddleX + controlMiddleX) / 2;
    const leftControlY = (firstMiddleY + controlMiddleY) / 2;
    const rightControlX = (controlMiddleX + lastMiddleX) / 2;
    const rightControlY = (controlMiddleY + lastMiddleY) / 2;
    const midpointX = (leftControlX + rightControlX) / 2;
    const midpointY = (leftControlY + rightControlY) / 2;
    flattenCubicRecursive(output, fromX, fromY, firstMiddleX, firstMiddleY, leftControlX, leftControlY, midpointX, midpointY, toleranceSquared, depth + 1);
    flattenCubicRecursive(output, midpointX, midpointY, rightControlX, rightControlY, lastMiddleX, lastMiddleY, toX, toY, toleranceSquared, depth + 1);
  }
  function flattenCubicCoordinatesSquaredInto(output, fromX, fromY, cubic, toleranceSquared) {
    flattenCubicRecursive(output, fromX, fromY, cubic.data[0], cubic.data[1], cubic.data[2], cubic.data[3], cubic.data[4], cubic.data[5], toleranceSquared, 0);
  }
  function simplifyPoints(points, epsilon) {
    if (points.length <= 2)
      return points.map((point) => ({ x: point.x, y: point.y }));
    const output = [];
    const append = (start, end) => {
      let maximum = 0;
      let maximumIndex = start;
      for (let index = start + 1; index < end; index += 1) {
        const value = distanceToSegmentSquared(points[index], points[start], points[end]);
        if (value > maximum) {
          maximum = value;
          maximumIndex = index;
        }
      }
      if (maximum > epsilon * epsilon) {
        append(start, maximumIndex);
        append(maximumIndex, end);
      } else {
        if (!output.length)
          output.push({ x: points[start].x, y: points[start].y });
        output.push({ x: points[end].x, y: points[end].y });
      }
    };
    append(0, points.length - 1);
    return output;
  }

  // node_modules/@rougher-stuff/geometry/lib/path/arc.js
  function rotate(x2, y2, angle) {
    const cosine = Math.cos(angle);
    const sine = Math.sin(angle);
    return [x2 * cosine - y2 * sine, x2 * sine + y2 * cosine];
  }
  function arcToCubics(startX, startY, endX, endY, radiusXInput, radiusYInput, angleDegrees, largeArcFlag, sweepFlag) {
    let radiusX = Math.abs(radiusXInput);
    let radiusY = Math.abs(radiusYInput);
    if (radiusX === 0 || radiusY === 0)
      return [
        {
          type: "cubic",
          data: [startX, startY, endX, endY, endX, endY]
        }
      ];
    if (startX === endX && startY === endY)
      return [];
    const angle = Math.PI * angleDegrees / 180;
    const [rotatedStartX, rotatedStartY] = rotate(startX, startY, -angle);
    const [rotatedEndX, rotatedEndY] = rotate(endX, endY, -angle);
    const halfX = (rotatedStartX - rotatedEndX) / 2;
    const halfY = (rotatedStartY - rotatedEndY) / 2;
    let scale = halfX * halfX / (radiusX * radiusX) + halfY * halfY / (radiusY * radiusY);
    if (scale > 1) {
      scale = Math.sqrt(scale);
      radiusX *= scale;
      radiusY *= scale;
    }
    const radiusXSquared = radiusX * radiusX;
    const radiusYSquared = radiusY * radiusY;
    const numerator = radiusXSquared * radiusYSquared - radiusXSquared * halfY * halfY - radiusYSquared * halfX * halfX;
    const denominator = radiusXSquared * halfY * halfY + radiusYSquared * halfX * halfX;
    const multiplier = (largeArcFlag === sweepFlag ? -1 : 1) * Math.sqrt(Math.max(0, numerator / denominator));
    const centerX = multiplier * radiusX * halfY / radiusY + (rotatedStartX + rotatedEndX) / 2;
    const centerY = multiplier * -radiusY * halfX / radiusX + (rotatedStartY + rotatedEndY) / 2;
    const vectorAngle = (ux, uy, vx, vy) => {
      const sign = ux * vy - uy * vx < 0 ? -1 : 1;
      return sign * Math.acos(Math.max(-1, Math.min(1, (ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy)))));
    };
    const unitStartX = (rotatedStartX - centerX) / radiusX;
    const unitStartY = (rotatedStartY - centerY) / radiusY;
    const unitEndX = (rotatedEndX - centerX) / radiusX;
    const unitEndY = (rotatedEndY - centerY) / radiusY;
    let startAngle = vectorAngle(1, 0, unitStartX, unitStartY);
    let delta = vectorAngle(unitStartX, unitStartY, unitEndX, unitEndY);
    if (!sweepFlag && delta > 0)
      delta -= Math.PI * 2;
    if (sweepFlag && delta < 0)
      delta += Math.PI * 2;
    const count = Math.ceil(Math.abs(delta) / (Math.PI * 2 / 3));
    delta /= count;
    const output = [];
    for (let index = 0; index < count; index += 1) {
      const endAngle = startAngle + delta;
      const tangent = 4 / 3 * Math.tan(delta / 4);
      const startCos = Math.cos(startAngle);
      const startSin = Math.sin(startAngle);
      const endCos = Math.cos(endAngle);
      const endSin = Math.sin(endAngle);
      const localControl1 = [
        centerX + radiusX * (startCos - tangent * startSin),
        centerY + radiusY * (startSin + tangent * startCos)
      ];
      const localControl2 = [
        centerX + radiusX * (endCos + tangent * endSin),
        centerY + radiusY * (endSin - tangent * endCos)
      ];
      const localEnd = [centerX + radiusX * endCos, centerY + radiusY * endSin];
      const control1 = rotate(localControl1[0], localControl1[1], angle);
      const control2 = rotate(localControl2[0], localControl2[1], angle);
      const end = rotate(localEnd[0], localEnd[1], angle);
      output.push({
        type: "cubic",
        data: [
          control1[0],
          control1[1],
          control2[0],
          control2[1],
          index === count - 1 ? endX : end[0],
          index === count - 1 ? endY : end[1]
        ]
      });
      startAngle = endAngle;
    }
    return output;
  }

  // node_modules/@rougher-stuff/geometry/lib/path/parse-svg.js
  var PARAMETER_COUNTS = {
    A: 7,
    C: 6,
    H: 1,
    L: 2,
    M: 2,
    Q: 4,
    S: 4,
    T: 2,
    V: 1,
    Z: 0
  };
  var COMMANDS = "aAcChHlLmMqQsStTvVzZ";
  var NUMBER_PATTERN = /[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?/y;
  function skipSeparators(source, start) {
    let index = start;
    while (index < source.length) {
      const code = source.charCodeAt(index);
      if (code === 32 || code === 9 || code === 13 || code === 10 || code === 44)
        index += 1;
      else
        break;
    }
    return index;
  }
  function parseSvgPath(source) {
    const commands = [];
    let activeSubpath = false;
    let startX = 0;
    let startY = 0;
    let currentX = 0;
    let currentY = 0;
    let lastControlX = 0;
    let lastControlY = 0;
    let previousCommand = "";
    let index = skipSeparators(source, 0);
    let command = "";
    while (index < source.length) {
      index = skipSeparators(source, index);
      if (index >= source.length)
        break;
      const explicit = COMMANDS.includes(source[index]);
      if (explicit) {
        command = source[index];
        index += 1;
      } else if (!command)
        command = "M";
      const upper = command.toUpperCase();
      const count = PARAMETER_COUNTS[upper];
      if (count === void 0 || !explicit && count === 0)
        throw new Error(`Bad SVG path command: ${command}`);
      const values = new Array(count);
      for (let parameter = 0; parameter < count; parameter += 1) {
        index = skipSeparators(source, index);
        NUMBER_PATTERN.lastIndex = index;
        const match = NUMBER_PATTERN.exec(source);
        if (!match)
          throw new Error(index >= source.length ? "Path data ended short" : `Parameter is not a number: ${command}`);
        const value = Number(match[0]);
        if (!Number.isFinite(value))
          throw new Error("Path coordinates must be finite");
        values[parameter] = value === 0 ? 0 : value;
        index = NUMBER_PATTERN.lastIndex;
      }
      const relative = command !== upper;
      const coordinate = (valueIndex) => values[valueIndex] + (relative ? valueIndex % 2 ? currentY : currentX : 0);
      if (upper === "M") {
        currentX = coordinate(0);
        currentY = coordinate(1);
        startX = currentX;
        startY = currentY;
        commands.push({ type: "move", data: [currentX, currentY] });
        activeSubpath = true;
        command = relative ? "l" : "L";
      } else {
        if (!activeSubpath) {
          startX = currentX;
          startY = currentY;
          commands.push({ type: "move", data: [currentX, currentY] });
          activeSubpath = true;
        }
        switch (upper) {
          case "L":
            currentX = coordinate(0);
            currentY = coordinate(1);
            commands.push({ type: "line", data: [currentX, currentY] });
            break;
          case "H":
            currentX = values[0] + (relative ? currentX : 0);
            commands.push({ type: "line", data: [currentX, currentY] });
            break;
          case "V":
            currentY = values[0] + (relative ? currentY : 0);
            commands.push({ type: "line", data: [currentX, currentY] });
            break;
          case "C": {
            const control1X = coordinate(0);
            const control1Y = coordinate(1);
            const control2X = coordinate(2);
            const control2Y = coordinate(3);
            currentX = coordinate(4);
            currentY = coordinate(5);
            commands.push({
              type: "cubic",
              data: [control1X, control1Y, control2X, control2Y, currentX, currentY]
            });
            lastControlX = control2X;
            lastControlY = control2Y;
            break;
          }
          case "S": {
            const reflected = previousCommand === "C" || previousCommand === "S";
            const control1X = reflected ? 2 * currentX - lastControlX : currentX;
            const control1Y = reflected ? 2 * currentY - lastControlY : currentY;
            const control2X = coordinate(0);
            const control2Y = coordinate(1);
            currentX = coordinate(2);
            currentY = coordinate(3);
            commands.push({
              type: "cubic",
              data: [control1X, control1Y, control2X, control2Y, currentX, currentY]
            });
            lastControlX = control2X;
            lastControlY = control2Y;
            break;
          }
          case "Q":
          case "T": {
            const smooth = upper === "T";
            const reflected = previousCommand === "Q" || previousCommand === "T";
            const controlX = smooth ? reflected ? 2 * currentX - lastControlX : currentX : coordinate(0);
            const controlY = smooth ? reflected ? 2 * currentY - lastControlY : currentY : coordinate(1);
            const endX = smooth ? coordinate(0) : coordinate(2);
            const endY = smooth ? coordinate(1) : coordinate(3);
            commands.push({
              type: "cubic",
              data: [
                currentX + 2 * (controlX - currentX) / 3,
                currentY + 2 * (controlY - currentY) / 3,
                endX + 2 * (controlX - endX) / 3,
                endY + 2 * (controlY - endY) / 3,
                endX,
                endY
              ]
            });
            lastControlX = controlX;
            lastControlY = controlY;
            currentX = endX;
            currentY = endY;
            break;
          }
          case "A": {
            const endX = values[5] + (relative ? currentX : 0);
            const endY = values[6] + (relative ? currentY : 0);
            const curves = arcToCubics(currentX, currentY, endX, endY, values[0], values[1], values[2], values[3], values[4]);
            for (const curve of curves)
              commands.push(curve);
            currentX = endX;
            currentY = endY;
            break;
          }
          case "Z":
            commands.push({ type: "close", data: [] });
            currentX = startX;
            currentY = startY;
            activeSubpath = false;
            command = "";
            break;
        }
      }
      previousCommand = upper;
    }
    return { commands };
  }

  // node_modules/@rougher-stuff/geometry/lib/path/index.js
  function flattenPath(path, tolerance = 0.5, simplification) {
    const result = [];
    const safeTolerance = Math.max(1e-4, tolerance);
    const toleranceSquared = safeTolerance * safeTolerance;
    let points;
    let startX = 0;
    let startY = 0;
    let currentX = 0;
    let currentY = 0;
    const finish = () => {
      if (!points)
        return;
      result.push(simplification && simplification > 0 ? simplifyPoints(points, simplification) : points);
      points = void 0;
    };
    for (const command of path.commands) {
      if (command.type === "move") {
        finish();
        startX = currentX = command.data[0];
        startY = currentY = command.data[1];
        points = [{ x: currentX, y: currentY }];
      } else if (command.type === "close") {
        if (points && (currentX !== startX || currentY !== startY))
          points.push({ x: startX, y: startY });
        currentX = startX;
        currentY = startY;
      } else {
        if (!points) {
          startX = currentX;
          startY = currentY;
          points = [{ x: currentX, y: currentY }];
        }
        if (command.type === "line")
          points.push({ x: command.data[0], y: command.data[1] });
        else
          flattenCubicCoordinatesSquaredInto(points, currentX, currentY, command, toleranceSquared);
        currentX = command.type === "line" ? command.data[0] : command.data[4];
        currentY = command.type === "line" ? command.data[1] : command.data[5];
      }
    }
    finish();
    return result;
  }
  function includeBounds(bounds, x2, y2) {
    bounds.minX = Math.min(bounds.minX, x2);
    bounds.minY = Math.min(bounds.minY, y2);
    bounds.maxX = Math.max(bounds.maxX, x2);
    bounds.maxY = Math.max(bounds.maxY, y2);
  }
  function includeCubicAt(bounds, amount, currentX, currentY, command) {
    if (amount <= 0 || amount >= 1)
      return;
    const inverse = 1 - amount;
    includeBounds(bounds, inverse ** 3 * currentX + 3 * inverse ** 2 * amount * command.data[0] + 3 * inverse * amount ** 2 * command.data[2] + amount ** 3 * command.data[4], inverse ** 3 * currentY + 3 * inverse ** 2 * amount * command.data[1] + 3 * inverse * amount ** 2 * command.data[3] + amount ** 3 * command.data[5]);
  }
  function pathBounds(path) {
    if (!path.commands.length)
      return { minX: 0, minY: 0, maxX: 0, maxY: 0 };
    const bounds = {
      minX: Infinity,
      minY: Infinity,
      maxX: -Infinity,
      maxY: -Infinity
    };
    let currentX = 0;
    let currentY = 0;
    for (const command of path.commands) {
      if (command.type === "close")
        continue;
      const endX = command.type === "cubic" ? command.data[4] : command.data[0];
      const endY = command.type === "cubic" ? command.data[5] : command.data[1];
      if (command.type === "cubic") {
        for (let axis = 0; axis < 2; axis += 1) {
          const start = axis === 0 ? currentX : currentY;
          const control1 = command.data[axis];
          const control2 = command.data[axis + 2];
          const end = command.data[axis + 4];
          const a3 = -start + 3 * control1 - 3 * control2 + end;
          const b2 = 2 * (start - 2 * control1 + control2);
          const c2 = control1 - start;
          if (Math.abs(a3) < 1e-12) {
            if (Math.abs(b2) >= 1e-12)
              includeCubicAt(bounds, -c2 / b2, currentX, currentY, command);
          } else {
            const discriminant = b2 * b2 - 4 * a3 * c2;
            if (discriminant >= 0) {
              const root = Math.sqrt(discriminant);
              const denominator = 2 * a3;
              includeCubicAt(bounds, (-b2 + root) / denominator, currentX, currentY, command);
              includeCubicAt(bounds, (-b2 - root) / denominator, currentX, currentY, command);
            }
          }
        }
      }
      includeBounds(bounds, endX, endY);
      currentX = endX;
      currentY = endY;
    }
    return bounds.minX === Infinity ? { minX: 0, minY: 0, maxX: 0, maxY: 0 } : bounds;
  }
  function pathLength(path, tolerance = 0.5) {
    let length = 0;
    for (const points of flattenPath(path, tolerance))
      for (let index = 1; index < points.length; index += 1)
        length += distance(points[index - 1], points[index]);
    return length;
  }

  // node_modules/@rougher-stuff/animation/lib/index.js
  function completion() {
    let resolve = () => {
    };
    const promise = new Promise((complete) => {
      resolve = complete;
    });
    return { promise, resolve };
  }
  function defaultClock() {
    if (typeof requestAnimationFrame === "function") {
      return {
        now: () => typeof performance === "undefined" ? Date.now() : performance.now(),
        request: (callback) => requestAnimationFrame(callback),
        cancel: (handle) => cancelAnimationFrame(handle)
      };
    }
    return {
      now: () => Date.now(),
      request: (callback) => setTimeout(() => callback(Date.now()), 16),
      cancel: (handle) => clearTimeout(handle)
    };
  }
  function easingFunction(easing) {
    if (typeof easing === "function")
      return easing;
    switch (easing) {
      case "linear":
        return (progress) => progress;
      case "ease-in":
        return (progress) => progress * progress;
      case "ease-out":
        return (progress) => 1 - (1 - progress) ** 2;
      case "ease-in-out":
        return (progress) => progress < 0.5 ? 2 * progress * progress : 1 - (-2 * progress + 2) ** 2 / 2;
    }
  }
  function clamp(progress) {
    if (!Number.isFinite(progress))
      throw new RangeError("animation progress must be finite");
    return Math.max(0, Math.min(1, progress));
  }
  var ProgressAnimation = class {
    constructor(options = {}) {
      var _a, _b, _c, _d, _e;
      this.currentState = "idle";
      this.direction = 1;
      this.lastTimestamp = 0;
      this.cycle = completion();
      this.listeners = {
        update: /* @__PURE__ */ new Set(),
        finish: /* @__PURE__ */ new Set(),
        cancel: /* @__PURE__ */ new Set()
      };
      this.duration = (_a = options.duration) !== null && _a !== void 0 ? _a : 300;
      if (!Number.isFinite(this.duration) || this.duration < 0) {
        throw new RangeError("animation duration must be a finite non-negative number");
      }
      this.ease = easingFunction((_b = options.easing) !== null && _b !== void 0 ? _b : "linear");
      this.updateCallback = (_c = options.update) !== null && _c !== void 0 ? _c : (() => {
      });
      this.clock = (_d = options.clock) !== null && _d !== void 0 ? _d : defaultClock();
      this.currentProgress = clamp((_e = options.initialProgress) !== null && _e !== void 0 ? _e : 0);
      this.apply();
      if (options.autoplay !== false)
        this.play();
    }
    get state() {
      return this.currentState;
    }
    get progress() {
      return this.currentProgress;
    }
    get finished() {
      return this.cycle.promise;
    }
    play() {
      if (this.currentState === "running")
        return this;
      if (this.currentState === "finished" || this.currentState === "cancelled") {
        this.cycle = completion();
        if (this.currentState === "cancelled" || this.currentProgress === (this.direction > 0 ? 1 : 0)) {
          this.currentProgress = this.direction > 0 ? 0 : 1;
          this.apply();
        }
      }
      if (this.duration === 0) {
        this.currentProgress = this.direction > 0 ? 1 : 0;
        this.apply();
        this.complete();
        return this;
      }
      this.currentState = "running";
      this.lastTimestamp = this.clock.now();
      this.schedule();
      return this;
    }
    pause() {
      if (this.currentState !== "running")
        return this;
      this.cancelFrame();
      this.currentState = "paused";
      return this;
    }
    reverse() {
      this.direction = this.direction === 1 ? -1 : 1;
      if (this.currentState === "running")
        this.lastTimestamp = this.clock.now();
      else
        this.play();
      return this;
    }
    seek(progress) {
      this.currentProgress = clamp(progress);
      if (this.currentState === "finished" || this.currentState === "cancelled") {
        this.cycle = completion();
        this.currentState = "paused";
      }
      this.apply();
      return this;
    }
    cancel() {
      if (this.currentState === "cancelled")
        return;
      this.cancelFrame();
      this.currentState = "cancelled";
      this.emit("cancel");
      this.cycle.resolve();
    }
    on(event, callback) {
      this.listeners[event].add(callback);
      return () => this.listeners[event].delete(callback);
    }
    schedule() {
      this.frame = this.clock.request((timestamp) => this.tick(timestamp));
    }
    tick(timestamp) {
      if (this.currentState !== "running")
        return;
      const elapsed = Math.max(0, timestamp - this.lastTimestamp);
      this.lastTimestamp = timestamp;
      this.currentProgress = clamp(this.currentProgress + elapsed / this.duration * this.direction);
      this.apply();
      if (this.direction === 1 && this.currentProgress === 1 || this.direction === -1 && this.currentProgress === 0) {
        this.complete();
      } else {
        this.schedule();
      }
    }
    complete() {
      this.cancelFrame();
      this.currentState = "finished";
      this.emit("finish");
      this.cycle.resolve();
    }
    apply() {
      this.updateCallback(this.ease(this.currentProgress));
      this.emit("update");
    }
    emit(event) {
      for (const callback of this.listeners[event])
        callback();
    }
    cancelFrame() {
      if (this.frame === void 0)
        return;
      this.clock.cancel(this.frame);
      this.frame = void 0;
    }
  };
  function createAnimation(options = {}) {
    return new ProgressAnimation(options);
  }
  function createTimeline(items, options = {}) {
    const count = items.length;
    const ranges = items.map((item, index) => {
      var _a, _b;
      return {
        controller: item.controller,
        start: clamp((_a = item.start) !== null && _a !== void 0 ? _a : count ? index / count : 0),
        end: clamp((_b = item.end) !== null && _b !== void 0 ? _b : count ? (index + 1) / count : 1)
      };
    });
    for (const range of ranges) {
      if (range.end < range.start)
        throw new RangeError("timeline item end must follow its start");
    }
    return createAnimation(Object.assign(Object.assign({}, options), { update(progress) {
      var _a;
      for (const range of ranges) {
        const duration = range.end - range.start;
        range.controller.seek(duration === 0 ? progress >= range.end ? 1 : 0 : clamp((progress - range.start) / duration));
      }
      (_a = options.update) === null || _a === void 0 ? void 0 : _a.call(options, progress);
    } }));
  }

  // node_modules/@rougher-stuff/rough-notation/bundled/rough-notation-D-EYoedu.js
  function m(e4) {
    switch (e4) {
      case `top`:
        return [Math.PI, Math.PI];
      case `bottom`:
        return [0, Math.PI];
      case `left`:
        return [Math.PI / 2, Math.PI];
      case `right`:
        return [-Math.PI / 2, Math.PI];
      default:
        return [0, Math.PI * 2];
    }
  }
  function h(e4) {
    if (Array.isArray(e4)) {
      let t4 = Math.max(0, e4[0]), n2 = Math.max(0, e4[1]);
      return t4 <= n2 ? [t4, n2] : [n2, t4];
    }
    let t3 = Math.max(0, e4 == null ? 12 : e4);
    return [t3, t3];
  }
  function g(e4, t3, n2) {
    var r2, i2, a3, s2;
    let c2 = Math.max(1, Math.min(512, Math.floor((r2 = t3.rays) == null ? 12 : r2))), l = Math.max(0, (i2 = t3.innerGap) == null ? 8 : i2), u = Math.max(0, e4.width / 2 + l), d = Math.max(0, e4.height / 2 + l), f = { x: e4.x + e4.width / 2, y: e4.y + e4.height / 2 }, [p, g2] = m((a3 = t3.coverage) == null ? `full` : a3), [_2, v2] = h((s2 = t3.rayLength) == null ? [6, 18] : s2), y2 = new t(n2 || 1), b2 = [];
    for (let e5 = 0; e5 < c2; e5 += 1) {
      let n3 = p + (t3.distribution === `random` ? (e5 + y2.next()) / c2 : (e5 + 0.5) / c2) * g2, r3 = Math.cos(n3), i3 = Math.sin(n3), a4 = Math.abs(r3) > 1e-9 ? u / Math.abs(r3) : 1 / 0, o = Math.abs(i3) > 1e-9 ? d / Math.abs(i3) : 1 / 0, s3 = Math.min(a4, o), l2 = _2 + y2.next() * (v2 - _2), m2 = { x: f.x + r3 * s3, y: f.y + i3 * s3 };
      b2.push({ start: m2, end: { x: m2.x + r3 * l2, y: m2.y + i3 * l2 } });
    }
    return b2;
  }
  function _(e4) {
    "@babel/helpers - typeof";
    return _ = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e5) {
      return typeof e5;
    } : function(e5) {
      return e5 && typeof Symbol == `function` && e5.constructor === Symbol && e5 !== Symbol.prototype ? `symbol` : typeof e5;
    }, _(e4);
  }
  function v(e4, t3) {
    if (_(e4) != `object` || !e4) return e4;
    var n2 = e4[Symbol.toPrimitive];
    if (n2 !== void 0) {
      var r2 = n2.call(e4, t3 || `default`);
      if (_(r2) != `object`) return r2;
      throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t3 === `string` ? String : Number)(e4);
  }
  function y(e4) {
    var t3 = v(e4, `string`);
    return _(t3) == `symbol` ? t3 : t3 + ``;
  }
  function b(e4, t3, n2) {
    return (t3 = y(t3)) in e4 ? Object.defineProperty(e4, t3, { value: n2, enumerable: true, configurable: true, writable: true }) : e4[t3] = n2, e4;
  }
  function x(e4, t3) {
    var n2 = Object.keys(e4);
    if (Object.getOwnPropertySymbols) {
      var r2 = Object.getOwnPropertySymbols(e4);
      t3 && (r2 = r2.filter(function(t4) {
        return Object.getOwnPropertyDescriptor(e4, t4).enumerable;
      })), n2.push.apply(n2, r2);
    }
    return n2;
  }
  function S(e4) {
    for (var t3 = 1; t3 < arguments.length; t3++) {
      var n2 = arguments[t3] == null ? {} : arguments[t3];
      t3 % 2 ? x(Object(n2), true).forEach(function(t4) {
        b(e4, t4, n2[t4]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e4, Object.getOwnPropertyDescriptors(n2)) : x(Object(n2)).forEach(function(t4) {
        Object.defineProperty(e4, t4, Object.getOwnPropertyDescriptor(n2, t4));
      });
    }
    return e4;
  }
  var C = { 0: `abcedf`, 1: `bc`, 2: `abged`, 3: `abgcd`, 4: `fgbc`, 5: `afgcd`, 6: `afgecd`, 7: `abc`, 8: `abcdefg`, 9: `abfgcd`, "-": `g` };
  function w(e4, r2, i2) {
    let a3 = { x: e4.x + e4.width / 2, y: e4.y + e4.height / 2 }, o = Math.max(2, Math.min(e4.width, e4.height) * 0.38);
    if (r2.type === `asterisk`) return Array.from({ length: 3 }, (e5, t3) => {
      let r3 = Math.PI * t3 / 3, s3 = Math.cos(r3) * o, c3 = Math.sin(r3) * o;
      return te(a3.x - s3, a3.y - c3, a3.x + s3, a3.y + c3, i2);
    });
    if (r2.type === `dot`) return [ie(a3.x, a3.y, o, o, S(S({}, i2), {}, { disableMultiStroke: false }))];
    let s2 = String(Math.trunc(r2.value)), c2 = Math.min(o * 0.72, o * 1.45 / Math.max(1, s2.length)), l = o * 1.25, u = c2 * 0.2, d = s2.length * c2 + Math.max(0, s2.length - 1) * u, f = a3.x - d / 2, p = a3.y - l / 2, m2 = [ie(a3.x, a3.y, o * 2, o * 2, i2)], h2 = (e5, t3) => {
      let n2 = p + l / 2, r3 = e5 + c2, i3 = p + l;
      switch (t3) {
        case `a`:
          return [e5, p, r3, p];
        case `b`:
          return [r3, p, r3, n2];
        case `c`:
          return [r3, n2, r3, i3];
        case `d`:
          return [e5, i3, r3, i3];
        case `e`:
          return [e5, n2, e5, i3];
        case `f`:
          return [e5, p, e5, n2];
        default:
          return [e5, n2, r3, n2];
      }
    };
    for (let e5 = 0; e5 < s2.length; e5 += 1) {
      var g2;
      let t3 = f + e5 * (c2 + u);
      for (let r3 of (g2 = C[s2[e5]]) == null ? `` : g2) {
        let [e6, a4, o2, s3] = h2(t3, r3);
        m2.push(te(e6, a4, o2, s3, i2));
      }
    }
    return m2;
  }
  function T(e4, t3, n2) {
    var r2, i2;
    return { maxRandomnessOffset: 2, roughness: (r2 = n2.roughness) == null ? e4 === `highlight` ? 3 : 1.5 : r2, bowing: (i2 = n2.bowing) == null ? 1 : i2, stroke: `#000`, strokeWidth: 1.5, curveTightness: 0, curveFitting: 0.95, curveStepCount: 9, fillStyle: `hachure`, fillRule: `nonzero`, fillWeight: -1, hachureAngle: -41, hachureGap: -1, dashOffset: -1, dashGap: -1, zigzagOffset: -1, disableMultiStroke: e4 !== `double`, disableMultiStrokeFill: false, preserveVertices: false, fillShapeRoughnessGain: 0.8, seed: t3 };
  }
  function E(e4) {
    let t3 = e4.padding;
    if (t3 || t3 === 0) {
      if (typeof t3 == `number`) return [t3, t3, t3, t3];
      if (Array.isArray(t3)) {
        let e5 = t3;
        if (e5.length) switch (e5.length) {
          case 4:
            return [...e5];
          case 1:
            return [e5[0], e5[0], e5[0], e5[0]];
          case 2:
            return [...e5, ...e5];
          case 3:
            return [...e5, e5[1]];
          default:
            return [e5[0], e5[1], e5[2], e5[3]];
        }
      }
    }
    return [5, 5, 5, 5];
  }
  function D(a3, o, s2, c2, l, u, d = []) {
    let f = [], p = s2.strokeWidth || 2, m2 = E(s2), h2 = s2.animate === void 0 || !!s2.animate, _2 = s2.iterations || 2, v2 = +!!s2.rtl, y2 = T(`single`, u, s2);
    switch (s2.type) {
      case `underline`: {
        let e4 = o.y + o.height + m2[2];
        for (let t3 = v2; t3 < _2 + v2; t3++) t3 % 2 ? f.push(te(o.x + o.width, e4, o.x, e4, y2)) : f.push(te(o.x, e4, o.x + o.width, e4, y2));
        break;
      }
      case `strike-through`: {
        let e4 = o.y + o.height / 2;
        for (let t3 = v2; t3 < _2 + v2; t3++) t3 % 2 ? f.push(te(o.x + o.width, e4, o.x, e4, y2)) : f.push(te(o.x, e4, o.x + o.width, e4, y2));
        break;
      }
      case `box`: {
        let e4 = o.x - m2[3], t3 = o.y - m2[0], n2 = o.width + (m2[1] + m2[3]), r2 = o.height + (m2[0] + m2[2]);
        for (let a4 = 0; a4 < _2; a4++) f.push(ne(e4, t3, n2, r2, y2));
        break;
      }
      case `bracket`: {
        let e4 = Array.isArray(s2.brackets) ? s2.brackets : s2.brackets ? [s2.brackets] : [`right`], t3 = o.x - m2[3] * 2, n2 = o.x + o.width + m2[1] * 2, i2 = o.y - m2[0] * 2, a4 = o.y + o.height + m2[2] * 2;
        for (let s3 of e4) {
          let e5;
          switch (s3) {
            case `bottom`:
              e5 = [{ x: t3, y: o.y + o.height }, { x: t3, y: a4 }, { x: n2, y: a4 }, { x: n2, y: o.y + o.height }];
              break;
            case `top`:
              e5 = [{ x: t3, y: o.y }, { x: t3, y: i2 }, { x: n2, y: i2 }, { x: n2, y: o.y }];
              break;
            case `left`:
              e5 = [{ x: o.x, y: i2 }, { x: t3, y: i2 }, { x: t3, y: a4 }, { x: o.x, y: a4 }];
              break;
            case `right`:
              e5 = [{ x: o.x + o.width, y: i2 }, { x: n2, y: i2 }, { x: n2, y: a4 }, { x: o.x + o.width, y: a4 }];
          }
          e5 && f.push(I(e5, false, y2));
        }
        break;
      }
      case `crossed-off`: {
        let e4 = o.x, t3 = o.y, r2 = e4 + o.width, i2 = t3 + o.height;
        for (let a4 = v2; a4 < _2 + v2; a4++) a4 % 2 ? f.push(te(r2, i2, e4, t3, y2)) : f.push(te(e4, t3, r2, i2, y2));
        for (let a4 = v2; a4 < _2 + v2; a4++) a4 % 2 ? f.push(te(e4, i2, r2, t3, y2)) : f.push(te(r2, t3, e4, i2, y2));
        break;
      }
      case `circle`: {
        let e4 = T(`double`, u, s2), n2 = o.width + (m2[1] + m2[3]), r2 = o.height + (m2[0] + m2[2]), i2 = o.x - m2[3] + n2 / 2, a4 = o.y - m2[0] + r2 / 2, c3 = Math.floor(_2 / 2), l2 = _2 - c3 * 2;
        for (let o2 = 0; o2 < c3; o2++) f.push(ie(i2, a4, n2, r2, e4));
        for (let e5 = 0; e5 < l2; e5++) f.push(ie(i2, a4, n2, r2, y2));
        break;
      }
      case `highlight`: {
        let e4 = T(`highlight`, u, s2);
        p = o.height * 0.95;
        let t3 = o.y + o.height / 2;
        for (let r2 = v2; r2 < _2 + v2; r2++) r2 % 2 ? f.push(te(o.x + o.width, t3, o.x, t3, e4)) : f.push(te(o.x, t3, o.x + o.width, t3, e4));
        break;
      }
      case `sun-lines`:
        for (let e4 of g(o, s2, u)) f.push(te(e4.start.x, e4.start.y, e4.end.x, e4.end.y, y2));
        break;
      case `callout-marker`:
        var b2;
        f.push(...w(o, (b2 = s2.marker) == null ? { type: `asterisk` } : b2, y2));
    }
    if (f.length) {
      let t3 = ee(f), n2 = [], r2 = [], i2 = 0, o2 = (e4, t4, n3) => {
        e4.getAttribute(t4) !== n3 && e4.setAttribute(t4, n3);
      };
      for (let c3 = 0; c3 < t3.length; c3 += 1) {
        var x2;
        let l2 = t3[c3], u2 = (x2 = d[c3]) == null ? a3.ownerDocument.createElementNS(e, `path`) : x2;
        if (o2(u2, `d`, l2), o2(u2, `fill`, `none`), o2(u2, `stroke`, s2.color || `currentColor`), o2(u2, `stroke-width`, `${p}`), h2) {
          let e4 = u2.getTotalLength();
          n2.push(e4), i2 += e4;
        }
        u2.parentNode || a3.appendChild(u2), r2.push(u2);
      }
      if (h2) {
        let e4 = 0;
        for (let t4 = 0; t4 < r2.length; t4++) {
          let a4 = r2[t4], o3 = n2[t4], s3 = i2 ? o3 / i2 * l : 0, u2 = c2 + e4, d2 = a4.style;
          d2.strokeDashoffset = `${o3}`, d2.strokeDasharray = `${o3}`, d2.animation = `rough-notation-dash ${s3}ms ease-out ${u2}ms forwards`, e4 += s3;
        }
      } else for (let e4 of r2) e4.style.strokeDashoffset = ``, e4.style.strokeDasharray = ``, e4.style.animation = ``;
      return r2;
    }
    return [];
  }
  function ee(e4) {
    let t3 = [];
    for (let n2 of e4) t3.push(...r(n2.path));
    return t3;
  }
  var O = /* @__PURE__ */ new WeakMap();
  var k = class {
    constructor(e4, t3, n2) {
      this.coordinator = e4, this.participant = t3, this.tracksScroll = n2, this.elements = /* @__PURE__ */ new Set(), this.active = true;
    }
    request() {
      this.active && this.coordinator.request(this);
    }
    updateElements(e4) {
      this.active && this.coordinator.updateElements(this, e4);
    }
    dispose() {
      this.active && (this.active = false, this.coordinator.remove(this));
    }
  };
  var te2 = class {
    constructor(e4, t3) {
      this.document = e4, this.view = t3, this.subscriptions = /* @__PURE__ */ new Set(), this.dirty = /* @__PURE__ */ new Set(), this.observed = /* @__PURE__ */ new Map(), this.frameUsesAnimation = false, this.scrollSubscriptions = 0, this.scheduleAll = () => {
        for (let e5 of this.subscriptions) this.dirty.add(e5);
        this.scheduleFrame();
      }, this.scheduleScrolled = (e5) => {
        for (let t4 of this.subscriptions) (t4.tracksScroll === true || t4.tracksScroll === `nested` && e5.target !== this.document) && this.dirty.add(t4);
        this.scheduleFrame();
      }, this.scheduleObserved = (e5) => {
        for (let t4 of e5) {
          let e6 = this.observed.get(t4.target);
          if (e6) for (let t5 of e6) this.dirty.add(t5);
        }
        this.scheduleFrame();
      }, this.flush = () => {
        this.frame = void 0;
        let e5 = [...this.dirty].filter((e6) => e6.active);
        this.dirty.clear();
        let t4 = e5.map((e6) => e6.participant.measure());
        for (let n3 = 0; n3 < e5.length; n3 += 1) {
          let r2 = e5[n3];
          r2.active && r2.participant.update(t4[n3]);
        }
      }, t3.addEventListener(`resize`, this.scheduleAll, { passive: true });
      let n2 = t3.ResizeObserver;
      n2 && (this.observer = new n2(this.scheduleObserved));
    }
    add(e4, t3, n2) {
      let r2 = new k(this, e4, n2);
      return n2 && (this.scrollSubscriptions === 0 && this.document.addEventListener(`scroll`, this.scheduleScrolled, { passive: true, capture: true }), this.scrollSubscriptions += 1), this.subscriptions.add(r2), this.updateElements(r2, t3), r2;
    }
    request(e4) {
      this.dirty.add(e4), this.scheduleFrame();
    }
    updateElements(e4, t3) {
      for (let n2 of e4.elements) t3.includes(n2) || this.unobserve(n2, e4);
      for (let n2 of t3) e4.elements.has(n2) || this.observe(n2, e4);
    }
    remove(e4) {
      this.subscriptions.delete(e4), e4.tracksScroll && (--this.scrollSubscriptions, this.scrollSubscriptions === 0 && this.document.removeEventListener(`scroll`, this.scheduleScrolled, true)), this.dirty.delete(e4);
      for (let t3 of e4.elements) this.unobserve(t3, e4);
      this.subscriptions.size === 0 && this.dispose();
    }
    observe(e4, t3) {
      let n2 = this.observed.get(e4);
      if (!n2) {
        var r2;
        n2 = /* @__PURE__ */ new Set(), this.observed.set(e4, n2), (r2 = this.observer) == null || r2.observe(e4);
      }
      n2.add(t3), t3.elements.add(e4);
    }
    unobserve(e4, t3) {
      let n2 = this.observed.get(e4);
      if (n2 == null || n2.delete(t3), t3.elements.delete(e4), (n2 == null ? void 0 : n2.size) === 0) {
        var r2;
        this.observed.delete(e4), (r2 = this.observer) == null || r2.unobserve(e4);
      }
    }
    scheduleFrame() {
      this.frame === void 0 && this.dirty.size !== 0 && (typeof this.view.requestAnimationFrame == `function` ? (this.frameUsesAnimation = true, this.frame = this.view.requestAnimationFrame(this.flush)) : (this.frameUsesAnimation = false, this.frame = this.view.setTimeout(this.flush, 0)));
    }
    dispose() {
      var e4;
      this.view.removeEventListener(`resize`, this.scheduleAll), (e4 = this.observer) == null || e4.disconnect(), this.frame !== void 0 && (this.frameUsesAnimation ? this.view.cancelAnimationFrame(this.frame) : this.view.clearTimeout(this.frame)), this.frame = void 0, O.delete(this.document);
    }
  };
  function A(e4, t3, n2, r2) {
    let i2 = e4.defaultView;
    if (!i2) return;
    let a3 = O.get(e4);
    return a3 || (a3 = new te2(e4, i2), O.set(e4, a3)), a3.add(t3, n2, r2);
  }
  function j(e4) {
    return { x: e4.x || e4.left, y: e4.y || e4.top, width: e4.width, height: e4.height };
  }
  function M(e4) {
    let t3 = e4.filter((e5) => e5.width > 0 || e5.height > 0).sort((e5, t4) => e5.y - t4.y || e5.x - t4.x), n2 = [];
    for (let e5 of t3) {
      let t4 = n2[n2.length - 1];
      if (!(t4 && Math.abs(t4.y - e5.y) <= 1 && Math.abs(t4.height - e5.height) <= 1 && e5.x <= t4.x + t4.width + 1)) {
        n2.push(S({}, e5));
        continue;
      }
      let r2 = Math.max(t4.x + t4.width, e5.x + e5.width), i2 = Math.min(t4.x, e5.x);
      n2[n2.length - 1] = { x: i2, y: Math.min(t4.y, e5.y), width: r2 - i2, height: Math.max(t4.height, e5.height) };
    }
    return n2;
  }
  function N2(e4) {
    if (!e4.length) return { x: 0, y: 0, width: 0, height: 0 };
    let t3 = unionBounds(e4.map((e5) => ({ minX: e5.x, minY: e5.y, maxX: e5.x + e5.width, maxY: e5.y + e5.height })));
    return { x: t3.minX, y: t3.minY, width: t3.maxX - t3.minX, height: t3.maxY - t3.minY };
  }
  function P2(e4) {
    return !Array.isArray(e4) && e4.nodeType === 1;
  }
  function F2(e4) {
    return !Array.isArray(e4) && `commonAncestorContainer` in e4 && `getClientRects` in e4;
  }
  function I2(e4) {
    if (Array.isArray(e4)) {
      var t3;
      let n3 = (t3 = e4[0]) == null ? void 0 : t3.ownerDocument;
      if (n3) return n3;
    } else if (P2(e4)) return e4.ownerDocument;
    else if (F2(e4)) {
      var n2;
      return (n2 = e4.commonAncestorContainer.ownerDocument) == null ? e4.commonAncestorContainer : n2;
    } else if (e4.ownerDocument) return e4.ownerDocument;
    let r2 = globalThis.document;
    if (!r2) throw Error(`A virtual annotation target requires ownerDocument outside a browser`);
    return r2;
  }
  function L2(e4) {
    let t3 = e4.commonAncestorContainer.nodeType === 1 ? e4.commonAncestorContainer : e4.commonAncestorContainer.parentElement;
    return t3 ? [t3, ...Array.from(t3.querySelectorAll(`*`))].filter((t4) => {
      try {
        return e4.intersectsNode(t4);
      } catch (e5) {
        return false;
      }
    }) : [];
  }
  function R2(e4) {
    let t3 = I2(e4);
    if (Array.isArray(e4)) {
      let n3 = [...e4];
      return { document: t3, kind: `elements`, rects: () => {
        let e5 = [];
        for (let t4 of n3) e5.push(...Array.from(t4.getClientRects()));
        return e5;
      }, bounds() {
        return N2(this.rects());
      }, observedElements: () => n3 };
    }
    if (P2(e4)) return { document: t3, kind: `element`, rects: () => Array.from(e4.getClientRects()), bounds: () => j(e4.getBoundingClientRect()), observedElements: () => [e4] };
    if (F2(e4)) return { document: t3, kind: `range`, rects: () => M(Array.from(e4.getClientRects(), j)), bounds() {
      return N2(this.rects());
    }, observedElements: () => L2(e4) };
    let n2 = e4;
    return { document: t3, kind: `virtual`, rects: () => Array.from(n2.getClientRects()), bounds() {
      return N2(this.rects());
    }, observedElements: () => {
      var e5;
      return [...(e5 = n2.observedElements) == null ? [] : e5];
    } };
  }
  function z2(e4, t3, n2 = false, r2) {
    let i2 = r2 === `segments` || r2 === void 0 && (t3 === `underline` || t3 === `highlight` || t3 === `strike-through`);
    return e4.kind === `element` && !n2 && r2 === void 0 && t3 !== `strike-through` ? [e4.bounds()] : i2 ? e4.rects() : [e4.bounds()];
  }
  var B2 = /* @__PURE__ */ new WeakMap();
  function ne2(e4, t3, n2) {
    return `${e4}\0${t3}\0${n2}`;
  }
  function V2(t3, n2 = {}) {
    var r2, i2, a3, o, s2;
    let c2 = (r2 = (i2 = n2.root) == null ? t3.body : i2) == null ? t3.documentElement : r2, l = (a3 = n2.placement) == null ? `overlay` : a3, u = (o = n2.zIndex) == null ? 0 : o, d = ne2(l, u, (s2 = n2.name) == null ? `` : s2), f = B2.get(c2);
    if (f || (f = { records: /* @__PURE__ */ new Map(), managedPosition: false, originalPosition: c2.style.position }, B2.set(c2, f)), l !== `viewport` && !f.managedPosition) {
      var p;
      let e4 = (p = t3.defaultView) == null ? void 0 : p.getComputedStyle(c2).position;
      (!e4 || e4 === `static`) && (f.originalPosition = c2.style.position, c2.style.position = `relative`, f.managedPosition = true);
    }
    let m2 = f.records.get(d);
    if (!m2) {
      let n3 = t3.createElementNS(e, `svg`);
      n3.setAttribute(`class`, `rough-annotation-layer rough-annotation-layer-${l}`), n3.setAttribute(`aria-hidden`, `true`), Object.assign(n3.style, { position: l === `viewport` ? `fixed` : `absolute`, top: `0`, left: `0`, width: `100%`, height: `100%`, overflow: `visible`, pointerEvents: `none`, zIndex: String(u) }), l === `underlay` ? c2.insertBefore(n3, c2.firstChild) : c2.appendChild(n3), m2 = { svg: n3, references: 0 }, f.records.set(d, m2);
    }
    m2.references += 1;
    let h2 = false;
    return { svg: m2.svg, placement: l, release() {
      if (h2) return;
      h2 = true;
      let e4 = f == null ? void 0 : f.records.get(d);
      e4 && (--e4.references, e4.references <= 0 && (e4.svg.remove(), f == null || f.records.delete(d), (f == null ? void 0 : f.records.size) === 0 && (f.managedPosition && c2.style.position === `relative` && (c2.style.position = f.originalPosition), B2.delete(c2))));
    } };
  }
  var H2 = /* @__PURE__ */ new WeakMap();
  var U2 = 0;
  function W2(e4) {
    var t3;
    return (Array.isArray(e4) ? e4 : e4.nodeType === 1 ? [e4] : `observedElements` in e4 ? (t3 = e4.observedElements) == null ? [] : t3 : []).filter((e5) => `style` in e5);
  }
  function G2(e4) {
    return !Array.isArray(e4) && `commonAncestorContainer` in e4 && `getClientRects` in e4;
  }
  var K = class {
    constructor(e4, t3, n2) {
      this.target = e4, this.config = t3, this.document = n2, this.token = /* @__PURE__ */ Symbol(`rough-notation-style`), this.active = false, this.elements = W2(e4);
    }
    show() {
      this.config.timing !== `with-animation` && this.apply();
    }
    progress(e4) {
      this.config.timing === `with-animation` && (e4 > 0 ? this.apply() : this.restore());
    }
    restore() {
      if (this.active) {
        this.active = false;
        for (let n2 of this.elements) {
          let r2 = H2.get(n2);
          if (r2) {
            if (r2.entries = r2.entries.filter((e5) => e5.token !== this.token), n2.style.color === r2.applied) {
              var e4, t3;
              let i2 = (e4 = (t3 = r2.entries[r2.entries.length - 1]) == null ? void 0 : t3.color) == null ? r2.original : e4;
              n2.style.color = i2, r2.applied = i2;
            }
            r2.entries.length || H2.delete(n2);
          }
        }
        this.removeRangeHighlight();
      }
    }
    apply() {
      let e4 = this.config.color;
      if (!(this.active || !e4) && (this.active = true, !(G2(this.target) && this.applyRangeHighlight(this.target, e4)))) for (let t3 of this.elements) {
        let n2 = H2.get(t3);
        n2 || (n2 = { original: t3.style.color, applied: t3.style.color, entries: [] }, H2.set(t3, n2)), n2.entries.push({ token: this.token, color: e4 }), t3.style.color = e4, n2.applied = e4;
      }
    }
    applyRangeHighlight(e4, t3) {
      var n2;
      let r2 = this.document.defaultView, i2 = r2 == null || (n2 = r2.CSS) == null ? void 0 : n2.highlights, a3 = r2 == null ? void 0 : r2.Highlight;
      if (!i2 || !a3) return false;
      let o = `rough-notation-content-${++U2}`;
      i2.set(o, new a3(e4));
      let s2 = this.document.createElement(`style`);
      return s2.textContent = `::highlight(${o}) { color: ${t3}; }`, this.document.head.append(s2), this.highlightName = o, this.highlightStyle = s2, true;
    }
    removeRangeHighlight() {
      var e4;
      if (this.highlightName) {
        var t3;
        let e5 = this.document.defaultView;
        e5 == null || (t3 = e5.CSS) == null || (t3 = t3.highlights) == null || t3.delete(this.highlightName);
      }
      (e4 = this.highlightStyle) == null || e4.remove(), this.highlightName = void 0, this.highlightStyle = void 0;
    }
  };
  function q2(e4, t3) {
    let n2 = e4 + Math.imul(t3 + 1, 2654435761) | 0;
    return n2 = Math.imul(n2 ^ n2 >>> 16, 569420461), n2 = Math.imul(n2 ^ n2 >>> 15, 1935289751), ((n2 ^ n2 >>> 15) >>> 0) / 4294967295;
  }
  function J2(e4, t3, n2, r2) {
    if (e4.length < 2) return e4;
    let [i2, a3] = e4, o = a3.x - i2.x, s2 = a3.y - i2.y, c2 = Math.hypot(o, s2);
    if (c2 < 0.01) return e4;
    let l = Math.max(2, Math.min(24, Math.ceil(c2 / 12))), u = -s2 / c2, d = o / c2, f = Math.min(r2 * 0.6, 2 + Math.max(0, n2) * 2.5), p = [];
    for (let e5 = 0; e5 <= l; e5 += 1) {
      let n3 = e5 / l, r3 = Math.sin(n3 * Math.PI), a4 = (q2(t3, e5) * 2 - 1) * f * r3;
      p.push({ x: i2.x + o * n3 + u * a4, y: i2.y + s2 * n3 + d * a4 });
    }
    return p;
  }
  function Y2(e4, t3, n2) {
    let r2 = t3.width ? (e4.x - t3.x) / t3.width : 0, i2 = t3.height ? (e4.y - t3.y) / t3.height : 0;
    switch (n2) {
      case `top-left`:
        return r2 + i2;
      case `top-right`:
        return 1 - r2 + i2;
      case `bottom-left`:
        return r2 + 1 - i2;
      case `bottom-right`:
        return 2 - r2 - i2;
    }
  }
  function X2(e4, t3, n2, r2, i2) {
    let a3 = r2 - n2, o = a3 ? (i2 - n2) / a3 : 0;
    return { x: e4.x + (t3.x - e4.x) * o, y: e4.y + (t3.y - e4.y) * o };
  }
  function Z2(e4) {
    let t3 = [];
    for (let n2 of e4) t3.some((e5) => Math.hypot(e5.x - n2.x, e5.y - n2.y) < 0.01) || t3.push(n2);
    return t3;
  }
  function re2(e4, t3, n2 = `top-left`) {
    let r2 = Math.max(0, Math.min(1, t3)) * 2, i2 = [{ x: e4.x, y: e4.y }, { x: e4.x + e4.width, y: e4.y }, { x: e4.x + e4.width, y: e4.y + e4.height }, { x: e4.x, y: e4.y + e4.height }], a3 = [];
    for (let t4 = 0; t4 < i2.length; t4 += 1) {
      let o2 = i2[(t4 + i2.length - 1) % i2.length], s2 = i2[t4], c2 = Y2(o2, e4, n2), l = Y2(s2, e4, n2), u = c2 <= r2, d = l <= r2;
      u !== d && a3.push(X2(o2, s2, c2, l, r2)), d && a3.push(s2);
    }
    let o = [];
    for (let t4 = 0; t4 < i2.length; t4 += 1) {
      let a4 = i2[t4], s2 = i2[(t4 + 1) % i2.length], c2 = Y2(a4, e4, n2), l = Y2(s2, e4, n2);
      r2 < Math.min(c2, l) || r2 > Math.max(c2, l) || o.push(X2(a4, s2, c2, l, r2));
    }
    return { polygon: Z2(a3), edge: Z2(o) };
  }
  function ie2(e4) {
    switch (e4) {
      case `top-left`:
        return `bottom-right`;
      case `top-right`:
        return `bottom-left`;
      case `bottom-left`:
        return `top-right`;
      case `bottom-right`:
        return `top-left`;
    }
  }
  var ae2 = 0;
  var Q = { state: `finished`, progress: 1, finished: Promise.resolve(), play() {
    return this;
  }, pause() {
    return this;
  }, reverse() {
    return this;
  }, seek() {
    return this;
  }, cancel() {
  }, on() {
    return () => {
    };
  } };
  function oe2(e4) {
    return S(S({}, e4), {}, { padding: Array.isArray(e4.padding) ? [...e4.padding] : e4.padding, brackets: Array.isArray(e4.brackets) ? [...e4.brackets] : e4.brackets, rayLength: Array.isArray(e4.rayLength) ? [...e4.rayLength] : e4.rayLength, layer: e4.layer ? S({}, e4.layer) : void 0 });
  }
  var $2 = class {
    constructor(e4, t3) {
      var n2, r2;
      this._state = `unattached`, this._forceRefresh = false, this._paths = [], this._lastSizes = [], this._eraserPaths = [], this._eraserPolygons = [], this._eraserOrigin = `top-left`, this._eraserWidth = 12, this._eraserRoughness = 1.5, this._eraserFrameCache = /* @__PURE__ */ new Map(), this._visibleProgress = 1, this._target = R2(e4);
      let i2 = this._target.kind === `element` ? this._target.observedElements()[0] : void 0, a3 = (n2 = this._target.document.defaultView) == null ? void 0 : n2.HTMLElement;
      this._e = !t3.layer && i2 && a3 && i2 instanceof a3 ? i2 : void 0, this._config = oe2(t3), this._seed = (r2 = t3.seed) == null ? e3() : r2, t3.contentStyle && (this._style = new K(e4, t3.contentStyle, this._target.document)), this.attach();
    }
    get animate() {
      return this._config.animate;
    }
    set animate(e4) {
      this._config.animate = e4;
    }
    get animationDuration() {
      return this._config.animationDuration;
    }
    set animationDuration(e4) {
      this._config.animationDuration = e4;
    }
    get iterations() {
      return this._config.iterations;
    }
    set iterations(e4) {
      this._config.iterations = e4;
    }
    get color() {
      return this._config.color;
    }
    set color(e4) {
      this._config.color !== e4 && (this._config.color = e4, this.refresh());
    }
    get strokeWidth() {
      return this._config.strokeWidth;
    }
    set strokeWidth(e4) {
      this._config.strokeWidth !== e4 && (this._config.strokeWidth = e4, this.refresh());
    }
    get padding() {
      return this._config.padding;
    }
    set padding(e4) {
      this._config.padding !== e4 && (this._config.padding = e4, this.refresh());
    }
    attach() {
      var t3;
      let n2 = this._target.document;
      if (this._state === `unattached` && ((t3 = this._e) != null && t3.parentElement || n2.documentElement)) {
        if (this._e) {
          let t4 = this._svg = n2.createElementNS(e, `svg`);
          t4.setAttribute(`class`, `rough-annotation`);
          let i2 = t4.style;
          i2.position = `absolute`, i2.top = `0`, i2.left = `0`, i2.overflow = `visible`, i2.pointerEvents = `none`, i2.width = `100px`, i2.height = `100px`;
          let a3 = this._config.type === `highlight`;
          if (this._e.insertAdjacentElement(a3 ? `beforebegin` : `afterend`, t4), a3) {
            var r2;
            let e4 = (r2 = n2.defaultView) == null ? void 0 : r2.getComputedStyle(this._e).position;
            (!e4 || e4 === `static`) && (this._e.style.position = `relative`);
          }
        } else this._layer = V2(n2, this._config.layer), this._svg = this._layer.svg;
        this._state = `not-showing`;
      }
    }
    detachListeners() {
      var e4, t3;
      (e4 = this._layoutSubscription) == null || e4.dispose(), this._layoutSubscription = void 0, this._listenerDocument = void 0, (t3 = this._domObserver) == null || t3.disconnect(), this._domObserver = void 0;
    }
    attachListeners() {
      var e4, t3;
      let n2 = this._target.document;
      if (this._layoutSubscription && this._listenerDocument === n2) return;
      this._listenerDocument && this._listenerDocument !== n2 && this.detachListeners(), this._listenerDocument = n2, this._layoutSubscription = A(n2, { measure: () => this.rects(), update: (e5) => {
        this._state === `showing` && (this._forceRefresh || this.haveRectsChanged(e5)) && (this._forceRefresh = false, this._svg && (this.render(this._svg, true, e5), this.applyPathProgress(this._visibleProgress)));
      } }, this._target.observedElements(), ((e4 = this._layer) == null ? void 0 : e4.placement) === `viewport` ? true : this._layer ? `nested` : false);
      let r2 = (t3 = n2.defaultView) == null ? void 0 : t3.MutationObserver;
      r2 && !this._domObserver && (this._domObserver = new r2(() => {
        var e5;
        this._state !== `showing` || !this.overlayNeedsPlacement() || (this.placeOverlay(), this._forceRefresh = true, (e5 = this._layoutSubscription) == null || e5.request());
      }), this._domObserver.observe(n2.documentElement, { childList: true, subtree: true }));
    }
    haveRectsChanged(e4) {
      if (this._lastSizes.length) if (e4.length === this._lastSizes.length) {
        for (let t3 = 0; t3 < e4.length; t3++) if (!this.isSameRect(e4[t3], this._lastSizes[t3])) return true;
      } else return true;
      return false;
    }
    isSameRect(e4, t3) {
      let n2 = (e5, t4) => Math.round(e5) === Math.round(t4);
      return n2(e4.x, t3.x) && n2(e4.y, t3.y) && n2(e4.width, t3.width) && n2(e4.height, t3.height);
    }
    isShowing() {
      return this._state === `showing`;
    }
    refresh() {
      this._state === `unattached` && this.attach(), this.isShowing() && (this.placeOverlay(), this.attachListeners(), this._forceRefresh = true, this._layoutSubscription ? this._layoutSubscription.request() : this.pendingRefresh || (this.pendingRefresh = Promise.resolve().then(() => {
        this.isShowing() && (this._forceRefresh = false, this._svg && (this.render(this._svg, true), this.applyPathProgress(this._visibleProgress))), delete this.pendingRefresh;
      })));
    }
    show(e4 = {}) {
      this.clearEraser(), this._state === `unattached` && this.attach(), this.placeOverlay();
      let t3 = this._prepareShow();
      return t3 ? this._showWithRects(t3.rects, t3.ensureNoAnimation, e4) : createAnimation({ duration: 0 });
    }
    hide(e4 = {}) {
      var t3, n2, r2;
      (t3 = this._animation) == null || t3.cancel(), this.detachListeners();
      let i2 = (n2 = e4.effect) == null ? `instant` : n2;
      if (i2 === `instant` && e4.autoplay !== false) {
        var a3;
        return (a3 = this._style) == null || a3.restore(), this.replacePaths(), this._state = `not-showing`, Q;
      }
      i2 === `erase` && this.prepareEraser(e4);
      let o = this.pathAnimation(S(S({}, e4), {}, { duration: i2 === `instant` ? 0 : (r2 = e4.duration) == null ? this._duration() : r2, initialProgress: 0, apply: i2 === `instant` ? () => {
      } : (t4) => {
        var n3, r3;
        i2 === `erase` ? this.applyEraseProgress(t4, (n3 = e4.erase) == null ? void 0 : n3.direction) : this.applyPathProgress(1 - t4), i2 === `erase` && ((r3 = this._style) == null || r3.progress(1 - t4));
      }, finish: () => {
        var e5;
        (e5 = this._style) == null || e5.restore(), this.clearEraser(), this.replacePaths(), this._state = `not-showing`, this.detachListeners();
      }, cancel: () => {
        var e5;
        i2 === `erase` && this.clearEraser(), (e5 = this._style) == null || e5.restore();
      } }));
      return this._animation = o, o;
    }
    remove() {
      var e4, t3, n2;
      (e4 = this._animation) == null || e4.cancel(), (t3 = this._style) == null || t3.restore(), this.clearEraser(), this.replacePaths(), !this._layer && this._svg && this._svg.parentElement && this._svg.parentElement.removeChild(this._svg), (n2 = this._layer) == null || n2.release(), this._layer = void 0, this._svg = void 0, this._state = `unattached`, this.detachListeners();
    }
    _prepareShow() {
      if (this._state !== `unattached`) return { rects: this.rects(), ensureNoAnimation: this._state === `showing` };
    }
    _showWithRects(e4, t3, n2 = {}) {
      var r2, i2, a3;
      if (!this._svg) return createAnimation({ duration: 0 });
      (r2 = this._animation) == null || r2.cancel(), (i2 = this._style) == null || i2.show(), this._forceRefresh = false, this.render(this._svg, true, e4), this.attachListeners();
      let o = t3 || this._config.animate === false ? 0 : (a3 = n2.duration) == null ? this._duration() : a3;
      if (o === 0 && n2.autoplay !== false) {
        var s2;
        return this._visibleProgress = 1, (s2 = this._style) == null || s2.progress(1), Q;
      }
      let c2 = this.pathAnimation(S(S({}, n2), {}, { duration: o, initialProgress: +(o === 0), apply: o === 0 ? () => {
      } : (e5) => this.applyPathProgress(e5), cancel: () => {
        var e5;
        return (e5 = this._style) == null ? void 0 : e5.restore();
      } }));
      return this._animation = c2, c2;
    }
    _duration(e4 = false) {
      var t3;
      return e4 || this._config.animate === false || this._config.animationDuration === 0 ? 0 : (t3 = this._config.animationDuration) == null ? 800 : t3;
    }
    _showStatic(e4) {
      var t3, n2, r2;
      this._svg && ((t3 = this._animation) == null || t3.cancel(), this._forceRefresh = false, this.render(this._svg, true, e4), this._visibleProgress = 1, (n2 = this._style) == null || n2.show(), (r2 = this._style) == null || r2.progress(1), this.attachListeners());
    }
    pathAnimation(e4) {
      var t3;
      let n2 = createAnimation({ autoplay: false, duration: e4.duration, easing: (t3 = e4.easing) == null ? `ease-out` : t3, initialProgress: e4.initialProgress, update: e4.apply });
      return e4.finish && n2.on(`finish`, e4.finish), e4.cancel && n2.on(`cancel`, e4.cancel), e4.autoplay !== false && n2.play(), n2;
    }
    applyPathProgress(e4) {
      var t3;
      this._visibleProgress = e4, (t3 = this._style) == null || t3.progress(e4);
      let n2 = this.pathLengths(), r2 = n2.reduce((e5, t4) => e5 + t4, 0) * Math.max(0, Math.min(1, e4));
      for (let t4 = 0; t4 < this._paths.length; t4 += 1) {
        let i2 = this._paths[t4], a3 = n2[t4], o = a3 ? Math.max(0, Math.min(1, r2 / a3)) : e4;
        r2 -= a3, i2.style.animation = ``, i2.style.strokeDasharray = a3 ? `${a3}` : ``, i2.style.strokeDashoffset = a3 ? `${a3 * (1 - o)}` : ``;
      }
    }
    prepareEraser(t3) {
      var n2, r2, i2, a3, o, s2, u, d, f, p, m2;
      this.clearEraser();
      let h2 = this._svg;
      if (!h2) return;
      let g2 = h2.ownerDocument.createElementNS(e, `defs`), _2 = (n2 = (r2 = t3.erase) == null ? void 0 : r2.width) == null ? Math.max(((i2 = this._config.strokeWidth) == null ? 2 : i2) * 3, 12) : n2, v2 = (a3 = (o = t3.erase) == null ? void 0 : o.softness) == null ? 0 : a3;
      this._eraserWidth = _2, this._eraserRoughness = (s2 = (u = (d = t3.erase) == null ? void 0 : d.roughness) == null ? this._config.roughness : u) == null ? 1.5 : s2, this._eraserFrameCache.clear();
      let y2 = [], b2 = 0;
      for (let e4 of this._paths) {
        var x2;
        let t4 = e4.getAttribute(`d`);
        t4 && y2.push(pathBounds(parseSvgPath(t4))), b2 = Math.max(b2, Number((x2 = e4.getAttribute(`stroke-width`)) == null ? 0 : x2) / 2);
      }
      if (!y2.length) return;
      let S2 = _2 + b2 + v2 * 2, C2 = Math.min(...y2.map((e4) => e4.minX)) - S2, w2 = Math.min(...y2.map((e4) => e4.minY)) - S2, T2 = Math.max(...y2.map((e4) => e4.maxX)) + S2, E2 = Math.max(...y2.map((e4) => e4.maxY)) + S2;
      this._eraserBounds = { x: C2, y: w2, width: T2 - C2, height: E2 - w2 };
      let D2 = (f = (p = t3.erase) == null ? void 0 : p.origin) == null ? `top-left` : f;
      this._eraserOrigin = ((m2 = t3.erase) == null ? void 0 : m2.direction) === `reverse` ? ie2(D2) : D2;
      for (let t4 = 0; t4 < this._paths.length; t4 += 1) {
        let n3 = this._paths[t4], r3 = h2.ownerDocument.createElementNS(e, `mask`), i3 = `rough-notation-erase-${++ae2}`;
        r3.setAttribute(`id`, i3), r3.setAttribute(`maskUnits`, `userSpaceOnUse`), r3.setAttribute(`x`, String(C2)), r3.setAttribute(`y`, String(w2)), r3.setAttribute(`width`, String(T2 - C2)), r3.setAttribute(`height`, String(E2 - w2));
        let a4 = h2.ownerDocument.createElementNS(e, `rect`);
        a4.setAttribute(`x`, `-100000`), a4.setAttribute(`y`, `-100000`), a4.setAttribute(`width`, `200000`), a4.setAttribute(`height`, `200000`), a4.setAttribute(`fill`, `white`);
        let o2 = h2.ownerDocument.createElementNS(e, `polygon`);
        o2.setAttribute(`fill`, `black`), o2.setAttribute(`data-erase-origin`, this._eraserOrigin);
        let s3 = h2.ownerDocument.createElementNS(e, `path`);
        s3.setAttribute(`fill`, `none`), s3.setAttribute(`stroke`, `black`), s3.setAttribute(`stroke-width`, String(_2)), s3.setAttribute(`stroke-linecap`, `round`), s3.setAttribute(`stroke-linejoin`, `round`), s3.setAttribute(`data-erase-edge`, `true`), v2 > 0 && (o2.style.filter = `blur(${v2}px)`, s3.style.filter = `blur(${v2}px)`), r3.append(a4, o2, s3), g2.append(r3), n3.setAttribute(`mask`, `url(#${i3})`), this._eraserPolygons.push(o2), this._eraserPaths.push(s3);
      }
      h2.insertBefore(g2, h2.firstChild), this._eraseDefinition = g2, this.applyEraseProgress(0);
    }
    applyEraseProgress(e4, t3) {
      if (!this._eraserBounds) return;
      let n2 = Math.round(Math.max(0, Math.min(1, e4)) * 240), r2 = this._eraserFrameCache.get(n2);
      if (!r2) {
        let e5 = re2(this._eraserBounds, n2 / 240, this._eraserOrigin), t4 = e5.polygon.map((e6) => `${e6.x},${e6.y}`).join(` `), i2 = [];
        for (let t5 = 0; t5 < this._eraserPaths.length; t5 += 1) {
          let n3 = J2(e5.edge, this._seed + t5 * 101, this._eraserRoughness, this._eraserWidth);
          i2.push(n3.map((e6, t6) => `${t6 ? `L` : `M`} ${e6.x} ${e6.y}`).join(` `));
        }
        r2 = { points: t4, edges: i2 }, this._eraserFrameCache.set(n2, r2);
      }
      for (let e5 of this._eraserPolygons) e5.setAttribute(`points`, r2.points);
      for (let e5 = 0; e5 < this._eraserPaths.length; e5 += 1) this._eraserPaths[e5].setAttribute(`d`, r2.edges[e5]);
    }
    clearEraser() {
      var e4;
      for (let e5 of this._paths) e5.removeAttribute(`mask`);
      (e4 = this._eraseDefinition) == null || e4.remove(), this._eraseDefinition = void 0, this._eraserPaths = [], this._eraserPolygons = [], this._eraserBounds = void 0, this._eraserFrameCache.clear();
    }
    pathLengths() {
      var e4;
      return (e4 = this._pathLengths) == null ? this._pathLengths = this._paths.map((e5) => {
        let t3 = e5.getAttribute(`d`);
        return t3 ? pathLength(parseSvgPath(t3)) : 0;
      }) : e4;
    }
    replacePaths() {
      for (let e4 of this._paths) e4.remove();
      this._paths = [], this._pathLengths = void 0;
    }
    render(e4, t3, n2 = this.rects()) {
      var r2;
      let i2 = t3 ? S(S({}, this._config), {}, { animate: false }) : this._config, a3 = 0;
      n2.forEach((e5) => a3 += e5.width);
      let o = i2.animationDuration || 800, s2 = 0, c2 = 0;
      for (let t4 = 0; t4 < n2.length; t4++) {
        let r3 = o * (n2[t4].width / a3), l = D(e4, n2[t4], i2, s2, r3, this._seed, this._paths.slice(c2));
        for (let e5 = 0; e5 < l.length; e5 += 1) this._paths[c2 + e5] = l[e5];
        c2 += l.length, s2 += r3;
      }
      for (; this._paths.length > c2; ) (r2 = this._paths.pop()) == null || r2.remove();
      this._pathLengths = void 0, this._lastSizes = n2, this._state = `showing`;
    }
    rects() {
      let e4 = [];
      if (this._svg) {
        this.placeOverlay();
        let t3 = this._svg.getBoundingClientRect(), n2 = z2(this._target, this._config.type, this._config.multiline, this._config.rectMode);
        for (let r2 of n2) e4.push(this.svgRect(t3, r2));
      }
      return e4;
    }
    svgRect(e4, t3) {
      var n2, r2, i2, a3;
      let o = (n2 = this._svg) == null || (r2 = n2.getScreenCTM) == null ? void 0 : r2.call(n2);
      if (o) {
        let e5 = o.a * o.d - o.b * o.c;
        if (Number.isFinite(e5) && Math.abs(e5) > 2 ** -52) {
          var s2, c2;
          let n3 = (s2 = t3.x) == null ? `left` in t3 ? t3.left : 0 : s2, r3 = (c2 = t3.y) == null ? `top` in t3 ? t3.top : 0 : c2, i3 = [[n3, r3], [n3 + t3.width, r3], [n3 + t3.width, r3 + t3.height], [n3, r3 + t3.height]].map(([t4, n4]) => {
            let r4 = t4 - o.e, i4 = n4 - o.f;
            return { x: (o.d * r4 - o.c * i4) / e5, y: (-o.b * r4 + o.a * i4) / e5 };
          }), a4 = i3.map((e6) => e6.x), l2 = i3.map((e6) => e6.y), u = Math.min(...a4), d = Math.min(...l2);
          return { x: u, y: d, width: Math.max(...a4) - u, height: Math.max(...l2) - d };
        }
      }
      let l = t3;
      return { x: ((i2 = l.x) == null ? `left` in l ? l.left : 0 : i2) - (e4.x || e4.left), y: ((a3 = l.y) == null ? `top` in l ? l.top : 0 : a3) - (e4.y || e4.top), width: l.width, height: l.height };
    }
    overlayNeedsPlacement() {
      if (this._layer) return false;
      let e4 = this._e, t3 = e4 == null ? void 0 : e4.parentElement;
      if (!e4 || !t3 || !this._svg) return false;
      let n2 = this._config.type === `highlight`;
      return this._svg.parentElement !== t3 || (n2 ? e4.previousElementSibling !== this._svg : e4.nextElementSibling !== this._svg);
    }
    placeOverlay() {
      this._layer || !this.overlayNeedsPlacement() || !this._svg || !this._e || this._e.insertAdjacentElement(this._config.type === `highlight` ? `beforebegin` : `afterend`, this._svg);
    }
  };
  function se2(e4, t3) {
    return new $2(e4, t3);
  }
  function ce2(e4) {
    let t3 = [...e4], n2, r2 = (e5, t4, n3) => {
      var r3, i2;
      let a3 = t4.reduce((e6, t5) => e6 + t5, 0), o = 0, s2 = e5.map((n4, r4) => {
        let i3 = a3 ? o / a3 : r4 / Math.max(1, e5.length);
        return o += t4[r4], { controller: n4, start: i3, end: a3 ? o / a3 : (r4 + 1) / Math.max(1, e5.length) };
      });
      return createTimeline(s2, { autoplay: n3.autoplay, duration: (r3 = n3.duration) == null ? a3 : r3, easing: (i2 = n3.easing) == null ? `linear` : i2 });
    };
    return { show(e5 = {}) {
      n2 == null || n2.cancel();
      let i2 = t3.map((e6) => e6 instanceof $2 ? e6._prepareShow() : void 0), a3 = t3.map((e6, t4) => {
        var n3;
        return e6 instanceof $2 ? e6._duration((n3 = i2[t4]) == null ? void 0 : n3.ensureNoAnimation) : 800;
      });
      if (a3.every((e6) => e6 === 0) && e5.autoplay !== false) {
        for (let e6 = 0; e6 < t3.length; e6 += 1) {
          let n3 = t3[e6], r3 = i2[e6];
          n3 instanceof $2 && r3 ? n3._showStatic(r3.rects) : n3.show();
        }
        return n2 = Q, n2;
      }
      let o = [];
      for (let n3 = 0; n3 < t3.length; n3 += 1) {
        let r3 = t3[n3], a4 = i2[n3];
        r3 instanceof $2 && a4 ? o.push(r3._showWithRects(a4.rects, a4.ensureNoAnimation, S(S({}, e5), {}, { autoplay: false }))) : o.push(r3.show(S(S({}, e5), {}, { autoplay: false })));
      }
      return n2 = r2(o, a3, e5), n2;
    }, hide(e5 = {}) {
      if (n2 == null || n2.cancel(), (e5.effect === void 0 || e5.effect === `instant`) && e5.autoplay !== false) {
        for (let n3 of t3) n3.hide(e5);
        return n2 = Q, n2;
      }
      let i2 = [...t3].reverse(), a3 = i2.map((t4) => e5.effect === void 0 || e5.effect === `instant` ? 0 : t4 instanceof $2 ? t4._duration() : 800), o = i2.map((t4) => t4.hide(S(S({}, e5), {}, { autoplay: false })));
      n2 = r2(o, a3, e5);
      let s2 = () => {
        for (let e6 of t3) e6.hide();
      };
      return n2.state === `finished` ? s2() : n2.on(`finish`, s2), n2;
    } };
  }
  return __toCommonJS(index_exports);
})();
