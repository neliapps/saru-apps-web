---
title: Cómo cargar tus credenciales en Saru Apps
slug: credenciales
url: /biblioteca-de-ayuda/credenciales
category: Publicar tu app
summary: Las claves de Apple, la invitación a Google Play y el proyecto de Firebase: lo que nos permite construir y publicar tu app sin que compartas contraseñas.
updated: 2026-12-14
---

# Cómo cargar tus credenciales en Saru Apps

Es parte de la guía [Cómo publicar tu app](/biblioteca-de-ayuda/publicar-tu-app). Antes necesitas tus cuentas de [Apple Developer](/biblioteca-de-ayuda/cuenta-de-apple) y de [Google Play](/biblioteca-de-ayuda/cuenta-de-google-play).

Son los accesos que necesitamos para construir, firmar y publicar tu app desde tus cuentas. Se cargan en el panel, en **Publicar → Requisitos**.

<a id="apple"></a>
## Apple

<a id="clave-api-apple"></a>
### 1. Crea la clave de la API (para que podamos publicar)

Con esta clave podemos construir y enviar tu app **sin que compartas tu contraseña**. Puedes revocarla cuando quieras.

1. Entra a [App Store Connect](https://appstoreconnect.apple.com/) → **Usuarios y acceso** → pestaña **Integraciones** → **App Store Connect API**.
2. La primera vez tienes que tocar **Solicitar acceso** y aceptar los términos. Solo lo puede hacer el titular de la cuenta. Apple suele aprobarlo al momento.
3. En **Claves de equipo**, toca **+** (Generar clave de API).
4. Nombre: `Saru Apps`. Acceso: **Admin**. Toca **Generar**.
   - Tiene que ser una **clave de equipo** con acceso **Admin**. Las claves "individuales" o con otro acceso no permiten firmar la app.
5. Descarga el archivo **.p8** (se llama `AuthKey_XXXXXXXXXX.p8`). **Apple lo deja descargar una sola vez**: guárdalo en un lugar seguro.
6. Anota el **Issuer ID**, que aparece arriba de la lista de claves, y el **Key ID** de la clave que creaste.

<!-- CAPTURA PENDIENTE: App Store Connect > Usuarios y acceso > Integraciones > App Store Connect API, con el botón "+" y la columna Key ID marcados. Requiere una cuenta de Apple Developer. -->

<a id="clave-notificaciones-apple"></a>
### 2. Crea la clave de notificaciones (APNs)

Las notificaciones push en iPhone necesitan una clave aparte.

1. Entra a [Certificates, Identifiers & Profiles → Keys](https://developer.apple.com/account/resources/authkeys/list) y toca **+**.
2. Nombre: `Notificaciones`. Marca **Apple Push Notifications service (APNs)** y toca **Configure**: elige el entorno **Sandbox & Production** y el alcance **Team Scoped (All Topics)**. Guarda.
3. Toca **Continue** → **Register** → **Download**. Otra vez: el .p8 se descarga **una sola vez**.
4. Anota el **Key ID** de esta clave.

<!-- CAPTURA PENDIENTE: developer.apple.com > Certificates, Identifiers & Profiles > Keys > Register a New Key, con "Apple Push Notifications service (APNs)" marcado. Requiere una cuenta de Apple Developer. -->

### 3. Carga los datos en el panel

1. Busca tu **Team ID** en [developer.apple.com/account](https://developer.apple.com/account) → **Membership details** (son 10 caracteres).
2. En el panel, en **Publicar → Requisitos → Cuenta de Apple Developer**, completa Team ID, Issuer ID y los dos Key ID, y sube los dos archivos .p8. Si los archivos conservan el nombre original (`AuthKey_XXXXXXXXXX.p8`), el Key ID se completa solo.
3. Toca **Verificar con Apple**. Probamos la clave con Apple en el momento y te decimos si falta algo.

![Formulario de claves de Apple en el panel](img/panel-apple.png)

**Si la verificación falla**

| Mensaje | Qué hacer |
|---|---|
| "Apple rechazó la clave" | Revisa el Issuer ID y que el archivo .p8 corresponda al Key ID que escribiste. |
| "La clave no tiene acceso Admin" | Crea otra clave de equipo, esta vez con acceso **Admin**, y súbela. |
| "Subiste la misma clave dos veces" | La de notificaciones es otra clave, creada en *Certificates, Identifiers & Profiles → Keys* (paso 2). |

Guardamos las claves **cifradas** y solo las usamos para construir, firmar y enviar tu app.

<a id="google-play"></a>
## Google Play: invítanos a tu cuenta

No hace falta que crees la app en Play Console: la creamos nosotros.

1. En Play Console, entra a **Usuarios y permisos** → **Invitar usuarios nuevos**.
2. Escribe el email de **nuestro equipo**. Lo ves en el panel, con un botón para copiarlo.
3. En **Permisos de la cuenta**, marca **Administrador**.
4. Toca **Invitar usuario**.
5. Repite lo mismo con el email de **publicación automática**, que también figura en el panel.

![Emails para invitar en Google Play](img/panel-google.png)

<!-- CAPTURA PENDIENTE: Play Console > Usuarios y permisos > Invitar usuarios nuevos, con el campo de email y el permiso "Administrador". Requiere una cuenta de Google Play. -->

En el panel, activa **Ya creé la cuenta e invité a los dos emails**. Verificamos el acceso cuando subimos la primera versión.

<a id="firebase"></a>
## Firebase: el proyecto de las notificaciones

Firebase es el servicio de Google que usamos para enviar las **notificaciones push** de tu app. **Es gratis.** El proyecto queda a tu nombre.

1. Entra a la [consola de Firebase](https://console.firebase.google.com/) con tu cuenta de Google (puede ser la misma de Google Play).
2. Toca **Crear un proyecto** y ponle el nombre de tu tienda. Google Analytics es opcional: puedes desactivarlo.
3. Cuando el proyecto esté listo, toca el engranaje ⚙ → **Configuración del proyecto** → pestaña **Usuarios y permisos**.
4. Toca **Agregar miembro**, escribe el email de **nuestro equipo** (está en el panel) y elige el rol **Propietario**.
5. Vuelve a la pestaña **General** y copia el **ID del proyecto** (por ejemplo, `mi-tienda-1a2b3`).
6. En el panel, pega el ID en **Proyecto de Firebase** y toca **Guardar**.

![Proyecto de Firebase en el panel](img/panel-firebase.png)

<!-- CAPTURA PENDIENTE: Firebase > Configuración del proyecto > Usuarios y permisos > Agregar miembro, con el rol "Propietario". Requiere iniciar sesión con una cuenta de Google. -->

Nosotros registramos tu app de iPhone y de Android en el proyecto y cargamos la clave de notificaciones de Apple. No tienes que hacer nada más.
