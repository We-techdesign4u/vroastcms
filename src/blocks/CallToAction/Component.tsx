'use client'
import React from 'react'

import type { CallToActionBlock as CTABlockProps } from '@/payload-types'
import { motion } from 'motion/react'
import RichText from '@/components/RichText'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { useLanguage } from '@/providers/Language'

import { CMSLink } from '@/components/Link'
import Image from 'next/image'

export const CallToActionBlock: React.FC<CTABlockProps> = ({ heading, image }) => {
  // const url = image.url
  const url = typeof image === 'object' && image !== null ? image.url : ''
  const { language } = useLanguage()

  const activeContent = language === 'AB' && heading?.arabic ? heading.arabic : heading?.english

  return (
    <div
      style={{ backgroundImage: `url('${url}')` }}
      className={`bg-center bg-cover bg-no-repeat  bg-primarygold  bg-blend-multiply px-5 py-10 md:py-30`}
    >
      <div className="w-full gap-10 text-center justify-center items-center  flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`rich-text text-white max-w-220`}

          lang={language === 'AB' ? 'ar' : 'en'}
        >
          {activeContent && (
            <RichText enableGutter={false} data={activeContent} enableProse={false} />
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
        >
          <div className={`flex w-full justify-center`}>
            {heading?.enableLink && <CMSLink appearance="outlineWhite" {...heading.link} />}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
