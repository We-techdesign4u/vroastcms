import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { MediaTextBlock } from './MediaTextBlock/component'
import { DividerBlock } from './DividerBlock/component'
import { ImageArrayBlock } from './ImageArrayBlock/component'
import { VrostHoursBlockComponent } from '@/blocks/VrostHoursBlock/component'
import { CaroselBlock } from './CaroselBlock/component'
import { SocialMediaIconBlockComponent } from './SocialMediaIconBlock/component'

type BlockItem = NonNullable<Page['layout']>[number]
type BlockTypeKey = BlockItem['blockType']

const blockComponents: Partial<Record<BlockTypeKey, React.ComponentType<any>>> = {
  //archive: ArchiveBlock,
  //content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  //mediaBlock: MediaBlock,
  mediaTextBlock: MediaTextBlock,
  divider: DividerBlock,
  imageArrayBlock: ImageArrayBlock, // @ts-ignore
  vrosthoursblock: VrostHoursBlockComponent,
  caroselBlock: CaroselBlock,
  socialMediaIconblock: SocialMediaIconBlockComponent,
}

export const RenderBlocks: React.FC<{
  blocks?: Page['layout'] | null
}> = ({ blocks }) => {
  if (!blocks || !Array.isArray(blocks) || blocks.length === 0) {
    return null
  }

  return (
    <Fragment>
      {blocks.map((block, index) => {
        const { blockType } = block

        if (blockType && blockType in blockComponents) {
          const Block = blockComponents[blockType as BlockTypeKey]

          if (Block) {
            return (
              <div className="my-16" key={block.id ?? index}>
                <Block {...block} disableInnerContainer />
              </div>
            )
          }
        }

        return null
      })}
    </Fragment>
  )
}
