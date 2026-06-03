import type { Object3DNode, MaterialNode } from '@react-three/fiber';
import type { RoundedBox } from '@react-three/drei';

declare module '@react-three/fiber' {
  interface ThreeElements {
    roundedBox: Object3DNode<THREE.Mesh, typeof THREE.Mesh>;
  }
}
