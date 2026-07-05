export default function Navbar() {
  return (
    <div className="bg-white shadow h-16 flex items-center justify-between px-8">

      <h1 className="text-2xl font-bold text-slate-800">
        Distributed Job Scheduler
      </h1>

      <div className="flex items-center gap-4">

        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          P
        </div>

        <div>
          <p className="font-semibold">Pooja</p>
          <p className="text-sm text-gray-500">
            Administrator
          </p>
        </div>

      </div>

    </div>
  );
}