import { Component, Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

const MinimalOrb = () => {
  const outerRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (outerRef.current) {
      outerRef.current.rotation.y += dt * 0.22;
      outerRef.current.rotation.x += dt * 0.06;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= dt * 0.14;
    }
  });

  return (
    <group>
      <group ref={outerRef}>
        <mesh>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshPhysicalMaterial
            color="#0f172a"
            emissive="#1e3a8a"
            emissiveIntensity={0.28}
            metalness={0.88}
            roughness={0.18}
            clearcoat={1}
          />
        </mesh>
        <mesh scale={1.26}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#60a5fa"
            wireframe
            transparent
            opacity={0.25}
          />
        </mesh>
      </group>

      <mesh ref={ringRef} rotation={[Math.PI / 2.7, 0.35, 0]}>
        <torusGeometry args={[1.62, 0.016, 16, 96]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={0.5}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
};

export const Hero3DAccent = () => {
  return (
    <WebGLErrorBoundary fallback={null}>
      <div className="w-full h-44 sm:h-48 relative select-none">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 4.3], fov: 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.4} />
            <directionalLight position={[4, 5, 4]} intensity={1.4} color="#e0f2fe" />
            <pointLight position={[-3, -2, 3]} intensity={1.8} color="#3b82f6" distance={10} />
            <Environment resolution={128}>
              <Lightformer
                form="ring"
                intensity={2.2}
                color="#60a5fa"
                scale={[8, 8, 1]}
                position={[0, 4, -4]}
              />
              <Lightformer
                form="rect"
                intensity={1.6}
                color="#3b82f6"
                scale={[6, 2, 1]}
                position={[-4, 1, 2]}
                rotation={[0, Math.PI / 2, 0]}
              />
            </Environment>
            <MinimalOrb />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableDamping
              dampingFactor={0.08}
            />
          </Suspense>
        </Canvas>
        <span className="pointer-events-none absolute bottom-2 right-3 font-mono-code text-[10px] text-slate-500">
          3D · drag
        </span>
      </div>
    </WebGLErrorBoundary>
  );
};
