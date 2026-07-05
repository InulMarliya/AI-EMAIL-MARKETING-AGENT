/**
 * AI Email Generation Service — powered by Groq (free tier)
 * Uses llama-3.3-70b-versatile via the Groq SDK.
 * Falls back to mock generation if the API key is missing or the call fails.
 */
import Groq from 'groq-sdk';
import dotenv from 'dotenv';
dotenv.config();

const apiKey = process.env.GROQ_API_KEY;
const hasKey = apiKey && apiKey.startsWith('gsk_') && apiKey.length > 20;

let client = null;
if (hasKey) {
  client = new Groq({ apiKey });
}

/**
 * Generates a personalized marketing email using Groq AI (llama-3.3-70b).
 * Falls back to a local mock if GROQ_API_KEY is not set or the call fails.
 */
export async function generateMarketingEmail({
  customerName,
  companyName,
  productName,
  productDescription,
  offer,
  tone,
  length,
}) {
  if (!hasKey) {
    console.warn('[AIService] GROQ_API_KEY missing or invalid — using mock generation.');
    return generateMockEmail({ customerName, companyName, productName, productDescription, offer, tone, length });
  }

  const prompt = `You are an expert Email Marketing Assistant.

Generate a personalized marketing email using the following details.

Customer Name: ${customerName}
Company: ${companyName}
Product: ${productName}
Description: ${productDescription}
Offer: ${offer}
Tone: ${tone}
Email Length: ${length}

Length guide — Short: 2-3 sentences body. Medium: 2 paragraphs body. Long: 3-4 paragraphs body.

Respond with ONLY a valid JSON object — no markdown, no code fences, no explanation — matching this exact schema:
{
  "subject": "catchy subject line",
  "greeting": "personalized greeting",
  "body": "email body text",
  "cta": "call to action"
}`;

  try {
    const response = await client.chat.completions.create({
      model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: 'You are an expert email marketing copywriter. Always respond with valid JSON only — no markdown, no code fences.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 1024,
    });

    const text = response.choices[0].message.content.trim();

    // Strip markdown code fences if the model wraps the response
    const cleaned = text
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```\s*$/i, '')
      .trim();

    const parsed = JSON.parse(cleaned);
    console.log('[AIService] Groq email generated successfully.');
    return parsed;
  } catch (error) {
    console.error('[AIService] Groq API call failed, falling back to mock:', error.message);
    return generateMockEmail({ customerName, companyName, productName, productDescription, offer, tone, length });
  }
}

function generateMockEmail({ customerName, companyName, productName, productDescription, offer, tone, length }) {
  let body = '';

  if (length === 'Short') {
    body = `We wanted to personally introduce you to ${productName}. It is designed to help you with ${productDescription}. This solution is perfect for your needs!`;
  } else if (length === 'Long') {
    body = `I hope this email finds you well. I am reaching out to share how ${companyName} can help elevate your daily operations. We understand that finding the right tools is critical to your success.\n\nThat is why we created ${productName}. Specifically designed to streamline operations, it helps you: ${productDescription}.\n\nOur team has spent months refining this product to ensure it delivers maximum value, and we are confident that integrating it into your workflow will produce exceptional results.\n\nWe would love to show you a personalised demo — simply reply to this email and we will set one up.`;
  } else {
    body = `We are excited to share a special opportunity with you from ${companyName}. Our product, ${productName}, is designed to solve your top challenges by helping you: ${productDescription}.\n\nWe have tailored this solution specifically to meet your high standards and streamline your daily operations. Thousands of professionals already rely on ${productName} to save time and drive results.`;
  }

  return {
    subject: `Special Offer: Unlock the Power of ${productName} at ${companyName}!`,
    greeting: `Dear ${customerName},`,
    body,
    cta: `Claim your offer today: "${offer}". Contact us or visit our website to get started!`,
  };
}
