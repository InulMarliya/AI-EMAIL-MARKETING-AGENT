import db from '../config/db.js';

class EmailModel {
  /**
   * Save a newly generated email.
   */
  static async create({ customerName, companyName, productName, productDescription, offerDetails, tone, emailLength, generatedEmail }) {
    const [result] = await db.query(
      `INSERT INTO emails (customer_name, company_name, product_name, product_description, offer_details, tone, email_length, generated_email)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [customerName, companyName, productName, productDescription, offerDetails, tone, emailLength, generatedEmail]
    );
    return { insertId: result.insertId };
  }

  /**
   * Fetch all saved emails.
   */
  static async findAll() {
    const [rows] = await db.query('SELECT * FROM emails ORDER BY created_at DESC');
    return rows;
  }

  /**
   * Fetch a single email by ID.
   */
  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM emails WHERE id = ?', [id]);
    return rows[0];
  }

  /**
   * Delete an email by ID.
   */
  static async delete(id) {
    const [result] = await db.query('DELETE FROM emails WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }

  /**
   * Update an email by ID (for the Save button edits).
   */
  static async update(id, { customerName, companyName, productName, productDescription, offerDetails, tone, emailLength, generatedEmail }) {
    const [result] = await db.query(
      `UPDATE emails 
       SET customer_name = ?, company_name = ?, product_name = ?, product_description = ?, offer_details = ?, tone = ?, email_length = ?, generated_email = ?
       WHERE id = ?`,
      [customerName, companyName, productName, productDescription, offerDetails, tone, emailLength, generatedEmail, id]
    );
    return result.affectedRows > 0;
  }
}

export default EmailModel;
