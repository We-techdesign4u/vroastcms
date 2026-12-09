'use client'
import { Button, type ButtonProps } from '@/components/ui/button'
import { cn } from '@/utilities/ui'
import Link from 'next/link'
import React from 'react'
import { motion } from 'motion/react'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/providers/Language'

import type { Page, Post } from '@/payload-types'

type CMSLinkType = {
  appearance?: 'inline' | ButtonProps['variant']
  children?: React.ReactNode
  className?: string
  enlabel?: string | null
  ablabel?: string | null
  newTab?: boolean | null
  reference?: {
    relationTo: 'pages' | 'posts'
    value: Page | Post | string | number
  } | null
  size?: ButtonProps['size'] | null
  type?: 'custom' | 'reference' | null
  url?: string | null
  onClick?: () => void
  activecolor: string
  textcolor: string
  hovercolor: string
}

export const CMSLink: React.FC<CMSLinkType> = (props) => {
  const {
    type,
    appearance = 'inline',
    children,
    className,
    enlabel,
    ablabel,
    newTab,
    reference,
    size: sizeFromProps,
    url,
    onClick,
    activecolor,
    textcolor,
    hovercolor,
  } = props

  const isAnchorLink = type === 'custom' && Boolean(url?.includes('#'))

  const { language } = useLanguage()

  const activelabel = language === 'AB' ? ablabel : enlabel

  const href =
    type === 'reference' && typeof reference?.value === 'object' && reference.value.slug
      ? `${reference?.relationTo !== 'pages' ? `/${reference?.relationTo}` : ''}/${
          reference.value.slug
        }`
      : isAnchorLink
        ? '#'
        : url

  if (!href) return null

  const size = appearance === 'link' ? 'clear' : sizeFromProps
  const newTabProps = newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {}

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isAnchorLink && url) {
      e.preventDefault() // Always stop the "#" href from jumping to the top of the page
      const targetId = url.split('#')[1]
      const element = targetId ? document.getElementById(targetId) : null

      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }

    if (onClick) {
      onClick()
    }
  }

  /* Ensure we don't break any styles set by richText */
  if (appearance === 'outline') {
    return (
      <Link
        onClick={handleClick}
        className={cn(
          className,
          'md:px-15 px-8 w-fit border-[1.5px] py-3 border-primarygold text-primarygold hover:text-white group/btn relative overflow-hidden flex items-center justify-center text-[15px] font-semibold cursor-pointer',
        )}
        href={href || url || ''}
        {...newTabProps}
      >
        <span
          className={`w-full h-full bg-primarygold transition-all duration-300 ease-in-out group-hover/btn:left-0  absolute -left-[100%]`}
        ></span>
        <motion.div
          lang={language === 'AB' ? 'ar' : 'en'}
          className="rich-text z-10 text-[13px] md:text-[15px]  font-proximanova font-medium uppercase"
        >
          <h6>{activelabel && activelabel}</h6>
          {children && children}
        </motion.div>
      </Link>
    )
  }

  if (appearance === 'outlineWhite') {
    return (
      <Link
        onClick={handleClick}
        className={cn(
          className,
          'md:px-15 px-8 w-fit border-[1.5px] py-3 border-white text-white hover:text-primarygold group/btn relative overflow-hidden flex items-center justify-center text-[15px] font-semibold cursor-pointer',
        )}
        href={href || url || ''}
        {...newTabProps}
      >
        <span
          className={`w-full h-full bg-white transition-all duration-300 ease-in-out group-hover/btn:left-0  absolute -left-[100%]`}
        ></span>
        <motion.div
          lang={language === 'AB' ? 'ar' : 'en'}
          className="rich-text z-10 text-[13px] md:text-[15px]  font-proximanova font-medium uppercase"
        >
          <h6>{activelabel && activelabel}</h6>
          {children && children}
        </motion.div>
      </Link>
    )
  }
  const pathname = usePathname()

  if (language === 'AB') {
    const isActive = pathname === href
    return (
      <Button
        lang={language === 'AB' ? 'ar' : 'en'}
        asChild
        className={className}
        size={size}
        variant={appearance}
      >
        <Link onClick={onClick} className={cn(className)} href={href || url || ''} {...newTabProps}>
          <div className="text-nowrap font-itcblair leading-3 w-fit block ">
            <div className="rich-text">
              <h5
                className={` font-cairo inline-block ${isActive ? activecolor : textcolor} hover:${hovercolor}`}
              >
                {ablabel}
              </h5>
            </div>

            {children && children}
          </div>
        </Link>
      </Button>
    )
  }

  const duration = 0.25
  const stagger = 0.025

  return (
    <Button asChild className={className} size={size} variant={appearance}>
      <Link onClick={onClick} className={cn(className)} href={href || url || ''} {...newTabProps}>
        <motion.div
          initial="initial"
          whileHover={'hovered'}
          className="text-nowrap leading-5 font-itcblair relative w-fit block overflow-hidden uppercase"
        >
          <div>
            {enlabel?.split('').map((l: string, i: number) => {
              const isActive = pathname === href
              return (
                <motion.span
                  className={`inline-block ${isActive ? activecolor : textcolor}`}
                  variants={{ initial: { y: 0 }, hovered: { y: '-100%' } }}
                  transition={{ duration: duration, ease: 'easeInOut', delay: stagger * i }}

                  key={i}
                >
                  {l === ' ' ? '\u00A0' : l}
                </motion.span>
              )
            })}
          </div>
          <div className="absolute inset-0">
            {enlabel?.split('').map((l: string, i: number) => {
              return (
                <motion.span
                  variants={{ initial: { y: '100%' }, hovered: { y: 0 } }}
                  transition={{
                    duration: duration,
                    ease: 'easeInOut',
                    delay: stagger * i,
                  }}
                  key={i}
                  className={`inline-block ${hovercolor} `}
                >
                  {l === ' ' ? '\u00A0' : l}
                </motion.span>
              )
            })}
          </div>
          {/* {label && label} */}
          {children && children}
        </motion.div>
      </Link>
    </Button>
  )
}
