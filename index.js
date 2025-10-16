const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.json());

// Adicionando o middleware de CORS para permitir a comunicação do front-end
const cors = require('cors');
app.use(cors());


app.get('/', (req, res) => {
    res.send('API de gerenciamento de tarefas do ON!'); // rota que irá verificar se a API esta no ar 
});

// Banco de dados local do programa 
let task = [
    {
        id: 1,
        titu: "Fazer uma atividade de API",
        desc: "Fazer uma atividade sobre a documentação de uma API no Postman",
        stat: "Feito",
        data_made: new Date().toISOString(),
        data_update: new Date().toISOString()
    },
    {
        id: 2,
        titu: "Resolver os problemas da Plataforma SAGA",
        desc: "Fazer as demandas que estão no clickup e colocar o grupo na plataforma saga",
        stat: "Em andamento",
        data_made: new Date().toISOString(),
        data_update: new Date().toISOString()
    }
];

let nexID = 3;


//Criando as Rotas da API endpoints 

//ver as atividades
app.get('/v1/task', (req, res) =>{
    res.status(200).json(task);
})

//ver uma atividade especifica
app.get('/v1/task/:id', (req, res) => {
    const idDaTarefa = parseInt(req.params.id);
    const tarefa = task.find(t => t.id === idDaTarefa);

    if (tarefa) { 
        res.status(200).json(tarefa);
    } else {
        res.status(404).json({ erro: "Tarefa não encontrada" });
    }
});

//criar uma task  
app.post('/v1/task', (req, res) => {
    const { titu, desc } = req.body; 
    if (!titu) {
        return res.status(400).json({ erro: "O campo título é obrigatório" });
    }
    const novatask = {
        id: nexID++,
        titu: titu,
        desc: desc || "",
        stat: "pendente", 
        data_made: new Date().toISOString(),
        data_update: new Date().toISOString()
    };
    task.push(novatask);
    res.status(201).json(novatask);
});

//atualizar uma task
app.put('/v1/task/:id', (req, res) => {
    const idDaTarefa = parseInt(req.params.id);
    const tarefaIndex = task.findIndex(t => t.id === idDaTarefa);
    if (tarefaIndex === -1) {
        return res.status(404).json({ erro: "Tarefa não encontrada" });
    }

    const { titu, desc, stat } = req.body;
    if (titu) task[tarefaIndex].titu = titu;
    if (desc) task[tarefaIndex].desc = desc;
    if (stat) task[tarefaIndex].stat = stat;
    task[tarefaIndex].data_update = new Date().toISOString();
    
    res.status(200).json(task[tarefaIndex]);
});
//deletar uma task
app.delete('/v1/task/:id', (req, res) => {
    const idDaTarefa = parseInt(req.params.id);
    const tarefaIndex = task.findIndex(t => t.id === idDaTarefa);

    if (tarefaIndex === -1) {
        return res.status(404).json({ erro: "Tarefa não encontrada" });
    }
    task.splice(tarefaIndex, 1);
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`Servidor na porta http://localhost:${PORT}`); // iniciar o servidor 
});
