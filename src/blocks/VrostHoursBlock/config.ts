import { Block } from 'payload'
import { Field } from 'payload'
import { textStateConfig } from '@/fields/textStateConfig'
import { array } from 'payload/shared'

export const VrostHoursBlock: Block = {
  slug: 'vrosthoursblock',
  labels: {
    singular: 'Vrost Hour Block',
    plural: 'Vrost Hours Block',
  },

  fields: [
    {
      name: 'VrostHours',
      type: 'array',
      fields: [
        {
          label: 'Day of the week',
          name: 'day',
          type: 'text',
        },
        { label: 'Opening hours', name: 'hours', type: 'text' },
      ],
    },
  ],
}
