//Importa o Model de alunos.
import AlunoModel from "../model/aluno-model.js";
/**
 * O controller recebe as requisições encaminhadas pelo
 * Router, chama o Model e produz a resposta.
 */
const AlunoController = {
    
    listar(req, res) {
        const alunos = AlunoModel.listar();

        return res.status(200).json({
            total: alunos.length,
            dados: alunos
        });
    },

    /** 
     * Consulta um aluno pelo Id.
     * GET /api/alunos/:id
     */
    buscarPorId(req,res) {
        //Recupera o ID enviado na URL.
        const id = req.params.id;
        //solicita a consulta ao Model.
        const resultado =
            AlunoModel.buscarPorId(id);

        //Trata o aluno não encontrada.
        if (!resultado.sucesso) {
            return res
                .status(resultado.status)
                .json({
                    sucesso:false,
                    mensagem: resultado.mensagem
                });
        }

        // Envia o aluno encontrado.
        return res.status(200).json({
            sucesso: true,
            dados: resultado.aluno
        });
    },

    /**
     * Cadastra um aluno.
     * POST /api/alunos
     */
    cadastrar(req, res) {
        /**
         * express.json() já converteu o JSON
         * recebido para um objeto JavaScript.
         * 
         * O resultado está disponivel em req.body.
         */
        const dados = req.body;

        //encaminha os dados ao Model.
        const resultado = AlunoModel.cadastrar(dados);

        /**
         * verifica se o Model encontrou
         * algum problema de validação.
         */
        if(!resultado.sucesso) {
            return res.status(resultado.status).json({
                sucesso: false,
                mensagem: resultado.mensagem
            });
        }

        // quando aluno é criado com sucesso retorna 201.
        return res.status(201).json({
            sucesso: true,
            mensagem: "Aluno cadastrado com sucesso.",
            dados: resultado.aluno
        });
    },

    /**
     * atualizar um aluno.
     *
     * PUT /api/alunos/:id
     */
    atualizar(req, res) {
        // O ID vem da URL.
        const id = req.params.id;
        //Os novos dados vêm do corpo JSON.
        const dados = req.body;
        // Solicita a atualização ao Model.
        const resultado = AlunoModel.atualizar(id, dados);

        if (!resultado.sucesso) {
            return res.status(resultado.status).json({
                sucesso: false,
                mensagem: resultado.mensagem
            });
        }

        return res.status(200).json({
            sucesso: true,
            mensagem: "Aluno atualizado com sucesso.",
            dados: resultado.aluno
        });
    },

    /**
     * Exclui um aluno.
     * 
     * DELETE /api/alunos/:id
     */
    remover(req, res) {
        // Recupera o ID informado na URL.
        const id = req.params.id;
        //solicira a exclusão ao MODEL.
        const resultado = AlunoModel.remover(id);

        if (!resultado.sucesso) {
            return res
                .status(resultado.status)
                .json({
                    sucesso: false,
                    mensagem: resultado.mensagem
                });
        }

        return res.status(200).json({
            sucesso: true,
            mensagem: "Aluno excluido com sucesso.",
            dados: resultado.aluno
        });
    }
};

export default AlunoController;
