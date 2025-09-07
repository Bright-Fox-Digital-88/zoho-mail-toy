import { Request, Response } from 'express';
import { onboardingService } from '../services/onboardingService';

export const onboardingController = {
  handleInit: async (req: Request, res: Response): Promise<void> => {
    try {
      console.log('Received onboarding init request');
      
      // Process the request payload
      await onboardingService.handleInit(req.body);
      
      res.status(200).json({
        success: true,
        message: 'Onboarding init request received and logged successfully',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error handling onboarding init:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to process onboarding init request',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  },

  handleReminder: async (req: Request, res: Response): Promise<void> => {
    try {
      console.log('Received onboarding reminder request');
      
      // Process the request payload
      await onboardingService.handleReminder(req.body);
      
      res.status(200).json({
        success: true,
        message: 'Onboarding reminder request received and logged successfully',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error handling onboarding reminder:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to process onboarding reminder request',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
};
