import { Block } from 'payload'

export const DividerBlock: Block = {
  slug: 'divider',
  labels: {
    singular: 'Divider',
    plural: 'Dividers',
  },
  fields: [
    {
      name: 'height',
      type: 'number',
    },
  ],
}
