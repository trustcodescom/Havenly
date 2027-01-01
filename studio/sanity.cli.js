import { defineCliConfig } from 'sanity/cli'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID

if (!projectId) {
  throw new Error('Set SANITY_STUDIO_PROJECT_ID in studio/.env.local before running Sanity CLI commands.')
}

export default defineCliConfig({
  api: {
    projectId,
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  server: {
    hostname: 'localhost',
    port: 3333,
  },
})
