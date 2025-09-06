"use client"

import VirtualTour from "@/components/application/tour/VirtualTour"
import PublicLayout from "@/components/layout/PublicLayout"

export default function Component() {
  return (
    <div className=" bg-gradient-to-b from-gray-50 to-white min-h-screen flex flex-col ">
      <div className="flex-grow">
        <PublicLayout>
          <VirtualTour />
        </PublicLayout>
      </div>
    </div>
  )
}
