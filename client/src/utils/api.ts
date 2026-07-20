/**
 * Stream helper to consume SSE chunks from backend endpoints.
 */
export async function streamAIResponse(
  endpoint: string,
  payload: any,
  onChunk: (chunk: string) => void,
  onComplete: () => void,
  onError: (err: any) => void
) {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.body) {
      throw new Error('ReadableStream not supported by browser/backend');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const jsonStr = line.replace('data: ', '').trim();
          try {
            const parsed = JSON.parse(jsonStr);
            if (parsed.chunk) {
              onChunk(parsed.chunk);
            }
            if (parsed.done) {
              onComplete();
              return;
            }
          } catch (e) {
            // raw text line
            onChunk(jsonStr);
          }
        }
      }
    }
    onComplete();
  } catch (err) {
    console.error('SSE Stream Error:', err);
    onError(err);
  }
}
