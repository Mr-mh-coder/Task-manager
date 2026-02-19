function TaskCard({ task }) 

{return (
    <div
    className={`border p-4 rounded shadow ${
        task.completed ? 'bg-green-50' : 'bg-white'
    }`}
    >
    <h2 className="text-lg font-semibold">{task.title}</h2>
    <p className="text-gray-600">{task.description}</p>
    <p className={`mt-2 font-bold ${task.completed ? 'text-green-600' : 'text-yellow-600'}`}>
        {task.completed ? 'انجام شده' : 'در انتظار انجام'}
    </p>
    </div>
);
}

export default TaskCard;
