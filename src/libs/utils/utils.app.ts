import { dateRules } from "./utils.schema-rules";

export function safeParseDateToString(input: unknown): string | null {
  const result = dateRules.safeParse(input);
  return result.success ? result.data.toISOString() : null;
}

export function calculateAge(date: Date): number {
  const now = new Date();
  const age = now.getFullYear() - date.getFullYear();
  const m = now.getMonth() - date.getMonth();
  return m < 0 || (m === 0 && now.getDate() < date.getDate()) ? age - 1 : age;
}

// Password generation
export const generateSecurePassword = (length: number = 16): string => {
  const lowercase = "abcdefghijklmnopqrstuvwxyz";
  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

  const allChars = lowercase + uppercase + numbers + symbols;
  let password = "";

  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];

  for (let i = password.length; i < length; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }

  return password
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");
};
