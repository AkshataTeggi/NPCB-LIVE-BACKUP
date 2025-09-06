'use client'

import "./globals.css";
import HomeAboutComponent from '@/components/application/home/HomeAbout'
import HomeServiceComponent from '@/components/application/home/HomeService'
import CallQuotationComponent from '@/components/application/home/CallQuotation'
import { Herobanner } from "@/components/application/home/Herobanner";
import PublicLayout from "@/components/layout/PublicLayout";

export default function Component() {
  return (
    <PublicLayout>
      <div className="min-h-screen mt-16 to-secondary/10">
        <Herobanner />
        <HomeAboutComponent />
        {/* Add more sections for About Us, Services, Products, Gallery, Guidance, and Contact Us */}
        <HomeServiceComponent />
        <CallQuotationComponent />
      </div></PublicLayout>

  )
}