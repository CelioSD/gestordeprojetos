import React from 'react';
import ProjectForm from './components/ProjectForm';
import { ProjectProvider } from './context/ProjectContext';
import ProjectList from './components/ProjectList';

function App() {
  return (
    <ProjectProvider>
        <div className="App">

          <ProjectForm />
          <ProjectList />
        </div>

    </ProjectProvider>
  );
}

export default App;
