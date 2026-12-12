import { Block } from 'payload'

export const ImageArrayBlock: Block = {
  slug: 'imageArrayBlock',
  labels: {
    singular: 'Image Array',
    plural: 'Image Array',
  },
  fields: [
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
    },
    {
      name: 'fullwidth',
      label: 'Full width',
      type: 'checkbox',
    },
  ],
}
