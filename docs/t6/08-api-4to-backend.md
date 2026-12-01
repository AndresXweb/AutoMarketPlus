# API 4to backend AutoMarketPlus

Server functions en src/lib/market.ts + Better Auth.

| Funcion | Auth | Descripcion |
|---------|------|-------------|
| listVehicles / getVehicle | No | Catalogo y detalle |
| createVehicle | Si | Crear anuncio |
| listMyVehicles | Si | Mis anuncios |
| updateVehicleStatus | Si | activo/pausado/vendido |
| deleteMyVehicle | Si | Borrar |
| createOffer / listMyOffers | Si | Ofertas |
| respondOffer / counterOffer | Si | Responder |
| getMyProfile / updateMyProfile | Si | Perfil |
| submitVerification | Si | Cedula |
| submitContact | No | Contacto |
| adminListUsers / adminSetRole | Admin | Usuarios |
| adminListVehicles / adminSetVehicleStatus | Admin | Anuncios |
| adminListVerifications / adminReviewVerification | Admin | Verificaciones |

Validacion Zod + authMiddleware + requireAdmin segun caso.
Instalacion: cp .env.example .env
