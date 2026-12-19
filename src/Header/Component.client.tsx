'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'

import type { Header } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'
import { HeaderNav } from './Nav'
import { useLanguage } from '@/providers/Language'
import { CMSLink } from '@/components/Link'

interface HeaderClientProps {
  data: Header
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const { language, setLanguage } = useLanguage()

  const { headerTheme, setHeaderTheme } = useHeaderTheme()

  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = (): void => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = (): void => {
    setIsOpen(!isOpen)
  }

  const closeMenu = (): void => {
    setIsOpen(false)
  }
  const topmenu = data?.topNav || []
  const moremenu = data?.MoreNav || []

  return (
    <header className="fixed w-full top-0 left-0 z-50 " {...(theme ? { 'data-theme': theme } : {})}>
      <div className="w-full flex justify-center  relative">
        {/*Toggle button header*/}
        <div
          className={`${isScrolled ? 'bg-primarygreen/30' : 'bg-transparent'} ${isScrolled && isOpen ? 'bg-transparent' : ''} h-12.75 px-5 md:px-12 py-2.5 w-full flex relative [contain-type:inline-size] cursor-pointer group/bar ${isOpen ? 'hover:bg-transparent' : 'hover:bg-primarygreen/40'}  relative z-50
            `}
        >
          <div
            id="left"
            className={`
    absolute left-5 md:left-12 top-1/2 -translate-y-1/2
    flex items-center
    transition-all duration-700 ease-in-out
    ${
      language === 'AB'
        ? 'translate-x-[calc(100cqw-100%-2.5rem)] md:translate-x-[calc(100cqw-100%-6rem)] flex-row-reverse'
        : 'translate-x-0 flex-row'
    }
  `}
          >
            <button
              id="menu-toggle"
              type="button"
              aria-label="Toggle Menu"
              onClick={toggleMenu}
              className="w-6.75 h-5 group relative  flex flex-col justify-between"
            >
              <span
                className={`transition-all duration-300 group-hover:bg-primarygold w-6.75 h-[3.5px]  rounded-full  ${
                  isOpen ? 'rotate-45 bg-primarygreen translate-y-[8px]' : 'bg-[#F1F1EF]'
                } ${isOpen ? 'bg-primarygreen/50' : 'bg-[#F1F1EF]'} `}
              ></span>
              <span
                className={`transition-all duration-300 w-6.75 group-hover:bg-primarygold h-[3.5px] rounded-full bg-[#F1F1EF] ${
                  isOpen ? 'opacity-0' : ''
                } ${isOpen ? 'bg-primarygreen/50' : 'bg-[#F1F1EF]'}`}
              ></span>
              <span
                className={`transition-all duration-300 group-hover:bg-primarygold w-6.75 h-[3.5px] rounded-full  ${
                  isOpen ? '-rotate-45 bg-primarygreen -translate-y-[8px]' : 'bg-[#F1F1EF]'
                } ${isOpen ? 'bg-primarygreen/50' : 'bg-[#F1F1EF]'}`}
              ></span>
            </button>
            {/*extra menu*/}
            <div
              className={` px-10 gap-5 ${language === 'AB' ? 'flex-row-reverse' : 'flex-row'} ${isOpen ? 'opacity-0 hidden' : 'opacity-100 md:flex hidden '}`}
            >
              {topmenu.map((menu, i) => {
                const activeContent = language === 'AB' ? menu.link.ablabel : menu.link.label
                if (menu.link.label == 'MORE') {
                  return (
                    <div key={i} className="relative   group">
                      <span className=" flex gap-2 text-white/80  ">
                        <CMSLink
                          activecolor="text-white"
                          textcolor="text-white/70"
                          hovercolor="text-white"
                          appearance="link"
                          className="h-full"
                          {...menu.link}
                        />

                        <span className=" flex flex-row justify-center items-center transition-all transform group-hover:rotate-180">
                          <svg className="h-3 w-3 rotate-90" viewBox="0 0 82.84 81.84">
                            <g>
                              <polyline
                                points="26.13 9.63 57.03 41 25.82 72.21"
                                fill="none"
                                stroke="#ffffff"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="10"
                              />
                            </g>
                          </svg>
                        </span>
                      </span>
                      <span className="absolute group-hover:flex hidden  pt-4">
                        <span className="flex min-w-50 flex-col justify-start items-start min-h-40 shadow-md bg-white/90 rounded-md px-5 py-5 gap-5">
                          {moremenu.map((item, i) => {
                            return (
                              <CMSLink
                                activecolor="text-primarygold"
                                textcolor="text-primarygreen"
                                hovercolor="text-primarygold"
                                appearance="link"

                                key={i}
                                {...item.link}
                              />
                            )
                          })}
                        </span>
                      </span>
                    </div>
                  )
                }
                return (
                  <div key={i}>
                    <CMSLink
                      activecolor="text-white"
                      textcolor="text-white/70"
                      hovercolor="text-white"
                      appearance="link"
                      className=""
                      {...menu.link}
                    />
                  </div>
                )
              })}
            </div>
          </div>

          <div
            id="right"
            className={`
    absolute left-5 md:left-12 top-1/2 -translate-y-1/2
    text-white md:text-[15px] flex gap-2
    transition-all duration-700 ease-in-out
    ${
      language === 'AB'
        ? 'translate-x-0'
        : 'translate-x-[calc(100cqw-100%-2.5rem)] md:translate-x-[calc(100cqw-100%-6rem)]'
    }
  `}
          >
            <button
              type="button"
              onClick={() => setLanguage('AB')}
              className={`transition-opacity duration-300 ${
                language !== 'AB' ? 'opacity-50' : 'opacity-100'
              } cursor-pointer`}
            >
              AB
            </button>

            <button
              type="button"
              onClick={() => setLanguage('EN')}
              className={`transition-opacity duration-300 ${
                language !== 'EN' ? 'opacity-50' : 'opacity-100'
              } cursor-pointer`}
            >
              EN
            </button>
          </div>
        </div>

        {/*slide-in menu*/}
        <div
          className={`fixed top-0 left-0 h-screen flex overflow-hidden items-center transition-all duration-1000 ease-out ${
            isOpen
              ? 'translate-x-0 opacity-100'
              : '-translate-x-full opacity-70 pointer-events-none'
          }`}
        >
          <div className="bg-[#F1F1EF]/90 w-screen shrink-0 flex h-full"></div>
          <svg className="h-full shrink-0" viewBox="0 0 162.22 768">
            <polygon points="0 768 0 768 162.22 0 0 0 0 768" fill="#F1F1EF" opacity="0.9" />
          </svg>
        </div>

        <div
          className={` ${isOpen ? 'opacity-100 block' : 'opacity-0 hidden'} fixed top-5  w-full`}
        >
          <div className="w-full flex justify-center mt-5">
            <div className="md:h-30 flex ">
              <Link
                className="h-13 transition-all transform hover:h-30 overflow-hidden"
                onClick={() => setIsOpen(false)}
                href={'/'}
              >
                <Logo loading="eager" priority="high" className="h-25 dark:invert-0" />
              </Link>
            </div>
          </div>
          <HeaderNav onClick={closeMenu} data={data} />
        </div>
      </div>
    </header>
  )
}
