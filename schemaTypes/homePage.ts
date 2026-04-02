import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  fields: [
    defineField({
      name: 'backgroundVideo',
      title: 'Bakgrundsvideo i hero',
      type: 'file',
      options: {
        accept: 'video/mp4',
      },
    }),
    defineField({
      name: 'ctaText',
      title: 'Knapptext i hero',
      type: 'string',
    }),
    defineField({
      name: 'ctaUrl',
      title: 'Länk för boka-knappen',
      type: 'url',
    }),
    defineField({
      name: 'subtitle',
      title: 'Text över knappen i hero',
      type: 'string',
    }),
    defineField({
      name: 'heading',
      title: 'Rubrik i introsektionen',
      type: 'string',
    }),
    defineField({
      name: 'body',
      title: 'Brödtext i introsektionen',
      type: 'text',
    }),
    defineField({
      name: 'image',
      title: 'Bild i introsektionen',
      type: 'image',
      options: {hotspot: true},
    }),
  ],
})
