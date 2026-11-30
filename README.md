# Gastos ZUMA 2.0

App de control de gastos de ZUMA Ingenieros. Se instala en el celular o la tablet, funciona sin internet y sincroniza tus datos entre equipos.

## Qué hace

- **Dos libros arriba:** tu nombre (gastos personales) y **Empresa** (gastos de empresa). Puedes agregar más empresas.
- **Registro rápido:** monto, categoría y Guardar. En empresa, también el tipo de comprobante (factura, boleta, recibo por honorarios), su número y el proveedor; calcula el IGV de las facturas.
- **Presupuesto mensual** por categoría, con avisos al 80 % y al 100 %.
- **Deudas y cuotas** con próximo vencimiento, saldo y aviso. Se pueden enviar a Google Calendar o al calendario del teléfono (.ics).
- **Comprobantes:** foto o PDF en cada gasto.
- **Reportes:** Excel y PDF por libro, con anexo de comprobantes.
- **Sincronización** entre celulares y tablet con tu cuenta (Firebase).
- **Contraseña de la app (PIN)** y desbloqueo con huella.
- **Fondos:** Perla, Blanco, Arena, Azul ZUMA, Grafito o según el teléfono.

## Conectar la sincronización (Firebase)

1. En console.firebase.google.com crea el proyecto `gastos-zuma`.
2. Authentication: activa **Correo electrónico/contraseña** y **Google**; en Dominios autorizados agrega `yoelzuasnabar.github.io`.
3. Firestore Database: crea la base (modo producción) y publica estas reglas:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

4. Registra una app web y copia su `firebaseConfig` en `fbconfig.json` antes de compilar, o pégala en la app en **Ajustes › Cuenta y sincronización › Ver detalles › Conectar manualmente**.

## Publicar en GitHub Pages

Sube todos los archivos (incluida la carpeta `lib`) a un repositorio público `gastos-zuma` y activa Settings › Pages con la rama `main` y la carpeta raíz. Queda en `https://TU-USUARIO.github.io/gastos-zuma/`. Ábrelo en Chrome y toca **Instalar**.

## Versiones nuevas

Reemplaza los archivos y cambia `VERSION` en `sw.js`. La app avisa «Hay una versión nueva» y se actualiza sin perder datos.

## Datos

Los datos se guardan en el equipo y, con sesión iniciada, en tu propia base de Firebase; solo tu cuenta puede leerlos. El repositorio público solo contiene el código.

## Supervisión ZUMA (carpeta `supervision/`)

App aparte para la supervisión de la obra del complejo deportivo de Huanchos (CUI 2721153): valorizaciones, cuaderno de obra, plazo, calidad, adicionales, seguridad, informe mensual y liquidación. Tiene su propio service worker y su propio ícono; se instala desde `https://yoelzuasnabar.github.io/gastos-zuma/supervision/`. El service worker de Gastos ZUMA no atiende esa carpeta.
