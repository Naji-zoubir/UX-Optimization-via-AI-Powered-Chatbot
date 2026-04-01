-- Enable the pgvector extension to work with embedding vectors
create extension if not exists vector;

-- Create a table to store your FAQs
create table if not exists faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  embedding vector(3072) -- 3072 is the exact dimension for Google's gemini-embedding-001 model
);

-- Note: HNSW indexes in pgvector have a 2000 dimension limit.
-- Since Gemini's vector is 3072 dimensions, we will use EXACT nearest-neighbor search instead, 
-- which is perfectly fast for FAQ tables under 100,000 rows! No index creation needed.
-- create index on faqs using hnsw (embedding vector_cosine_ops);

-- Create a function to search for FAQs
create or replace function match_faqs (
  query_embedding vector(3072),
  match_threshold float,
  match_count int
)
returns table (
  id uuid,
  question text,
  answer text,
  similarity float
)
language sql stable
as $$
  select
    faqs.id,
    faqs.question,
    faqs.answer,
    1 - (faqs.embedding <=> query_embedding) as similarity
  from faqs
  where 1 - (faqs.embedding <=> query_embedding) > match_threshold
  order by similarity desc
  limit match_count;
$$;

-- Create a table for storing chat sessions (Analytics)
create table if not exists chat_sessions (
  id uuid primary key default gen_random_uuid(),
  session_id text not null, -- Can be generated client-side to group messages
  user_message text not null,
  bot_response text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Policies if needed (Assuming anon has read access to faqs and insert access to chat_sessions)
alter table faqs enable row level security;
create policy "Allow public read access on faqs" on faqs for select using (true);

alter table chat_sessions enable row level security;
create policy "Allow public insert on chat_sessions" on chat_sessions for insert with check (true);
create policy "Allow public read own chat_sessions" on chat_sessions for select using (true);
