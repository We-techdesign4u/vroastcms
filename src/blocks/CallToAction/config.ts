import type { Block } from 'payload'

import { textStateConfig } from '@/fields/textStateConfig'
import {
  AlignFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
  defaultColors,
  TextStateFeature,
} from '@payloadcms/richtext-lexical'
import { link } from '@/fields/link'

import { linkGroup } from '../../fields/linkGroup'

export const CallToAction: Block = {
  slug: 'cta',
  interfaceName: 'CallToActionBlock',
  fields: [
    {
      label: 'Heading',
      name: 'heading',
      type: 'group',

      fields: [
        {
          name: 'english',
          label: 'English content',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ defaultFeatures, rootFeatures }) => {
              return [
                ...rootFeatures,
                HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
                AlignFeature(),
                TextStateFeature({
                  state: {
                    color: textStateConfig.color,
                  },
                }),
              ]
            },
          }),
        },
        {
          name: 'arabic',
          label: 'Arabic content',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ defaultFeatures, rootFeatures }) => {
              return [
                ...rootFeatures,
                HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
                AlignFeature(),
                TextStateFeature({
                  state: {
                    color: textStateConfig.color,
                  },
                }),
              ]
            },
          }),
        },

        {
          name: 'enableLink',
          type: 'checkbox',
        },
        link({
          appearances: false,
          overrides: {
            admin: {
              condition: (_data, siblingData) => {
                return Boolean(siblingData?.enableLink)
              },
            },
          },
        }),
      ],
    },

    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
  ],
  labels: {
    plural: 'Calls to Action',
    singular: 'Call to Action',
  },
}

// linkGroup({
//   appearances: ['default', 'outline'],
//   overrides: {
//     maxRows: 2,
//   },
// }),
