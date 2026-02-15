const config = require('./config');
const agents = require('./agents');
const whatsapp = require('./whatsapp');

const loadedAgents = agents.loadAgents();
const loadedSkills = agents.loadSkills();

async function handleMessage(message) {
  const { from, to, text } = message;

  // Security Filtering
  if (from !== config.whatsapp.authorizedSender) {
    console.warn(`Unauthorized sender: ${from}. Only accepting from ${config.whatsapp.authorizedSender}`);
    return;
  }

  if (to !== config.whatsapp.targetNumber) {
    console.warn(`Message sent to wrong number: ${to}. Expected ${config.whatsapp.targetNumber}`);
    return;
  }

  console.log(`Processing message from authorized sender ${from}: ${text}`);

  try {
    // Determine which agent to use.
    // In a real implementation, we would call an LLM with the list of agent descriptions
    // and let it decide.

    let selectedAgent = 'agent-expert';
    const lowerText = text.toLowerCase();

    if (lowerText.includes('organize') || lowerText.includes('team')) {
      selectedAgent = 'agent-organizer';
    } else if (lowerText.includes('code') || lowerText.includes('bug') || lowerText.includes('develop')) {
      selectedAgent = 'fullstack-developer';
    } else if (lowerText.includes('database') || lowerText.includes('sql')) {
      selectedAgent = 'sql-pro';
    } else if (lowerText.includes('marketing') || lowerText.includes('seo') || lowerText.includes('content')) {
      selectedAgent = 'content-marketer';
    } else if (lowerText.includes('legal') || lowerText.includes('law')) {
      selectedAgent = 'legal-advisor';
    } else if (lowerText.includes('search') || lowerText.includes('find')) {
      selectedAgent = 'search-specialist';
    } else if (lowerText.includes('deploy') || lowerText.includes('vercel')) {
      selectedAgent = 'vercel-deployment-specialist';
    }

    const agentInstructions = loadedAgents[selectedAgent] || loadedAgents['agent-expert'];

    // Simulate LLM response
    const response = await simulateLLMResponse(selectedAgent, agentInstructions, text);

    await whatsapp.sendMessage(from, response);
  } catch (error) {
    console.error('Error in agent orchestration:', error);
    await whatsapp.sendMessage(from, "Sorry, I encountered an error while processing your request.");
  }
}

async function simulateLLMResponse(agentName, instructions, userInput) {
  // Placeholder for real LLM integration.
  // In production, you would use something like:
  // const completion = await anthropic.messages.create({ ... });

  return `[Agent: ${agentName}]
I have received your request: "${userInput}"

I am using my specialized knowledge base from .claude/agents/${agentName}.md to assist you.

As part of the AI Agent Factory, I can also collaborate with other agents like the 'agent-organizer' or 'project-manager' to handle complex tasks.

(System: To enable real AI responses, please configure your LLM_API_KEY in the .env file and update this function in src/router.js)`;
}

module.exports = {
  handleMessage
};
