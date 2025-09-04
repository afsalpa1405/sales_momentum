'use server';

import { automateGoalCompletion } from '@/ai/flows/automate-goal-completion';
import type { AutomateGoalCompletionInput } from '@/ai/flows/automate-goal-completion';

export async function processCrmData(input: AutomateGoalCompletionInput) {
  try {
    // In a real application, you would first fetch the most up-to-date goals
    // from your database before passing them to the AI model.
    // For this simulation, we are passing the goals from the client side.

    const result = await automateGoalCompletion(input);

    // After getting the result from the AI, you would typically parse
    // the 'updatedGoals' string and then update your database accordingly.
    
    return { success: true, data: result.updatedGoals };
  } catch (error) {
    console.error('Error in processCrmData server action:', error);
    // It's good practice to return a structured error response
    return { success: false, error: 'Failed to process CRM data due to a server error.' };
  }
}
