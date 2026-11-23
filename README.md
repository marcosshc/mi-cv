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

## Regenerar el PDF del CV
`cv.html` es la versión imprimible (lee `data.js`). Con la web servida en local:
```
pip install playwright && playwright install chromium
python tools/generar_cv_pdf.py
```
Genera `assets/cv-marcos-heredia.pdf` (una página A4).

## Ver en local
```
python tools/servidor.py
```
y abre http://localhost:8765 (sin caché: siempre ves lo último)

## Desplegar
Repo `mi-cv` (privado de momento). Para publicarlo: hazlo público → Settings → Pages → rama `main`, carpeta raíz. Quedará en https://marcosshc.github.io/mi-cv/

## Bitácora
| Fase | Contenido | Estado |
|---|---|---|
| 1 | Hero: foto frontal, nombre gigante, escáner y lente "modo androide", parallax | ✅ |
| 1b | Nueva identidad (turquesa #00F0C0, Inter Tight + Instrument Serif), androide v2 con malla 3D, sección "Mensaje" con firma neón y lema | ✅ |
| 2 | Trayectoria: película horizontal fijada con 6 capítulos, terminal que se escribe sola y línea de tiempo | ✅ |
| 3 | Hall of Fame (tarjetas con duotono → color e inclinación 3D) + contadores | ✅ |
| 4 | CV clásico (formación, experiencia, skills por niveles, soft skills, idiomas MCER), contacto, menú móvil, pie y PDF A4 | ✅ |
| 4b | Fichas de proyecto a pantalla completa (galería, ficha técnica, reto, mi parte, funcionalidades), #proyecto/slug | ✅ |
| 5 | Pulido, OG image, publicar | ⏳ |
