import { CollectionConfig } from "payload";

export const Maps: CollectionConfig = {
  slug: 'maps',
  access: { read: () => true },
  fields: [
    { name: 'slug', type: 'text', required: true, unique: true },

    { name: 'map', type: 'json', required: true },

    { name: 'name', type: 'text', localized: true },
  ],
}