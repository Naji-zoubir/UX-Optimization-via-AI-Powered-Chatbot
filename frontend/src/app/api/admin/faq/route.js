import { supabase } from '../../../../lib/supabase';
import { embed } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export async function POST(req) {
  try {
    const { question, answer } = await req.json();

    if (!question || !answer) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400 });
    }

    // Use native fetch to hit Gemini API directly to avoid Vercel SDK model-mapping bugs
    const API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    const model = 'gemini-embedding-001';
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:embedContent?key=${API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: `models/${model}`,
        content: {
          parts: [{ text: `Question: ${question}\nAnswer: ${answer}` }]
        }
      })
    });

    const embedResult = await response.json();
    if (!response.ok) {
      throw new Error(`Gemini API Error: ${embedResult.error?.message || 'Unknown error'}`);
    }

    const embedding = embedResult.embedding.values;

    // Insert into Supabase (Make sure your faqs table's embedding column is vector(768))
    const { data, error } = await supabase
      .from('faqs')
      .insert([
        { question, answer, embedding }
      ])
      .select();

    if (error) throw error;

    return new Response(JSON.stringify({ success: true, data }), { status: 200 });
  } catch (error) {
    console.error("Failed to add FAQ:", error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('faqs')
      .select('id, question, answer')
      .order('id', { ascending: false });

    if (error) throw error;
    return new Response(JSON.stringify({ faqs: data }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { id } = await req.json();
    const { error } = await supabase.from('faqs').delete().eq('id', id);
    if (error) throw error;
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
