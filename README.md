# LogiTrack Express

Actividad 2 de Desarrollo de Interfaces, 2.º DAM. Interfaz de almacén con Ionic y Angular Standalone. El enunciado original está en `DI_Actividad2 (3).pdf`.

## Funciones

- Lista de paquetes con código `LTK-XXXX-ES`, prioridad, destino, peso y estado.
- Búsqueda por código y filtro por prioridad.
- Inspección y rechazo de paquetes en tránsito. El estado cambia de forma reactiva.
- Dashboard con mapa esquemático ficticio de Madrid, enlace a Google Maps y plazos de entrega simulados.
- Vista adaptable a móvil y medidas de accesibilidad descritas en `ACCESIBILIDAD.md`.

Los seis paquetes son datos de ejemplo en memoria. Al recargar la página vuelven a su estado inicial. No se guardan datos privados ni se usa un servidor.

## Tecnologías

Las versiones declaradas en `package.json` son Angular 20.3, Ionic 9.0.4, RxJS 7.8 y TypeScript 5.9. La app usa Signals y `computed`; RxJS aparece solo en la propuesta de análisis de IA.

## Ejecutar

Con Node.js compatible y acceso al registro npm:

```powershell
npm.cmd install
npm.cmd start
```

Abrir la dirección local que indique Angular CLI. Para compilar:

```powershell
npm.cmd run build
```

En PowerShell se usa `npm.cmd` porque `npm.ps1` está bloqueado por la política de ejecución de este equipo.

## Estructura

- `src/app/models/package.model.ts`: tipos y modelo.
- `src/app/services/package.service.ts`: datos y cambio de estado.
- `src/app/home/`: pantalla, búsqueda, filtro y lista.
- `src/app/package-card/`: tarjeta reutilizable con `@Input` y `@Output`.
- `IA_ANALISIS.md`: prompt, respuesta inicial de IA y refactorización.
- `ACCESIBILIDAD.md`: revisión WCAG y auditoría pendiente.
- `EXPLICACION_PRACTICA.md`: explicación del código, comandos y 20 preguntas.
- `RESUMEN_FINAL.md`: estado verificado y pendientes.
- `evidencias/`: salidas reales disponibles y estado de capturas.
- `src/assets/mapa-madrid.svg`, `src/assets/almacen-panoramico.png`, `src/assets/logo-logitrack.svg` y `src/assets/ORIGEN_IMAGENES.md`: imágenes locales y su procedencia.

## Despliegue preparado

`Dockerfile` y `nginx.conf` sirven la compilación web; `compose.yaml` añade un emulador local S3 independiente de la app. `.github/workflows/build.yml` compila en GitHub Actions y `vercel.json` indica la carpeta de salida web. La publicación en GitHub o Vercel no se ha realizado. El emulador AWS tampoco es necesario para ejecutar la interfaz, que usa datos locales.

## Estado de verificación

El proyecto dispone ahora de `node_modules` y `localhost:4200` respondió al comenzar el rediseño; en la última comprobación el servidor ya no estaba disponible. Tras la mejora visual se comprobaron por separado TypeScript, las plantillas Angular y los dos archivos SCSS. La compilación completa desde esta sesión devolvió `Access is denied` al resolver rutas del proyecto; no se ha atribuido ese error al código sin más pruebas. La auditoría inicial Lighthouse se intentó antes del rediseño y su resultado real está en `evidencias/lighthouse-inicial.txt`. La prueba visual y Lighthouse quedan a cargo del usuario.
