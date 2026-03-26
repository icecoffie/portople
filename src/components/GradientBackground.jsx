import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  varying vec2 vUv;

  vec3 palette(float t) {
    vec3 a = vec3(0.15, 0.1, 0.25);
    vec3 b = vec3(0.3, 0.2, 0.4);
    vec3 c = vec3(0.6, 0.4, 1.0);
    vec3 d = vec3(0.55, 0.35, 0.85);
    return a + b * cos(6.28318 * (c * t + d));
  }

  void main() {
    vec2 uv = vUv;
    float n = sin(uv.x * 3.0 + uTime * 0.3) * cos(uv.y * 2.5 + uTime * 0.2);
    n += sin(uv.x * 1.5 - uTime * 0.15) * 0.5;
    n += cos(uv.y * 4.0 + uTime * 0.25) * 0.3;
    
    vec3 color = palette(n * 0.5 + 0.5);
    color = mix(color, vec3(0.08, 0.06, 0.14), 0.55);
    
    gl_FragColor = vec4(color, 0.6);
  }
`;

const GradientMesh = () => {
  const meshRef = useRef();
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
  }), []);

  useFrame((_, delta) => {
    uniforms.uTime.value += delta;
  });

  return (
    <mesh ref={meshRef} scale={[5, 5, 1]}>
      <planeGeometry args={[2, 2, 1, 1]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
};

const GradientBackground = () => {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 1] }}
        style={{ width: "100%", height: "100%" }}
        gl={{ alpha: true, antialias: false }}
      >
        <GradientMesh />
      </Canvas>
    </div>
  );
};

export default GradientBackground;
