# WhatsApp AI Agent Factory

This project is a multi-agent AI factory linked to WhatsApp.

## Features
- **WhatsApp Integration**: Webhook support for Twilio and Meta (WhatsApp Business API).
- **Security**: Only accepts messages from +212602872279 and directed to +212709014294.
- **Specialized Agents**: 24+ specialized agents installed in `.claude/agents/`.
- **Skills**: 20+ specialized skills installed in `.claude/skills/`.
- **Orchestration**: Automatically routes requests to the most suitable agent.

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configuration**:
   Copy `.env.example` to `.env` and fill in your credentials.
   ```bash
   cp .env.example .env
   ```

3. **Run the Factory**:
   ```bash
   node index.js
   ```

## Webhook Configuration
- **Twilio**: Set your Twilio Sandbox or Phone Number webhook to `https://your-domain.com/webhook` (POST).
- **Meta**: Set your WhatsApp Webhook to `https://your-domain.com/webhook` (POST).

## Agents List
The following agents are available:
- `fullstack-developer`
- `ai-engineer`
- `agent-organizer`
- `legal-advisor`
- `sql-pro`
- ...and many more in `.claude/agents/`.

## Author
Created by Jules.
