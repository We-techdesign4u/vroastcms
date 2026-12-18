import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'
import Image from 'next/image'
import { Copyright, FooterContact, Newsletter, Navs } from './FooterContact'

// import { useState, useEffect } from 'react'

export async function Footer() {
  const footerData = await getCachedGlobal('footer', 1)()

  const navItems = footerData?.navItems || []
  const copyrighttext = footerData?.copyright || {}
  const contactinfo = footerData?.contactInfo || []

  return (
    <footer className="w-full text-primarygold py-20 px-5 md:px-20 lg:px-30">
      <div className="py-20 lg:gap-14 gap-10 lg:flex-row border-t-[1px] flex border-primarygold justify-between flex-col">
        <div className="lg:w-180 w-full justify-center flex">
          <Link className="" href="/">
            <Logo className="max-w-80 w-full " />
          </Link>
        </div>

        {/* <ThemeSelector /> */}
        <div className="col-span-1">
          {/* <nav className="flex flex-col gap-7 items-start">
            {navItems.map(({ link }, i) => {
              return (
                <CMSLink
                  appearance="link"
                  activecolor="text-primarygold"
                  textcolor="text-primarygreen"
                  hovercolor="text-primarygold"
                  className="text-[15px] md:text-[18px] text-primarygold"
                  key={i}

                  {...link}
                />
              )
            })}
          </nav> */}
          <Navs navItems={navItems} />
        </div>

        <FooterContact contactinfo={contactinfo} />

        <Newsletter />
      </div>
      <Copyright copyrighttext={copyrighttext} />

      {/* <div className="w-full text-[13px] gap-5 flex md:flex-row flex-col justify-between">

        <div className=" flex md:w-fit w-full justify-between md:justify-start gap-3">
          <Link href={'/comingsoon'}>Terms & Condition</Link>
          <Link href={'/comingsoon'}>Privacy Policy</Link>
        </div>
        <div>
          <p>{footerData.copyrightText}</p>
        </div>
      </div> */}
    </footer>
  )
}
