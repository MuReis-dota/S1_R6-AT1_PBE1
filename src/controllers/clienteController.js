const { clienteModel } = require('../models/clienteModel');

const clienteController = {

    buscarTodosClientes: async (req, res) => {
        try {
            const resultado = await clienteModel.SelecionaTodosClientes();
            res.status(200).json({ clientes: resultado });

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
    },

    buscarClientePorID: async (req, res) => {
        try {
            const id = Number(req.params.idCliente);
            if (id <= 0 || !Number.isInteger(id)) {
                res.status(400).json({ message: 'Informe um ID válido fazendo favor' })
            }
            const resultado = await clienteModel.selecionaClientesPorID(id)
            res.status(200).json({ message: resultado })
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    },

    editarCliente: async (req, res) => {
        try {
            let idCliente = Number(req.params.idCliente);
            let { nomeCliente, cpfCliente } = req.body;

            nomeCliente = nomeCliente.trim();

            if (!idCliente || !nomeCliente || !cpfCliente || typeof idCliente !== 'number' || !isNaN(nomeCliente) || isNaN(cpfCliente) || nomeCliente.trim().length < 3) {
                return res.status(400).json({ message: 'Verifique os dados enviados e tente novamente' });
            };

            const clienteAtual = await clienteModel.selecionaClientesPorID(idCliente);
            if (clienteAtual.length === 0) {
                throw new error('Registro não localizado');
            }

            const novoNomeCliente = nomeCliente ?? clienteAtual[0].nomeCliente;
            const novoCpfCliente = cpfCliente ?? clienteAtual[0].cpfCliente;

            const resultado = await clienteModel.alterarCliente(idCliente, novoNomeCliente, novoCpfCliente);

            if (resultado.changeDows === 0) {
                throw new error('Ocorreu um ero ao atualizar o produto');

            }

            res.status(200).json({ message: 'Registro atualizado com sucesso', data: resultado });

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message })
        }
    },

    excluirCliente: async (req, res) => {
        try {
            const id = Number(req.params.idCliente);
            if (!id || !Number.isInteger(id)) {
                return res.status(400).json({ message: 'Forneça um ID válido' });
            }

            const clienteSelecionado = await clienteModel.selecionaClientesPorID(id);
            console.log
            if (clienteSelecionado.length === 0) {
                throw new Error("Registro não localizado");
            } else {
                const resultado = await clienteModel.deleteCliente(id);
                if (resultado.affectedRows === 1) {
                    res.status(200).json({ message: 'Produto excluído com sucesso', data: resultado });
                } else {
                    throw new Error("Não foi possível excluír o produto");
                }
            }


        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    }

};
module.exports = { clienteController };