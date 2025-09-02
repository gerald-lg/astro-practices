import type { APIRoute } from "astro";

export const prerender = false;

export const GET : APIRoute = () => {
  return new Response(JSON.stringify({ time: Date.now() }), {
    headers: { "Content-Type": "application/json" }
  })
}