export default function StatCard({ title, value }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">

      <p className="text-gray-500 text-lg">
        {title}
      </p>

      <h1 className="text-5xl font-bold text-blue-600 mt-4">
        {value}
      </h1>

    </div>
  );
}