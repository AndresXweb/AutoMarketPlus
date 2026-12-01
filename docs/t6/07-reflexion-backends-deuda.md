# Reflexion backends y deuda tecnica

| Backend | Enfoque | Fortaleza | Limitacion |
|---------|---------|-----------|------------|
| 1 | CRUD intro | Rapido aprender | Poca validacion |
| 2 | API rutas | Mejor estructura | Pocos tests |
| 3 | Auth roles | Seguridad basica | Deploy fragil |
| 4 AutoMarketPlus | Zod + Better Auth + Postgres + admin | Reglas de negocio y 3 niveles de prueba | Curva TanStack; imagenes en BD |

Deuda priorizada:
1. Alta - cobertura unitaria nucleo >= 50%
2. Alta - imagenes fuera de data-URL
3. Media - OpenAPI formal
4. Media - logs estructurados
5. Baja - mas logica UI testeable
