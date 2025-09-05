import type { APIRoute } from "astro";

export const prerender = false;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const GET: APIRoute = async () => {

  const jitter = Math.floor(Math.random() * 4000);
  await sleep(jitter);

  return new Response(
    JSON.stringify({ time: Date.now() }),
    { headers: { "Content-Type": "application/json" } }
  );
};
