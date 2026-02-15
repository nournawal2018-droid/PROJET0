const express = require('express');
const bodyParser = require('body-parser');
const config = require('./src/config');
const whatsapp = require('./src/whatsapp');
const router = require('./src/router');

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// WhatsApp Webhook endpoint
app.post('/webhook', async (req, res) => {
  console.log('Received webhook:', JSON.stringify(req.body, null, 2));

  const parsedMessage = whatsapp.parseWebhook(req.body);

  if (parsedMessage) {
    // Process the message asynchronously to avoid timeout
    router.handleMessage(parsedMessage).catch(err => {
      console.error('Error handling message:', err);
    });

    // Respond to the webhook provider immediately
    res.status(200).send('EVENT_RECEIVED');
  } else {
    res.status(400).send('NOT_WHATSAPP_EVENT');
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', factory: 'AI Agent Factory' });
});

app.listen(config.port, () => {
  console.log(`AI Agent Factory is running on port ${config.port}`);
  console.log(`Linked to WhatsApp Number: ${config.whatsapp.targetNumber}`);
  console.log(`Only accepting messages from: ${config.whatsapp.authorizedSender}`);
});
