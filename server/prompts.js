/* ── Gemini Prompt Templates ──
   Carefully engineered prompts that produce structured JSON responses.
   Context-awareness is the core differentiator of ChoicePoint. */

const CONTEXT_DESCRIPTIONS = {
  'deep-focus': 'maintaining deep mental focus and sustained concentration',
  'high-stress': 'high stress levels — needs cortisol-lowering, calming foods rich in magnesium and B-vitamins',
  'post-workout': 'post-exercise recovery — needs protein, electrolytes, and anti-inflammatory nutrients',
  'late-night': 'late-night eating — needs light, tryptophan-rich, sleep-friendly options',
  'energize': 'low energy — needs sustained energy without glycemic spikes',
  'default': 'general balanced, healthy eating',
};

/**
 * Generates the prompt for food image/menu analysis.
 * @param {string} context  - User's current state key
 * @param {string} prefs    - Dietary preferences (allergies, vegan, etc.)
 * @param {string|null} textMenu - Optional typed menu items
 */
export function getAnalysisPrompt(context, prefs, textMenu = null) {
  const stateDesc = CONTEXT_DESCRIPTIONS[context] || CONTEXT_DESCRIPTIONS.default;
  const prefsLine = prefs ? `\nUser dietary restrictions/preferences: ${prefs}.` : '';

  const source = textMenu
    ? `The available food options are:\n${textMenu}`
    : 'Analyze all food items visible in the attached image.';

  return `You are ChoicePoint, an expert nutritionist and food decision coach.

TASK: ${source}
USER CONTEXT: The user is currently ${stateDesc}.${prefsLine}

Instructions:
1. Identify the food options available.
2. Score each from 0-100 based on how well it matches the user's current context.
3. Pick the top 3 best options and up to 2 to avoid.
4. Give a contextual health tip.

Respond ONLY with valid JSON in this exact schema:
{
  "recommendations": [
    { "name": "Food name", "score": 92, "reason": "Why this is great for their context" }
  ],
  "avoid": [
    { "name": "Food name", "reason": "Why to skip it right now" }
  ],
  "tip": "One actionable tip specific to their context"
}

Be concise — each reason should be 1 sentence max. Be specific about nutrients and their effect on the user's current state.`;
}

/**
 * Generates a contextual health nudge based on time, mood, and history.
 */
export function getNudgePrompt(context, timeOfDay, recentChoices = []) {
  const stateDesc = CONTEXT_DESCRIPTIONS[context] || CONTEXT_DESCRIPTIONS.default;
  const historyLine = recentChoices.length
    ? `Recent food choices: ${recentChoices.join(', ')}.`
    : 'No recent history.';

  return `You are ChoicePoint, a friendly behavioral health coach.

Current time: ${timeOfDay}
User state: ${stateDesc}
${historyLine}

Give a short, warm, personalized nudge. Respond ONLY with valid JSON:
{
  "nudge": "Friendly 1-2 sentence message",
  "suggestion": "One specific food or drink to try right now",
  "science": "One-sentence scientific fact backing your suggestion"
}`;
}
