import { defineConfig } from 'sanity'
import { defineDocuments, presentationTool } from 'sanity/presentation'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './schemaTypes/index.js'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID

if (!projectId) {
  throw new Error('Set SANITY_STUDIO_PROJECT_ID in studio/.env.local before starting Sanity Studio.')
}

const previewUrl = process.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:5173'
const previewOrigin = new URL(previewUrl).origin
const mainDocuments = defineDocuments([
  { route: '/', type: 'homePage' },
  { route: '/about', type: 'aboutPage' },
  { route: '/contact', type: 'contactPage' },
  { route: '/properties/:slug', filter: '_type == "property" && string(legacyId) == string::split($slug, "-")[0]' },
  { route: '/properties', type: 'propertiesPage' },
  { route: '/blog/:slug', filter: '_type == "article" && slug.current == $slug' },
  { route: '/blog', type: 'blogPage' },
])

export default defineConfig({
  name: 'havenly',
  title: 'Havenly CMS',
  projectId,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [
    structureTool({
      structure: (S) => S.list().title('Havenly content').items([
        S.listItem().title('Site settings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
        S.listItem().title('Home page').child(S.document().schemaType('homePage').documentId('homePage')),
        S.listItem().title('About page').child(S.document().schemaType('aboutPage').documentId('aboutPage')),
        S.listItem().title('Contact page').child(S.document().schemaType('contactPage').documentId('contactPage')),
        S.listItem().title('Blog page').child(S.document().schemaType('blogPage').documentId('blogPage')),
        S.listItem().title('Properties page').child(S.document().schemaType('propertiesPage').documentId('propertiesPage')),
        S.divider(),
        S.listItem().title('Property listings').child(S.list().title('Property listings').items([
          S.documentTypeListItem('property').title('Properties'),
          S.documentTypeListItem('agent').title('Property agents'),
        ])),
        S.documentTypeListItem('testimonial').title('Testimonials'),
        S.listItem().title('Blog content').child(S.list().title('Blog content').items([
          S.documentTypeListItem('articleAuthor').title('Authors'),
          S.documentTypeListItem('articleCategory').title('Categories'),
          S.documentTypeListItem('article').title('Articles'),
        ])),
      ]),
    }),
    presentationTool({
      title: 'Website preview',
      previewUrl: {
        initial: previewUrl,
        previewMode: {
          enable: '/api/sanity-preview/enable',
          disable: '/api/sanity-preview/disable',
          shareAccess: false,
        },
      },
      allowOrigins: [...new Set([previewOrigin, 'http://localhost:5173', 'http://127.0.0.1:5173', 'https://havenly.com'])],
      resolve: { mainDocuments },
    }),
  ],
  schema: { types: schemaTypes },
})
