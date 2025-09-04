'use server';

/**
 * @fileOverview This flow automates the completion of weekly sales goals based on uploaded activity data.
 *
 * - automateGoalCompletion - A function that takes sales activity data and marks goals as complete.
 * - AutomateGoalCompletionInput - The input type for the automateGoalCompletion function.
 * - AutomateGoalCompletionOutput - The return type for the automateGoalCompletion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomateGoalCompletionInputSchema = z.object({
  salesActivityData: z
    .string()
    .describe(
      'A CSV formatted string containing sales activity data, including Rep Name, Activity Type, and Date.'
    ),
  weeklyGoals: z.string().describe('A JSON formatted string representing the weekly goals for each sales rep.'),
});
export type AutomateGoalCompletionInput = z.infer<typeof AutomateGoalCompletionInputSchema>;

const AutomateGoalCompletionOutputSchema = z.object({
  updatedGoals: z
    .string()
    .describe(
      'A JSON formatted string representing the updated weekly goals, with completion status based on the sales activity data.'
    ),
});
export type AutomateGoalCompletionOutput = z.infer<typeof AutomateGoalCompletionOutputSchema>;

export async function automateGoalCompletion(input: AutomateGoalCompletionInput): Promise<AutomateGoalCompletionOutput> {
  return automateGoalCompletionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automateGoalCompletionPrompt',
  input: {schema: AutomateGoalCompletionInputSchema},
  output: {schema: AutomateGoalCompletionOutputSchema},
  prompt: `You are an AI assistant designed to analyze sales activity data and automatically determine if sales representatives have met their weekly goals.

  Instructions:
  1.  Analyze the provided sales activity data (CSV format) and weekly goals (JSON format).
  2.  Determine, based on the activity data, if each sales representative has met their assigned weekly goals. Consider a goal complete if the rep's activity count meets or exceeds the target.
  3.  Return a JSON formatted string representing the updated weekly goals. Include the original goal information and the new completion status (complete or incomplete) for each goal.

  Sales Activity Data (CSV):
  {{salesActivityData}}

  Weekly Goals (JSON):
  {{weeklyGoals}}

  Output Format (JSON):
  {
    "updatedGoals": [...]
  }
  Each goal should include all the original information, plus a "complete" boolean field.
  `,
});

const automateGoalCompletionFlow = ai.defineFlow(
  {
    name: 'automateGoalCompletionFlow',
    inputSchema: AutomateGoalCompletionInputSchema,
    outputSchema: AutomateGoalCompletionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
