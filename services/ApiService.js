const OpenAI = require('openai');

// Configuration mapping for different flags
const PROVIDERS = {

  deepseek: {
    model: 'deepseek-chat',
    baseURL: 'https://api.deepseek.com',
    apiKey: process.env.DEEPSEEK_API_KEY,
  },
  chatgpt: {
    model: 'gpt-4-turbo',
    apiKey: process.env.OPENAI_API_KEY,
  },
  xapi: {
    model: 'grok-2-latest',
    baseURL: 'https://api.x.ai/v1',
    apiKey: process.env.XAI_API_KEY,
  },

};


async function getAIAnswer(flag, question) {

  const provider = PROVIDERS[flag];

  // Check if the provider exists
  if (!provider) {
    throw new Error(`Unknown flag: ${flag}`);
  }

  const endPointObj = new OpenAI({ baseURL: provider.baseURL, apiKey: provider.apiKey, });

  try {

    const completion = await endPointObj.chat.completions.create({
      model: provider.model,
      messages: [{ role: 'user', content: question }],
    });
    return completion.choices[0].message.content;

  } catch (err) {
    console.error(`Failed to get answer from provider [${flag}].`, err);
    throw new Error(`Failed to get answer from provider [${flag}].`);
  }

}

module.exports = { getAIAnswer };
