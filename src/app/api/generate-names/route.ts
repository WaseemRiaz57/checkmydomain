import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { businessDescription, industry, vibe } = await req.json();

    if (!businessDescription) {
      return NextResponse.json(
        { error: "Business description is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.AI_API_KEY;
    const apiUrl = process.env.AI_API_URL;

    if (!apiKey || !apiUrl) {
      console.error("Missing AI_API_KEY or AI_API_URL");
      return NextResponse.json(
        { error: "AI service is not configured" },
        { status: 500 }
      );
    }

    // System role AI ki shakhsiyat aur rules define karta hai
    const systemInstruction = `You are an expert branding agency with 20 years of experience.
    You MUST respond with a valid JSON object. The object must contain a single key called "names" which holds an array of exactly 12 objects. 
    Format:
    {
      "names": [
        {"name": "BrandName", "tagline": "Short tagline", "explanation": "Why it works"}
      ]
    }
    Do NOT include any markdown, explanation, or backticks outside the JSON.`;

    // User role mein sirf user ka data jata hai
    const userPrompt = `Generate exactly 12 unique, creative, and memorable brand name ideas for:
    Description: ${businessDescription}
    Industry: ${industry || "General"}
    Brand Vibe: ${vibe || "Modern"}`;

    // Groq API Fetch Call
    const response = await fetch(apiUrl, {
      method: "POST",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`, 
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemInstruction },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.9,
        max_tokens: 1500, // Zaroori: Taake response adha cut na ho aur JSON pura mile
        response_format: { type: "json_object" }, 
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("Groq API error:", response.status, errorBody);
      return NextResponse.json(
        { error: "AI generation failed." },
        { status: 500 }
      );
    }

    const data = await response.json();
    
    // Safe extraction: Agar choices na bhi ho toh crash nahi hoga
    const content = data?.choices?.[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "AI returned an empty response." },
        { status: 500 }
      );
    }

    let parsedData;
    try {
      parsedData = JSON.parse(content);
    } catch {
      console.error("Failed to parse JSON:", content);
      return NextResponse.json(
        { error: "Invalid AI response format." },
        { status: 500 }
      );
    }

    const resultsArray = parsedData.names || [];

    if (!Array.isArray(resultsArray) || resultsArray.length === 0) {
      return NextResponse.json(
        { error: "AI returned empty results." },
        { status: 500 }
      );
    }

    return NextResponse.json({ results: resultsArray });
    
  } catch (error) {
    console.error("Generate names error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
