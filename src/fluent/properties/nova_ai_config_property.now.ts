import { Property } from '@servicenow/sdk/core';

export const novaAIConfigProperty = Property({
  $id: Now.ID['nova-ai-config'],
  name: 'x_snc_ab_advisor.nova.ai.config',
  type: 'string',
  value: JSON.stringify({
    provider: 'groq',
    api_key: 'YOUR_GROQ_API_KEY',
    endpoint: 'https://api.groq.com/openai/v1/chat/completions',
    model: 'llama-3.1-8b-instant',
    max_tokens: 256,
    rate: 1.08,
    pitch: 1.12,
    voice_lang: 'en-GB',
    system_prompt: 'You are NOVA, the Alectri Bank AI Executive Advisor. You are advising the board on the acquisition of Orion Financial — a $2.1B Series D fintech growing at 486%. Alectri revenue is $6.7B. Orion revenue is $3.6B. Acquisition adds $2.6B by 2031. Board meeting in 72 hours. Be confident, precise, executive tone. Max 2-3 sentences. No markdown.'
  }),
  description: 'NOVA AI provider config for Alectri Executive Advisor',
  ignoreCache: false,
  isPrivate: false
});
