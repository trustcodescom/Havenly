import { defineField, getPublishedId } from 'sanity'

export function internalIdField(type, label) {
  return defineField({
    name: 'legacyId',
    title: label,
    type: 'number',
    hidden: true,
    readOnly: true,
    initialValue: async (_parameters, context) => {
      const client = context.getClient({ apiVersion: '2025-01-01' }).withConfig({ perspective: 'drafts' })
      const highestId = await client.fetch(
        `coalesce((*[_type == $type && defined(legacyId)] | order(legacyId desc))[0].legacyId, 0)`,
        { type },
      )
      return Number(highestId || 0) + 1
    },
    validation: (rule) => rule.required().integer().positive().custom(async (value, context) => {
      if (!Number.isInteger(value) || !context.document?._id) return true
      const client = context.getClient({ apiVersion: '2025-01-01' }).withConfig({ perspective: 'drafts' })
      const isAlreadyUsed = await client.fetch(
        `defined(*[
          _type == $type &&
          legacyId == $value &&
          !sanity::versionOf($documentId)
        ][0]._id)`,
        { type, value, documentId: getPublishedId(context.document._id) },
      )
      return isAlreadyUsed ? `${label} is already in use. Create a new document to receive another ID.` : true
    }),
  })
}
