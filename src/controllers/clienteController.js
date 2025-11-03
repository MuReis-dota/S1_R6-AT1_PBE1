const { clienteModel } = require('../models/clienteModel');

const clienteController = {

    buscarTodosClientes: async (req, res) => {
        try {
            const resultado = await clienteModel.SelecionaTodosClientes();
            res.status(200).json({clientes: resultado});

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    },

    CriacaoDeClientes: async (req, res) => {
        try {
            const { nomeCliente, cpfCliente } = req.body;
            if (nomeCliente.length < 3 || cpfCliente.length != 11) {
                return res.status(400).json({ message: 'Dados invalidos' });
            }
            const cpfUsado = await clienteModel.selecionarPorCpf(cpfCliente)
            if (cpfUsado.length >= 1) {
                return res.status(409).json({ message: 'Este CPF já esta sendo usado, digite outro por favor!!' })
            };
            const resultado = await clienteModel.InserirCliente(nomeCliente, cpfCliente);
            res.status(201).json({ message: 'Registro incluido com sucesso', result: resultado });

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    }
};
module.exports = { clienteController };