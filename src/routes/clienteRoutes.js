const express = require('express');
const clienteRoutes = express.Router();

const {clienteController} = require('../controllers/clienteController');

clienteRoutes.get('/clientes', clienteController.buscarTodosClientes);
clienteRoutes.post('/clientes', clienteController.CriacaoDeClientes);
clienteRoutes.get('/clientes/:idCliente', clienteController.buscarClientePorID);
clienteRoutes.put('/clientes/:idCliente', clienteController.editarCliente);
clienteRoutes.delete('/clientes/:idCliente', clienteController.excluirCliente);


module.exports = {clienteRoutes};