import { useEffect, useState } from "react";
import api from "../services/api";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api
      .get("/jobs")
      .then((res) => setJobs(res.data))
      .catch(console.error);
  }, []);

  const filteredJobs = jobs.filter((job) =>
    job.name.toLowerCase().includes(search.toLowerCase())
  );

  const getBadge = (status) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-700";
      case "FAILED":
        return "bg-red-100 text-red-700";
      case "RUNNING":
        return "bg-blue-100 text-blue-700";
      case "QUEUED":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="p-8 bg-slate-100 min-h-screen">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold text-slate-800">
            Jobs
          </h1>

          <p className="text-gray-500 mt-2">
            Monitor all background jobs
          </p>

        </div>

        <input
          type="text"
          placeholder="Search jobs..."
          className="border rounded-lg px-4 py-2 w-72"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">

        <table className="min-w-full">

          <thead className="bg-slate-800 text-white">

            <tr>

              <th className="p-4 text-left">
                Job Name
              </th>

              <th>
                Status
              </th>

              <th>
                Retries
              </th>

              <th>
                Created
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredJobs.map((job) => (

              <tr
                key={job.id}
                className="border-b hover:bg-slate-50"
              >

                <td className="p-4 font-semibold">

                  {job.name}

                </td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${getBadge(job.status)}`}
                  >
                    {job.status}
                  </span>

                </td>

                <td>

                  {job.retryCount}

                </td>

                <td>

                  {new Date(job.createdAt).toLocaleString()}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}