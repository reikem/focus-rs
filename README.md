# Ford Focus RS 2018 — Experiencia Web Interactiva

Sitio web editorial tipo *scrollytelling* dedicado al **Ford Focus RS 2018**, desarrollado con **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, **Lenis**, **HTML5 Canvas** y **Web Audio API**.

![Vista previa Ford Focus RS 2018](public/og-focus-rs.jpg)

---

## Características principales

- **Scrollytelling cinematográfico (`ScrollyStage`)**: escenario `sticky` con transiciones de escala, profundidad 3D (`rotateY`) y crossfade sincronizadas al progreso del scroll. Preparado para cargar una secuencia real de cuadros en `<canvas>` o un modelo `.glb`.
- **Modo oscuro / claro con iluminación del vehículo**: cambia entre estudio oscuro con faros LED encendidos y estudio arquitectónico diurno con luces apagadas.
- **5 colores oficiales de fábrica 2018**: *Nitrous Blue (`D1`)*, *Race Red Limited Edition (`PQ`)*, *Frozen White (`YZ`)*, *Stealth Gray (`G4`)* y *Shadow Black (`G1`)*. Cada selección actualiza las fotografías de estudio y el color de acento global.
- **Giro interactivo 360°**: rotación suave vinculada al scroll con perspectiva 3D y deslizador manual para alternar entre *3/4 frontal, perfil lateral, 3/4 trasera* y *detalle EcoBoost*.
- **Secuencia animada de derrape y conducción (`DriftMotionSection`)**: animación en tiempo real en **HTML5 Canvas** con humo de neumáticos, estelas de velocidad, cambio entre modo *Derrape* y *Conducción*, control de reproducción y telemetría dinámica (velocidad, ángulo y marcha). Incluye un espacio listo para enlazar un video `.mp4` propio.
- **Easter egg oculto**: al presionar el título **«Ford Focus RS»** en la portada se desbloquea el modo secreto *Launch Control & Legado RS* con barra de luces de cambio (shift-lights), sonido de sobrepresión *overboost* / válvula de alivio y datos históricos del modelo.
- **Ingeniería 2.3L EcoBoost**: cifras clave (*350 HP, 350 lb-ft, 0–100 km/h en 4.7 s, 266 km/h*) y arquitectura del turbo *twin-scroll*.
- **Aerodinámica con hotspots interactivos**: puntos numerados sobre la vista lateral para consultar el alerón RS, difusor, frenos Brembo de 4 pistones y llantas forjadas de 19".
- **Tracción AWD y Drift Mode**: selector entre *Normal, Sport, Track* y *Drift Mode* con diagrama SVG interactivo de reparto dinámico de par (RDU).
- **Interior Recaro**: vista editorial de los asientos deportivos, triple reloj auxiliar y transmisión manual de 6 marchas.
- **Sonido real sintetizado en vivo (Web Audio API)**: en la sección final puedes encender el motor **2.3L EcoBoost**, acelerar manteniendo pulsado, escuchar el silbido del turbo, el petardeo en retención y ajustar las RPM manualmente (`880–6,800 RPM`).
- **8 idiomas integrados**: español, inglés, italiano, alemán, japonés, chino, portugués e hindi desde el selector flotante.
- **Galería lightbox**: visor a pantalla completa con miniaturas y navegación por teclado (`←`, `→`, `Escape`).
- **Vista previa optimizada para compartir**: metadatos OpenGraph y Twitter Card con imagen `1200×630` JPG optimizada (`public/og-focus-rs.jpg`).

---

## Tecnologías utilizadas

- **Frontend**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Empaquetador**: [Vite 8](https://vite.dev/) (configurado con `base: './'` para despliegue en subrutas de GitHub Pages)
- **Estilos**: [Tailwind CSS v4](https://tailwindcss.com/) con `@custom-variant dark`
- **Animaciones**: [Framer Motion](https://www.framer.com/motion/)
- **Smooth Scroll**: [Lenis](https://lenis.darkroom.engineering/)
- **Gráficos dinámicos**: HTML5 Canvas 2D (partículas de humo y líneas de velocidad) + SVG interactivo
- **Audio**: Web Audio API nativa (síntesis en tiempo real sin dependencias externas)
- **Iconos**: [Lucide React](https://lucide.dev/)
- **Tipografías**: `Archivo`, `Plus Jakarta Sans`, `IBM Plex Mono`, `Noto Sans JP`, `Noto Sans SC` y `Noto Sans Devanagari`
- **CI/CD**: GitHub Actions (`.github/workflows/deploy.yml`)

---

## Estructura del proyecto

```text
├── .github/workflows/deploy.yml      # Despliegue automático a GitHub Pages
├── index.html                        # Metadatos OpenGraph/Twitter, JSON-LD y fuentes
├── package.json                      # Dependencias y scripts
├── vite.config.ts                    # Configuración de Vite (base: './')
├── public/
│   └── og-focus-rs.jpg               # Imagen de vista previa social (1200×630 JPG)
└── src/
    ├── main.tsx                      # Punto de entrada React
    ├── App.tsx                       # Estado global (tema, idioma, color, modales) y Lenis
    ├── index.css                     # Tokens Tailwind v4 y variables claro/oscuro
    ├── assets/images/                # Imágenes importadas como módulos ES para GitHub Pages
    ├── lib/motion.ts                 # Curvas físicas y springs compartidos
    ├── data/
    │   ├── focusRsData.ts            # Assets ES, 5 colores oficiales, hotspots, modos AWD
    │   ├── translations.ts           # Traducciones principales en 8 idiomas
    │   └── extrasTranslations.ts     # Traducciones del reel de derrape y easter egg
    └── components/
        ├── Navbar.tsx                # Barra superior y línea de progreso de scroll
        ├── FloatingControls.tsx      # Selector flotante de luces/tema e idioma
        ├── ScrollyStage.tsx          # Escenario sticky con soporte <canvas>
        ├── HeroSection.tsx           # Portada (clic en «Ford Focus RS» activa el easter egg)
        ├── EngineSection.tsx         # Motor 2.3L EcoBoost
        ├── ColorPickerSection.tsx    # Selector de colores oficiales
        ├── OrbitRotationSection.tsx  # Rotación 360° sincronizada con scroll
        ├── AeroSection.tsx           # Hotspots aerodinámicos
        ├── DriftMotionSection.tsx    # Animación de derrape/conducción con partículas
        ├── DriveModesSection.tsx     # Modos AWD y esquema RDU
        ├── InteriorSection.tsx       # Cabina Recaro
        ├── EngineSoundCard.tsx       # Sintetizador de audio del motor
        ├── SpecsFooterSection.tsx    # Ficha técnica, audio y pie de página
        ├── GalleryModal.tsx          # Galería lightbox
        ├── EasterEggModal.tsx        # Modal secreto Launch Control & Legado RS
        └── SafeImage.tsx             # Imagen resiliente con fallback visual
```

---

## Instalación y desarrollo local

Requisitos previos: **Node.js 20+** y **pnpm** (o `npm`).

```bash
# Instalar dependencias
pnpm install

# Ejecutar servidor local (http://localhost:3000)
pnpm dev

# Validar tipos TypeScript
pnpm lint

# Generar build de producción en dist/
pnpm build

# Previsualizar el build de producción
pnpm preview
```

---

## Despliegue en GitHub Pages

Este repositorio ya incluye la configuración lista para publicarse en GitHub Pages sin errores de rutas:
- `vite.config.ts` usa `base: './'`.
- Las imágenes se importan como módulos ES en `src/data/focusRsData.ts`, por lo que Vite las empaqueta automáticamente con rutas relativas válidas en cualquier subruta (`https://<usuario>.github.io/<repositorio>/`).
- El workflow `.github/workflows/deploy.yml` compila y publica `dist/` automáticamente al hacer `push` en la rama `main`.

### Pasos para activarlo en GitHub
1. Sube el proyecto a tu repositorio en GitHub en la rama `main`.
2. Ve a **Settings → Pages**.
3. En **Build and deployment → Source**, selecciona **GitHub Actions**.
4. Cada `push` a `main` desplegará el sitio automáticamente.

> **Nota para compartir en WhatsApp**: antes de publicar, reemplaza la URL en `og:url`, `og:image`, `twitter:image` y `<link rel="canonical">` dentro de `index.html` por tu dominio final de GitHub Pages (por ejemplo `https://<tu-usuario>.github.io/<tu-repo>/og-focus-rs.jpg`). Si WhatsApp ya guardó una vista previa vieja, agrega `?v=2` al final del enlace.

---

## Personalización rápida

- **Agregar tu propio video de derrape**: coloca tu archivo en `public/videos/focus-rs-drift.mp4` y pásalo mediante `<DriftMotionSection videoSrc="./videos/focus-rs-drift.mp4" ... />` en `src/App.tsx`.
- **Usar secuencia real de imágenes para el giro**: coloca tus frames en `public/frames/`, activa `USE_IMAGE_SEQUENCE = true` en `src/components/ScrollyStage.tsx` y pasa el arreglo ordenado en `sequenceUrls`.
- **Editar colores o idiomas**: modifica `src/data/focusRsData.ts`, `src/data/translations.ts` y `src/data/extrasTranslations.ts`.
