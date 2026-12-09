'use client'
import React from 'react'

import type { Page } from '@/payload-types'

import RichText from '@/components/RichText'
import { useLanguage } from '@/providers/Language'

type LowImpactHeroType =
  | {
      children?: React.ReactNode
      english?: never
      arabic?: never
    }
  | (Page['hero'] & {
      children?: never
    })

export const LowImpactHero: React.FC<LowImpactHeroType> = ({ children, english, arabic }) => {
  const { language } = useLanguage()
  const content = language === 'AB' && arabic ? arabic : english
  return (
    <div className="container mt-16">
      <div className="max-w-[48rem]">
        {children || (content && <RichText data={content} enableGutter={false} />)}
      </div>
    </div>
  )
}
