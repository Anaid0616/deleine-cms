import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'homePage',
  title: 'Startsida',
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
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: 'featuredServices',
      title: 'Populära behandlingar',
      type: 'array',
      validation: (Rule) => Rule.max(3),
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Behandling',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'image',
              title: 'Bild',
              type: 'image',
              options: {
                hotspot: true,
              },
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'alt',
              title: 'Alt-text för bilden',
              type: 'string',
              description:
                'Beskriv kort vad bilden visar, till exempel "Balayage på långt blont hår".',
            }),
          ],

          preview: {
            select: {
              title: 'title',
              media: 'image',
            },
          },
        },
      ],
    }),
  ],
})
