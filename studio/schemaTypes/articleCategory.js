import { defineField, defineType } from 'sanity'

export const articleCategory = defineType({
  name: 'articleCategory',
  title: 'Article category',
  description: 'A reusable topic used to group and filter blog articles.',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Category name', type: 'string', validation: (rule) => rule.required().min(2) }),
    defineField({ name: 'slug', title: 'Category address', type: 'slug', options: { source: 'title', maxLength: 80 }, validation: (rule) => rule.required() }),
    defineField({ name: 'description', title: 'Category description', type: 'text', rows: 3 }),
  ],
  preview: { select: { title: 'title', subtitle: 'description' } },
})
