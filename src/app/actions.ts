'use server';

import {
  validateLink as validateLinkAI,
  type ValidateLinkInput,
} from '@/ai/flows/spam-prevention';

export async function validateLink(data: ValidateLinkInput) {
  try {
    const result = await validateLinkAI(data);
    return result;
  } catch (error) {
    console.error('Error validating link:', error);
    // In case of an error with the AI service, we can default to considering the link safe
    // or handle it differently based on security requirements.
    return { isSafe: true, reason: 'Verification service unavailable.' };
  }
}
