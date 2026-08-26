import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'galleryPage',
  title: 'Bildgalleri',
  type: 'document',

  fields: [
    defineField({
      name: 'heading',
      title: 'Rubrik',
      type: 'string',
      initialValue: 'Bildgalleri',
    }),

    defineField({
      name: 'intro',
      title: 'Introtext',
      type: 'string',
      initialValue: 'Utvalda arbeten och inspiration från salongen.',
    }),

    defineField({
      name: 'instagramUrl',
      title: 'Instagram-länk',
      type: 'url',
    }),

    defineField({
      name: 'gallery',
      title: 'Bilder',
      type: 'array',

      of: [
        {
          type: 'object',

          fields: [
            defineField({
              name: 'type',
              title: 'Typ av bild',
              type: 'string',
              initialValue: 'single',
              options: {
                list: [
                  {title: 'En bild', value: 'single'},
                  {title: 'Före och efter', value: 'beforeAfter'},
                ],
                layout: 'radio',
              },
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'image',
              title: 'Bild',
              type: 'image',
              options: {
                hotspot: true,
              },
              hidden: ({parent}) => parent?.type === 'beforeAfter',
              validation: (Rule) =>
                Rule.custom((value, context) => {
                  const parent = context.parent as {
                    type?: string
                  }

                  if (parent?.type === 'single' && !value) {
                    return 'Lägg till en bild'
                  }

                  return true
                }),
            }),

            defineField({
              name: 'afterImage',
              title: 'Efter-bild',
              type: 'image',
              options: {
                hotspot: true,
              },
              hidden: ({parent}) => parent?.type !== 'beforeAfter',
              validation: (Rule) =>
                Rule.custom((value, context) => {
                  const parent = context.parent as {
                    type?: string
                  }

                  if (parent?.type === 'beforeAfter' && !value) {
                    return 'Lägg till en efter-bild'
                  }

                  return true
                }),
            }),

            defineField({
              name: 'beforeImage',
              title: 'Före-bild',
              type: 'image',
              options: {
                hotspot: true,
              },
              hidden: ({parent}) => parent?.type !== 'beforeAfter',
              validation: (Rule) =>
                Rule.custom((value, context) => {
                  const parent = context.parent as {
                    type?: string
                  }

                  if (parent?.type === 'beforeAfter' && !value) {
                    return 'Lägg till en före-bild'
                  }

                  return true
                }),
            }),

            defineField({
              name: 'title',
              title: 'Titel',
              type: 'string',
              description: 'Valfritt, till exempel Balayage, Blond refresh eller Hairtalk.',
            }),

            defineField({
              name: 'alt',
              title: 'Alt-text',
              type: 'string',
              description:
                'Beskriv kort vad bilderna visar, till exempel "Balayage på långt blont hår".',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'description',
              title: 'Kort beskrivning',
              type: 'text',
              rows: 2,
              description: 'Valfritt.',
            }),
          ],

          preview: {
            select: {
              title: 'title',
              type: 'type',
              image: 'image',
              beforeImage: 'beforeImage',
              afterImage: 'afterImage',
            },

            prepare({title, type, image, beforeImage, afterImage}) {
              return {
                title: title || (type === 'beforeAfter' ? 'Före & efter' : 'Galleri-bild'),

                subtitle: type === 'beforeAfter' ? 'Före och efter' : 'En bild',

                media: type === 'beforeAfter' ? afterImage || beforeImage : image,
              }
            },
          },
        },
      ],
    }),
  ],
})
