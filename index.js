const express = require('express');
const app = express();
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ------------------------------------------------------------------
// CONFIGURAÇÕES GLOBAIS
// ------------------------------------------------------------------

const PORT = 3000;
const JWT_SECRET = 'SUA_CHAVE_SECRETA_MUITO_FORTE_AQUI_E_LONGA'; // USE UMA CHAVE SECRETA FORTE E ÚNICA EM PRODUÇÃO!

app.use(express.json());
app.use(cors());

// ------------------------------------------------------------------
// BANCO DE DADOS EM MEMÓRIA (Simulação)
// ------------------------------------------------------------------

// Lista de usuários para a simulação em memória.
let users = [
    {
        id: 1,
        email: 'user@example.com',
        // O hash CORRETO da senha '123456'.
        password: '$2a$10$WqBqV7Xp.0hS3j4t5v8WnO.Q4z4B7hB1z4t0S2k2Y0R7u2N9I6D3i', 
    }
];
let nextUserID = 2; // Contador para novos IDs de usuário

// Lista de tarefas (Banco de dados de tarefas)
let task = [
    { id: 1, titu: "Fazer uma atividade de API", desc: "Fazer uma atividade sobre a documentação de uma API no Postman", stat: "Feito", data_made: new Date().toISOString(), data_update: new Date().toISOString() },
    { id: 2, titu: "Resolver os problemas da Plataforma SAGA", desc: "Fazer as demandas que estão no clickup e colocar o grupo na plataforma saga", stat: "Em andamento", data_made: new Date().toISOString(), data_update: new Date().toISOString() }
];
let nexID = 3; // Contador para novos IDs de tarefa

// ------------------------------------------------------------------
// MIDDLEWARE DE AUTENTICAÇÃO (PROTECT)
// ------------------------------------------------------------------

const protect = (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        // 401: Não autorizado (token ausente)
        return res.status(401).json({ message: 'Acesso negado. Token ausente.' });
    }

    try {
        // Verifica o token
        const decoded = jwt.verify(token, JWT_SECRET);
        // Adiciona o usuário decodificado ao request (útil para saber quem fez a requisição)
        req.user = decoded; 
        next(); // Continua para a próxima função/rota
    } catch (error) {
        // 403: Proibido (token inválido ou expirado)
        res.status(403).json({ message: 'Token inválido ou expirado. Faça o login novamente.' });
    }
};

// ------------------------------------------------------------------
// ROTAS DE AUTENTICAÇÃO
// ------------------------------------------------------------------

// Rota de REGISTRO (SIGNUP)
app.post('/auth/register', async (req, res) => {
    const { email, password } = req.body;
    
    if (!email || !password) {
        return res.status(400).json({ message: "E-mail e senha são obrigatórios." });
    }

    // Verifica se o e-mail já está em uso
    if (users.find(u => u.email === email)) {
        return res.status(400).json({ message: "E-mail já registrado." });
    }

    try {
        // 1. Gerar o hash da senha
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 2. Criar e salvar o novo usuário (na memória)
        const newUser = {
            id: nextUserID++,
            email,
            password: hashedPassword // Salva o hash
        };
        users.push(newUser);

        // 3. Gerar token para login imediato (opcional, mas comum)
        const token = jwt.sign({ id: newUser.id, email: newUser.email }, JWT_SECRET, { expiresIn: '1h' });

        res.status(201).json({ 
            message: "Usuário registrado com sucesso!",
            token: token 
        });
    } catch (error) {
        console.error("Erro ao registrar usuário:", error);
        res.status(500).json({ message: "Erro interno do servidor ao registrar usuário." });
    }
});


// Rota de LOGIN
app.post('/auth/login', async (req, res) => {
    const { email, password } = req.body;

    // 1. Encontrar o usuário
    const user = users.find(u => u.email === email);
    
    if (!user) {
        return res.status(401).json({ message: "Credenciais inválidas." });
    }

    try {
        // 2. Compara a senha enviada com o hash armazenado no "banco"
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: "Credenciais inválidas." });
        }

        // 3. Se a senha estiver correta, gera o JWT
        const token = jwt.sign(
            { id: user.id, email: user.email }, 
            JWT_SECRET, 
            { expiresIn: '1h' }
        );

        res.status(200).json({ 
            message: "Login realizado com sucesso!",
            token: token 
        });
    } catch (error) {
        console.error("Erro no login:", error);
        res.status(500).json({ message: "Erro interno do servidor." });
    }
});

// ------------------------------------------------------------------
// DEMAIS ROTAS DA API (PROTEGIDAS)
// ------------------------------------------------------------------

// Aplica o middleware 'protect' a todas as rotas de /v1/task
app.get('/v1/task', protect, (req, res) => {
    // req.user contém as informações do token decodificado (id e email do usuário)
    res.status(200).json(task);
});

app.get('/v1/task/:id', protect, (req, res) => {
    const idDaTarefa = parseInt(req.params.id);
    const tarefa = task.find(t => t.id === idDaTarefa);
    if (tarefa) { 
        res.status(200).json(tarefa);
    } else {
        res.status(404).json({ erro: "Tarefa não encontrada" });
    }
});

app.post('/v1/task', protect, (req, res) => {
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

app.put('/v1/task/:id', protect, (req, res) => {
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

app.delete('/v1/task/:id', protect, (req, res) => {
    const idDaTarefa = parseInt(req.params.id);
    const tarefaIndex = task.findIndex(t => t.id === idDaTarefa);

    if (tarefaIndex === -1) {
        return res.status(404).json({ erro: "Tarefa não encontrada" });
    }
    task.splice(tarefaIndex, 1);
    res.status(204).send();
});

// Rota de verificação da API (deixada pública)
app.get('/', (req, res) => {
    res.send('API de gerenciamento de tarefas do ON! (Autenticação JWT e Rota de Registro ativas)');
});

app.listen(PORT, () => {
    console.log(`Servidor na porta http://localhost:${PORT}`);
});
