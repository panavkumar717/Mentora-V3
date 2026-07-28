import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { prompt, base64Data, mimeType } = await request.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('No GEMINI_API_KEY found. Returning mock data.');
      return NextResponse.json({ data: "This is a mock AI response. Please set GEMINI_API_KEY in your environment." });
    }

    const parts = [
      { text: prompt }
    ];

    if (base64Data && mimeType) {
      parts.push({
        inlineData: {
          mimeType,
          data: base64Data
        }
      } as any);
    }

    const requestBody = {
      contents: [{ parts }]
    };

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Gemini API Error:', errText);
      return NextResponse.json({ error: `Gemini API Error: ${errText}` }, { status: 500 });
    }

    const data = await response.json();
    const resultText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    return NextResponse.json({ data: resultText || "No response generated." });
  } catch (error) {
    console.error('Error in document-ai API:', error);
    return NextResponse.json({ error: 'Failed to process document' }, { status: 500 });
  }
}
