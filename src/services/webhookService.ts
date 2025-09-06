import fs from 'fs/promises';
import path from 'path';
import sgMail from '@sendgrid/mail';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Initialize SendGrid
sgMail.setApiKey(process.env['SENDGRID_API_KEY']!);

interface ZohoWebhookPayload {
  module: string;
  record_id: number;
  record: {
    Email: string;
    First_Name: string;
    template_name?: string; // Optional template name from Zoho
    [key: string]: any;
  };
}

interface EmailTemplateMapping {
  [templateName: string]: string;
}

export const webhookService = {
  getTemplateId: async (templateName?: string): Promise<string> => {
    try {
      const templateMappingPath = path.join(process.cwd(), 'src', 'repos', 'email-templates.json');
      const templateData = await fs.readFile(templateMappingPath, 'utf8');
      const templateMapping: EmailTemplateMapping = JSON.parse(templateData);
      
      // Use provided template name or default to 'default'
      const key = templateName || 'default';
      const templateId = templateMapping[key];
      
      if (!templateId) {
        console.warn(`Template '${key}' not found, using default template`);
        return templateMapping['default'] || process.env['SENDGRID_TEMPLATE_ID']!;
      }
      
      console.log(`Using template: ${key} -> ${templateId}`);
      return templateId;
    } catch (error) {
      console.error('Error reading template mapping:', error);
      // Fallback to environment variable
      return process.env['SENDGRID_TEMPLATE_ID']!;
    }
  },

  sendEmail: async (payload: ZohoWebhookPayload): Promise<void> => {
    try {
      // Extract required data from payload
      const toEmail = payload.record.Email;
      const firstName = payload.record.First_Name;
      const templateName = payload.record.template_name;

      if (!toEmail || !firstName) {
        throw new Error('Missing required email or first name in payload');
      }

      // Get template ID from mapping
      const templateId = await webhookService.getTemplateId(templateName);

      const msg = {
        to: toEmail,
        from: process.env['SENDGRID_FROM_EMAIL']!,
        templateId: templateId,
        dynamicTemplateData: {
          first_name: firstName,
          to_email: toEmail
        }
      };

      console.log('Sending email with SendGrid:', {
        to: toEmail,
        from: process.env['SENDGRID_FROM_EMAIL'],
        templateName: templateName || 'default',
        templateId: templateId,
        dynamicTemplateData: {
          first_name: firstName,
          to_email: toEmail
        }
      });

      const response = await sgMail.send(msg);
      
      console.log('SendGrid response:', {
        statusCode: response[0].statusCode,
        headers: response[0].headers,
        body: response[0].body
      });

    } catch (error) {
      console.error('Error sending email via SendGrid:', error);
      throw new Error('Failed to send email');
    }
  }
};
