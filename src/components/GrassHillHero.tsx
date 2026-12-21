import { useRef, useMemo, useState, Component, type ReactNode, type ErrorInfo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function checkWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    return !!gl
  } catch {
    return false
  }
}

function FallbackGradient() {
  return (
    <div
      className="absolute inset-0 size-full"
      style={{ background: 'linear-gradient(to bottom, #72b5f9 0%, #bce0ff 40%, #2e7d32 100%)' }}
    />
  )
}

interface ErrorBoundaryProps {
  fallback: ReactNode
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('GrassHillHero Canvas failed to render:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

// Simple deterministic seeded random generator for React purity
function seededRandom(seed: number) {
  const x = Math.sin(seed++) * 10000
  return x - Math.floor(x)
}

function Grass() {
  const meshRef = useRef<THREE.InstancedMesh>(null!)
  const materialRef = useRef<THREE.ShaderMaterial>(null!)
  const count = 18000

  const { instanceMatrix, bladeGeometry, material } = useMemo(() => {
    // Single grass blade geometry
    const bladeGeo = new THREE.PlaneGeometry(0.12, 1.2, 1, 4)
    bladeGeo.translate(0, 0.6, 0) // Pivot at base

    // Curve the blade tip slightly forward
    const pos = bladeGeo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i)
      const bend = Math.pow(y / 1.2, 2) * 0.25
      pos.setZ(i, bend)
    }
    bladeGeo.computeVertexNormals()

    // Create instanced matrix array
    const matrix = new Float32Array(count * 16)
    const dummy = new THREE.Object3D()

    let seed = 1
    for (let i = 0; i < count; i++) {
      const r1 = seededRandom(seed++)
      const r2 = seededRandom(seed++)
      const r3 = seededRandom(seed++)
      const r4 = seededRandom(seed++)
      const r5 = seededRandom(seed++)

      const x = (r1 - 0.5) * 70
      const z = (r2 - 0.5) * 40 - 5
      
      const distFromCenter = Math.sqrt(x * x + (z + 5) * (z + 5))
      const y = Math.max(0, 4 - distFromCenter * 0.12) - Math.pow(x * 0.05, 2) - Math.pow((z + 5) * 0.04, 2)

      dummy.position.set(x, y - 4, z)
      dummy.rotation.y = r3 * Math.PI * 2
      dummy.rotation.x = (r4 - 0.5) * 0.2
      dummy.rotation.z = (r5 - 0.5) * 0.2
      
      const scale = 0.7 + r1 * 0.6
      dummy.scale.set(scale, scale * (0.8 + r2 * 0.5), scale)
      
      dummy.updateMatrix()
      dummy.matrix.toArray(matrix, i * 16)
    }

    const mat = new THREE.ShaderMaterial({
      vertexShader: `
        uniform float uTime;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vY;

        void main() {
          vY = position.y;
          
          vec4 worldPosition = instanceMatrix * vec4(position, 1.0);
          
          float wave = sin(uTime * 2.2 + worldPosition.x * 0.4 + worldPosition.z * 0.3) * 0.18;
          float wave2 = cos(uTime * 3.1 + worldPosition.x * 0.7 - worldPosition.z * 0.5) * 0.12;
          float heightFactor = pow(clamp(position.y / 1.2, 0.0, 1.0), 1.5);
          
          worldPosition.x += (wave + wave2) * heightFactor;
          worldPosition.z += (wave2 * 0.8) * heightFactor;

          vColor = mix(vec3(0.08, 0.32, 0.1), vec3(0.3, 0.68, 0.18), heightFactor);

          vec4 mvPosition = viewMatrix * worldPosition;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vY;

        void main() {
          vec3 col = mix(vColor * 0.6, vColor * 1.15, clamp(vY / 1.2, 0.0, 1.0));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
      uniforms: {
        uTime: { value: 0 }
      },
      side: THREE.DoubleSide
    })

    return { instanceMatrix: matrix, bladeGeometry: bladeGeo, material: mat }
  }, [count])

  useFrame((state) => {
    if (materialRef.current?.uniforms) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime()
    }
  })

  return (
    <instancedMesh
      ref={meshRef}
      args={[bladeGeometry, material, count]}
      instanceMatrix={new THREE.InstancedBufferAttribute(instanceMatrix, 16)}
    >
      <primitive object={material} ref={materialRef} attach="material" />
    </instancedMesh>
  )
}

function HillGround() {
  const groundGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(80, 50, 60, 40)
    geo.rotateX(-Math.PI / 2)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const z = pos.getZ(i)
      const distFromCenter = Math.sqrt(x * x + (z + 5) * (z + 5))
      const y = Math.max(0, 4 - distFromCenter * 0.12) - Math.pow(x * 0.05, 2) - Math.pow((z + 5) * 0.04, 2)
      pos.setY(i, y - 4.1)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  return (
    <mesh geometry={groundGeo}>
      <meshStandardMaterial color="#1f521b" roughness={0.9} />
    </mesh>
  )
}

export default function GrassHillHero() {
  const [webglSupported] = useState(() => checkWebGLSupport())

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {!webglSupported ? (
        <FallbackGradient />
      ) : (
        <CanvasErrorBoundary fallback={<FallbackGradient />}>
          <Canvas
            camera={{ position: [0, 3, 16], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: 'linear-gradient(to bottom, #72b5f9 0%, #bce0ff 65%, #F5FAFE 100%)' }}
          >
            <ambientLight intensity={1.1} />
            <directionalLight position={[10, 20, 10]} intensity={1.5} color="#fff6e5" />
            <Grass />
            <HillGround />
          </Canvas>
        </CanvasErrorBoundary>
      )}
    </div>
  )
}
