import { tasks } from '../mockData';
import TaskCard from '../components/TaskCard';

function Tasks() {
return (
    <div>
    <h1 className="text-2xl font-bold text-gray-800 mb-4">لیست وظایف</h1>
    <div className="space-y-4">
        {tasks.map(task => <TaskCard key={task.id} task={task} />)}
    </div>
    </div>
);
}



export default Tasks;
