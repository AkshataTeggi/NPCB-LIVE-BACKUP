// pages/virtual-tour.tsx
'use client'
import { Suspense, useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';
import {  Viewer } from 'photo-sphere-viewer'; // Import the core component
import * as THREE from 'three';
const VirtualTourPage = () => {
  const viewerRef = useRef<HTMLDivElement>(null);
  const PSVRef = useRef<Viewer | null>(null);

  useEffect(() => {
    if (viewerRef.current) {
      PSVRef.current = new Viewer({
        container: viewerRef.current,
        panorama: '/image/tour/1.jpg',
      });
    }

    return () => {
      PSVRef.current?.destroy();
    };
  }, []);

  return (
    <Canvas camera={{ position: [0, 0, 0.1] }}>
      <Suspense fallback={null}>
        <Sphere args={[500, 60, 40]}>
          <meshBasicMaterial attach="material" side={THREE.BackSide} />
          <div ref={viewerRef} style={{ width: '100%', height: '100%' }} /> 
        </Sphere>
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} /> 
    </Canvas>
  );
};

export default VirtualTourPage;