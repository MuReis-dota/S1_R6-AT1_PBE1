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

    selecionaClientesPorID: async (id) => {
        const sql = 'SELECT * FROM clientes WHERE id_cliente=?;';
        const [rows] = await pool.query(sql, [id]);
        return rows;
    },

    alterarCliente: async (pID, pNome, pCpf) => {
        const sql = 'UPDATE clientes SET nomeCliente=?, cpfCliente=? WHERE id_cliente=?;';
        const values = [pNome, pCpf, pID];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

    deleteCliente: async (pID) => {
        const sql = "DELETE FROM clientes WHERE id_cliente=?;";
        const values = [pID];
        const [rows] = await pool.query(sql, values);
        return rows;
    }

}

module.exports = { clienteModel };