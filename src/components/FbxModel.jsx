import { Component, Suspense, useMemo } from 'react';
import { useLoader } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';

const TEXTURE_EXT_RE = /\.(png|jpe?g|tga|tif|tiff|psd|bmp)$/i;

useLoader.preload(FBXLoader, '/models/rocket.fbx');
useLoader.preload(FBXLoader, '/models/enemy.fbx');
useLoader.preload(FBXLoader, '/models/takoyaki.fbx', (loader) => {
  loader.manager.setURLModifier((url) =>
    TEXTURE_EXT_RE.test(url) ? '/models/takoyaki-diffuse.png' : url,
  );
});
useTexture.preload('/models/takoyaki-diffuse.png');

class FbxErrorBoundary extends Component {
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

function createStyledMaterial(sourceMaterial, { materialMode, accentColor, diffuseTexture }) {
  const accent = new THREE.Color(accentColor || '#4facfe');

  if (materialMode === 'wireframe') {
    return new THREE.MeshStandardMaterial({
      color: accent,
      emissive: accent,
      emissiveIntensity: 0.65,
      wireframe: true,
      roughness: 0.35,
      metalness: 0.2,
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
      wireframe: false,
    });
  }

  if (diffuseTexture) {
    return new THREE.MeshStandardMaterial({
      map: diffuseTexture,
      roughness: 0.62,
      metalness: 0.05,
    });
  }

  if (!sourceMaterial) {
    return new THREE.MeshStandardMaterial({
      color: accent,
      roughness: 0.45,
      metalness: 0.35,
    });
  }

  const cloned = sourceMaterial.clone();
  const matName = (cloned.name || '').toLowerCase();

  if (matName.includes('glow')) {
    const baseCol = cloned.color ? cloned.color.clone() : new THREE.Color('#38f9d7');
    return new THREE.MeshStandardMaterial({
      color: baseCol,
      emissive: baseCol.getHex() === 0 ? new THREE.Color('#38f9d7') : baseCol,
      emissiveIntensity: 1.35,
      roughness: 0.25,
      metalness: 0.15,
    });
  }

  if (matName.includes('glass')) {
    return new THREE.MeshStandardMaterial({
      color: cloned.color ?? new THREE.Color('#9be7ff'),
      emissive: accent,
      emissiveIntensity: 0.22,
      roughness: 0.12,
      metalness: 0.25,
      transparent: true,
      opacity: 0.72,
    });
  }

  if (matName.includes('metal')) {
    return new THREE.MeshStandardMaterial({
      color: cloned.color ?? new THREE.Color('#d1d5db'),
      roughness: 0.28,
      metalness: 0.72,
    });
  }

  if (matName.includes('red')) {
    const baseRed = cloned.color ? cloned.color.clone() : new THREE.Color('#ef4444');
    return new THREE.MeshStandardMaterial({
      color: baseRed.getHex() === 0 ? new THREE.Color('#ef4444') : baseRed,
      emissive: new THREE.Color('#991b1b'),
      emissiveIntensity: 0.45,
      roughness: 0.35,
      metalness: 0.25,
    });
  }

  if ('roughness' in cloned) {
    cloned.roughness = Math.min(cloned.roughness ?? 0.5, 0.75);
  }
  return cloned;
}

function buildNormalizedFbxGroup(fbx, { targetSize, scale, materialMode, accentColor, diffuseTexture }) {
  const clone = fbx.clone(true);

  clone.traverse((child) => {
    if (!child.isMesh) return;
    child.castShadow = false;
    child.receiveShadow = false;

    if (Array.isArray(child.material)) {
      child.material = child.material.map((m) =>
        createStyledMaterial(m, { materialMode, accentColor, diffuseTexture }),
      );
    } else {
      child.material = createStyledMaterial(child.material, {
        materialMode,
        accentColor,
        diffuseTexture,
      });
    }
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

  return clone;
}

function FbxRawMesh({ src, targetSize, scale, materialMode, accentColor }) {
  const fbx = useLoader(FBXLoader, src);

  const normalized = useMemo(
    () =>
      buildNormalizedFbxGroup(fbx, {
        targetSize,
        scale,
        materialMode,
        accentColor,
        diffuseTexture: null,
      }),
    [fbx, targetSize, scale, materialMode, accentColor],
  );

  return <primitive object={normalized} />;
}

function FbxTexturedMesh({ src, textureMap, targetSize, scale, materialMode, accentColor }) {
  const fbx = useLoader(FBXLoader, src, (loader) => {
    loader.manager.setURLModifier((url) =>
      TEXTURE_EXT_RE.test(url) ? textureMap : url,
    );
  });
  const loadedTexture = useTexture(textureMap);

  const srgbTexture = useMemo(() => {
    const tex = loadedTexture.clone();
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [loadedTexture]);

  const normalized = useMemo(
    () =>
      buildNormalizedFbxGroup(fbx, {
        targetSize,
        scale,
        materialMode,
        accentColor,
        diffuseTexture: srgbTexture,
      }),
    [fbx, targetSize, scale, materialMode, accentColor, srgbTexture],
  );

  return <primitive object={normalized} />;
}

export function FbxModel({
  src,
  textureMap = null,
  targetSize = 3.4,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  materialMode = 'lit',
  accentColor = '#4facfe',
  fallback = null,
}) {
  return (
    <group position={position} rotation={rotation}>
      <FbxErrorBoundary key={`${src}-${textureMap || ''}`} fallback={fallback}>
        <Suspense fallback={fallback}>
          {textureMap ? (
            <FbxTexturedMesh
              src={src}
              textureMap={textureMap}
              targetSize={targetSize}
              scale={scale}
              materialMode={materialMode}
              accentColor={accentColor}
            />
          ) : (
            <FbxRawMesh
              src={src}
              targetSize={targetSize}
              scale={scale}
              materialMode={materialMode}
              accentColor={accentColor}
            />
          )}
        </Suspense>
      </FbxErrorBoundary>
    </group>
  );
}
