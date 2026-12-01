# Sprints y retrospectivas (pruebas)

## Sprint A — Construccion + smoke
Objetivo: flujos criticos y smoke E2E.
Hecho: auth, publicar, catalogo, ofertas, admin, smoke Playwright.
Retrospectiva: sin BD de prueba se arriesgan datos reales.
Accion: Docker automarket_test + test:integration.

## Sprint B — Pruebas formales T6
Objetivo: plan, matriz 20+, unitarias, Postman, defectos.
Hecho: plan, matriz, Postman, 2 ciclos detectar-corregir-verificar.
Retrospectiva: casos negativos (auth, Zod, admin) hallaron mas bugs.
Accion: priorizar negativos y commits fix con referencia DEF/TC.
