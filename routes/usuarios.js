const express = require('express');
const router = express.Router();
const { login, registro, obtenerUsuario, obtenerTodosLosUsuarios } = require('../controllers/usuarioController');

router.get('/', obtenerTodosLosUsuarios);

router.get('/todos', obtenerTodosLosUsuarios);
 
router.post('/login', login);
  
router.post('/registro', registro);
 
router.get('/:id', obtenerUsuario);

module.exports = router;