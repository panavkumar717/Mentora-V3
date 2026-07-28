import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    // Convert file to base64
    const buffer = await file.arrayBuffer();
    const base64Data = Buffer.from(buffer).toString('base64');
    const mimeType = file.type || 'image/jpeg';

    const apiKey = process.env.GEMINI_API_KEY;

    // Graceful degradation if no API key is provided
    if (!apiKey) {
      console.warn('No GEMINI_API_KEY found. Returning mock extracted data.');
      // Simulate delay
      await new Promise(res => setTimeout(res, 1500));
      return NextResponse.json({
        data: {
          subject: 'Mock: Operating Systems',
          date: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
          time: '10:00',
          venue: 'Room 404',
          semester: '6th Sem',
          department: 'Computer Science'
        }
      });
    }

    const payload = {
      contents: [
        {
          parts: [
            {
              inlineData: {
                mimeType,
                data: base64Data
              }
            },
            {
              text: `Extract the following exam details from this timetable/document. 
              Respond ONLY with a valid JSON object matching exactly this schema:
              {
                "subject": "string",
                "date": "YYYY-MM-DD",
                "time": "HH:MM (24-hour)",
                "venue": "string or empty",
                "semester": "string or empty",
                "department": "string or empty"
              }
              If any field is missing, return an empty string for it.`
            }
          ]
        }
      ]
    };

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Gemini API Error:', errText);
      throw new Error(`Gemini API returned status ${response.status}`);
    }

    const json = await response.json();
    const textResp = json.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    // Parse the JSON from the markdown block or raw text
    const jsonMatch = textResp.match(/```json\n([\s\S]*?)\n```/);
    const parsedText = jsonMatch ? jsonMatch[1] : textResp;
    
    let extractedData;
    try {
      extractedData = JSON.parse(parsedText);
    } catch (e) {
      console.error('Failed to parse Gemini output as JSON:', parsedText);
      throw new Error('Failed to parse AI output');
    }

    return NextResponse.json({ data: extractedData });
  } catch (error: any) {
    console.error('OCR Extraction Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to process file' }, { status: 500 });
  }
}
