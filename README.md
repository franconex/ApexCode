# ApexCode - Landing Page Brutalista

## 📁 Estructura de Archivos

```
ApexCode/
├── index.html              # Página principal
├── css/
│   └── style.css          # Estilos brutalistas
├── js/
│   └── main.js            # JavaScript interactivo
├── assets/
│   ├── hero-video.mp4     # Video de fondo del hero (TU VIDEO 1)
│   ├── showcase-video.mp4 # Video showcase (TU VIDEO 2)
│   └── logo.png           # Logo de ApexCode (TU IMAGEN)
└── README.md              # Este archivo
```

## 🎬 Configuración de Videos e Imagen

### Debes agregar estos archivos en la carpeta `assets/`:

1. **hero-video.mp4** - Tu video principal (header/primera plana)
   - Este video se mostrará como fondo de la sección hero
   - Recomendado: 1920x1080, duración 10-30 segundos, loop
   - Formato: MP4 (H.264 codec)

2. **showcase-video.mp4** - Tu segundo video
   - Se muestra en la sección de showcase/portfolio
   - Puede ser un video demostrando tu trabajo o proceso
   - Formato: MP4 (H.264 codec)

3. **logo.png** - Tu logo
   - Logo de ApexCode con fondo transparente
   - Recomendado: 500x200px mínimo
   - Formato: PNG con transparencia

### Instrucciones:

Copia tus archivos así:
```bash
# Desde la carpeta donde tienes tus videos e imagen
cp tu-video-header.mp4 /home/franco/ApexCode/assets/hero-video.mp4
cp tu-video-showcase.mp4 /home/franco/ApexCode/assets/showcase-video.mp4
cp tu-logo.png /home/franco/ApexCode/assets/logo.png
```

## 🚀 Cómo Ver la Landing Page

### Opción 1: Abrir directamente en el navegador
```bash
# Simplemente abre el archivo HTML
xdg-open /home/franco/ApexCode/index.html
```

### Opción 2: Usar un servidor local (Recomendado)
```bash
# Usando Python (ya viene instalado)
cd /home/franco/ApexCode
python3 -m http.server 8080

# Luego visita: http://localhost:8080
```

### Opción 3: Usando Node.js (si lo tienes instalado)
```bash
# Instalar serve globalmente
npm install -g serve

# Ejecutar
cd /home/franco/ApexCode
serve -s -l 8080
```

## 🎨 Características de la Landing Page

### Diseño Brutalista:
- ✅ Bordes gruesos y negros
- ✅ Sombras duras desplazadas
- ✅ Tipografía monoespaciada (Space Mono)
- ✅ Colores de alto contraste (negro, blanco, naranja accent)
- ✅ Efecto glitch en el título
- ✅ Animaciones al hacer scroll

### Secciones Incluidas:
1. **Hero** - Video de fondo + logo + CTA principal
2. **Stats** - Números impactantes con animación de conteo
3. **Servicios** - 4 tarjetas con imágenes (Web, Móvil, Automatización, Consultoría)
4. **Video Showcase** - Tu segundo video destacado
5. **Por Qué Elegirnos** - Features + imagen de equipo
6. **Proceso de Trabajo** - Timeline de 5 pasos
7. **Testimonios** - 3 testimonios de clientes
8. **Stack Tecnológico** - Marquee animado con tecnologías
9. **CTA Final** - Formulario de contacto completo
10. **Footer** - Links y redes sociales

### Contenido Persuasivo:
- ✅ Copy orientado a resultados y beneficios
- ✅ Testimonios con fotos reales (Unsplash)
- ✅ Estadísticas que generan confianza
- ✅ Proceso de trabajo transparente
- ✅ Múltiples CTAs (Call to Action)
- ✅ Formulario de contacto completo

### Responsive:
- ✅ Mobile-first
- ✅ Se adapta a todos los tamaños de pantalla
- ✅ Breakpoints: 1024px, 768px, 480px

## 🛠️ Personalización

### Cambiar Colores
Edita las variables CSS en `css/style.css`:
```css
:root {
    --black: #0a0a0a;
    --white: #ffffff;
    --accent: #ff3d00;        /* Color principal (naranja) */
    --accent-hover: #e63600;  /* Color hover */
}
```

### Cambiar Textos
Edita directamente en `index.html` - todos los textos están en español y son fáciles de modificar.

### Cambiar Imágenes
Las imágenes de Unsplash se cargan directamente desde internet. Para usar tus propias imágenes:
1. Colócalas en la carpeta `assets/`
2. Cambia las URLs en el HTML

### Cambiar Información de Contacto
Busca y reemplaza en `index.html`:
- Email: `contacto@apexcode.dev`
- Teléfono: `+54 9 11 0000-0000`
- WhatsApp: `https://wa.me/5491100000000`

## 📊 SEO y Meta Tags

La página ya incluye:
- Meta description optimizada
- Meta viewport para responsive
- Título descriptivo
- Alt tags en imágenes

## 🚀 Deploy

### Opción Gratuita: Netlify
```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Deploy
cd /home/franco/ApexCode
netlify deploy --prod
```

### Opción Gratuita: Vercel
```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy
cd /home/franco/ApexCode
vercel
```

### Opción: GitHub Pages
1. Sube el proyecto a GitHub
2. Ve a Settings > Pages
3. Selecciona la rama main y carpeta root
4. Tu sitio estará en `tuusuario.github.io/ApexCode`

## 📝 Próximos Pasos

1. ✅ Agregar tus videos y logo a la carpeta `assets/`
2. ✅ Personalizar información de contacto
3. ✅ Agregar tus propias imágenes si lo deseas
4. ✅ Configurar el formulario para que envíe emails (usar Formspree, Netlify Forms, o backend propio)
5. ✅ Deploy a producción
6. ✅ Configurar dominio personalizado

## 🎯 Tips para Conversión

- Agrega un widget de WhatsApp flotante (puedes usar https://widgetbot.io/)
- Implementa Google Analytics para trackear visitantes
- A/B testing en los CTAs
- Agrega chat en vivo (Tidio, Crisp, etc.)
- Crea una página de "Gracias" después del envío del formulario

## 📞 Soporte

Para dudas o personalizaciones adicionales, el código está bien comentado y estructurado.

---

**Hecho con 💻 y ☕ por ApexCode**
