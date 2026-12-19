# Franco Sergio Pereyra · Portafolio

Portafolio estático bilingüe construido con React, TypeScript, Vite, Tailwind CSS y Motion.

## Desarrollo

Requiere Node.js 22.12 o posterior.

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

El contenido en español e inglés se edita en [es.json](src/i18n/es.json) y [en.json](src/i18n/en.json). Los datos compartidos, como enlaces y tecnologías, están en [domain.ts](src/domain.ts). Los CV descargables viven en [public/documents](public/documents).

## GitHub Pages

En **Settings → Pages → Build and deployment**, selecciona **GitHub Actions** como fuente. El workflow de despliegue ejecuta lint, TypeScript, Vitest y Playwright antes de publicar `dist/` desde `main`. La base de Vite es `/` porque este repositorio aloja un sitio personal.

Los proyectos enlazan a sus repositorios públicos. Las portadas con iconos de AlmeríaRuta, Daymark y OnlyTwo proceden de sus repositorios. El resto de portadas usa ilustraciones de las categorías. Las métricas se muestran cuando están documentadas en los CV.
