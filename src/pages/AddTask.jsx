import { useState } from 'react';

function AddTask({ onAdd }) {

const [title, setTitle] = useState('');
const [description, setDescription] = useState('');
const [error, setError] = useState('');
const [success, setSuccess] = useState(false);

const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
    setError('لطفاً همه فیلدها را پر کنید.');
    return;
    }

    const newTask = {
    id: Date.now(),
    title,
    description,
    completed: false,
    };

    onAdd(newTask);
    setTitle('');
    setDescription('');
    setError('');
    setSuccess(true);

    setTimeout(() => setSuccess(false), 3000);
};

return (
    <div className="max-w-md mx-auto mt-8 bg-white p-6 rounded shadow">
    <h2 className="text-xl font-bold mb-4 text-gray-800">افزودن وظیفه جدید</h2>

    <form onSubmit={handleSubmit} className="space-y-4">
        <div>
        <label className="block mb-1 text-sm font-medium text-gray-600">عنوان</label>
        <input
            type="text"
            className="w-full border rounded px-3 py-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثال: طراحی فرم ثبت‌نام"
        />
        </div>

        <div>
        <label className="block mb-1 text-sm font-medium text-gray-600">توضیحات</label>
        <textarea
            className="w-full border rounded px-3 py-2"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="توضیحی درباره‌ی این تسک بنویس"
        />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        {success && <p className="text-green-600 text-sm">تسک با موفقیت اضافه شد!</p>}

        <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
        افزودن وظیفه
        </button>
    </form>
    </div>
);
}

export default AddTask;
