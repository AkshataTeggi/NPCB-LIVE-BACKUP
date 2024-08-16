 
'use client'
import {  FacebookIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from 'lucide-react'
import React, { useState } from 'react'
import Link from 'next/link';
type Props = {}

export const LayoutFooter = (props: Props) => {
 
  return (
    <footer className="bg-custom-green text-white py-6 md:py-0">
    <div className="container mx-auto px-4 flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
      <div className="flex items-center space-x-4">
        <Link href="#" className="text-white hover:text-custom-green" prefetch={false}>
          <FacebookIcon className="h-6 w-6" />
          <span className="sr-only">Facebook</span>
        </Link>
        <Link href="#" className="text-white hover:text-custom-green" prefetch={false}>
          <TwitterIcon className="h-6 w-6" />
          <span className="sr-only">Twitter</span>
        </Link>
        <Link href="#" className="text-white hover:text-custom-green" prefetch={false}>
          <LinkedinIcon className="h-6 w-6" />
          <span className="sr-only">LinkedIn</span>
        </Link>
        <Link href="#" className="text-white hover:text-custom-green" prefetch={false}>
          <InstagramIcon className="h-6 w-6" />
          <span className="sr-only">Instagram</span>
        </Link>
      </div>
      <p className="text-center text-sm leading-loose text-white md:text-left">
        © 2024 Network PCB. All rights reserved.
      </p>
    </div>
  </footer>
  )
}