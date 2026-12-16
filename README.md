# Empresa X — Sitio Web 3D

Sitio web inmersivo en 3D creado con **Three.js**, HTML, CSS y JavaScript moderno.

## Cómo verlo

1. Abre el archivo `index.html` en un navegador moderno (Chrome, Firefox, Edge, Safari).
2. O sirve la carpeta con un servidor local:

```bash
# Con Python
python -m http.server 8080

# Con Node (si tienes npx)
npx serve .
```

Luego visita: http://localhost:8080

## Características

- Escena 3D interactiva con logo “X” flotante, partículas y esferas orbitales
- Controles: arrastra para rotar, scroll para zoom
- Diseño responsive (móvil + escritorio)
- Secciones: Inicio, Servicios, Proyectos y Contacto
- Animaciones de entrada al hacer scroll
- Modal de contacto

## Personalización

- Colores: edita las variables CSS en `styles.css` (`--accent`, `--accent-2`, etc.)
- Contenido: cambia textos en `index.html`
- Escena 3D: modifica `main.js` (partículas, luces, logo)

---

Hecho con ❤️ para Empresa X
