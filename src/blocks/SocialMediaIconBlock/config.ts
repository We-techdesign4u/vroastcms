import { Block } from 'payload'
import { Field } from 'payload'
import { textStateConfig } from '@/fields/textStateConfig'
import { array } from 'payload/shared'

export const SocialMediaIconBlock: Block = {
  slug: 'socialMediaIconblock',
  labels: {
    singular: 'Social Media Icon Block',
    plural: 'Social Media Icons Block',
  },

  fields: [
    {
      name: 'socialMediaIcon',
      type: 'array',

      fields: [
        { name: 'Icon', type: 'upload', relationTo: 'media' },
        { name: 'Link', type: 'text' },
      ],
    },
  ],
}
