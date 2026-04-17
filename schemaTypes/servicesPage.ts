import {defineField, defineType} from 'sanity'

export const servicesPage = defineType({
  name: 'servicesPage',
  title: 'Tjänster',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Rubrik',
      type: 'string',
    }),
    defineField({
      name: 'pageIntro',
      title: 'Intro',
      type: 'string',
    }),
    defineField({
      name: 'services',
      title: 'Tjänster',
      type: 'array',
      of: [{type: 'serviceItem'}],
    }),
  ],
})
