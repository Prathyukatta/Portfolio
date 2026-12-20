import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { StudioLighting, WebGLErrorBoundary } from "./StudioEnvironment";

gsap.registerPlugin(ScrollTrigger);

const ZONE_SPACING = 13;

const DeepSpaceParticles = ({ scrollRef }) => {
  const pointsRef = useRef(null);

  const positions = useMemo(() => {
    const count = 650;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = i * 2.399963;
      const radius = 3.2 + ((i * 17) % 100) * 0.085;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = 10 - (i / count) * 98;
      arr[i * 3 + 2] = Math.sin(angle) * radius - 3.5;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.025;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.08 + scrollRef.current * 0.12,
      0.03
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#7dd3fc"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
};

/* Zone 0: Massive Hero Abstract Sculpture */
const HeroStructure = ({ dragOffsetRef, viewportWidth }) => {
  const groupRef = useRef(null);
  const coreRef = useRef(null);
  const cageRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);

  const isWide = viewportWidth > 7.5;
  const baseX = isWide ? 2.55 : 0;
  const baseScale = isWide ? 1.15 : 0.78;

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetRotX = state.pointer.y * 0.25 + dragOffsetRef.current.x;
    const targetRotY = state.pointer.x * 0.42 + dragOffsetRef.current.y;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      0.06
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.06
    );

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.22;
      coreRef.current.rotation.z += delta * 0.1;
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.16;
      cageRef.current.rotation.x += delta * 0.08;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.34;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.26;
  });

  return (
    <group ref={groupRef} position={[baseX, 0.15, 0]} scale={baseScale}>
      <Float speed={1.7} rotationIntensity={0.3} floatIntensity={0.6}>
        {/* Liquid-metal inner core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.22, 4]} />
          <MeshDistortMaterial
            color="#111827"
            emissive="#1d4ed8"
            emissiveIntensity={0.42}
            metalness={0.92}
            roughness={0.12}
            distort={0.28}
            speed={2.1}
          />
        </mesh>

        {/* Refractive outer holographic glass shell */}
        <mesh scale={1.45}>
          <icosahedronGeometry args={[1, 2]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            metalness={0.1}
            roughness={0.05}
            transmission={0.78}
            thickness={1.1}
            ior={1.45}
            transparent
            opacity={0.45}
            clearcoat={1}
          />
        </mesh>

        {/* Geodesic wireframe lattice */}
        <mesh ref={cageRef} scale={1.72}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#38bdf8"
            emissiveIntensity={0.5}
            wireframe
            transparent
            opacity={0.36}
          />
        </mesh>

        {/* Electric Blue Orbital Ring */}
        <group ref={ring1Ref} rotation={[Math.PI / 3, 0.4, 0]}>
          <mesh>
            <torusGeometry args={[2.22, 0.025, 16, 120]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={0.95}
              metalness={0.88}
              roughness={0.14}
            />
          </mesh>
          <mesh position={[2.22, 0, 0]}>
            <sphereGeometry args={[0.1, 20, 20]} />
            <meshStandardMaterial
              color="#bae6fd"
              emissive="#38bdf8"
              emissiveIntensity={1.8}
            />
          </mesh>
        </group>

        {/* Violet Orbital Ring */}
        <group ref={ring2Ref} rotation={[-Math.PI / 3.4, -0.5, 0.4]}>
          <mesh>
            <torusGeometry args={[2.58, 0.02, 16, 120]} />
            <meshStandardMaterial
              color="#a855f7"
              emissive="#8b5cf6"
              emissiveIntensity={0.9}
              metalness={0.88}
              roughness={0.16}
            />
          </mesh>
          <mesh position={[-2.58, 0, 0]}>
            <sphereGeometry args={[0.09, 20, 20]} />
            <meshStandardMaterial
              color="#e9d5ff"
              emissive="#a855f7"
              emissiveIntensity={1.8}
            />
          </mesh>
        </group>
      </Float>

      {/* Satellites */}
      <Float speed={2.2} rotationIntensity={1.3} floatIntensity={1.1}>
        <mesh position={[-2.7, 1.55, -0.7]}>
          <octahedronGeometry args={[0.26, 0]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            metalness={0.8}
            roughness={0.12}
            clearcoat={1}
          />
        </mesh>
      </Float>
      <Float speed={1.9} rotationIntensity={1.1} floatIntensity={0.9}>
        <mesh position={[2.75, -1.25, -0.4]}>
          <torusKnotGeometry args={[0.22, 0.07, 80, 16]} />
          <meshPhysicalMaterial
            color="#8b5cf6"
            metalness={0.85}
            roughness={0.15}
            clearcoat={1}
          />
        </mesh>
      </Float>
      <Float speed={2.4} rotationIntensity={1.4} floatIntensity={1.2}>
        <mesh position={[2.35, 1.75, -1.2]}>
          <boxGeometry args={[0.28, 0.28, 0.28]} />
          <meshPhysicalMaterial
            color="#60a5fa"
            metalness={0.78}
            roughness={0.16}
            clearcoat={1}
          />
        </mesh>
      </Float>
      <Float speed={1.7} rotationIntensity={0.9} floatIntensity={0.8}>
        <mesh position={[-2.35, -1.55, -0.9]}>
          <dodecahedronGeometry args={[0.22, 0]} />
          <meshPhysicalMaterial
            color="#a78bfa"
            metalness={0.8}
            roughness={0.16}
            clearcoat={1}
          />
        </mesh>
      </Float>
    </group>
  );
};

/* Zone 1: About Glass Monoliths */
const AboutZone = () => {
  const groupRef = useRef(null);
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.08;
  });

  return (
    <group ref={groupRef} position={[0, -ZONE_SPACING * 1, -2.5]}>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.7}>
        <mesh position={[-4.5, 0.8, 0]} rotation={[0.2, 0.5, 0.1]}>
          <boxGeometry args={[1.4, 2.4, 0.35]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            metalness={0.2}
            roughness={0.08}
            transmission={0.75}
            thickness={1}
            transparent
            opacity={0.45}
            clearcoat={1}
          />
        </mesh>
      </Float>
      <Float speed={1.6} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh position={[4.5, -0.4, -0.5]} rotation={[-0.2, -0.4, 0.15]}>
          <octahedronGeometry args={[1.25, 0]} />
          <meshPhysicalMaterial
            color="#8b5cf6"
            metalness={0.85}
            roughness={0.15}
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>
      </Float>
    </group>
  );
};

/* Zone 2: Skills Orbital Constellation */
const SkillsZone = () => {
  const ringRef = useRef(null);
  useFrame((_, delta) => {
    if (ringRef.current) ringRef.current.rotation.z += delta * 0.15;
  });

  return (
    <group position={[0, -ZONE_SPACING * 2, -3.5]}>
      <group ref={ringRef} rotation={[Math.PI / 3.5, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[4.8, 0.03, 16, 120]} />
          <meshStandardMaterial
            color="#2563eb"
            emissive="#38bdf8"
            emissiveIntensity={0.6}
            transparent
            opacity={0.45}
          />
        </mesh>
      </group>
      {[-4.8, 4.8].map((x, idx) => (
        <Float key={x} speed={1.8} rotationIntensity={1} floatIntensity={0.9}>
          <mesh position={[x, idx === 0 ? 1.1 : -1.1, 0]}>
            <boxGeometry args={[0.75, 0.75, 0.75]} />
            <meshPhysicalMaterial
              color={idx === 0 ? "#38bdf8" : "#a855f7"}
              metalness={0.88}
              roughness={0.14}
              clearcoat={1}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

/* Zone 3: Experience 3D Helix Data Spine */
const ExperienceZone = () => {
  const spineRef = useRef(null);
  useFrame((_, delta) => {
    if (spineRef.current) spineRef.current.rotation.y += delta * 0.14;
  });

  const nodes = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const angle = i * 0.7;
        return {
          y: (i - 5.5) * 0.72,
          x: Math.cos(angle) * 1.4,
          z: Math.sin(angle) * 1.4,
          isViolet: i % 2 === 0,
        };
      }),
    []
  );

  return (
    <group ref={spineRef} position={[-4.6, -ZONE_SPACING * 3, -2]}>
      {nodes.map((node, i) => (
        <mesh key={i} position={[node.x, node.y, node.z]}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial
            color={node.isViolet ? "#a855f7" : "#38bdf8"}
            emissive={node.isViolet ? "#8b5cf6" : "#38bdf8"}
            emissiveIntensity={1.1}
          />
        </mesh>
      ))}
    </group>
  );
};

/* Zone 4: Projects Perspective Grid Monoliths */
const ProjectsZone = () => {
  const ref = useRef(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.09;
  });

  return (
    <group ref={ref} position={[0, -ZONE_SPACING * 4, -4]}>
      <Float speed={1.5} rotationIntensity={0.6} floatIntensity={0.8}>
        <mesh position={[-5, 0.5, 0]}>
          <torusKnotGeometry args={[0.9, 0.22, 100, 18]} />
          <meshPhysicalMaterial
            color="#1d4ed8"
            emissive="#38bdf8"
            emissiveIntensity={0.25}
            metalness={0.9}
            roughness={0.14}
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
      </Float>
      <Float speed={1.7} rotationIntensity={0.7} floatIntensity={0.8}>
        <mesh position={[5, -0.6, 0]}>
          <icosahedronGeometry args={[1.1, 1]} />
          <meshPhysicalMaterial
            color="#7c3aed"
            metalness={0.85}
            roughness={0.18}
            wireframe
            transparent
            opacity={0.38}
          />
        </mesh>
      </Float>
    </group>
  );
};

/* Zone 5 & 6: Education Crystals & Contact Orbital Portal */
const PortalZones = () => {
  const portalRef = useRef(null);
  useFrame((_, delta) => {
    if (!portalRef.current) return;
    portalRef.current.rotation.z += delta * 0.18;
    portalRef.current.rotation.y += delta * 0.12;
  });

  return (
    <>
      <group position={[4.5, -ZONE_SPACING * 5, -2.5]}>
        <Float speed={1.6} rotationIntensity={0.9} floatIntensity={0.8}>
          <mesh>
            <octahedronGeometry args={[1.35, 0]} />
            <meshPhysicalMaterial
              color="#38bdf8"
              metalness={0.3}
              roughness={0.08}
              transmission={0.7}
              thickness={1.2}
              transparent
              opacity={0.5}
              clearcoat={1}
            />
          </mesh>
        </Float>
      </group>

      <group ref={portalRef} position={[0, -ZONE_SPACING * 6, -3.5]}>
        <mesh rotation={[Math.PI / 4, 0.2, 0]}>
          <torusGeometry args={[3.1, 0.045, 20, 140]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={0.85}
            metalness={0.9}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 3, 0.5, 0.3]}>
          <torusGeometry args={[3.65, 0.035, 20, 140]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#8b5cf6"
            emissiveIntensity={0.85}
            metalness={0.9}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.95, 32, 32]} />
          <MeshDistortMaterial
            color="#0f172a"
            emissive="#4f46e5"
            emissiveIntensity={0.45}
            metalness={0.9}
            roughness={0.12}
            distort={0.25}
            speed={2}
          />
        </mesh>
      </group>
    </>
  );
};

const CameraRigAndScene = ({ scrollRef, dragOffsetRef }) => {
  const { camera, viewport } = useThree();
  const smoothScroll = useRef(0);

  useFrame((state, delta) => {
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollRef.current,
      Math.min(1, delta * 5)
    );

    const progress = smoothScroll.current;
    const targetY = -progress * ZONE_SPACING * 6;
    const parallaxX = state.pointer.x * 0.45;
    const parallaxY = state.pointer.y * 0.3;
    const waveX = Math.sin(progress * Math.PI * 2) * 0.45;

    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      parallaxX + waveX,
      0.06
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      targetY + parallaxY,
      0.08
    );
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      7.2 - Math.sin(progress * Math.PI) * 0.6,
      0.05
    );
    camera.lookAt(waveX * 0.25, targetY, -1.5);
  });

  return (
    <>
      <fog attach="fog" args={["#03050c", 6, 26]} />
      <StudioLighting />
      <HeroStructure
        dragOffsetRef={dragOffsetRef}
        viewportWidth={viewport.width}
      />
      <AboutZone />
      <SkillsZone />
      <ExperienceZone />
      <ProjectsZone />
      <PortalZones />
      <DeepSpaceParticles scrollRef={scrollRef} />
      <Sparkles
        count={90}
        scale={[14, 90, 10]}
        position={[0, -35, -2]}
        size={2}
        speed={0.35}
        color="#93c5fd"
        opacity={0.5}
      />
    </>
  );
};

export const WorldCanvas = ({ dragOffsetRef }) => {
  const scrollRef = useRef(0);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        scrollRef.current = self.progress;
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <WebGLErrorBoundary
      fallback={
        <div className="fixed inset-0 z-0 bg-gradient-to-br from-[#03050c] via-[#060d24] to-[#110826]" />
      }
    >
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none select-none"
      >
        <Canvas
          eventSource={typeof document !== "undefined" ? document.body : undefined}
          eventPrefix="client"
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 7.2], fov: 44, near: 0.1, far: 60 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>
            <CameraRigAndScene
              scrollRef={scrollRef}
              dragOffsetRef={dragOffsetRef}
            />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
