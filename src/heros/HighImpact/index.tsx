'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import Image from 'next/image'
import { Logo } from '@/components/Logo/Logo'

export const HighImpactHero: React.FC<Page['hero']> = ({ links, media, english, arabic, poster }) => {
  const { setHeaderTheme } = useHeaderTheme()
  

  useEffect(() => {
    setHeaderTheme('dark')
  })

  return (
    <div
      className="relative h-screen flex items-center justify-center text-white"
      data-theme="dark"
    >
      <div className=" mb-8 z-10 relative flex items-center justify-center">
        <Logo
          loading="eager"
          priority="high"
          appearance="white"
          className={'md:w-100 h-auto w-50'}
        />
      </div>
      <div className="h-full bg-black absolute w-full select-none">
        {media && typeof media === 'object' && (
          <Media
            videoClassName={'h-screen w-full object-cover object-center'}
            fill
            imgClassName="-z-10 h-screen w-full object-cover object-center"
            priority
            resource={media}
            poster={poster}
          />
        )}
      </div>
    </div>
  )
}
