// This file contains example client-side AI prompt logic. Actual calls should go through the server.
export function makeRefinePrompt(text){
  return `Refine the following portfolio blurb to be professional, concise, and impactful. Keep it under 300 characters.\n\nText:\n${text}`
}
