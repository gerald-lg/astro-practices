import type { APIRoute } from "astro";

export const prerender = false;

const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

export const GET: APIRoute = async ({ request }) => {
  let limitPokemons = 5;

  const { searchParams } = new URL(request.url);
  const limit = searchParams.get("limit");

  if (limit && !isNaN(Number(limit))) {
    limitPokemons = Number(limit);
  }

  const res = await fetch(`${BASE_URL}?limit=${limitPokemons}`);

  if (!res.ok) {
    return new Response(
      JSON.stringify({
        data: [],
        message: "Ha ocurrido un error al consultar los pokemons",
      }),
      {
        status: 422,
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  const pokemons = await res.json();

  return new Response(
    JSON.stringify({
      data: pokemons,
      message: "Listado obtenido",
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
};
