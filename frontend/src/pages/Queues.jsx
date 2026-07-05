import { useEffect, useState } from "react";
import api from "../services/api";

export default function Queues() {

  const [queues, setQueues] = useState([]);

  useEffect(() => {

    api
      .get("/queues")
      .then((res) => setQueues(res.data))
      .catch(console.error);

  }, []);

  return (

    <div className="p-8 bg-slate-100 min-h-screen">

      <h1 className="text-4xl font-bold mb-8">
        Queues
      </h1>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">

        <table className="min-w-full">

          <thead className="bg-slate-800 text-white">

            <tr>

              <th className="p-4 text-left">
                Queue
              </th>

              <th>
                Priority
              </th>

              <th>
                Concurrency
              </th>

              <th>
                Retries
              </th>

            </tr>

          </thead>

          <tbody>

            {queues.map((queue)=>(

              <tr
                key={queue.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="p-4">

                  {queue.name}

                </td>

                <td>

                  {queue.priority}

                </td>

                <td>

                  {queue.concurrency}

                </td>

                <td>

                  {queue.maxRetries}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}