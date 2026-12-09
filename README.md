# CuadraIA

Punto de venta y copiloto financiero activado por voz para microemprendedores.
App móvil con Expo (SDK 58) + React Native + TypeScript.

## Arrancar el proyecto

```bash
git clone https://github.com/Joseph14273/CuadraIA.git
cd CuadraIA
npm install
cp .env.example .env   # en Windows: copy .env.example .env
npm run dev
```

Escanea el QR con Expo Go (SDK 58) o abre un emulador desde la terminal de Expo.

Para instalar nuevas librerías usa siempre `npx expo install <paquete>`, así se instala la versión compatible con el SDK.

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Levanta el servidor de desarrollo (`expo start`) |
| `npm run android` / `npm run ios` / `npm run web` | Abre directo en esa plataforma |
| `npm run lint` | Lint con `expo lint` |
| `npm run typecheck` | Revisión de tipos con `tsc --noEmit` |

## Arquitectura (horizontal slicing)

```text
src/
├── app/          # Solo rutas (expo-router). Sin lógica de negocio.
├── features/     # Un dominio por carpeta, siempre con las mismas capas:
│   └── <feature>/
│       ├── schemas/     # zod: forma de los datos + tipos inferidos
│       ├── services/    # acceso a Supabase (validan con los schemas)
│       ├── components/  # UI propia del dominio
│       └── hooks/       # estado y lógica de UI del dominio
└── shared/       # Lo que usan varios features
    ├── lib/         # clientes (supabase.ts)
    ├── components/  # UI genérica
    └── types/       # re-exporta los tipos principales
```

Features actuales: `caja`, `inventario`, `fiados`, `voz-mostrador`.

Reglas:
- `src/app/` importa de `features/` y `shared/`, nunca al revés.
- Entre features solo se importan `services/` y `schemas/` (su API pública); nunca `components/` ni `hooks/` de otro feature. Lo común va en `shared/`.
- Usa el alias `@/` (apunta a `src/`): `import { supabase } from "@/shared/lib/supabase"`.

## Supabase

El cliente está en `src/shared/lib/supabase.ts`, guarda la sesión en AsyncStorage y lee
`EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY` desde `.env`.
Los services esperan las tablas `movimientos`, `productos` y `fiados` con columnas en
snake_case iguales a los campos de cada schema.
