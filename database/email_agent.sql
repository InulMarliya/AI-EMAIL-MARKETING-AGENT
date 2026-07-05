-- Create Database
CREATE DATABASE IF NOT EXISTS email_agent;
USE email_agent;

-- Create Emails Table
CREATE TABLE IF NOT EXISTS emails (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(255) NOT NULL,
  company_name VARCHAR(255) NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  product_description TEXT NOT NULL,
  offer_details TEXT NOT NULL,
  tone VARCHAR(50) NOT NULL,
  email_length VARCHAR(50) NOT NULL,
  generated_email TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
