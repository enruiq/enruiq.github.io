/*
 * ==========================================================
 *  CONFIGURACIÓN DE LA APP — el único archivo que hay que editar
 * ==========================================================
 *  Para personalizar la app para otro anfitrión:
 *    1. Cambia los datos de este archivo (nombre, logo, colores, alojamientos…).
 *    2. Pon tus fotos y tu logo en la carpeta img/.
 *    3. Ejecuta `node personalizar.js` para regenerar manifest.webmanifest
 *       (nombre e icono con los que se instala la app en el móvil).
 *  Los textos admiten HTML sencillo (<strong>, <br>…).
 */
window.APP_CONFIG = {
  app: {
    nombre: 'Alojamientos en Constantina',   // título completo (pestaña, cabecera, instalación)
    nombreCorto: 'Constantina',               // nombre bajo el icono del móvil (máx. ~12 caracteres)
    descripcion: 'Tres alojamientos turísticos en el centro de Constantina, Sierra Norte de Sevilla: El Mirador del Castillo, Morería Suites y Mi pequeño refugio.',
    logo: '',                                 // logo de la cabecera (opcional), p. ej. 'img/logo.png'
    icono: 'img/icono.svg',                   // icono de la app instalada. Recomendado: PNG cuadrado de 512×512
    colorPrincipal: '#a4502a',                // botones, enlaces y barra del móvil
    colorFondo: '#faf7f2',
    idioma: 'es'
  },

  anfitrion: {
    nombre: 'Enrique',
    idiomas: 'español, inglés e italiano'
  },

  portada: {
    titulo: 'Tu escapada a la Sierra Norte de Sevilla',
    texto: 'Tres alojamientos con encanto en el corazón de Constantina, a pocos minutos a pie del castillo y del casco histórico. Gestionados directamente por su anfitrión, Enrique.',
    imagen: 'img/592211765.jpg',
    boton: 'Ver alojamientos'
  },

  listado: {
    titulo: 'Elige tu alojamiento',
    texto: 'Desde una casa de tres dormitorios para grupos y familias hasta un rincón para dos. Todos con wifi gratis, cocina equipada y ropa de cama incluida.'
  },

  alojamientos: [
    {
      id: 'mirador',
      nombre: 'El Mirador del Castillo',
      resumen: 'Casa rural · 3 dormitorios · hasta 5 personas',
      direccion: 'C. Limones, 8 · 41450 Constantina',
      puntuacion: '7,8',
      puntuacionTexto: '29 comentarios en Booking',
      puntuacionDetalle: 'Ubicación 8,6 · Anfitrión 8,6',
      fotos: ['img/592211765.jpg', 'img/592211787.jpg', 'img/592211776.jpg', 'img/592211781.jpg', 'img/592211768.jpg', 'img/597501042.jpg', 'img/592211758.jpg', 'img/592211777.jpg'],
      descripcion: [
        'Casa rural en la parte alta del barrio, con <strong>terraza y vistas a la montaña</strong>. Desde ella se ve el castillo iluminado de noche y en verano es perfecta para tomar un aperitivo al fresco. Está a unos 300 metros del casco histórico, rodeada de buenos bares de tapas.',
        'Tiene 3 dormitorios, sala de estar con TV de pantalla plana, cocina equipada con nevera y microondas, y baño con bidet. Las habitaciones se habilitan según el número de personas de la reserva.'
      ],
      servicios: ['WiFi gratis', 'Terraza', 'Balcón', 'Vistas a la montaña', 'Aire acondicionado', 'Cocina equipada', 'Toallas y ropa de cama'],
      opiniones: [
        { texto: 'La ubicación está muy bien y la cama era muy cómoda. Destacar la amabilidad del dueño, muy atento en todo momento.', autor: 'Fernando · Booking' },
        { texto: 'Si buscas un fin de semana con encanto, es tu sitio.', autor: 'Jose · Booking' }
      ],
      datos: [
        ['Capacidad', 'Hasta 5 personas'],
        ['Camas', '1 doble + 3 individuales'],
        ['Entrada', '14:00 – 00:00'],
        ['Salida', '10:00 – 11:00'],
        ['Mascotas', 'No se admiten'],
        ['Licencia', 'VUT/SE/13734']
      ],
      reserva: { texto: 'Ver precios y reservar', url: 'https://www.booking.com/hotel/es/el-mirador-del-castillo-constantina.es.html' }
    },
    {
      id: 'moreria',
      nombre: 'Morería Suites',
      resumen: '2 apartamentos · Barrio de la Morería',
      direccion: 'Calle Baños, 6 · 41450 Constantina',
      puntuacion: '8,1',
      puntuacionTexto: '16 comentarios en Booking',
      puntuacionDetalle: 'Limpieza 8,7 · Calidad-precio 8,4',
      fotos: ['img/837684514.jpg', 'img/837684452.jpg', 'img/837684447.jpg', 'img/837684533.jpg', 'img/837684383.jpg', 'img/837684481.jpg', 'img/837684562.jpg', 'img/837684506.jpg'],
      descripcion: [
        'Dos apartamentos en el <strong>Barrio de la Morería</strong>, ilustre por su historia y tradición, a 9 minutos a pie del castillo. En la reforma se han integrado elementos de la construcción original, lo que le da un carácter muy especial.',
        'Cada apartamento tiene aire acondicionado, cocina totalmente equipada con zona de comedor (nevera, microondas, tostadora y cafetera), TV de pantalla plana y baño privado con ducha, secador y artículos de aseo.'
      ],
      servicios: ['WiFi gratis', 'Aire acondicionado', 'Balcón', 'Vistas', 'Cocina completa', 'Baño privado'],
      opiniones: [
        { texto: 'Un apartamento pequeño con mucho encanto, muy bien decorado y con muchos detalles.', autor: 'César · Booking' },
        { texto: 'Todo, el dueño muy amable y el apartamento fantástico.', autor: 'Rocío · Booking' }
      ],
      datos: [
        ['Apartamentos', 'Planta baja (1 cama doble)<br>Deluxe (1 doble + 1 individual)'],
        ['Entrada', '14:00 – 23:00'],
        ['Salida', '08:00 – 11:00'],
        ['Mascotas', 'No se admiten'],
        ['Licencia', 'VUT/SE/137341']
      ],
      reserva: { texto: 'Ver precios y reservar', url: 'https://www.booking.com/hotel/es/moreria-suites.es.html' }
    },
    {
      id: 'refugio',
      nombre: 'Mi pequeño refugio',
      resumen: 'Casa de dos plantas · 52 m² · hasta 4 personas',
      direccion: 'Calle Bonete, 1 · 41450 Constantina',
      puntuacion: '8,1',
      puntuacionTexto: '47 comentarios en Booking',
      puntuacionDetalle: '47 comentarios · Anfitrión 8,6',
      fotos: ['img/430582066.jpg', 'img/858043556.jpg', 'img/430582362.jpg', 'img/430582185.jpg', 'img/430582162.jpg', 'img/447683988.jpg', 'img/858043710.jpg', 'img/430582169.jpg'],
      descripcion: [
        'Una encantadora <strong>casa de dos plantas</strong>, recién renovada con un estilo moderno y acogedor, en una calle tranquila. Ideal para desconectar y conectar con la naturaleza: tienes la montaña al lado para dar paseos y el centro, con sus bares y cafeterías, muy cerca.',
        'Cuenta con 1 dormitorio, sala de estar con sofá cama, cocina totalmente equipada con nevera y cafetera, y baño con ducha. Balcón con vistas a la montaña.'
      ],
      servicios: ['WiFi gratis', '52 m²', 'Aire acondicionado', 'Balcón', 'Vistas a la montaña', 'Senderismo', 'Toallas y ropa de cama'],
      opiniones: [
        { texto: 'El sitio es una monada, muy limpio y con todas las prestaciones para pasar unos días de desconexión. El dueño muy amable. Repetiremos sin duda alguna.', autor: 'Patricia · Booking' },
        { texto: 'Recientemente renovado con un estilo moderno, limpio y funcional. Calle tranquila sin ruidos.', autor: 'Andrés · Booking' }
      ],
      datos: [
        ['Capacidad', 'Hasta 4 personas'],
        ['Camas', '1 doble + 1 individual + sofá cama'],
        ['Tamaño', '52 m², dos plantas'],
        ['Entrada', '14:00 – 23:30'],
        ['Salida', '08:00 – 11:00'],
        ['Mascotas', 'No se admiten'],
        ['Licencia', 'VFT/SE/10060']
      ],
      reserva: { texto: 'Ver precios y reservar', url: 'https://www.booking.com/hotel/es/mi-pequeno-refugio.es.html' }
    }
  ],

  // Sección sobre el pueblo o la zona. Pon `zona: null` para ocultarla.
  zona: {
    id: 'constantina',
    menu: 'Constantina',
    titulo: 'Descubre Constantina',
    texto: 'Pueblo blanco en pleno Parque Natural Sierra Norte de Sevilla. Todos nuestros alojamientos están a unos 10 minutos a pie del castillo.',
    lugares: [
      { nombre: 'Castillo de Constantina', texto: 'A 9–11 min andando. Precioso iluminado de noche.' },
      { nombre: 'Cerro del Hierro', texto: 'A 12 km. Paisaje kárstico único y rutas de senderismo.' },
      { nombre: 'Cascadas del Huesna', texto: 'A 19 km. Saltos de agua y zona de baño natural.' },
      { nombre: 'Aeropuerto de Sevilla', texto: 'A 75 km, alrededor de una hora en coche.' }
    ]
  }
};
