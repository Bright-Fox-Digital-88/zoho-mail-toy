import { Request, Response } from 'express';
import { webhookService } from '../services/webhookService';

export const webhookController = {
  handleZohoWebhook: async (req: Request, res: Response): Promise<void> => {
    try {
      console.log('Received Zoho webhook:', JSON.stringify(req.body, null, 2));
      
      // Send email using SendGrid
      await webhookService.sendEmail(req.body);
      
      res.status(200).json({
        success: true,
        message: 'Webhook received and email sent successfully',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error handling webhook:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to process webhook',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
};
