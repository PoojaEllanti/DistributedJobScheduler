import { useEffect, useState } from "react";
import api from "../services/api";
import StatCard from "../components/StatCard";
import JobChart from "../components/JobChart";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalQueues: 0,
    totalJobs: 0,
    completedJobs: 0,
    failedJobs: 0,
    queuedJobs: 0,
    runningJobs: 0,
    activeWorkers: 0,
    deadLetterJobs: 0,
  });

  useEffect(() => {
    api
      .get("/dashboard")
      .then((res) => {
        setStats(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="p-8 bg-slate-100 min-h-screen">

      <h1 className="text-4xl font-bold mb-8 text-slate-800">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatCard
          title="Projects"
          value={stats.totalProjects}
        />

        <StatCard
          title="Queues"
          value={stats.totalQueues}
        />

        <StatCard
          title="Jobs"
          value={stats.totalJobs}
        />

        <StatCard
          title="Workers"
          value={stats.activeWorkers}
        />

        <StatCard
          title="Completed"
          value={stats.completedJobs}
        />

        <StatCard
          title="Failed"
          value={stats.failedJobs}
        />

        <StatCard
          title="Queued"
          value={stats.queuedJobs}
        />

        <StatCard
          title="Dead Letter"
          value={stats.deadLetterJobs}
        />

      </div>

      <JobChart stats={stats} />

    </div>
  );
}