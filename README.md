# Inventario de Computadores

Aplicación para administrar un inventario de computadores y los usuarios que la usan. La hice como ejercicio de la unidad 4 y funciona de tres formas con el mismo código: como página web, como app instalable desde el navegador (PWA) y como **APK** para Android.

- **Web publicada:** https://app-u4.onrender.com
- **Código fuente:** https://github.com/jcastroj1-cj/App_u4
- **APK:** carpeta [`apk/`](./apk) de este repositorio (`app-debug.apk`)

Autor: [Jean Carlos Castro Jinete]

---

## Qué hace

La app maneja dos tablas, **usuario** y **computadores**:

| Requisito | Cómo quedó |
|---|---|
| Base de datos gratuita en internet | PostgreSQL en Supabase (plan gratis) |
| CRUD de las 2 tablas | Crear, listar, editar y eliminar, en las pestañas *Equipos* y *Usuarios* |
| 2 reportes parametrizados por tabla | Equipos: por marca y rango de precio, y por categoría, RAM mínima y tipo de disco. Usuarios: por rol y texto, y por rango de fechas |
| Login | Registro e inicio de sesión con Supabase Auth. Sin sesión no se ve nada |
| Recordatorio de clave por email | "¿Olvidaste tu clave?" manda un correo con un enlace para crear una clave nueva |



Campos de la tabla `computadores`: marca, categoría, marca de CPU, velocidad de CPU, tecnología y capacidad de RAM, tecnología y capacidad de disco, puertos USB, puertos HDMI, marca del monitor, pulgadas y precio.

## Tecnologías

- React 18 + Vite
- Supabase (PostgreSQL + autenticación)
- React Router
- vite-plugin-pwa (para poder instalarla desde el navegador)
- Capacitor (para generar el APK de Android)

---

## Cómo instalarla y correrla

### Lo que necesitas tener instalado
- [Node.js](https://nodejs.org) 20 o superior (yo uso una versión más nueva)
- [Git](https://git-scm.com)
- [Android Studio](https://developer.android.com/studio), solo si vas a generar el APK
- Una cuenta gratis en [Supabase](https://supabase.com)

### 1. Descargar el código
```bash
git clone https://github.com/jcastroj1-cj/App_u4.git
cd App_u4
npm install
```

### 2. Crear la base de datos
1. Entra a Supabase y crea un proyecto nuevo.
2. Cuando esté listo, abre **SQL Editor**.
3. Copia todo el contenido del archivo [`supabase.sql`](./supabase.sql), pégalo y pulsa **Run**.

Eso crea las tablas `usuario` y `computadores`, las reglas de seguridad y un disparador que agrega una fila en `usuario` cada vez que alguien se registra.

### 3. Configurar las claves
Copia `.env.example` y llámalo `.env`. Ábrelo y llena los valores con los de tu proyecto de Supabase (botón **Connect** o **Settings → API Keys**):

```


---

## Publicarla en internet

Subí la web a Render como **Static Site** (no como Web Service). La configuración fue:

| Campo | Valor |
|---|---|
| Build Command | `npm install && npm run build` |
| Publish Directory | `dist` |
| Variables de entorno | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` y `VITE_WEB_URL` |
| Rewrite (en *Redirects/Rewrites*) | `/*` → `/index.html` |

Las variables se incluyen al compilar, así que si las cambias hay que volver a desplegar. Con eso, cada `git push` actualiza la web sola.

En Supabase, dentro de *Authentication → URL Configuration*, pon la dirección de la web como **Site URL** y agrega esa dirección y esa dirección con `/reset` al final en **Redirect URLs**. Sin esto, el correo de recuperación no funciona.

---

## APK para Android

### Si solo quieres instalarlo
1. Descarga [`apk/app-debug.apk`](./apk/app-debug.apk) en el celular.
2. Ábrelo. Android te pedirá permiso para **instalar apps de origen desconocido**; actívalo para el navegador o el administrador de archivos que estés usando.
3. Instala y abre **Inventario Computadores**.

Es un APK de depuración, suficiente para probarlo e instalarlo en cualquier celular. No está firmado para Play Store.

### Si quieres generarlo tú
1. Ten listo el `.env` con las tres variables (paso 3 de arriba).
2. En la carpeta del proyecto ejecuta:
   ```bash
   npm run android
   ```
   Eso compila la web, la copia al proyecto Android y abre Android Studio.
3. Espera a que termine la sincronización de Gradle (la primera vez tarda).
4. En el menú **Build** elige **Generate APKs** (en versiones anteriores: *Build Bundle(s) / APK(s) → Build APK(s)*).
5. El archivo queda en:
   ```
   android/app/build/outputs/apk/debug/app-debug.apk
   ```

Algunas cosas que me tocaron descubrir:
- El APK **no se actualiza solo**. Cada vez que cambies código, repite `npm run android`, genera el APK de nuevo, **desinstala el anterior** del celular e instala el nuevo.
- Mejor tener el proyecto en una ruta sin espacios ni paréntesis, por ejemplo `C:\proyectos\App_u4`. Gradle a veces falla con rutas raras.
- No necesitas el emulador. Se puede generar el APK y probarlo directo en un celular real.

---

## Estructura del proyecto

```
src/
├── lib/            conexión a Supabase y formato de valores
├── context/        sesión del usuario (login, registro, recuperar clave)
├── components/     Layout, CrudPage (CRUD genérico) y ReportPage (reportes)
└── pages/          Login, recuperación de clave, Equipos, Usuarios y Reportes
android/            proyecto de Android Studio generado por Capacitor
apk/                APK listo para instalar
supabase.sql        script para crear la base de datos
```

Para no repetir código, el CRUD y los reportes son componentes genéricos: cada tabla solo declara sus campos y sus filtros.

## Notas finales

- Los usuarios que ves en la pestaña *Usuarios* son los de la tabla `usuario`. Quien quiera iniciar sesión debe registrarse desde **Crear una cuenta**; un usuario agregado solo desde esa pestaña no tiene clave.
- Web, APK y versión local comparten la misma base de datos: lo que se guarda desde un lado se ve en los otros.
- El `.env` no se sube a GitHub (está en `.gitignore`), así que quien clone el proyecto debe crear el suyo.
