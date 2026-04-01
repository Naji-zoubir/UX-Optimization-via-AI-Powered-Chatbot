import { supabase } from '../../../lib/supabase';

export const maxDuration = 30;

export async function POST(req) {
  try {
    const { messages } = await req.json();

    if (!messages || messages.length === 0) {
      return new Response(JSON.stringify({ error: "No messages provided" }), { status: 400 });
    }

    const API_KEY = process.env.GEMINI_API_KEY;
    if (!API_KEY) {
      throw new Error("GEMINI_API_KEY is not configured");
    }

    // Fetch FAQs to build context
    let context = "";
    try {
      const { data: faqs, error } = await supabase
        .from('faqs')
        .select('question, answer')
        .limit(10);

      if (!error && faqs && faqs.length > 0) {
        context = "Here are some verified FAQs from the knowledge base:\n" +
          faqs.map(f => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n");
      }
    } catch (e) {
      console.warn("Could not fetch context:", e.message);
    }

    const systemInstruction = `You are an intelligent, friendly virtual assistant for UX Optimize.
Your goal is to provide instant, helpful answers to user questions.
${context ? `\nKnowledge Base:\n${context}` : ''}
If you cannot answer from the knowledge base, politely say you can connect them with a human agent.`;

    // Build Gemini-native contents array (user/model roles only)
    const contents = messages
      .filter(m => m.role === 'user' || m.role === 'assistant')
      .map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

    // Call Gemini REST API directly — gemini-2.5-flash confirmed working on this key
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemInstruction }]
          },
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024,
          }
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      const errMsg = result?.error?.message || 'Unknown Gemini API error';
      console.error("Gemini error:", errMsg);
      throw new Error(errMsg);
    }

    const text = result?.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I couldn't generate a response. Please try again.";

    return new Response(JSON.stringify({ text }), {
      headers: { "Content-Type": "application/json" }
    });

  } catch (error) {
    console.error("Chat API Error:", error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
