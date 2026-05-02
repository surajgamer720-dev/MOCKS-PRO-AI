// Step 4: generateExplanation function - On-demand AI explanations for results review
async function generateExplanation(question, userAnswer, isCorrect, type) {
  if (!settings.apiKey || !settings.selectedModel) {
    return 'No API key set. Add in Settings to get AI explanations.';
  }

  const context = isCorrect ? 'correct' : 'wrong';
  const prompt = `Question: ${question.text}
${type !== 'fillblank' ? 'Options: ' + question.options.join(', ') : ''}
Your answer: ${userAnswer}
Correct answer: ${question.correct}

Give 3-sentence explanation why ${context}, key concept, why other options wrong. Educational for student.
Keep concise.`;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + settings.apiKey,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.href,
        'X-Title': 'MockTest Pro'
      },
      body: JSON.stringify({
        model: settings.selectedModel,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
        max_tokens: 200
      })
    });
    const data = await response.json();
    return data.choices[0].message.content.trim();
  } catch (e) {
    return 'AI explanation unavailable. Check API key.';
  }
}
