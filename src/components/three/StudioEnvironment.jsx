import { Component } from "react";
import { Environment, Lightformer } from "@react-three/drei";

export class WebGLErrorBoundary extends Component {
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

export const StudioLighting = () => (
  <>
    <ambientLight intensity={0.35} />
    <directionalLight
      position={[8, 12, 8]}
      intensity={1.7}
      color="#e0f2fe"
      castShadow
    />
    <pointLight
      position={[-6, -4, 4]}
      intensity={2.6}
      color="#38bdf8"
      distance={22}
    />
    <pointLight
      position={[6, 4, 4]}
      intensity={2.8}
      color="#8b5cf6"
      distance={22}
    />
    {/* Procedural studio reflections (zero external HDR fetch) */}
    <Environment resolution={256}>
      <group rotation={[-Math.PI / 3, 0, 0]}>
        <Lightformer
          form="ring"
          intensity={2.8}
          color="#38bdf8"
          scale={[12, 12, 1]}
          position={[0, 5, -5]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#8b5cf6"
          scale={[10, 4, 1]}
          position={[-6, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#2563eb"
          scale={[10, 4, 1]}
          position={[6, -1, 2]}
          rotation={[0, -Math.PI / 2, 0]}
        />
      </group>
    </Environment>
  </>
);
