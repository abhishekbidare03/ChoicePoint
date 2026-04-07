const API_BASE = 'http://localhost:3001';

/**
 * Sends a food image to the backend for AI analysis.
 * @param {File|Blob} imageFile - The captured image
 * @param {string} context - Current user context (e.g. 'high-stress')
 * @param {string} preferences - Dietary preferences
 */
export async function analyzeMenu(imageFile, context = 'default', preferences = '') {
  const formData = new FormData();
  formData.append('image', imageFile);
  formData.append('context', context);
  formData.append('preferences', preferences);

  const res = await fetch(`${API_BASE}/api/analyze-menu`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) throw new Error('Analysis request failed');
  return res.json();
}

/**
 * Sends typed menu text for AI analysis (fallback for no camera).
 */
export async function analyzeMenuText(textMenu, context = 'default', preferences = '') {
  const res = await fetch(`${API_BASE}/api/analyze-menu`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ textMenu, context, preferences }),
  });

  if (!res.ok) throw new Error('Analysis request failed');
  return res.json();
}

/**
 * Gets a context-aware health nudge.
 */
export async function getContextNudge(context, recentChoices = []) {
  const now = new Date();
  const timeOfDay = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  const res = await fetch(`${API_BASE}/api/context-nudge`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ context, timeOfDay, recentChoices }),
  });

  if (!res.ok) throw new Error('Nudge request failed');
  return res.json();
}
