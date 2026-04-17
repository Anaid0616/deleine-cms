import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'aboutPage',
  title: 'Om oss',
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
      name: 'sections',
      title: 'Sektioner',
      type: 'array',
      of: [{type: 'aboutSection'}],
    }),
  ],
})
