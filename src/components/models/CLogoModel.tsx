import * as THREE from "three";
import { extrudeProfile, useParts } from "@/components/kit/codeModel";

const cShape = () => {
  const shape = new THREE.Shape();
  const outerR = 1.25;
  const innerR = 0.65;
  const gapAngle = 0.65;

  const startAngle = gapAngle;
  const endAngle = Math.PI * 2 - gapAngle;

  shape.absarc(0, 0, outerR, startAngle, endAngle, false);

  const topX = Math.cos(endAngle) * innerR;
  const topY = Math.sin(endAngle) * innerR;
  shape.lineTo(topX, topY);

  shape.absarc(0, 0, innerR, endAngle, startAngle, true);

  const bottomX = Math.cos(startAngle) * outerR;
  const bottomY = Math.sin(startAngle) * outerR;
  shape.lineTo(bottomX, bottomY);

  return shape;
};

const badgeShape = () => {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, 1.75, 0, Math.PI * 2, false);
  return shape;
};

export default function CLogoModel() {
  const materials = useParts(
    () => ({
      whiteBadge: new THREE.MeshPhysicalMaterial({
        name: "whiteBadge",
        color: "#ffffff",
        roughness: 0.1,
        metalness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
      }),
      blackC: new THREE.MeshPhysicalMaterial({
        name: "blackC",
        color: "#050505",
        roughness: 0.05,
        metalness: 0.9,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
      }),
      silverRim: new THREE.MeshStandardMaterial({
        name: "silverRim",
        color: "#f1f5f9",
        metalness: 0.95,
        roughness: 0.1,
      }),
    }),
    []
  );

  const geometries = useParts(
    () => ({
      cLogo: extrudeProfile(cShape(), 0.22, 0.04),
      badge: extrudeProfile(badgeShape(), 0.16, 0.03),
      ring: new THREE.TorusGeometry(1.78, 0.06, 32, 100),
    }),
    []
  );

  return (
    <group name="c-logo-symbol">
      {/* Front and Back Lights for 360-degree visibility */}
      <ambientLight intensity={1.8} />
      <directionalLight position={[0, 0, 8]} intensity={2.2} />
      <directionalLight position={[0, 0, -8]} intensity={2.2} />

      <group name="part-badge">
        <mesh
          name="white-badge"
          geometry={geometries.badge}
          material={materials.whiteBadge}
          position={[0, 0, 0]}
        />
        <mesh
          name="rim"
          geometry={geometries.ring}
          material={materials.silverRim}
          position={[0, 0, 0]}
        />
      </group>

      <group name="part-logo">
        {/* Front C Symbol */}
        <mesh
          name="black-c-symbol-front"
          geometry={geometries.cLogo}
          material={materials.blackC}
          position={[0, 0, 0.09]}
          rotation={[0, 0, 0]}
        />
        {/* Back C Symbol - Double-sided & upright when rotated 180 deg */}
        <mesh
          name="black-c-symbol-back"
          geometry={geometries.cLogo}
          material={materials.blackC}
          position={[0, 0, -0.09]}
          rotation={[0, Math.PI, 0]}
        />
      </group>
    </group>
  );
}

