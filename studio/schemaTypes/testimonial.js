import { defineField, defineType } from 'sanity'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  description: 'A customer quote shown in the homepage testimonials section when published.',
  type: 'document',
  groups: [
    { name: 'customer', title: 'Customer', default: true },
    { name: 'display', title: 'Display' },
  ],
  fields: [
    defineField({ name: 'customerName', title: 'Customer name', type: 'string', group: 'customer', validation: (rule) => rule.required().min(2) }),
    defineField({ name: 'customerPhoto', title: 'Customer photograph', type: 'image', group: 'customer', options: { hotspot: true }, description: 'Optional. The website uses the customer’s initials when no photo is supplied.' }),
    defineField({ name: 'testimonialText', title: 'Customer quote', type: 'text', rows: 5, group: 'customer', validation: (rule) => rule.required().min(10) }),
    defineField({ name: 'rating', title: 'Rating (optional)', type: 'number', group: 'customer', validation: (rule) => rule.min(1).max(5).integer() }),
    defineField({ name: 'displayOrder', title: 'Display order', type: 'number', group: 'display', initialValue: 10, validation: (rule) => rule.required().integer().min(0), description: 'Smaller numbers appear first. Give each visible quote a different number for a predictable order.' }),
  ],
  preview: { select: { title: 'customerName', subtitle: 'testimonialText', media: 'customerPhoto' } },
})
