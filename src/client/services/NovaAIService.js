// Service to fetch AI config and call Groq API for NOVA overlay
export class NovaAIService {
  constructor() {
    this.config = null;
  }

  async fetchConfig() {
    // Use GlideAjax to fetch config from Script Include
    try {
      const resp = await fetch('/api/x_snc_ab_advisor/NovAIConfigAjax/getAIConfig', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });
      const data = await resp.json();
      if (data && data.result) {
        this.config = JSON.parse(data.result);
        return this.config;
      }
      throw new Error('No config returned');
    } catch (err) {
      console.error('Failed to fetch NOVA AI config:', err);
      throw err;
    }
  }

  async callGroqAPI(messages) {
    if (!this.config) await this.fetchConfig();
    const { api_key, endpoint, model, max_tokens, system_prompt } = this.config;
    try {
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${api_key}`
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: system_prompt },
            ...messages
          ],
          max_tokens
        })
      });
      if (!resp.ok) {
        const err = await resp.json();
        throw new Error(err.error?.message || 'Groq API error');
      }
      const data = await resp.json();
      return data.choices?.[0]?.message?.content || '';
    } catch (err) {
      console.error('Groq API call failed:', err);
      throw err;
    }
  }
}
