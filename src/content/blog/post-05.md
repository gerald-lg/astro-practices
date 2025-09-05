---
title: "Entendiendo AbortController en JavaScript"
pubDate: 2025-01-10
tags: ["buenas-practicas", "js", "desarrollo"]
description: "Aprende cómo usar AbortController en JavaScript para cancelar solicitudes y mejorar el rendimiento de tus apps web."
---

# Entendiendo AbortController en JavaScript

`AbortController` es una API integrada en JavaScript que permite **cancelar operaciones asíncronas**, como solicitudes de red, cuando ya no son necesarias. Esto evita trabajo innecesario, mejora el rendimiento y hace tu aplicación más ágil.

## ¿Por qué usar AbortController?

Sin `AbortController`, una petición vieja puede completarse y sobrescribir datos nuevos.  
Ejemplo clásico: un usuario escribe rápido en un buscador y dispara varias solicitudes seguidas. Queremos cancelar las anteriores y quedarnos solo con la última.

## Ejemplo básico con Fetch

```js
const controller = new AbortController();
const signal = controller.signal;

try {
  const res = await fetch("https://api.example.com/data", { signal });
  const data = await res.json();
  console.log(data);
} catch (error) {
  if (error.name === "AbortError") {
    console.log("Solicitud abortada");
  } else {
    console.error("Error en la solicitud:", error);
  }
}

// Cancelar manualmente:
controller.abort();

```
## Casos de uso

- Cancelar una solicitud `fetch` cuando un componente se desmonta en React.
- Detener una búsqueda anterior si el usuario escribe una nueva consulta.
- Evitar fugas de memoria en aplicaciones con muchas peticiones concurrentes.
- Cancelar tareas largas si ya no son relevantes (por ejemplo, polling o cronjobs manuales).

## Conclusión

AbortController es una herramienta sencilla pero poderosa para gestionar y cancelar operaciones asíncronas en JavaScript. Usarla en tus proyectos hará tus aplicaciones más eficientes, estables y con mejor experiencia de usuario.
