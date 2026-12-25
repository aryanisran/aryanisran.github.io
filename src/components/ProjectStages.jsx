import { Component, Suspense, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { ProceduralModel } from './ProceduralModels';

const TEMP_DUMMY = new THREE.Object3D();
const TEMP_COLOR = new THREE.Color();

function disposeResources(resources) {
  Object.values(resources).forEach((res) => {
    if (res && typeof res.dispose === 'function') {
      res.dispose();
    }
  });
}

class StageErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

const BEU_EQ_COUNT = 16;
const BEU_EQ_SLOTS = Array.from({ length: BEU_EQ_COUNT }, (_, i) => {
  const frac = i / (BEU_EQ_COUNT - 1);
  const angle = -2.3 + frac * (-0.84 - -2.3);
  const radius = 2.05;
  return {
    x: Math.cos(angle) * radius,
    z: Math.sin(angle) * radius,
    rotY: -angle + Math.PI / 2,
    phase: i * 0.65,
  };
});

function BeatEmUpSpriteScene({ heroSprite, enemySprite, accentColor, reducedMotion }) {
  const stageRef = useRef();
  const heroMeshRef = useRef();
  const enemyMeshRef = useRef();
  const shockRingRef = useRef();
  const shockMatRef = useRef();
  const eqInstRef = useRef();

  const [rawHeroTex, rawEnemyTex] = useTexture([heroSprite, enemySprite]);

  const heroTex = useMemo(() => {
    const tex = rawHeroTex.clone();
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(0.25, 1);
    tex.offset.set(0, 0);
    tex.needsUpdate = true;
    return tex;
  }, [rawHeroTex]);

  const enemyTex = useMemo(() => {
    const tex = rawEnemyTex.clone();
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(0.25, 1);
    tex.offset.set(0, 0);
    tex.needsUpdate = true;
    return tex;
  }, [rawEnemyTex]);

  const eqResources = useMemo(
    () => ({
      geo: new THREE.BoxGeometry(0.1, 1, 0.08),
      mat: new THREE.MeshBasicMaterial({ color: '#ffffff' }),
    }),
    [],
  );

  useEffect(() => {
    return () => {
      heroTex.dispose();
      enemyTex.dispose();
    };
  }, [heroTex, enemyTex]);

  useEffect(() => {
    return () => {
      disposeResources(eqResources);
    };
  }, [eqResources]);

  useEffect(() => {
    const inst = eqInstRef.current;
    if (!inst) return;
    BEU_EQ_SLOTS.forEach((slot, idx) => {
      const h = 0.25 + 0.52 * (0.45 + 0.55 * Math.abs(Math.sin(slot.phase)));
      TEMP_DUMMY.position.set(slot.x, -0.81 + h * 0.5, slot.z);
      TEMP_DUMMY.rotation.set(0, slot.rotY, 0);
      TEMP_DUMMY.scale.set(1, h, 1);
      TEMP_DUMMY.updateMatrix();
      inst.setMatrixAt(idx, TEMP_DUMMY.matrix);
      inst.setColorAt(idx, TEMP_COLOR.set(idx % 2 === 0 ? accentColor : '#38bdf8'));
    });
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  }, [accentColor]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    const beatProgress = t * (130 / 60);
    const beatIndex = Math.floor(beatProgress);
    const beatFrac = beatProgress - beatIndex;
    const beatPulse = Math.pow(1 - beatFrac, 3);

    const heroFrame = beatIndex % 4;
    const enemyFrame = (beatIndex + 2) % 4;

    if (heroMeshRef.current?.material?.map) {
      heroMeshRef.current.material.map.offset.x = heroFrame * 0.25;
    }
    if (enemyMeshRef.current?.material?.map) {
      enemyMeshRef.current.material.map.offset.x = enemyFrame * 0.25;
    }

    if (stageRef.current) {
      stageRef.current.rotation.y = Math.sin(t * 0.5) * 0.32;
    }

    if (heroMeshRef.current) {
      const lunge = heroFrame === 1 || heroFrame === 2 || heroFrame === 3 ? 0.14 : 0;
      heroMeshRef.current.position.x = -1.0 + lunge;
      heroMeshRef.current.position.y = beatPulse * 0.08;
    }

    if (enemyMeshRef.current) {
      const lunge = enemyFrame === 3 ? 0.18 : 0;
      enemyMeshRef.current.position.x = 1.05 - lunge;
      enemyMeshRef.current.position.y =
        -0.04 + Math.pow(Math.abs(Math.sin(beatProgress * Math.PI)), 2) * 0.06;
    }

    if (shockRingRef.current && shockMatRef.current) {
      const scale = 0.72 + beatFrac * 0.45;
      shockRingRef.current.scale.setScalar(scale);
      shockMatRef.current.opacity = Math.max(0, (1 - beatFrac) * 0.75);
    }

    const eqInst = eqInstRef.current;
    if (eqInst) {
      BEU_EQ_SLOTS.forEach((slot, idx) => {
        const wave = 0.45 + 0.55 * Math.abs(Math.sin(t * 3.8 + slot.phase));
        const h = 0.25 + beatPulse * 0.85 * wave + wave * 0.28;
        TEMP_DUMMY.position.set(slot.x, -0.81 + h * 0.5, slot.z);
        TEMP_DUMMY.rotation.set(0, slot.rotY, 0);
        TEMP_DUMMY.scale.set(1, h, 1);
        TEMP_DUMMY.updateMatrix();
        eqInst.setMatrixAt(idx, TEMP_DUMMY.matrix);
      });
      eqInst.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={stageRef}>
      {/* Hero sprite (left/front) */}
      <mesh ref={heroMeshRef} position={[-1.0, 0.0, 0.25]}>
        <planeGeometry args={[2.0, 1.62]} />
        <meshBasicMaterial
          map={heroTex}
          transparent
          alphaTest={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Enemy Bruno sprite (right/mid-depth) */}
      <mesh ref={enemyMeshRef} position={[1.05, -0.04, -0.15]}>
        <planeGeometry args={[2.7, 1.42]} />
        <meshBasicMaterial
          map={enemyTex}
          transparent
          alphaTest={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Instanced rear arc equalizer bars (1 draw call) */}
      <instancedMesh
        ref={eqInstRef}
        args={[eqResources.geo, eqResources.mat, BEU_EQ_COUNT]}
      />

      {/* Glowing neon rhythm base disc */}
      <mesh position={[0, -0.88, 0]}>
        <cylinderGeometry args={[2.35, 2.45, 0.14, 48]} />
        <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.65} />
      </mesh>
      <mesh position={[0, -0.81, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.35, 0.032, 12, 64]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.35}
        />
      </mesh>
      <mesh ref={shockRingRef} position={[0, -0.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.0, 0.025, 10, 64]} />
        <meshStandardMaterial
          ref={shockMatRef}
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.5}
          transparent
          opacity={0.55}
        />
      </mesh>
    </group>
  );
}

export function BeatEmUpStage({ model3d, accentColor, reducedMotion }) {
  const fallback = <ProceduralModel variant="beat-core" accentColor={accentColor} />;
  if (!model3d?.heroSprite || !model3d?.enemySprite) {
    return fallback;
  }

  return (
    <StageErrorBoundary
      key={`${model3d.heroSprite}-${model3d.enemySprite}`}
      fallback={fallback}
    >
      <Suspense fallback={fallback}>
        <BeatEmUpSpriteScene
          heroSprite={model3d.heroSprite}
          enemySprite={model3d.enemySprite}
          accentColor={accentColor}
          reducedMotion={reducedMotion}
        />
      </Suspense>
    </StageErrorBoundary>
  );
}

const LAWN_RADIUS = 2.32;
const LAWN_STRIPES = Array.from({ length: 7 }, (_, i) => {
  const z = (i - 3) * 0.6;
  const depth = 0.56;
  const outerZ = Math.abs(z) + depth * 0.5;
  const halfWidth = Math.sqrt(Math.max(0.05, (LAWN_RADIUS - 0.05) ** 2 - outerZ * outerZ));
  return {
    z,
    width: halfWidth * 2,
    depth,
    isLight: i % 2 === 0,
  };
});

const WEED_MONSTER_SLOTS = [
  { angleOffset: 0, radius: 1.72, speed: 0.72, scale: 0.92 },
  { angleOffset: (Math.PI * 2) / 3, radius: 1.76, speed: 0.72, scale: 0.85 },
  { angleOffset: (Math.PI * 4) / 3, radius: 1.7, speed: 0.72, scale: 0.88 },
];

const GRASS_CLIPPINGS = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2;
  return {
    angle: a,
    radius: 0.95 + (i % 3) * 0.36,
    baseY: 0.05 + (i % 4) * 0.14,
    phase: i * 1.3,
    rotSpeed: 2.2 + (i % 3) * 1.1,
  };
});

const MOWER_WHEEL_POSITIONS = [
  [-0.66, -0.08, 0.42],
  [0.66, -0.08, 0.42],
  [-0.66, -0.08, -0.42],
  [0.66, -0.08, -0.42],
];

const MONSTER_LEAF_ANGLES = [-0.48, 0, 0.48];
const MONSTER_TEETH_X = [-0.16, -0.055, 0.055, 0.16];

function WeedMonster3D({ scale = 1, resources, onLeftLeavesRef, onRightLeavesRef }) {
  return (
    <group scale={scale}>
      {/* Slightly flattened green dome body */}
      <mesh
        geometry={resources.bodyGeo}
        material={resources.bodyMat}
        scale={[1.05, 0.72, 1.1]}
      />

      {/* Darker green spots on rounded upper back */}
      <mesh
        geometry={resources.spotGeo}
        material={resources.spotMat}
        position={[-0.1, 0.21, -0.08]}
        scale={0.06}
      />
      <mesh
        geometry={resources.spotGeo}
        material={resources.spotMat}
        position={[0.11, 0.2, -0.14]}
        scale={0.052}
      />
      <mesh
        geometry={resources.spotGeo}
        material={resources.spotMat}
        position={[0, 0.19, -0.24]}
        scale={0.045}
      />

      {/* Glossy dark navy-blue eyes on upper-front slope + white specular dots */}
      <mesh
        geometry={resources.eyeGeo}
        material={resources.eyeMat}
        position={[-0.13, 0.16, 0.24]}
      />
      <mesh
        geometry={resources.eyeSpecGeo}
        material={resources.eyeSpecMat}
        position={[-0.13, 0.2, 0.335]}
      />
      <mesh
        geometry={resources.eyeGeo}
        material={resources.eyeMat}
        position={[0.13, 0.16, 0.24]}
      />
      <mesh
        geometry={resources.eyeSpecGeo}
        material={resources.eyeSpecMat}
        position={[0.13, 0.2, 0.335]}
      />

      {/* Dark mouth recess bar */}
      <mesh
        geometry={resources.mouthGeo}
        material={resources.mouthMat}
        position={[0, -0.01, 0.33]}
      />

      {/* 4 orange chomping teeth pointing forward along lower snout */}
      {MONSTER_TEETH_X.map((tx, idx) => (
        <mesh
          key={idx}
          geometry={resources.toothGeo}
          material={resources.toothMat}
          position={[tx, -0.01, 0.38]}
          rotation={[Math.PI / 2.2, 0, 0]}
        />
      ))}

      {/* 6 horizontal leaf fronds (3 left, 3 right) pitched slightly up */}
      <group ref={onLeftLeavesRef}>
        {MONSTER_LEAF_ANGLES.map((la, idx) => (
          <group key={`l-${idx}`} rotation={[0, la, -0.16]}>
            <mesh
              geometry={resources.leafGeo}
              material={idx === 1 ? resources.leafCenterMat : resources.leafSideMat}
              position={[-0.46, -0.02, 0]}
              scale={[0.32, 0.06, 0.14]}
            />
          </group>
        ))}
      </group>
      <group ref={onRightLeavesRef}>
        {MONSTER_LEAF_ANGLES.map((la, idx) => (
          <group key={`r-${idx}`} rotation={[0, -la, 0.16]}>
            <mesh
              geometry={resources.leafGeo}
              material={idx === 1 ? resources.leafCenterMat : resources.leafSideMat}
              position={[0.46, -0.02, 0]}
              scale={[0.32, 0.06, 0.14]}
            />
          </group>
        ))}
      </group>
    </group>
  );
}

export function WeedWhackerStage({ accentColor, reducedMotion }) {
  const stageRef = useRef();
  const mowerRef = useRef();
  const bladeRef = useRef();
  const monsterRefs = useRef([]);
  const leftLeavesRefs = useRef([]);
  const rightLeavesRefs = useRef([]);
  const clipInstRef = useRef();

  const shared = useMemo(
    () => ({
      // Shared monster geometries/materials
      bodyGeo: new THREE.SphereGeometry(0.34, 18, 18),
      spotGeo: new THREE.SphereGeometry(1, 10, 10),
      eyeGeo: new THREE.SphereGeometry(0.105, 14, 14),
      eyeSpecGeo: new THREE.SphereGeometry(0.025, 8, 8),
      mouthGeo: new THREE.BoxGeometry(0.42, 0.06, 0.08),
      toothGeo: new THREE.ConeGeometry(0.05, 0.14, 8),
      leafGeo: new THREE.SphereGeometry(1, 10, 10),
      bodyMat: new THREE.MeshStandardMaterial({ color: '#3fb524', roughness: 0.55 }),
      spotMat: new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.65 }),
      eyeMat: new THREE.MeshStandardMaterial({
        color: '#1e3a8a',
        roughness: 0.25,
        metalness: 0.15,
      }),
      eyeSpecMat: new THREE.MeshBasicMaterial({ color: '#ffffff' }),
      mouthMat: new THREE.MeshStandardMaterial({ color: '#052e16', roughness: 0.75 }),
      toothMat: new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.4 }),
      leafCenterMat: new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.55 }),
      leafSideMat: new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.55 }),
      // Shared lawn stripe materials
      stripeMatLight: new THREE.MeshStandardMaterial({ color: '#4ade80', roughness: 0.82 }),
      stripeMatMed: new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.82 }),
      // Shared mower wheel geometry/material
      wheelGeo: new THREE.CylinderGeometry(0.18, 0.18, 0.14, 16),
      wheelMat: new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.75 }),
      // Instanced grass clipping geometry/material
      clipGeo: new THREE.BoxGeometry(0.09, 0.03, 0.04),
      clipMat: new THREE.MeshStandardMaterial({
        color: '#4ade80',
        emissive: '#22c55e',
        emissiveIntensity: 0.35,
      }),
    }),
    [],
  );

  useEffect(() => {
    return () => {
      disposeResources(shared);
    };
  }, [shared]);

  useEffect(() => {
    const inst = clipInstRef.current;
    if (!inst) return;
    GRASS_CLIPPINGS.forEach((clip, idx) => {
      const lift = (clip.phase % 1) * 0.85;
      TEMP_DUMMY.position.set(
        Math.cos(clip.angle) * (clip.radius + lift * 0.25),
        clip.baseY + lift - 0.35,
        Math.sin(clip.angle) * (clip.radius + lift * 0.25),
      );
      TEMP_DUMMY.rotation.set(clip.phase, clip.phase * 0.7, 0);
      TEMP_DUMMY.scale.set(1, 1, 1);
      TEMP_DUMMY.updateMatrix();
      inst.setMatrixAt(idx, TEMP_DUMMY.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;

    if (stageRef.current) {
      stageRef.current.rotation.y = Math.sin(t * 0.45) * 0.28;
    }

    if (mowerRef.current) {
      mowerRef.current.position.x = Math.sin(t * 1.9) * 0.14;
      mowerRef.current.position.z = Math.sin(t * 3.8) * 0.08;
      mowerRef.current.rotation.z = Math.sin(t * 5.2) * 0.09;
      mowerRef.current.rotation.x = Math.cos(t * 4.4) * 0.07;
      mowerRef.current.rotation.y = Math.sin(t * 1.35) * 0.35;
    }

    if (bladeRef.current) {
      bladeRef.current.rotation.y += delta * 18;
    }

    monsterRefs.current.forEach((group, idx) => {
      if (!group) return;
      const slot = WEED_MONSTER_SLOTS[idx];
      const angle = t * slot.speed + slot.angleOffset;
      group.position.set(
        Math.cos(angle) * slot.radius,
        -0.32 + Math.abs(Math.sin(t * 3.8 + idx * 2.1)) * 0.12,
        Math.sin(angle) * slot.radius,
      );
      group.rotation.y = -angle;

      const wiggle = Math.sin(t * 7 + idx * 2.1) * 0.18;
      if (leftLeavesRefs.current[idx]) {
        leftLeavesRefs.current[idx].rotation.y = wiggle;
      }
      if (rightLeavesRefs.current[idx]) {
        rightLeavesRefs.current[idx].rotation.y = -wiggle;
      }
    });

    const clipInst = clipInstRef.current;
    if (clipInst) {
      GRASS_CLIPPINGS.forEach((clip, idx) => {
        const a = clip.angle + t * 1.5;
        const lift = ((t * 1.4 + clip.phase) % 1) * 0.85;
        TEMP_DUMMY.position.set(
          Math.cos(a) * (clip.radius + lift * 0.25),
          clip.baseY + lift - 0.35,
          Math.sin(a) * (clip.radius + lift * 0.25),
        );
        TEMP_DUMMY.rotation.set(t * clip.rotSpeed, t * clip.rotSpeed * 0.7, 0);
        TEMP_DUMMY.scale.set(1, 1, 1);
        TEMP_DUMMY.updateMatrix();
        clipInst.setMatrixAt(idx, TEMP_DUMMY.matrix);
      });
      clipInst.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group rotation={[0.48, 0, 0]}>
      <group ref={stageRef}>
        {/* Striped circular lawn disc */}
        <group position={[0, -0.58, 0]}>
          <mesh>
            <cylinderGeometry args={[2.35, 2.42, 0.16, 48]} />
            <meshStandardMaterial color="#14532d" roughness={0.85} />
          </mesh>
          {LAWN_STRIPES.map((stripe, idx) => (
            <mesh
              key={idx}
              position={[0, 0.085, stripe.z]}
              material={stripe.isLight ? shared.stripeMatLight : shared.stripeMatMed}
            >
              <boxGeometry args={[stripe.width, 0.015, stripe.depth]} />
            </mesh>
          ))}
          <mesh position={[0, 0.085, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[2.34, 0.032, 12, 64]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={0.85}
            />
          </mesh>
        </group>

        {/* 3D Red Lawnmower */}
        <group ref={mowerRef} position={[0, -0.18, 0]}>
          {/* Chassis deck */}
          <mesh position={[0, 0.04, 0]}>
            <boxGeometry args={[1.18, 0.28, 1.32]} />
            <meshStandardMaterial color="#dc2626" roughness={0.35} metalness={0.25} />
          </mesh>
          {/* Upper deck ring */}
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.52, 0.56, 0.12, 24]} />
            <meshStandardMaterial color="#b91c1c" roughness={0.32} metalness={0.3} />
          </mesh>
          {/* Dark motor housing & cap */}
          <mesh position={[0, 0.34, 0]}>
            <cylinderGeometry args={[0.3, 0.34, 0.2, 20]} />
            <meshStandardMaterial color="#1f2937" roughness={0.45} metalness={0.5} />
          </mesh>
          <mesh position={[0, 0.45, -0.05]}>
            <cylinderGeometry args={[0.16, 0.18, 0.08, 16]} />
            <meshStandardMaterial color="#0f172a" roughness={0.4} metalness={0.6} />
          </mesh>

          {/* 4 Rubber Wheels (shared geometry/material) */}
          {MOWER_WHEEL_POSITIONS.map((pos, idx) => (
            <mesh
              key={idx}
              geometry={shared.wheelGeo}
              material={shared.wheelMat}
              position={pos}
              rotation={[0, 0, Math.PI / 2]}
            />
          ))}

          {/* Silver tubular push-handle */}
          <group position={[0, 0.08, 0.62]} rotation={[0.52, 0, 0]}>
            <mesh position={[-0.38, 0.72, 0]}>
              <cylinderGeometry args={[0.035, 0.035, 1.5, 10]} />
              <meshStandardMaterial color="#cbd5e1" roughness={0.25} metalness={0.8} />
            </mesh>
            <mesh position={[0.38, 0.72, 0]}>
              <cylinderGeometry args={[0.035, 0.035, 1.5, 10]} />
              <meshStandardMaterial color="#cbd5e1" roughness={0.25} metalness={0.8} />
            </mesh>
            {/* Mid crossbar */}
            <mesh position={[0, 0.72, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.03, 0.03, 0.78, 10]} />
              <meshStandardMaterial color="#94a3b8" roughness={0.3} metalness={0.75} />
            </mesh>
            {/* Top grip bar */}
            <mesh position={[0, 1.46, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.042, 0.042, 0.82, 12]} />
              <meshStandardMaterial color="#cbd5e1" roughness={0.25} metalness={0.85} />
            </mesh>
          </group>

          {/* Fast-spinning metallic dual-edge blade */}
          <group ref={bladeRef} position={[0, -0.16, 0]}>
            <mesh>
              <cylinderGeometry args={[0.2, 0.2, 0.08, 16]} />
              <meshStandardMaterial color="#475569" roughness={0.3} metalness={0.8} />
            </mesh>
            <mesh>
              <boxGeometry args={[1.75, 0.04, 0.16]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.2} metalness={0.9} />
            </mesh>
            <mesh position={[0.78, 0, 0.05]} rotation={[0.22, 0, 0]}>
              <boxGeometry args={[0.28, 0.03, 0.08]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.18} metalness={0.92} />
            </mesh>
            <mesh position={[-0.78, 0, -0.05]} rotation={[-0.22, 0, 0]}>
              <boxGeometry args={[0.28, 0.03, 0.08]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.18} metalness={0.92} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.88, 0.03, 8, 36]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={accentColor}
                emissiveIntensity={1.2}
                transparent
                opacity={0.45}
              />
            </mesh>
          </group>
        </group>

        {/* Orbiting 3D Sculpted Weed Monsters (shared geometries/materials) */}
        {WEED_MONSTER_SLOTS.map((slot, idx) => (
          <group
            key={idx}
            ref={(el) => {
              monsterRefs.current[idx] = el;
            }}
            position={[
              Math.cos(slot.angleOffset) * slot.radius,
              -0.32,
              Math.sin(slot.angleOffset) * slot.radius,
            ]}
            rotation={[0, -slot.angleOffset, 0]}
          >
            <WeedMonster3D
              scale={slot.scale}
              resources={shared}
              onLeftLeavesRef={(el) => {
                leftLeavesRefs.current[idx] = el;
              }}
              onRightLeavesRef={(el) => {
                rightLeavesRefs.current[idx] = el;
              }}
            />
          </group>
        ))}

        {/* Instanced floating grass clippings (1 draw call) */}
        <instancedMesh
          ref={clipInstRef}
          args={[shared.clipGeo, shared.clipMat, GRASS_CLIPPINGS.length]}
        />
      </group>
    </group>
  );
}

const RUBBLE_SLOTS = [
  { pos: [-2.35, -0.25, -1.1], size: 0.24, side: 'blue' },
  { pos: [-2.25, -0.45, 1.05], size: 0.2, side: 'blue' },
  { pos: [-1.4, -0.78, 1.55], size: 0.22, side: 'blue' },
  { pos: [-0.85, -0.68, -1.6], size: 0.18, side: 'blue' },
  { pos: [2.32, -0.22, -1.0], size: 0.26, side: 'red' },
  { pos: [2.2, -0.5, 1.15], size: 0.2, side: 'red' },
  { pos: [1.35, -0.8, 1.5], size: 0.22, side: 'red' },
  { pos: [0.9, -0.7, -1.55], size: 0.19, side: 'red' },
];

const SAKURA_PETALS = Array.from({ length: 12 }, (_, i) => ({
  x: ((i * 0.73) % 3.6) - 1.8,
  z: ((i * 1.19) % 2.4) - 1.2,
  phase: i * 0.42,
  color: i % 2 === 0 ? '#fbcfe8' : '#f472b6',
}));

function BrawlerPawn({ bodyColor, accentColor, facing = 1, shared, fistLeftRef, fistRightRef }) {
  return (
    <group rotation={[0, facing === 1 ? Math.PI / 2 : -Math.PI / 2, 0]}>
      {/* Torso */}
      <mesh geometry={shared.torsoGeo} position={[0, 0.34, 0]}>
        <meshStandardMaterial color={bodyColor} roughness={0.32} metalness={0.35} />
      </mesh>
      {/* Head */}
      <mesh geometry={shared.headGeo} material={shared.headMat} position={[0, 0.78, 0]} />
      {/* Glowing visor */}
      <mesh geometry={shared.visorGeo} position={[0, 0.8, 0.17]}>
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.5}
        />
      </mesh>
      {/* Detached floating punch fists */}
      <mesh ref={fistLeftRef} geometry={shared.fistGeo} position={[-0.36, 0.42, 0.22]}>
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.65}
          roughness={0.25}
        />
      </mesh>
      <mesh ref={fistRightRef} geometry={shared.fistGeo} position={[0.36, 0.46, 0.26]}>
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.65}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

export function DemolitionStage({ accentColor, reducedMotion }) {
  const stageRef = useRef();
  const blueRef = useRef();
  const redRef = useRef();
  const blueFistLRef = useRef();
  const blueFistRRef = useRef();
  const redFistLRef = useRef();
  const redFistRRef = useRef();
  const shockRef = useRef();
  const shockMatRef = useRef();
  const ballRef = useRef();
  const ballRingARef = useRef();
  const ballRingBRef = useRef();
  const rubbleRefs = useRef([]);
  const petalInstRef = useRef();

  const shared = useMemo(
    () => ({
      torsoGeo: new THREE.CylinderGeometry(0.2, 0.28, 0.56, 16),
      headGeo: new THREE.SphereGeometry(0.22, 16, 16),
      headMat: new THREE.MeshStandardMaterial({
        color: '#f8fafc',
        roughness: 0.28,
        metalness: 0.15,
      }),
      visorGeo: new THREE.BoxGeometry(0.26, 0.08, 0.1),
      fistGeo: new THREE.SphereGeometry(0.13, 14, 14),
      rubbleGeo: new THREE.DodecahedronGeometry(1, 0),
      rubbleBlueMat: new THREE.MeshStandardMaterial({
        color: '#1e293b',
        emissive: '#38bdf8',
        emissiveIntensity: 0.45,
        roughness: 0.55,
        metalness: 0.3,
      }),
      rubbleRedMat: new THREE.MeshStandardMaterial({
        color: '#1e293b',
        emissive: '#f43f5e',
        emissiveIntensity: 0.45,
        roughness: 0.55,
        metalness: 0.3,
      }),
      petalGeo: new THREE.PlaneGeometry(0.1, 0.06),
      petalMat: new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide }),
    }),
    [],
  );

  useEffect(() => {
    return () => {
      disposeResources(shared);
    };
  }, [shared]);

  useEffect(() => {
    const inst = petalInstRef.current;
    if (!inst) return;
    SAKURA_PETALS.forEach((petal, idx) => {
      const drop = petal.phase % 2.8;
      TEMP_DUMMY.position.set(petal.x, 1.7 - drop, petal.z);
      TEMP_DUMMY.rotation.set(petal.phase * 1.6, petal.phase * 1.1, 0);
      TEMP_DUMMY.scale.set(1, 1, 1);
      TEMP_DUMMY.updateMatrix();
      inst.setMatrixAt(idx, TEMP_DUMMY.matrix);
      inst.setColorAt(idx, TEMP_COLOR.set(petal.color));
    });
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;

    if (stageRef.current) {
      stageRef.current.rotation.y = Math.sin(t * 0.45) * 0.3;
    }

    // Parabolic energy-ball volley between Blue (-0.92) and Red (+0.92)
    const cycle = (t * 0.72) % 2;
    const toRed = cycle < 1;
    const p = toRed ? cycle : cycle - 1;
    const ballX = THREE.MathUtils.lerp(toRed ? -0.92 : 0.92, toRed ? 0.92 : -0.92, p);
    const ballY = 0.05 + Math.sin(p * Math.PI) * 0.85;
    const ballZ = (toRed ? 1 : -1) * Math.sin(p * Math.PI) * 0.18;

    if (ballRef.current) {
      ballRef.current.position.set(ballX, ballY, ballZ);
    }
    if (ballRingARef.current) {
      ballRingARef.current.rotation.z += delta * 6.5;
      ballRingARef.current.rotation.x += delta * 2.1;
    }
    if (ballRingBRef.current) {
      ballRingBRef.current.rotation.y -= delta * 5.2;
      ballRingBRef.current.rotation.z -= delta * 3.0;
    }

    // Deflect strike/recoil lunge when ball bounces off each side
    const hitLeft = toRed && p < 0.25;
    const hitRight = !toRed && p < 0.25;
    const hitP = p / 0.25;
    const strikeCurve = Math.sin(hitP * Math.PI);

    if (blueRef.current) {
      blueRef.current.position.x = -1.2 + (hitLeft ? strikeCurve * 0.14 : 0);
      blueRef.current.rotation.z = hitLeft ? -strikeCurve * 0.2 : 0;
    }
    if (redRef.current) {
      redRef.current.position.x = 1.2 - (hitRight ? strikeCurve * 0.14 : 0);
      redRef.current.rotation.z = hitRight ? strikeCurve * 0.2 : 0;
    }
    if (blueFistLRef.current) blueFistLRef.current.position.z = hitLeft ? 0.52 : 0.22;
    if (blueFistRRef.current) blueFistRRef.current.position.z = hitLeft ? 0.58 : 0.26;
    if (redFistLRef.current) redFistLRef.current.position.z = hitRight ? 0.58 : 0.22;
    if (redFistRRef.current) redFistRRef.current.position.z = hitRight ? 0.52 : 0.26;

    // Hit-point shockwave ring on each deflection
    if (shockRef.current && shockMatRef.current) {
      if (p < 0.42) {
        const sp = p / 0.42;
        shockRef.current.visible = true;
        shockRef.current.position.set(toRed ? -0.92 : 0.92, 0.05, 0);
        shockRef.current.scale.setScalar(0.4 + sp * 1.45);
        shockMatRef.current.opacity = Math.max(0, (1 - sp) * 0.9);
      } else {
        shockRef.current.visible = false;
      }
    }

    rubbleRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      mesh.position.y = RUBBLE_SLOTS[idx].pos[1] + Math.sin(t * 1.7 + idx * 0.9) * 0.1;
      mesh.rotation.x += delta * 0.45;
      mesh.rotation.y += delta * 0.55;
    });

    const petalInst = petalInstRef.current;
    if (petalInst) {
      SAKURA_PETALS.forEach((petal, idx) => {
        const drop = (t * 0.55 + petal.phase) % 2.8;
        TEMP_DUMMY.position.set(
          petal.x + Math.sin(t * 1.3 + idx) * 0.22,
          1.7 - drop,
          petal.z + Math.cos(t * 1.1 + idx) * 0.15,
        );
        TEMP_DUMMY.rotation.set(t * 1.6 + idx, t * 1.1 + idx, 0);
        TEMP_DUMMY.scale.set(1, 1, 1);
        TEMP_DUMMY.updateMatrix();
        petalInst.setMatrixAt(idx, TEMP_DUMMY.matrix);
      });
      petalInst.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group rotation={[0.34, 0, 0]}>
      <group ref={stageRef}>
        {/* Split Blue-vs-Red Arena Slab */}
        <group position={[0, -0.58, 0]}>
          <mesh position={[-0.96, 0, 0]}>
            <boxGeometry args={[1.9, 0.22, 2.5]} />
            <meshStandardMaterial color="#1d4ed8" roughness={0.42} metalness={0.35} />
          </mesh>
          <mesh position={[-0.96, 0.11, 1.24]}>
            <boxGeometry args={[1.9, 0.04, 0.05]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2} />
          </mesh>

          <mesh position={[0.96, 0, 0]}>
            <boxGeometry args={[1.9, 0.22, 2.5]} />
            <meshStandardMaterial color="#b91c1c" roughness={0.42} metalness={0.35} />
          </mesh>
          <mesh position={[0.96, 0.11, 1.24]}>
            <boxGeometry args={[1.9, 0.04, 0.05]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={1.2}
            />
          </mesh>

          {/* Center battle divider */}
          <mesh position={[0, 0.01, 0]}>
            <boxGeometry args={[0.06, 0.24, 2.52]} />
            <meshStandardMaterial color="#e0f2fe" emissive="#38bdf8" emissiveIntensity={1.5} />
          </mesh>
        </group>

        {/* Blue Fighter */}
        <group ref={blueRef} position={[-1.2, -0.47, 0]}>
          <BrawlerPawn
            bodyColor="#1d4ed8"
            accentColor="#38bdf8"
            facing={1}
            shared={shared}
            fistLeftRef={blueFistLRef}
            fistRightRef={blueFistRRef}
          />
        </group>

        {/* Red Fighter */}
        <group ref={redRef} position={[1.2, -0.47, 0]}>
          <BrawlerPawn
            bodyColor="#b91c1c"
            accentColor={accentColor}
            facing={-1}
            shared={shared}
            fistLeftRef={redFistLRef}
            fistRightRef={redFistRRef}
          />
        </group>

        {/* Demolition energy ball volleying between fighters */}
        <group ref={ballRef} position={[0, 0.65, 0]}>
          <mesh>
            <sphereGeometry args={[0.24, 20, 20]} />
            <meshStandardMaterial
              color="#0c4a6e"
              emissive="#0e7490"
              emissiveIntensity={0.7}
              roughness={0.18}
              metalness={0.65}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.31, 18, 18]} />
            <meshStandardMaterial
              color="#2dd4bf"
              emissive="#06b6d4"
              emissiveIntensity={1.4}
              transparent
              opacity={0.32}
            />
          </mesh>
          <mesh ref={ballRingARef} rotation={[0.5, 0.2, 0]}>
            <torusGeometry args={[0.36, 0.022, 10, 36]} />
            <meshStandardMaterial
              color="#2dd4bf"
              emissive="#2dd4bf"
              emissiveIntensity={1.8}
            />
          </mesh>
          <mesh ref={ballRingBRef} rotation={[-0.6, 0.8, 0.3]}>
            <torusGeometry args={[0.36, 0.022, 10, 36]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={1.8}
            />
          </mesh>
        </group>

        {/* Deflection hit-point shockwave ring */}
        <mesh ref={shockRef} position={[-0.92, 0.05, 0]} rotation={[0, Math.PI / 2, 0]} visible={false}>
          <torusGeometry args={[0.42, 0.036, 12, 36]} />
          <meshStandardMaterial
            ref={shockMatRef}
            color="#99f6e4"
            emissive="#2dd4bf"
            emissiveIntensity={1.8}
            transparent
            opacity={0}
          />
        </mesh>

        {/* Floating perimeter rubble chunks (shared geometry/materials) */}
        {RUBBLE_SLOTS.map((slot, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              rubbleRefs.current[idx] = el;
            }}
            geometry={shared.rubbleGeo}
            material={slot.side === 'blue' ? shared.rubbleBlueMat : shared.rubbleRedMat}
            position={slot.pos}
            scale={slot.size}
          />
        ))}

        {/* Instanced drifting sakura petals (1 draw call) */}
        <instancedMesh
          ref={petalInstRef}
          args={[shared.petalGeo, shared.petalMat, SAKURA_PETALS.length]}
        />
      </group>
    </group>
  );
}

const HEATMAP_COLS = 16;
const HEATMAP_ROWS = 9;
const HEATMAP_COUNT = HEATMAP_COLS * HEATMAP_ROWS;
const PITCH_W = 3.84;
const PITCH_D = 2.34;
const CELL_W = PITCH_W / HEATMAP_COLS;
const CELL_D = PITCH_D / HEATMAP_ROWS;

const HEATMAP_CELLS = Array.from({ length: HEATMAP_COUNT }, (_, i) => {
  const col = i % HEATMAP_COLS;
  const row = Math.floor(i / HEATMAP_COLS);
  return {
    x: -PITCH_W * 0.5 + (col + 0.5) * CELL_W,
    z: -PITCH_D * 0.5 + (row + 0.5) * CELL_D,
  };
});

// 4-4-2 base formation matching Game.hpp (normalized to pitch coords)
const TEAM_BASE_SLOTS = [
  // Red (team 0, left -> right)
  { team: 0, isGk: true, x: -1.72, z: 0 },
  { team: 0, isGk: false, x: -1.25, z: -0.78 },
  { team: 0, isGk: false, x: -1.25, z: -0.26 },
  { team: 0, isGk: false, x: -1.25, z: 0.26 },
  { team: 0, isGk: false, x: -1.25, z: 0.78 },
  { team: 0, isGk: false, x: -0.62, z: -0.78 },
  { team: 0, isGk: false, x: -0.62, z: -0.26 },
  { team: 0, isGk: false, x: -0.62, z: 0.26 },
  { team: 0, isGk: false, x: -0.62, z: 0.78 },
  { team: 0, isGk: false, x: -0.15, z: -0.35 },
  { team: 0, isGk: false, x: -0.15, z: 0.35 },
  // Blue (team 1, right -> left)
  { team: 1, isGk: true, x: 1.72, z: 0 },
  { team: 1, isGk: false, x: 1.25, z: -0.78 },
  { team: 1, isGk: false, x: 1.25, z: -0.26 },
  { team: 1, isGk: false, x: 1.25, z: 0.26 },
  { team: 1, isGk: false, x: 1.25, z: 0.78 },
  { team: 1, isGk: false, x: 0.62, z: -0.78 },
  { team: 1, isGk: false, x: 0.62, z: -0.26 },
  { team: 1, isGk: false, x: 0.62, z: 0.26 },
  { team: 1, isGk: false, x: 0.62, z: 0.78 },
  { team: 1, isGk: false, x: 0.15, z: -0.35 },
  { team: 1, isGk: false, x: 0.15, z: 0.35 },
];

// Scripted passing waypoints showcasing ground passes, through balls, and lobs
const PASS_WAYPOINTS = [
  [-0.62, -0.26, 0.25],
  [0.18, -0.65, 0.78],
  [0.85, -0.25, 0.62],
  [0.15, 0.45, 0.35],
  [-0.68, 0.68, 0.85],
  [-0.15, 0.0, 0.45],
];

const PLAYER_XS = new Float32Array(TEAM_BASE_SLOTS.length);
const PLAYER_ZS = new Float32Array(TEAM_BASE_SLOTS.length);

const COLOR_RED_HEAT = new THREE.Color('#ef4444');
const COLOR_BLUE_HEAT = new THREE.Color('#3b82f6');
const COLOR_GRASS = new THREE.Color('#15803d');

export function FootballAIStage({ accentColor = '#22c55e', reducedMotion }) {
  const stageRef = useRef();
  const heatInstRef = useRef();
  const playerInstRef = useRef();
  const ballRef = useRef();
  const shadowRef = useRef();

  const shared = useMemo(
    () => ({
      heatGeo: new THREE.PlaneGeometry(CELL_W * 0.96, CELL_D * 0.96),
      heatMat: new THREE.MeshBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.48,
      }),
      playerGeo: new THREE.CylinderGeometry(0.085, 0.095, 0.16, 14),
      playerMat: new THREE.MeshStandardMaterial({
        color: '#ffffff',
        roughness: 0.32,
        metalness: 0.2,
      }),
      lineMat: new THREE.MeshBasicMaterial({ color: '#e2e8f0' }),
    }),
    [],
  );

  useEffect(() => {
    return () => {
      disposeResources(shared);
    };
  }, [shared]);

  const updateSimulationVisuals = useMemo(
    () => (t) => {
      const heatInst = heatInstRef.current;
      const playerInst = playerInstRef.current;
      if (!heatInst || !playerInst) return;

      // Scripted ball pass arc
      const segLen = PASS_WAYPOINTS.length;
      const cycle = (t * 0.7) % segLen;
      const idxA = Math.floor(cycle);
      const idxB = (idxA + 1) % segLen;
      const p = cycle - idxA;
      const wpA = PASS_WAYPOINTS[idxA];
      const wpB = PASS_WAYPOINTS[idxB];
      const ballX = THREE.MathUtils.lerp(wpA[0], wpB[0], p);
      const ballZ = THREE.MathUtils.lerp(wpA[1], wpB[1], p);
      const ballY = 0.16 + Math.sin(p * Math.PI) * wpB[2];

      if (ballRef.current) {
        ballRef.current.position.set(ballX, ballY, ballZ);
      }
      if (shadowRef.current) {
        shadowRef.current.position.set(ballX, 0.09, ballZ);
        const s = 1 + (ballY - 0.16) * 0.55;
        shadowRef.current.scale.set(s, s, 1);
      }

      // Shift 4-4-2 formations dynamically toward the ball
      for (let i = 0; i < TEAM_BASE_SLOTS.length; i += 1) {
        const slot = TEAM_BASE_SLOTS[i];
        const pull = slot.isGk ? 0.12 : 0.32;
        const px = THREE.MathUtils.clamp(
          slot.x + ballX * (slot.isGk ? 0.04 : 0.38) + Math.sin(t * 1.1 + i * 1.7) * (slot.isGk ? 0.03 : 0.12),
          -1.78,
          1.78,
        );
        const pz = THREE.MathUtils.clamp(
          slot.z + ballZ * pull + Math.cos(t * 0.9 + i * 1.3) * (slot.isGk ? 0.18 : 0.1),
          -1.02,
          1.02,
        );
        PLAYER_XS[i] = px;
        PLAYER_ZS[i] = pz;

        TEMP_DUMMY.position.set(px, 0.16, pz);
        TEMP_DUMMY.rotation.set(0, 0, 0);
        TEMP_DUMMY.scale.set(1, 1, 1);
        TEMP_DUMMY.updateMatrix();
        playerInst.setMatrixAt(i, TEMP_DUMMY.matrix);
      }
      playerInst.instanceMatrix.needsUpdate = true;

      // Update 16x9 Influence Map heatmap colors
      for (let c = 0; c < HEATMAP_COUNT; c += 1) {
        const cell = HEATMAP_CELLS[c];
        let inf = 0;
        for (let i = 0; i < TEAM_BASE_SLOTS.length; i += 1) {
          const dx = cell.x - PLAYER_XS[i];
          const dz = cell.z - PLAYER_ZS[i];
          const distSq = dx * dx + dz * dz;
          if (distSq < 0.72) {
            const weight = 1 - Math.sqrt(distSq) / 0.85;
            inf += TEAM_BASE_SLOTS[i].team === 0 ? weight : -weight;
          }
        }
        const norm = THREE.MathUtils.clamp(inf * 0.65, -1, 1);
        if (norm >= 0) {
          TEMP_COLOR.copy(COLOR_GRASS).lerp(COLOR_RED_HEAT, norm);
        } else {
          TEMP_COLOR.copy(COLOR_GRASS).lerp(COLOR_BLUE_HEAT, -norm);
        }
        heatInst.setColorAt(c, TEMP_COLOR);
      }
      if (heatInst.instanceColor) heatInst.instanceColor.needsUpdate = true;
    },
    [],
  );

  // Initialize heatmap cell matrices, player colors, and frame-1 state
  useEffect(() => {
    const heatInst = heatInstRef.current;
    const playerInst = playerInstRef.current;
    if (!heatInst || !playerInst) return;

    HEATMAP_CELLS.forEach((cell, idx) => {
      TEMP_DUMMY.position.set(cell.x, 0.082, cell.z);
      TEMP_DUMMY.rotation.set(-Math.PI / 2, 0, 0);
      TEMP_DUMMY.scale.set(1, 1, 1);
      TEMP_DUMMY.updateMatrix();
      heatInst.setMatrixAt(idx, TEMP_DUMMY.matrix);
    });
    heatInst.instanceMatrix.needsUpdate = true;

    TEAM_BASE_SLOTS.forEach((slot, idx) => {
      const hex = slot.isGk
        ? slot.team === 0
          ? '#f472b6'
          : '#2dd4bf'
        : slot.team === 0
          ? '#ef4444'
          : '#3b82f6';
      playerInst.setColorAt(idx, TEMP_COLOR.set(hex));
    });
    if (playerInst.instanceColor) playerInst.instanceColor.needsUpdate = true;

    updateSimulationVisuals(1.3);
  }, [updateSimulationVisuals]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (stageRef.current) {
      stageRef.current.rotation.y = Math.sin(t * 0.45) * 0.28;
    }
    updateSimulationVisuals(t);
  });

  return (
    <group rotation={[0.56, 0, 0]}>
      <group ref={stageRef}>
        {/* Pitch slab */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[PITCH_W + 0.16, 0.14, PITCH_D + 0.16]} />
          <meshStandardMaterial color="#14532d" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.072, 0]}>
          <boxGeometry args={[PITCH_W, 0.01, PITCH_D]} />
          <meshStandardMaterial color="#15803d" roughness={0.85} />
        </mesh>

        {/* Pitch rim border */}
        <mesh position={[0, 0.078, -PITCH_D * 0.5]} material={shared.lineMat}>
          <boxGeometry args={[PITCH_W, 0.012, 0.03]} />
        </mesh>
        <mesh position={[0, 0.078, PITCH_D * 0.5]} material={shared.lineMat}>
          <boxGeometry args={[PITCH_W, 0.012, 0.03]} />
        </mesh>
        <mesh position={[-PITCH_W * 0.5, 0.078, 0]} material={shared.lineMat}>
          <boxGeometry args={[0.03, 0.012, PITCH_D]} />
        </mesh>
        <mesh position={[PITCH_W * 0.5, 0.078, 0]} material={shared.lineMat}>
          <boxGeometry args={[0.03, 0.012, PITCH_D]} />
        </mesh>
        {/* Halfway line & center circle */}
        <mesh position={[0, 0.088, 0]} material={shared.lineMat}>
          <boxGeometry args={[0.028, 0.012, PITCH_D]} />
        </mesh>
        <mesh position={[0, 0.088, 0]} rotation={[Math.PI / 2, 0, 0]} material={shared.lineMat}>
          <torusGeometry args={[0.42, 0.015, 8, 36]} />
        </mesh>

        {/* Left & Right 3D goal frames */}
        {[-1, 1].map((side) => (
          <group key={side} position={[side * (PITCH_W * 0.5 + 0.08), 0.16, 0]}>
            <mesh position={[0, 0, -0.34]} material={shared.lineMat}>
              <boxGeometry args={[0.16, 0.18, 0.03]} />
            </mesh>
            <mesh position={[0, 0, 0.34]} material={shared.lineMat}>
              <boxGeometry args={[0.16, 0.18, 0.03]} />
            </mesh>
            <mesh position={[0, 0.09, 0]} material={shared.lineMat}>
              <boxGeometry args={[0.16, 0.03, 0.7]} />
            </mesh>
            <mesh position={[side * 0.08, 0, 0]}>
              <boxGeometry args={[0.02, 0.18, 0.68]} />
              <meshStandardMaterial
                color={side === -1 ? '#ef4444' : '#3b82f6'}
                emissive={side === -1 ? '#ef4444' : '#3b82f6'}
                emissiveIntensity={0.85}
                transparent
                opacity={0.45}
              />
            </mesh>
          </group>
        ))}

        {/* Accent outer glow edge */}
        <mesh position={[0, 0.01, PITCH_D * 0.5 + 0.085]}>
          <boxGeometry args={[PITCH_W + 0.16, 0.035, 0.025]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.1} />
        </mesh>

        {/* Instanced 16x9 Influence Map heatmap (1 draw call) */}
        <instancedMesh
          ref={heatInstRef}
          args={[shared.heatGeo, shared.heatMat, HEATMAP_COUNT]}
        />

        {/* Instanced 22 Player tokens (1 draw call) */}
        <instancedMesh
          ref={playerInstRef}
          args={[shared.playerGeo, shared.playerMat, TEAM_BASE_SLOTS.length]}
        />

        {/* Ball ground shadow */}
        <mesh ref={shadowRef} position={[0, 0.09, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.095, 16]} />
          <meshBasicMaterial color="#000000" transparent opacity={0.45} />
        </mesh>

        {/* Arcing 3D Football */}
        <mesh ref={ballRef} position={[0, 0.45, 0]}>
          <sphereGeometry args={[0.095, 16, 16]} />
          <meshStandardMaterial
            color="#f8fafc"
            emissive="#ffffff"
            emissiveIntensity={0.28}
            roughness={0.28}
          />
        </mesh>
      </group>
    </group>
  );
}
