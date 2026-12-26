import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr, Float, OrbitControls, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { ContributionStage } from './ContributionStage';
import { FbxModel } from './FbxModel';
import { ObjModel } from './ObjModel';
import { ProceduralModel, VoxelSnake } from './ProceduralModels';
import {
  BeatEmUpStage,
  DdsArenaStage,
  FootballAIStage,
  SpatialPartitioningStage,
  WeedWhackerStage,
} from './ProjectStages';
import githubContributions from '../data/githubContributions.json';
import { useCoarsePointer } from '../hooks/useCoarsePointer';

const GBA_CONSOLE_MODEL_SRC = '/models/gba-console.fbx';

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

function RocketStage({ model3d, accentColor, reducedMotion }) {
  const rocketGroupRef = useRef();
  const thrusterRef = useRef();
  const enemyOrbitRef = useRef();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (rocketGroupRef.current) {
      rocketGroupRef.current.rotation.y += delta * 0.55;
      rocketGroupRef.current.rotation.z =
        (model3d.rotation?.[2] ?? -0.22) + Math.sin(t * 2.8) * 0.08;
      rocketGroupRef.current.rotation.x =
        (model3d.rotation?.[0] ?? 0.15) + Math.cos(t * 2.1) * 0.06;
    }
    if (thrusterRef.current) {
      const flicker = 1 + Math.sin(t * 14) * 0.12;
      thrusterRef.current.scale.setScalar(flicker);
    }
    if (enemyOrbitRef.current) {
      const angle = t * 0.85;
      enemyOrbitRef.current.position.set(
        Math.cos(angle) * 2.35,
        Math.sin(t * 1.6) * 0.55 + 0.15,
        Math.sin(angle) * 2.35,
      );
      enemyOrbitRef.current.rotation.y = -angle + Math.PI / 2;
      enemyOrbitRef.current.rotation.z = Math.sin(t * 2.4) * 0.12;
    }
  });

  return (
    <group>
      <group ref={rocketGroupRef}>
        <FbxModel
          src={model3d.src}
          materialMode={model3d.materialMode || 'lit'}
          scale={model3d.scale || 1.05}
          targetSize={3.6}
          accentColor={accentColor}
          fallback={<ProceduralModel variant="idle" accentColor={accentColor} />}
        />
        <mesh ref={thrusterRef} position={[0, -1.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.55, 0.045, 12, 32]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={1.6}
          />
        </mesh>
      </group>

      {model3d.enemySrc && (
        <group ref={enemyOrbitRef}>
          <FbxModel
            src={model3d.enemySrc}
            materialMode="lit"
            targetSize={1.85}
            accentColor="#ef4444"
            fallback={null}
          />
        </group>
      )}
    </group>
  );
}

function TakopakiStage({ model3d, accentColor, reducedMotion }) {
  const groupRef = useRef();
  const catRef = useRef();
  const orbitARef = useRef();
  const orbitBRef = useRef();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.55) * 0.35;
    }
    if (catRef.current) {
      catRef.current.position.y = Math.sin(t * 2.1) * 0.08;
    }
    if (orbitARef.current) {
      orbitARef.current.position.set(
        Math.cos(t * 0.9) * 2.1,
        Math.sin(t * 1.4) * 0.55,
        Math.sin(t * 0.9) * 2.1,
      );
      orbitARef.current.rotation.y += delta * 0.9;
      orbitARef.current.rotation.x += delta * 0.45;
    }
    if (orbitBRef.current) {
      orbitBRef.current.position.set(
        Math.cos(t * 0.9 + Math.PI) * 2.2,
        Math.cos(t * 1.2) * 0.65,
        Math.sin(t * 0.9 + Math.PI) * 2.2,
      );
      orbitBRef.current.rotation.y -= delta * 0.8;
      orbitBRef.current.rotation.z += delta * 0.4;
    }
  });

  const takoyakiFallback = (
    <FbxModel
      src={model3d.src}
      textureMap={model3d.textureMap}
      materialMode={model3d.materialMode || 'lit'}
      targetSize={2.6}
      scale={model3d.scale || 1}
      accentColor={accentColor}
      fallback={<ProceduralModel variant="idle" accentColor={accentColor} />}
    />
  );

  return (
    <group ref={groupRef}>
      <group ref={catRef}>
        {model3d.catSrc ? (
          <FbxModel
            src={model3d.catSrc}
            textureMap={model3d.catTextureMap}
            materialMode={model3d.materialMode || 'lit'}
            targetSize={2.8}
            scale={model3d.scale || 1}
            accentColor={accentColor}
            fallback={takoyakiFallback}
          />
        ) : (
          takoyakiFallback
        )}
      </group>
      <group ref={orbitARef}>
        <FbxModel
          src={model3d.src}
          textureMap={model3d.textureMap}
          materialMode={model3d.materialMode || 'lit'}
          targetSize={0.95}
          accentColor={accentColor}
          fallback={null}
        />
      </group>
      <group ref={orbitBRef}>
        <FbxModel
          src={model3d.src}
          textureMap={model3d.textureMap}
          materialMode={model3d.materialMode || 'lit'}
          targetSize={0.8}
          accentColor={accentColor}
          fallback={null}
        />
      </group>
      <mesh rotation={[Math.PI / 2.6, 0.25, 0]}>
        <torusGeometry args={[2.35, 0.025, 12, 64]} />
        <meshStandardMaterial
          color="#00e5ff"
          emissive="#00e5ff"
          emissiveIntensity={0.85}
          transparent
          opacity={0.55}
        />
      </mesh>
    </group>
  );
}

function GbaRocketStage({ model3d, accentColor, reducedMotion }) {
  const stageRef = useRef();
  const rocketRef = useRef();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (stageRef.current) {
      stageRef.current.rotation.y = Math.sin(t * 0.55) * 0.22;
    }
    if (rocketRef.current) {
      rocketRef.current.position.y = 0.3 + Math.sin(t * 2.3) * 0.14;
      rocketRef.current.rotation.y += delta * 0.75;
    }
  });

  return (
    <group ref={stageRef}>
      <FbxModel
        src={model3d.consoleSrc || GBA_CONSOLE_MODEL_SRC}
        materialMode="lit"
        targetSize={3.68}
        position={[0, -0.15, -0.55]}
        rotation={[0.12, -0.18, 0]}
        accentColor={accentColor}
        fallback={null}
      />
      <group ref={rocketRef} position={[0.1, 0.3, 0.95]} rotation={[0.2, 0.3, -0.35]}>
        <FbxModel
          src={model3d.src}
          materialMode={model3d.materialMode || 'lit'}
          targetSize={2.05}
          scale={model3d.scale || 1}
          accentColor={accentColor}
          fallback={null}
        />
      </group>
    </group>
  );
}

function GbaSnakeStage({ model3d, accentColor, reducedMotion }) {
  const stageRef = useRef();

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (stageRef.current) {
      stageRef.current.rotation.y = Math.sin(t * 0.5) * 0.22;
    }
  });

  return (
    <group ref={stageRef}>
      <FbxModel
        src={model3d?.src || GBA_CONSOLE_MODEL_SRC}
        materialMode={model3d?.materialMode || 'lit'}
        targetSize={3.68}
        position={[0, -0.15, -0.55]}
        rotation={[0.12, 0.16, 0]}
        accentColor={accentColor}
        fallback={null}
      />
      <VoxelSnake foodColor={accentColor} position={[0, 0.05, 0.75]} />
    </group>
  );
}

const ROVUE_SEAT_SLOTS = [
  { position: [-1.18, -0.58, 0.14], rotation: [0, Math.PI + 0.24, 0] },
  { position: [0, -0.58, 0.36], rotation: [0, Math.PI, 0] },
  { position: [1.18, -0.58, 0.14], rotation: [0, Math.PI - 0.24, 0] },
];

const ROVUE_SPEAKER_SLOTS = [
  { position: [-1.45, 1.15, -0.35], rotation: [0.28, 0.32, -0.08] },
  { position: [1.45, 1.15, -0.35], rotation: [0.28, -0.32, 0.08] },
];

function RovueStage({ model3d, accentColor, reducedMotion }) {
  const stageRef = useRef();
  const waveInnerRef = useRef();
  const waveOuterRef = useRef();

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (stageRef.current) {
      stageRef.current.rotation.y = Math.sin(t * 0.45) * 0.24;
    }
    if (waveInnerRef.current) {
      const pulse = 1 + Math.sin(t * 2.4) * 0.08;
      waveInnerRef.current.scale.setScalar(pulse);
    }
    if (waveOuterRef.current) {
      const pulse = 1 + Math.sin(t * 2.4 - 0.9) * 0.1;
      waveOuterRef.current.scale.setScalar(pulse);
    }
  });

  const fallback = <ProceduralModel variant="idle" accentColor={accentColor} />;

  return (
    <group ref={stageRef}>
      {ROVUE_SEAT_SLOTS.map((slot, idx) => (
        <ObjModel
          key={`seat-${idx}`}
          src={model3d.seatSrc}
          textureMap={model3d.textureMap}
          materialMode={model3d.materialMode || 'lit'}
          targetSize={1.55}
          scale={model3d.scale || 1}
          position={slot.position}
          rotation={slot.rotation}
          accentColor={accentColor}
          fallback={idx === 1 ? fallback : null}
        />
      ))}

      {ROVUE_SPEAKER_SLOTS.map((slot, idx) => (
        <ObjModel
          key={`speaker-${idx}`}
          src={model3d.speakerSrc}
          textureMap={model3d.textureMap}
          materialMode={model3d.materialMode || 'lit'}
          targetSize={1.08}
          scale={model3d.scale || 1}
          position={slot.position}
          rotation={slot.rotation}
          accentColor={accentColor}
          roughness={0.34}
          metalness={0.48}
          emissive="#253652"
          emissiveIntensity={0.45}
          fallback={null}
        />
      ))}

      <pointLight position={[0, 1.9, -1.6]} intensity={2.8} distance={8} color={accentColor} />
      <pointLight position={[0, 2.2, 2.2]} intensity={1.8} distance={8} color="#e0f2fe" />

      <mesh ref={waveInnerRef} position={[0, 0.18, -0.1]} rotation={[Math.PI / 2.35, 0, 0]}>
        <torusGeometry args={[1.68, 0.022, 12, 64]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.1}
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh ref={waveOuterRef} position={[0, 0.35, -0.25]} rotation={[Math.PI / 2.25, 0, 0]}>
        <torusGeometry args={[2.25, 0.018, 12, 64]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.85}
          transparent
          opacity={0.35}
        />
      </mesh>
    </group>
  );
}

function StageContent({
  activeProject,
  reducedMotion,
  coarsePointer,
  onHoverDay,
}) {
  const transitionRef = useRef();
  const offsetRef = useRef();
  const currentScaleRef = useRef(0.35);
  const viewportWidth = useThree((state) => state.viewport.width);
  const targetX = viewportWidth > 8.5 ? 1.85 : 0;

  const activeKey = activeProject?.id ?? 'idle';
  const accentColor = activeProject?.accentColor ?? '#4facfe';

  useEffect(() => {
    if (activeProject) {
      onHoverDay?.(null);
    }
  }, [activeProject, onHoverDay]);

  useEffect(() => {
    currentScaleRef.current = reducedMotion ? 1 : 0.35;
    if (transitionRef.current) {
      transitionRef.current.scale.setScalar(currentScaleRef.current);
    }
  }, [activeKey, reducedMotion]);

  useFrame((_, delta) => {
    currentScaleRef.current = reducedMotion
      ? 1
      : THREE.MathUtils.damp(currentScaleRef.current, 1, 7.5, delta);
    if (transitionRef.current) {
      transitionRef.current.scale.setScalar(currentScaleRef.current);
    }
    if (offsetRef.current) {
      offsetRef.current.position.x = reducedMotion
        ? targetX
        : THREE.MathUtils.damp(offsetRef.current.position.x, targetX, 6, delta);
    }
  });

  const model3d = activeProject?.model3d;

  let content = (
    <ContributionStage
      data={githubContributions}
      accentColor={accentColor}
      reducedMotion={reducedMotion}
      interactive={!coarsePointer}
      onHoverDay={onHoverDay}
    />
  );

  if (model3d) {
    switch (model3d.type) {
      case 'fbx':
        content = (
          <RocketStage
            model3d={model3d}
            accentColor={accentColor}
            reducedMotion={reducedMotion}
          />
        );
        break;
      case 'fbx-takoyaki':
        content = (
          <TakopakiStage
            model3d={model3d}
            accentColor={accentColor}
            reducedMotion={reducedMotion}
          />
        );
        break;
      case 'composite-gba-rocket':
        content = (
          <GbaRocketStage
            model3d={model3d}
            accentColor={accentColor}
            reducedMotion={reducedMotion}
          />
        );
        break;
      case 'composite-gba-snake':
        content = (
          <GbaSnakeStage
            model3d={model3d}
            accentColor={accentColor}
            reducedMotion={reducedMotion}
          />
        );
        break;
      case 'composite-rovue-venue':
        content = (
          <RovueStage
            model3d={model3d}
            accentColor={accentColor}
            reducedMotion={reducedMotion}
          />
        );
        break;
      case 'stage-beat-em-up':
        content = (
          <BeatEmUpStage
            model3d={model3d}
            accentColor={accentColor}
            reducedMotion={reducedMotion}
          />
        );
        break;
      case 'stage-weedwhacker':
        content = (
          <WeedWhackerStage
            accentColor={accentColor}
            reducedMotion={reducedMotion}
          />
        );
        break;
      case 'stage-dds-arena':
        content = (
          <DdsArenaStage
            accentColor={accentColor}
            reducedMotion={reducedMotion}
          />
        );
        break;
      case 'stage-spatial-partitioning':
        content = (
          <SpatialPartitioningStage
            accentColor={accentColor}
            reducedMotion={reducedMotion}
          />
        );
        break;
      case 'stage-football-ai':
        content = (
          <FootballAIStage
            accentColor={accentColor}
            reducedMotion={reducedMotion}
          />
        );
        break;
      case 'procedural':
      default:
        content = (
          <ProceduralModel
            variant={model3d.procedural || 'idle'}
            accentColor={accentColor}
          />
        );
        break;
    }
  }

  return (
    <group ref={offsetRef} position={[targetX, 0, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.8}
        rotationIntensity={reducedMotion ? 0 : 0.35}
        floatIntensity={reducedMotion ? 0 : 0.85}
      >
        <group ref={transitionRef}>{content}</group>
      </Float>
    </group>
  );
}

function DynamicLighting({ accentColor }) {
  const accentLightRef = useRef();
  const rimLightRef = useRef();
  const targetColor = useMemo(() => new THREE.Color(accentColor), [accentColor]);

  useFrame((_, delta) => {
    const step = Math.min(1, delta * 4.5);
    if (accentLightRef.current) {
      accentLightRef.current.color.lerp(targetColor, step);
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(targetColor, step);
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <hemisphereLight args={['#dbeafe', '#050816', 0.55]} />
      <directionalLight position={[8, 10, 6]} intensity={1.4} color="#ffffff" />
      <directionalLight
        ref={rimLightRef}
        position={[-7, -5, -4]}
        intensity={1.15}
        color={accentColor}
      />
      <pointLight
        ref={accentLightRef}
        position={[3, 2, 5]}
        intensity={2.2}
        distance={18}
        color={accentColor}
      />
    </>
  );
}

function AutoOrbitCamera({ enabled, speed = 0.3 }) {
  const camera = useThree((state) => state.camera);
  const offsetRef = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    if (!enabled) return;
    const clampedDelta = Math.min(delta, 0.1);
    const angle = -((2 * Math.PI * speed) / 60) * clampedDelta;
    offsetRef.current.copy(camera.position);
    offsetRef.current.applyAxisAngle(THREE.Object3D.DEFAULT_UP, angle);
    camera.position.copy(offsetRef.current);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function DesktopOrbitControls({ reducedMotion }) {
  const controlsRef = useRef(null);

  useEffect(() => {
    const domElement = controlsRef.current?.domElement;
    if (domElement) {
      domElement.style.setProperty('touch-action', 'auto');
    }
  }, []);

  return (
    <OrbitControls
      ref={controlsRef}
      enableZoom={false}
      enablePan={false}
      touches={{ ONE: null, TWO: null }}
      autoRotate={!reducedMotion}
      autoRotateSpeed={0.3}
    />
  );
}

export function Scene3D({ activeProject, onHoverDay }) {
  const accentColor = activeProject?.accentColor ?? '#4facfe';
  const reducedMotion = useReducedMotion();
  const coarsePointer = useCoarsePointer();

  return (
    <div className="canvas-container" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 8], fov: 45 }}
        style={{ pointerEvents: coarsePointer ? 'none' : 'auto' }}
      >
        <AdaptiveDpr pixelated />
        <DynamicLighting accentColor={accentColor} />
        <Stars
          radius={100}
          depth={50}
          count={2600}
          factor={4}
          saturation={0}
          fade
          speed={reducedMotion ? 0 : 0.45}
        />
        <Sparkles
          count={45}
          scale={[12, 8, 8]}
          size={2.2}
          speed={reducedMotion ? 0 : 0.35}
          opacity={0.45}
          color={accentColor}
        />
        <StageContent
          activeProject={activeProject}
          reducedMotion={reducedMotion}
          coarsePointer={coarsePointer}
          onHoverDay={onHoverDay}
        />
        {coarsePointer ? (
          <AutoOrbitCamera enabled={!reducedMotion} speed={0.3} />
        ) : (
          <DesktopOrbitControls reducedMotion={reducedMotion} />
        )}
      </Canvas>
    </div>
  );
}
