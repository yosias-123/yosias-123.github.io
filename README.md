# yosias-portfolio

Portafolio web personal de **José Yosias Samallani S.**, Backend Developer Junior y estudiante de Ingeniería de Software con Inteligencia Artificial en SENATI.

🔗 Demo (una vez publicado): https://yosias123.github.io/

## Descripción

Sitio web de una sola página (single page) que presenta perfil profesional, habilidades, proyectos, formación académica, cursos, idiomas, objetivo profesional y datos de contacto. Construido con **HTML5, CSS3 y JavaScript vanilla**, sin frameworks ni dependencias de build, para que sea liviano y fácil de publicar en GitHub Pages.

## Tecnologías

- HTML5 semántico
- CSS3 (variables CSS, Grid, Flexbox, animaciones)
- JavaScript Vanilla (sin librerías ni frameworks)
- Google Fonts vía CDN: `Space Grotesk`, `Inter`, `JetBrains Mono`

## Estructura del proyecto

```text
yosias-portfolio/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── images/
    └── icons/
        └── favicon.svg
```

## Ejecución local

No requiere instalación ni dependencias. Basta con abrir `index.html` en el navegador, o servirlo con un servidor estático local:

```bash
# Opción 1: abrir directamente
# doble clic en index.html

# Opción 2: servidor local con Python
python3 -m http.server 5500
# luego abrir http://localhost:5500 en el navegador

# Opción 3: extensión "Live Server" de VS Code
```

## Subir el proyecto a GitHub

```bash
git init
git add .
git commit -m "Primer commit: portafolio inicial"
git branch -M main
git remote add origin https://github.com/yosias123/yosias123.github.io.git
git push -u origin main
```

## Publicar con GitHub Pages

1. En GitHub, entra al repositorio `yosias123/yosias123.github.io`.
2. Ve a **Settings → Pages**.
3. En **Source**, selecciona la rama `main` y la carpeta `/root`.
4. Guarda los cambios. El sitio quedará disponible en `https://yosias123.github.io/`.

> Como el repositorio usa el formato `usuario.github.io`, GitHub Pages lo publica automáticamente sin configuración adicional una vez que el contenido está en la rama `main`.

## Notas

- Todas las rutas del proyecto son relativas, por lo que funciona correctamente tanto en local como en GitHub Pages.
- No se utiliza backend, variables de entorno ni configuración de servidor.
- El proyecto no incluye contraseñas, tokens ni información sensible.

## Autor

**José Yosias Samallani S.**
📧 yosiassamallani@gmail.com
💻 [GitHub](https://github.com/yosias123)
💼 [LinkedIn](https://www.linkedin.com/in/yosias-samallani-sisniegas-50a040337)
