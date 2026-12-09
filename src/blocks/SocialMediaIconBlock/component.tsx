// src/blocks/VrostHoursBlock/Component.tsx
import React from 'react'

import Link from 'next/link'
import Image from 'next/image'

type SocialMediaIconProps = {
  socialMediaIcon?: {
    id?: string
    Icon?: {
      url: string
      alt?: string
    }
    Link?: string
  }[]
}

export const SocialMediaIconBlockComponent: React.FC<SocialMediaIconProps> = ({
  socialMediaIcon,
}) => {
  // const socials = socialMediaIcon?. || []

  return (
    <div className="flex gap-2">
      {socialMediaIcon?.map((social, i) => (
        <Link
          href={social?.Link}
          key={i}
          className="w-7.5 h-7.5 flex cursor-pointer justify-center items-center rounded-[6px] bg-primarygold"
        >
          <Image src={social?.Icon?.url} width={20} height={20} alt="social" />
        </Link>
      ))}
    </div>

    // <div className="flex gap-2">
    //   <Link
    //     href={'/'}

    //     className="w-7.5 h-7.5 flex cursor-pointer justify-center items-center rounded-[6px] bg-primarygold"
    //   ></Link>
    // </div>
  )
}
