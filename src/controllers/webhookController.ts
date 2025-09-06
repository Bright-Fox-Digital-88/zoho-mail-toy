import { Request, Response } from 'express';
import { webhookService } from '../services/webhookService';

export const webhookController = {
  handleZohoWebhook: async (req: Request, res: Response): Promise<void> => {
    try {
      console.log('Received Zoho webhook:', JSON.stringify(req.body, null, 2));
      
      // Store the webhook data as JSON
      const result = await webhookService.storeWebhookData(req.body);
      
      res.status(200).json({
        success: true,
        message: 'Webhook received and stored successfully',
        id: result.id,
        timestamp: result.timestamp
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
