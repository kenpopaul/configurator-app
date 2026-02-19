import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

interface ChairProps {
  woodColor: string
  metalColor: string
  fabricColor: string
}

function Chair({ woodColor, metalColor, fabricColor }: ChairProps) {
  const chairRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (chairRef.current) {
      chairRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
    }
  })

  return (
    <group ref={chairRef} position={[0, -0.5, 0]}>
      {/* Seat (fabric) */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.1, 1]} />
        <meshStandardMaterial color={fabricColor} roughness={0.8} />
      </mesh>

      {/* Seat cushion detail */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[1.1, 0.05, 0.9]} />
        <meshStandardMaterial color={fabricColor} roughness={0.7} />
      </mesh>

      {/* Backrest (fabric) */}
      <mesh position={[0, 1.2, -0.45]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.9, 0.1]} />
        <meshStandardMaterial color={fabricColor} roughness={0.8} />
      </mesh>

      {/* Backrest cushion */}
      <mesh position={[0, 1.2, -0.4]} castShadow>
        <boxGeometry args={[1.1, 0.8, 0.05]} />
        <meshStandardMaterial color={fabricColor} roughness={0.7} />
      </mesh>

      {/* Wooden frame - sides */}
      <mesh position={[-0.6, 0.5, 0]} castShadow>
        <boxGeometry args={[0.08, 1.5, 1]} />
        <meshStandardMaterial color={woodColor} roughness={0.5} metalness={0.2} />
      </mesh>
      <mesh position={[0.6, 0.5, 0]} castShadow>
        <boxGeometry args={[0.08, 1.5, 1]} />
        <meshStandardMaterial color={woodColor} roughness={0.5} metalness={0.2} />
      </mesh>

      {/* Wooden frame - back supports */}
      <mesh position={[-0.6, 1.5, -0.45]} castShadow>
        <boxGeometry args={[0.08, 0.6, 0.08]} />
        <meshStandardMaterial color={woodColor} roughness={0.5} metalness={0.2} />
      </mesh>
      <mesh position={[0.6, 1.5, -0.45]} castShadow>
        <boxGeometry args={[0.08, 0.6, 0.08]} />
        <meshStandardMaterial color={woodColor} roughness={0.5} metalness={0.2} />
      </mesh>

      {/* Armrests */}
      <mesh position={[-0.6, 1, 0]} castShadow>
        <boxGeometry args={[0.15, 0.05, 0.8]} />
        <meshStandardMaterial color={woodColor} roughness={0.5} metalness={0.2} />
      </mesh>
      <mesh position={[0.6, 1, 0]} castShadow>
        <boxGeometry args={[0.15, 0.05, 0.8]} />
        <meshStandardMaterial color={woodColor} roughness={0.5} metalness={0.2} />
      </mesh>

      {/* Metal legs */}
      <mesh position={[-0.5, 0, 0.4]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.5, 16]} />
        <meshStandardMaterial color={metalColor} roughness={0.3} metalness={0.9} />
      </mesh>
      <mesh position={[0.5, 0, 0.4]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.5, 16]} />
        <meshStandardMaterial color={metalColor} roughness={0.3} metalness={0.9} />
      </mesh>
      <mesh position={[-0.5, 0, -0.4]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.5, 16]} />
        <meshStandardMaterial color={metalColor} roughness={0.3} metalness={0.9} />
      </mesh>
      <mesh position={[0.5, 0, -0.4]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.5, 16]} />
        <meshStandardMaterial color={metalColor} roughness={0.3} metalness={0.9} />
      </mesh>

      {/* Leg caps */}
      <mesh position={[-0.5, -0.26, 0.4]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color={metalColor} roughness={0.2} metalness={0.95} />
      </mesh>
      <mesh position={[0.5, -0.26, 0.4]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color={metalColor} roughness={0.2} metalness={0.95} />
      </mesh>
      <mesh position={[-0.5, -0.26, -0.4]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color={metalColor} roughness={0.2} metalness={0.95} />
      </mesh>
      <mesh position={[0.5, -0.26, -0.4]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color={metalColor} roughness={0.2} metalness={0.95} />
      </mesh>
    </group>
  )
}

interface ChairCanvasProps {
  woodColor: string
  metalColor: string
  fabricColor: string
}

export function ChairCanvas({ woodColor, metalColor, fabricColor }: ChairCanvasProps) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-lg">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[3, 2, 5]} fov={50} />
        
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <pointLight position={[-10, 5, -10]} intensity={0.5} />
        <spotLight
          position={[5, 10, 5]}
          angle={0.3}
          penumbra={1}
          intensity={0.5}
          castShadow
        />

        <Chair 
          woodColor={woodColor} 
          metalColor={metalColor} 
          fabricColor={fabricColor} 
        />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.76, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <shadowMaterial opacity={0.2} />
        </mesh>

        <gridHelper args={[10, 10, '#999999', '#cccccc']} position={[0, -0.75, 0]} />

        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={2}
          maxDistance={10}
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  )
}
