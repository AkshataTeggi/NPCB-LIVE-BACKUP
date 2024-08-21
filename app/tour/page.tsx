// pages/virtual-tour.tsx
import { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';
import { Viewer } from 'react-photo-sphere-viewer';

const VirtualTourPage = () => {
  const viewerRef = useRef<Viewer>(null);

  return (
    <Canvas camera={{ position: [0, 0, 0.1] }}>
      <Suspense fallback={null}>
        <Sphere args={[500, 60, 40]}>
          <meshBasicMaterial attach="material" side={THREE.BackSide} />
          <Viewer 
            ref={viewerRef} 
            src="/path/to/your/panorama.jpg" 
            width="100%" height="100%" 
          />
        </Sphere>
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} /> 
    </Canvas>
  );
};

export default VirtualTourPage;