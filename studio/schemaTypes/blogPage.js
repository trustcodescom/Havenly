import { defineField, defineType } from 'sanity'

export const blogPage = defineType({
  name: 'blogPage',
  title: 'Blog page',
  description: 'Edit the Havenly Journal page heading, introduction, empty state, and search appearance.',
  type: 'document',
  groups: [
    { name: 'intro', title: 'Introduction', default: true },
    { name: 'seo', title: 'Search and social' },
  ],
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', group: 'intro' }),
    defineField({ name: 'title', title: 'Heading', type: 'string', group: 'intro', validation: (rule) => rule.required() }),
    defineField({ name: 'description', title: 'Introduction', type: 'text', rows: 3, group: 'intro' }),
    defineField({ name: 'listingEyebrow', title: 'Article list eyebrow', type: 'string', group: 'intro' }),
    defineField({ name: 'listingTitle', title: 'Article list heading', type: 'string', group: 'intro' }),
    defineField({ name: 'emptyTitle', title: 'Empty state heading', type: 'string', group: 'intro' }),
    defineField({ name: 'emptyDescription', title: 'Message shown before the first article is published', type: 'text', rows: 2, group: 'intro' }),
    defineField({ name: 'seoTitle', title: 'SEO title', type: 'string', group: 'seo', validation: (rule) => rule.max(70) }),
    defineField({ name: 'seoDescription', title: 'SEO description', type: 'text', rows: 3, group: 'seo', validation: (rule) => rule.max(160) }),
    defineField({ name: 'seoImage', title: 'Social preview image', type: 'image', group: 'seo', options: { hotspot: true } }),
  ],
  preview: { prepare: () => ({ title: 'Blog page content' }) },
})
