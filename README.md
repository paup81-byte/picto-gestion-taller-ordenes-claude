# PICTO Órdenes

Gestión de órdenes de trabajo de PICTO Rotulación.

- Web: https://gestion-taller-picto.netlify.app (Netlify publica automáticamente cada cambio de la rama `main`).
- Base de datos e inicio de sesión: Firebase (proyecto `gestor-taller-picto-ok`).
- `index.html`, `app.js`, `app.css`: la aplicación.
- `shim.js`: conexión con Firebase, Google (Calendar, Drive, Gmail) y Gemini.
- `config.js`: datos públicos del proyecto (no contiene secretos).
- `firestore.rules`: reglas de seguridad (se pegan en Firebase › Firestore › Reglas).
