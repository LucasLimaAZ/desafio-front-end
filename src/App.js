import { useState } from 'react';
import { Container } from '@mui/material';
import './App.css';
import CreateClassPage from './pages/admin/create-class-page';
import ClassesPage from './pages/admin/classes-page';
import StudentViewClassesPage from './pages/student/view-classes-page';
import Topbar from './components/Topbar';

function App() {
  const [admin, setAdmin] = useState(false);
  const [newClass, setNewClass] = useState(false);

  const toggleNewClass = () => { 
    setNewClass(!newClass);
  }

  return (
    <>
    <Topbar isAdmin={admin} setAdmin={setAdmin} />
      <Container className='main-container'>
        {
          admin 
            ? (newClass ? <CreateClassPage toggleNewClass={toggleNewClass} /> : <ClassesPage toggleNewClass={toggleNewClass} />) 
            : <StudentViewClassesPage />
        }
      </Container>
    </>
  );
}

export default App;
