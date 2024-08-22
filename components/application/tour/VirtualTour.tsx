'use client'

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { ReactPhotoSphereViewer } from 'react-photo-sphere-viewer';
import { ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { Viewer } from '@photo-sphere-viewer/core';
import { MarkersPlugin } from '@photo-sphere-viewer/markers-plugin';

interface Scene {
  id: string;
  title: string;
  image: string;
  description: string;
}

const scenes: Scene[] = [
  {
    id: 'design',
    title: 'Design and Pre-production',
    image: '/tour/2.jpg?height=2000&width=4000',
    description: 'CAD software and prototyping area for PCB design.',
  },
  {
    id: 'printing',
    title: 'PCB Printing',
    image: '/tour/2.jpg?height=2000&width=4000',
    description: 'Automated printing of circuit patterns on copper-clad boards.',
  },
  {
    id: 'etching',
    title: 'Etching and Drilling',
    image: '/tour/2.jpg?height=2000&width=4000',
    description: 'Chemical etching process and precision drilling of holes.',
  },
  {
    id: 'assembly',
    title: 'Component Assembly',
    image: '/tour/2.jpg?height=2000&width=4000',
    description: 'SMT and through-hole component placement and soldering.',
  },
  {
    id: 'testing',
    title: 'Quality Control and Testing',
    image: '/tour/2.jpg?height=2000&width=4000',
    description: 'Automated optical inspection and functional testing of PCBs.',
  },
];

export default function Component() {
  const [currentScene, setCurrentScene] = useState<number>(0);
  const [viewer, setViewer] = useState<Viewer | null>(null);
  const [showInfo, setShowInfo] = useState(false);

  const handleSceneChange = (index: number) => {
    setCurrentScene(index);
    setShowInfo(false);

    if (viewer) {
      viewer.setPanorama(scenes[index].image);
      addHotspots(viewer, index);
    }
  };

  const handleReady = (instance: Viewer) => {
    setViewer(instance);
    addHotspots(instance, currentScene);
  };

  const addHotspots = (instance: Viewer, sceneIndex: number) => {
      const markersPlugin = instance.getPlugin(MarkersPlugin) as MarkersPlugin | undefined;

    if (markersPlugin) {
      const existingHotspots = markersPlugin.getMarkers();
      for (const hotspot of existingHotspots) {
        markersPlugin.removeMarker(hotspot.id); // Pass the hotspot's ID
      }

      switch (scenes[sceneIndex].id) {
      
        // Add more cases for other scenes as needed
      }
    } else {
      console.error('MarkersPlugin not found!');
    }
  };

  return (
    <div className="w-full h-screen flex flex-col relative bg-primary-900 text-white mt-16">
      <h2 className="text-2xl font-semibold p-4 bg-primary/80 absolute top-0 left-0 right-0 z-10 text-center">
        Virtual Tour: {scenes[currentScene].title}
      </h2>
      <div className="flex-grow relative">
      <ReactPhotoSphereViewer
          src={scenes[currentScene].image}
          height={'100%'}
          width={'100%'}
          littlePlanet={false}
          container={''}
          navbar={[
            'autorotate',
            'zoom',
            'fullscreen'
          ]}
          plugins={[MarkersPlugin]}
          onReady={handleReady}
        />
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => handleSceneChange((currentScene - 1 + scenes.length) % scenes.length)}
            disabled={currentScene === 0}
            className="bg-gray-800/80 hover:bg-gray-700 text-white"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Previous</span>
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => handleSceneChange((currentScene + 1) % scenes.length)}
            disabled={currentScene === scenes.length - 1}
            className="bg-gray-800/80 hover:bg-gray-700 text-white"
          >
            <ChevronRight className="h-4 w-4" />
            <span className="sr-only">Next</span>
          </Button>
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={() => setShowInfo(!showInfo)}
          className="absolute right-4 top-4 bg-gray-800/80 hover:bg-gray-700 text-white"
        >
          <Info className="h-4 w-4" />
          <span className="sr-only">Information</span>
        </Button>
        {showInfo && (
          <div className="absolute bottom-4 left-4 right-4 p-4 bg-gray-800/80 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">{scenes[currentScene].title}</h3>
            <p>{scenes[currentScene].description}</p>
          </div>
        )}
      </div>
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {scenes.map((scene, index) => (
          <button
            key={scene.id}
            onClick={() => handleSceneChange(index)}
            className={`w-3 h-3 rounded-full ${
              index === currentScene ? 'bg-white' : 'bg-gray-500'
            }`}
          >
            <span className="sr-only">{scene.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}