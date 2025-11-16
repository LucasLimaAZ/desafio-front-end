import { useEffect, useState } from "react";
import { Box, Typography, Card, Divider, Button } from "@mui/material";
import SchoolIcon from '@mui/icons-material/School';

const ClassesPage = ({ toggleNewClass }) => {

    const [turmas, setTurmas] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTurmas = async () => {
            try {
                const response = await fetch("http://localhost:8080/turmas");
                const data = await response.json();
                setTurmas(data);
            } catch (error) {
                console.error("Erro ao carregar turmas:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTurmas();
    }, []);

    if (loading) {
        return <Typography>Carregando turmas...</Typography>;
    }

    return (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Card sx={{ padding: 2, width: 1080 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Typography variant="h5" gutterBottom>
                        <SchoolIcon /> Grade de turmas
                    </Typography>
                    <Button onClick={toggleNewClass} variant="outlined" size="small">
                        Criar nova turma
                    </Button>
                </Box>
                <Divider />
                {turmas.map((turma) => (
                    <Card
                        sx={{
                            cursor: "pointer",
                            padding: 2,
                            marginTop: 2,
                            backgroundColor: "#f5f5f5",
                            ":hover": { backgroundColor: "#f5f5f59d" }
                        }}
                        key={turma.id}
                    >
                        <Typography>
                            Turma n.{turma.id} | {turma.disciplina} | {turma.professor} | {turma.alunos.length} alunos{" "}
                            {turma.alunos.length >= 6 && (
                                <Typography component="span" color="red"> - Lotado</Typography>
                            )}
                        </Typography>
                    </Card>
                ))}
            </Card>
        </Box>
    );
};

export default ClassesPage;
