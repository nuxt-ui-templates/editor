import { createError, defineEventHandler } from 'nuxt/server'
import { blob } from 'hub:blob'
import { checkBotId } from 'botid/server'

export default defineEventHandler(async (event) => {
  // BotID only runs on Vercel, it needs the deployment's OIDC token
  const { isBot } = process.env.VERCEL ? await checkBotId() : { isBot: false }
  if (isBot) {
    throw createError({ status: 403, message: 'Forbidden' })
  }

  return blob.handleUpload(event, {
    formKey: 'file',
    multiple: false,
    ensure: {
      maxSize: '2MB',
      types: ['image']
    },
    put: {
      addRandomSuffix: true
    }
  })
})
