'use client'

import { useLanguage } from '@/providers/Language'
import RichText from '@/components/RichText'
import type { JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import { CMSLink } from '@/components/Link'
import Link from 'next/link'

export function FooterContact({ contactinfo }: { contactinfo: any }) {
  const { language } = useLanguage()

  const activeContent =
    language === 'AB' && contactinfo?.arabic ? contactinfo.arabic : contactinfo?.english

  return (
    <div
      dir={language === 'AB' ? 'rtl' : 'ltr'}
      lang={language === 'AB' ? 'ar' : 'en'}
      id="contactinfo"
      className="rich-text  gap-6 flex col-span-1 w-full lg:w-150 flex-col"
    >
      {activeContent && <RichText enableGutter={false} data={activeContent} enableProse={false} />}
    </div>
  )
}

export function Navs({ navItems = [] }: { navItems?: { link: any }[] }) {
  const { language } = useLanguage()
  const activelang = language === 'AB' ? true : false

  return (
    <nav className={`flex  py-3 flex-col gap-7  ${activelang ? 'items-end ' : 'items-start'}`}>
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
    </nav>
  )
}

export function Newsletter({}: {}) {
  const { language } = useLanguage()

  const contactinfo = {
    arabic: {
      heading: 'النشرة البريدية',
      placeholder: 'بريدك الإلكتروني',
      text: '*بتحديد هذا المربع، فإنك توافق على استلام نشرتنا البريدية عبرالبريد الإلكتروني، بما في ذلك الرسائل التسويقية المخصصة حولعروض وخدمات ف يروست (VROAST). ',
      button: 'اشترا ك',
    },
    english: {
      heading: 'Newsletter',
      placeholder: 'Your Email',
      text: '*By checking this box, you agree to receive our newsletter by email, including personalised commercial communications about VROAST offers and services.',
      button: 'SUBSCRIBE',
    },
  }

  const activeContent =
    language === 'AB' && contactinfo.arabic ? contactinfo.arabic : contactinfo?.english

  return (
    <div
      lang={language === 'AB' ? 'ar' : 'en'}
      dir={language === 'AB' ? 'rtl' : 'ltr'}
      className="rich-text flex flex-col w-full lg:w-fit lg:col-span-2 gap-5"
    >
      <h5 className="rich-text  text-primarygold ">{activeContent.heading}</h5>
      <div>
        <input
          type="text"
          className="h-10 border-[1px] border-primarygold p-2 rounded-[5px] w-full "
          placeholder={activeContent.placeholder}
        />
      </div>
      <div className="flex gap-3">
        <div>
          <input type="checkbox" />
        </div>
        <h6 className="rich-text ">{activeContent.text}</h6>
      </div>

      <div className="w-full ">
        <CMSLink
          activecolor="text-primarygold"
          textcolor="text-black"
          hovercolor="text-primarygold"
          appearance={'outline'}
          url={'/comingsoon'}
          label={contactinfo.english.button}
          ablabel={contactinfo.arabic.button}
        />
      </div>
    </div>
  )
}

export function Copyright({ copyrighttext }: { copyrighttext: any }) {
  const { language } = useLanguage()

  const contactinfo = {
    arabic: {
      TCtitle: 'الشروط واألحكام',
      PPtitle: 'سياسة الخصوصية',
    },
    english: {
      TCtitle: 'Terms & Condition',
      PPtitle: 'Privacy Policy',
    },
  }
  const activeContent = language === 'AB' ? contactinfo.arabic : contactinfo?.english
  const activelanguage =
    language === 'AB' ? copyrighttext.abCopyrightText : copyrighttext?.enCopyrightText
  return (
    <div
      lang={language === 'AB' ? 'ar' : 'en'}
      className="w-full gap-5 flex md:flex-row flex-col justify-between"
    >
      <div className=" flex md:w-fit w-full justify-between md:justify-start gap-4">
        <Link className="rich-text hover:text-black" href={'/comingsoon'}>
          <h6 className="">{activeContent.TCtitle}</h6>
        </Link>
        <Link className="rich-text hover:text-black" href={'/comingsoon'}>
          <h6>{activeContent.PPtitle}</h6>
        </Link>
      </div>
      <div className="rich-text">
        <h6>{activelanguage}</h6>
      </div>
    </div>
  )
}
