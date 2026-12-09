'use client'
import React from 'react'

import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'
import { motion } from 'motion/react'
import Image from 'next/image'
import { useLanguage } from '@/providers/Language'

interface MediaTextBlockProps {
  heading: {
    title: string
    desktopSize: number
    mobileSize: number
    headingColor: string
    english: any
    arabic: any
    enableLink: boolean
    link: any
  }
  body: { bodytext: string }
  textAlign:
    | 'top-left'
    | 'center-top'
    | 'top-right'
    | 'middle-left'
    | 'center-middle'
    | 'middle-right'
    | 'bottom-left'
    | 'center-bottom'
    | 'bottom-right'
  imageblock: {
    imagePosition: 'image-left' | 'image-right' | 'image-below' | 'none'
    images: Array<{
      image: {
        url: string
        alt?: string
        width?: number
        height?: number
      }
    }>
  }
}

export const MediaTextBlock: React.FC<MediaTextBlockProps> = ({
  heading,
  body,

  imageblock,
  textAlign = 'center-middle',
}) => {
  const url1 = imageblock?.images?.[0]?.image?.url
  const url2 = imageblock?.images?.[1]?.image?.url
  const imagePosition = imageblock?.imagePosition
  const buttonDirection = heading.english.root.children[0].format
  const { language } = useLanguage()

  // Return null if either image URL is missing or unavailable

  // Determine image/section flex layout direction
  let containerClasses = 'flex items-center w-full mx-auto gap-12.5 '
  let hide = ' w-full h-auto lg:flex-row flex-col gap-15 items-center justify-center'

  if (imagePosition === 'image-left') {
    containerClasses += ' flex-col lg:flex-row-reverse'
    hide += 'flex '
  } else if (imagePosition === 'image-right') {
    containerClasses += ' flex-col lg:flex-row'
    hide += 'flex '
  } else if (imagePosition === 'image-below') {
    containerClasses += ' flex-col'
    hide += ' flex '
  } else if (imagePosition === 'none') {
    containerClasses += ' flex-col'
    hide += ' hidden '
  } else {
    containerClasses += 'flex-col' // 'below' layout
    hide += 'flex'
  }

  // 1. Map horizontal alignment (text alignment & flex cross-axis items)
  const getHorizontalClasses = (align: string) => {
    if (align.includes('left')) return 'text-left items-start'
    if (align.includes('right')) return 'text-right items-end'
    return 'text-center items-center' // covers center-top, center-middle, center-bottom
  }

  // 2. Map vertical alignment (flex main/cross-axis positioning depending on column layout)
  const getVerticalClasses = (align: string) => {
    if (align.startsWith('top')) return 'self-start'
    if (align.startsWith('bottom')) return 'self-end'
    return 'justify-center' // covers middle-*
  }

  const getTextHorizontalClasses = (align: string) => {
    if (align.includes('left')) return 'justify-start items-start'
    if (align.includes('right')) return 'justify-end items-end'
    return 'justify-center items-center' // covers center-top, center-middle, center-bottom
  }

  const horizontalClasses = getHorizontalClasses(textAlign)
  const verticalClasses = getVerticalClasses(textAlign)
  const buttonHorisontalClasses = getTextHorizontalClasses(buttonDirection)

  const width1 = imageblock?.images?.[0]?.image?.width || 500
  const height1 = imageblock?.images?.[0]?.image?.height || 500
  const imageAlt1 = imageblock?.images?.[0]?.image?.alt || `Coffee `
  const width2 = imageblock?.images?.[1]?.image?.width || 500
  const height2 = imageblock?.images?.[1]?.image?.height || 500
  const imageAlt2 = imageblock?.images?.[1]?.image?.alt || `Coffee`
  const imageCount = imageblock?.images?.length || 0

  const image1Style = {
    '--desktop-h': `${height1}px`,
  } as React.CSSProperties

  const image2Style: React.CSSProperties = {
    height: `${height2}px`,
  }

  const activeContent = language === 'AB' && heading.arabic ? heading.arabic : heading.english
  return (
    <div className="lg:px-30 md:px-20 px-5 lg:py-9 overflow-hidden">
      <div className={`${containerClasses} `}>
        <div
          className={`w-full lg:max-w-180 flex flex-col ${horizontalClasses} ${verticalClasses}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`rich-text ${heading.enableLink ? 'pb-10' : 'pb-0'}`}
            dir={language === 'AB' ? 'rtl' : 'ltr'}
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
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className={`flex w-full px-8 ${buttonHorisontalClasses} `}
          >
            {heading.enableLink && <CMSLink {...heading.link} />}
          </motion.div>
        </div>

        {imageCount <= 1 ? (
          <div className="w-full">
            {url1 && (
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                className="flex justify-center h-70 lg:h-(--desktop-h) w-full"
                style={image1Style}
              >
                <Image
                  alt={imageAlt1}
                  src={url1}
                  width={width1}
                  height={height1}
                  className="w-full object-cover object-center h-70 lg:h-full"
                />
              </motion.div>
            )}
          </div>
        ) : (
          <div className={`${hide} `}>
            {url1 && (
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                className="w-full flex justify-center lg:justify-end"
              >
                <Image
                  alt="coffee"
                  src={url1}
                  width={550}
                  height={550}
                  className="lg:max-w-180 object-cover  object-center h-81.25 flex"
                />
              </motion.div>
            )}

            {url2 && (
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                className="w-full"
              >
                <Image
                  alt="coffee"
                  width={400}
                  height={400}
                  src={url2}
                  className=" object-cover object-center lg:max-w-96.25 lg:h-137.5 h-81.25 flex w-full"
                />
              </motion.div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
