# Arquitectura AutoMarketPlus (T6)

## Diagrama

Navegador React/Tailwind
  -> TanStack Router/Query
  -> TanStack Start + Vite + Nitro
  -> createServerFn + Better Auth + Zod
  -> PostgreSQL/Neon
     (user, account, session, profiles, vehicles, offers, deals, contacts)

## Capas
1. UI React
2. Server functions (src/lib/market.ts)
3. Auth Better Auth
4. Datos pg + migrations/
5. Deploy Vercel + Neon

## 4to backend
Validacion Zod, reglas de ofertas, estados de anuncio, moderacion admin,
pruebas en 3 niveles con BD de test separada.
