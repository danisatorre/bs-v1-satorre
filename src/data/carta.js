export const categorias = [
  { id: 'bebidas', nombre: 'Bebidas' },
  { id: 'dulces', nombre: 'Dulces' },
  { id: 'salados', nombre: 'Salados' },
]

export const productos = [
  { id: 1, nombre: 'Espresso', descripcion: 'Café de especialidad tostado en Valencia, intenso y aromático.', precio: 1.4, imagen: '/img/espresso.svg', categoria: 'bebidas', nuevo: false, vegano: true },
  { id: 2, nombre: 'Capuchino', descripcion: 'Espresso con leche cremosa y un toque de cacao por encima.', precio: 2.2, imagen: '/img/capuchino.svg', categoria: 'bebidas', nuevo: false, vegano: false },
  { id: 3, nombre: 'Matcha latte', descripcion: 'Té matcha japonés con bebida de avena. Frío o caliente.', precio: 3.1, imagen: '/img/matcha.svg', categoria: 'bebidas', nuevo: true, vegano: true },
  { id: 4, nombre: 'Croissant de mantequilla', descripcion: 'Hojaldre horneado cada mañana en nuestro obrador.', precio: 1.8, imagen: '/img/croissant.svg', categoria: 'dulces', nuevo: false, vegano: false },
  { id: 5, nombre: 'Tarta de queso', descripcion: 'Receta de la casa, cremosa por dentro y tostada por fuera.', precio: 3.9, imagen: '/img/tarta.svg', categoria: 'dulces', nuevo: true, vegano: false },
  { id: 6, nombre: 'Bizcocho de naranja', descripcion: 'Bizcocho esponjoso con naranjas de la huerta, sin lácteos.', precio: 2.5, imagen: '/img/bizcocho.svg', categoria: 'dulces', nuevo: false, vegano: true },
  { id: 7, nombre: 'Tostada con tomate', descripcion: 'Pan de masa madre, tomate rallado y aceite de oliva virgen.', precio: 2.8, imagen: '/img/tostada.svg', categoria: 'salados', nuevo: false, vegano: true },
  { id: 8, nombre: 'Bocadillo de tortilla', descripcion: 'Tortilla de patata con cebolla en pan de barra recién hecho.', precio: 4.5, imagen: '/img/bocadillo.svg', categoria: 'salados', nuevo: true, vegano: false },
]

export const horario = [
  { dia: 'Lunes', apertura: '07:30', cierre: '20:00' },
  { dia: 'Martes', apertura: '07:30', cierre: '20:00' },
  { dia: 'Miércoles', apertura: '07:30', cierre: '20:00' },
  { dia: 'Jueves', apertura: '07:30', cierre: '20:00' },
  { dia: 'Viernes', apertura: '07:30', cierre: '22:00' },
  { dia: 'Sábado', apertura: '09:00', cierre: '22:00' },
  { dia: 'Domingo', apertura: '09:00', cierre: '14:00' },
]

export const slides = [
  { imagen: '/img/slide1.svg', titulo: 'Bienvenidos a La Esquina', texto: 'Tu cafetería de barrio desde 2015.' },
  { imagen: '/img/slide2.svg', titulo: 'Café de especialidad', texto: 'Granos seleccionados y tostados cerca de casa.' },
  { imagen: '/img/slide3.svg', titulo: 'Bollería casera', texto: 'Horneamos cada mañana en nuestro obrador.' },
]
