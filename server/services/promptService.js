/**
 * Builds the standard marketing email generation prompt template.
 */
export function buildPrompt({ customerName, companyName, productName, productDescription, offer, tone, length }) {
  return `You are an expert Email Marketing Assistant.

Generate a personalized marketing email using the following details.

Customer Name:
${customerName}

Company:
${companyName}

Product:
${productName}

Description:
${productDescription}

Offer:
${offer}

Tone:
${tone}

Email Length:
${length}

Generate:
1. Catchy Subject
2. Greeting
3. Professional Email
4. Call To Action

Limit the response according to the selected email length.`;
}
