# Through My Eyes

Web de fotografía de familias, bebés y bodas. React + Vite; la página se prerenderiza a HTML estático al compilar.

```bash
npm install
npm run dev      # desarrollo
npm run build    # genera dist/ (HTML estático)
```

- Textos: `src/components/*.jsx`
- Fotos: `public/photos/` (WebP a 800, 1200 y 1600 px)
- Colores y fuentes: el bloque `:root` de `index.html`
- Sistema de diseño (taste-skill): `public/assets/`

## Publicar en GitHub Pages

Cada push a `master` publica la web con `.github/workflows/deploy.yml`.
Una sola vez: en GitHub, Settings → Pages → Source: **GitHub Actions**.
