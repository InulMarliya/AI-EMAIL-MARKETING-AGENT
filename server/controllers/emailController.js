import { generateMarketingEmail } from '../services/geminiService.js';
import EmailModel from '../models/emailModel.js';

/**
 * Generate AI Email and save it to MySQL.
 */
export async function generateEmail(req, res, next) {
  try {
    const { customerName, companyName, productName, productDescription, offerDetails, tone, emailLength } = req.body;

    if (!customerName || !companyName || !productName || !productDescription || !offerDetails) {
      return res.status(400).json({ message: 'Customer name, company, product, description, and offer details are required.' });
    }

    // Call Gemini AI service to generate email sections in JSON format
    const emailParts = await generateMarketingEmail({
      customerName,
      companyName,
      productName,
      productDescription,
      offer: offerDetails,
      tone: tone || 'Professional',
      length: emailLength || 'Medium'
    });

    const generatedEmailJsonString = JSON.stringify(emailParts);

    // Save generated email to MySQL database
    const { insertId } = await EmailModel.create({
      customerName,
      companyName,
      productName,
      productDescription,
      offerDetails,
      tone: tone || 'Professional',
      emailLength: emailLength || 'Medium',
      generatedEmail: generatedEmailJsonString
    });

    return res.status(201).json({
      id: insertId,
      customer_name: customerName,
      company_name: companyName,
      product_name: productName,
      product_description: productDescription,
      offer_details: offerDetails,
      tone: tone || 'Professional',
      email_length: emailLength || 'Medium',
      generated_email: generatedEmailJsonString,
      created_at: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Get all saved email generation history.
 */
export async function getHistory(req, res, next) {
  try {
    const history = await EmailModel.findAll();
    return res.json(history);
  } catch (error) {
    next(error);
  }
}

/**
 * Delete a saved email.
 */
export async function deleteEmail(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await EmailModel.delete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Email not found.' });
    }
    return res.json({ message: 'Email deleted successfully.' });
  } catch (error) {
    next(error);
  }
}

/**
 * Update an existing email (for saving custom edits).
 */
export async function updateEmail(req, res, next) {
  try {
    const { id } = req.params;
    const { customer_name, company_name, product_name, product_description, offer_details, tone, email_length, generated_email } = req.body;

    if (!customer_name || !company_name || !product_name || !product_description || !offer_details || !generated_email) {
      return res.status(400).json({ message: 'All fields, including generated_email, are required.' });
    }

    const updated = await EmailModel.update(id, {
      customerName: customer_name,
      companyName: company_name,
      productName: product_name,
      productDescription: product_description,
      offerDetails: offer_details,
      tone,
      emailLength: email_length,
      generatedEmail: typeof generated_email === 'string' ? generated_email : JSON.stringify(generated_email)
    });

    if (!updated) {
      return res.status(404).json({ message: 'Email not found or no changes made.' });
    }

    return res.json({ message: 'Email saved and updated successfully.' });
  } catch (error) {
    next(error);
  }
}
