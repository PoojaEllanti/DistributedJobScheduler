import { useEffect, useState } from "react";
import api from "../services/api";

export default function DeadLetter() {

  const [jobs, setJobs] = useState([]);

  useEffect(() => {

    api
      .get("/dlq")
      .then((res) => setJobs(res.data))
      .catch(console.error);

  }, []);

  return (

    <div className="p-8 bg-slate-100 min-h-screen">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold text-red-600">
            Dead Letter Queue
          </h1>

          <p className="text-gray-500 mt-2">
            Permanently failed jobs
          </p>

        </div>

      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">

        <table className="min-w-full">

          <thead className="bg-red-600 text-white">

            <tr>

              <th className="p-4 text-left">
                Job
              </th>

              <th>
                Failure Reason
              </th>

              <th>
                Time
              </th>

            </tr>

          </thead>

          <tbody>

            {jobs.map((job) => (

              <tr
                key={job.id}
                className="border-b hover:bg-red-50"
              >

                <td className="p-4 font-semibold">

                  {job.job?.name || "Unknown"}

                </td>

                <td className="text-red-600">

                  {job.reason}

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