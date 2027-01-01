import { defineField, defineType } from 'sanity'

export const propertiesPage = defineType({
  name: 'propertiesPage',
  title: 'Properties page',
  description: 'Edit the property search page introduction and listing headings.',
  type: 'document',
  groups: [
    { name: 'intro', title: 'Introduction', default: true },
    { name: 'listings', title: 'Listings section' },
    { name: 'seo', title: 'Search and social' },
  ],
  fields: [
    defineField({ name: 'heroEyebrow', title: 'Eyebrow', type: 'string', group: 'intro' }),
    defineField({ name: 'heroTitle', title: 'Heading', type: 'string', group: 'intro', validation: (rule) => rule.required() }),
    defineField({ name: 'heroDescription', title: 'Introduction', type: 'text', rows: 3, group: 'intro' }),
    defineField({ name: 'listingsEyebrow', title: 'Listings eyebrow', type: 'string', group: 'listings' }),
    defineField({ name: 'listingsTitle', title: 'Listings heading', type: 'string', group: 'listings' }),
    defineField({ name: 'seoTitle', title: 'SEO title', type: 'string', group: 'seo', validation: (rule) => rule.max(70) }),
    defineField({ name: 'seoDescription', title: 'SEO description', type: 'text', rows: 3, group: 'seo', validation: (rule) => rule.max(160) }),
    defineField({ name: 'seoImage', title: 'Social preview image', type: 'image', group: 'seo', options: { hotspot: true } }),
  ],
  preview: { prepare: () => ({ title: 'Properties page content' }) },
})
