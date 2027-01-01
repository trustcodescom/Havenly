import { defineArrayMember, defineField, defineType } from 'sanity'

const footerLink = defineArrayMember({
  type: 'object',
  fields: [
    defineField({ name: 'label', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'path', type: 'string', validation: (rule) => rule.required().custom((value) =>
        typeof value === 'string' && value.startsWith('/') && !value.startsWith('//')
          ? true
          : 'Use an internal site path beginning with /.'),
    }),
  ],
  preview: { select: { title: 'label', subtitle: 'path' } },
})

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  description: 'Shared brand, navigation, footer, and default search appearance used across the website.',
  type: 'document',
  groups: [
    { name: 'brand', title: 'Brand', default: true },
    { name: 'navigation', title: 'Navigation' },
    { name: 'footer', title: 'Footer' },
    { name: 'seo', title: 'Default search and social appearance' },
  ],
  fields: [
    defineField({ name: 'brandName', title: 'Brand name', type: 'string', group: 'brand', validation: (rule) => rule.required() }),
    defineField({ name: 'brandTagline', title: 'Brand tagline', type: 'string', group: 'brand' }),
    defineField({ name: 'homeLabel', title: 'Home link label', type: 'string', group: 'navigation', description: 'Text shown in the main site navigation.' }),
    defineField({ name: 'propertiesLabel', title: 'Properties link label', type: 'string', group: 'navigation' }),
    defineField({ name: 'aboutLabel', title: 'About link label', type: 'string', group: 'navigation' }),
    defineField({ name: 'blogLabel', title: 'Blog link label', type: 'string', group: 'navigation' }),
    defineField({ name: 'contactLabel', title: 'Contact link label', type: 'string', group: 'navigation' }),
    defineField({ name: 'favouritesLabel', title: 'Favourites link label', type: 'string', group: 'navigation' }),
    defineField({ name: 'contactButtonLabel', title: 'Contact button label', type: 'string', group: 'navigation' }),
    defineField({ name: 'footerDescription', title: 'Footer introduction', type: 'text', rows: 3, group: 'footer' }),
    defineField({ name: 'quickLinksTitle', title: 'Quick links heading', type: 'string', group: 'footer' }),
    defineField({ name: 'quickLinks', title: 'Quick links', type: 'array', group: 'footer', of: [footerLink], description: 'Footer links for the main Havenly pages.' }),
    defineField({ name: 'exploreLinksTitle', title: 'Explore links heading', type: 'string', group: 'footer' }),
    defineField({ name: 'exploreLinks', title: 'Explore links', type: 'array', group: 'footer', of: [footerLink], description: 'Footer shortcuts to common property searches.' }),
    defineField({ name: 'footerLocation', title: 'Footer location', type: 'string', group: 'footer' }),
    defineField({ name: 'footerEmail', title: 'Footer email', type: 'string', group: 'footer', validation: (rule) => rule.email() }),
    defineField({ name: 'footerPhone', title: 'Footer phone', type: 'string', group: 'footer' }),
    defineField({ name: 'copyrightText', title: 'Copyright line', type: 'string', group: 'footer' }),
    defineField({ name: 'footerTagline', title: 'Footer tagline', type: 'string', group: 'footer' }),
    defineField({ name: 'defaultSeoTitle', title: 'Default search title', type: 'string', group: 'seo', validation: (rule) => rule.max(70), description: 'Used when a page does not have its own search title.' }),
    defineField({ name: 'defaultSeoDescription', title: 'Default search description', type: 'text', rows: 3, group: 'seo', validation: (rule) => rule.max(160), description: 'Used when a page does not have its own search description.' }),
    defineField({ name: 'defaultSeoImage', title: 'Default social preview image', type: 'image', group: 'seo', options: { hotspot: true }, description: 'Used when a page does not have its own social preview image.' }),
  ],
  preview: { prepare: () => ({ title: 'Shared site settings' }) },
})
