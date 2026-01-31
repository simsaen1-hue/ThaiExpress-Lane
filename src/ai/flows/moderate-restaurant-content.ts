// src/ai/flows/moderate-restaurant-content.ts
'use server';

/**
 * @fileOverview A content moderation AI agent for restaurant reviews and menu descriptions.
 *
 * - moderateRestaurantContent - A function that handles the content moderation process.
 * - ModerateRestaurantContentInput - The input type for the moderateRestaurantContent function.
 * - ModerateRestaurantContentOutput - The return type for the moderateRestaurantContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ModerateRestaurantContentInputSchema = z.object({
  contentType: z.enum(['review', 'menu_description']).describe('The type of content to moderate.'),
  content: z.string().describe('The content to be moderated (review or menu description).'),
});
export type ModerateRestaurantContentInput = z.infer<typeof ModerateRestaurantContentInputSchema>;

const ModerateRestaurantContentOutputSchema = z.object({
  isFlagged: z.boolean().describe('Whether the content is flagged for policy violations or safety concerns.'),
  reason: z.string().describe('The reason for flagging the content, if applicable.'),
  suggestedAction: z
    .string()
    .describe('A suggested action to take, such as removing the content or contacting the user.'),
});
export type ModerateRestaurantContentOutput = z.infer<typeof ModerateRestaurantContentOutputSchema>;

export async function moderateRestaurantContent(
  input: ModerateRestaurantContentInput
): Promise<ModerateRestaurantContentOutput> {
  return moderateRestaurantContentFlow(input);
}

const moderateRestaurantContentPrompt = ai.definePrompt({
  name: 'moderateRestaurantContentPrompt',
  input: {schema: ModerateRestaurantContentInputSchema},
  output: {schema: ModerateRestaurantContentOutputSchema},
  prompt: `You are an AI content moderator for a restaurant review and menu description platform.

  Your task is to analyze the provided content and determine if it violates any content policies or raises any safety concerns.

  Content Policies:
  - No hate speech or discriminatory language.
  - No harassment or personal attacks.
  - No promotion of illegal activities.
  - No sexually explicit content.
  - Menu descriptions must accurately represent the food being offered.

  Content Type: {{{contentType}}}
  Content: {{{content}}}

  Based on these policies, please determine if the content should be flagged.

  If the content is flagged, provide a clear reason and suggest an action to take.
  If the content is not flagged, isFlagged should be false.

  Ensure that the output is valid JSON.

  Output the response in the following JSON format:
  {
    "isFlagged": boolean,
    "reason": string,
    "suggestedAction": string
  }`,
});

const moderateRestaurantContentFlow = ai.defineFlow(
  {
    name: 'moderateRestaurantContentFlow',
    inputSchema: ModerateRestaurantContentInputSchema,
    outputSchema: ModerateRestaurantContentOutputSchema,
  },
  async input => {
    const {output} = await moderateRestaurantContentPrompt(input);
    return output!;
  }
);