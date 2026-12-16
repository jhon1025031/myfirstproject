# StreamFlix — React + Next.js SSR Netflix-Style Platform

A complete **React + Next.js (App Router SSR)** Netflix-style streaming catalog powered by **TMDB API** for thumbnails/metadata and **vidy.st** iframe embeds for movies & TV series playback, with a built-in `/admin` catalog manager.

## Features

- **Full SSR (Server-Side Rendering):** Home, Movies, TV Series, Search, and Watch pages render on the server with dynamic SEO metadata.
- **Exact Iframe Player Integration (`src/lib/embed.ts`):**
  - **Movies:** `https://www.vidy.st/movie/{tmdb_id}?color=DC2626`
  - **TV Series:** `https://www.vidy.st/tv/{tmdb_id}/{season}/{episode}?color=DC2626&nextEpisode=true&episodeSelector=true`
- **Dedicated Browsing Pages:** `/movies` and `/tv` with language filters (All, Hindi, English/Hollywood, Korean, Tamil, Telugu) and pagination.
- **Season & Episode Selector:** Live episode switching on TV series watch pages with TMDB episode stills & descriptions.
- **Manageable Admin Panel (`/admin`):** Update site name, Hero banner TMDB ID, Featured/Pinned items, Homepage Category Rows, and Blocked TMDB IDs without editing code.

## Quick Start

```bash
npm install
cp .env.example .env.local
# Add your TMDB_API_KEY and ADMIN_PASSWORD inside .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: StreamFlix Next.js SSR platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## Deploy to Vercel

1. Import your GitHub repository in Vercel.
2. Add Environment Variables: `TMDB_API_KEY`, `ADMIN_PASSWORD`, `NEXT_PUBLIC_EMBED_BASE_URL`.
3. Deploy. (Note: For persistent `/admin` edits on serverless platforms like Vercel where disk is read-only, point `src/lib/config.ts` to a Supabase table.)
