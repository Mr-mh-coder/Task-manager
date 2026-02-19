function Dashboard(){
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800 text-center">داشبورد</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-100 p-4 rounded shadow text-center">
                    <p className="text-sm text-gray-600">تعداد وظایف</p>
                    <p className="text-2xl font-bold">8</p>
                </div>
                <div className="bg-green-100 p-4 rounded shadow text-center">
                    <p className="text-sm text-gray-600">انجام شده</p>
                    <p className="text-2xl font-bold">3</p>
                </div>
                <div className="bg-yellow-100 p-4 rounded shadow text-center">
                    <p className="text-sm text-gray-600">در حال انجام</p>
                    <p className="text-2xl font-bold">4</p>
                </div>
                <div className="bg-red-100 p-4 rounded shadow text-center">
                    <p className="text-sm text-gray-600">مهم</p>
                    <p className="text-2xl font-bold">1</p>
                </div>

            </div>
        </div>
    );
}

export default Dashboard


/*function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">داشبورد</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-100 p-4 rounded shadow text-center">
          <p className="text-sm text-gray-600">تعداد وظایف</p>
          <p className="text-2xl font-bold">8</p>
        </div>
        <div className="bg-green-100 p-4 rounded shadow text-center">
          <p className="text-sm text-gray-600">انجام شده</p>
          <p className="text-2xl font-bold">3</p>
        </div>
        <div className="bg-yellow-100 p-4 rounded shadow text-center">
          <p className="text-sm text-gray-600">در حال انجام</p>
          <p className="text-2xl font-bold">4</p>
        </div>
        <div className="bg-red-100 p-4 rounded shadow text-center">
          <p className="text-sm text-gray-600">مهم</p>
          <p className="text-2xl font-bold">1</p>
        </div>
      </div>
    </div>
  );
}
*/