'use server';

/**
 * @fileOverview A spam prevention AI agent.
 *
 * - validateLink - A function that validates a URL against potential threats.
 * - ValidateLinkInput - The input type for the validateLink function.
 * - ValidateLinkOutput - The return type for the validateLink function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateLinkInputSchema = z.object({
  url: z.string().url().describe('The URL to validate.'),
});
export type ValidateLinkInput = z.infer<typeof ValidateLinkInputSchema>;

const ValidateLinkOutputSchema = z.object({
  isSafe: z.boolean().describe('Whether the URL is considered safe.'),
  reason: z
    .string()
    .optional()
    .describe('The reason why the URL is considered unsafe, if applicable.'),
});
export type ValidateLinkOutput = z.infer<typeof ValidateLinkOutputSchema>;

export async function validateLink(input: ValidateLinkInput): Promise<ValidateLinkOutput> {
  return validateLinkFlow(input);
}

const prompt = ai.definePrompt({
  name: 'validateLinkPrompt',
  input: {schema: ValidateLinkInputSchema},
  output: {schema: ValidateLinkOutputSchema},
  prompt: `You are a security expert specializing in identifying malicious URLs.

You will analyze the given URL and determine if it is safe for users to visit.

Consider factors such as phishing attempts, malware distribution, and potential scams.

If the URL is deemed unsafe, provide a reason for your assessment.

URL: {{{url}}}`,
});

const validateLinkFlow = ai.defineFlow(
  {
    name: 'validateLinkFlow',
    inputSchema: ValidateLinkInputSchema,
    outputSchema: ValidateLinkOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
