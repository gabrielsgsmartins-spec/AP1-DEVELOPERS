import express from 'express';
import alunoRoutes from './Routes/AlunoRoutes.js';

const app = express();
const PORT = 3005;

app.use(express.json());

app.use('/alunos', alunoRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});