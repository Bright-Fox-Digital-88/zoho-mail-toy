import express from 'express';
import { webhookController } from '../controllers/webhookController';

const router = express.Router();

// Zoho webhook endpoint
router.post('/zoho-mail', webhookController.handleZohoWebhook);

export default router;
