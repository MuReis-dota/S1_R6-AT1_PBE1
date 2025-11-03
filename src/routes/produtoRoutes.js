const express = require('express');
const produtoRoutes = express.Router();

const {produtoController} = require('../controllers/produtoController');

produtoRoutes.get('/produtos', produtoController.buscarProdutoPorID);
produtoRoutes.get('/produtos/:idProduto', produtoController.buscarProdutoPorID);
produtoRoutes.post('/produtos', produtoController.incluirProduto);
produtoRoutes.put('/produtos/:idProduto', produtoController.atualizarProduto);
produtoRoutes.delete('/produtos/:idProduto', produtoController.excluirProduto);


module.exports = {produtoRoutes};