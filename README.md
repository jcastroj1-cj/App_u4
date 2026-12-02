# Inventario de Computadores (React + Vite + Supabase, PWA)

1. Crea un proyecto gratis en https://supabase.com y ejecuta `supabase.sql` en el SQL Editor.
2. Copia `.env.example` a `.env` y pon la URL y la anon key (Project Settings > API).
3. En Supabase > Authentication > URL Configuration agrega a "Redirect URLs":
   `http://localhost:5173/reset` y la URL de tu despliegue + `/reset`.
4. `npm install` y `npm run dev` (abre desde el celular con la IP que muestra Vite, misma red Wi-Fi).
5. Despliegue gratis: Vercel o Netlify (agrega las dos variables VITE_ en el panel).
   Abre la URL en el celular > menú del navegador > "Instalar app / Añadir a pantalla de inicio".

## App Android (APK) con Capacitor
Requisitos: Node 20+, Android Studio (última versión) con su JDK incluido.

1. Completa `.env` (incluye `VITE_WEB_URL` con la URL donde publicaste la web).
2. `npm install`
3. `npm run android` — compila la web, la copia al proyecto Android y abre Android Studio.
4. Espera a que Gradle termine de sincronizar. En Android Studio:
   - Probar: conecta el celular (depuración USB) o crea un emulador y pulsa ▶ Run.
   - APK: menú **Build > Build Bundle(s) / APK(s) > Build APK(s)**. Sale en
     `android/app/build/outputs/apk/debug/app-debug.apk`.
5. Pasa el APK al celular y permite "instalar apps desconocidas".

Cada vez que cambies código React: `npm run sync` (o `npm run android`) y vuelve a generar.
El enlace del correo de recuperación abre la web publicada: ahí se crea la clave nueva y luego se inicia sesión en la app.
