const axios = require('axios');
const config = require('./config');

async function sendMessage(to, message) {
  console.log(`Sending message to ${to}: ${message}`);

  if (config.whatsapp.provider === 'twilio') {
    return sendTwilioMessage(to, message);
  } else if (config.whatsapp.provider === 'meta') {
    return sendMetaMessage(to, message);
  } else {
    console.log('No WhatsApp provider configured. Simulation mode.');
    return { success: true, message: 'Simulated' };
  }
}

async function sendTwilioMessage(to, message) {
  const { accountSid, apiToken } = config.whatsapp;
  if (!accountSid || !apiToken) {
    console.warn('Twilio credentials missing. Skipping send.');
    return;
  }

  const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
  const params = new URLSearchParams();
  params.append('To', `whatsapp:${to}`);
  params.append('From', `whatsapp:${config.whatsapp.targetNumber}`);
  params.append('Body', message);

  try {
    const auth = Buffer.from(`${accountSid}:${apiToken}`).toString('base64');
    const response = await axios.post(url, params, {
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error sending Twilio message:', error.response ? error.response.data : error.message);
    throw error;
  }
}

async function sendMetaMessage(to, message) {
  const { apiToken, targetNumber } = config.whatsapp;
  if (!apiToken) {
    console.warn('Meta API token missing. Skipping send.');
    return;
  }

  const url = `https://graph.facebook.com/v17.0/${targetNumber}/messages`;
  try {
    const response = await axios.post(url, {
      messaging_product: 'whatsapp',
      to: to,
      type: 'text',
      text: { body: message }
    }, {
      headers: {
        'Authorization': `Bearer ${apiToken}`,
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error sending Meta message:', error.response ? error.response.data : error.message);
    throw error;
  }
}

function parseWebhook(body) {
  // Parsing logic for Twilio
  if (body.SmsMessageSid) {
    return {
      from: body.From.replace('whatsapp:', ''),
      to: body.To.replace('whatsapp:', ''),
      text: body.Body
    };
  }

  // Parsing logic for Meta
  if (body.object === 'whatsapp_business_account') {
    const entry = body.entry?.[0];
    const change = entry?.changes?.[0];
    const value = change?.value;
    const message = value?.messages?.[0];

    if (message) {
      return {
        from: message.from,
        to: value.metadata?.display_phone_number,
        text: message.text?.body
      };
    }
  }

  return null;
}

module.exports = {
  sendMessage,
  parseWebhook
};
