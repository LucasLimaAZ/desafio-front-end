import { Box, Typography, Card, Divider, TextField, Button, Select, MenuItem, InputLabel, FormControl } from "@mui/material";
import SchoolIcon from '@mui/icons-material/School';
import { useState } from "react";

const CreateClassPage = ({ toggleNewClass }) => {
    const [classData, setClassData] = useState({
        disciplina: "",
        professor: "",
        diaSemana: "",
        horario: ""
    });

    const handleChange = (key, value) => {
        setClassData(prev => ({ ...prev, [key]: value }));
    };

    const handleCreateClass = async () => {
        try {
            const response = await fetch("http://localhost:8080/turmas", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(classData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                alert("Erro ao cadastrar: " + errorData.erro);
                return;
            }

            await response.json();
            alert("Turma cadastrada com sucesso!");
            toggleNewClass();

        } catch (err) {
            console.error("Erro ao cadastrar turma:", err);
            alert("Erro ao conectar com o servidor.");
        }
    };

    return (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Card sx={{ padding: 2, width: 640 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Typography variant="h5" gutterBottom>
                        <SchoolIcon /> Cadastrar uma turma
                    </Typography>
                    <Button onClick={toggleNewClass} variant="outlined" size="small">Voltar</Button>
                </Box>
                <Divider />
                <Box sx={{ mt: 2 }}>
                    <TextField
                        size="small"
                        fullWidth
                        label="Disciplina"
                        placeholder="Ex. Programação Front-end"
                        value={classData.disciplina}
                        onChange={(e) => handleChange("disciplina", e.target.value)}
                    />
                </Box>
                <Box sx={{ mt: 2 }}>
                    <TextField
                        size="small"
                        fullWidth
                        label="Professor"
                        placeholder="Ex. Prof. Euclides Cunha"
                        value={classData.professor}
                        onChange={(e) => handleChange("professor", e.target.value)}
                    />
                </Box>
                <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                    <FormControl size="small">
                        <InputLabel id="dia-da-semana-label">Dia da Semana</InputLabel>
                        <Select
                            sx={{ minWidth: 250 }}
                            labelId="dia-da-semana-label"
                            label="Dia da Semana"
                            value={classData.diaSemana}
                            onChange={(e) => handleChange("diaSemana", e.target.value)}
                        >
                            <MenuItem value={"Segunda"}>Segunda</MenuItem>
                            <MenuItem value={"Terça"}>Terça</MenuItem>
                            <MenuItem value={"Quarta"}>Quarta</MenuItem>
                            <MenuItem value={"Quinta"}>Quinta</MenuItem>
                            <MenuItem value={"Sexta"}>Sexta</MenuItem>
                        </Select>
                    </FormControl>
                    <FormControl size="small">
                        <InputLabel id="horario-label">Horário</InputLabel>
                        <Select
                            sx={{ minWidth: 250 }}
                            labelId="horario-label"
                            label="Horário"
                            value={classData.horario}
                            onChange={(e) => handleChange("horario", e.target.value)}
                        >
                            <MenuItem value={1}>Manhã</MenuItem>
                            <MenuItem value={2}>Tarde</MenuItem>
                            <MenuItem value={3}>Noite</MenuItem>
                        </Select>
                    </FormControl>
                </Box>
                <Divider sx={{ mt: 2 }} />
                <Button
                    variant="contained"
                    color="primary"
                    sx={{ marginTop: 2 }}
                    onClick={handleCreateClass}
                >
                    Cadastrar
                </Button>
            </Card>
        </Box>
    );
};

export default CreateClassPage;
