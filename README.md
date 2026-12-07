# Sistema Acadêmico DS II

Projeto integrador da disciplina Desenvolvimento para Servidores II.

## Desenvolvedor: 

Nome: Renan de Arruda Felix
RA: 2650832413020
Turma: Sistemas para Internet

## Objetivo

Desenvolver gradualmente uma aplicação web para cadastro de alunos, diciplinas, usuários e lançamento de notas.

## Versão atual

Versão 2.0 - CRUD completo de alunos (cadastrar, listar, consultar, atualizar e excluir) com os dados salvos no MySQL.

## 🗄️ Instruções para preparar o banco de dados

1. Inicie o MySQL (pelo XAMPP, MySQL Workbench ou serviço do Windows).

2. Execute o script database/schema.sql. Ele cria o banco sistema_academico e a tabela alunos.
    Pelo terminal, na raiz do projeto:
    mysql -u root -p < database/schema.sql

    Ou abra o arquivo no MySQL Workbench / phpMyAdmin e execute.

## ⚙️ Instruções para executar o backend

O backend da aplicação foi desenvolvido em Node.js. Para inicializá-lo, siga os passos abaixo no Terminal do Visual Studio ou no CMD da maquina:

1. Abra o terminal e navegue até a pasta do backend:
   cd backend

2. Instale as dependências do projeto (caso ainda não tenha feito):
    npm install

3. Crie o arquivo .env a partir do exemplo e coloque a senha do seu MySQL em DB_PASSWORD:
    copy .env.example .env

    O arquivo .env não é enviado ao GitHub (está no .gitignore).

4. Inicie o servidor em modo de desenvolvimento:
    npm run dev

O terminal vai mostrar:
    Conexão com o MySQL realizada com sucesso.
    Servidor disponível em http://localhost:3000

Se aparecer "Não foi possível conectar ao MySQL", confira se o MySQL está ligado e se os dados do .env estão corretos.

## 💻 Instruções para executar o frontend

1. Abra a aba de extensões do VS Code no menu lateral esquerdo (ou aperte Ctrl + Shift + X) Pesquise por Live Server e clique em Install se não o tiver.

2. Agora, vá no seu arquivo index.html.
    Você tem duas opções para rodar:
        Clique com o botão direito em qualquer lugar do código HTML e escolha "Open with Live Server".
        
        Ou olhe bem no canto inferior direito da tela do VS Code, na barra azul, e clique num botãozinho escrito "Go Live".

3. O seu navegador padrão vai abrir automaticamente com a página funcionando.

Nota: O backend deve estar em execução no terminal simultaneamente para que o frontend consiga gravar e buscar os dados via fetch.

## Relação dos endpoints disponíveis

A comunicação com a API é feita através do endereço base http://localhost:3000/api.

GET /api/health:
 Descrição: Verifica a disponibilidade e integridade do servidor.
 Resposta (200 OK): {"status": "ok", "mensagem": "Servidor Express funcionando."}.

GET /api/alunos:
 Descrição: Retorna a lista completa de alunos cadastrados.
 Resposta (200 OK): Array de objetos JSON contendo os dados dos alunos.

GET /api/alunos/:id:
 Descrição: Consulta um aluno pelo ID.
 Resposta (200 OK): Objeto JSON com os dados do aluno.
 Erros: 400 (ID inválido) e 404 (aluno não encontrado).

POST /api/alunos:
 Descrição: Cadastra um novo aluno na base de dados.
 Resposta (201 Created): Objeto JSON com os dados do aluno cadastrado.
 Erros: 400 (campos obrigatórios ou e-mail inválido) e 409 (RA duplicado).

PUT /api/alunos/:id:
 Descrição: Atualiza os dados de um aluno.
 Resposta (200 OK): Objeto JSON com os dados atualizados.
 Erros: 400, 404 e 409 (RA já usado por outro aluno).

DELETE /api/alunos/:id:
 Descrição: Exclui um aluno.
 Resposta (200 OK): Objeto JSON com os dados do aluno excluído.
 Erros: 400 e 404.

Exemplo de corpo JSON para POST e PUT:

    {
        "ra": "2026001",
        "nome": "Aluno Teste",
        "email": "aluno.teste@email.com",
        "curso": "SI",
        "turma": "5 semestre"
    }

## Como encontrar as evidencias?

Na raiz do App tem uma pasta escrita docs:

- docs/evidencias: fotos documentando os testes no Insomnia, o frontend, o servidor conectado ao MySQL e a persistência dos dados.
- docs/insomnia: coleção do Insomnia exportada com todos os testes da API (pode ser importada no Insomnia).

## Tecnologias previstas

- HTML
- CSS
- JavaScript
- Node.js
- Express
- MySQL
- JWT
- Git e GitHub

## Estrutura

- frontend: interface da aplicação (Model, View, Service e Controller)
- backend: API e regras do servidor
    - src/routes: rotas da API (Router)
    - src/controller: recebe as requisições HTTP e envia as respostas
    - src/service: coordena as regras de cada operação
    - src/model: normaliza e valida os dados
    - src/repository: executa os comandos SQL
    - src/config: conexão com o MySQL
- database: scripts do banco de dados (schema.sql)
- docs: documentação, evidências e coleção do Insomnia