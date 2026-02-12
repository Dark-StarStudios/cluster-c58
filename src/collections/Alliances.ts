import { CollectionConfig } from "payload";

export const Alliances: CollectionConfig = {
  slug: 'alliances',
  admin: { useAsTitle: 'name' },
  access: {
    read: () => true,     
  },
  fields: [
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { description: 'ID из URL, напр: anti-imperial_axis' },
    },
    { name: 'name', type: 'text', required: true, localized: true },

    {
      name: 'flag',
      type: 'upload',
      relationTo: 'media',
      required: true,
        filterOptions: {
            mimeType: { contains: 'image' },
        },
    },

    { name: 'colorMap', type: 'text' },

    {
      name: 'countries',
      type: 'array',
      fields: [
        {
            name: 'flag',
            type: 'upload',
            relationTo: 'media',
            required: true,
                filterOptions: {
                    mimeType: { contains: 'image' },
                },
            },
        { name: 'name', type: 'text', required: true, localized: true },
      ],
      required: true
    },

    {
      name: 'leaderList',
      type: 'array',
      fields: [
        {
            name: 'foto',
            type: 'upload',
            relationTo: 'media',
            required: true,
                filterOptions: {
                    mimeType: { contains: 'image' },
            },
        },
        { name: 'name', type: 'text', required: true, localized: true },
      ],
    },


    { name: 'info', type: 'textarea', localized: true },
    { name: 'description', type: 'textarea', localized: true },
    { name: 'quote', type: 'textarea', localized: true },
    { name: 'story', type: 'textarea', localized: true },
  ],
}
