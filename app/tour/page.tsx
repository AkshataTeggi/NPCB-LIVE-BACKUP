"use client";

import VirtualTour from "@/components/application/tour/VirtualTour";
import PublicLayout from "@/components/layout/PublicLayout";

 
export default function Component() {
 

  return (
  <div className="  mt-36 md:mt-48 bg-gradient-to-b from-gray-50 to-white">
  <PublicLayout><div className="  bg-gradient-to-b from-gray-50 to-white">

  <div className="relative w-full" style={{ height: 'calc(100vh - 40vh)' }}>
 

 <VirtualTour />
 </div>
 </div></PublicLayout>
 </div>
  )
}