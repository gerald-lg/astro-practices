---
title: "JavaScript Array Methods Cheat Sheet"
pubDate: 2025-09-02
tags: ["javascript", "arrays", "cheatsheet"]
---

## `.map()`
Transforma cada elemento del array y devuelve un nuevo array.

```js
const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);
// [2, 4, 6]

```

## `.flatMap()`
Primero mapea cada elemento y luego aplana el resultado en un nuevo array.

```js
const arr = [1, 2, 3];
const result = arr.flatMap(n => [n, n * 2]);
// [1, 2, 2, 4, 3, 6]
```

## `Set`
Estructura para almacenar valores únicos, sin duplicados.

```js
const nums = [1, 2, 2, 3];
const unique = [...new Set(nums)];
// [1, 2, 3]
```
## `.filter()`
Crea un nuevo array con los elementos que cumplen una condición.

```js
const nums = [1, 2, 3, 4];
const even = nums.filter(n => n % 2 === 0);
// [2, 4]
```

## `.reduce()`
Reduce el array a un solo valor aplicando una función acumuladora.

```js
const nums = [1, 2, 3, 4];
const sum = nums.reduce((acc, n) => acc + n, 0);
// 10
```

## `.forEach()`
Ejecuta una función para cada elemento del array (no devuelve nada).

```js
const nums = [1, 2, 3];
nums.forEach(n => console.log(n));
// 1
// 2
// 3
```

## `.find()`
Devuelve el primer elemento que cumple una condición.

```js
const nums = [1, 2, 3, 4];
const found = nums.find(n => n > 2);
// 3
```

## `.some()`
Devuelve `true` si al menos un elemento cumple una condición.

```js
const nums = [1, 2, 3];
const hasEven = nums.some(n => n % 2 === 0);
// true
```

## `.every()`
Devuelve `true` si todos los elementos cumplen una condición.

```js
const nums = [2, 4, 6];
const allEven = nums.every(n => n % 2 === 0);
// true
```

## `.includes()`
Verifica si el array contiene un elemento.

```js
const nums = [1, 2, 3];
const hasTwo = nums.includes(2);
// true
```

## `.findIndex()`
Devuelve el índice del primer elemento que cumple una condición.

```js
const nums = [1, 2, 3, 4];
const idx = nums.findIndex(n => n > 2);
// 2
```

## `.sort()`
Ordena los elementos del array (modifica el array original).

```js
const nums = [3, 1, 4, 2];
nums.sort((a, b) => a - b);
// [1, 2, 3, 4]
```

## `.slice()`
Devuelve una copia superficial de una parte del array.

```js
const nums = [1, 2, 3, 4];
const part = nums.slice(1, 3);
// [2, 3]
```

## `.splice()`
Agrega, elimina o reemplaza elementos en el array (modifica el array original).

```js
const nums = [1, 2, 3, 4];
nums.splice(1, 2);
// [2, 3] (elementos eliminados)
```

## `.concat()`
Combina dos o más arrays y devuelve uno nuevo.

```js
const a = [1, 2];
const b = [3, 4];
const combined = a.concat(b);
// [1, 2, 3, 4]
```

## `.join()`
Une todos los elementos en una cadena.

```js
const nums = [1, 2, 3];
const str = nums.join('-');
// "1-2-3"
```
