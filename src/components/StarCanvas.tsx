import React, { Suspense, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Reusable circular sprite texture for round stars
let CIRCLE_TEX: THREE.Texture | null = null;
const getCircleTexture = (): THREE.Texture => {
  if (CIRCLE_TEX) return CIRCLE_TEX;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.6, "rgba(255,255,255,0.9)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  CIRCLE_TEX = tex;
  return tex;
};

interface StarCanvasProps {
  onAnimationComplete?: () => void;
}

interface GalaxyData {
  positions: Float32Array;
  colors: Float32Array;
  sizes: Float32Array;
}

interface CoreData {
  positions: Float32Array;
  colors: Float32Array;
}

interface ComponentProps {
  progress: number;
}

interface CameraAnimationProps extends ComponentProps {
  setProgress: (progress: number) => void;
  onAnimationComplete?: () => void;
}

// Generate random points in a sphere for distant stars
const generateSphere = (count: number, radius: number): Float32Array => {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = Math.random() * radius;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  return positions;
};

// Generate galaxy spiral with color palette inspired by the screenshot (amber core, purple-magenta halo)
const generateGalaxySpiral = (count: number): GalaxyData => {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  const coreRadius = 0.8;
  const diskRadius = 4;
  const armCount = 4;
  const armSeparation = (Math.PI * 2) / armCount;

  for (let i = 0; i < count; i++) {
    let x: number, y: number, z: number;
    const rand = Math.random();

    if (rand < 0.4) {
      // Dense galactic bulge
      const r = Math.random() * coreRadius;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.3;

      x = r * Math.cos(theta);
      y = r * Math.sin(phi) * 0.3;
      z = r * Math.sin(theta);

      // Amber/gold hot core tones
      const coreStarType = Math.random();
      const set = (r: number, g: number, b: number) => {
        colors[i * 3] = r;
        colors[i * 3 + 1] = g;
        colors[i * 3 + 2] = b;
      };

      if (coreStarType < 0.2) {
        // Bright white-hot with slight amber
        set(1.0, 0.95 + Math.random() * 0.05, 0.8 + Math.random() * 0.15);
        sizes[i] = 0.03 + Math.random() * 0.04;
      } else if (coreStarType < 0.6) {
        // Golden yellow
        set(1.0, 0.85 + Math.random() * 0.1, 0.45 + Math.random() * 0.2);
        sizes[i] = 0.022 + Math.random() * 0.03;
      } else {
        // Warm orange
        set(1.0, 0.6 + Math.random() * 0.2, 0.25 + Math.random() * 0.15);
        sizes[i] = 0.02 + Math.random() * 0.03;
      }
    } else {
      // Spiral arms
      const armIndex = Math.floor(Math.random() * armCount);
      const armAngle = armIndex * armSeparation;

      const t = Math.pow(Math.random(), 0.7);
      const radius = coreRadius + t * (diskRadius - coreRadius);

      const spiralTightness = 0.8;
      const angle = armAngle + radius * spiralTightness + (Math.random() - 0.5) * 0.8;

      const armWidth = 0.3 + radius * 0.1;
      const offsetAngle = angle + (Math.random() - 0.5) * armWidth;
      const offsetRadius = radius + (Math.random() - 0.5) * 0.4;

      x = offsetRadius * Math.cos(offsetAngle);
      z = offsetRadius * Math.sin(offsetAngle);
      const scaleHeight = 0.08 + radius * 0.02;
      y = (Math.random() - 0.5) * scaleHeight * Math.exp(-radius / 2);

      // Purple-magenta halo tones toward outer arms
      const starType = Math.random();
      const set = (r: number, g: number, b: number) => {
        colors[i * 3] = r;
        colors[i * 3 + 1] = g;
        colors[i * 3 + 2] = b;
      };

      if (starType < 0.25) {
        // Blue-violet
        set(0.65 + Math.random() * 0.1, 0.7 + Math.random() * 0.1, 1.0);
      } else if (starType < 0.55) {
        // Lavender
        set(0.85 + Math.random() * 0.1, 0.8 + Math.random() * 0.1, 0.95 + Math.random() * 0.05);
      } else if (starType < 0.8) {
        // Soft magenta
        set(0.95 + Math.random() * 0.05, 0.7 + Math.random() * 0.1, 0.9 + Math.random() * 0.08);
      } else {
        // Pinkish
        set(1.0, 0.6 + Math.random() * 0.1, 0.85 + Math.random() * 0.1);
      }
      sizes[i] = 0.008 + Math.random() * 0.015;
    }

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
  }

  return { positions, colors, sizes };
};

const GalacticCore: React.FC<ComponentProps> = ({ progress }) => {
  const ref = useRef<THREE.Points>(null);
  const [coreData] = useState<CoreData>(() => {
    const count = 2000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const r = Math.pow(Math.random(), 2) * 0.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.2;

      positions[i * 3] = r * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * 0.2;
      positions[i * 3 + 2] = r * Math.sin(theta);

      const coreType = Math.random();
      const brightness = 1 - r * 0.2;
      const set = (rr: number, gg: number, bb: number) => {
        colors[i * 3] = rr * brightness;
        colors[i * 3 + 1] = gg * brightness;
        colors[i * 3 + 2] = bb * brightness;
      };

      if (coreType < 0.33) {
        // white-hot with amber tint
        set(1.0, 0.95, 0.8);
      } else if (coreType < 0.66) {
        // golden yellow
        set(1.0, 0.85, 0.45);
      } else {
        // warm orange
        set(1.0, 0.6, 0.25);
      }
    }

    return { positions, colors };
  });

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.02;
      const mat = ref.current.material as THREE.PointsMaterial;
      mat.opacity = Math.max(0, (1 - (progress * 1.5)) * 0.95);
      const scale = 1 + progress * 2;
      ref.current.scale.setScalar(scale);
    }
  });

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={coreData.positions.length / 3}
          array={coreData.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={coreData.colors.length / 3}
          array={coreData.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        sizeAttenuation
        transparent
        depthWrite={false}
        vertexColors
        opacity={0.95}
        map={getCircleTexture()}
        alphaTest={0.2}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const MilkyWayGalaxy: React.FC<ComponentProps> = ({ progress }) => {
  const ref = useRef<THREE.Points>(null);
  const [galaxyData] = useState<GalaxyData>(() => generateGalaxySpiral(15000));

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.03;
      const mat = ref.current.material as THREE.PointsMaterial;
      mat.opacity = Math.max(0, 1 - progress * 1.1);
      const scale = 1 + progress * 1.8;
      ref.current.scale.setScalar(scale);
    }
  });

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={galaxyData.positions.length / 3}
          array={galaxyData.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={galaxyData.colors.length / 3}
          array={galaxyData.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.01}
        sizeAttenuation
        transparent
        depthWrite={false}
        vertexColors
        opacity={1}
        map={getCircleTexture()}
        alphaTest={0.2}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const StarBackground: React.FC<ComponentProps> = ({ progress }) => {
  const ref = useRef<THREE.Points>(null);
  const [sphere] = useState<Float32Array>(() => generateSphere(8000, 1.5));

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 80;
      ref.current.rotation.y -= delta / 120;
      const mat = ref.current.material as THREE.PointsMaterial;
      mat.opacity = Math.min(1, progress * 1.5);
    }
  });

  // cold blue-purple stars for backdrop
  const backdropColors = new Float32Array((sphere.length / 3) * 3);
  for (let i = 0; i < sphere.length / 3; i++) {
    backdropColors[i * 3] = 0.75 + Math.random() * 0.1; // r
    backdropColors[i * 3 + 1] = 0.78 + Math.random() * 0.1; // g
    backdropColors[i * 3 + 2] = 1.0; // b
  }

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={sphere.length / 3}
          array={sphere}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={backdropColors.length / 3}
          array={backdropColors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.006}
        sizeAttenuation
        transparent
        depthWrite={false}
        vertexColors
        opacity={0}
        map={getCircleTexture()}
        alphaTest={0.2}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const CameraAnimation: React.FC<CameraAnimationProps> = ({ progress, setProgress, onAnimationComplete }) => {
  const { camera } = useThree();
  const startTime = useRef<number>(Date.now());

  useFrame(() => {
    const elapsed = (Date.now() - startTime.current) / 1000;
    const animationDuration = 10;

    const newProgress = Math.min(elapsed / animationDuration, 1);
    if (newProgress !== progress) setProgress(newProgress);

    if (newProgress >= 1 && onAnimationComplete) {
      onAnimationComplete();
    }

    const easeInOutCubic = (t: number): number => (t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1);
    const easedProgress = easeInOutCubic(newProgress);

    const startZ = 6;
    const endZ = 1.2;
    camera.position.z = startZ + (endZ - startZ) * easedProgress;
    camera.rotation.z = easedProgress * 0.15;
    camera.updateProjectionMatrix();
  });

  return null;
};

const StarCanvasInner: React.FC<StarCanvasProps> = ({ onAnimationComplete }) => {
  const [progress, setProgress] = useState(0);

  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 55 }}>
      <Suspense fallback={null}>
        <CameraAnimation progress={progress} setProgress={setProgress} onAnimationComplete={onAnimationComplete} />
        {/* Bright core */}
        <GalacticCore progress={progress} />
        {/* Dense galaxy */}
        <MilkyWayGalaxy progress={progress} />
        {/* Star field backdrop */}
        <StarBackground progress={progress} />
        {/* Light for subtle toning (not required for points but helps bloom-like feel) */}
        <ambientLight intensity={0.15} />
      </Suspense>
    </Canvas>
  );
};

const StarCanvas: React.FC<StarCanvasProps> = ({ onAnimationComplete }) => {
  return (
    <div className="relative h-[70vh] md:h-screen w-full">
      <StarCanvasInner onAnimationComplete={onAnimationComplete} />
      {/* overlay radial gradient for center glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,191,71,0.35)_0%,rgba(129,61,255,0.15)_35%,rgba(13,13,18,0.6)_60%,rgba(6,6,10,0.9)_100%)]" />
      {/* vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(0,0,0,0.35)_80%,rgba(0,0,0,0.65)_100%)]" />
    </div>
  );
};

export default StarCanvas;
