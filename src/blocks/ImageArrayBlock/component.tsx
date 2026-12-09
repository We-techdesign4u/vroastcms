import React from 'react'
import Image from 'next/image'

interface ImageArrayBlockProps {
  images?: Array<{
    image: {
      url: string
      alt?: string
      width?: number
      height?: number
    }
  }>
}

export const ImageArrayBlock: React.FC<ImageArrayBlockProps> = ({ images }) => {
  if (!images || images.length === 0) {
    return null
  }

  return (
    <div className="flex flex-col md:flex-row gap-6 w-full max-w-355 mx-auto md:px-30 px-5 py-10 items-center justify-center">
      {images.map((item, index) => {
        const media = item?.image
        const imageUrl = media?.url

        if (!imageUrl) return null

        // Use Payload's width/height if available, otherwise provide safe fallbacks
        const width = media?.width || 500
        const height = media?.height || 500
        const imageAlt = media?.alt || `Coffee image ${index + 1}`

        const wrapperStyle: React.CSSProperties = {
          height: `${height}px`,
        }
        return (
          <div key={index} className="md:float-left " style={wrapperStyle}>
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={width}
              height={height}
              className="w-auto h-full object-cover object-center"
            />
          </div>
        )
      })}
    </div>
  )
}
