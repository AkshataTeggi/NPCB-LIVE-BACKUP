'use client'

import "./globals.css";
import HomeAboutComponent from '@/components/application/home/HomeAbout'
import HomeServiceComponent from '@/components/application/home/HomeService'
import CallQuotationComponent from '@/components/application/home/CallQuotation'
import { Herobanner } from "@/components/application/home/Herobanner";
 
export default function Component() {
 


  return (

      <main className="flex-1">

        <Herobanner/>
        <HomeAboutComponent/>
        {/* Add more sections for About Us, Services, Products, Gallery, Guidance, and Contact Us */}
       <HomeServiceComponent/>
    
       <CallQuotationComponent/>
    
      </main>
     
  )
}