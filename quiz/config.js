// ============================================================
//  CONFIGURACIÓN DEL QUIZ · ProgresSpanish
//  Este es el único archivo que necesitas editar.
//  Cambia solo lo que está entre comillas "..." y guarda.
// ============================================================

window.QUIZ_CONFIG = {

  // Pago directo en la página del resultado (botones de PayPal: tarjeta o PayPal).
  // Es el mismo plan de tu landing. Deja paypalPlanId vacío ("") para volver
  // al botón que lleva a la landing.
  paypalClientId: "AdHQsrOHZwdWZGbLkT-GYUEc64Bwu0wsiDEJ8eiYzpZ27I4D3Ok8xFKI6uInYZT5YKF3LSt_D5ZE41fd",
  paypalPlanId: "", // pegar "P-3RA10924ET035924YNIRTWBA" para volver a los botones de PayPal aquí
  // Página a la que va la persona después de pagar.
  thankYouUrl: "/thank-you/",

  // Respaldo: si PayPal no carga, aparece un enlace a tu landing.
  trialUrl: "https://progresspanish.com/spanish-community",

  // Páginas de captura de Systeme, una por identidad.
  // Mientras estén vacías (""), el quiz pide nombre y correo aquí mismo
  // y muestra el resultado directo (modo prueba: el correo NO se guarda).
  // Cada página debe redirigir a:
  //   https://progresspanish.com/quiz/?type=<la identidad>
  // (por ejemplo ?type=fresh-starter).
  // Cuando las pegues, al terminar la pregunta 7 la persona va a su
  // página de Systeme, deja su correo y Systeme la trae de vuelta a su resultado.
  systemeOptinUrls: {
    "fresh-starter": "https://alejandra-sotelorubio.systeme.io/d3945044",
    "word-collector": "https://alejandra-sotelorubio.systeme.io/d3945044",
    "silent-understander": "https://alejandra-sotelorubio.systeme.io/d3945044",
    "on-and-off": "https://alejandra-sotelorubio.systeme.io/d3945044"
  },

  // Página de captura de Systeme para quienes responden en la pregunta 7
  // "Not yet, I'm just exploring" o "I'm only curious".
  // Reciben correos suaves (valor + Instagram) en vez de la secuencia de venta.
  // En Systeme, que esta página redirija a:
  //   https://progresspanish.com/quiz/?type=saved
  // Si la dejas vacía (""), van a la página de su resultado como todos.
  systemeOptinCurious: "",

  // Resultado primero: al terminar el quiz la persona ve su resultado de inmediato
  // (sin pasar por Systeme). Pon false para volver al flujo anterior (correo antes del resultado).
  resultFirst: true,

  // Cuadro "Want your full plan in your inbox?" dentro del resultado.
  // En Systeme: túnel "Quiz interesados" > Agregar paso > "Formulario en línea" (Inline form)
  // > Editar > botón "Script" > copiar. Pega aquí solo el enlace del src="..." del script.
  // Si está vacío (""), quien deja su correo pasa por la página de captura de siempre.
  systemeFormScript: "",

  // Botón "Book a free 30-min call with me" debajo del botón de prueba.
  // Pega aquí tu enlace de agenda (Calendly, Google Calendar, etc.).
  // Déjalo vacío ("") para quitarlo.
  callUrl: "https://tidycal.com/progresspanish/30minutesmeetingwithale",

  // Enlace pequeño "Not sure yet? Send me a message" debajo del botón de prueba.
  // Déjalo vacío ("") para quitarlo.
  messageUrl: "https://ig.me/m/progresspanish",

  // Enlaces de tus 4 videos, de Vimeo o YouTube (pueden ser privados/"No listados").
  // Ejemplos: "https://vimeo.com/123456789/abcdef1234" o "https://youtu.be/AbCdEfGhIjK"
  videos: {
    "fresh-starter": "https://vimeo.com/1246928358",
    "word-collector": "https://vimeo.com/1246928357",
    "silent-understander": "https://vimeo.com/1246928355",
    "on-and-off": "https://vimeo.com/1246928356"
  },

  // Enlace de YouTube del testimonio de Nick (ya editado).
  nickVideo: "https://vimeo.com/1200886945"
};
