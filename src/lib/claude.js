const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY
const API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-sonnet-4-20250514'

/**
 * Send a prompt to the Anthropic API and return the text response.
 * @param {string} prompt
 * @param {number} maxTokens
 * @returns {Promise<string>}
 */
export async function callClaude(prompt, maxTokens = 1200) {
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    throw new Error(
      'Missing API key. Copy .env.example to .env.local and add your VITE_ANTHROPIC_API_KEY.'
    )
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      messages: [{ role: 'user', content: prompt }],
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err?.error?.message || `API error ${response.status}`)
  }

  const data = await response.json()
  return data.content.map((b) => b.text || '').join('')
}

/**
 * Parse a JSON response from Claude, stripping markdown fences if present.
 * @param {string} raw
 * @returns {any}
 */
export function parseJSON(raw) {
  const clean = raw.replace(/```json|```/g, '').trim()
  return JSON.parse(clean)
}
