# NutFiMed · nutrición, fisioterapia y medicina

Sitio de un centro de salud que reúne nutrición, fisioterapia y medicina: presenta los servicios, el equipo y los comentarios de pacientes, y está pensado para verse bien en el celular. Fue un proyecto de la universidad en 2023, en equipo y para un cliente real, Fisiomed: adaptamos una plantilla y yo me encargué del frontend. En 2026 lo optimicé: la portada pasó de 8,4 MB a 1,6 MB y arreglé el calendario de citas.

**In English:** website for a health center offering nutrition, physical therapy and medicine. A 2023 university team project for a real client, Fisiomed: we adapted a template and I built the front end. In 2026 I optimized it: the home page went from 8.4 MB to 1.6 MB and I fixed the booking calendar. Mobile-friendly.

**En vivo:** <https://rodx99.github.io/Nutfimed/>

![Inicio de NutFiMed](docs/captura.jpg)

## Qué incluye

- Inicio con carrusel, servicios y formulario de suscripción.
- Páginas de Nutrición, Fisioterapia y Medicina.
- Sobre nosotros y comentarios de pacientes.
- Pantalla de inicio de sesión. Es solo la interfaz: no hay servidor detrás.

## Tecnologías

HTML, CSS y JavaScript con Bootstrap 4, jQuery, Owl Carousel y Tempus Dominus.

Cada página existe también en minúsculas (`about.html`, `medicina.html`…) para que ningún link falle en GitHub Pages, que distingue mayúsculas.

## Verlo en tu computadora

```bash
git clone https://github.com/Rodx99/Nutfimed.git
cd Nutfimed
python3 -m http.server 8000
```

Abre <http://localhost:8000>.

## Autor

Rodrigo Robles López · [Portafolio](https://rodx99.github.io/Rodx/) · [GitHub](https://github.com/Rodx99)
