// Geometry for the gear illustrations (hero and logo). All shapes are centred on the origin.

const point = (r, a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;

export const circlePath = (r) => `M${r} 0a${r} ${r} 0 1 0 ${-2 * r} 0a${r} ${r} 0 1 0 ${2 * r} 0z`;

/**
 * Outline of a toothed wheel with trapezoid teeth; tooth 0 points along the x axis.
 *
 * @param {number} teeth - Number of teeth.
 * @param {number} rRoot - Radius at the tooth roots.
 * @param {number} rTip - Radius at the tooth tips.
 * @returns {string} SVG path data.
 */
export const teethPath = (teeth, rRoot, rTip) => {
  const pitch = (2 * Math.PI) / teeth;
  const rootHalf = pitch * 0.29;
  const tipHalf = pitch * 0.19;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch;
    d += `${i === 0 ? "M" : "L"}${point(rRoot, a - rootHalf)}L${point(rTip, a - tipHalf)}`;
    d += `L${point(rTip, a + tipHalf)}L${point(rRoot, a + rootHalf)}`;
    d += `A${rRoot} ${rRoot} 0 0 1 ${point(rRoot, a + pitch - rootHalf)}`;
  }
  return `${d}Z`;
};

/**
 * Everything needed to draw one detailed gear: body with spoke cut-outs, rim, hub,
 * keyway, bolt circle, tick ring and centre mark.
 *
 * @param {Object} spec
 * @param {number} spec.teeth - Number of teeth.
 * @param {number} spec.module - Gear module (pitch diameter / teeth).
 * @param {number} [spec.spokes=0] - Number of spokes; 0 draws a solid web.
 */
export const gearGeometry = ({ teeth, module, spokes = 0 }) => {
  const r = (module * teeth) / 2;
  const rTip = r + module;
  const rRoot = r - 1.25 * module;
  const rimIn = rRoot - Math.max(6, module * 2.2);
  const hub = Math.max(10, r * 0.26);
  const bore = hub * 0.45;

  let body = teethPath(teeth, rRoot, rTip);
  if (spokes) {
    const segment = (2 * Math.PI) / spokes;
    const spokeHalf = Math.min(0.32, 6 / rimIn);
    const rInner = hub + 6;
    for (let i = 0; i < spokes; i++) {
      const a0 = i * segment + spokeHalf;
      const a1 = (i + 1) * segment - spokeHalf;
      body += `M${point(rimIn, a0)}A${rimIn} ${rimIn} 0 0 1 ${point(rimIn, a1)}`;
      body += `L${point(rInner, a1 - 0.06)}A${rInner} ${rInner} 0 0 0 ${point(rInner, a0 + 0.06)}Z`;
    }
  }
  body += circlePath(bore);

  const kw = bore * 0.35;
  const keyway = `M${-kw} ${-bore + 1}V${-bore - kw * 1.3}H${kw}V${-bore + 1}`;

  const boltCount = spokes || 4;
  const boltRadius = (hub + bore) / 2 + 1.5;
  const bolts = Array.from({ length: boltCount }, (_, i) => {
    const a = (i + 0.5) * ((2 * Math.PI) / boltCount);
    return {
      cx: (boltRadius * Math.cos(a)).toFixed(2),
      cy: (boltRadius * Math.sin(a)).toFixed(2),
      r: Math.max(1.4, hub * 0.09)
    };
  });

  let ticks = "";
  const t0 = rimIn + 2;
  const t1 = rRoot - 2;
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i * Math.PI) / teeth;
    const length = i % 2 ? 0.45 : 1;
    ticks += `M${point(t0, a)}L${point(t0 + (t1 - t0) * length, a)}`;
  }

  const c = bore * 0.5;
  const centre = `M${-c} 0H${c}M0 ${-c}V${c}`;

  return { r, rimIn, hub, bore, body, keyway, bolts, ticks, centre };
};

/**
 * Rotation (degrees) for gear B so its teeth mesh with gear A.
 *
 * @param {number} teethA - Teeth of the driving gear.
 * @param {number} phaseA - Rotation of the driving gear in degrees.
 * @param {number} teethB - Teeth of the driven gear.
 * @param {number} thetaDeg - Direction from A's centre to B's centre in degrees.
 */
export const meshPhase = (teethA, phaseA, teethB, thetaDeg) => {
  const pitchA = 360 / teethA;
  const pitchB = 360 / teethB;
  const f = ((((thetaDeg - phaseA) / pitchA) % 1) + 1) % 1;
  return thetaDeg + 180 - pitchB * (0.5 - f);
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
