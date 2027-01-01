# Laboratorio Vehicular — propuesta visual

Demo estática de **Electrónica Automotriz Rojas** (rojasgps.com) para validar la pantalla del laboratorio antes de tocarla en el sitio actual. HTML, CSS y JavaScript vainilla. Se publica en GitHub Pages desde la raíz del repositorio (`index.html`).

Los textos del banco, la aguja y las lecturas son de demostración. La nota del pie lo indica. Medios de pago: confirmar en tienda antes de pasarlos a producción.

## Si migran a PHP, backend o base de datos

Hoy `lab` en `app.js` es la fuente del banco. En servidor, esa misma forma puede salir de tablas `sintomas`, `bancos` y `pruebas` (qué mide, orden, prueba recomendada).

Falta conectar:

- Agenda real (cupos, sede, confirmación). WhatsApp solo abre el chat con el texto armado.
- Precios, duración y resultado de la prueba guardados por orden de trabajo.
- Altas y edición de servicios sin tocar el front.
- Pasarela o cuentas de pago, si dejan de ser solo indicación en tienda.

## Revisión

- **Accesibilidad:** un `h1`, foco visible, síntomas en radios, pestañas con flechas, `aria-live` en la lectura, enlace de salto y `prefers-reduced-motion`. Conviene probar con lector de pantalla y teclado completo.
- **SEO:** título y descripción propios. Las cinco líneas de negocio están en el HTML. Las nueve pruebas se pintan con JavaScript: si esta URL no debe competir con rojasgps.com, agregar `noindex`. Al pasar a PHP, imprimir las pruebas en el HTML.
- **Rendimiento:** sin librerías ni fuentes externas. El costo está en CSS y un script corto. No hace falta build.
