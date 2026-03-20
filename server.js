const express = require('express');
const app = express();
const puerto = 3000;

// Permite que el servidor entienda los datos que vienen del formulario HTML
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Le dice al servidor que muestre tus archivos estáticos (index.html y styles.css)
app.use(express.static(__dirname));

// --- NUESTRA "BASE DE DATOS" SIMULADA ---
// Cumple con la persistencia simple requerida para esta primera etapa
let baseDeDatosSolicitudes = [];
let contadorId = 1;

// --- REQUERIMIENTO: Enviar solicitud al backend (POST) ---
app.post('/contacto', (req, res) => {
    const { nombre, correo, asunto, mensaje } = req.body;

    // Validación básica en el servidor
    if (!nombre || !correo || !asunto || !mensaje) {
        return res.status(400).send('Faltan datos obligatorios.');
    }

    // Modelo de datos: SolicitudContacto (id, nombre, correo, asunto, mensaje, fecha)
    const nuevaSolicitud = {
        id: contadorId++,
        nombre: nombre,
        correo: correo,
        asunto: asunto,
        mensaje: mensaje,
        fecha: new Date().toLocaleString('es-CL')
    };

    // Guardamos en nuestra "base de datos" simulada
    baseDeDatosSolicitudes.push(nuevaSolicitud);

    // Respuesta visual para el usuario cuando envía el formulario
    res.send(`
        <div style="font-family: Arial; text-align: center; margin-top: 50px; color: #11590c;">
            <h2>¡Gracias ${nombre}! Tu solicitud ha sido recibida correctamente.</h2>
            <br>
            <a href="/" style="background-color: #11590c; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Volver al inicio</a>
        </div>
    `);
});

// --- REQUERIMIENTO: Permitir listar solicitudes (GET) en formato JSON ---
app.get('/solicitudes', (req, res) => {
    res.json(baseDeDatosSolicitudes);
});

// Levantar el servidor
app.listen(puerto, () => {
    console.log(`¡Servidor corriendo impecable en http://localhost:${puerto}!`);
});