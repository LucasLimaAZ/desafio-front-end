const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());
app.get("/test", (_, res) => res.send("Hello world backend!"));

const turmas = [
  { id: 1, disciplina: "Programação Front-end", professor: "Prof. Euclides Cunha", alunos: ["João da Silva", "Maria Oliveira"] },
  { id: 2, disciplina: "Banco de Dados", professor: "Prof. Ana Souza", alunos: ["Carlos Pereira", "Ana Costa", "Ana Costa", "Ana Costa", "Ana Costa", "Ana Costa"] },
  { id: 3, disciplina: "Algoritmos", professor: "Prof. Maria Silva", alunos: [] },
  { id: 4, disciplina: "Redes de Computadores", professor: "Prof. Pedro Santos", alunos: ["Lucas Lima"] },
];
const port = 8080;

/*
  Exemplo de JSON esperado no POST:

  {
    "disciplina": "Algoritmos",
    "professor": "Maria Silva",
    "diaSemana": "segunda",
    "horario": "21"
  }
*/

const diasValidos = [
  "segunda",
  "terca",
  "quarta",
  "quinta",
  "sexta",
  "sabado",
  "domingo"
];

// CADASTRA TURMA
app.post('/turmas', (req, res) => {
  const { disciplina, professor, diaSemana, horario } = req.body;

  if (!disciplina || !professor || !diaSemana || !horario) {
    return res.status(400).json({
      erro: "Dados inválidos. Envie disciplina, professor, diaSemana e horario."
    });
  }

  if (!diasValidos.includes(diaSemana.toLowerCase())) {
    return res.status(400).json({
      erro: `Dia da semana inválido. Utilize: ${diasValidos.join(", ")}`
    });
  }

  const novaTurma = {
    id: turmas.length + 1,
    disciplina,
    professor,
    diaSemana: diaSemana.toLowerCase(),
    horario,
    alunos: []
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

// MATRICULAR ALUNO EM UMA TURMA
app.post("/turmas/:id/matricular", (req, res) => {
  const { id } = req.params;
  const { aluno } = req.body;

  const turma = turmas.find(t => t.id === Number(id));

  if (!turma) {
    return res.status(404).json({ erro: "Turma não encontrada." });
  }

  if (turma.alunos.length >= 6) {
    return res.status(400).json({ erro: "A turma está lotada." });
  }

  turma.alunos.push(aluno);

  return res.json({
    mensagem: "Aluno matriculado com sucesso!",
    turma
  });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});