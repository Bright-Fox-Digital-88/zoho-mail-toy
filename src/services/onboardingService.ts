export const onboardingService = {
  handleInit: async (payload: any): Promise<void> => {
    console.log('=== ONBOARDING INIT REQUEST ===');
    console.log('Timestamp:', new Date().toISOString());
    console.log('Request Payload:', JSON.stringify(payload, null, 2));
    console.log('=== END ONBOARDING INIT ===');
  },

  handleReminder: async (payload: any): Promise<void> => {
    console.log('=== ONBOARDING REMINDER REQUEST ===');
    console.log('Timestamp:', new Date().toISOString());
    console.log('Request Payload:', JSON.stringify(payload, null, 2));
    console.log('=== END ONBOARDING REMINDER ===');
  }
};
