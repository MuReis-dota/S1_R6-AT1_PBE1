const { produtoModel } = require('../models/produtoModel');

const produtoController = {
    /**
     * Retorna os produtos cadastrados no banco de dados
     * Rota: GET/produtos
     * @async
     * @function buscarTodosProdutos
     * @param {*} req objeto da requisição HTTP 
     * @param {*} res objeto da resposta HTTP 
     * @returns {Promise<Array<object>>} Conteúdo com os dados da requisiçaõ
     */
    buscarTodosProdutos: async (req, res) => {
        try {
            const resultado = await produtoModel.selecionarTodos();
            if (resultado.length === 0) { //verifica se o resultado é igual a 0(zero) ou não
                return res.status(200).json({ message: 'A tabela selecionada não contém dados' });
            }
            res.status(200).json({ message: 'Resultado dos dados listados', data: resultado });
        } catch (error) {
            console.error(error); //todo erro que tiver, vai aparecer para mim
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    },
    /**
     * Retorna o produto referente ao id_produto pesquisado
     * Rota: GET /produtos/:idProduto
     * @async
     * @function buscarProdutoPorID
     * @param {Request} req Objeto da requisição HTTP 
     * @param {Response} res Objeto da resposta HTTP
     * @returns {Promise<Array<object>} Retorna objeto contendo od dados do produto pesquisado
     */

    buscarProdutoPorID: async (req, res) => {
        try {
            const id = Number(req.params.idProduto);
            if (!id || !Number.isInteger(id)) {
                res.status(400).json({ message: 'Informe um identificador(ID) válido fazendo favor' })
            }
            const resultado = await produtoModel.selecionarPorID()
            res.status(200).json({ message: 'Ocorreu um erro no servidor', })
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    },
    /**
     * Cria um novo item na base de dados
     * @param {Request} req Objeto da requisição HTTP
     * @param {Response} res Objeto da resposta HTTP
     * @function incluirProduto
     * @returns {Promise<object>} Retorna objeto contendo as informções sobre o resultado do insert
     */
    incluirProduto: async (req, res) => {
        try {
            const { descricao, valor } = req.body;

            if (!String(descricao) || descricao.length < 3 || valor <= 0) {
                return res.status(400).json({ message: 'Dados invalidos' });
            }
            const resultado = await produtoModel.inserirProduto(descricao, valor);

            if (resultado.affectedRows === 1 && resultado.insertId != 0) {
                res.status(201).json({ message: 'Registro incluido com sucesso', result: resultado })
            } else {
                throw new error('Ocorreu um erro ao incluir o registro');
            }
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    },

    atualizarProduto: async (req, res) => {
        try {
            let idProduto = Number(req.params.idProduto);
            let { descricao, valor } = req.body;

            descricao = descricao.trim();

            if (!idProduto || !descricao || !valor || typeof idProduto !== 'number' || !isNaN(descricao) || isNaN(valor) || descricao.trim().length < 3) {
                return res.status(400).json({ message: 'Verifique os dados enviados e tente novamente' });
            };

            const produtoAtual = await produtoModel.selecionarPorID(idProduto);
            if (produtoAtual.length === 0) {
                throw new error('Registro não localizado');
            }

            const novaDescricao = descricao ?? produtoAtual[0].descricao;
            const novoValor = valor ?? produtoAtual[0].valor;

            const resultado = await produtoModel.alterarProduto(idProduto, novaDescricao, novoValor);

            if (resultado.changeDows === 0) {
                throw new error('Ocorreu um ero ao atualizar o produto');

            }

            res.status(200).json({ message: 'Registro atualizado com sucesso', data: resultado });

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message })
        }
    },

    excluirProduto: async (req, res) => {
        try {
            const id = Number(req.params.idProduto);
            if(!id || !Number.isInteger(id)){
                return res.status(400).json({message: 'Forneça um ID válido'});
            }

            const produtoSelecionado = await produtoModel.selecionarPorID(id);
            console.log
            if(produtoSelecionado.length === 0){
                throw new Error("Registro não localizado");
            }else{
                const resultado = await produtoModel.deleteProduto(id);
                if(resultado.affectedRows === 1){
                    res.status(200).json({message: 'Produto excluído com sucesso', data:resultado});
                }else{
                    throw new Error("Não foi possível excluír o produto");
                }
            }


        } catch (error) {
            console.error(error);
            res.status(500).json({message:'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    }
};


module.exports = { produtoController };