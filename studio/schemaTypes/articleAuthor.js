import { defineField, defineType } from 'sanity'

export const articleAuthor = defineType({
  name: 'articleAuthor',
  title: 'Article author',
  description: 'A reusable author profile that can be selected on blog articles.',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Author name', type: 'string', validation: (rule) => rule.required().min(2) }),
    defineField({ name: 'slug', title: 'Author page address', type: 'slug', options: { source: 'name', maxLength: 80 }, validation: (rule) => rule.required() }),
    defineField({ name: 'role', title: 'Role or title', type: 'string' }),
    defineField({ name: 'photo', title: 'Author photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'bio', title: 'Author introduction', type: 'text', rows: 4 }),
  ],
  preview: { select: { title: 'name', subtitle: 'role', media: 'photo' } },
})
