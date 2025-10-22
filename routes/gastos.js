const express = require('express');
const router = express.Router();
const { 
  obtenerGastosPorUsuario,
  crearGasto,
  actualizarGasto,
  eliminarGasto,
  obtenerResumenGastos,
  obtenerCategorias,
  obtenerTodosLosGastos,
  obtenerGastoPorId
} = require('../controllers/gastoController');

// Ruta para obtener todos los gastos
router.get('/', obtenerTodosLosGastos);
 
router.get('/usuario/:usuarioId', obtenerGastosPorUsuario);

router.get('/usuario/:usuarioId/resumen', obtenerResumenGastos);

router.get('/categorias', obtenerCategorias);
 
router.post('/', crearGasto);

router.put('/:id', actualizarGasto);
 
router.delete('/:id', eliminarGasto);

// Ruta para obtener un gasto por ID (debe ir al final)
router.get('/:id', obtenerGastoPorId);

module.exports = router;