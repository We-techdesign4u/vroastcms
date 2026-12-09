'use client'

import { usePathname } from 'next/navigation'
import { ReactNode } from 'react'

interface ConditionalFooterProps {
  children: ReactNode
}

export default function ConditionalFooter({ children }: ConditionalFooterProps) {
  const pathname = usePathname()
  const isHome = pathname === '/' || pathname === '/comingsoon'

  // If we are on the home page, don't render the footer
  if (isHome) {
    return null
  }

  return <>{children}</>
}
