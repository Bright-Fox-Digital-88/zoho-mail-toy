# Zoho Deluge Script - TypeScript Rewrite

This directory contains a TypeScript rewrite of a Zoho Deluge script for testing and development purposes.

## Files

- `zohoDelugeScript.ts` - Main script with the rewritten Deluge function
- `testZohoScript.ts` - Test file to validate functionality
- `README.md` - This documentation file

## Original Deluge Script

The original Zoho Deluge script was:

```deluge
string postRecordToWebhook(int recordId, string moduleName)
{
    // pseudo-RNG: use the milliseconds part of current time
    ms_str = zoho.currenttime.toString("SSS"); // "000"–"999"
    ms_val = ms_str.toLong();
    if ((ms_val % 2) == 0)
    {
        return "0";
    }
    else
    {
        return "1";
    }
}
```

## TypeScript Rewrite

The script has been rewritten in TypeScript with the following features:

### Main Function
- `postRecordToWebhook(recordId: number, moduleName: string): string`
  - Simulates the original Deluge function
  - Uses current time milliseconds to generate pseudo-random binary result
  - Returns "0" or "1" based on even/odd milliseconds

### Utility Functions
- `getCurrentTime()` - Returns current time information
- `postRecordToWebhookWithLogging()` - Enhanced version with debug information
- `testPostRecordToWebhook()` - Test function to validate behavior

## Usage

### Basic Usage
```typescript
import { postRecordToWebhook } from './zohoDelugeScript';

const result = postRecordToWebhook(123, 'Leads');
console.log(result); // "0" or "1"
```

### Running Tests
```typescript
import { runTests } from './testZohoScript';

runTests(); // Runs all test scenarios
```

### Command Line Testing
```bash
# Compile and run the test file
npx ts-node src/utils/testZohoScript.ts
```

## Key Differences from Original

1. **Type Safety**: Full TypeScript type definitions
2. **Error Handling**: Try-catch blocks for robust error handling
3. **Logging**: Enhanced debugging capabilities
4. **Testing**: Comprehensive test suite
5. **Documentation**: Detailed JSDoc comments

## Behavior

The function generates a pseudo-random result by:
1. Getting current time milliseconds (000-999)
2. Converting to integer
3. Returning "0" for even numbers, "1" for odd numbers

This creates a deterministic but time-based pseudo-random behavior that matches the original Deluge script.

## Testing

The test suite includes:
- Basic functionality tests
- Multiple iteration tests to show pseudo-random behavior
- Performance benchmarks
- Webhook simulation scenarios
- Enhanced logging demonstrations

Run the tests to verify the script works correctly and to see the pseudo-random behavior in action.
