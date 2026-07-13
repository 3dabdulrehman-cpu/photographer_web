"use client";

import { useRef, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Environment, ContactShadows, Float } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function CameraModel() {
  const { scene } = useGLTF("/camera.glb");
  const modelRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useEffect(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) {
          const mat = child.material as THREE.MeshStandardMaterial;
          if (mat.metalness !== undefined) {
            mat.metalness = Math.min(mat.metalness * 1.2, 1);
          }
          if (mat.roughness !== undefined) {
            mat.roughness = Math.max(mat.roughness * 0.8, 0.1);
          }
        }
      }
    });
  }, [scene]);

  useEffect(() => {
    if (!modelRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
        markers: false,
      },
    });

    tl.to(modelRef.current.position, { y: -2, duration: 1 }, 0);
    tl.to(modelRef.current.rotation, { y: Math.PI * 0.3, duration: 1 }, 0);

    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
        markers: false,
      },
    });

    tl2.to(modelRef.current.position, { y: -3.5, x: 2, duration: 1 }, 0);
    tl2.to(modelRef.current.rotation, { y: Math.PI * 0.6, x: 0.2, duration: 1 }, 0);
    tl2.to(modelRef.current.scale, { x: 0.6, y: 0.6, z: 0.6, duration: 1 }, 0);

    const tl3 = gsap.timeline({
      scrollTrigger: {
        trigger: "#services",
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
        markers: false,
      },
    });

    tl3.to(modelRef.current.position, { y: -5, x: -2.5, z: 1, duration: 1 }, 0);
    tl3.to(modelRef.current.rotation, { y: Math.PI * 0.9, x: -0.1, duration: 1 }, 0);
    tl3.to(modelRef.current.scale, { x: 0.4, y: 0.4, z: 0.4, duration: 1 }, 0);

    const tl4 = gsap.timeline({
      scrollTrigger: {
        trigger: "#portfolio",
        start: "top bottom",
        end: "center center",
        scrub: 1.5,
        markers: false,
      },
    });

    tl4.to(modelRef.current.position, { y: -6, x: 3, z: -1, duration: 1 }, 0);
    tl4.to(modelRef.current.rotation, { y: Math.PI * 1.3, duration: 1 }, 0);
    tl4.to(modelRef.current.scale, { x: 0.3, y: 0.3, z: 0.3, duration: 1 }, 0);

    const tl5 = gsap.timeline({
      scrollTrigger: {
        trigger: "#contact",
        start: "top bottom",
        end: "center center",
        scrub: 1.5,
        markers: false,
      },
    });

    tl5.to(modelRef.current.position, { y: -7, x: 0, z: 2, duration: 1 }, 0);
    tl5.to(modelRef.current.rotation, { y: Math.PI * 2, x: 0.3, duration: 1 }, 0);
    tl5.to(modelRef.current.scale, { x: 0.5, y: 0.5, z: 0.5, duration: 1 }, 0);

    return () => {
      tl.scrollTrigger?.kill();
      tl2.scrollTrigger?.kill();
      tl3.scrollTrigger?.kill();
      tl4.scrollTrigger?.kill();
      tl5.scrollTrigger?.kill();
    };
  }, []);

  useFrame((state) => {
    if (modelRef.current) {
      modelRef.current.rotation.y += 0.002;
      modelRef.current.position.y += Math.sin(state.clock.elapsedTime * 0.5) * 0.001;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <primitive
        ref={modelRef}
        object={scene}
        scale={10}
        position={[0, 0, 0]}
      />
    </Float>
  );
}

function SceneContent() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 0.5, 5);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight position={[-3, 3, -3]} intensity={0.5} color="#c9a96e" />
      <spotLight
        position={[0, 8, 0]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        color="#ffffff"
        castShadow
      />
      <pointLight position={[3, -2, 2]} intensity={0.4} color="#dfc090" />
      <pointLight position={[-3, -2, -2]} intensity={0.3} color="#a8874e" />
      <CameraModel />
      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.4}
        scale={10}
        blur={2.5}
        far={4}
        color="#000000"
      />
      <Environment preset="studio" />
    </>
  );
}

export default function Scene3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        camera={{ fov: 35, near: 0.1, far: 100 }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
