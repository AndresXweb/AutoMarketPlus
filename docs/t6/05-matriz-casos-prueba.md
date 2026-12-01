# Matriz de casos de prueba (>=20)

| ID | Modulo | Tipo | Titulo | Esperado | Estado |
|----|--------|------|--------|----------|--------|
| TC01 | Auth | + | Login valido | Sesion activa | PEND |
| TC02 | Auth | - | Login pass incorrecta | Error sin sesion | PEND |
| TC03 | Auth | - | Login email vacio | Error validacion | PEND |
| TC04 | Auth | + | Registro nuevo | Usuario creado | PEND |
| TC05 | Auth | - | Email duplicado | Error | PEND |
| TC06 | Vehiculos | + | Listar activos | Solo activos | PEND |
| TC07 | Vehiculos | + | Crear autenticado | Creado | PEND |
| TC08 | Vehiculos | - | Crear sin titulo | Error Zod | PEND |
| TC09 | Vehiculos | - | Crear sin sesion | Redirect login | PEND |
| TC10 | Vehiculos | + | Pausar propio | status pausado | PEND |
| TC11 | Vehiculos | - | Pausar ajeno | Error | PEND |
| TC12 | Ofertas | + | Oferta valida | pendiente | PEND |
| TC13 | Ofertas | - | Oferta > precio | Error | PEND |
| TC14 | Ofertas | - | Oferta propia | Error | PEND |
| TC15 | Ofertas | + | Aceptar oferta | aceptada | PEND |
| TC16 | Admin | + | Listar usuarios | Lista | PEND |
| TC17 | Admin | - | Cliente en admin | Bloqueo | PEND |
| TC18 | Admin | + | Rechazar con nota | rechazado | PEND |
| TC19 | Admin | - | Rechazar sin nota | Error | PEND |
| TC20 | Contacto | + | Contacto valido | ok | PEND |
| TC21 | Contacto | - | Email invalido | Error | PEND |
| TC22 | Perfil | + | Actualizar perfil | ok | PEND |
| TC23 | E2E | + | Smoke home | UI carga | PEND |
| TC24 | E2E | - | Publicar sin sesion | Redirect login | PEND |

Automatizados: TC09/TC24 e2e publicar-sin-sesion; TC23 smoke; TC02 login-error; TC06 catalogo; TC20 contacto.
