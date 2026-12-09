import { Block } from 'payload'
import { textStateConfig } from '@/fields/textStateConfig'
import {
  AlignFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
  TextStateFeature,
  BlocksFeature,
} from '@payloadcms/richtext-lexical'
import { link } from '@/fields/link'
import { CallToAction } from '../CallToAction/config'
import { VrostHoursBlock } from '../VrostHoursBlock/config'

export const CaroselBlock: Block = {
  slug: 'caroselBlock',
  dbName: 'carousel',
  labels: {
    singular: 'Carosels Block',
    plural: 'Carosels Block',
  },
  fields: [
    {
      name: 'block',
      type: 'array',
      fields: [
        {
          name: 'english',
          label: 'English Text',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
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
          label: 'Arabic Text',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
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
          name: 'textAlign',
          type: 'select',
          defaultValue: 'center-top',
          options: [
            { label: 'Top left', value: 'top-left' },
            { label: 'Center Top', value: 'center-top' },
            { label: 'Top Right', value: 'top-right' },
            { label: 'middle left', value: 'middle-left' },
            { label: 'Center middle', value: 'center-middle' },
            { label: 'middle Right', value: 'middle-right' },
            { label: 'bottom left', value: 'bottom-left' },
            { label: 'Center bottom', value: 'center-bottom' },
            { label: 'bottom Right', value: 'bottom-right' },
          ],
        },
        {
          name: 'imageblock',
          type: 'group',
          label: 'Image Block',
          fields: [
            {
              name: 'imagePosition',
              label: 'Image Position',
              type: 'radio',
              defaultValue: 'none',
              options: [
                { label: 'Left', value: 'image-left' },
                { label: 'Right', value: 'image-right' },
                { label: 'Below', value: 'image-below' },
                { label: 'No Image', value: 'none' },
              ],
              admin: { layout: 'horizontal' },
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              admin: {
                condition: (_, { imagePosition } = {}) =>
                  ['image-left', 'image-right', 'image-below'].includes(imagePosition),
              },
            },
            {
              type: 'group',
              fields: [
                {
                  type: 'row',
                  admin: {
                    condition: (_, { imagePosition } = {}) =>
                      ['image-left', 'image-right', 'image-below'].includes(imagePosition),
                  },
                  fields: [
                    {
                      name: 'imageheight',
                      type: 'number',
                      admin: {
                        width: '50%',
                      },
                    },
                    {
                      name: 'imagewidth',
                      type: 'number',
                      admin: {
                        width: '50%',
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
