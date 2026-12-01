# Reporte de defectos T6

## DEF-01 Validacion rechazo anuncio
Severidad: Alta
Detectado: TC19
Descripcion: rechazo sin nota minima o error poco claro.
Correccion: commit fix exigir motivo (DEF-01, TC19)
Verificacion: TC19 OK

Ciclo 1: detectar TC19 FALLO -> fix -> TC19 OK

## DEF-02 Publicar sin sesion
Severidad: Media
Detectado: TC09/TC24 e2e
Descripcion: no redirigia a login al publicar sin auth.
Correccion: commit fix gate /publicar (DEF-02, TC24)
Verificacion: e2e publicar-sin-sesion OK

Ciclo 2: detectar E2E FALLO -> fix -> E2E OK
