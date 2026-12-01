# Plan de pruebas T6

## Alcance
Incluye: auth, vehiculos, ofertas, perfil, verificacion, contacto, admin.
Excluye: pagos, app movil, IoT.

## Niveles
- Unitario: Vitest / node:test
- Integracion BD: Docker puerto 5433, BD automarket_test
- API humo: Postman
- E2E: Playwright en e2e/

## Ambiente de prueba
DATABASE_URL=postgresql://automarket:automarket@localhost:5433/automarket_test
App: http://localhost:8080
No usar produccion para la suite automatizada.

## Comandos
npm test
npx vitest run --coverage
docker compose up -d --wait
export DATABASE_URL=postgresql://automarket:automarket@localhost:5433/automarket_test
npm run db:migrate && npm run test:integration
cd e2e && pnpm test
