// src/blocks/VrostHoursBlock/Component.tsx
'use client'
import React from 'react'
import { useLanguage } from '@/providers/Language'

type VrostHoursProps = {
  VrostHours?: {
    id?: string
    day?: string
    hours?: string
  }[]
}

export const VrostHoursBlockComponent: React.FC<VrostHoursProps> = ({ VrostHours }) => {
  if (!VrostHours || VrostHours.length === 0) return null
  const { language } = useLanguage()

  return (
    <div className="">
      <ul className="   flex md:flex-wrap flex-col md:flex-row max-w-250 justify-center  w-full gap-8 lg:gap-10">
        {VrostHours.map((item, index) => (
          <li lang={language === 'AB' ? 'ar' : 'en'} key={item.id || index}>
            <p
              className={`rich-text  font-medium ${index >= 5 ? 'text-primarygold' : 'text-primaryblack'}`}
            >
              {item.day}
            </p>
            <p className="rich-text  font-extralight">{item.hours}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
