import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import Navbar from './components/navbar';
import { useState } from 'react';
import { tasks as initialTasks } from './mockData';
import AddTask from './pages/AddTask';
import Tasks from './pages/tasks';

function App() {
  const [taskList, setTaskList] = useState(initialTasks);
  const handleAddTask = (newTask) => {
    setTaskList(prev => [newTask, ...prev]);
  };

  return (
    <BrowserRouter>
      <Navbar />
      <div className="p-4">
        <AppRoutes />
        <Routes>
          <Route path="/add" element={<AddTask onAdd={handleAddTask} />} />
          <Route path="/tasks" element={<Tasks tasks={taskList} />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}


export default App;




