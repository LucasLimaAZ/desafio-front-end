import { Box, Typography, Card, Divider, TextField, Button } from "@mui/material";
import SchoolIcon from '@mui/icons-material/School';

const CreateClassPage = () => {
    const handleCreateClass = () => {
        alert("Turma cadastrada com sucesso!");
    }

    return (
        <Box sx={{display: "flex", justifyContent: "center"}}>
            <Card sx={{padding: 2, width: 640}}>
                <Typography variant="h5" gutterBottom>
                    <SchoolIcon /> Cadastrar uma turma
                </Typography>
                <Divider />
                <Box sx={{display: "flex", justifyContent: "space-between"}}>
                    <Box sx={{width: "100%"}}>
                        <Box sx={{mt: 2}}>
                            <TextField 
                                size="small" 
                                type="text" 
                                label="Disciplina" 
                                placeholder="Ex. Programação Front-end"
                            />
                        </Box>
                        <Box sx={{mt: 2}}>
                            <TextField 
                                size="small" 
                                type="text" 
                                label="Professor" 
                                placeholder="Ex. Prof. Euclides Cunha"
                            />
                        </Box>
                    </Box>
                    <Box sx={{width: "100%"}}>
                        <Box sx={{mt: 2}}>
                            <TextField 
                                size="small" 
                                type="text" 
                                label="Aluno" 
                                placeholder="Ex. João da Silva"
                            />
                        </Box>
                        <Box>
                            <Button 
                                variant="contained" 
                                color="primary" 
                                sx={{marginTop: 2}}
                            >+</Button>
                        </Box>
                    </Box>
                </Box>
                <Divider sx={{mt: 2}} />
                <Button
                    variant="contained" 
                    color="primary" 
                    sx={{marginTop: 2}} 
                    onClick={handleCreateClass}
                >Cadastrar</Button>
            </Card>
        </Box>
    );
}

export default CreateClassPage;