/**
 * Zoho Deluge Script Rewritten in TypeScript
 * 
 * Original Deluge script:
 * string postRecordToWebhook(int recordId, string moduleName)
 * {
 *     // pseudo-RNG: use the milliseconds part of current time
 *     ms_str = zoho.currenttime.toString("SSS"); // "000"–"999"
 *     ms_val = ms_str.toLong();
 *     if ((ms_val % 2) == 0)
 *     {
 *         return "0";
 *     }
 *     else
 *     {
 *         return "1";
 *     }
 * }
 */

/**
 * Simulates the Zoho Deluge postRecordToWebhook function
 * Uses current time milliseconds to generate a pseudo-random binary result
 * 
 * @param recordId - The record ID (not used in logic but kept for compatibility)
 * @param moduleName - The module name (not used in logic but kept for compatibility)
 * @returns "0" or "1" based on pseudo-random logic using current time milliseconds
 */
export function postRecordToWebhook(_recordId: number, _moduleName: string): string {
    try {
        // Get current time and extract milliseconds (equivalent to zoho.currenttime.toString("SSS"))
        const now = new Date();
        const milliseconds = now.getMilliseconds();
        
        // Convert to string with leading zeros (equivalent to "SSS" format in Deluge)
        const msStr = milliseconds.toString().padStart(3, '0');
        
        // Convert to number (equivalent to toLong() in Deluge)
        const msVal = parseInt(msStr, 10);
        
        // Apply the same logic as the original Deluge script
        if ((msVal % 2) === 0) {
            return "0";
        } else {
            return "1";
        }
    } catch (error) {
        console.error('Error in postRecordToWebhook:', error);
        // Return a default value in case of error
        return "0";
    }
}

/**
 * Test function to validate the rewritten script
 * Runs multiple iterations to show the pseudo-random behavior
 */
export function testPostRecordToWebhook(): void {
    console.log('Testing postRecordToWebhook function...\n');
    
    const testCases = [
        { recordId: 123, moduleName: 'Leads' },
        { recordId: 456, moduleName: 'Contacts' },
        { recordId: 789, moduleName: 'Deals' },
        { recordId: 101, moduleName: 'Accounts' },
        { recordId: 202, moduleName: 'Tasks' }
    ];
    
    console.log('Test Results:');
    console.log('=============');
    
    testCases.forEach((testCase, index) => {
        const result = postRecordToWebhook(testCase.recordId, testCase.moduleName);
        console.log(`Test ${index + 1}: Record ID ${testCase.recordId}, Module: ${testCase.moduleName} -> Result: ${result}`);
    });
    
    console.log('\nMultiple iterations to show pseudo-random behavior:');
    console.log('==================================================');
    
    for (let i = 0; i < 10; i++) {
        const result = postRecordToWebhook(999, 'Test');
        console.log(`Iteration ${i + 1}: ${result}`);
        // Small delay to ensure different millisecond values
        const start = Date.now();
        while (Date.now() - start < 10) {
            // Busy wait for a few milliseconds
        }
    }
}

/**
 * Utility function to simulate Zoho's currenttime behavior
 * Returns current time in various formats similar to Deluge
 */
export function getCurrentTime(): {
    milliseconds: string;
    timestamp: number;
    formatted: string;
} {
    const now = new Date();
    const milliseconds = now.getMilliseconds().toString().padStart(3, '0');
    const timestamp = now.getTime();
    const formatted = now.toISOString();
    
    return {
        milliseconds,
        timestamp,
        formatted
    };
}

/**
 * Enhanced version that includes logging for debugging
 */
export function postRecordToWebhookWithLogging(recordId: number, moduleName: string): {
    result: string;
    debug: {
        recordId: number;
        moduleName: string;
        milliseconds: string;
        msValue: number;
        isEven: boolean;
        timestamp: string;
    };
} {
    const now = new Date();
    const milliseconds = now.getMilliseconds().toString().padStart(3, '0');
    const msVal = parseInt(milliseconds, 10);
    const isEven = (msVal % 2) === 0;
    const result = isEven ? "0" : "1";
    
    return {
        result,
        debug: {
            recordId,
            moduleName,
            milliseconds,
            msValue: msVal,
            isEven,
            timestamp: now.toISOString()
        }
    };
}

/**
 * Simple Deluge function that triggers on button click and returns a random number
 * 
 * Original Deluge script would be:
 * void onButtonClick()
 * {
 *     randomNum = randomNumber() * 100;
 *     randomNum = round(randomNum);
 *     info randomNum;
 * }
 */

/**
 * Simulates a simple Deluge button click function that returns a random number
 * @returns A random number between 0 and 100
 */
export function onButtonClick(): number {
    try {
        // Generate random number between 0 and 100 (equivalent to randomNumber() * 100 in Deluge)
        const randomNum = Math.random() * 100;
        
        // Round to nearest integer (equivalent to round() in Deluge)
        const roundedNum = Math.round(randomNum);
        
        // In Deluge, this would be displayed with info randomNum;
        console.log(`Random number generated: ${roundedNum}`);
        
        return roundedNum;
    } catch (error) {
        console.error('Error in onButtonClick:', error);
        return 0;
    }
}

/**
 * Test function for the button click functionality
 */
export function testButtonClick(): void {
    console.log('🎲 Testing Button Click Function');
    console.log('===============================');
    
    for (let i = 0; i < 5; i++) {
        const result = onButtonClick();
        console.log(`Click ${i + 1}: ${result}`);
    }
}

// Export the main function as default
export default postRecordToWebhook;
