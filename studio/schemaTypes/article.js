import { defineArrayMember, defineField, defineType } from 'sanity'

export const article = defineType({
  name: 'article',
  title: 'Article',
  description: 'A published article appears on the Havenly Journal. Add its author and category first.',
  type: 'document',
  groups: [
    { name: 'article', title: 'Article', default: true },
    { name: 'publishing', title: 'Publishing' },
    { name: 'seo', title: 'Search and social' },
  ],
  fields: [
    defineField({ name: 'title', title: 'Article title', type: 'string', group: 'article', validation: (rule) => rule.required().min(5).max(120) }),
    defineField({ name: 'slug', title: 'Article page address', type: 'slug', group: 'article', options: { source: 'title', maxLength: 96 }, validation: (rule) => rule.required(), description: 'Select Generate from the title. Changing this after sharing changes the article address.' }),
    defineField({ name: 'featuredImage', title: 'Featured image', type: 'image', group: 'article', options: { hotspot: true }, validation: (rule) => rule.required() }),
    defineField({ name: 'imageAlt', title: 'Featured image description', type: 'string', group: 'article', validation: (rule) => rule.required() }),
    defineField({ name: 'excerpt', title: 'Short summary', type: 'text', rows: 3, group: 'article', validation: (rule) => rule.required().min(30).max(240), description: 'Shown on the article card and used as the fallback search description.' }),
    defineField({
      name: 'body', title: 'Article content', type: 'array', group: 'article',
      of: [
        defineArrayMember({ type: 'block', styles: [
          { title: 'Paragraph', value: 'normal' },
          { title: 'Heading 2', value: 'h2' },
          { title: 'Heading 3', value: 'h3' },
          { title: 'Quote', value: 'blockquote' },
        ], lists: [{ title: 'Bullet', value: 'bullet' }, { title: 'Numbered', value: 'number' }], marks: {
          decorators: [{ title: 'Strong', value: 'strong' }, { title: 'Emphasis', value: 'em' }, { title: 'Code', value: 'code' }],
          annotations: [defineArrayMember({ type: 'object', name: 'link', title: 'Link', fields: [
            defineField({ name: 'href', title: 'URL', type: 'url', validation: (rule) => rule.required().uri({ scheme: ['http', 'https', 'mailto', 'tel'] }) }),
          ] })],
        } }),
        defineArrayMember({
          type: 'image', options: { hotspot: true }, fields: [
            defineField({ name: 'alt', title: 'Alternative text', type: 'string' }),
            defineField({ name: 'caption', type: 'string' }),
          ],
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({ name: 'author', title: 'Article author', type: 'reference', to: [{ type: 'articleAuthor' }], group: 'publishing', validation: (rule) => rule.required(), description: 'Create an author first in Blog content → Authors.' }),
    defineField({ name: 'publishedAt', title: 'Publication date and time', type: 'datetime', group: 'publishing', initialValue: () => new Date().toISOString(), validation: (rule) => rule.required(), description: 'This date appears on the article. It does not schedule publishing.' }),
    defineField({ name: 'categories', title: 'Article categories', type: 'array', group: 'publishing', of: [defineArrayMember({ type: 'reference', to: [{ type: 'articleCategory' }] })], validation: (rule) => rule.min(1), description: 'Create categories first in Blog content → Categories. Readers use these to filter the journal.' }),
    defineField({ name: 'seoTitle', title: 'SEO title', type: 'string', group: 'seo', validation: (rule) => rule.max(70) }),
    defineField({ name: 'seoDescription', title: 'SEO description', type: 'text', rows: 3, group: 'seo', validation: (rule) => rule.max(160) }),
  ],
  preview: { select: { title: 'title', subtitle: 'publishedAt', media: 'featuredImage' } },
})
