import { defineField, defineType } from 'sanity'
import { internalIdField } from './internalIds.js'

export const agent = defineType({
  name: 'agent',
  title: 'Property agent',
  description: 'A property contact who can be assigned to one or more listings.',
  type: 'document',
  fields: [
    internalIdField('agent', 'Agent reference'),
    defineField({ name: 'name', title: 'Agent name', type: 'string', validation: (rule) => rule.required().min(2) }),
    defineField({ name: 'role', title: 'Role or title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'phone', title: 'Public phone number', type: 'string' }),
    defineField({ name: 'email', title: 'Public email address', type: 'string', validation: (rule) => rule.email() }),
    defineField({
      name: 'image',
      title: 'Portrait',
      type: 'image',
      options: { hotspot: true },
      description: 'Upload a portrait. Existing migrated portrait links remain visible until you replace them here.',
      validation: (rule) => rule.custom((value, context) => value || context.document?.imageUrl ? true : 'Upload a portrait.'),
    }),
    defineField({ name: 'imageUrl', title: 'Portrait address (migration only)', type: 'url', hidden: true, readOnly: true, deprecated: { reason: 'Upload a portrait here. The saved address is retained for migrated agents.' } }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'role', media: 'image' },
  },
})
