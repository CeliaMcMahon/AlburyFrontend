/**
 * Removes leading numbers, periods, and spaces from the stage name.
 * @param stageName The raw stage name that includes numbers (e.g., '01. Something else').
 * @returns The cleaned stage name (e.g., 'Something else').
 */
export const cleanStageName = (stageName: string): string => {
    return stageName.replace(/^\d+\.?\s*/, '');
  };
  