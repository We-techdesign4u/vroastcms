import { Block } from 'payload'
import { Field } from 'payload'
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
import { link } from '@/fields/link'
import { color } from 'motion/react'
import { OpeningHoursBlock } from '../OpeningHoursBlock/config'
import { ImageArrayBlock } from '../ImageArrayBlock/config'
import { CallToAction } from '../CallToAction/config'
import { VrostHoursBlock } from '../VrostHoursBlock/config'

export const MediaTextBlock: Block = {
  slug: 'mediaTextBlock',
  labels: {
    singular: 'Media & Text Block',
    plural: 'Media & Text Blocks',
  },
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
                HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h6'] }),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
                AlignFeature(),
                TextStateFeature({
                  state: {
                    color: textStateConfig.color,
                  },
                }),
                BlocksFeature({ blocks: [VrostHoursBlock] }),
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
                HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h6'] }),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
                AlignFeature(),
                TextStateFeature({
                  state: {
                    color: textStateConfig.color,
                  },
                }),
                BlocksFeature({ blocks: [VrostHoursBlock] }),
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
          defaultValue: 'image-right',
          options: [
            { label: 'Left', value: 'image-left' },
            { label: 'Right', value: 'image-right' },
            { label: 'Below', value: 'image-below' },
            { label: 'No Image', value: 'none' },
          ],
          admin: { layout: 'horizontal' },
        },
        {
          name: 'images',
          type: 'array',
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
            },
          ],
          admin: {
            condition: (_, { imagePosition } = {}) =>
              ['image-left', 'image-right', 'image-below'].includes(imagePosition),
          },
        },
      ],
    },
  ],
}
