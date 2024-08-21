'use client';
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';

const Panorama: React.FC = () => {
  return (
    <Canvas>
    <Suspense fallback={null}> 
      <Sphere args={[500, 60, 40]}>
        <MeshDistortMaterial
          color="#f3f3f3" 
          attach="material"
          distort={0.4} 
          speed={2} 
        >
          {/* Use attachArray within MeshDistortMaterial */}
        
        </MeshDistortMaterial>
      </Sphere>
    </Suspense>
  </Canvas>
  );
};

export default Panorama;