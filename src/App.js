import { Container } from '@mui/material';
import './App.css';
import CreateClassPage from './pages/admin/create-class-page';
import ClassesPage from './pages/admin/classes-page';

function App() {
  return (
    <Container className='main-container'>
      {/* <CreateClassPage /> */}
      <ClassesPage />
    </Container>
  );
}

export default App;
