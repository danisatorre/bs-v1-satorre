# BS-V1 · Web de una cafetería

Página principal de la cafetería ficticia «Café La Esquina» con carrusel, carta de productos filtrable por pestañas, horario y ubicación con mapa.

Ejercicio de nivel fácil de Diseño de Interfaces Web hecho con **Vue.js 3** y **Bootstrap 5**.

## Instalación y ejecución

Requisitos: Node.js LTS y npm.

```bash
npm install
npm run dev
```

Abre http://localhost:5173 en el navegador.

Para generar la versión de producción: `npm run build`.

## Estructura de componentes

```
src/
├── main.js             (importa el CSS y el bundle JS de Bootstrap)
├── App.vue             (compone la página y pasa los datos)
├── data/carta.js       (productos, categorías, horario y diapositivas)
└── components/
    ├── NavBar.vue      (navbar fixed-top con logo)
    ├── Carrusel.vue    (carousel con 3 diapositivas)
    ├── Carta.vue       (pestañas nav-tabs y rejilla de productos)
    ├── Producto.vue    (tarjeta de un producto con badges)
    ├── Horario.vue     (tabla table-striped)
    ├── Contacto.vue    (dirección y mapa en iframe)
    └── PieDePagina.vue
```

| Componente | Recibe | Qué hace |
|---|---|---|
| `NavBar` | — | Navbar fixed-top con logo y enlaces, colapsable en móvil. |
| `Carrusel` | slides | Carousel de Bootstrap generado con v-for; la primera diapositiva lleva la clase active. |
| `Carta` | productos, categorias | Pestañas Todo / Bebidas / Dulces / Salados y filtrado con computed. |
| `Producto` | producto | Card con badges Nuevo y Vegano mostrados con v-if y precio con Intl.NumberFormat. |
| `Horario` | horario | Tabla table-striped generada con v-for. |
| `Contacto` | — | Lista de datos e iframe de OpenStreetMap dentro de un ratio 16x9. |
| `PieDePagina` | — | Pie con año actual. |

## Requisitos cubiertos

- Navbar fija con logo y enlaces a las secciones.
- Carrusel con 3 imágenes.
- Carta en tarjetas generadas con v-for (nombre, descripción, precio, imagen).
- Tabla de horarios table-striped.
- Contacto con dirección y mapa incrustado (iframe).
- Componentes SFC con `<script setup>` props y v-for con :key.
- Rejilla: 1 producto por fila en móvil, 2 en tablet, 3 en escritorio y 4 en pantallas grandes (col-12 col-md-6 col-lg-4 col-xl-3).
- Badges Nuevo / Vegano con v-if.
- Ampliaciones: pestañas nav-tabs y precios con Intl.NumberFormat en euros.

## Recursos

- Documentación oficial de Bootstrap (getbootstrap.com/docs) y de Vue.js 3 (vuejs.org/guide).
- Las imágenes son ilustraciones SVG propias guardadas en `public/img`.

## Origen del código

- El código de este proyecto lo he hecho yo con ayuda de IA y de la documentación oficial de bootstrap y de vue
- Los datos que hay en `data/carta.js` son datos ficticios generados por IA
- La IA la he usado también para que me genere los svg que uso de imagenes en la web