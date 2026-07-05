import { useEffect, useState } from "react";
import api from "../services/api";
import { FaFolderPlus } from "react-icons/fa";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    api
      .get("/projects")
      .then((res) => setProjects(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="p-8 bg-slate-100 min-h-screen">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold text-slate-800">
            Projects
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all your projects
          </p>

        </div>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg flex items-center gap-2">

          <FaFolderPlus />

          New Project

        </button>

      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">

        <table className="min-w-full">

          <thead className="bg-slate-800 text-white">

            <tr>

              <th className="text-left p-4">
                Project Name
              </th>

              <th className="text-left">
                Created
              </th>

              <th className="text-left">
                ID
              </th>

            </tr>

          </thead>

          <tbody>

            {projects.map((project) => (

              <tr
                key={project.id}
                className="border-b hover:bg-slate-50"
              >

                <td className="p-4 font-semibold">

                  {project.name}

                </td>

                <td>

                  {new Date(project.createdAt).toLocaleDateString()}

                </td>

                <td className="text-gray-500">

                  {project.id.slice(0,8)}...

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}