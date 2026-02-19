import { Routes,Route } from "react-router-dom";
import Login from '../pages/login'
import Dashboard from '../pages/dashboard'
import NewTasks from '../pages/newTasks'
import NotFound from '../pages/notfound'
import Tasks from '../pages/tasks'



function AppRoutes() {
    return (
    <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/newTasks" element={<NewTasks />} />
        <Route path="/notfound" element={<NotFound />} />
    </Routes>
    );
}

export default AppRoutes;
