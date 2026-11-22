# Marcos Heredia Cerro · Portfolio / CV

Página web personal para el trabajo teórico de **Comercio Electrónico** (Grado en Ingeniería Informática, ESI · UCLM).

## Estructura
```
index.html        página única
data.js           TODO el contenido (textos, trayectoria, proyectos, skills...)
css/styles.css    estilos (paleta y tipografías en :root)
js/main.js        render desde data.js + animaciones
assets/img/       imágenes optimizadas (webp)
assets/originals/ fotos originales (ignoradas por git)
```

## Tecnologías
HTML, CSS y JavaScript sin build · Inter Tight + Instrument Serif · [GSAP](https://gsap.com/) + ScrollTrigger · [Lenis](https://lenis.darkroom.engineering/) (scroll suave) · fotos recortadas con `rembg`.

## Editar contenido
Abre `data.js`. Todo lo marcado con `// TODO` está pendiente de revisar.

## Ver en local
```
python -m http.server 8000
```
y abre http://localhost:8000

## Desplegar
Repo `mi-cv` (privado de momento). Para publicarlo: hazlo público → Settings → Pages → rama `main`, carpeta raíz. Quedará en https://marcosshc.github.io/mi-cv/

## Bitácora
| Fase | Contenido | Estado |
|---|---|---|
| 1 | Hero: foto frontal, nombre gigante, escáner y lente "modo androide", parallax | ✅ |
| 1b | Nueva identidad (turquesa #00F0C0, Inter Tight + Instrument Serif), androide v2 con malla 3D, sección "Mensaje" con firma neón y lema | ✅ |
| 2 | Cinemáticas de trayectoria (pinned + ScrollTrigger) | ⏳ |
| 3 | Hall of Fame de proyectos + stats animados | ⏳ |
| 4 | CV clásico + contacto + PDF | ⏳ |
| 5 | Pulido, responsive, accesibilidad, OG image | ⏳ |
