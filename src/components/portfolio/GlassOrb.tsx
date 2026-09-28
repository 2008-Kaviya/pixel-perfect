import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

// Shared normalized pointer (-1..1), updated from window events.
const pointer = { x: 0, y: 0, active: false, last: 0 };

function Orb() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);
  const cur = useRef({ x: 0, y: 0 });

  useFrame((state, raw) => {
    const dt = Math.min(raw, 0.05);
    const t = state.clock.elapsedTime;
    // settle back to rest when the cursor has been idle for a while
    const idle = performance.now() - pointer.last > 2500;
    const tx = pointer.active && !idle ? pointer.x : 0;
    const ty = pointer.active && !idle ? pointer.y : 0;
    const k = 1 - Math.exp(-2.2 * dt);
    cur.current.x += (tx - cur.current.x) * k;
    cur.current.y += (ty - cur.current.y) * k;
    const { x, y } = cur.current;
    const g = group.current;
    if (g) {
      g.position.x = x * 0.45;
      g.position.y = y * 0.3 + Math.sin(t * 0.8) * 0.08;
      g.rotation.y = t * 0.15 + x * 0.6;
      g.rotation.x = 0.35 - y * 0.45 + Math.sin(t * 0.5) * 0.05;
      g.rotation.z = -x * 0.15;
      const s = 1 + Math.sin(t * 1.1) * 0.012;
      g.scale.setScalar(s);
    }
    if (inner.current) inner.current.rotation.y = -t * 0.3;
    if (light.current) light.current.position.set(x * 3, y * 2 + 1.5, 3);
  });

  return (
    <>
      <pointLight ref={light} intensity={8} color="#fff4e6" />
      <group ref={group}>
        <mesh>
          <torusGeometry args={[0.95, 0.42, 64, 128]} />
          <MeshTransmissionMaterial
            samples={4}
            resolution={256}
            thickness={0.6}
            roughness={0.12}
            transmission={1}
            ior={1.35}
            chromaticAberration={0.03}
            anisotropy={0.2}
            distortion={0.15}
            distortionScale={0.3}
            temporalDistortion={0.05}
            color="#f3ece1"
            attenuationColor="#e6d9c6"
            attenuationDistance={1.6}
            backside
          />
        </mesh>
        <mesh ref={inner}>
          <icosahedronGeometry args={[0.32, 6]} />
          <meshStandardMaterial color="#d9cdbb" roughness={0.35} metalness={0.15} />
        </mesh>
      </group>
      <ContactShadows position={[0, -1.55, 0]} opacity={0.28} scale={5} blur={2.8} far={3} color="#6b5d4a" />
    </>
  );
}

export default function GlassOrb() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
      pointer.active = true;
      pointer.last = performance.now();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5], fov: 40 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} color="#fffaf0" />
      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 5, 2]} scale={[10, 10, 1]} color="#fffaf2" />
        <Lightformer intensity={1} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 1, 1]} color="#efe4d4" />
        <Lightformer intensity={1.2} position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[20, 2, 1]} color="#ffffff" />
      </Environment>
      <Orb />
    </Canvas>
  );
}
