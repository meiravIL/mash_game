
/**
 * Defines the structure for each category's input.
 * The value is an array of strings (the user's choices).
 */
export interface CategoryInput {
  label: string;
  key: keyof ResultData;  //the keyof operator is essential for mapping types and creating type-safe utilities that work generically across different object structures without sacrificing TypeScript's compile-time safety.
  type: 'text' | 'number'; // Helps with input validation
  values: string[];
}

/**
 * Defines the final structure of the player's predicted destiny.
 */
export interface ResultData {
  MASH: string; // Mansion, Apartment, Shack, House
  Partner: string;
  Kids: string;
  Job: string;
  Salary: string;
  Car: string;
  Place: string;
}

/**
 * Defines the structure for a single elimination item (used in the UI).
 */
export interface EliminationItem {
  key: keyof ResultData;
  value: string;
  eliminated: boolean;
}