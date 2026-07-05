import {
  FaChartPie,
  FaProjectDiagram,
  FaTasks,
  FaServer,
  FaSkullCrossbones,
} from "react-icons/fa";

import { MdQueue } from "react-icons/md";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {

  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/", icon: <FaChartPie /> },
    { name: "Projects", path: "/projects", icon: <FaProjectDiagram /> },
    { name: "Queues", path: "/queues", icon: <MdQueue /> },
    { name: "Jobs", path: "/jobs", icon: <FaTasks /> },
    { name: "Workers", path: "/workers", icon: <FaServer /> },
    { name: "Dead Letter", path: "/deadletter", icon: <FaSkullCrossbones /> },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen shadow-xl">

      <div className="text-center py-8 border-b border-slate-700">

        <h1 className="text-2xl font-bold">
          Job Scheduler
        </h1>

      </div>

      <nav className="mt-6">

        {menu.map((item) => (

          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-6 py-4 transition ${
              location.pathname === item.path
                ? "bg-blue-600"
                : "hover:bg-slate-700"
            }`}
          >

            {item.icon}

            {item.name}

          </Link>

        ))}

      </nav>

    </div>
  );
}