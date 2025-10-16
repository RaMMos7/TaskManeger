📝 Gerenciador de Tarefas (API + Front-end)

Um projeto full-stack simples para gerenciar uma lista de tarefas. A aplicação permite criar, visualizar, editar e excluir tarefas através de uma interface web amigável que se comunica com uma API RESTful construída em Node.js.

Este projeto foi desenvolvido como um exercício prático para demonstrar a criação de uma API e sua integração com um front-end.

[Imagem da aplicação de tarefas rodando no navegador]

✨ Funcionalidades

Criar Tarefas: Adicione novas tarefas com título e descrição.

Listar Tarefas: Visualize todas as tarefas cadastradas.

Editar Tarefas: Modifique o título, a descrição e o status de uma tarefa existente.

Excluir Tarefas: Remova tarefas da lista.

Interface Simples: Front-end construído com HTML e Tailwind CSS para uma experiência limpa e responsiva.

Banco de Dados em Memória: Para simplificar, os dados são armazenados em uma variável no servidor e são reiniciados a cada vez que a aplicação é desligada.

🚀 Tecnologias Utilizadas

Back-end

Node.js: Ambiente de execução para o JavaScript no servidor.

Express.js: Framework para a construção da API e gerenciamento das rotas.

CORS: Middleware para permitir requisições entre o front-end e o back-end.

Front-end

HTML5: Estrutura da página web.

Tailwind CSS: Framework de CSS para estilização rápida e moderna (utilizado via CDN).

JavaScript (Vanilla): Manipulação do DOM e comunicação com a API (Fetch API).

⚙️ Pré-requisitos

Antes de começar, você vai precisar ter as seguintes ferramentas instaladas em sua máquina:

Node.js (que já vem com o npm)

Git (para clonar o repositório)

📦 Como Instalar e Executar

Siga os passos abaixo para rodar o projeto localmente:

Clone o repositório:

git clone [https://github.com/RaMMos7/TaskManeger.git](https://github.com/RaMMos7/TaskManeger.git)


Navegue até a pasta do projeto:

cd TaskManeger


Instale as dependências do back-end:
Este comando irá instalar o express e o cors.

npm install


Inicie o servidor da API (Back-end):

node index.js


O terminal deverá exibir a mensagem: Servidor na porta http://localhost:3000. Mantenha este terminal aberto.

Abra o Front-end:
Com o servidor rodando, abra o arquivo index.html diretamente no seu navegador.

Pronto! A aplicação estará funcionando e pronta para uso.

Endpoints da API

A API possui as seguintes rotas para o recurso /task:

Método

Rota

Descrição

GET

/v1/task

Lista todas as tarefas.

GET

/v1/task/{id}

Obtém uma tarefa específica.

POST

/v1/task

Cria uma nova tarefa.

PUT

/v1/task/{id}

Atualiza uma tarefa existente.

DELETE

/v1/task/{id}

Exclui uma tarefa.

📄 Licença

Este projeto está sob a licença MIT.
