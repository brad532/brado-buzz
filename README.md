# BRADO BUZZ

The Stories. The People. The Buzz.

A Kenya-first digital publication covering entertainment, news, lifestyle, interviews, videos and sports across Kenya, East Africa and Africa.

Powered by Brado Focus Studio.

## Stack
- Next.js 15, React 19, TypeScript
- Supabase (database and authentication)
- Vercel deployment

## Local setup
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add your Supabase URL and anon key.
4. Run the SQL in `supabase/schema.sql` in the Supabase SQL Editor.
5. Run `npm run dev` and open http://localhost:3000.

## Deploy
Import this repository into Vercel, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`, then deploy.

## Editorial dashboard
Visit `/admin`. Create an account in Supabase Auth, then sign in. Article creation is protected by the Supabase row-level security policies in the schema.

## Brand
BRADO BUZZ — The Stories. The People. The Buzz.
Powered by Brado Focus Studio.
