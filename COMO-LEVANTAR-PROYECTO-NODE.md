# Setup de un proyecto Node + Express + TypeScript con pnpm

Guía paso a paso para levantar un proyecto base de Express con TypeScript usando pnpm y **las últimas versiones** (TypeScript 7, Express 5, Node 22+).

## 1. Crear el proyecto

```bash
mkdir mi-api && cd mi-api
pnpm init
```

## 2. Instalar Express

```bash
pnpm add express
```

## 3. Instalar dependencias de desarrollo

```bash
pnpm add -D typescript @types/node @types/express tsx
```

- **`typescript`** → instala TS 7 (la versión estable actual, compilador reescrito en Go). Lo usamos para chequear tipos y compilar el build.
- **`tsx`** → corre los `.ts` directo en desarrollo, con recarga automática. Usa esbuild por debajo, no la API interna de TypeScript, así que funciona sin problemas con TS 7.

> Si pnpm muestra un aviso tipo `Ignored build scripts: esbuild`, corré `pnpm approve-builds` y aprobá `esbuild`. pnpm 10 bloquea los scripts de instalación por defecto como medida de seguridad.

## 4. Generar `tsconfig.json`

```bash
pnpm exec tsc --init
```

> Usar `pnpm exec`, **no** `pnpm dlx`. `pnpm dlx tsc` descarga un paquete distinto llamado `tsc` desde el registro de npm, que no es el compilador real de TypeScript.

## 5. Editar `tsconfig.json`

Reemplazar el contenido por:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "nodenext",
    "verbatimModuleSyntax": false,
    "outDir": "dist",
    "rootDir": "src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

- **`module: nodenext`** → TypeScript sigue las reglas reales de Node. Como el `package.json` **no** tiene `"type": "module"`, los archivos se tratan como CommonJS y los `import` se compilan a `require`. (Reemplaza a la vieja combinación `"module": "commonjs"` + `"moduleResolution": "node"`, que ya no existe en TS 7.)
- **`verbatimModuleSyntax: false`** → permite escribir `import`/`export` en archivos que terminan siendo CommonJS.

## 6. Confirmar que `package.json` NO tenga `"type": "module"`

Este proyecto usa CommonJS de punta a punta, así que esa línea no debe estar en el `package.json`.

## 7. Crear `src/main.ts`

```typescript
import express from 'express';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hola mundo');
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server corriendo en http://localhost:${PORT}`);
});
```

## 8. Agregar scripts en `package.json`

```json
{
  "scripts": {
    "dev": "tsx watch src/main.ts",
    "typecheck": "tsc --noEmit",
    "build": "tsc",
    "start": "node dist/main.js"
  }
}
```

| Script | Para qué |
|---|---|
| `dev` | Corre el server y lo reinicia al guardar. |
| `typecheck` | Chequea tipos. **`tsx` no chequea tipos**, solo los saca y ejecuta: los errores de tipo se ven en el editor o con este script. |
| `build` | Compila `src/` → `dist/` para producción. |
| `start` | Corre el build compilado. |

## 9. Crear `.gitignore`

```
node_modules/
dist/
.env
```

## 10. Levantar el proyecto

```bash
pnpm dev
```

Si todo salió bien, deberías ver en consola:

```
Server corriendo en http://localhost:3000
```

---

## Errores comunes y por qué pasan

| Error | Causa | Solución |
|---|---|---|
| `This is not the tsc command you are looking for` | `pnpm dlx tsc` descarga un paquete llamado `tsc` que no es el compilador de TypeScript | Usar `pnpm exec tsc --init` en vez de `pnpm dlx tsc --init` |
| `Cannot read properties of undefined (reading 'fileExists')` | Se está usando `ts-node` / `ts-node-dev` con TS 7, que no trae API programática | Usar `tsx` (esta guía) o `tsc -w` + `node --watch` |
| `Must use import to load ES Module` | Choque entre `"type": "module"` en `package.json` y la config que espera CommonJS | Sacar `"type": "module"` del `package.json` (o migrar todo a ESM) |
| `ECMAScript imports and exports cannot be written in a CommonJS file under 'verbatimModuleSyntax'` | `verbatimModuleSyntax: true` exige que la sintaxis de módulos coincida exactamente con el tipo real de módulo del archivo | Poner `verbatimModuleSyntax: false` en `tsconfig.json` |
| `Option 'moduleResolution=node10' has been removed` (o similar) | tsconfig viejo con `"moduleResolution": "node"` | Usar `"module": "nodenext"` sin `moduleResolution` |
| Aviso `Ignored build scripts: esbuild` | pnpm 10 bloquea scripts de instalación por defecto | `pnpm approve-builds` y aprobar `esbuild` |

## ¿Por qué `tsx` y no `ts-node-dev`?

TypeScript 7 (estable desde julio de 2026) es una reescritura del compilador en **Go**, unas 10 veces más rápida. El CLI `tsc` funciona igual que siempre, pero **la versión 7.0 no trae API programática**: se espera una nueva (y distinta) a partir de la 7.1.

Por eso:
- `tsc` como CLI funciona perfecto con TS 7.
- `ts-node` / `ts-node-dev` se rompen, porque importan TypeScript como librería y usan su API interna. Además, `ts-node-dev` hace años que no se actualiza.
- `tsx` no depende de esa API (usa esbuild), así que no le afecta.

**Lección:** que una versión sea estable no significa que todo el ecosistema que depende de ella esté listo. Cuando una herramienta se engancha a las APIs internas de otra, cualquier cambio grande puede romperla. Conviene elegir herramientas que dependan de interfaces estables (como el CLI) o fijar versiones conocidas, sobre todo en un entorno de clase donde todos tienen que tener el mismo comportamiento.

### Si necesitás sí o sí `ts-node`

Instalá TypeScript 6 (la última versión hecha en JS, con API completa) con el alias que recomienda el equipo de TypeScript:

```bash
pnpm add -D typescript@npm:@typescript/typescript6
```

## Alternativa sin dependencias extra: `tsc -w` + `node --watch`

Si no querés instalar `tsx`, se puede usar solo lo nativo, en dos terminales:

```json
{
  "scripts": {
    "watch": "tsc -w --preserveWatchOutput",
    "dev": "node --watch dist/main.js"
  }
}
```

```bash
pnpm watch   # terminal 1: compila src/ → dist/ al guardar
pnpm dev     # terminal 2: reinicia el server cuando cambia dist/
```

Ventaja: chequea tipos en cada guardado. Desventaja: dos procesos y un paso de compilación en el medio.