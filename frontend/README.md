# UX Optimization via AI-Powered Chatbot

This project is a modern, high-performance web application built with **Next.js (App Router)** and **Supabase (pgvector)**. Our primary objective is to dramatically optimize User Experience (UX) by providing an intelligent virtual assistant that automates Frequently Asked Questions (FAQs).

## 🌟 Key Features

- **Instant Resolutions:** Eliminates helpdesk wait times by answering user questions directly in natural language.
- **Smart Knowledge Base Search:** Utilizes `pgvector` stored within Supabase to perform rapid and highly accurate semantic searches against existing FAQ embeddings.
- **Micro-Animations & Premium UI:** Styled completely with Vanilla CSS (`CSS Modules`), avoiding utility clutter and utilizing modern design paradigms like glassmorphism and subtle glowing radiants.
- **Edge-Ready AI:** Uses the Vercel AI SDK to stream OpenAI responses directly to the client, providing a fluid chat experience.

## 🚀 Getting Started

### 1. Database Setup

You will need a Supabase project. In your project's SQL Editor, execute the contents of the `supabase_setup.sql` file located in the root of the parent directory. This will:
1. Enable the `vector` extension.
2. Create the `faqs` table to store questions and their vector embeddings.
3. Establish a similarity search RPC function called `match_faqs`.

### 2. Environment Variables

Create or update the `.env.local` file in the root of the `frontend` directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
OPENAI_API_KEY=your_openai_api_key
```

### 3. Run the Development Server

First, install the dependencies if you haven't already:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result and test the Chatbot widget located in the bottom right corner of the screen.

## 🧠 Managing the AI Memory (Vector Pipelines)

Currently, the assistant reads from the `faqs` table. When adding new entries, you must generate a `1536`-dimensional vector from the OpenAI `text-embedding-3-small` (or `text-embedding-ada-002`) model and insert it into the `embedding` column so it can be retrieved effectively during vector queries.
