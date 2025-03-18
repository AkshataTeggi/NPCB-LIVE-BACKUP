





"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ReactPhotoSphereViewer } from "react-photo-sphere-viewer"
import { ChevronLeft, ChevronRight, Info, AlertCircle } from "lucide-react"
import type { Viewer } from "@photo-sphere-viewer/core"
import { MarkersPlugin } from "@photo-sphere-viewer/markers-plugin"

interface Scene {
  id: string
  title: string
  image: string
  description: string
}

const scenes: Scene[] = [
  {
    id: "entrance",
    title: "NPCB Entrance",
    image: "/tour/1 NPCB_Entrance.jpg?height=2000&width=4000",
    description: "ENTRY TO NPCB",
  },
  {
    id: "lobby",
    title: "NPCB Lobby",
    image: "/tour/2 NPCB_Lobby.jpg?height=2000&width=4000",
    description: "Lobby Area",
  },
  {
    id: "floor_entrance",
    title: "NPCB Floor Entrance",
    image: "/tour/3 NPCB_FloorEntrance.jpg?height=2000&width=4000",
    description: "Floor Entrance",
  },
  {
    id: "floor4_md_oven",
    title: "NPCB Floor4 MD&Oven",
    image: "/tour/4 NPCB_Floor4_MD&Oven.jpg?height=2000&width=4000",
    description: "Floor 4: MD & Oven",
  },
  {
    id: "floor3_stations",
    title: "NPCB Floor3 Stations",
    image: "/tour/5 NPCB_Floor3_Stations.jpg?height=2000&width=4000",
    description: "Floor 3: Stations",
  },
  {
    id: "floor7_hoven",
    title: "NPCB Floor7 Hoven",
    image: "/tour/6 NPCB_Floor7_HOven.jpg?height=2000&width=4000",
    description: "Floor 7: Hoven",
  },
  {
    id: "floor8_dage",
    title: "NPCB Floor8 Dage",
    image: "/tour/7 NPCB_Floor8_Dage.jpg?height=2000&width=4000",
    description: "Floor 8: Dage",
  },
  {
    id: "floor1_S&R",
    title: "NPCB Floor1 S&R",
    image: "/tour/8 NPCB_Floor1_S&R.jpg?height=2000&width=4000",
    description: "Floor 1: S & R",
  },
  {
    id: "floor10_poven",
    title: "NPCB Floor10 Poven",
    image: "/tour/9 NPCB_Floor10_POven.jpg?height=2000&width=4000",
    description: "Floor 10 : Poven",
  },
  {
    id: "floor11_iineo",
    title: "NPCB Floor11 Iineo",
    image: "/tour/10 NPCB_Floor11_iineo.jpg?height=2000&width=4000",
    description: "Floor 11: iineo",
  },
  {
    id: "floor12_ekra",
    title: "NPCB Floor12 Ekra",
    image: "/tour/11 NPCB_Floor12_Ekra.jpg?height=2000&width=4000",
    description: "Floor 12: Ekra",
  },
  {
    id: "washerroom",
    title: "NPCB Washerroom",
    image: "/tour/12 NPCB_Washerroom.jpg?height=2000&width=4000",
    description: "Washerroom",
  },
]

export default function Component() {
  const [currentScene, setCurrentScene] = useState<number>(0)
  const viewerRef = useRef<Viewer | null>(null)
  const [showInfo, setShowInfo] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isWebGlSupported, setIsWebGlSupported] = useState<boolean>(true)

  useEffect(() => {
    // Check for WebGL support
    const canvas = document.createElement("canvas")
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
    if (!gl) {
      setIsWebGlSupported(false)
      setError("WebGL is not supported in your browser. Please try a different browser.")
    }
  }, [])

  const handleSceneChange = (index: number) => {
    try {
      setCurrentScene(index)
      setShowInfo(false)

      if (viewerRef.current) {
        viewerRef.current.setPanorama(scenes[index].image)
        addHotspots(viewerRef.current, index)
      }
    } catch (err) {
      console.error("Error during scene change:", err)
      setError("An error occurred while changing the scene. Please try again.")
    }
  }

  const handleReady = (instance: Viewer) => {
    try {
      viewerRef.current = instance
      addHotspots(instance, currentScene)
    } catch (err) {
      console.error("Error during viewer initialization:", err)
      setError("An error occurred while initializing the viewer. Please try again or refresh the page.")
    }
  }

  const addHotspots = (instance: Viewer, sceneIndex: number) => {
    try {
      const markersPlugin = instance.getPlugin(MarkersPlugin) as MarkersPlugin | undefined

      if (markersPlugin) {
        const existingHotspots = markersPlugin.getMarkers()
        for (const hotspot of existingHotspots) {
          markersPlugin.removeMarker(hotspot.id)
        }
        switch (
          scenes[sceneIndex].id
          // Add more cases for other scenes as needed
        ) {
        }
      } else {
        console.error("MarkersPlugin not found!")
        setError("An internal error occurred. Please try refreshing the page.")
      }
    } catch (err) {
      console.error("Error while adding hotspots:", err)
      setError("An error occurred while adding interactive elements. Please try again.")
    }
  }

  if (!isWebGlSupported) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center bg-primary-900 text-white mt-16 px-4">
        <AlertCircle className="h-8 w-8 text-red-500 mb-4" />
        <p className="text-center">{error}</p>
      </div>
    )
  }

  return (
    <div className="w-full h-screen flex flex-col relative bg-primary-900 text-white mt-16">
      <h2 className="text-[18px] sm:text-2xl font-semibold p-2 sm:p-4 bg-primary/80 absolute top-0 left-0 right-0 z-10 text-center -mt-16 sm:-mt-20">
        Virtual Tour: {scenes[currentScene].title}
      </h2>
      <div className="flex-grow relative -mt-10">
        <ReactPhotoSphereViewer
          src={scenes[currentScene].image}
          height={"100%"}
          width={"100%"}
          littlePlanet={false}
          container={""}
          navbar={["autorotate", "zoom", "fullscreen"]}
          plugins={[MarkersPlugin]}
          onReady={handleReady}
        />
        <div className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 flex flex-col space-y-2 sm:space-y-4">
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
          className="absolute right-2 sm:right-4 top-2 sm:top-4 bg-gray-800/80 hover:bg-gray-700 text-white"
        >
          <Info className="h-4 w-4" />
          <span className="sr-only">Information</span>
        </Button>
        {showInfo && (
          <div className="absolute bottom-16 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4 p-2 sm:p-4 bg-gray-800/80 rounded-lg">
            <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2">{scenes[currentScene].title}</h3>
            <p className="text-sm sm:text-base">{scenes[currentScene].description}</p>
          </div>
        )}
      </div>
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {scenes.map((scene, index) => (
          <button
            key={scene.id}
            onClick={() => handleSceneChange(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${index === currentScene ? "bg-white" : "bg-gray-500"}`}
          >
            <span className="sr-only">{scene.title}</span>
          </button>
        ))}
      </div>

      {error && (
        <div className="absolute top-2 sm:top-4 left-2 sm:left-4 p-2 sm:p-4 bg-red-500/80 text-white rounded-lg text-sm sm:text-base">
          <p>{error}</p>
        </div>
      )}
    </div>
  )
}























