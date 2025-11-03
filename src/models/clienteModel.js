const pool = require('../config/db');

const clienteModel = {

    SelecionaTodosClientes: async () => {
        const sql = 'SELECT * FROM clientes;';
        const [rows] = await pool.query(sql);
        return rows;
    },

    InserirCliente: async (pNome, pCpf) => {
        const sql = 'INSERT INTO clientes (nomeCliente, cpfCliente) VALUES (?,?);';
        const values = [pNome, pCpf];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

    selecionarPorCpf: async (pCpf) => {
        const sql = 'SELECT * FROM clientes WHERE cpfCliente = ?;';
        const values = [pCpf];
        const [rows] = await pool.query(sql, values);
        return rows;
    },
    
}

module.exports = { clienteModel };