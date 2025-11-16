import { Box, Typography, Button } from "@mui/material";

const Topbar = ({ isAdmin, setAdmin }) => {
    return (
        <Box 
            sx={{ 
                height: 64,
                backgroundColor: '#1976d2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 16px',
                color: '#fff' 
            }}
        >
            <Typography variant="h6">
                Gerenciamento de matrículas - {isAdmin ? "Visão administrador": "Visão do aluno"}
            </Typography>
            <Button onClick={() => setAdmin(!isAdmin)} variant="outlined" color="white">{isAdmin ? "Ir para aluno": "Ir para admin"}</Button>
        </Box>
    );
}

export default Topbar;