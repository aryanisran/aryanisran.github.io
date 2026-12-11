import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export function GbaConsoleMesh({
  accentColor = '#22d3ee',
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Main GBA wide body */}
      <mesh>
        <boxGeometry args={[3.2, 1.75, 0.36]} />
        <meshStandardMaterial
          color="#1e1b4b"
          emissive={accentColor}
          emissiveIntensity={0.12}
          roughness={0.38}
          metalness={0.28}
        />
      </mesh>

      {/* Subtle wireframe outer edge */}
      <mesh scale={[1.006, 1.008, 1.02]}>
        <boxGeometry args={[3.2, 1.75, 0.36]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.55}
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* L & R shoulder triggers */}
      <mesh position={[-1.18, 0.89, 0]}>
        <boxGeometry args={[0.76, 0.12, 0.28]} />
        <meshStandardMaterial color="#312e81" roughness={0.4} metalness={0.4} />
      </mesh>
      <mesh position={[1.18, 0.89, 0]}>
        <boxGeometry args={[0.76, 0.12, 0.28]} />
        <meshStandardMaterial color="#312e81" roughness={0.4} metalness={0.4} />
      </mesh>

      {/* Screen bezel */}
      <mesh position={[0, 0.08, 0.19]}>
        <boxGeometry args={[1.68, 1.24, 0.04]} />
        <meshStandardMaterial color="#0b1020" roughness={0.22} metalness={0.5} />
      </mesh>

      {/* Illuminated LCD screen */}
      <mesh position={[0, 0.08, 0.215]}>
        <planeGeometry args={[1.42, 0.96]} />
        <meshStandardMaterial
          color="#061326"
          emissive={accentColor}
          emissiveIntensity={0.48}
          roughness={0.18}
        />
      </mesh>

      {/* D-pad */}
      <group position={[-1.15, 0.1, 0.21]}>
        <mesh>
          <boxGeometry args={[0.38, 0.13, 0.08]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.45} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.13, 0.38, 0.08]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.45} />
        </mesh>
      </group>

      {/* A & B buttons */}
      <mesh position={[1.25, 0.22, 0.21]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.08, 18]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.65}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[1.02, 0.02, 0.21]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.08, 18]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.45}
          roughness={0.3}
        />
      </mesh>

      {/* Start & Select pills */}
      <mesh position={[-1.08, -0.45, 0.2]} rotation={[0, 0, 0.25]}>
        <boxGeometry args={[0.2, 0.07, 0.05]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>
      <mesh position={[-1.02, -0.6, 0.2]} rotation={[0, 0, 0.25]}>
        <boxGeometry args={[0.2, 0.07, 0.05]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>

      {/* Power LED */}
      <mesh position={[0.96, 0.62, 0.2]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color="#4ade80" emissive="#4ade80" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

const SNAKE_SEGMENTS = Array.from({ length: 11 }, (_, i) => i);

export function VoxelSnake({ accentColor = '#22d3ee', position = [0, 0, 0] }) {
  const segmentRefs = useRef([]);
  const foodRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime * 2.1;

    segmentRefs.current.forEach((mesh, index) => {
      if (!mesh) return;
      const phase = t - index * 0.26;
      mesh.position.x = Math.sin(phase) * 0.95;
      mesh.position.y = Math.sin(phase * 2) * 0.36;
      mesh.position.z = Math.cos(phase) * 0.22;
      mesh.rotation.x = phase * 0.6;
      mesh.rotation.y = phase * 0.8;
    });

    if (foodRef.current) {
      const pulse = 1 + Math.sin(t * 2.5) * 0.16;
      foodRef.current.scale.setScalar(pulse);
      foodRef.current.rotation.y = t * 0.9;
      foodRef.current.rotation.x = t * 0.5;
    }
  });

  return (
    <group position={position}>
      {SNAKE_SEGMENTS.map((idx) => {
        const isHead = idx === 0;
        const size = isHead ? 0.26 : Math.max(0.14, 0.23 - idx * 0.008);
        return (
          <mesh
            key={idx}
            ref={(el) => {
              segmentRefs.current[idx] = el;
            }}
          >
            <boxGeometry args={[size, size, size]} />
            <meshStandardMaterial
              color={isHead ? '#ffffff' : accentColor}
              emissive={accentColor}
              emissiveIntensity={isHead ? 1.4 : Math.max(0.35, 1.0 - idx * 0.06)}
              roughness={0.22}
              metalness={0.25}
            />
          </mesh>
        );
      })}

      {/* Pulsing food pickup voxel */}
      <mesh ref={foodRef} position={[0.72, -0.35, 0.18]}>
        <octahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial
          color="#ff4d8d"
          emissive="#ff4d8d"
          emissiveIntensity={1.5}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

const SHARD_OFFSETS = [
  [1, 0.4, 0.3],
  [-1, 0.6, -0.2],
  [0.4, -1, 0.5],
  [-0.6, -0.8, -0.6],
  [0.8, 0.8, -0.7],
  [-0.9, -0.2, 0.8],
  [0.1, 1.1, 0.4],
  [-0.2, -1.1, 0.2],
];

const SEAM_PATH_COLS = [2, 3, 2, 1, 2];
const SEAM_GRID_CELLS = Array.from({ length: 25 }, (_, i) => {
  const row = Math.floor(i / 5);
  const col = i % 5;
  return {
    row,
    col,
    isSeam: SEAM_PATH_COLS[row] === col,
    side: col < SEAM_PATH_COLS[row] ? -1 : col > SEAM_PATH_COLS[row] ? 1 : 0,
  };
});

const HEX_BOARD_TILES = [
  [0, 0],
  ...[0, 1, 2, 3, 4, 5].map((i) => {
    const a = (i * Math.PI) / 3;
    return [Math.cos(a) * 0.96, Math.sin(a) * 0.96];
  }),
];

export function ProceduralModel({ variant = 'idle', accentColor = '#4facfe' }) {
  const groupRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const shardsRef = useRef([]);
  const seamRefs = useRef([]);
  const hexRefs = useRef([]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      if (variant === 'sawblade') {
        groupRef.current.rotation.z += delta * 2.4;
        groupRef.current.rotation.x = Math.sin(t * 3.1) * 0.35;
        groupRef.current.rotation.y = Math.cos(t * 2.3) * 0.35;
      } else {
        groupRef.current.rotation.x += delta * 0.12;
        groupRef.current.rotation.y += delta * 0.22;
      }
    }

    if (variant === 'beat-core') {
      const beat = 1 + Math.pow(Math.abs(Math.sin(t * 3.2)), 4) * 0.22;
      if (ring1Ref.current) {
        ring1Ref.current.scale.setScalar(beat);
        ring1Ref.current.rotation.z += delta * 0.9;
      }
      if (ring2Ref.current) {
        ring2Ref.current.scale.setScalar(1.06 - (beat - 1) * 0.45);
        ring2Ref.current.rotation.x -= delta * 0.7;
      }
      if (ring3Ref.current) {
        ring3Ref.current.scale.setScalar(beat * 0.95);
        ring3Ref.current.rotation.y += delta * 1.1;
      }
    }

    if (variant === 'wrecking-sphere') {
      shardsRef.current.forEach((mesh, idx) => {
        if (!mesh) return;
        const [ox, oy, oz] = SHARD_OFFSETS[idx];
        const pulse = 1.45 + Math.sin(t * 2.4 + idx) * 0.42;
        mesh.position.set(ox * pulse, oy * pulse, oz * pulse);
        mesh.rotation.x += delta * 1.4;
        mesh.rotation.y += delta * 1.1;
      });
    }

    if (variant === 'seam-grid') {
      const pinch = (Math.sin(t * 2.1) + 1) * 0.5;
      seamRefs.current.forEach((mesh, idx) => {
        if (!mesh) return;
        const cell = SEAM_GRID_CELLS[idx];
        const baseX = (cell.col - 2) * 0.68;
        const baseY = (2 - cell.row) * 0.68;
        if (cell.isSeam) {
          mesh.position.set(baseX, baseY, 0.25 + pinch * 0.25);
          mesh.scale.setScalar(1 - pinch * 0.55);
        } else {
          mesh.position.set(baseX - cell.side * pinch * 0.26, baseY, 0);
          mesh.scale.setScalar(1);
        }
      });
    }

    if (variant === 'hex-board') {
      hexRefs.current.forEach((mesh, idx) => {
        if (!mesh) return;
        mesh.position.y = Math.sin(t * 2.2 + idx * 0.85) * 0.14;
      });
      if (ring1Ref.current) {
        ring1Ref.current.rotation.z += delta * 0.7;
      }
    }
  });

  if (variant === 'beat-core') {
    return (
      <group ref={groupRef}>
        <mesh>
          <octahedronGeometry args={[1.15, 0]} />
          <meshStandardMaterial
            color="#111827"
            emissive={accentColor}
            emissiveIntensity={0.85}
            roughness={0.25}
            metalness={0.5}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[1.38, 0]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.9}
            wireframe
          />
        </mesh>
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.95, 0.045, 16, 64]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.2} />
        </mesh>
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.6, 0]}>
          <torusGeometry args={[2.35, 0.035, 16, 64]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.95} />
        </mesh>
        <mesh ref={ring3Ref} rotation={[0.2, Math.PI / 3, 0]}>
          <torusGeometry args={[2.72, 0.028, 16, 64]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.8} />
        </mesh>
      </group>
    );
  }

  if (variant === 'sawblade') {
    return (
      <group ref={groupRef}>
        <mesh>
          <cylinderGeometry args={[0.45, 0.45, 0.3, 16]} />
          <meshStandardMaterial color="#14532d" emissive={accentColor} emissiveIntensity={0.6} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.65, 0.09, 12, 32]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.9}
            wireframe
          />
        </mesh>
        {[0, 1, 2, 3].map((idx) => (
          <mesh key={idx} rotation={[0, 0, (idx * Math.PI) / 4]}>
            <boxGeometry args={[3.9, 0.22, 0.08]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={0.75}
              metalness={0.55}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>
    );
  }

  if (variant === 'wrecking-sphere') {
    return (
      <group ref={groupRef}>
        <mesh>
          <dodecahedronGeometry args={[1.1, 0]} />
          <meshStandardMaterial
            color="#1f1218"
            emissive={accentColor}
            emissiveIntensity={0.7}
            wireframe
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.1} />
        </mesh>
        {SHARD_OFFSETS.map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              shardsRef.current[idx] = el;
            }}
          >
            <tetrahedronGeometry args={[0.32, 0]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={0.85}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>
    );
  }

  if (variant === 'seam-grid') {
    return (
      <group ref={groupRef}>
        {SEAM_GRID_CELLS.map((cell, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              seamRefs.current[idx] = el;
            }}
            position={[(cell.col - 2) * 0.68, (2 - cell.row) * 0.68, 0]}
          >
            <boxGeometry args={[0.52, 0.52, 0.24]} />
            <meshStandardMaterial
              color={cell.isSeam ? '#f43f5e' : '#0f172a'}
              emissive={cell.isSeam ? '#f43f5e' : accentColor}
              emissiveIntensity={cell.isSeam ? 1.45 : 0.45}
              roughness={0.25}
              metalness={0.35}
            />
          </mesh>
        ))}
      </group>
    );
  }

  if (variant === 'hex-board') {
    return (
      <group ref={groupRef} rotation={[0.45, 0, 0]}>
        {HEX_BOARD_TILES.map(([hx, hz], idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              hexRefs.current[idx] = el;
            }}
            position={[hx, 0, hz]}
          >
            <cylinderGeometry args={[0.44, 0.44, 0.16, 6]} />
            <meshStandardMaterial
              color={idx === 0 ? '#fef3c7' : '#1e1b18'}
              emissive={accentColor}
              emissiveIntensity={idx === 0 ? 1.15 : 0.55}
              roughness={0.3}
              metalness={0.45}
            />
          </mesh>
        ))}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.85, 0.035, 12, 48]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.95}
          />
        </mesh>
      </group>
    );
  }

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[2.35, 1]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.28}
          wireframe
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshStandardMaterial
          color="#0a192f"
          emissive={accentColor}
          emissiveIntensity={0.45}
          transparent
          opacity={0.45}
        />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0.35, 0]}>
        <torusGeometry args={[2.85, 0.025, 12, 72]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.75}
          transparent
          opacity={0.55}
        />
      </mesh>
    </group>
  );
}
