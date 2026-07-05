import { useEffect, useState } from "react";
import api from "../services/api";

export default function Workers() {
  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    api
      .get("/workers")
      .then((res) => setWorkers(res.data))
      .catch(console.error);
  }, []);

  const getStatusColor = (status) => {
    return status === "ONLINE"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700";
  };

  return (
    <div className="p-8 bg-slate-100 min-h-screen">

      <h1 className="text-4xl font-bold mb-8">
        Worker Monitor
      </h1>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">

        <table className="min-w-full">

          <thead className="bg-slate-800 text-white">

            <tr>

              <th className="p-4 text-left">
                Hostname
              </th>

              <th>
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {workers.map((worker) => (

              <tr
                key={worker.id}
                className="border-b hover:bg-slate-50"
              >

                <td className="p-4">

                  {worker.hostname}

                </td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(worker.status)}`}
                  >
                    {worker.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}