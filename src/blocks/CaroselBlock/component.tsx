'use client'
import React from 'react'

import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'
import Image from 'next/image'
import { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useLanguage } from '@/providers/Language'

interface CaroselBlockProps {
  blockType: 'caroselBlock'
  blockName?: string | null
  id?: string | null
  // 👇 This is the array wrapping all your slide fields
  block?:
    | {
        id?: string | null
        // 👇 This is your richText field (Lexical editor JSON state)
        // content?: DefaultTypedEditorState | null
        english?: any
        arabic?: any
        textAlign?:
          | 'top-left'
          | 'center-top'
          | 'top-right'
          | 'middle-left'
          | 'center-middle'
          | 'middle-right'
          | 'bottom-left'
          | 'center-bottom'
          | 'bottom-right'
          | null
          | any
        imageblock?: {
          imagePosition?: 'image-left' | 'image-right' | 'image-below' | 'none' | null | any
          image?: any
          imageheight?: number | null
          imagewidth?: number | null
        }
      }[]
    | null
}

export const CaroselBlock: React.FC<CaroselBlockProps> = ({ block }) => {
  const { language } = useLanguage()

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

  const targetRef = useRef(null)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1024)
    }

    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  // Track scroll progress only needed for desktop
  const { scrollYProgress } = useScroll({
    target: targetRef,
  })

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-90%'])

  return (
    <div ref={targetRef} className={` relative lg:py-10 ${isDesktop ? 'h-[300vh]' : 'h-auto'}`}>
      <div
        className={` ${isDesktop ? 'sticky  top-10 flex h-screen items-center  overflow-hidden' : 'flex flex-col overflow-x-hidden px-5 gap-0'}`}
      >
        <motion.div
          style={isDesktop ? { x } : {}}
          className={`flex ${isDesktop ? 'px-30 h-full gap-10' : 'flex-col md:px-5 gap-0 w-full'}`}
        >
          {block?.map((slide, i) => {
            const position = slide.imageblock?.imagePosition || 'none'
            const align = slide.textAlign || 'center-top'
            const media = slide.imageblock?.image
            const horizontalClasses = getHorizontalClasses(slide.textAlign)
            const verticalClasses = getVerticalClasses(slide?.textAlign)
            const imagePosition = slide.imageblock?.imagePosition

            let containerClasses =
              'flex items-center overflow-hidden lg:h-165 mx-auto py-10  md:py-15'
            let hide = ' w-full h-auto  md:flex-row flex-col items-center justify-center'

            if (imagePosition === 'image-left') {
              containerClasses += ' flex-col md:flex-row-reverse'
              hide += 'flex '
            } else if (imagePosition === 'image-right') {
              containerClasses += ' flex-col md:flex-row'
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

            const hasValidImage =
              position !== 'none' && media && typeof media === 'object' && Boolean(media.url)

            // 4. Use custom dimensions if provided, otherwise fall back to Media's native dimensions
            const width =
              slide.imageblock?.imagewidth || (hasValidImage ? media.width : null) || 800
            const height =
              slide.imageblock?.imageheight || (hasValidImage ? media.height : null) || 600

            const activeContent = language === 'AB' && slide.arabic ? slide.arabic : slide.english

            return (
              <div key={i} className={`${containerClasses} ${hasValidImage ? 'gap-10' : 'gap-0'} `}>
                <div
                  className={`w-full lg:w-155.5 flex flex-col ${horizontalClasses} ${verticalClasses}`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className={`rich-text`}
                    dir={language === 'AB' ? 'rtl' : 'ltr'}
                    lang={language === 'AB' ? 'ar' : 'en'}
                  >
                    {activeContent && (
                      <RichText data={activeContent} enableGutter={false} enableProse={false} />
                    )}
                  </motion.div>
                </div>

                <div className="">
                  {hasValidImage && media.url && (
                    <motion.div
                      initial={{ opacity: 0, x: 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                      className="flex justify-center h-70 lg:h-(--desktop-h) lg:w-(--desktop-w) w-full"
                      style={
                        {
                          '--desktop-w': slide.imageblock?.imagewidth
                            ? `${slide.imageblock.imagewidth}px`
                            : 'auto',
                          '--desktop-h': slide.imageblock?.imageheight
                            ? `${slide.imageblock.imageheight}px`
                            : 'auto',
                        } as React.CSSProperties
                      }
                    >
                      <Image
                        alt={media.alt || 'coffee'}
                        src={media.url}
                        width={width}
                        height={height}
                        className="w-full h-full object-cover object-center "
                      />
                    </motion.div>
                  )}
                </div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}
