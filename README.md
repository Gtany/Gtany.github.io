# Portafolio Web Personal - Tatiana Gushchina Gorbunova
**Desarrolladora Web Junior (DAW)**

Este proyecto es tu portafolio web personal, diseñado siguiendo exactamente la paleta de colores, tipografía y datos de tu Currículum Vitae. Está construido exclusivamente con **HTML5, CSS3 y JavaScript puro (Vanilla JS)**, sin dependencias ni frameworks pesados, para que puedas entenderlo y modificarlo con total libertad.

---

## 📁 Estructura del Proyecto

```text
├── index.html                  # Estructura semántica de toda la página
├── style.css                   # Hoja de estilos (paleta de colores #0B1F4D y diseño responsive)
├── script.js                   # Lógica JavaScript (idiomas ES/EN, filtros, formulario, etc.)
├── tatiana-photo.jpg           # Tu fotografía (extraída directamente de tu CV)
├── CV_Tatiana_Gushchina.pdf    # Tu currículum en formato PDF listo para descargar
└── assets/
    └── images/
        ├── project-pilates.svg # Mockup visual de Studio Pilates
        └── project-quiz.svg    # Mockup visual de JavaQuizFX
```

---

## 🎨 Paleta de Colores (Coherente con tu CV)

- **Azul Marino Principal:** `#0B1F4D` (Cabecera, pie de página, títulos principales y líneas separadoras).
- **Azul Marino Oscuro:** `#071330` (Fondos con profundidad y pie de página).
- **Azul Marino Medio:** `#162F6B` (Acentos y estados hover).
- **Blanco Puro:** `#FFFFFF` (Texto sobre fondo azul y fondos de tarjetas).
- **Gris Suave:** `#F8FAFC` (Fondos de secciones alternas).
- **Texto Principal:** `#2D3748` (Gris oscuro de alta legibilidad).
- **Tipografía:** `Lato` (Google Fonts), idéntica a la tipografía limpia de tu CV.

---

## 🚀 Cómo cambiar las capturas de tus proyectos por imágenes reales

1. Haz una captura de pantalla de cada proyecto (`Project_Studio_Pilates` y `JavaQuizFX`).
2. Guarda las imágenes en la carpeta `assets/images/`:
   - `assets/images/project-pilates.png`
   - `assets/images/project-quiz.png`
3. Abre `index.html` y en la sección de proyectos busca la etiqueta `<img>` correspondiente para cambiar el `.svg` por tu `.png`.

---

## 🌐 Cómo publicar tu portafolio GRATIS en GitHub Pages

1. **Crear repositorio en GitHub:**
   - Entra en tu cuenta de [GitHub](https://github.com/) y haz clic en **New repository**.
   - Puedes nombrarlo `tatiana-portfolio` o, si quieres que tu URL sea directa, nómbralo **`Gtany.github.io`**.
   - Asegúrate de marcarlo como **Public** (Público).

2. **Subir los archivos:**
   - Sube todos los archivos (`index.html`, `style.css`, `script.js`, `tatiana-photo.jpg`, `CV_Tatiana_Gushchina.pdf` y la carpeta `assets/`).
   - Puedes hacerlo mediante Git desde tu terminal:
     ```bash
     git init
     git add .
     git commit -m "Initial commit - Portafolio web"
     git branch -M main
     git remote add origin https://github.com/Gtany/NOMBRE_DEL_REPO.git
     git push -u origin main
     ```
     O arrastrando los archivos directamente desde la interfaz web de GitHub.

3. **Activar GitHub Pages:**
   - En tu repositorio de GitHub, entra en la pestaña **Settings** (Configuración).
   - En el menú lateral izquierdo, haz clic en **Pages**.
   - En el apartado **Build and deployment**:
     - **Source:** selecciona *Deploy from a branch*.
     - **Branch:** selecciona `main` y la carpeta `/ (root)`.
     - Haz clic en **Save** (Guardar).

4. **¡Listo!**
   - En 1 o 2 minutos, GitHub te mostrará la URL pública de tu web (por ejemplo `https://gtany.github.io/` o `https://gtany.github.io/tatiana-portfolio/`).
