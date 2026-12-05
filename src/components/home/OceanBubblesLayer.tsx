import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type BubbleDepthLayer = "background" | "midground" | "foreground";
type BubbleTintVariant = "blue" | "lavender" | "pearl";

interface BubbleSpec {
  id: string;
  layer: BubbleDepthLayer;
  tint: BubbleTintVariant;
  soft: boolean;
  /** Normalized screen coordinates [-1, 1] for resolution-independent composition */
  screenX: number;
  screenY: number;
  z: number;
  /** Reference apparent radius at z = 0 plane */
  radius: number;
  opacity: number;
  /** Upward drift travel in NDC units and speed */
  travelY: number;
  speed: number;
  swayAmp: number;
  swayFreq: number;
  breathFreq: number;
  phase: number;
  /** Responsive visibility flags */
  tier: "desktop" | "tablet" | "all";
  /** Optional centered override when layout stacks on <= 960px */
  stackedX?: number;
  stackedY?: number;
  stackedScale?: number;
}

interface OceanBubblesLayerProps {
  theme: "light" | "dark";
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

const CAMERA_Z = 5.1;
const CAMERA_Y = 0.04;
const HALF_FOV_TAN = Math.tan(THREE.MathUtils.degToRad(38) * 0.5);

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Generates an anti-aliased procedural water/glass bubble CanvasTexture modeled on
 * the bubbleee reference: clear center, cool blue / soft lavender membrane refraction,
 * crisp upper-left white specular crescent + pinpoint glint, and subtle lower-right bounce.
 */
function createBubbleCanvasTexture(
  theme: "light" | "dark",
  tint: BubbleTintVariant,
  softFocus: boolean
): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const cx = size * 0.5;
    const cy = size * 0.5;
    const radius = softFocus ? size * 0.42 : size * 0.445;
    const isDark = theme === "dark";

    const palette =
      tint === "blue"
        ? {
            rimA: isDark ? "184, 201, 216" : "104, 134, 164",
            rimB: isDark ? "201, 184, 217" : "154, 132, 184",
            contour: "102, 130, 160",
            coreWash: isDark ? "184, 201, 216" : "228, 238, 248",
          }
        : tint === "lavender"
          ? {
              rimA: isDark ? "201, 184, 217" : "146, 122, 174",
              rimB: isDark ? "184, 201, 216" : "116, 146, 176",
              contour: "136, 114, 166",
              coreWash: isDark ? "201, 184, 217" : "234, 224, 246",
            }
          : {
              rimA: isDark ? "216, 224, 234" : "120, 144, 168",
              rimB: isDark ? "216, 199, 148" : "202, 182, 124",
              contour: "118, 140, 164",
              coreWash: isDark ? "245, 243, 231" : "250, 248, 240",
            };

    // Soft ambient outer diffusion (more blurred for background & near-lens bokeh bubbles)
    if (softFocus) {
      const haloGrad = ctx.createRadialGradient(cx, cy, radius * 0.72, cx, cy, radius * 1.12);
      haloGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
      haloGrad.addColorStop(
        0.55,
        isDark ? `rgba(${palette.rimA}, 0.14)` : `rgba(${palette.rimA}, 0.14)`
      );
      haloGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.12, 0, Math.PI * 2);
      ctx.fill();
    }

    // Translucent sphere body + crystal meniscus rim
    const bodyGrad = ctx.createRadialGradient(
      cx - radius * 0.12,
      cy - radius * 0.12,
      radius * 0.08,
      cx,
      cy,
      radius
    );
    if (isDark) {
      bodyGrad.addColorStop(0, `rgba(${palette.coreWash}, 0.03)`);
      bodyGrad.addColorStop(0.58, `rgba(${palette.coreWash}, 0.06)`);
      bodyGrad.addColorStop(0.84, `rgba(${palette.rimA}, ${softFocus ? 0.2 : 0.28})`);
      bodyGrad.addColorStop(0.95, `rgba(242, 248, 252, ${softFocus ? 0.36 : 0.6})`);
      bodyGrad.addColorStop(1, "rgba(237, 245, 249, 0)");
    } else {
      bodyGrad.addColorStop(0, "rgba(255, 255, 255, 0.2)");
      bodyGrad.addColorStop(0.54, `rgba(${palette.coreWash}, 0.16)`);
      bodyGrad.addColorStop(0.82, `rgba(${palette.rimA}, ${softFocus ? 0.22 : 0.32})`);
      bodyGrad.addColorStop(0.94, `rgba(${palette.contour}, ${softFocus ? 0.22 : 0.36})`);
      bodyGrad.addColorStop(1, `rgba(${palette.contour}, 0)`);
    }

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();

    // Inner chromatic refraction glow arcs (gives cool-blue vs lavender depth per side)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.96, 0, Math.PI * 2);
    ctx.clip();

    const lowerRightArc = ctx.createRadialGradient(
      cx + radius * 0.52,
      cy + radius * 0.52,
      radius * 0.12,
      cx + radius * 0.32,
      cy + radius * 0.32,
      radius * 0.88
    );
    lowerRightArc.addColorStop(0, `rgba(${palette.rimB}, ${isDark ? 0.34 : 0.36})`);
    lowerRightArc.addColorStop(0.6, `rgba(${palette.rimB}, ${isDark ? 0.1 : 0.12})`);
    lowerRightArc.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = lowerRightArc;
    ctx.fillRect(0, 0, size, size);

    const upperLeftBacking = ctx.createRadialGradient(
      cx - radius * 0.44,
      cy - radius * 0.44,
      radius * 0.06,
      cx - radius * 0.26,
      cy - radius * 0.26,
      radius * 0.72
    );
    upperLeftBacking.addColorStop(0, isDark ? `rgba(${palette.rimA}, 0.26)` : `rgba(${palette.rimA}, 0.34)`);
    upperLeftBacking.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = upperLeftBacking;
    ctx.fillRect(0, 0, size, size);

    // Primary upper-left crisp specular crescent (inspired directly by bubbleee.png)
    ctx.lineCap = "round";
    ctx.shadowColor = "rgba(255, 255, 255, 0.85)";
    ctx.shadowBlur = softFocus ? 10 : 5;
    ctx.strokeStyle = isDark ? "rgba(255, 255, 255, 0.92)" : "rgba(255, 255, 255, 0.94)";
    ctx.lineWidth = softFocus ? radius * 0.085 : radius * 0.065;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.78, Math.PI * 1.13, Math.PI * 1.47);
    ctx.stroke();

    // Secondary delicate specular glint dot below main crescent
    ctx.shadowBlur = softFocus ? 6 : 3;
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.beginPath();
    ctx.ellipse(
      cx - radius * 0.54,
      cy + radius * 0.14,
      radius * (softFocus ? 0.06 : 0.046),
      radius * (softFocus ? 0.095 : 0.075),
      0.34,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Soft caustic internal reflection arc along bottom-right edge
    ctx.shadowBlur = softFocus ? 8 : 4;
    ctx.strokeStyle = isDark ? `rgba(${palette.rimA}, 0.46)` : "rgba(255, 255, 255, 0.65)";
    ctx.lineWidth = softFocus ? radius * 0.055 : radius * 0.04;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.82, Math.PI * 0.12, Math.PI * 0.38);
    ctx.stroke();

    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Curated organic three-layer composition modeled after bubbleee.png's varied cluster rhythm:
 * - Desktop keeps the left editorial headline/search/CTA zone and bottom-right card unobstructed.
 * - Midground bubbles behind the sculpture stay at z <= -1.22 so ribbons never slice through sprites,
 *   while flanking perimeter clusters drift freely at mid-depth around the sculpture apertures.
 * - Stacked/mobile layout (<= 960px) mirrors bubbles cleanly around the centered top stage.
 */
const BUBBLE_SPECS: BubbleSpec[] = [
  // === LAYER 1: BACKGROUND (Far depth, small, low opacity, behind sculpture z: -3.25 .. -1.85) ===
  {
    id: "bg-top-crown-1",
    layer: "background",
    tint: "blue",
    soft: true,
    screenX: 0.06,
    screenY: 0.62,
    z: -2.9,
    radius: 0.14,
    opacity: 0.36,
    travelY: 0.24,
    speed: 0.011,
    swayAmp: 0.014,
    swayFreq: 0.24,
    breathFreq: 0.42,
    phase: 0.4,
    tier: "all",
    stackedX: -0.62,
    stackedY: 0.46,
    stackedScale: 0.9,
  },
  {
    id: "bg-top-crown-2",
    layer: "background",
    tint: "lavender",
    soft: true,
    screenX: 0.15,
    screenY: 0.72,
    z: -3.15,
    radius: 0.095,
    opacity: 0.3,
    travelY: 0.2,
    speed: 0.009,
    swayAmp: 0.012,
    swayFreq: 0.28,
    breathFreq: 0.38,
    phase: 2.1,
    tier: "tablet",
    stackedX: -0.5,
    stackedY: 0.58,
    stackedScale: 0.85,
  },
  {
    id: "bg-behind-rib-1",
    layer: "background",
    tint: "lavender",
    soft: true,
    screenX: 0.24,
    screenY: 0.24,
    z: -2.35,
    radius: 0.19,
    opacity: 0.38,
    travelY: 0.28,
    speed: 0.013,
    swayAmp: 0.015,
    swayFreq: 0.22,
    breathFreq: 0.35,
    phase: 1.3,
    tier: "all",
    stackedX: -0.74,
    stackedY: 0.22,
    stackedScale: 0.82,
  },
  {
    id: "bg-behind-rib-2",
    layer: "background",
    tint: "blue",
    soft: true,
    screenX: 0.44,
    screenY: -0.18,
    z: -2.65,
    radius: 0.16,
    opacity: 0.34,
    travelY: 0.25,
    speed: 0.012,
    swayAmp: 0.013,
    swayFreq: 0.26,
    breathFreq: 0.44,
    phase: 4.1,
    tier: "all",
    stackedX: 0.72,
    stackedY: -0.22,
    stackedScale: 0.8,
  },
  {
    id: "bg-upper-right-1",
    layer: "background",
    tint: "blue",
    soft: true,
    screenX: 0.64,
    screenY: 0.58,
    z: -2.45,
    radius: 0.21,
    opacity: 0.38,
    travelY: 0.26,
    speed: 0.012,
    swayAmp: 0.016,
    swayFreq: 0.21,
    breathFreq: 0.33,
    phase: 3.4,
    tier: "all",
    stackedX: 0.58,
    stackedY: 0.48,
    stackedScale: 0.9,
  },
  {
    id: "bg-upper-right-2",
    layer: "background",
    tint: "pearl",
    soft: true,
    screenX: 0.72,
    screenY: 0.44,
    z: -2.95,
    radius: 0.11,
    opacity: 0.32,
    travelY: 0.22,
    speed: 0.01,
    swayAmp: 0.011,
    swayFreq: 0.3,
    breathFreq: 0.45,
    phase: 5.2,
    tier: "desktop",
  },
  {
    id: "bg-far-right-1",
    layer: "background",
    tint: "lavender",
    soft: true,
    screenX: 0.82,
    screenY: 0.06,
    z: -2.2,
    radius: 0.17,
    opacity: 0.36,
    travelY: 0.26,
    speed: 0.014,
    swayAmp: 0.015,
    swayFreq: 0.25,
    breathFreq: 0.36,
    phase: 0.9,
    tier: "all",
    stackedX: 0.76,
    stackedY: 0.06,
    stackedScale: 0.85,
  },
  {
    id: "bg-mid-gap-low",
    layer: "background",
    tint: "blue",
    soft: true,
    screenX: 0.04,
    screenY: -0.44,
    z: -2.5,
    radius: 0.15,
    opacity: 0.3,
    travelY: 0.24,
    speed: 0.011,
    swayAmp: 0.014,
    swayFreq: 0.23,
    breathFreq: 0.4,
    phase: 2.7,
    tier: "tablet",
    stackedX: -0.68,
    stackedY: -0.34,
    stackedScale: 0.82,
  },
  {
    id: "bg-left-sky-1",
    layer: "background",
    tint: "pearl",
    soft: true,
    screenX: -0.22,
    screenY: 0.74,
    z: -3.2,
    radius: 0.12,
    opacity: 0.26,
    travelY: 0.2,
    speed: 0.01,
    swayAmp: 0.012,
    swayFreq: 0.27,
    breathFreq: 0.41,
    phase: 4.8,
    tier: "desktop",
  },
  {
    id: "bg-right-deep-low",
    layer: "background",
    tint: "lavender",
    soft: true,
    screenX: 0.66,
    screenY: -0.58,
    z: -2.7,
    radius: 0.14,
    opacity: 0.28,
    travelY: 0.22,
    speed: 0.011,
    swayAmp: 0.012,
    swayFreq: 0.25,
    breathFreq: 0.37,
    phase: 1.8,
    tier: "all",
    stackedX: 0.56,
    stackedY: -0.48,
    stackedScale: 0.82,
  },

  // === LAYER 2: MIDGROUND (Crisp refractive clusters around sculpture z: -1.48 .. +0.35) ===
  {
    id: "mid-upper-cluster-lead",
    layer: "midground",
    tint: "blue",
    soft: false,
    screenX: 0.56,
    screenY: 0.54,
    z: -1.32,
    radius: 0.27,
    opacity: 0.68,
    travelY: 0.28,
    speed: 0.018,
    swayAmp: 0.022,
    swayFreq: 0.34,
    breathFreq: 0.52,
    phase: 0.6,
    tier: "all",
    stackedX: 0.48,
    stackedY: 0.42,
    stackedScale: 0.88,
  },
  {
    id: "mid-upper-cluster-sat1",
    layer: "midground",
    tint: "lavender",
    soft: false,
    screenX: 0.67,
    screenY: 0.68,
    z: -1.26,
    radius: 0.14,
    opacity: 0.64,
    travelY: 0.25,
    speed: 0.02,
    swayAmp: 0.018,
    swayFreq: 0.38,
    breathFreq: 0.6,
    phase: 1.9,
    tier: "all",
    stackedX: 0.64,
    stackedY: 0.58,
    stackedScale: 0.85,
  },
  {
    id: "mid-upper-cluster-sat2",
    layer: "midground",
    tint: "pearl",
    soft: false,
    screenX: 0.44,
    screenY: 0.72,
    z: -1.42,
    radius: 0.11,
    opacity: 0.58,
    travelY: 0.22,
    speed: 0.016,
    swayAmp: 0.016,
    swayFreq: 0.31,
    breathFreq: 0.55,
    phase: 3.1,
    tier: "tablet",
    stackedX: -0.44,
    stackedY: 0.54,
    stackedScale: 0.85,
  },
  {
    id: "mid-left-aperture-lead",
    layer: "midground",
    tint: "lavender",
    soft: false,
    screenX: 0.02,
    screenY: 0.24,
    z: -1.36,
    radius: 0.22,
    opacity: 0.62,
    travelY: 0.26,
    speed: 0.017,
    swayAmp: 0.02,
    swayFreq: 0.3,
    breathFreq: 0.48,
    phase: 2.4,
    tier: "all",
    stackedX: -0.66,
    stackedY: 0.14,
    stackedScale: 0.86,
  },
  {
    id: "mid-left-aperture-sat",
    layer: "midground",
    tint: "blue",
    soft: false,
    screenX: -0.05,
    screenY: 0.4,
    z: -1.46,
    radius: 0.115,
    opacity: 0.56,
    travelY: 0.24,
    speed: 0.019,
    swayAmp: 0.015,
    swayFreq: 0.36,
    breathFreq: 0.58,
    phase: 4.5,
    tier: "desktop",
  },
  {
    id: "mid-right-flank-lead",
    layer: "midground",
    tint: "blue",
    soft: false,
    screenX: 0.78,
    screenY: 0.18,
    z: -0.42,
    radius: 0.25,
    opacity: 0.66,
    travelY: 0.28,
    speed: 0.019,
    swayAmp: 0.02,
    swayFreq: 0.32,
    breathFreq: 0.5,
    phase: 1.2,
    tier: "all",
    stackedX: 0.68,
    stackedY: -0.08,
    stackedScale: 0.86,
  },
  {
    id: "mid-right-flank-sat",
    layer: "midground",
    tint: "lavender",
    soft: false,
    screenX: 0.86,
    screenY: 0.32,
    z: -0.65,
    radius: 0.125,
    opacity: 0.6,
    travelY: 0.24,
    speed: 0.021,
    swayAmp: 0.017,
    swayFreq: 0.4,
    breathFreq: 0.62,
    phase: 3.7,
    tier: "tablet",
    stackedX: 0.78,
    stackedY: 0.26,
    stackedScale: 0.82,
  },
  {
    id: "mid-center-aperture-1",
    layer: "midground",
    tint: "pearl",
    soft: false,
    screenX: 0.32,
    screenY: 0.04,
    z: -1.44,
    radius: 0.165,
    opacity: 0.58,
    travelY: 0.26,
    speed: 0.016,
    swayAmp: 0.018,
    swayFreq: 0.29,
    breathFreq: 0.49,
    phase: 5.0,
    tier: "tablet",
    stackedX: -0.56,
    stackedY: -0.24,
    stackedScale: 0.82,
  },
  {
    id: "mid-lower-gap-1",
    layer: "midground",
    tint: "blue",
    soft: false,
    screenX: 0.06,
    screenY: -0.28,
    z: -1.35,
    radius: 0.18,
    opacity: 0.54,
    travelY: 0.25,
    speed: 0.017,
    swayAmp: 0.018,
    swayFreq: 0.33,
    breathFreq: 0.51,
    phase: 0.15,
    tier: "all",
    stackedX: -0.7,
    stackedY: -0.18,
    stackedScale: 0.84,
  },
  {
    id: "mid-lower-gap-2",
    layer: "midground",
    tint: "lavender",
    soft: false,
    screenX: 0.14,
    screenY: -0.52,
    z: -1.28,
    radius: 0.12,
    opacity: 0.52,
    travelY: 0.22,
    speed: 0.02,
    swayAmp: 0.014,
    swayFreq: 0.37,
    breathFreq: 0.59,
    phase: 2.9,
    tier: "desktop",
  },
  {
    id: "mid-top-center-drift",
    layer: "midground",
    tint: "blue",
    soft: false,
    screenX: 0.22,
    screenY: 0.68,
    z: -0.78,
    radius: 0.15,
    opacity: 0.58,
    travelY: 0.24,
    speed: 0.018,
    swayAmp: 0.016,
    swayFreq: 0.35,
    breathFreq: 0.54,
    phase: 4.3,
    tier: "desktop",
  },

  // === LAYER 3: FOREGROUND (Larger near-lens soft edge accents z: +1.18 .. +1.72, zero text overlap) ===
  {
    id: "fg-edge-top-right",
    layer: "foreground",
    tint: "blue",
    soft: true,
    screenX: 0.89,
    screenY: 0.72,
    z: 1.48,
    radius: 0.36,
    opacity: 0.48,
    travelY: 0.22,
    speed: 0.022,
    swayAmp: 0.026,
    swayFreq: 0.26,
    breathFreq: 0.42,
    phase: 0.8,
    tier: "all",
    stackedX: 0.82,
    stackedY: 0.58,
    stackedScale: 0.66,
  },
  {
    id: "fg-edge-top-crown",
    layer: "foreground",
    tint: "lavender",
    soft: true,
    screenX: 0.08,
    screenY: 0.84,
    z: 1.32,
    radius: 0.31,
    opacity: 0.44,
    travelY: 0.2,
    speed: 0.02,
    swayAmp: 0.022,
    swayFreq: 0.29,
    breathFreq: 0.46,
    phase: 2.5,
    tier: "tablet",
    stackedX: -0.78,
    stackedY: 0.56,
    stackedScale: 0.66,
  },
  {
    id: "fg-edge-mid-right",
    layer: "foreground",
    tint: "pearl",
    soft: true,
    screenX: 0.91,
    screenY: 0.24,
    z: 1.56,
    radius: 0.26,
    opacity: 0.44,
    travelY: 0.22,
    speed: 0.024,
    swayAmp: 0.024,
    swayFreq: 0.28,
    breathFreq: 0.44,
    phase: 4.1,
    tier: "desktop",
  },
  {
    id: "fg-edge-bottom-channel",
    layer: "foreground",
    tint: "blue",
    soft: true,
    screenX: -0.05,
    screenY: -0.74,
    z: 1.24,
    radius: 0.29,
    opacity: 0.42,
    travelY: 0.2,
    speed: 0.021,
    swayAmp: 0.022,
    swayFreq: 0.25,
    breathFreq: 0.4,
    phase: 1.5,
    tier: "all",
    stackedX: -0.76,
    stackedY: -0.52,
    stackedScale: 0.64,
  },
];

const MOBILE_FLANK_BUBBLE_IDS = new Set([
  "bg-behind-rib-1",
  "bg-far-right-1",
  "bg-behind-rib-2",
  "bg-right-deep-low",
]);

export const OceanBubblesLayer: React.FC<OceanBubblesLayerProps> = ({
  theme,
  reducedMotion,
  pointerRef,
  scrollProgressRef,
}) => {
  const { viewport, size, invalidate } = useThree();
  const spriteRefs = useRef<(THREE.Sprite | null)[]>([]);
  const smoothPointerRef = useRef({ x: 0, y: 0 });
  const smoothScrollRef = useRef(0);

  const isWideDesktop = viewport.aspect > 1.35 && size.width >= 961;
  const isStacked = size.width <= 960;
  const isMobile = size.width <= 640;

  const activeSpecs = useMemo(() => {
    return BUBBLE_SPECS.filter((spec) => {
      if (isMobile) {
        // On mobile portrait/small screens, render only 4 subtle outer-flank background bubbles
        // kept cleanly below headlines/inputs and away from center text.
        return MOBILE_FLANK_BUBBLE_IDS.has(spec.id);
      }
      if (isStacked) return spec.tier === "all" || spec.tier === "tablet";
      if (!isWideDesktop) return spec.tier === "all" || spec.tier === "tablet";
      return true;
    });
  }, [isMobile, isStacked, isWideDesktop]);

  const textures = useMemo(() => {
    const map: Record<string, THREE.CanvasTexture> = {
      "blue-sharp": createBubbleCanvasTexture(theme, "blue", false),
      "blue-soft": createBubbleCanvasTexture(theme, "blue", true),
      "lavender-sharp": createBubbleCanvasTexture(theme, "lavender", false),
      "lavender-soft": createBubbleCanvasTexture(theme, "lavender", true),
      "pearl-sharp": createBubbleCanvasTexture(theme, "pearl", false),
      "pearl-soft": createBubbleCanvasTexture(theme, "pearl", true),
    };
    return map;
  }, [theme]);

  const materials = useMemo(() => {
    return activeSpecs.map((spec) => {
      const key = `${spec.tint}-${spec.soft ? "soft" : "sharp"}`;
      return new THREE.SpriteMaterial({
        map: textures[key],
        transparent: true,
        opacity: spec.opacity,
        depthWrite: false,
        depthTest: true,
      });
    });
  }, [activeSpecs, textures]);

  useEffect(() => {
    return () => {
      Object.values(textures).forEach((tex) => tex.dispose());
    };
  }, [textures]);

  useEffect(() => {
    return () => {
      materials.forEach((mat) => mat.dispose());
    };
  }, [materials]);

  const computeWorldTransform = (
    spec: BubbleSpec,
    ndcX: number,
    ndcY: number,
    breathFactor: number
  ) => {
    const dist = CAMERA_Z - spec.z;
    const halfH = dist * HALF_FOV_TAN;
    const halfW = halfH * viewport.aspect;
    const worldX = ndcX * halfW;
    const worldY = CAMERA_Y + ndcY * halfH;
    const baseScale =
      spec.radius *
      2 *
      (dist / CAMERA_Z) *
      (isMobile ? 0.68 : isStacked && spec.stackedScale ? spec.stackedScale : 1) *
      breathFactor;
    return { worldX, worldY, baseScale };
  };

  useEffect(() => {
    // Synchronize rest positions immediately when reduced motion or viewport layout changes
    activeSpecs.forEach((spec, idx) => {
      const sprite = spriteRefs.current[idx];
      const mat = materials[idx];
      if (!sprite || !mat) return;

      const rawStackedX = spec.stackedX ?? spec.screenX;
      const baseX = isMobile
        ? Math.sign(rawStackedX || 1) * Math.max(0.74, Math.abs(rawStackedX))
        : isStacked && spec.stackedX !== undefined
        ? spec.stackedX
        : spec.screenX;
      const baseY = isMobile
        ? (spec.stackedY ?? spec.screenY) * 0.52 - 0.34
        : isStacked && spec.stackedY !== undefined
        ? spec.stackedY
        : spec.screenY;
      const { worldX, worldY, baseScale } = computeWorldTransform(spec, baseX, baseY, 1);

      sprite.position.set(worldX, worldY, spec.z);
      sprite.scale.set(baseScale, baseScale, 1);
      mat.opacity = spec.opacity * (isMobile ? 0.44 : isStacked ? 0.72 : 1);
    });

    if (reducedMotion) {
      invalidate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSpecs, materials, reducedMotion, viewport.aspect, isStacked, invalidate]);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    smoothPointerRef.current.x = THREE.MathUtils.damp(
      smoothPointerRef.current.x,
      pointerRef.current.x,
      3.2,
      dt
    );
    smoothPointerRef.current.y = THREE.MathUtils.damp(
      smoothPointerRef.current.y,
      pointerRef.current.y,
      3.2,
      dt
    );
    smoothScrollRef.current = THREE.MathUtils.damp(
      smoothScrollRef.current,
      scrollProgressRef.current,
      3.4,
      dt
    );

    const px = isStacked ? 0 : smoothPointerRef.current.x;
    const py = isStacked ? 0 : smoothPointerRef.current.y;
    const scrollP = smoothScrollRef.current;
    const opacityScale = isMobile ? 0.44 : isStacked ? 0.72 : 1;
    const driftSpeedScale = isMobile ? 0.65 : 1;

    for (let i = 0; i < activeSpecs.length; i++) {
      const spec = activeSpecs[i];
      const sprite = spriteRefs.current[i];
      const mat = materials[i];
      if (!sprite || !mat) continue;

      const rawStackedX = spec.stackedX ?? spec.screenX;
      const baseX = isMobile
        ? Math.sign(rawStackedX || 1) * Math.max(0.74, Math.abs(rawStackedX))
        : isStacked && spec.stackedX !== undefined
        ? spec.stackedX
        : spec.screenX;
      const baseY = isMobile
        ? (spec.stackedY ?? spec.screenY) * 0.52 - 0.34
        : isStacked && spec.stackedY !== undefined
        ? spec.stackedY
        : spec.screenY;

      // Seamless upward loop starting within full-visibility window at t=0
      const startOffset = 0.22 + (((spec.phase * 0.37) % 1 + 1) % 1) * 0.56;
      const rawPhase = ((t * spec.speed * driftSpeedScale + startOffset) % 1 + 1) % 1;
      const fadeIn = smoothstep(0.0, 0.15, rawPhase);
      const fadeOut = 1 - smoothstep(0.84, 1.0, rawPhase);
      const fadeEnvelope = fadeIn * fadeOut;

      const parallaxX =
        spec.layer === "background" ? 0.012 : spec.layer === "midground" ? -0.024 : -0.062;
      const parallaxY =
        spec.layer === "background" ? -0.008 : spec.layer === "midground" ? 0.018 : 0.045;
      const scrollLift =
        (spec.layer === "background" ? 0.05 : spec.layer === "midground" ? 0.12 : 0.22) *
        (isStacked ? 0.28 : 1);

      const ndcX =
        baseX +
        Math.sin(t * spec.swayFreq + spec.phase * 2.1) * spec.swayAmp +
        px * parallaxX;
      const ndcY =
        baseY + (rawPhase - 0.5) * spec.travelY + py * parallaxY + scrollP * scrollLift;

      const breath = isMobile ? 1 : 1 + Math.sin(t * spec.breathFreq + spec.phase) * 0.038;
      const { worldX, worldY, baseScale } = computeWorldTransform(spec, ndcX, ndcY, breath);

      sprite.position.set(worldX, worldY, spec.z);
      sprite.scale.set(baseScale, baseScale, 1);
      mat.opacity = spec.opacity * opacityScale * fadeEnvelope;
    }
  });

  return (
    <group name="ocean-knowledge-bubbles">
      {activeSpecs.map((spec, idx) => (
        <sprite
          key={spec.id}
          ref={(el) => {
            spriteRefs.current[idx] = el;
          }}
          material={materials[idx]}
          renderOrder={spec.layer === "foreground" ? 3 : spec.layer === "midground" ? 2 : 0}
        />
      ))}
    </group>
  );
};
