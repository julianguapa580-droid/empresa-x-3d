# Empresa X Viajes — Agencia de Viajes 3D

Sitio web profesional para agencia de viajes con un **globo terráqueo 3D interactivo** creado con **Three.js**, HTML5, CSS y JavaScript moderno.

## Cómo verlo

1. Sirve la carpeta con un servidor local (necesario para cargar módulos ES y Three.js):

```bash
# Con Python
python3 -m http.server 8080

# Con Node (si tienes npx)
npx serve .
```

Luego visita: http://localhost:8080

## Características

- **Globo terráqueo 3D interactivo**: continentes estilizados, atmósfera Fresnel, rutas aéreas curvas con pulsos animados, pines de destinos y giro interactivo con enfoque automático.
- **Buscador rápido de viaje**: permite iniciar una cotización prellenada por destino, fecha, viajeros y estilo.
- **Catálogo filtrable de destinos**: Cusco & Machu Picchu, Patagonia, París, Santorini, Kioto y Maldivas con fotografías de alta resolución.
- **Modal de itinerario detallado**: vista día por día, inclusiones y botón directo para cotizar.
- **Secciones editoriales**: indicadores de confianza, servicios, proceso en 3 pasos, carrusel de testimonios y formulario de cotización con validación en línea.
- **Diseño responsive**: adaptado a escritorio, tablet y móvil.

## Estructura

- `index.html`: estructura semántica y contenido en español
- `styles.css`: sistema de diseño editorial (azul marino, marfil, arena, verde petróleo y dorado champagne)
- `main.js`: escena Three.js del globo 3D y lógica interactiva (filtros, modales, testimonios y formularios)
- `assets/`: fotografías editoriales optimizadas de cada destino
