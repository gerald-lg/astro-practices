---
title: "Introducción a TypeScript para Principiantes"
pubDate: 2025-02-15
tags: ['typescript', 'js', 'programación']
---

## ¿Qué es TypeScript?

TypeScript es un superset de JavaScript que añade tipado estático opcional al lenguaje. Esto significa que puedes detectar errores en tiempo de desarrollo, antes de ejecutar tu código.

## ¿Por qué usar TypeScript?

- **Detección temprana de errores:** El tipado ayuda a encontrar errores antes de que el código se ejecute.
- **Mejor autocompletado:** Los editores pueden sugerir métodos y propiedades gracias a los tipos.
- **Código más mantenible:** Facilita la colaboración y el crecimiento de proyectos grandes.

## Instalación

Puedes instalar TypeScript globalmente usando npm:

```bash
npm install -g typescript
```

## Tu primer archivo TypeScript

Crea un archivo llamado `hola.ts`:

```typescript
function saludar(nombre: string) {
  console.log(`Hola, ${nombre}!`);
}

saludar("Mundo");
```

Para compilarlo a JavaScript, ejecuta:

```bash
tsc hola.ts
```

Esto generará un archivo `hola.js` que puedes ejecutar con Node.js.

## Recursos recomendados

- [Documentación oficial de TypeScript](https://www.typescriptlang.org/docs/)
- [Playground interactivo](https://www.typescriptlang.org/play)

¡Explora TypeScript y lleva tus proyectos JavaScript al siguiente nivel!