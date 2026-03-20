# Kit de Arquitectura - Actividad 1.1: Programación Web

**Integrantes:** [Nombres de los 3 integrantes]

---

## 1. Diagrama de Arquitectura (Alto Nivel)
![WhatsApp Image 2026-03-19 at 6 18 56 PM](https://github.com/user-attachments/assets/11fa3acb-4234-4169-ad8b-eb6c6bdd45d7)

`![Diagrama de Arquitectura](ruta-a-la-imagen.jpg)`

**Breve explicación:**
La solución se organiza en una arquitectura cliente-servidor tradicional separada por responsabilidades. El **Cliente (Frontend)** renderiza la interfaz (HTML/CSS) y captura las interacciones del usuario. Este se comunica a través de peticiones HTTP (API REST) con el **Servidor (Backend)**, el cual concentra la lógica de negocio, valida los datos y se encarga de la comunicación con la **Base de Datos** para la persistencia de la información.

## 2. Infraestructura Propuesta
* **Ambiente Local (Desarrollo):** * **Entorno de ejecución:** Node.js.
    * **Framework de servidor:** Express.js (para el manejo de rutas y middlewares).
    * **Persistencia:** Memoria temporal (arrays) para la fase inicial de pruebas en desarrollo.
* **Despliegue Conceptual (Producción):**
    * Se propone alojar el servidor Node.js en un servicio en la nube y utilizar un motor de base de datos relacional como **PostgreSQL** para asegurar la integridad de los datos a largo plazo.

## 3. Modelo de Datos
El sistema utiliza un modelo lógico sencillo centrado en la entidad principal que recibe el formulario.

**Entidad: SolicitudContacto**
* `id` (Integer): Identificador único autoincremental (Primary Key).
* `nombre` (String): Nombre del usuario.
* `correo` (String): Correo electrónico validado.
* `asunto` (String): Motivo del contacto.
* `mensaje` (Text): Cuerpo de la solicitud.
* `fecha` (Datetime): Fecha y hora exacta de la solicitud.

## 4. Flujo Completo de una Solicitud
1.  **UI (Presentación):** El usuario ingresa a la página de bienvenida (GET `/`) y completa el formulario de contacto.
2.  **Petición HTTP:** Al hacer clic en enviar, el navegador realiza una petición `POST` a la ruta `/contacto` enviando los datos del formulario.
3.  **Backend (Lógica de negocio):** El servidor Node.js/Express recibe la petición, extrae el cuerpo (`req.body`) y realiza una validación básica de los campos obligatorios.
4.  **Datos (Persistencia):** Si la validación es exitosa, se crea el objeto `SolicitudContacto` y se almacena en la base de datos (actualmente un arreglo en memoria).
5.  **Respuesta al Usuario:** El servidor responde con un mensaje de éxito en HTML, confirmando la recepción y ofreciendo un enlace para volver al inicio. Adicionalmente, se expone la ruta `GET /solicitudes` para listar los registros en formato JSON.

## 5. Riesgos y Mejoras Identificadas
1.  **Seguridad:** Actualmente los datos viajan sin cifrar. *Mejora:* Implementar HTTPS (certificados SSL) y agregar sanitización de inputs en el backend para evitar inyección de código (XSS/SQL Injection).
2.  **Mantenibilidad:** Todo el código del servidor está en un solo archivo (`server.js`). *Mejora:* Si el sistema crece, se debe separar el código en una estructura de carpetas clara (rutas, controladores y modelos) aplicando el patrón MVC.
3.  **Escalabilidad y Persistencia:** Guardar datos en la memoria del servidor hace que se pierdan al reiniciarlo. *Mejora:* Integrar la conexión real a PostgreSQL (usando librerías como `pg` o un ORM como Sequelize) para soportar un volumen mayor de solicitudes.
