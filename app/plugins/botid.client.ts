import { initBotId } from 'botid/client/core'

// Vercel checks the requests that reach the model or store an image come from a browser, see `server/api/completion.post.ts`
export default defineNuxtPlugin({
  enforce: 'pre',
  setup() {
    initBotId({
      protect: [
        { path: '/api/completion', method: 'POST' },
        { path: '/api/upload', method: 'POST' }
      ]
    })
  }
})
