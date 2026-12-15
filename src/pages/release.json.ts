import type { APIRoute } from 'astro';

export const GET: APIRoute = () => new Response(JSON.stringify({ sha: process.env.WINET_RELEASE_SHA ?? null }), {
  headers: { 'Content-Type': 'application/json' },
});
