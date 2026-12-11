// @ts-check
import { defineConfig, envField } from 'astro/config'

// The site is static: `astro build` reads Croon and writes every page.
export default defineConfig({
  env: {
    // Read from `.env` or the host's settings, on the server only, and checked
    // before the build starts.
    schema: {
      CROON_URL: envField.string({ context: 'server', access: 'secret', url: true }),
      CROON_CONTENT_TOKEN: envField.string({ context: 'server', access: 'secret' }),
    },
    validateSecrets: true,
  },
})
