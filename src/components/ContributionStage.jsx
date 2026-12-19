import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { buildContributionRingLayout, hashString } from '../lib/contributionLayout';

const ISLAND_SEGMENTS = 56;
const GROWTH_DURATION = 0.95;

// Palette stops for nocturnal bioluminescent forest
const LOWER_CANOPY_LOW = new THREE.Color('#0b2f3d');
const LOWER_CANOPY_HIGH = new THREE.Color('#0f9e8e');
const UPPER_CANOPY_LOW = new THREE.Color('#134e5e');
const UPPER_CANOPY_HIGH = new THREE.Color('#38e2cf');
const TIP_LOW = new THREE.Color('#14566a');
const TIP_MID = new THREE.Color('#2dd4bf');
const TIP_HIGH = new THREE.Color('#bae6fd');

// Enhanced forest 0-day palettes (understory, mushrooms, lagoons, fireflies)
const SHRUB_LOW = new THREE.Color('#0c3339');
const SHRUB_HIGH = new THREE.Color('#135d58');
const MUSHROOM_CYAN_LOW = new THREE.Color('#168a98');
const MUSHROOM_CYAN_HIGH = new THREE.Color('#22b8a6');
const MUSHROOM_VIOLET_LOW = new THREE.Color('#6366f1');
const MUSHROOM_VIOLET_HIGH = new THREE.Color('#818cf8');
const MUSHROOM_AMBER_LOW = new THREE.Color('#b45309');
const MUSHROOM_AMBER_HIGH = new THREE.Color('#d97706');
const WATER_LOW = new THREE.Color('#0b3d5e');
const WATER_HIGH = new THREE.Color('#0e6e88');
const LILY_LOW = new THREE.Color('#0f766e');
const LILY_HIGH = new THREE.Color('#14b8a6');
const FIREFLY_CYAN = new THREE.Color('#67e8f9');
const FIREFLY_MINT = new THREE.Color('#5eead4');
const FIREFLY_GOLD = new THREE.Color('#fbbf24');

const FIREFLY_VERTEX_SHADER = `
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aSize;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;

  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    float hNorm = fract(aPhase / 6.2831853 + uTime * aSpeed * 0.12);
    vec3 p = position;
    p.y = 0.06 + hNorm * 0.44;
    p.x += sin(uTime * aSpeed * 1.15 + aPhase) * 0.045;
    p.z += cos(uTime * aSpeed * 0.92 + aPhase * 1.3) * 0.045;

    float env = smoothstep(0.0, 0.18, hNorm) * smoothstep(1.0, 0.72, hNorm);
    float pulse = 0.55 + 0.45 * sin(uTime * 2.2 + aPhase * 2.0);
    vAlpha = env * pulse;
    vColor = aColor;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aSize * uPixelRatio * (18.0 / max(1.0, -mvPos.z));
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FIREFLY_FRAGMENT_SHADER = `
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    float mask = smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(vColor, mask * vAlpha * 0.85);
  }
`;

function easeOutCubic(t) {
  const clamped = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - clamped, 3);
}

function createIslandRingGeometry() {
  // Ordered inner-top -> inner-wall -> underside keel -> outer-bevel -> outer-top -> inner-top
  // (counter-clockwise in r-y plane) so LatheGeometry outward normals point +Y on top
  // and outward/downward on the rocky underside keel.
  const profile = [
    new THREE.Vector2(1.2, 0.0),
    new THREE.Vector2(1.18, -0.14),
    new THREE.Vector2(1.36, -0.34),
    new THREE.Vector2(1.82, -0.58),
    new THREE.Vector2(2.24, -0.32),
    new THREE.Vector2(2.43, -0.09),
    new THREE.Vector2(2.38, 0.0),
    new THREE.Vector2(1.2, 0.0),
  ];

  const geo = new THREE.LatheGeometry(profile, ISLAND_SEGMENTS);
  const pos = geo.attributes.position;

  // Add subtle deterministic rocky crags to the underside keel while keeping top (y === 0) flat.
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (y >= -0.02) continue;

    // Quantize angle so the seam vertices share identical displacement.
    const angleKey = Math.round((Math.atan2(z, x) / (Math.PI * 2)) * ISLAND_SEGMENTS) % ISLAND_SEGMENTS;
    const yKey = Math.round(y * 20);
    const nY = hashString(`keel-y:${angleKey}:${yKey}`) * 2 - 1;
    const nR = hashString(`keel-r:${angleKey}:${yKey}`) * 2 - 1;

    const r = Math.hypot(x, z);
    const rScale = r > 0 ? (r + nR * 0.045) / r : 1;
    const yOffset = nY * (Math.abs(y) > 0.2 ? 0.075 : 0.025);

    pos.setXYZ(i, x * rScale, y + yOffset, z * rScale);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function ForestIslandRing({
  layout,
  accentColor,
  reducedMotion,
  interactive,
  onHoverDay,
}) {
  const spinGroupRef = useRef();
  const trunksRef = useRef();
  const lowerCanopyRef = useRef();
  const upperCanopyRef = useRef();
  const glowTipsRef = useRef();
  const shrubsRef = useRef();
  const mushroomStemsRef = useRef();
  const mushroomCapsRef = useRef();
  const waterRef = useRef();
  const lilyPadsRef = useRef();
  const fireflyPointsRef = useRef();

  const growthRef = useRef(reducedMotion ? 1 : 0);
  const settledRef = useRef(false);
  const hoveredIdRef = useRef(null);

  const dummyRef = useRef(new THREE.Object3D());
  const colorRef = useRef(new THREE.Color());
  const accentObj = useMemo(() => new THREE.Color(accentColor), [accentColor]);

  const {
    activeCells,
    waterCells = [],
    lilyPadCells = [],
    shrubCells = [],
    mushroomCells = [],
    fireflyCells = [],
    summary,
  } = layout;
  const activeCount = activeCells.length;
  const waterCount = waterCells.length;
  const lilyCount = lilyPadCells.length;
  const shrubCount = shrubCells.length;
  const mushroomCount = mushroomCells.length;
  const fireflyCount = fireflyCells.length;
  const weekDenom = Math.max(summary.weekCount, 1);

  const geometries = useMemo(() => {
    return {
      island: createIslandRingGeometry(),
      innerRim: new THREE.TorusGeometry(1.19, 0.015, 10, 72),
      outerRim: new THREE.TorusGeometry(2.39, 0.009, 8, 72),
      trunk: new THREE.CylinderGeometry(0.012, 0.022, 1, 5),
      lowerCanopy: new THREE.ConeGeometry(0.108, 1, 6),
      upperCanopy: new THREE.ConeGeometry(0.076, 1, 6),
      glowTip: new THREE.OctahedronGeometry(0.019, 0),
      shrub: new THREE.DodecahedronGeometry(0.056, 0),
      mushroomStem: new THREE.CylinderGeometry(0.006, 0.009, 1, 5),
      mushroomCap: new THREE.SphereGeometry(0.028, 7, 5, 0, Math.PI * 2, 0, Math.PI * 0.58),
      water: new THREE.CylinderGeometry(0.148, 0.148, 0.012, 6),
      lilyPad: new THREE.CylinderGeometry(0.042, 0.042, 0.009, 6),
    };
  }, []);

  const fireflyResources = useMemo(() => {
    if (fireflyCount === 0) return null;
    const positions = new Float32Array(fireflyCount * 3);
    const phases = new Float32Array(fireflyCount);
    const speeds = new Float32Array(fireflyCount);
    const sizes = new Float32Array(fireflyCount);
    const colors = new Float32Array(fireflyCount * 3);
    const c = new THREE.Color();

    for (let i = 0; i < fireflyCount; i += 1) {
      const f = fireflyCells[i];
      positions[i * 3] = f.x;
      positions[i * 3 + 1] = 0.18;
      positions[i * 3 + 2] = f.z;
      phases[i] = f.phase;
      speeds[i] = f.speed;
      sizes[i] = f.size;

      if (f.colorMix > 0.78) {
        c.copy(FIREFLY_GOLD);
      } else if (f.colorMix > 0.35) {
        c.copy(FIREFLY_CYAN);
      } else {
        c.copy(FIREFLY_MINT);
      }
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    const pixelRatio = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: reducedMotion ? 1.4 : 0 },
        uPixelRatio: { value: pixelRatio },
      },
      vertexShader: FIREFLY_VERTEX_SHADER,
      fragmentShader: FIREFLY_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return { geometry, material };
  }, [fireflyCells, fireflyCount, reducedMotion]);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((geo) => geo.dispose());
    };
  }, [geometries]);

  useEffect(() => {
    return () => {
      if (fireflyResources) {
        fireflyResources.geometry.dispose();
        fireflyResources.material.dispose();
      }
    };
  }, [fireflyResources]);

  const applyTreeMatrices = useCallback(
    (progress) => {
      const trunks = trunksRef.current;
      const lowers = lowerCanopyRef.current;
      const uppers = upperCanopyRef.current;
      const tips = glowTipsRef.current;
      if (!trunks || !lowers || !uppers || !tips || activeCount === 0) return;

      const dummy = dummyRef.current;

      for (let i = 0; i < activeCount; i += 1) {
        const cell = activeCells[i];
        const delay = (cell.weekIndex / weekDenom) * 0.35;
        const localT = progress >= 1 ? 1 : easeOutCubic((progress - delay) / (1 - 0.35));
        const s = Math.max(0.001, localT);

        const totalH = cell.height;
        const trunkH = totalH * 0.24;
        const lowerH = totalH * 0.56;
        const upperH = totalH * 0.48;
        const widthScale = 0.72 + cell.heightNorm * 0.62 + (cell.seed - 0.5) * 0.16;

        // Trunk
        dummy.position.set(cell.x, (trunkH * 0.5) * s, cell.z);
        dummy.rotation.set(0, cell.rotationY, 0);
        dummy.scale.set(widthScale * s, Math.max(0.001, trunkH * s), widthScale * s);
        dummy.updateMatrix();
        trunks.setMatrixAt(i, dummy.matrix);

        // Lower canopy cone
        const lowerY = (trunkH * 0.62 + lowerH * 0.5) * s;
        dummy.position.set(cell.x, lowerY, cell.z);
        dummy.rotation.set(0, cell.rotationY, 0);
        dummy.scale.set(widthScale * s, Math.max(0.001, lowerH * s), widthScale * s);
        dummy.updateMatrix();
        lowers.setMatrixAt(i, dummy.matrix);

        // Upper canopy cone
        const upperY = (trunkH * 0.62 + lowerH * 0.5 + upperH * 0.5) * s;
        dummy.position.set(cell.x, upperY, cell.z);
        dummy.rotation.set(0, cell.rotationY + 0.52, 0);
        dummy.scale.set(widthScale * 0.96 * s, Math.max(0.001, upperH * s), widthScale * 0.96 * s);
        dummy.updateMatrix();
        uppers.setMatrixAt(i, dummy.matrix);

        // Glowing apex crystal tip
        const tipY = (trunkH * 0.62 + lowerH * 0.5 + upperH * 0.89) * s;
        const tipScale = (0.58 + cell.heightNorm * 0.72) * s;
        dummy.position.set(cell.x, tipY, cell.z);
        dummy.rotation.set(0.35, cell.rotationY, 0.2);
        dummy.scale.set(tipScale * 0.9, tipScale * 1.35, tipScale * 0.9);
        dummy.updateMatrix();
        tips.setMatrixAt(i, dummy.matrix);
      }

      trunks.instanceMatrix.needsUpdate = true;
      lowers.instanceMatrix.needsUpdate = true;
      uppers.instanceMatrix.needsUpdate = true;
      tips.instanceMatrix.needsUpdate = true;

      if (progress >= 1) {
        lowers.computeBoundingSphere();
        uppers.computeBoundingSphere();
      }

      const shrubs = shrubsRef.current;
      if (shrubs && shrubCount > 0) {
        for (let i = 0; i < shrubCount; i += 1) {
          const cell = shrubCells[i];
          const delay = (cell.weekIndex / weekDenom) * 0.35;
          const localT = progress >= 1 ? 1 : easeOutCubic((progress - delay) / (1 - 0.35));
          const s = Math.max(0.001, localT);
          const scaleXZ = 0.72 + cell.seed2 * 0.52;
          const scaleY = 0.45 + (cell.seed / 0.58) * 0.3;

          dummy.position.set(cell.x, 0.022 * scaleY * s, cell.z);
          dummy.rotation.set(cell.seed * 0.5, cell.rotationY, cell.seed2 * 0.5);
          dummy.scale.set(scaleXZ * s, scaleY * s, scaleXZ * s);
          dummy.updateMatrix();
          shrubs.setMatrixAt(i, dummy.matrix);
        }
        shrubs.instanceMatrix.needsUpdate = true;
        if (progress >= 1) shrubs.computeBoundingSphere();
      }

      const stems = mushroomStemsRef.current;
      const caps = mushroomCapsRef.current;
      if (stems && caps && mushroomCount > 0) {
        for (let i = 0; i < mushroomCount; i += 1) {
          const cell = mushroomCells[i];
          const delay = (cell.weekIndex / weekDenom) * 0.35;
          const localT = progress >= 1 ? 1 : easeOutCubic((progress - delay) / (1 - 0.35));
          const s = Math.max(0.001, localT);

          const stemH = 0.035 + ((cell.seed - 0.42) / 0.48) * 0.04;
          const capScale = 0.78 + cell.seed2 * 0.55;
          const offsetR = 0.032;
          const mx = cell.x + Math.cos(cell.rotationY) * offsetR;
          const mz = cell.z + Math.sin(cell.rotationY) * offsetR;

          dummy.position.set(mx, stemH * 0.5 * s, mz);
          dummy.rotation.set(0.08 * (cell.seed2 - 0.5), cell.rotationY, 0.08 * (cell.seed - 0.5));
          dummy.scale.set(s, Math.max(0.001, stemH * s), s);
          dummy.updateMatrix();
          stems.setMatrixAt(i, dummy.matrix);

          dummy.position.set(mx, stemH * 0.92 * s, mz);
          dummy.rotation.set(0.08 * (cell.seed2 - 0.5), cell.rotationY, 0.08 * (cell.seed - 0.5));
          dummy.scale.set(capScale * s, capScale * 0.85 * s, capScale * s);
          dummy.updateMatrix();
          caps.setMatrixAt(i, dummy.matrix);
        }
        stems.instanceMatrix.needsUpdate = true;
        caps.instanceMatrix.needsUpdate = true;
        if (progress >= 1) {
          stems.computeBoundingSphere();
          caps.computeBoundingSphere();
        }
      }

      const water = waterRef.current;
      if (water && waterCount > 0) {
        for (let i = 0; i < waterCount; i += 1) {
          const cell = waterCells[i];
          const delay = (cell.weekIndex / weekDenom) * 0.35;
          const localT = progress >= 1 ? 1 : easeOutCubic((progress - delay) / (1 - 0.35));
          const s = Math.max(0.001, localT);
          dummy.position.set(cell.x, 0.005, cell.z);
          dummy.rotation.set(0, -cell.angle, 0);
          dummy.scale.set(s, 1, s);
          dummy.updateMatrix();
          water.setMatrixAt(i, dummy.matrix);
        }
        water.instanceMatrix.needsUpdate = true;
        if (progress >= 1) water.computeBoundingSphere();
      }

      const lilies = lilyPadsRef.current;
      if (lilies && lilyCount > 0) {
        for (let i = 0; i < lilyCount; i += 1) {
          const cell = lilyPadCells[i];
          const delay = (cell.weekIndex / weekDenom) * 0.35;
          const localT = progress >= 1 ? 1 : easeOutCubic((progress - delay) / (1 - 0.35));
          const s = Math.max(0.001, localT);
          const padScale = 0.72 + cell.seed * 0.6;
          dummy.position.set(cell.x, 0.014, cell.z);
          dummy.rotation.set(0, cell.rotationY, 0);
          dummy.scale.set(padScale * s, 1, padScale * s);
          dummy.updateMatrix();
          lilies.setMatrixAt(i, dummy.matrix);
        }
        lilies.instanceMatrix.needsUpdate = true;
        if (progress >= 1) lilies.computeBoundingSphere();
      }
    },
    [
      activeCells,
      activeCount,
      lilyCount,
      lilyPadCells,
      mushroomCells,
      mushroomCount,
      shrubCells,
      shrubCount,
      waterCells,
      waterCount,
      weekDenom,
    ],
  );

  useLayoutEffect(() => {
    const lowers = lowerCanopyRef.current;
    const uppers = upperCanopyRef.current;
    const tips = glowTipsRef.current;
    const color = colorRef.current;

    if (lowers && uppers && tips && activeCount > 0) {
      for (let i = 0; i < activeCount; i += 1) {
        const cell = activeCells[i];
        const t = cell.heightNorm;

        color.copy(LOWER_CANOPY_LOW).lerp(LOWER_CANOPY_HIGH, Math.pow(t, 0.85));
        lowers.setColorAt(i, color);

        color.copy(UPPER_CANOPY_LOW).lerp(UPPER_CANOPY_HIGH, Math.pow(t, 0.78));
        uppers.setColorAt(i, color);

        if (t < 0.55) {
          color.copy(TIP_LOW).lerp(TIP_MID, t / 0.55);
        } else {
          color.copy(TIP_MID).lerp(TIP_HIGH, (t - 0.55) / 0.45);
        }
        tips.setColorAt(i, color);
      }

      if (lowers.instanceColor) lowers.instanceColor.needsUpdate = true;
      if (uppers.instanceColor) uppers.instanceColor.needsUpdate = true;
      if (tips.instanceColor) tips.instanceColor.needsUpdate = true;
    }

    const shrubs = shrubsRef.current;
    if (shrubs && shrubCount > 0) {
      for (let i = 0; i < shrubCount; i += 1) {
        const cell = shrubCells[i];
        color.copy(SHRUB_LOW).lerp(SHRUB_HIGH, cell.seed2);
        shrubs.setColorAt(i, color);
      }
      if (shrubs.instanceColor) shrubs.instanceColor.needsUpdate = true;
    }

    const caps = mushroomCapsRef.current;
    if (caps && mushroomCount > 0) {
      for (let i = 0; i < mushroomCount; i += 1) {
        const cell = mushroomCells[i];
        const s2 = cell.seed2;
        if (s2 < 0.55) {
          color.copy(MUSHROOM_CYAN_LOW).lerp(MUSHROOM_CYAN_HIGH, s2 / 0.55);
        } else if (s2 < 0.8) {
          color.copy(MUSHROOM_VIOLET_LOW).lerp(MUSHROOM_VIOLET_HIGH, (s2 - 0.55) / 0.25);
        } else {
          color.copy(MUSHROOM_AMBER_LOW).lerp(MUSHROOM_AMBER_HIGH, (s2 - 0.8) / 0.2);
        }
        caps.setColorAt(i, color);
      }
      if (caps.instanceColor) caps.instanceColor.needsUpdate = true;
    }

    const water = waterRef.current;
    if (water && waterCount > 0) {
      for (let i = 0; i < waterCount; i += 1) {
        const cell = waterCells[i];
        color.copy(WATER_LOW).lerp(WATER_HIGH, cell.seed);
        water.setColorAt(i, color);
      }
      if (water.instanceColor) water.instanceColor.needsUpdate = true;
    }

    const lilies = lilyPadsRef.current;
    if (lilies && lilyCount > 0) {
      for (let i = 0; i < lilyCount; i += 1) {
        const cell = lilyPadCells[i];
        color.copy(LILY_LOW).lerp(LILY_HIGH, cell.seed);
        lilies.setColorAt(i, color);
      }
      if (lilies.instanceColor) lilies.instanceColor.needsUpdate = true;
    }

    if (reducedMotion) {
      growthRef.current = 1;
      settledRef.current = true;
      applyTreeMatrices(1);
    } else {
      growthRef.current = 0;
      settledRef.current = false;
      applyTreeMatrices(0);
    }
  }, [
    activeCells,
    activeCount,
    applyTreeMatrices,
    lilyCount,
    lilyPadCells,
    mushroomCells,
    mushroomCount,
    reducedMotion,
    shrubCells,
    shrubCount,
    waterCells,
    waterCount,
  ]);

  useEffect(() => {
    return () => {
      hoveredIdRef.current = null;
      onHoverDay?.(null);
    };
  }, [onHoverDay]);

  useFrame((_, delta) => {
    const clampedDelta = Math.min(delta, 0.05);

    if (spinGroupRef.current && !reducedMotion) {
      spinGroupRef.current.rotation.y += clampedDelta * 0.14;
    }

    const fireflyMat = fireflyPointsRef.current?.material;
    if (fireflyMat && !reducedMotion) {
      fireflyMat.uniforms.uTime.value += clampedDelta;
    }

    if (!settledRef.current) {
      if (reducedMotion) {
        growthRef.current = 1;
        settledRef.current = true;
        applyTreeMatrices(1);
      } else {
        growthRef.current = Math.min(1, growthRef.current + clampedDelta / GROWTH_DURATION);
        applyTreeMatrices(growthRef.current);
        if (growthRef.current >= 1) {
          settledRef.current = true;
        }
      }
    }
  });

  const handlePointerMove = useCallback(
    (event) => {
      if (!interactive || !onHoverDay) return;
      event.stopPropagation();
      const id = event.instanceId;
      if (typeof id !== 'number' || id === hoveredIdRef.current) return;
      const cell = activeCells[id];
      if (!cell) return;
      hoveredIdRef.current = id;
      onHoverDay({ date: cell.date, count: cell.count });
    },
    [activeCells, interactive, onHoverDay],
  );

  const handlePointerOut = useCallback(() => {
    if (!interactive || !onHoverDay) return;
    if (hoveredIdRef.current !== null) {
      hoveredIdRef.current = null;
      onHoverDay(null);
    }
  }, [interactive, onHoverDay]);

  return (
    <group position={[0, -0.34, 0]} scale={0.86} rotation={[0.48, 0, -0.05]}>
      <group ref={spinGroupRef}>
        {/* Floating island ring base */}
        <mesh geometry={geometries.island}>
          <meshStandardMaterial
            color="#0e1a2e"
            emissive="#081e2c"
            emissiveIntensity={0.42}
            roughness={0.82}
            metalness={0.14}
            flatShading
          />
        </mesh>

        {/* Bioluminescent inner canyon rim */}
        <mesh
          geometry={geometries.innerRim}
          position={[0, -0.02, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.1}
            transparent
            opacity={0.55}
          />
        </mesh>

        {/* Subtle outer rim accent for clear silhouette against stars */}
        <mesh
          geometry={geometries.outerRim}
          position={[0, -0.04, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <meshStandardMaterial
            color={accentObj}
            emissive={accentObj}
            emissiveIntensity={0.55}
            transparent
            opacity={0.25}
          />
        </mesh>

        {/* Soft inner core light rising from the canyon ring */}
        <pointLight position={[0, 0.35, 0]} intensity={1.8} distance={5.5} color="#22d3ee" />

        {activeCount > 0 && (
          <>
            <instancedMesh
              ref={trunksRef}
              args={[geometries.trunk, undefined, activeCount]}
              frustumCulled={false}
            >
              <meshStandardMaterial color="#182235" roughness={0.9} metalness={0.05} />
            </instancedMesh>

            <instancedMesh
              ref={lowerCanopyRef}
              args={[geometries.lowerCanopy, undefined, activeCount]}
              frustumCulled={false}
              onPointerMove={interactive ? handlePointerMove : undefined}
              onPointerOut={interactive ? handlePointerOut : undefined}
            >
              <meshStandardMaterial
                color="#ffffff"
                roughness={0.62}
                metalness={0.08}
                flatShading
              />
            </instancedMesh>

            <instancedMesh
              ref={upperCanopyRef}
              args={[geometries.upperCanopy, undefined, activeCount]}
              frustumCulled={false}
              onPointerMove={interactive ? handlePointerMove : undefined}
              onPointerOut={interactive ? handlePointerOut : undefined}
            >
              <meshStandardMaterial
                color="#ffffff"
                roughness={0.48}
                metalness={0.12}
                flatShading
              />
            </instancedMesh>

            <instancedMesh
              ref={glowTipsRef}
              args={[geometries.glowTip, undefined, activeCount]}
              frustumCulled={false}
            >
              <meshBasicMaterial color="#ffffff" toneMapped={false} />
            </instancedMesh>
          </>
        )}

        {/* #2 Connected bioluminescent lagoons & floating lily pads */}
        {waterCount > 0 && (
          <instancedMesh
            ref={waterRef}
            args={[geometries.water, undefined, waterCount]}
            frustumCulled={false}
          >
            <meshStandardMaterial
              color="#ffffff"
              emissive="#0891b2"
              emissiveIntensity={0.52}
              roughness={0.18}
              metalness={0.42}
            />
          </instancedMesh>
        )}

        {lilyCount > 0 && (
          <instancedMesh
            ref={lilyPadsRef}
            args={[geometries.lilyPad, undefined, lilyCount]}
            frustumCulled={false}
          >
            <meshStandardMaterial
              color="#ffffff"
              roughness={0.62}
              metalness={0.08}
              flatShading
            />
          </instancedMesh>
        )}

        {/* #1 Mossy fern understory & bioluminescent mushroom clusters */}
        {shrubCount > 0 && (
          <instancedMesh
            ref={shrubsRef}
            args={[geometries.shrub, undefined, shrubCount]}
            frustumCulled={false}
          >
            <meshStandardMaterial
              color="#ffffff"
              roughness={0.85}
              metalness={0.05}
              flatShading
            />
          </instancedMesh>
        )}

        {mushroomCount > 0 && (
          <>
            <instancedMesh
              ref={mushroomStemsRef}
              args={[geometries.mushroomStem, undefined, mushroomCount]}
              frustumCulled={false}
            >
              <meshStandardMaterial color="#94a3b8" roughness={0.75} />
            </instancedMesh>

            <instancedMesh
              ref={mushroomCapsRef}
              args={[geometries.mushroomCap, undefined, mushroomCount]}
              frustumCulled={false}
            >
              <meshBasicMaterial color="#ffffff" />
            </instancedMesh>
          </>
        )}

        {/* #3 GPU-shader drifting fireflies over quiet clearings */}
        {fireflyResources && (
          <points
            ref={fireflyPointsRef}
            geometry={fireflyResources.geometry}
            material={fireflyResources.material}
            frustumCulled={false}
          />
        )}
      </group>
    </group>
  );
}

export function ContributionStage({
  data,
  accentColor = '#4facfe',
  reducedMotion = false,
  interactive = true,
  onHoverDay,
}) {
  const layout = useMemo(() => buildContributionRingLayout(data), [data]);

  return (
    <ForestIslandRing
      layout={layout}
      accentColor={accentColor}
      reducedMotion={reducedMotion}
      interactive={interactive}
      onHoverDay={onHoverDay}
    />
  );
}
