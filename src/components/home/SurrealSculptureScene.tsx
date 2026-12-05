import React, { Component, ErrorInfo, ReactNode, Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface SculptureProps {
  theme: "light" | "dark";
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

/**
 * Creates a smooth elliptical cross-section Shape for extruded silk-like ribbons.
 */
function createRibbonShape(width: number, thickness: number): THREE.Shape {
  const shape = new THREE.Shape();
  const rx = width / 2;
  const ry = thickness / 2;
  shape.absellipse(0, 0, rx, ry, 0, Math.PI * 2, false, 0);
  return shape;
}

/**
 * Creates a rounded-cap solid tube along a CatmullRomCurve3 so ends look like finished ceramic/glass.
 */
function useCappedTube(points: [number, number, number][], radius: number, tubularSegments = 120, radialSegments = 36) {
  return useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    const tubeGeo = new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, false);
    const startCap = new THREE.SphereGeometry(radius, radialSegments, 20);
    const endCap = new THREE.SphereGeometry(radius, radialSegments, 20);
    return {
      tubeGeo,
      startCap,
      endCap,
      startPos: points[0],
      endPos: points[points.length - 1],
    };
  }, [points, radius, tubularSegments, radialSegments]);
}

const SculptureRig: React.FC<SculptureProps> = ({
  theme,
  reducedMotion,
  pointerRef,
  scrollProgressRef,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const archGroupRef = useRef<THREE.Group>(null);
  const lilacGlassRef = useRef<THREE.Group>(null);
  const foregroundCurlRef = useRef<THREE.Group>(null);
  const goldRingOuterRef = useRef<THREE.Mesh>(null);
  const goldRingInnerRef = useRef<THREE.Mesh>(null);
  const ribbonRef = useRef<THREE.Mesh>(null);

  const settleRef = useRef(reducedMotion ? 1 : 0);
  const { invalidate } = useThree();

  // Trigger a single render when props change in demand mode
  useEffect(() => {
    if (reducedMotion) {
      invalidate();
    }
  }, [reducedMotion, theme, invalidate]);

  // 1. Matte Stardust Ceramic Arch (#CAC4DB)
  const ceramicArch = useCappedTube(
    useMemo(
      () => [
        [-0.82, -1.38, -0.35],
        [-0.78, -0.25, -0.32],
        [-0.58, 0.88, -0.22],
        [0.0, 1.38, -0.14],
        [0.58, 0.88, -0.22],
        [0.78, -0.25, -0.32],
        [0.82, -1.38, -0.35],
      ],
      []
    ),
    0.26,
    128,
    36
  );

  // 2. Translucent Cosmic Lilac Glass Arc (#9D779B -> #7B8B9B)
  const lilacGlassArc = useCappedTube(
    useMemo(
      () => [
        [-1.32, -1.18, 0.12],
        [-1.38, -0.22, 0.45],
        [-0.78, 0.56, 0.52],
        [0.18, 0.58, 0.25],
        [0.95, 0.22, -0.15],
        [1.18, -0.52, -0.28],
      ],
      []
    ),
    0.2,
    128,
    36
  );

  // 3. Foreground Heavenly Blue Glass Curl (#7B8B9B) for depth & parallax
  const blueGlassCurl = useCappedTube(
    useMemo(
      () => [
        [0.78, -0.58, 0.92],
        [1.12, 0.08, 1.08],
        [1.72, 0.16, 0.92],
        [1.92, -0.45, 0.68],
        [1.48, -1.04, 0.62],
        [0.98, -1.08, 0.78],
      ],
      []
    ),
    0.18,
    110,
    32
  );

  // 4. Sweeping Pearlescent Silk Fold (#F5F3E7 / #CAC4DB iridescence)
  const silkRibbonGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.18, -0.58, -0.35),
      new THREE.Vector3(-0.62, -0.96, 0.36),
      new THREE.Vector3(0.18, -0.54, 0.56),
      new THREE.Vector3(0.58, 0.24, 0.28),
      new THREE.Vector3(0.05, 0.88, -0.08),
      new THREE.Vector3(0.68, 1.38, -0.32),
      new THREE.Vector3(1.38, 1.18, -0.45),
    ]);
    const shape = createRibbonShape(0.46, 0.13);
    return new THREE.ExtrudeGeometry(shape, {
      steps: 160,
      bevelEnabled: false,
      extrudePath: curve,
    });
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion || !rootRef.current) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    // Smooth entrance settle (0 -> 1)
    settleRef.current = THREE.MathUtils.damp(settleRef.current, 1, 2.8, dt);
    const settle = settleRef.current;

    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const scrollP = scrollProgressRef.current;

    // Resting pose + pointer parallax + scroll choreography (~24deg rotation & subtle lift)
    const targetRotY = -0.16 + px * 0.14 + scrollP * 0.42 + (1 - settle) * -0.5;
    const targetRotX = 0.06 - py * 0.09 - scrollP * 0.14;
    const targetY = 0.06 + Math.sin(t * 0.72) * 0.045 + scrollP * 0.38;
    const targetScale = 0.92 + settle * 0.08;

    rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, targetRotY, 4.2, dt);
    rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, targetRotX, 4.2, dt);
    rootRef.current.position.y = THREE.MathUtils.damp(rootRef.current.position.y, targetY, 4.2, dt);
    rootRef.current.scale.setScalar(THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 4.2, dt));

    // Secondary organic micro-motion on distinct sculptural layers
    if (goldRingOuterRef.current) {
      goldRingOuterRef.current.rotation.z = 0.42 + Math.sin(t * 0.45) * 0.06;
      goldRingOuterRef.current.rotation.y = -0.35 + t * 0.08;
    }
    if (goldRingInnerRef.current) {
      goldRingInnerRef.current.rotation.x = 0.72 + Math.cos(t * 0.5) * 0.08;
      goldRingInnerRef.current.rotation.z = -0.28 - t * 0.06;
    }
    if (foregroundCurlRef.current) {
      foregroundCurlRef.current.position.x = THREE.MathUtils.damp(
        foregroundCurlRef.current.position.x,
        px * 0.18 + scrollP * 0.35,
        4.8,
        dt
      );
      foregroundCurlRef.current.position.y = THREE.MathUtils.damp(
        foregroundCurlRef.current.position.y,
        -py * 0.12 + Math.sin(t * 0.9 + 1.1) * 0.05,
        4.8,
        dt
      );
    }
    if (lilacGlassRef.current) {
      lilacGlassRef.current.rotation.z = Math.sin(t * 0.55) * 0.025;
    }
    if (ribbonRef.current) {
      ribbonRef.current.rotation.y = Math.cos(t * 0.48) * 0.03;
    }
  });

  const isDark = theme === "dark";

  return (
    <>
      {/* Studio Environment Lightformers (zero external HDRI fetch) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={isDark ? 1.8 : 2.8}
          color="#F5F3E7"
          scale={[10, 6, 1]}
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={isDark ? 3.2 : 4.0}
          color="#FFFFFF"
          scale={[4, 8, 1]}
          position={[-5, 2, 4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#7B8B9B"
          scale={[6, 6, 1]}
          position={[6, 1, 2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2.8}
          color="#D3C187"
          scale={[3, 3, 1]}
          position={[2, 4, -3]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#9D779B"
          scale={[8, 4, 1]}
          position={[0, -4, 1]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </Environment>

      {/* Studio Key, Cool Fill & Lunar Gold Rim Lighting */}
      <ambientLight intensity={isDark ? 0.45 : 0.75} color="#F5F3E7" />
      <directionalLight
        position={[-4, 6, 5]}
        intensity={isDark ? 1.6 : 2.1}
        color="#FFFDF7"
        castShadow
      />
      <directionalLight position={[5, 2, 3]} intensity={1.15} color="#B8C8DA" />
      <pointLight position={[1.5, 2.5, -2.5]} intensity={2.2} color="#D3C187" distance={10} />
      <pointLight position={[-2.2, -1.2, 2.5]} intensity={1.3} color="#C9A8C7" distance={8} />

      {/* Main Sculptural Composition */}
      <group ref={rootRef} position={[0.15, 0.06, 0]} rotation={[0.06, -0.16, 0]}>
        {/* 1. Matte Stardust Ceramic Arch */}
        <group ref={archGroupRef}>
          <mesh geometry={ceramicArch.tubeGeo} castShadow receiveShadow>
            <meshPhysicalMaterial
              color={isDark ? "#9D95B8" : "#CAC4DB"}
              roughness={0.68}
              metalness={0.04}
              clearcoat={0.14}
              clearcoatRoughness={0.5}
              sheen={0.55}
              sheenRoughness={0.65}
              sheenColor="#F5F3E7"
            />
          </mesh>
          <mesh geometry={ceramicArch.startCap} position={ceramicArch.startPos} castShadow>
            <meshPhysicalMaterial
              color={isDark ? "#9D95B8" : "#CAC4DB"}
              roughness={0.68}
              metalness={0.04}
              clearcoat={0.14}
            />
          </mesh>
          <mesh geometry={ceramicArch.endCap} position={ceramicArch.endPos} castShadow>
            <meshPhysicalMaterial
              color={isDark ? "#9D95B8" : "#CAC4DB"}
              roughness={0.68}
              metalness={0.04}
              clearcoat={0.14}
            />
          </mesh>
        </group>

        {/* 2. Flowing Pearlescent Silk Ribbon */}
        <mesh ref={ribbonRef} geometry={silkRibbonGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#F5F3E7"
            roughness={0.22}
            metalness={0.08}
            iridescence={0.85}
            iridescenceIOR={1.38}
            clearcoat={0.92}
            clearcoatRoughness={0.14}
            sheen={0.65}
            sheenColor="#CAC4DB"
          />
        </mesh>

        {/* 3. Translucent Cosmic Lilac Refractive Glass Arc */}
        <group ref={lilacGlassRef}>
          <mesh geometry={lilacGlassArc.tubeGeo} castShadow>
            <meshPhysicalMaterial
              color="#EFEAF6"
              transmission={0.9}
              thickness={1.25}
              ior={1.48}
              roughness={0.07}
              attenuationColor="#9D779B"
              attenuationDistance={1.75}
              clearcoat={1}
              clearcoatRoughness={0.05}
              specularIntensity={1}
            />
          </mesh>
          <mesh geometry={lilacGlassArc.startCap} position={lilacGlassArc.startPos}>
            <meshPhysicalMaterial
              color="#EFEAF6"
              transmission={0.9}
              thickness={0.8}
              ior={1.48}
              roughness={0.07}
              attenuationColor="#9D779B"
              attenuationDistance={1.75}
              clearcoat={1}
            />
          </mesh>
          <mesh geometry={lilacGlassArc.endCap} position={lilacGlassArc.endPos}>
            <meshPhysicalMaterial
              color="#EFEAF6"
              transmission={0.9}
              thickness={0.8}
              ior={1.48}
              roughness={0.07}
              attenuationColor="#9D779B"
              attenuationDistance={1.75}
              clearcoat={1}
            />
          </mesh>
        </group>

        {/* 4. Foreground Heavenly Blue Refractive Glass Curl */}
        <group ref={foregroundCurlRef}>
          <mesh geometry={blueGlassCurl.tubeGeo} castShadow>
            <meshPhysicalMaterial
              color="#EAF0F6"
              transmission={0.92}
              thickness={1.15}
              ior={1.46}
              roughness={0.09}
              attenuationColor="#7B8B9B"
              attenuationDistance={1.9}
              clearcoat={1}
              clearcoatRoughness={0.06}
            />
          </mesh>
          <mesh geometry={blueGlassCurl.startCap} position={blueGlassCurl.startPos}>
            <meshPhysicalMaterial
              color="#EAF0F6"
              transmission={0.92}
              thickness={0.75}
              ior={1.46}
              roughness={0.09}
              attenuationColor="#7B8B9B"
              attenuationDistance={1.9}
              clearcoat={1}
            />
          </mesh>
          <mesh geometry={blueGlassCurl.endCap} position={blueGlassCurl.endPos}>
            <meshPhysicalMaterial
              color="#EAF0F6"
              transmission={0.92}
              thickness={0.75}
              ior={1.46}
              roughness={0.09}
              attenuationColor="#7B8B9B"
              attenuationDistance={1.9}
              clearcoat={1}
            />
          </mesh>
        </group>

        {/* 5. Brushed Lunar Gold Metallic Filigree Rings */}
        <mesh
          ref={goldRingOuterRef}
          position={[-0.12, 0.28, 0.04]}
          rotation={[0.42, -0.35, 0.38]}
          scale={[1.24, 0.88, 1]}
          castShadow
        >
          <torusGeometry args={[1.12, 0.022, 24, 150]} />
          <meshStandardMaterial
            color="#D3C187"
            metalness={0.92}
            roughness={0.19}
            envMapIntensity={1.6}
          />
        </mesh>

        <mesh
          ref={goldRingInnerRef}
          position={[0.36, -0.22, 0.28]}
          rotation={[0.72, 0.4, -0.28]}
          castShadow
        >
          <torusGeometry args={[0.56, 0.015, 20, 110]} />
          <meshStandardMaterial
            color="#D3C187"
            metalness={0.92}
            roughness={0.22}
            envMapIntensity={1.5}
          />
        </mesh>
      </group>

      {/* Soft grounded shadow beneath the floating sculpture */}
      <ContactShadows
        position={[0.15, -1.52, 0]}
        opacity={isDark ? 0.45 : 0.26}
        scale={7.2}
        blur={2.4}
        far={3.6}
        resolution={256}
        color={isDark ? "#05070C" : "#2A3853"}
      />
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

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn("Agami 3D fallback activated:", error.message, info.componentStack);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const StaticSculptureFallback: React.FC<{ theme: "light" | "dark" }> = ({ theme }) => {
  const isDark = theme === "dark";
  return (
    <div className="sculpture-fallback" aria-hidden="true">
      <svg viewBox="0 0 520 460" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="ceramicArchGrad" x1="150" y1="60" x2="360" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isDark ? "#9D95B8" : "#D6D1E6"} />
            <stop offset="100%" stopColor={isDark ? "#6F688A" : "#B8B0CF"} />
          </linearGradient>
          <linearGradient id="lilacGlassGrad" x1="60" y1="320" x2="400" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9D779B" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#EFEAF6" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#7B8B9B" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="pearlRibbonGrad" x1="120" y1="240" x2="420" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5F3E7" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CAC4DB" />
          </linearGradient>
        </defs>
        <ellipse cx="260" cy="405" rx="165" ry="20" fill={isDark ? "#0A0E17" : "#2A3853"} opacity="0.14" />
        <path
          d="M175 375 V185 C175 100 345 100 345 185 V375"
          stroke="url(#ceramicArchGrad)"
          strokeWidth="56"
          strokeLinecap="round"
        />
        <ellipse
          cx="225"
          cy="215"
          rx="115"
          ry="118"
          transform="rotate(-18 225 215)"
          stroke="#D3C187"
          strokeWidth="4.5"
        />
        <path
          d="M95 340 C95 210 215 170 295 215 C365 255 415 210 435 120"
          stroke="url(#pearlRibbonGrad)"
          strokeWidth="36"
          strokeLinecap="round"
        />
        <path
          d="M92 336 C90 220 185 160 275 188 C360 215 390 285 455 245"
          stroke="url(#lilacGlassGrad)"
          strokeWidth="42"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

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
  return (
    <div className="hero-sculpture-stage" aria-hidden="true">
      <WebGLErrorBoundary fallback={<StaticSculptureFallback theme={theme} />}>
        <Suspense fallback={<StaticSculptureFallback theme={theme} />}>
          <Canvas
            shadows="soft"
            dpr={[1, 1.75]}
            frameloop={reducedMotion ? "demand" : "always"}
            camera={{ position: [0.2, 0.15, 5.1], fov: 37 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            style={{ width: "100%", height: "100%", display: "block" }}
          >
            <SculptureRig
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
