import React from 'react'

interface DividerBlockProps {
  height: number
}

export const DividerBlock: React.FC<DividerBlockProps> = ({ height }) => {
  return (
    <div className="w-full h-fit flex justify-center items-center">
      <span className="lg:h-50 h-30 w-[1px] bg-primarygold"></span>
    </div>
  )
}
