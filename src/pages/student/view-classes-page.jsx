import { Box, Typography, Card, Divider } from "@mui/material";
import SchoolIcon from '@mui/icons-material/School';

const StudentViewClassesPage = () => {
    const classesMock = [
        { id: 1, disciplina: "Programação Front-end", professor: "Prof. Euclides Cunha", alunos: ["João da Silva", "Maria Oliveira"] },
        { id: 2, disciplina: "Banco de Dados", professor: "Prof. Ana Souza", alunos: ["Carlos Pereira", "Ana Costa", "Ana Costa", "Ana Costa", "Ana Costa", "Ana Costa"] },
    ];

    return (
        <Box sx={{display: "flex", justifyContent: "center"}}>
            <Card sx={{padding: 2, width: 640}}>
                <Typography variant="h5" gutterBottom>
                    <SchoolIcon /> Grade de turmas
                </Typography>
                <Divider />
                {classesMock.map((turma) => (
                    <Card 
                        sx={{
                            cursor: "pointer", 
                            padding: 2, 
                            marginTop: 2, 
                            backgroundColor: "#f5f5f5", 
                                ":hover": {backgroundColor: "#f5f5f59d"}
                            }
                        } key={turma.id}
                    >
                        <Typography>Turma n.{turma.id} | {turma.disciplina} | {turma.professor} | {turma.alunos.length} alunos {turma.alunos.length >= 6 && (<Typography component="span" color="red"> - Lotado</Typography>)}</Typography>
                    </Card>
                ))}
            </Card>
        </Box>
    );
}

export default StudentViewClassesPage;