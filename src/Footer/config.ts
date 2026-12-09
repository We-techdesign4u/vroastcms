import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateFooter } from './hooks/revalidateFooter'
import { textStateConfig } from '@/fields/textStateConfig'
import {
  AlignFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
  defaultColors,
  TextStateFeature,
  EXPERIMENTAL_TableFeature,
  BlocksFeature,
} from '@payloadcms/richtext-lexical'
import { SocialMediaIconBlock } from '@/blocks/SocialMediaIconBlock/config'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'copyright',
      label: 'Copyright',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'enCopyrightText',
              type: 'text',
              label: 'Enghlish Copyright Text',
              required: true,
              defaultValue: '© 2026 Vroast. All rights reserved.',
              admin: {
                width: '50%',
              },
            },

            {
              name: 'abCopyrightText',
              type: 'text',
              label: 'Arabic Copyright Text',
              required: true,
              defaultValue: '© 2026 Vroast. All rights reserved.',
              admin: {
                width: '50%',
              },
            },
          ],
        },
      ],
    },
    {
      name: 'navItems',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Footer/RowLabel#RowLabel',
        },
      },
    },
    {
      name: 'socialmedia',
      label: 'Social Media Icons',
      type: 'array',
      fields: [
        { name: 'Icon', type: 'upload', relationTo: 'media' },
        { name: 'Link', type: 'text' },
      ],
    },

    {
      label: 'Contact Information',
      name: 'contactInfo',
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
                HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5', 'h6'] }),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
                AlignFeature(),
                TextStateFeature({
                  state: {
                    color: textStateConfig.color,
                  },
                }),
                BlocksFeature({ blocks: [SocialMediaIconBlock] }),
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
                HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5', 'h6'] }),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
                AlignFeature(),
                TextStateFeature({
                  state: {
                    color: textStateConfig.color,
                  },
                }),
                BlocksFeature({ blocks: [SocialMediaIconBlock] }),
              ]
            },
          }),
        },

        {
          name: 'enableLink',
          type: 'checkbox',
        },
        link({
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
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
