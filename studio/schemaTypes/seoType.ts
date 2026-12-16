import {defineField, defineType} from 'sanity'

export const seoType = defineType({
  name: 'seo',
  title: 'Search & social',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Search title',
      type: 'string',
      validation: (rule) => rule.max(60).warning('Aim for 60 characters or fewer.'),
    }),
    defineField({
      name: 'description',
      title: 'Search description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(160).warning('Aim for 160 characters or fewer.'),
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide from search engines',
      type: 'boolean',
      initialValue: false,
      description: 'Exclude this post from search results, the journal, and sitemap.',
    }),
  ],
})
