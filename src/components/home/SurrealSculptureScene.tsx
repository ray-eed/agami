import React, { Component, ReactNode, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { StaticSculptureFallback } from "../common/SculpturalAccents";
import { OceanBubblesLayer } from "./OceanBubblesLayer";

interface SculptureProps {
  theme: "light" | "dark";
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

interface RibbonOptions {
  curve: THREE.CatmullRomCurve3;
  closed: boolean;
  width: number;
  thickness: number;
  tubularSegments?: number;
  radialSegments?: number;
  twistRadians?: number;
  widthWave?: number;
  /** Fraction [0..0.5] of arc length from each open end that tapers smoothly to the tip */
  taperZone?: number;
  widthTaperExponent?: number;
  thicknessTaperExponent?: number;
  minTipScale?: number;
  superellipseX?: number;
  superellipseY?: number;
}

interface TransportFrame {
  pos: THREE.Vector3;
  t: THREE.Vector3;
  n: THREE.Vector3;
  b: THREE.Vector3;
  rx: number;
  ry: number;
}

/**
 * Computes a C1-smooth calligraphic taper curve along open ribbon ends so thickness and
 * width narrow gradually to a fine rounded tip without sudden flat-cut pipe transitions.
 */
function computeCalligraphicTaper(
  u: number,
  closed: boolean,
  taperZone: number,
  exponent: number,
  minScale: number
): number {
  if (closed || taperZone <= 0) return 1;
  const distFromEnd = Math.min(u, 1 - u);
  const s = THREE.MathUtils.clamp(distFromEnd / taperZone, 0, 1);
  const eased = Math.pow(Math.sin(s * Math.PI * 0.5), exponent);
  return minScale + (1 - minScale) * eased;
}

function canUseWebGL(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

/**
 * Computes continuous parallel-transport (Bishop) frames along a curve so ribbons
 * twist smoothly without Frenet flips or seams.
 */
function computeRibbonFrames({
  curve,
  closed,
  width,
  thickness,
  tubularSegments,
  twistRadians = 0,
  widthWave = 0.1,
  taperZone = 0.28,
  widthTaperExponent = 1.35,
  thicknessTaperExponent = 1.1,
  minTipScale = 0.015,
}: Omit<RibbonOptions, "radialSegments" | "superellipseX" | "superellipseY"> & {
  tubularSegments: number;
}): TransportFrame[] {
  const pts: THREE.Vector3[] = [];
  const tangents: THREE.Vector3[] = [];
  for (let i = 0; i <= tubularSegments; i++) {
    const u = i / tubularSegments;
    const clampedU = closed && i === tubularSegments ? 0 : u;
    pts.push(curve.getPointAt(clampedU));
    tangents.push(curve.getTangentAt(clampedU).normalize());
  }

  const refUp = Math.abs(tangents[0].y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  let prevN = new THREE.Vector3().crossVectors(tangents[0], refUp).normalize();
  let prevB = new THREE.Vector3().crossVectors(tangents[0], prevN).normalize();

  const rawFrames: { pos: THREE.Vector3; t: THREE.Vector3; n: THREE.Vector3; b: THREE.Vector3 }[] = [
    { pos: pts[0], t: tangents[0], n: prevN.clone(), b: prevB.clone() },
  ];

  const rotAxis = new THREE.Vector3();
  const q = new THREE.Quaternion();

  for (let i = 1; i <= tubularSegments; i++) {
    const prevT = tangents[i - 1];
    const currT = tangents[i];
    rotAxis.crossVectors(prevT, currT);
    const axisLen = rotAxis.length();
    if (axisLen > 1e-6) {
      rotAxis.divideScalar(axisLen);
      const angle = Math.acos(THREE.MathUtils.clamp(prevT.dot(currT), -1, 1));
      q.setFromAxisAngle(rotAxis, angle);
      prevN = prevN.clone().applyQuaternion(q).normalize();
    } else {
      prevN = prevN.clone();
    }
    prevN.addScaledVector(currT, -prevN.dot(currT)).normalize();
    prevB = new THREE.Vector3().crossVectors(currT, prevN).normalize();
    rawFrames.push({ pos: pts[i], t: currT, n: prevN.clone(), b: prevB.clone() });
  }

  let holonomy = 0;
  if (closed) {
    const firstN = rawFrames[0].n;
    const lastN = rawFrames[tubularSegments].n;
    const firstB = rawFrames[0].b;
    holonomy = Math.atan2(
      THREE.MathUtils.clamp(firstB.dot(lastN), -1, 1),
      THREE.MathUtils.clamp(firstN.dot(lastN), -1, 1)
    );
  }

  return rawFrames.map((f, i) => {
    const u = i / tubularSegments;
    const totalTwist = twistRadians * u - (closed ? holonomy * u : 0);
    const cosTw = Math.cos(totalTwist);
    const sinTw = Math.sin(totalTwist);

    const nTwisted = new THREE.Vector3()
      .addScaledVector(f.n, cosTw)
      .addScaledVector(f.b, sinTw);
    const bTwisted = new THREE.Vector3()
      .addScaledVector(f.n, -sinTw)
      .addScaledVector(f.b, cosTw);

    const widthTaper = computeCalligraphicTaper(u, closed, taperZone, widthTaperExponent, minTipScale);
    const thicknessTaper = computeCalligraphicTaper(
      u,
      closed,
      taperZone,
      thicknessTaperExponent,
      minTipScale
    );
    const wave = closed ? 1 + widthWave * Math.sin(u * Math.PI * 2) : 1 + widthWave * Math.sin(u * Math.PI);
    const rx = width * 0.5 * wave * widthTaper;
    const ry = thickness * 0.5 * thicknessTaper;

    return { pos: f.pos, t: f.t, n: nTwisted, b: bTwisted, rx, ry };
  });
}

/**
 * Builds a clean sculpted ribbon BufferGeometry from parallel-transport frames.
 */
function createSculptedRibbonGeometry(options: RibbonOptions): THREE.BufferGeometry {
  const {
    closed,
    thickness,
    tubularSegments = 160,
    radialSegments = 28,
    minTipScale = 0.015,
    superellipseX = 0.85,
    superellipseY = 0.92,
  } = options;

  const frames = computeRibbonFrames({ ...options, tubularSegments });
  const ringCount = closed ? tubularSegments : tubularSegments + 1;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < ringCount; i++) {
    const u = i / tubularSegments;
    const frame = frames[i];

    for (let j = 0; j < radialSegments; j++) {
      const v = j / radialSegments;
      const phi = v * Math.PI * 2;
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);

      const shapedX = Math.sign(cosP) * Math.pow(Math.abs(cosP), superellipseX) * frame.rx;
      const shapedY = Math.sign(sinP) * Math.pow(Math.abs(sinP), superellipseY) * frame.ry;

      positions.push(
        frame.pos.x + frame.n.x * shapedX + frame.b.x * shapedY,
        frame.pos.y + frame.n.y * shapedX + frame.b.y * shapedY,
        frame.pos.z + frame.n.z * shapedX + frame.b.z * shapedY
      );
      uvs.push(u, v);
    }
  }

  for (let i = 0; i < tubularSegments; i++) {
    const nextI = closed && i === tubularSegments - 1 ? 0 : i + 1;
    const rowA = i * radialSegments;
    const rowB = nextI * radialSegments;

    for (let j = 0; j < radialSegments; j++) {
      const nextJ = (j + 1) % radialSegments;
      const a = rowA + j;
      const b = rowB + j;
      const c = rowB + nextJ;
      const d = rowA + nextJ;

      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  if (!closed) {
    // Extend micro-domed tip apex slightly along tangent so normals remain smooth down to ~0 radius
    const tipExtend = Math.max(thickness * minTipScale * 1.4, 0.0025);
    const fStart = frames[0];
    const startCenterIdx = positions.length / 3;
    positions.push(
      fStart.pos.x - fStart.t.x * tipExtend,
      fStart.pos.y - fStart.t.y * tipExtend,
      fStart.pos.z - fStart.t.z * tipExtend
    );
    uvs.push(0, 0.5);

    const fEnd = frames[tubularSegments];
    const endCenterIdx = positions.length / 3;
    positions.push(
      fEnd.pos.x + fEnd.t.x * tipExtend,
      fEnd.pos.y + fEnd.t.y * tipExtend,
      fEnd.pos.z + fEnd.t.z * tipExtend
    );
    uvs.push(1, 0.5);

    const lastRow = tubularSegments * radialSegments;
    for (let j = 0; j < radialSegments; j++) {
      const nextJ = (j + 1) % radialSegments;
      indices.push(startCenterIdx, nextJ, j);
      indices.push(endCenterIdx, lastRow + j, lastRow + nextJ);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const SculptureRig: React.FC<SculptureProps> = ({
  theme,
  reducedMotion,
  pointerRef,
  scrollProgressRef,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const secondaryGroupRef = useRef<THREE.Group>(null);

  const settleRef = useRef(reducedMotion ? 1 : 0);
  const { gl, invalidate, viewport, size } = useThree();

  const isCompact = size.width <= 960;
  const isWideDesktop = size.width >= 961 && viewport.aspect > 1.25;
  const restRotX = 0.08;
  const restRotY = -0.22;

  const [heroMetrics, setHeroMetrics] = useState({ actionsBottomRatio: 0.44, textBottomRatio: 0.28 });

  useLayoutEffect(() => {
    if (!isCompact || typeof ResizeObserver === "undefined") return;
    const heroEl = gl.domElement.closest(".hero-immersive") as HTMLElement | null;
    if (!heroEl) return;

    const actionsEl = heroEl.querySelector(".hero-actions") as HTMLElement | null;
    const introEl = heroEl.querySelector(".hero-copy-intro") as HTMLElement | null;

    const measure = () => {
      const heroRect = heroEl.getBoundingClientRect();
      if (heroRect.height <= 0) return;
      const actionsBottomPx = actionsEl
        ? actionsEl.getBoundingClientRect().bottom - heroRect.top
        : introEl
        ? introEl.getBoundingClientRect().bottom - heroRect.top
        : heroRect.height * 0.44;
      const textBottomPx = actionsEl
        ? actionsEl.getBoundingClientRect().top - heroRect.top
        : actionsBottomPx;
      const nextActions = THREE.MathUtils.clamp(actionsBottomPx / heroRect.height, 0.26, 0.72);
      const nextText = THREE.MathUtils.clamp(textBottomPx / heroRect.height, 0.16, 0.56);
      setHeroMetrics((prev) =>
        Math.abs(prev.actionsBottomRatio - nextActions) < 0.01 &&
        Math.abs(prev.textBottomRatio - nextText) < 0.01
          ? prev
          : { actionsBottomRatio: nextActions, textBottomRatio: nextText }
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(heroEl);
    if (introEl) ro.observe(introEl);
    return () => ro.disconnect();
  }, [gl, isCompact, size.width, size.height, theme]);

  const { geometries, rotatedBounds } = useMemo(() => {
    // 1. Primary Focal Point: Soft Lavender continuous infinity-flow ribbon (#C9B8D9)
    const primaryPoints: THREE.Vector3[] = [];
    const loopSamples = 24;
    const tilt = -0.32;
    for (let i = 0; i < loopSamples; i++) {
      const theta = (i / loopSamples) * Math.PI * 2;
      const lx = 0.84 * Math.sin(2 * theta) + 0.1 * Math.cos(theta);
      const ly = 1.12 * Math.sin(theta) + 0.14 * Math.sin(2 * theta);
      const lz = 0.44 * Math.cos(theta) - 0.12 * Math.sin(2 * theta);
      const x = lx * Math.cos(tilt) - ly * Math.sin(tilt);
      const y = lx * Math.sin(tilt) + ly * Math.cos(tilt);
      primaryPoints.push(new THREE.Vector3(x, y, lz));
    }
    const primaryCurve = new THREE.CatmullRomCurve3(primaryPoints, true, "centripetal");
    const primaryGeo = createSculptedRibbonGeometry({
      curve: primaryCurve,
      closed: true,
      width: 0.36,
      thickness: 0.088,
      tubularSegments: 180,
      radialSegments: 28,
      twistRadians: Math.PI * 2,
      widthWave: 0.12,
    });

    // 2. Secondary Curve A: Muted Blue S-Ribbon (#B8C9D8) weaving smoothly through upper aperture
    const blueCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-1.3, -0.46, -0.5),
        new THREE.Vector3(-0.68, 0.44, -1.08),
        new THREE.Vector3(0.22, 0.68, 0.06),
        new THREE.Vector3(0.84, 0.56, 0.72),
        new THREE.Vector3(1.22, 0.16, 0.44),
      ],
      false,
      "centripetal"
    );
    const blueGeo = createSculptedRibbonGeometry({
      curve: blueCurve,
      closed: false,
      width: 0.25,
      thickness: 0.07,
      tubularSegments: 160,
      radialSegments: 24,
      twistRadians: Math.PI * 0.5,
      widthWave: 0.1,
      taperZone: 0.28,
      widthTaperExponent: 1.35,
      thicknessTaperExponent: 1.12,
      minTipScale: 0.014,
    });

    // 3. Secondary Curve B: Warm Ivory Ribbon (#F1EEDF) cradling outer-left & lower contour
    const ivoryCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-1.26, 0.56, -0.56),
        new THREE.Vector3(-1.54, -0.24, 0.24),
        new THREE.Vector3(-1.02, -1.12, 0.86),
        new THREE.Vector3(0.16, -1.28, 0.66),
        new THREE.Vector3(0.96, -0.78, 0.06),
      ],
      false,
      "centripetal"
    );
    const ivoryGeo = createSculptedRibbonGeometry({
      curve: ivoryCurve,
      closed: false,
      width: 0.23,
      thickness: 0.066,
      tubularSegments: 160,
      radialSegments: 24,
      twistRadians: -Math.PI * 0.5,
      widthWave: 0.1,
      taperZone: 0.3,
      widthTaperExponent: 1.35,
      thicknessTaperExponent: 1.12,
      minTipScale: 0.014,
    });

    // 4. Subtle Champagne Gold Filament (#D8C794) tracing cleanly outside upper Lavender crest
    const goldPts: THREE.Vector3[] = [];
    const lobeCenter = new THREE.Vector2(0.22, 0.56);
    for (let i = 0; i <= 16; i++) {
      const u = 0.138 + (i / 16) * 0.224;
      const p = primaryCurve.getPointAt(u);
      const dir = new THREE.Vector2(p.x - lobeCenter.x, p.y - lobeCenter.y).normalize();
      goldPts.push(new THREE.Vector3(p.x + dir.x * 0.25, p.y + dir.y * 0.25, p.z + 0.08));
    }
    const goldCurve = new THREE.CatmullRomCurve3(goldPts, false, "centripetal");
    const goldGeo = createSculptedRibbonGeometry({
      curve: goldCurve,
      closed: false,
      width: 0.023,
      thickness: 0.021,
      tubularSegments: 112,
      radialSegments: 16,
      twistRadians: 0,
      widthWave: 0,
      taperZone: 0.32,
      widthTaperExponent: 1.25,
      thicknessTaperExponent: 1.25,
      minTipScale: 0.03,
      superellipseX: 1,
      superellipseY: 1,
    });

    const euler = new THREE.Euler(restRotX, restRotY, 0);
    const vertex = new THREE.Vector3();
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    let maxZ = -Infinity;

    for (const geo of [primaryGeo, blueGeo, ivoryGeo, goldGeo]) {
      const pos = geo.attributes.position;
      if (!pos) continue;
      for (let i = 0; i < pos.count; i++) {
        vertex.fromBufferAttribute(pos, i).applyEuler(euler);
        if (vertex.x < minX) minX = vertex.x;
        if (vertex.x > maxX) maxX = vertex.x;
        if (vertex.y < minY) minY = vertex.y;
        if (vertex.y > maxY) maxY = vertex.y;
        if (vertex.z > maxZ) maxZ = vertex.z;
      }
    }

    return {
      geometries: { primaryGeo, blueGeo, ivoryGeo, goldGeo },
      rotatedBounds: {
        halfW: (maxX - minX) * 0.5,
        halfH: (maxY - minY) * 0.5,
        centerX: (minX + maxX) * 0.5,
        centerY: (minY + maxY) * 0.5,
        maxZ,
      },
    };
  }, []);

  // Desktop preserves exact asymmetric studio framing; compact / portrait viewports compute
  // exact perspective frustum containment from the rotated sculpture bounds so zero ribbons crop.
  let restX = Math.min(0.95, viewport.width * 0.16);
  let restY = 0.08;
  let restScale = 1.04;

  if (!isWideDesktop) {
    const CAMERA_Z = 5.1;
    const CAMERA_Y = 0.04;
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(19));
    // Viewport-aware responsive framing: portrait adapts cleanly to measured hero content bounds
    // across short and tall phones/tablets; landscape places the artwork harmoniously on the right.
    const isPortraitCompact = isCompact && viewport.aspect < 1;

    let fillW = isCompact ? 0.6 : 0.72;
    let fillH = isCompact ? 0.74 : 0.7;
    let maxStageScale = isCompact ? 0.68 : 0.88;
    let horizontalBias = isCompact ? 0.34 : 0.28;
    let targetCenterY = isCompact ? CAMERA_Y - 0.04 : CAMERA_Y;

    if (isPortraitCompact) {
      const isNarrow = size.width < 360;
      const isTablet = size.width > 430;
      const isShort = size.height < 680;

      fillW = isNarrow ? 0.88 : isTablet ? 0.78 : 0.9;
      maxStageScale = isNarrow ? 0.68 : isTablet ? 0.86 : 0.78;
      horizontalBias = isTablet ? 0.12 : 0;

      const safeTopRatio = isShort
        ? Math.max(heroMetrics.textBottomRatio + 0.04, heroMetrics.actionsBottomRatio - 0.1)
        : Math.max(heroMetrics.textBottomRatio + 0.06, heroMetrics.actionsBottomRatio - 0.03);
      const safeBottomRatio = 1 - Math.min(0.08, 42 / Math.max(size.height, 420));

      const availableSpanRatio = Math.max(0.4, safeBottomRatio - safeTopRatio);
      const zoneCenterRatio = safeTopRatio + availableSpanRatio * 0.52;
      const zoneCenterNdc = 1 - 2 * zoneCenterRatio;

      fillH = THREE.MathUtils.clamp(availableSpanRatio * 0.88, 0.42, 0.66);
      targetCenterY = CAMERA_Y + zoneCenterNdc * (CAMERA_Z * tanHalfFov);
    }

    const scaleByW =
      (fillW * CAMERA_Z * tanHalfFov * viewport.aspect) /
      (rotatedBounds.halfW + fillW * tanHalfFov * viewport.aspect * rotatedBounds.maxZ);
    const scaleByH =
      (fillH * CAMERA_Z * tanHalfFov) /
      (rotatedBounds.halfH + fillH * tanHalfFov * rotatedBounds.maxZ);

    restScale = Math.min(scaleByW, scaleByH, maxStageScale);
    restX = -rotatedBounds.centerX * restScale + horizontalBias;
    restY = targetCenterY - rotatedBounds.centerY * restScale;
  }

  useEffect(() => {
    if (!reducedMotion) return;

    if (rootRef.current) {
      rootRef.current.position.set(restX, restY, 0);
      rootRef.current.rotation.set(restRotX, restRotY, 0);
      rootRef.current.scale.setScalar(restScale);
    }
    if (secondaryGroupRef.current) {
      secondaryGroupRef.current.rotation.z = 0;
    }
    invalidate();
  }, [reducedMotion, theme, restX, restY, restScale, invalidate]);

  useEffect(() => {
    return () => {
      geometries.primaryGeo.dispose();
      geometries.blueGeo.dispose();
      geometries.ivoryGeo.dispose();
      geometries.goldGeo.dispose();
    };
  }, [geometries]);

  useFrame((state, delta) => {
    if (reducedMotion || !rootRef.current) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    settleRef.current = THREE.MathUtils.damp(settleRef.current, 1, 2.4, dt);
    const settle = settleRef.current;

    const px = isCompact ? 0 : pointerRef.current.x;
    const py = isCompact ? 0 : pointerRef.current.y;
    const scrollP = scrollProgressRef.current;

    // Slow ambient sway + gentle pointer tilt + gradual scroll elevation & turn
    const motionAmp = isCompact ? 0.72 : 1;
    const gentleSway = Math.sin(t * 0.28) * 0.055 * motionAmp;
    const gentleFloat = Math.sin(t * 0.45) * 0.032 * motionAmp;

    const targetRotY = restRotY + gentleSway + px * 0.085 + scrollP * (isCompact ? 0.14 : 0.34) + (1 - settle) * -0.22;
    const targetRotX = restRotX - py * 0.05 - scrollP * (isCompact ? 0.03 : 0.08);
    const targetX = restX - scrollP * (isWideDesktop ? 0.22 : 0);
    const targetY = restY + gentleFloat + scrollP * (isCompact ? 0.1 : 0.32);
    const targetScale =
      (restScale - (isCompact ? 0.02 : 0.05) + settle * (isCompact ? 0.02 : 0.05)) *
      (1 - scrollP * (isCompact ? 0.04 : 0.08));

    rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, targetRotY, 3.6, dt);
    rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, targetRotX, 3.6, dt);
    rootRef.current.position.x = THREE.MathUtils.damp(rootRef.current.position.x, targetX, 3.6, dt);
    rootRef.current.position.y = THREE.MathUtils.damp(rootRef.current.position.y, targetY, 3.6, dt);
    rootRef.current.scale.setScalar(THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 3.6, dt));

    if (secondaryGroupRef.current) {
      secondaryGroupRef.current.rotation.z = Math.sin(t * 0.34) * 0.012;
    }
  });

  const isDark = theme === "dark";

  return (
    <>
      <Environment resolution={isCompact ? 128 : 256} frames={1}>
        <Lightformer
          form="rect"
          intensity={isDark ? 1.0 : 1.35}
          color="#FAF8F0"
          scale={[14, 9, 1]}
          position={[-2, 6, 3]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={isDark ? 1.3 : 1.75}
          color="#FFFFFF"
          scale={[8, 9, 1]}
          position={[-6, 3, 4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.35}
          color="#D5E2EE"
          scale={[8, 7, 1]}
          position={[6, 2, -3]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.85}
          color="#F1EEDF"
          scale={[10, 6, 1]}
          position={[0, -5, 2]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </Environment>

      <ambientLight intensity={isDark ? (isCompact ? 0.32 : 0.34) : isCompact ? 0.48 : 0.46} color="#F5F3E7" />
      <hemisphereLight args={["#FAF8F0", "#9FB2C5", isDark ? (isCompact ? 0.25 : 0.26) : 0.36]} />
      <directionalLight
        position={[-4.5, 5.5, 4.5]}
        intensity={isDark ? (isCompact ? 1.28 : 1.45) : isCompact ? 1.74 : 1.82}
        color="#FFFDF8"
        castShadow={!isCompact}
      />
      <directionalLight position={[4.5, 3.0, -4.2]} intensity={1.25} color="#DCE8F4" />
      <directionalLight position={[1.5, -3.5, 2.5]} intensity={0.42} color="#F1EEDF" />

      <group ref={rootRef} position={[restX, restY, 0]} rotation={[restRotX, restRotY, 0]} scale={restScale}>
        {/* 1. Primary Focal Loop — Soft Lavender Satin (#C9B8D9) */}
        <mesh geometry={geometries.primaryGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={isDark ? "#B7A3C9" : "#C9B8D9"}
            roughness={0.34}
            metalness={0.03}
            clearcoat={0.36}
            clearcoatRoughness={0.32}
            sheen={0.58}
            sheenRoughness={0.52}
            sheenColor="#F5F3E7"
          />
        </mesh>

        {/* Secondary Complementary Ribbons */}
        <group ref={secondaryGroupRef}>
          {/* 2. Muted Blue Ribbon — Soft Matte Ceramic (#B8C9D8) */}
          <mesh geometry={geometries.blueGeo} castShadow receiveShadow>
            <meshPhysicalMaterial
              color={isDark ? "#9FB4C7" : "#B8C9D8"}
              roughness={0.56}
              metalness={0.02}
              clearcoat={0.14}
              clearcoatRoughness={0.48}
              sheen={0.25}
              sheenRoughness={0.62}
              sheenColor="#FFFFFF"
            />
          </mesh>

          {/* 3. Warm Ivory Ribbon — Satin Pearl (#F1EEDF) */}
          <mesh geometry={geometries.ivoryGeo} castShadow receiveShadow>
            <meshPhysicalMaterial
              color="#F1EEDF"
              roughness={0.28}
              metalness={0.04}
              clearcoat={0.44}
              clearcoatRoughness={0.26}
              iridescence={0.16}
              iridescenceIOR={1.3}
              sheen={0.4}
              sheenColor="#FFFFFF"
            />
          </mesh>
        </group>

        {/* 4. Subtle Champagne Gold Crest Accent (#D8C794) */}
        <mesh geometry={geometries.goldGeo}>
          <meshStandardMaterial
            color="#D8C794"
            metalness={0.78}
            roughness={0.32}
            envMapIntensity={1.05}
          />
        </mesh>
      </group>

      {!isCompact && (
        <ContactShadows
          position={[restX, -1.56, 0]}
          opacity={isDark ? 0.34 : 0.18}
          scale={6.4}
          blur={2.8}
          far={3.4}
          resolution={256}
          color={isDark ? "#05070C" : "#2A3853"}
        />
      )}
    </>
  );
};

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface SurrealSculptureCanvasProps {
  theme: "light" | "dark";
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

export const SurrealSculptureScene: React.FC<SurrealSculptureCanvasProps> = ({
  theme,
  reducedMotion,
  pointerRef,
  scrollProgressRef,
}) => {
  const webglAvailable = useMemo(() => canUseWebGL(), []);
  const [contextLost, setContextLost] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState(
    () => typeof window !== "undefined" && window.innerWidth <= 960
  );
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 960px)");
    setIsCompactViewport(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsCompactViewport(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleContextLost = useCallback((e: Event) => {
    e.preventDefault();
    setContextLost(true);
  }, []);

  const handleContextRestored = useCallback(() => {
    setContextLost(false);
  }, []);

  useEffect(() => {
    return () => {
      const el = canvasElRef.current;
      if (!el) return;
      el.removeEventListener("webglcontextlost", handleContextLost);
      el.removeEventListener("webglcontextrestored", handleContextRestored);
    };
  }, [handleContextLost, handleContextRestored]);

  if (!webglAvailable || contextLost) {
    return (
      <div className="hero-sculpture-stage" aria-hidden="true">
        <StaticSculptureFallback theme={theme} />
      </div>
    );
  }

  return (
    <div className="hero-sculpture-stage" aria-hidden="true">
      <WebGLErrorBoundary fallback={<StaticSculptureFallback theme={theme} />}>
        <Suspense fallback={<StaticSculptureFallback theme={theme} />}>
          <Canvas
            shadows={isCompactViewport ? false : "soft"}
            dpr={isCompactViewport ? [1, 1.35] : [1, 1.75]}
            frameloop={reducedMotion ? "demand" : "always"}
            camera={{ position: [0, 0.04, 5.1], fov: 38 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            style={{ width: "100%", height: "100%", display: "block" }}
            onCreated={({ gl }) => {
              const el = gl.domElement;
              if (canvasElRef.current && canvasElRef.current !== el) {
                canvasElRef.current.removeEventListener("webglcontextlost", handleContextLost);
                canvasElRef.current.removeEventListener("webglcontextrestored", handleContextRestored);
              }
              canvasElRef.current = el;
              el.addEventListener("webglcontextlost", handleContextLost, false);
              el.addEventListener("webglcontextrestored", handleContextRestored, false);
            }}
          >
            <SculptureRig
              theme={theme}
              reducedMotion={reducedMotion}
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
            />
            <OceanBubblesLayer
              theme={theme}
              reducedMotion={reducedMotion}
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
            />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
};
