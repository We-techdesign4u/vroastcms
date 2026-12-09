'use client'

import React from 'react'

import type { Header as HeaderType } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import { SearchIcon } from 'lucide-react'

export const HeaderNav: React.FC<{
  data: HeaderType
  onClick?: () => void
}> = ({ data, onClick }) => {
  const navItems = data?.navItems || []

  return (
    <nav className="h-full  py-12 pl-5 md:px-35.75 md:py-10.75 gap-8 md:gap-9.25 flex flex-col w-full">
      {navItems.map(({ link }, i) => {
        return (
          <div className="w-fit" key={i}>
            <CMSLink
              activecolor="text-primarygold"
              textcolor="text-primarygreen"
              hovercolor="text-primarygold"
              {...link}
              className={'text-[17px] md:text-[25px] font-medium text-primarygreen'}
              onClick={onClick}
              appearance="link"
            />
          </div>
        )
      })}
    </nav>
  )
}
