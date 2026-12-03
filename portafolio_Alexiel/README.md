# Portafolio de Alexiel Retamales

Sitio estático creado con HTML, CSS y JavaScript para presentar mi perfil,
habilidades, proyectos y datos de contacto.

## Estructura

```text
portafolio_Alexiel/
├── assets/
│   ├── css/
│   │   └── styles.css  # Diseño, componentes y reglas responsivas
│   ├── images/       # Foto de perfil y capturas de proyectos
│   │   └── favicon.png
│   ├── js/
│   │   └── main.js    # Interacciones de la página
│   └── video/        # Demostraciones audiovisuales
└── index.html        # Contenido y estructura del sitio
```

La organización toma de BookHub la separación entre contenido y recursos
estáticos: estilos, JavaScript, imágenes y video están agrupados bajo `assets/`.
Como este sitio es estático y se publica directamente con GitHub Pages,
`index.html` permanece en la raíz; no necesita las capas Flask/MVC de
controladores, modelos ni plantillas de servidor.

## Ver el sitio localmente

Abre `index.html` en un navegador. Para probarlo mediante un servidor local,
puedes usar la extensión Live Server de Visual Studio Code.

No requiere instalación de dependencias ni proceso de compilación.

## Apariencia

El portafolio abre con el tema claro. El botón **Estilo gótico** de la
navegación permite alternar entre una paleta clara de azul imperial y blanco y
el estilo oscuro rojo. La elección se conserva en el navegador; si el
almacenamiento local no está disponible, el cambio sigue funcionando durante
la visita actual. El tema claro usa Inter para una apariencia profesional;
New Rocker se mantiene en el estilo gótico oscuro. El favicon también cambia
la A de rojo a azul según el tema seleccionado.

## Publicar con GitHub Pages

1. Sube el contenido de este proyecto a un repositorio exclusivo del
   portafolio.
2. En la configuración del repositorio, abre **Pages**.
3. Selecciona la rama que contiene el proyecto y la carpeta raíz (`/`).
4. Guarda la configuración y espera a que GitHub Pages publique el sitio.
5. Abre la URL publicada y comprueba los enlaces, las imágenes y el video.

Al añadir recursos, guárdalos en la carpeta correspondiente bajo `assets/` y
usa rutas relativas en `index.html` para que funcionen tanto localmente como
en GitHub Pages.
