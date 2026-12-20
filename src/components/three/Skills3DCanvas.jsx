import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { StudioLighting, WebGLErrorBoundary } from "./StudioEnvironment";

const nodeShapes = [
  { shape: "cube", color: "#38bdf8", shortLabel: "Languages & DBs" },
  { shape: "sphere", color: "#a855f7", shortLabel: "Frontend" },
  { shape: "octa", color: "#60a5fa", shortLabel: "Backend & APIs" },
  { shape: "knot", color: "#818cf8", shortLabel: "Payments & APIs" },
  { shape: "cube", color: "#22d3ee", shortLabel: "Billing & Logic" },
  { shape: "sphere", color: "#c084fc", shortLabel: "Smart TV, DevOps & AI" },
];

const SkillNode = ({
  category,
  config,
  position,
  scaleFactor,
  isSelected,
  isHovered,
  onHover,
  onSelect,
}) => {
  const objectRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (!objectRef.current) return;
    const mult = isSelected ? 1.2 : isHovered ? 1.12 : 1;
    const target = scaleFactor * mult;
    objectRef.current.scale.lerp(new THREE.Vector3(target, target, target), 0.12);

    const speed = isHovered || isSelected ? 1.15 : 0.35;
    objectRef.current.rotation.y += delta * speed;
    objectRef.current.rotation.x += delta * (speed * 0.4);

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (isSelected ? 0.9 : 0.28);
    }
  });

  const materialProps = {
    color: isSelected || isHovered ? config.color : "#1e293b",
    emissive: config.color,
    emissiveIntensity: isSelected ? 0.65 : isHovered ? 0.45 : 0.2,
    metalness: 0.88,
    roughness: 0.14,
    clearcoat: 1,
  };

  const pointerHandlers = {
    onPointerOver: (e) => {
      e.stopPropagation();
      document.body.style.cursor = "pointer";
      onHover(category.title);
    },
    onPointerOut: () => {
      document.body.style.cursor = "auto";
      onHover(null);
    },
    onClick: (e) => {
      e.stopPropagation();
      onSelect(category.title);
    },
  };

  return (
    <group position={position}>
      <Float speed={1.7} rotationIntensity={0.2} floatIntensity={0.35}>
        <group ref={objectRef}>
          {config.shape === "cube" && (
            <RoundedBox
              args={[0.92, 0.92, 0.92]}
              radius={0.14}
              smoothness={4}
              {...pointerHandlers}
            >
              <meshPhysicalMaterial {...materialProps} />
            </RoundedBox>
          )}

          {config.shape === "sphere" && (
            <mesh {...pointerHandlers}>
              <sphereGeometry args={[0.56, 32, 32]} />
              <meshPhysicalMaterial {...materialProps} />
            </mesh>
          )}

          {config.shape === "octa" && (
            <mesh {...pointerHandlers}>
              <octahedronGeometry args={[0.66, 0]} />
              <meshPhysicalMaterial {...materialProps} />
            </mesh>
          )}

          {config.shape === "knot" && (
            <mesh {...pointerHandlers}>
              <torusKnotGeometry args={[0.42, 0.13, 90, 18]} />
              <meshPhysicalMaterial {...materialProps} />
            </mesh>
          )}
        </group>

        {/* Orbital Halo */}
        <mesh
          ref={ringRef}
          scale={scaleFactor}
          rotation={[Math.PI / 2.3, 0.2, 0]}
        >
          <torusGeometry args={[0.84, 0.018, 12, 72]} />
          <meshStandardMaterial
            color={config.color}
            emissive={config.color}
            emissiveIntensity={isSelected ? 1.4 : isHovered ? 0.9 : 0.25}
            transparent
            opacity={isSelected || isHovered ? 0.95 : 0.35}
          />
        </mesh>

        {/* Fixed-pixel crisp pill positioned cleanly below each object */}
        <Html
          position={[0, -0.95 * scaleFactor, 0]}
          center
          style={{ pointerEvents: "none" }}
        >
          <button
            type="button"
            style={{ pointerEvents: "auto" }}
            onClick={() => onSelect(category.title)}
            className={`whitespace-nowrap px-3 py-1 rounded-full text-[11px] font-mono-code font-semibold border transition-all cursor-pointer ${
              isSelected
                ? "bg-blue-600/95 text-white border-sky-300 shadow-lg shadow-blue-500/35"
                : isHovered
                  ? "bg-slate-900/95 text-sky-300 border-sky-400/60"
                  : "bg-slate-950/85 text-slate-200 border-white/15 hover:border-sky-400/45"
            }`}
          >
            {category.title}
          </button>
        </Html>
      </Float>
    </group>
  );
};

const SkillsScene = ({ categories, selectedTitle, hoveredTitle, onHover, onSelect }) => {
  const { viewport } = useThree();
  const isCompact = viewport.width < 8.5;

  // Responsive grid: 2 columns x 3 rows on mobile/tablet, 3 columns x 2 rows on desktop
  const cols = isCompact ? 2 : 3;
  const rows = Math.ceil(categories.length / cols);
  const xStep = isCompact ? viewport.width * 0.24 : Math.min(3.9, viewport.width * 0.28);
  const yStep = isCompact ? 2.05 : 2.35;
  const scaleFactor = isCompact ? 0.78 : 0.95;

  return (
    <>
      <StudioLighting />
      {categories.map((cat, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = (col - (cols - 1) / 2) * xStep;
        const y = ((rows - 1) / 2 - row) * yStep + 0.12;

        return (
          <SkillNode
            key={cat.title}
            category={cat}
            config={nodeShapes[idx % nodeShapes.length]}
            position={[x, y, 0]}
            scaleFactor={scaleFactor}
            isSelected={selectedTitle === cat.title}
            isHovered={hoveredTitle === cat.title}
            onHover={onHover}
            onSelect={onSelect}
          />
        );
      })}
    </>
  );
};

export const Skills3DCanvas = ({
  categories,
  selectedTitle,
  onSelectCategory,
}) => {
  const [hoveredTitle, setHoveredTitle] = useState(null);

  return (
    <WebGLErrorBoundary fallback={null}>
      <div className="w-full h-[460px] sm:h-[420px] lg:h-[440px] rounded-3xl glass-panel border border-white/15 relative overflow-hidden">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 7.6], fov: 44 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <SkillsScene
              categories={categories}
              selectedTitle={selectedTitle}
              hoveredTitle={hoveredTitle}
              onHover={setHoveredTitle}
              onSelect={onSelectCategory}
            />
          </Suspense>
        </Canvas>

        <div className="pointer-events-none absolute top-4 left-5 flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/80 border border-white/10 text-[11px] font-mono-code text-sky-300">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
          {hoveredTitle
            ? `Inspecting: ${hoveredTitle}`
            : selectedTitle !== "All"
              ? `Filtered: ${selectedTitle}`
              : "Hover or click any 3D object to filter stack"}
        </div>
      </div>
    </WebGLErrorBoundary>
  );
};
