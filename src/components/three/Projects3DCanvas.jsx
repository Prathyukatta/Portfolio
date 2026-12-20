import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, RoundedBox } from "@react-three/drei";
import { StudioLighting, WebGLErrorBoundary } from "./StudioEnvironment";

/* Model 1: Teraband FinTech Vault & Ledger Bars */
const BillingModel = () => {
  const groupRef = useRef(null);
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.35;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.5}>
        <RoundedBox args={[1.5, 1.9, 1.5]} radius={0.18} smoothness={4}>
          <meshPhysicalMaterial
            color="#0f172a"
            emissive="#1d4ed8"
            emissiveIntensity={0.35}
            metalness={0.9}
            roughness={0.14}
            clearcoat={1}
          />
        </RoundedBox>
        {/* Holographic Vault Rings */}
        <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[1.55, 0.045, 16, 100]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={1}
            metalness={0.85}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2.4, -0.3, 0]}>
          <torusGeometry args={[1.85, 0.03, 16, 100]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#8b5cf6"
            emissiveIntensity={0.9}
            metalness={0.85}
          />
        </mesh>
        {/* Data Pillars */}
        {[
          [-1.3, -0.4, 0.8, 0.9, "#38bdf8"],
          [1.3, -0.2, -0.8, 1.3, "#8b5cf6"],
          [1.2, -0.5, 0.9, 0.7, "#60a5fa"],
        ].map(([x, y, z, h, color], i) => (
          <mesh key={i} position={[x, y, z]}>
            <boxGeometry args={[0.26, h, 0.26]} />
            <meshPhysicalMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.45}
              metalness={0.8}
              roughness={0.15}
            />
          </mesh>
        ))}
      </Float>
    </group>
  );
};

/* Model 2: HEPI TV Floating Widescreen Launcher Display */
const LauncherModel = () => {
  const groupRef = useRef(null);
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.28;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.55}>
        {/* Widescreen TV Frame */}
        <RoundedBox args={[2.8, 1.65, 0.14]} radius={0.08} smoothness={4}>
          <meshPhysicalMaterial
            color="#0f172a"
            metalness={0.9}
            roughness={0.15}
            clearcoat={1}
          />
        </RoundedBox>
        {/* Holographic Screen Plane */}
        <mesh position={[0, 0, 0.08]}>
          <planeGeometry args={[2.55, 1.4]} />
          <meshStandardMaterial
            color="#1e3a8a"
            emissive="#3b82f6"
            emissiveIntensity={0.65}
            metalness={0.4}
            roughness={0.2}
          />
        </mesh>
        {/* Floating UI Tiles in front of Screen */}
        {[-0.75, 0, 0.75].map((x, idx) => (
          <RoundedBox
            key={x}
            position={[x, 0, 0.22]}
            args={[0.58, 0.78, 0.06]}
            radius={0.04}
          >
            <meshPhysicalMaterial
              color={idx === 1 ? "#8b5cf6" : "#38bdf8"}
              emissive={idx === 1 ? "#7c3aed" : "#0284c7"}
              emissiveIntensity={0.55}
              metalness={0.6}
              roughness={0.18}
            />
          </RoundedBox>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.08, 0]}>
          <torusGeometry args={[1.5, 0.03, 14, 90]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#8b5cf6"
            emissiveIntensity={0.9}
          />
        </mesh>
      </Float>
    </group>
  );
};

/* Model 3: IPTV 3 Interlocked Smart TV OS Cubes (APK / IPK / WGT) */
const PackagingModel = () => {
  const groupRef = useRef(null);
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.34;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.9} rotationIntensity={0.35} floatIntensity={0.6}>
        {[
          { pos: [-1.15, 0.35, 0.2], color: "#34d399" },
          { pos: [0, -0.25, -0.25], color: "#38bdf8" },
          { pos: [1.15, 0.35, 0.2], color: "#a855f7" },
        ].map((cube, i) => (
          <RoundedBox
            key={i}
            position={cube.pos}
            rotation={[0.4 * i, 0.6 * i, 0.2]}
            args={[0.92, 0.92, 0.92]}
            radius={0.12}
            smoothness={4}
          >
            <meshPhysicalMaterial
              color="#0f172a"
              emissive={cube.color}
              emissiveIntensity={0.48}
              metalness={0.88}
              roughness={0.14}
              clearcoat={1}
            />
          </RoundedBox>
        ))}
        <mesh rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.0, 0.025, 16, 100]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={0.9}
          />
        </mesh>
      </Float>
    </group>
  );
};

/* Model 4: SMS CRM & DRM Synchronized Core & Satellites */
const CrmModel = () => {
  const groupRef = useRef(null);
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.38;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.55}>
        <mesh>
          <icosahedronGeometry args={[0.95, 1]} />
          <meshPhysicalMaterial
            color="#1e1b4b"
            emissive="#6366f1"
            emissiveIntensity={0.5}
            metalness={0.88}
            roughness={0.14}
            clearcoat={1}
          />
        </mesh>
        <mesh scale={1.45}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={0.6}
            wireframe
            transparent
            opacity={0.45}
          />
        </mesh>
        {[0, 1, 2, 3].map((i) => {
          const angle = (i * Math.PI) / 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.75, Math.sin(angle) * 0.45, Math.sin(angle) * 1.75]}
            >
              <octahedronGeometry args={[0.25, 0]} />
              <meshPhysicalMaterial
                color={i % 2 === 0 ? "#38bdf8" : "#a855f7"}
                emissive={i % 2 === 0 ? "#38bdf8" : "#a855f7"}
                emissiveIntensity={0.9}
                metalness={0.85}
              />
            </mesh>
          );
        })}
      </Float>
    </group>
  );
};

export const Projects3DCanvas = ({ previewType }) => {
  return (
    <WebGLErrorBoundary fallback={null}>
      <div className="w-full h-[320px] sm:h-[380px] lg:h-[430px] rounded-3xl glass-panel border border-white/10 relative overflow-hidden">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.35, 5.2], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <StudioLighting />
            {previewType === "billing" && <BillingModel />}
            {previewType === "launcher" && <LauncherModel />}
            {previewType === "packaging" && <PackagingModel />}
            {previewType === "crm" && <CrmModel />}
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.8}
            />
          </Suspense>
        </Canvas>

        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-950/75 border border-white/10 text-[11px] font-mono-code text-slate-300">
          Interactive 3D Architecture Model · Drag to inspect
        </div>
      </div>
    </WebGLErrorBoundary>
  );
};
