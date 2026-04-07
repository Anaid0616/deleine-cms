import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'contactPage',
  title: 'Kontaktsida',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Rubrik',
      type: 'string',
    }),
    defineField({
      name: 'address',
      title: 'Adress',
      type: 'string',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
    }),
    defineField({
      name: 'phone',
      title: 'Telefon',
      type: 'string',
    }),
    defineField({
      name: 'mapUrl',
      title: 'Google Maps embed URL',
      type: 'url',
    }),
  ],
})
