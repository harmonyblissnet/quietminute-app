import type { PrivacyDoc } from "./types";

export const es: PrivacyDoc = {
  title: "Privacidad y tus datos",
  back: "← atrás",
  updated: "Última actualización: 7 de diciembre de 2026",
  blocks: [
    {
      p: "The Quiet Minute (thequietminute.app) es una pequeña práctica de mindfulness creada por Naomi Etnel. Esta página explica, en lenguaje sencillo, qué ocurre con tu información. En pocas palabras: no hay cuenta, nunca te pedimos tu nombre ni tu correo, y casi todo lo que haces se queda en tu propio dispositivo. Lo que escribes en los ejercicios no se guarda en ningún momento.",
    },

    { h: "Quién es responsable" },
    {
      p: "**Naomi Etnel** es responsable del tratamiento de datos de The Quiet Minute (inscripción en la Cámara de Comercio neerlandesa: **KvK 42083997**). Para cualquier duda, o para ejercer tus derechos, escribe a **[hello@naomietnel.com](mailto:hello@naomietnel.com)**.",
    },

    { h: "Lo que escribes en los ejercicios nunca se guarda" },
    {
      p: "Algunas prácticas te invitan a escribir — **Mind Racing** (poner por escrito lo que se siente demasiado pesado), **The Release** (su versión más profunda), la gratitud y la intención al final del día, y cualquier cosa que escribas dentro de un ejercicio. Ese texto vive solo en la memoria de tu navegador, por ese momento. **Nunca** se nos envía, nunca se escribe en el almacenamiento, nunca se registra y nunca se comparte. Cuando sales de la pantalla o cierras la app, desaparece. No hay analítica ni seguimiento sobre él. Este es el corazón de The Quiet Minute, y no lo romperemos.",
    },

    { h: "Qué se guarda en tu dispositivo" },
    {
      p: "Para que las funciones del día a día funcionen, se guarda un poco de información en el almacenamiento local de tu navegador — **solo en tu dispositivo**. Nosotros no podemos verla; nunca se nos envía y nunca se sincroniza con una cuenta. Esto incluye:",
    },
    {
      p: "• tus **registros diarios** — los estados de ánimo que eliges, el sentimiento que nombras, tu energía, cualquier nota y tu historial de registros;\n• tu **calendario de The Daily Practice** (\"los días que volviste\") y pequeñas preferencias de la interfaz;\n• tu elección de **idioma** y si has visto las introducciones que se muestran una sola vez;\n• si has desbloqueado la capa de pago, tu **registro de desbloqueo** (ver más abajo).",
    },
    {
      p: "Como esto vive solo en tu dispositivo, **no hacemos copia de seguridad ni lo sincronizamos.** Si borras los datos de tu navegador, navegas en modo privado, cambias de dispositivo o de navegador, o tu navegador libera almacenamiento para hacer espacio, estos datos se pueden perder — es la contrapartida de mantenerlos privados, solo para ti.",
    },
    {
      p: "**Borrarlo está en tus manos.** La pantalla de registro tiene un botón de *borrar todos los datos* que elimina cada registro del dispositivo. También puedes eliminar todo lo que The Quiet Minute guarda borrando los datos de este sitio en los ajustes de tu navegador (y, si instalaste la app, desinstalándola). No guardamos ninguna copia que podamos borrar por nuestra parte.",
    },

    { h: "Desbloquear The Daily Practice (acceso de pago)" },
    {
      p: "**No hace falta ninguna cuenta de Quiet Minute** — nunca. The Daily Practice es una compra única.",
    },
    {
      p: "El pago lo gestiona **Gumroad**, que actúa como **Merchant of Record** (el vendedor oficial): procesa tu pago y se encarga del IVA. Nosotros nunca vemos los datos de tu tarjeta. Como responsable de la venta, Naomi puede ver los registros de compra que Gumroad facilita — normalmente tu dirección de correo, el producto, el importe, tu país (a efectos de impuestos) y tu clave de licencia — a través del panel de Gumroad; no recibe los datos completos de tu tarjeta de pago. Gumroad es quien recoge y almacena tu información de pago, bajo su propia [política de privacidad](https://gumroad.com/privacy).",
    },
    {
      p: "Para abrir la capa de pago introduces tu **clave de licencia de Gumroad**. Esa clave se **guarda en tu dispositivo** y se **envía a nuestro punto de verificación y de ahí a Gumroad** para confirmar la compra — tanto cuando la activas por primera vez como, de vez en cuando al volver a abrir la app **estando en línea**, para comprobarla de nuevo. Solo se envía la clave; nunca nada de lo que hayas escrito.",
    },
    {
      p: "• **Sin conexión:** una vez verificada, la capa de pago sigue funcionando sin conexión en ese dispositivo.\n• **Restaurar el acceso** en un dispositivo nuevo o tras borrar tus datos: vuelve a introducir la misma clave de licencia (está en tu correo de confirmación de Gumroad). Una nueva activación o una restauración necesitan conexión a internet.\n• **Reembolsos y acceso revocado:** si una compra se reembolsa o se disputa, o si se revoca una licencia, la siguiente comprobación en línea pone fin al acceso en el dispositivo. Un problema temporal de red o de servidor nunca retira el acceso.",
    },
    {
      p: "También hay una entrada opcional con un **código de acceso para miembros**, pensada para una futura membresía de Substack. Hoy, un código simplemente se compara con un valor en nuestro propio servidor; **no se envía ningún dato a Substack**, y **no está implementada la caducidad automática de la membresía**. La integración completa de la membresía de Substack está planeada, todavía no construida.",
    },

    { h: "Instalar la app y usarla sin conexión" },
    {
      p: "The Quiet Minute es una Progressive Web App (PWA): puedes añadirla a tu pantalla de inicio y usarla sin conexión. En palabras sencillas:",
    },
    {
      p: "• Un **service worker** es un pequeño ayudante que tu navegador ejecuta para el sitio. Guarda los archivos de la app en **Cache Storage** para que la app pueda abrirse sin red.\n• Guardamos en caché **la app misma** — su código, estilos, **tipografías**, iconos y las cuatro pistas de **audio** ambiente — en tu dispositivo, para que la práctica gratuita y (para quienes la han activado) los sonidos de respiración de pago funcionen sin conexión.\n• El **almacenamiento local** (descrito más arriba) guarda tus registros, el calendario, el idioma y el desbloqueo.",
    },
    {
      p: "Preparar todo para el uso sin conexión, y activar una compra, **necesitan conexión a internet** la primera vez. **No podemos garantizar una disponibilidad sin conexión permanente ni un almacenamiento local permanente** — los navegadores pueden vaciar cachés o almacenamiento para liberar espacio, tras lo cual la app simplemente vuelve a prepararse la próxima vez que estés en línea.",
    },

    { h: "Alojamiento y los servicios que usamos" },
    {
      p: "• **Vercel** aloja el sitio y ejecuta nuestra pequeña función de verificación. Como cualquier servicio de alojamiento, los servidores de Vercel procesan datos técnicos básicos de la petición (como tu dirección IP y el tipo de navegador) para servir y proteger el sitio — registros de servidor estándar, no seguimiento por nuestra parte. [Política de privacidad](https://vercel.com/legal/privacy-policy) de Vercel.\n• **Gumroad** procesa las compras y las comprobaciones de licencia, como se describe más arriba ([política de privacidad](https://gumroad.com/privacy)).\n• **Las tipografías están autoalojadas.** La app sirve las tipografías Cormorant Garamond y Jost desde nuestro propio sitio y **no hace ninguna petición a Google Fonts** ni a ningún tercero para las tipografías ([licencias de las tipografías](/fonts/OFL.txt)).\n• **No se usa ningún servicio de analítica, publicidad ni seguimiento.**",
    },
    {
      p: "**No activo:** el código contiene un componente de inicio de sesión inactivo (Supabase) de un diseño anterior — está apagado y **no se le envía ningún dato**. La integración de la membresía de Substack mencionada arriba está planeada, todavía no activa.",
    },

    { h: "Cookies y almacenamiento esencial en el dispositivo" },
    {
      p: "The Quiet Minute **no usa cookies de publicidad ni de seguimiento entre sitios**. El almacenamiento que sí usa — la caché del service worker y el almacenamiento local — existe únicamente para ofrecerte la app que pediste: uso sin conexión, recordar tu desbloqueo y tu idioma, y guardar tus registros cuando tú lo decides. No implica ningún seguimiento y se queda en tu dispositivo, y puedes borrarlo cuando quieras.",
    },

    { h: "Por qué tratamos datos, y la base jurídica" },
    { p: "Como casi no guardamos nada, hay poco que tratar por nuestra parte:" },
    {
      p: "• **Hacer funcionar y proteger el sitio** (datos técnicos de la petición en Vercel) — nuestro *interés legítimo* en ofrecer un servicio funcional y seguro.\n• **Verificar tu compra** (tu clave de licencia, enviada a nuestro punto de verificación y a Gumroad) — para *ejecutar el contrato* del acceso de pago que compraste, y nuestro *interés legítimo* en evitar usos indebidos.\n• **El pago** — gestionado por Gumroad como Merchant of Record bajo sus propias bases jurídicas.\n• **El contenido y los ajustes en tu dispositivo** (registros, calendario, idioma) — guardados *por iniciativa tuya* para ofrecerte las funciones que usas; esto se queda en tu dispositivo y no lo tratamos nosotros.",
    },
    {
      p: "No usamos tus datos para publicidad ni para elaboración de perfiles, y no los vendemos.",
    },

    { h: "Cuánto tiempo se conservan los datos" },
    {
      p: "• **En tu dispositivo:** mientras tú los conserves — hasta que los borres o tu navegador los elimine. No fijamos ningún plazo de conservación porque no tenemos ninguna copia.\n• **Registros de compra:** Gumroad los conserva bajo su propia política. Naomi conserva la información de compra necesaria para cumplir obligaciones legales (como la conservación de registros fiscales y contables) durante el tiempo que exige la ley, y no más.\n• **Registros del servidor:** Vercel conserva los registros técnicos bajo su propia política.",
    },

    { h: "A dónde van tus datos" },
    {
      p: "Las únicas partes que reciben datos personales son nuestros proveedores: **Vercel** (alojamiento) y **Gumroad** (pagos y verificación de licencias). No vendemos ni compartimos tus datos con nadie más.",
    },
    {
      p: "Vercel y Gumroad tienen su sede en los Estados Unidos y pueden tratar datos fuera del Espacio Económico Europeo. Cuando eso ocurre, la intención es que esas transferencias se amparen en **garantías adecuadas** — por ejemplo las Cláusulas Contractuales Tipo de la UE o el Marco de Privacidad de Datos UE–EE. UU. — tal como se expone en la propia política de privacidad de cada proveedor.",
    },

    { h: "Tus derechos" },
    {
      p: "Según el RGPD, tienes derecho a **acceder** a tus datos, **rectificarlos**, **suprimirlos**, **limitar** su uso u **oponerte** a él, a la **portabilidad de los datos** y a **retirar tu consentimiento**. Como casi todo está en tu propio dispositivo:",
    },
    {
      p: "• Puedes **ver y borrar** tus registros y otros datos locales directamente en la app (*borrar todos los datos*) o desde los ajustes de tu navegador — sin necesidad de solicitarlo.\n• Para cualquier cosa que tenga Naomi (tu información de compra, a través de Gumroad), escribe a **[hello@naomietnel.com](mailto:hello@naomietnel.com)** — para acceder, corregir, suprimir cuando sea posible, o pedir una copia. Los registros de pago que deben conservarse por razones legales no siempre pueden suprimirse a petición, pero su uso se limita a esa finalidad.",
    },
    {
      p: "Si estás en la UE/EEE y algo no te convence, puedes reclamar ante tu autoridad de protección de datos — en los Países Bajos, la [Autoriteit Persoonsgegevens](https://autoriteitpersoonsgegevens.nl).",
    },

    { h: "Menores" },
    { p: "The Quiet Minute no está dirigida a menores de 16 años." },

    { h: "Cambios" },
    {
      p: "Si esta declaración cambia, actualizaremos la fecha de la parte superior y señalaremos con claridad cualquier cosa importante.",
    },

    { h: "Contacto" },
    {
      p: "**Naomi Etnel** — responsable del tratamiento (KvK 42083997)\nthequietminute.app · **[hello@naomietnel.com](mailto:hello@naomietnel.com)**",
    },
  ],
};
