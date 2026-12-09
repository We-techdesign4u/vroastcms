'use client'
import React from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { useLanguage } from '@/providers/Language'

export const MediumImpactHero: React.FC<Page['hero']> = ({ links, media, english, arabic }) => {
  const { language } = useLanguage()

  const activeContent = language === 'AB' && arabic ? arabic : english
  return (
    <div
      className="relative h-screen flex items-center justify-center text-white"
      data-theme="dark"
    >
      <div className="  z-10  w-fit h-fit flex flex-col justify-center items-center group">
        <div
          dir={language === 'AB' ? 'rtl' : 'ltr'}
          lang={language === 'AB' ? 'ar' : 'en'}
          className="rich-text text-center  md:w-full md:px-10 px-0 "
        >
          {activeContent && (
            <RichText className="" enableProse={false} data={activeContent} enableGutter={false} />
          )}
        </div>
        <span className="md:h-1.5 h-[3px] rounded-full w-full group-hover:w-[120%]  transition-all duration-300 bg-white flex"></span>
      </div>
      <div className="h-full bg-black absolute w-full select-none">
        {media && typeof media === 'object' && (
          <Media
            videoClassName={'h-screen w-full object-cover object-center'}
            fill
            imgClassName="-z-10 object-cover"
            priority
            resource={media}
          />
        )}
      </div>
    </div>
  )
}
