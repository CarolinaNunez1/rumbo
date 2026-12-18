# Rumbo

Plataforma argentina para descubrir y reservar escapadas y experiencias.
Trabajo final regular de "Interfaces de Usuario e Interacción". Trabajo individual de Fátima Carolina Nuñez.

# Links

- Prototipo en Figma, modo editor: https://www.figma.com/design/gTUWA36ZqKDBnUYqALuHzW/Final-interfaces-de-usuario-e-interaccion?node-id=0-1&t=MGvG8bfPbs6CXnHD-1
- Prototipo en Figma, modo presentación: https://www.figma.com/proto/gTUWA36ZqKDBnUYqALuHzW/Final-interfaces-de-usuario-e-interaccion?node-id=119-1312&p=f&t=clbB9uWxLX1kG01T-1&scaling=min-zoom&content-scaling=fixed&page-id=34%3A144&starting-point-node-id=119%3A1312
- Wireframes en Figma: https://www.figma.com/design/gTUWA36ZqKDBnUYqALuHzW/Final-interfaces-de-usuario-e-interaccion?node-id=0-1
- Página publicada (GitHub Pages): https://carolinanunez1.github.io/rumbo/html/index.html
- Repositorio: https://github.com/CarolinaNunez1/rumbo
- Bitácora de IA: docs/bitacora-ia.pdf
- Sketches en papel: docs/sketches/

# Cómo verlo

1. Descargar o clonar el repositorio.
2. Abrir la carpeta en Visual Studio Code.
3. Abrir `html/index.html` con la extensión "Live Server".

También se puede abrir `html/index.html` con doble clic. 

- Navegador probado: Google Chrome
- Vista: escritorio (desktop).

# Tecnologías

HTML, CSS y JavaScript, sin frameworks, sin backend y sin base de datos.
Recursos externos: tipografía Montserrat (Google Fonts) y mapa de Google Maps (iframe).

# Páginas

 Home : `html/index.html`
 Resultados y detalle: `html/resultados.html`
 Reserva: `html/reserva.html`
 Mi cuenta: `html/mi-cuenta.html`

# Estructura

Rumbo/
├── html/   index, resultados, reserva y mi-cuenta
├── css/    base.css (compartido) + un CSS por página
├── js/     base.js (compartido) + un JS por página
└── img/    logo, íconos, fotos de las cards y  fotos del detalle

# Interacciones y estados

- **Carruseles**: flechas que mueven las cards con `translateX` y vuelven al principio al llegar al final.
- **Cards**: hover que las eleva y agranda la foto. La estrella marca y desmarca favoritos.
- **Buscador**: la flecha despliega el panel de fecha y personas (`classList.toggle`).
- **Filtros**: Aplicar y Limpiar, contador "Filtros (n)" y mensaje cuando no hay resultados.
- **Detalle**: aparece debajo del carrusel al tocar una card.
- **Reserva**: los campos vacíos se marcan con borde y asterisco rojo. El botón pasa a "Confirmando…" (estado loading) y aparece el aviso "¡Reserva confirmada!".
- **Mi cuenta**: la campanita (notificaciones) y la ruedita (preferencias) abren sus paneles.
- **Botones**: estados default, hover, focus, disabled y loading.

# Análisis heurístico

Revisé el diseño con algunas heurísticas de Nielsen:

- **Visibilidad del estado del sistema:** el botón Confirmar muestra "Confirmando…" con un indicador de carga, el ícono de la página actual se ve en amarillo en la nav y el botón de filtros dice cuántos hay aplicados ("Filtros (n)").
- **Prevención de errores:** en Reserva, los campos que faltan se marcan con asterisco y borde rojo, y el botón se desactiva mientras confirma, para no reservar dos veces.
- **Consistencia y estándares:** todas las páginas usan la misma nav, el mismo footer y los mismos botones y cards del Design System.
- **Control y libertad del usuario:** los filtros se pueden limpiar con un botón y los paneles se cierran tocando afuera.
- **Reconocer antes que recordar:** las cards muestran todo lo importante (duración, personas, precio y valoración) sin entrar al detalle.

**Problemas que encontré y corregí con esta revisión:**
- **Estándares / legibilidad:** el texto blanco del hover de los botones no se leía; lo cambié a azul oscuro. Al igual que las letras de descripcion de las card, cambie el fondo para que contraste el texto blanco. 
- **Relación con el mundo real:** "Reserva confirmada" prometía algo que no pasa; lo cambié por "Solicitud enviada" y la disponibilidad por "estimada".

# Decisiones de patrones

- **Carruseles** en la Home y en Resultados, para mostrar muchas experiencias sin hacer la página tan larga.
- **Panel de filtros desplegable**, con Aplicar y Limpiar, para que no ocupe lugar cuando no se usa.
- **Detalle dentro de Resultados:** al tocar una card, el detalle aparece abajo, sin cambiar de página.
- **Cartel (modal)** para avisar que la solicitud se envió, en vez de una página nueva.
- **Atomic Design:** átomos (colores, tipografía, íconos, botones), moléculas (card, campo de formulario, buscador), organismos (nav, carrusel, panel de filtros, footer) y páginas. Las piezas se reutilizan en todas las pantallas.

# Criterios de contenido

- Experiencias reales de Argentina, con datos de ejemplo creíbles (ubicación, duración, personas y precio).
- El precio dice "Desde $", porque puede variar.
- La disponibilidad es "estimada (sujeta a confirmación)" y el aviso dice "Solicitud enviada", para no prometer una reserva real.
- Fotos de cada destino con licencia libre (Wikimedia Commons), con sus créditos.
- Textos cortos y en tono cercano, y mensajes para cuando no hay resultados, favoritos ni reservas.

# Alcance, supuestos y límites

- Los datos son ficticios pero realistas: 15 experiencias argentinas escritas en el HTML.
- La reserva es simulada: no hay pago ni disponibilidad real. La fecha y la disponibilidad son indicativas.
- Los favoritos y las reservas se guardan en el navegador (`localStorage`) para mostrarlos en Mi cuenta. Si se borran los datos del navegador, se pierden.
- El precio es por paquete, por eso la cantidad de personas viene fija desde la experiencia elegida.
- No hay inicio de sesión real: la cuenta es de ejemplo.
- Solo vista de escritorio. La Home mobile no se implementó.

# Uso de IA

Usé IA (Claude) como apoyo. El detalle de cada consulta y qué decidí está en docs/bitacora-ia.pdf.

# Fuentes

Las fotos son de Wikimedia Commons, con licencias libres. Los íconos son lineales.