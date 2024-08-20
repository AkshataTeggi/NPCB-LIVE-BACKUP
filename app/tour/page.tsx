import React, { useState, useRef, useEffect } from 'react'
import { ReactPhotoSphereViewer } from 'react-photo-sphere-viewer'
import { VirtualTourPlugin } from 'photo-sphere-viewer/dist/plugins/virtual-tour'

interface Room {
  id: number;
  name: string;
  image: string;
}

// Sample data for different rooms in a PCB Manufacturing Unit
const rooms: Room[] = [
  { id: 1, name: 'Design Room', image: 'https://photo-sphere-viewer-data.netlify.app/assets/sphere.jpg' },
  { id: 2, name: 'PCB Printing', image: 'https://photo-sphere-viewer-data.netlify.app/assets/sphere-2.jpg' },
  { id: 3, name: 'Assembly Line', image: 'https://photo-sphere-viewer-data.netlify.app/assets/sphere-3.jpg' },
  { id: 4, name: 'Testing Area', image: 'https://photo-sphere-viewer-data.netlify.app/assets/sphere-4.jpg' },
  { id: 5, name: 'Packaging', image: 'https://photo-sphere-viewer-data.netlify.app/assets/sphere-5.jpg' },
]

export default function Component() {
  const [currentRoom, setCurrentRoom] = useState<Room>(rooms[0])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [viewerHeight, setViewerHeight] = useState<string>('100vh')
  const pSViewerRef = useRef<any>(null)

  useEffect(() => {
    setIsLoading(true)
    if (pSViewerRef.current) {
      pSViewerRef.current.setPanorama(currentRoom.image)
    }
  }, [currentRoom])

  useEffect(() => {
    const handleResize = () => {
      setViewerHeight(`${window.innerHeight}px`)
    }

    window.addEventListener('resize', handleResize)
    handleResize() // Set initial height
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const handleReady = () => {
    setIsLoading(false)
  }

  const navigateToRoom = (room: Room) => {
    setCurrentRoom(room)
  }

  return (
    <div className="relative w-full bg-black" style={{ height: viewerHeight }}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
          <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-white"></div>
        </div>
      )}
      <ReactPhotoSphereViewer
        ref={pSViewerRef}
        src={currentRoom.image}
        height={viewerHeight}
        width="100%"
        onReady={handleReady}
        navbar={[
          'autorotate',
          'zoom',
          'move',
          'fullscreen',
        ]}
        defaultZoomLvl={0}
        moveSpeed={1}
        plugins={[
          [VirtualTourPlugin, {
            positionMode: 'manual',
            renderMode: 'markers',
          }],
        ]}
      />
      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 p-4">
        <h2 className="text-white text-xl font-bold mb-4 text-center">{currentRoom.name}</h2>
        <div className="flex flex-wrap justify-center gap-2">
          {rooms.map((room) => (
            <button
              key={room.id}
              onClick={() => navigateToRoom(room)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentRoom.id === room.id
                  ? 'bg-white text-black'
                  : 'bg-gray-700 text-white hover:bg-gray-600'
              }`}
              aria-label={`Navigate to ${room.name}`}
            >
              {room.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}