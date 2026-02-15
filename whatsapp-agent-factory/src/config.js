require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  whatsapp: {
    // The number that will be receiving messages
    targetNumber: process.env.TARGET_WHATSAPP_NUMBER || '+212709014294',
    // The number that is allowed to send messages
    authorizedSender: process.env.AUTHORIZED_SENDER_NUMBER || '+212602872279',
    // API Credentials (placeholders)
    apiToken: process.env.WHATSAPP_API_TOKEN,
    accountSid: process.env.WHATSAPP_ACCOUNT_SID,
    provider: process.env.WHATSAPP_PROVIDER || 'twilio' // 'twilio' or 'meta'
  },
  llm: {
    apiKey: process.env.LLM_API_KEY,
    model: process.env.LLM_MODEL || 'claude-3-5-sonnet-20241022'
  }
};
