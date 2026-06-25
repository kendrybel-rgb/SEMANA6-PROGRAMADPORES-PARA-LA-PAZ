const express = require('express');
const app = express();

// Middleware indispensable para que Express pueda entender formatos JSON en el req.body
app.use(express.json());

// Ruta 1: Registro general de datos
app.post('/registro', (req, res) => {
  const nombre = req.body.nombre;
  const mensaje = req.body.mensaje;

  res.json({
    estado: "Datos recibidos",
    nombre: nombre,
    mensaje: mensaje
  });
});

// Ruta 2: Simulación de Registro Comunitario de Incidencias
app.post('/incidencia', (req, res) => {
  const tipo = req.body.tipo;
  const descripcion = req.body.descripcion;

  res.json({
    mensaje: "Incidencia registrada",
    tipo: tipo,
    descripcion: descripcion
  });
});

// Ruta 1: Registro general de datos
app.get('/', (req, res) => {
 

  res.json({
    estado: "estado activo",
     
  });
});

// Inicialización del servidor en el puerto 3000
app.listen(3000, () => {
  console.log('Servidor ejecutándose en puerto 3000');
});