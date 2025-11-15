const express = require("express");
const app = express();

app.use(express.json());
app.get("/test", (_, res) => res.send("Hello world backend!"));

const turmas = [];

/*
  Exemplo de JSON esperado no POST:

  {
    "disciplina": "Algoritmos",
    "professor": "Maria Silva",
    "alunos": ["Lucas", "João", "Ana"],
    "horario": "21"
  }
*/

// CADASTRA TURMA
app.post('/turmas', (req, res) => {
  const { disciplina, professor, alunos, horario } = req.body;

  if (!disciplina || !professor || !Array.isArray(alunos) || !horario) {
    return res.status(400).json({
      erro: "Dados inválidos. Certifique-se de enviar disciplina, professor, alunos[] e horario."
    });
  }

  const novaTurma = {
    id: turmas.length + 1,
    disciplina,
    professor,
    alunos,
    horario
  };

  turmas.push(novaTurma);

  return res.status(201).json({
    mensagem: "Turma criada com sucesso!",
    turma: novaTurma
  });
});

// LISTA TURMAS
app.get('/turmas', (_, res) => {
  return res.json(turmas);
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});