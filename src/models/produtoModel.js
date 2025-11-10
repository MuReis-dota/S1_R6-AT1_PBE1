const pool = require('../config/db');

const produtoModel = {
    //selecionar todos os produtos
    /**
     * Seleciona todos os produtos cadastrados na tabela
     * @async
     * @function selecionarTodos
     * @returns Retorna o resultado com um array de objetos, cada objeto representa um registro da tabela
     * 
     * @example
     * const produtos = await produtoModel.selecionarTodos();
     * console.log(produtos);
     * //saida esperada
     * [
     *          {id_produto: 1, descricao: 'Teclado', valor: 150.00},
     *          {id_produto: 2, descricao: 'Mouse', valor: 399.99}
     * ]
     *      */
    selecionarTodos: async () => {
        const sql = 'SELECT * FROM produtos;';
        const [rows] = await pool.query(sql);
        return rows;
    },/**
     * @async
     * @param {number} pID Identificador que deve ser pesquisado no banco de dados 
     * @returns {Promise<array<object>>}
     * 
     * @example
     * const produto = await produtoModel.selecionarPorId(1);
     * console.log(produto);
     * //saida esperada
     * [
     *      {id_produto: 1, descricao: 'Teclado', valor: 150.00}
     * ] 
     */
    selecionarPorID: async (pID) => {
        const sql = 'SELECT * FROM produtos WHERE id_produto = ?;';
        const values = [pID];
        const [rows] = await pool.query(sql, values);
        return rows;z
    },
    /**
     * Inclui um item novo no banco de dados
     * @param {string} pDescricao 
     * @param {number} pValor 
     * @returns {Promise<object>>} Retorna um objeto contendo propriedades que representam as informações do comando executado
     * @example
     * const produtos = await produtoModel.inserirProduto('Produto teste', 16.90);
     * //saida
     * "result": {
        "fieldCount": 0,
        "affectedRows": 1,
        "insertId": 2,
        "info": "",
        "serverStatus": 2,
        "warningStatus": 0,
        "changedRows": 0
    }
     */
    inserirProduto: async (pDescricao, pValor) => {
        const sql = 'INSERT INTO produtos (descricao, valor) VALUES (?,?)';
        const values = [pDescricao, pValor];
        const [rows] = await pool.query(sql, values);
        console.log(rows);
        return rows;
    },
    /**
     * Altera um item existente no banco de dados
     * @param {number} pID
     * @param {string} pDescricao
     * @param {number} pValor 
     * @returns {Promise<object>} Retorna um objeto contendo propriedades que representam as informações do comando executado
     * @example
     * const produtos = await produtoModel.inserirProduto(1, 'Produto teste', 16.90);
     * //saida
     * "result": {
        "fieldCount": 0,
        "affectedRows": 1,
        "insertId": 0,
        "info": "",
        "serverStatus": 2,
        "warningStatus": 0,
        "changedRows": 1
    }
     */
    alterarProduto: async (pID, pDescricao, pValor) => {
        const sql = 'UPDATE produtos SET descricao=?, valor=? WHERE id_produto=?;';
        const values = [pDescricao, pValor, pID];
        const [rows] = await pool.query(sql, values);
        return rows;
    },
    deleteProduto: async (pID) => {
        const sql = "DELETE FROM produtos WHERE id_produto=?;";
        const values = [pID];
        const [rows] = await pool.query(sql, values);
        return rows;
    }
}

module.exports = { produtoModel };