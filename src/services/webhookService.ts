import fs from 'fs/promises';
import path from 'path';

export const webhookService = {
  storeWebhookData: async (data: any): Promise<{ id: string; timestamp: string }> => {
    try {
      const timestamp = new Date().toISOString();
      const id = `webhook_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      const webhookData = {
        id,
        timestamp,
        data,
        receivedAt: new Date().toISOString()
      };
      
      const fileName = `${id}.json`;
      const reposDir = path.join(process.cwd(), 'src', 'repos');
      const filePath = path.join(reposDir, fileName);
      
      // Ensure repos directory exists
      await fs.mkdir(reposDir, { recursive: true });
      
      // Write the JSON file
      await fs.writeFile(filePath, JSON.stringify(webhookData, null, 2), 'utf8');
      
      console.log(`Webhook data stored: ${fileName}`);
      
      return {
        id,
        timestamp
      };
    } catch (error) {
      console.error('Error storing webhook data:', error);
      throw new Error('Failed to store webhook data');
    }
  }
};
