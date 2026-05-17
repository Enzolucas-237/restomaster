export async function generateGeminiContent(prompt: string, systemInstruction?: string) {
  const response = await fetch('/api/gemini/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, systemInstruction }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to generate AI content');
  }
  
  return await response.json();
}
