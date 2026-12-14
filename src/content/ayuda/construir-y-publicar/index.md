---
title: Cómo construir, probar y publicar tu app
slug: construir-y-publicar
url: /biblioteca-de-ayuda/construir-y-publicar
category: Publicar tu app
summary: Crear la app en App Store Connect, la versión de prueba en tu teléfono, la revisión de Apple y Google, y qué pasa después.
updated: 2026-12-14
---

# Cómo construir, probar y publicar tu app

Es parte de la guía [Cómo publicar tu app](/biblioteca-de-ayuda/publicar-tu-app). Antes, carga tus [credenciales](/biblioteca-de-ayuda/credenciales) y completa la [ficha de la app](/biblioteca-de-ayuda/ficha-de-la-app).

En **Publicar**, toca la etapa **Enviar y probar**: ahí ves si falta algo. Cuando esté todo completo, quedan dos pasos.

![Paso de envío en el panel](img/panel-enviar.png)

<a id="app-store-connect"></a>
## 1. Crea la app en App Store Connect

Apple no permite que una plataforma cree la app por ti, así que este paso lo haces tú. Son dos minutos, y en el panel te mostramos exactamente qué poner:

1. Entra a [App Store Connect → Apps](https://appstoreconnect.apple.com/apps), toca **+** y elige **Nueva app**.
2. **Plataforma**: iOS. **Nombre**: el de tu ficha. **Idioma principal**: Español.
3. **ID de paquete**: elige el identificador de tu app. Ya lo registramos en tu cuenta, así que aparece en la lista. **SKU**: el mismo identificador.
4. **Acceso de usuarios**: Acceso completo. Toca **Crear**.
5. En el panel toca **Ya la creé, verificar**. Comprobamos con Apple que la app exista.

<!-- CAPTURA PENDIENTE: App Store Connect > Apps > Nueva app, con el formulario completo (plataforma, nombre, idioma, ID de paquete, SKU). Requiere una cuenta de Apple Developer. -->

> Si el nombre ya lo usa otra app de la App Store, Apple te pide otro. Puedes agregar una palabra, por ejemplo "Mora Indumentaria Tienda", y usar el mismo nombre en la ficha.

## 2. Toca Construir mi app

Si todavía no tienes un plan activo, en este paso eliges uno. **La publicación no tiene costo extra.**

Desde aquí trabajamos nosotros, y **te avisamos por email en cada paso**.

<a id="version-de-prueba"></a>
## La versión de prueba

En 2 a 5 días hábiles te mandamos la versión de prueba para que la instales en tu teléfono antes de que la vea nadie:

- **iPhone**: instala la app **TestFlight** desde la App Store y abre el link que te aparece en el panel.
- **Android**: abre el link del panel desde tu teléfono, acepta la invitación y descarga la app desde Google Play.

Si publicas como persona física, con esta versión también empieza la [prueba cerrada de 14 días que pide Google](/biblioteca-de-ayuda/cuenta-de-google-play#prueba-cerrada-google).

Revísala con calma: tus páginas, productos, carrito y notificaciones. Después, en **Publicar**:

![Versión de prueba lista en el panel](img/panel-estado.png)

- **Aprobar y enviar a revisión**, si está todo bien.
- **Pedir cambios**, si quieres ajustar algo. Cuéntanos qué y te mandamos una nueva versión.

> Los cambios de diseño y páginas que hagas en el panel, y los de productos en Tiendanube, **se ven al instante** en la app, también en la versión de prueba. No hace falta pedir una versión nueva por eso.

<a id="revision"></a>
## La revisión de las tiendas

Enviamos la app a Apple y a Google. En el panel ves el estado de cada tienda.

| Tienda | Tiempo habitual |
|---|---|
| App Store | 1 a 3 días |
| Google Play | De unas horas a 7 días (la primera vez suele tardar más) |

Si una tienda rechaza la app o pide un cambio, **nos ocupamos nosotros** y te contamos el motivo en el panel. Si necesitamos algo de ti (por ejemplo, un dato de la ficha), te escribimos.

Cuando la app se aprueba, el estado pasa a **Publicada** y te llega un email. Desde ese momento tus clientes pueden descargarla.

<a id="despues"></a>
## Después de publicar

- **Tus cambios se ven al instante.** Páginas, banners, productos, colores y notificaciones se actualizan en la app sin pasar por las tiendas.
- **Las mejoras de la app las hacemos nosotros.** Cuando sumamos funciones nuevas, actualizamos tu app sin que hagas nada.
- **Renueva tu cuenta de Apple todos los años.** Si la membresía vence, Apple saca la app de la App Store hasta que la renueves. Te recomendamos activar la renovación automática.
- **No revoques las claves de Apple ni borres nuestras invitaciones** en Google Play y Firebase: las necesitamos para actualizar tu app.
- **Cambiar el nombre o el ícono** requiere una versión nueva en las tiendas: escríbenos y la preparamos.
