import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function JobChart({ stats }) {
  const data = [
    {
      name: "Completed",
      value: stats.completedJobs,
    },
    {
      name: "Failed",
      value: stats.failedJobs,
    },
    {
      name: "Queued",
      value: stats.queuedJobs,
    },
    {
      name: "Running",
      value: stats.runningJobs,
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-10">

      <h2 className="text-2xl font-bold mb-6">
        Job Statistics
      </h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="value"
            fill="#2563eb"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}