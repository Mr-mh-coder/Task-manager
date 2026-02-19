import { Link } from 'react-router-dom';

function Navbar() {
    return (
    <nav className="bg-gray-800 p-4 text-white flex justify-between items-center">
        <div className="font-bold text-xl">TaskManager</div>
        <ul className="flex gap-4">
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/tasks">Tasks</Link></li>
            <li><Link to="/tasks/new">New Task</Link></li>
            <li><Link to="/add" className="text-sm hover:text-blue-600">+ افزودن تسک</Link></li>
        </ul>
    </nav>
    );
}

export default Navbar;
