import { Component, Suspense, useMemo } from 'react';
import { useLoader } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';

useLoader.preload(OBJLoader, '/models/rovue-seat.obj');
useLoader.preload(OBJLoader, '/models/rovue-speaker.obj');
useTexture.preload('/models/rovue-venue-atlas.png');

class ObjErrorBoundary extends Component {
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

function createObjMaterial({
  materialMode,
  accentColor,
  diffuseTexture,
  roughness = 0.48,
  metalness = 0.2,
  emissive = null,
  emissiveIntensity = 0,
  opacity = 1,
}) {
  const accent = new THREE.Color(accentColor || '#38bdf8');

  if (materialMode === 'wireframe') {
    const isTransparent = opacity < 1;
    return new THREE.MeshStandardMaterial({
      color: accent,
      emissive: accent,
      emissiveIntensity: 0.65,
      wireframe: true,
      roughness: 0.35,
      metalness: 0.2,
      transparent: isTransparent,
      opacity,
      depthWrite: !isTransparent,
    });
  }

  if (materialMode === 'hologram') {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0d1628'),
      emissive: accent,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.4,
      transparent: true,
      opacity: 0.85,
    });
  }

  if (diffuseTexture) {
    return new THREE.MeshStandardMaterial({
      map: diffuseTexture,
      roughness,
      metalness,
      ...(emissive
        ? {
            emissive: new THREE.Color(emissive),
            emissiveIntensity,
          }
        : {}),
    });
  }

  return new THREE.MeshStandardMaterial({
    color: accent,
    roughness: 0.45,
    metalness: 0.35,
  });
}

function buildNormalizedObjGroup(
  obj,
  {
    targetSize,
    scale,
    materialMode,
    accentColor,
    diffuseTexture,
    roughness,
    metalness,
    emissive,
    emissiveIntensity,
    opacity,
  },
) {
  const clone = obj.clone(true);

  clone.traverse((child) => {
    if (!child.isMesh) return;
    child.castShadow = false;
    child.receiveShadow = false;
    child.material = createObjMaterial({
      materialMode,
      accentColor,
      diffuseTexture,
      roughness,
      metalness,
      emissive,
      emissiveIntensity,
      opacity,
    });
  });

  clone.position.set(0, 0, 0);
  clone.rotation.set(0, 0, 0);
  clone.scale.set(1, 1, 1);
  clone.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(clone);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const uniformScale = (targetSize * scale) / maxDim;

  clone.scale.setScalar(uniformScale);
  clone.position.set(
    -center.x * uniformScale,
    -center.y * uniformScale,
    -center.z * uniformScale,
  );

  return { group: clone };
}

function ObjRawMesh({
  src,
  targetSize,
  scale,
  materialMode,
  accentColor,
  roughness,
  metalness,
  emissive,
  emissiveIntensity,
  opacity,
}) {
  const obj = useLoader(OBJLoader, src);

  const normalized = useMemo(
    () =>
      buildNormalizedObjGroup(obj, {
        targetSize,
        scale,
        materialMode,
        accentColor,
        diffuseTexture: null,
        roughness,
        metalness,
        emissive,
        emissiveIntensity,
        opacity,
      }),
    [obj, targetSize, scale, materialMode, accentColor, roughness, metalness, emissive, emissiveIntensity, opacity],
  );

  return <primitive object={normalized.group} />;
}

function ObjTexturedMesh({
  src,
  textureMap,
  targetSize,
  scale,
  materialMode,
  accentColor,
  roughness,
  metalness,
  emissive,
  emissiveIntensity,
  opacity,
}) {
  const obj = useLoader(OBJLoader, src);
  const loadedTexture = useTexture(textureMap);

  const srgbTexture = useMemo(() => {
    const tex = loadedTexture.clone();
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [loadedTexture]);

  const normalized = useMemo(
    () =>
      buildNormalizedObjGroup(obj, {
        targetSize,
        scale,
        materialMode,
        accentColor,
        diffuseTexture: srgbTexture,
        roughness,
        metalness,
        emissive,
        emissiveIntensity,
        opacity,
      }),
    [
      obj,
      targetSize,
      scale,
      materialMode,
      accentColor,
      srgbTexture,
      roughness,
      metalness,
      emissive,
      emissiveIntensity,
      opacity,
    ],
  );

  return <primitive object={normalized.group} />;
}

export function ObjModel({
  src,
  textureMap = null,
  targetSize = 3.4,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  materialMode = 'lit',
  accentColor = '#38bdf8',
  roughness = 0.48,
  metalness = 0.2,
  emissive = null,
  emissiveIntensity = 0,
  opacity = 1,
  fallback = null,
}) {
  return (
    <group position={position} rotation={rotation}>
      <ObjErrorBoundary key={`${src}-${textureMap || ''}`} fallback={fallback}>
        <Suspense fallback={fallback}>
          {textureMap ? (
            <ObjTexturedMesh
              src={src}
              textureMap={textureMap}
              targetSize={targetSize}
              scale={scale}
              materialMode={materialMode}
              accentColor={accentColor}
              roughness={roughness}
              metalness={metalness}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
              opacity={opacity}
            />
          ) : (
            <ObjRawMesh
              src={src}
              targetSize={targetSize}
              scale={scale}
              materialMode={materialMode}
              accentColor={accentColor}
              roughness={roughness}
              metalness={metalness}
              emissive={emissive}
              emissiveIntensity={emissiveIntensity}
              opacity={opacity}
            />
          )}
        </Suspense>
      </ObjErrorBoundary>
    </group>
  );
}
