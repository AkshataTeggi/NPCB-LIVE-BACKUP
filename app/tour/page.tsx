"use client";

import VirtualTour from "@/components/application/tour/VirtualTour";
import PublicLayout from "@/components/layout/PublicLayout";

 
export default function Component() {
 

  return (
  <div className="  mt-28 bg-gradient-to-b from-gray-50 to-white">
  return (<PublicLayout><div className="  mt-16 bg-gradient-to-b from-gray-50 to-white">

  <div className="relative w-full" style={{ height: 'calc(100vh - 40vh)' }}>
 

 <VirtualTour />
 </div>
 </div></PublicLayout>
 </div>
  )
}