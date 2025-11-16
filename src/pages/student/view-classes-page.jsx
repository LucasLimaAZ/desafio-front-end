import { Box, Typography, Card, Divider, Button, Alert } from "@mui/material";
import SchoolIcon from '@mui/icons-material/School';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import { useEffect, useState } from "react";

const StudentViewClassesPage = () => {
    const [classes, setClasses] = useState([]);
    const [credits, setCredits] = useState(12);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("http://localhost:8080/turmas")
            .then((res) => res.json())
            .then((data) => setClasses(data))
            .catch((err) => console.error("Erro ao buscar turmas:", err));  
    }, []);

    const handleClassClick = (turma) => {
        if (turma.alunos.length >= 6) {
            setError(`A turma ${turma.id} está lotada e não permite matrícula.`);
            return;
        }

        setClasses((prev) =>
            prev.map((t) =>
                t.id === turma.id
                    ? { ...t, isSelected: !t.isSelected }
                    : t
            )
        );

        setError("");
    };

    const handleEnroll = async () => {
        const selected = classes.filter((t) => t.isSelected && t.alunos.length < 6);
        const totalCreditsNeeded = selected.length * 4;

        if (selected.length === 0) {
            setError("Você não selecionou nenhuma turma válida para matrícula.");
            return;
        }

        if (totalCreditsNeeded > credits) {
            setError(`Você selecionou ${selected.length} turmas (${totalCreditsNeeded} créditos), mas só possui ${credits}.`);
            return;
        }

        for (const turma of selected) {
            const res = await fetch(`http://localhost:8080/turmas/${turma.id}/matricular`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ aluno: "Joãozinho da Silva" })
            });

            if (!res.ok) {
                const data = await res.json();
                setError(data.erro || "Erro ao matricular.");
                return;
            }
        }

        setCredits((prev) => prev - totalCreditsNeeded);
        const updated = await fetch("http://localhost:8080/turmas").then((res) => res.json());
        setClasses(updated);

        alert("Matrícula realizada com sucesso!");
    };

    return (
        <Box sx={{display: "flex", justifyContent: "center"}}>
            <Card sx={{padding: 2, width: 1080}}>
                <Typography variant="h5" gutterBottom>
                    <SchoolIcon /> Grade de turmas
                </Typography>
                <Typography sx={{mt: 4}} variant="body1" gutterBottom color="textSecondary">
                    Veja as turmas disponíveis para matrícula. Cada turma possui um número limitado de vagas.
                </Typography>
                <Typography sx={{mt: 4}} variant="body1" gutterBottom>
                    Bem vindo <b>Joãozinho da Silva</b>! Você possui <b>{credits}</b> créditos disponíveis.
                </Typography>
                <Divider />
                {error && (
                    <Alert severity="error" sx={{ mt: 2 }}>
                        {error}
                    </Alert>
                )}
                {classes.map((turma) => (
                    <Card 
                        sx={{
                            cursor: turma.alunos.length >= 6 ? "not-allowed" : "pointer",
                            opacity: turma.alunos.length >= 6 ? 0.6 : 1,
                            padding: 2,
                            marginTop: 2,
                            backgroundColor: "#f5f5f5",
                            ":hover": { backgroundColor: turma.alunos.length >= 6 ? "#f5f5f5" : "#f5f5f59d" }
                        }} 
                        key={turma.id}
                        onClick={() => handleClassClick(turma)}
                    >
                        <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                            <Typography>
                                Turma n.{turma.id} | {turma.disciplina} | {turma.professor} | {turma.alunos.length} alunos 
                                {turma.alunos.length >= 6 && (
                                    <Typography component="span" color="red"> - Lotado</Typography>
                                )}
                            </Typography>
                            {turma.isSelected ? (<CheckBoxIcon />) : (<CheckBoxOutlineBlankIcon />)}
                        </Box>
                    </Card>
                ))}
                <Divider sx={{mt:3, mb: 3}} />
                <Button variant="contained" onClick={handleEnroll}>
                    Matricular
                </Button>
            </Card>
        </Box>
    );
};

export default StudentViewClassesPage;
