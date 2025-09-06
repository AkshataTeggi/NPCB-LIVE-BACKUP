'use client'

import MainNavigation from "./MainNavigation"
import { TopBar } from "./Topbar"

export function LayoutHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <TopBar />
      <MainNavigation />
    </header>
  )
}



