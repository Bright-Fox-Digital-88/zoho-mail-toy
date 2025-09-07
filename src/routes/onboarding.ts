import express from 'express';
import { onboardingController } from '../controllers/onboardingController';

const router = express.Router();

// Onboarding endpoints
router.post('/init', onboardingController.handleInit);
router.post('/reminder', onboardingController.handleReminder);

export default router;
