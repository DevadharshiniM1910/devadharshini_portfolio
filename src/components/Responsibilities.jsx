import {
  Database,
 GitBranch,
  Rocket,
  Cpu,
  ShieldCheck,
  Settings,
} from "lucide-react";

const responsibilities = [
  {
    icon: <Database size={40} />,
    title: "Legacy Migration",
    desc: "Converted SQL Stored Procedures and SSIS Packages into scalable PySpark notebooks.",
  },
  {
    icon: <GitBranch size={40} />,
    title: "ADF Pipelines",
    desc: "Built reusable metadata-driven Azure Data Factory pipelines with parameterization.",
  },
  {
    icon: <Cpu size={40} />,
    title: "Spark Optimization",
    desc: "Optimized jobs using Broadcast Join, Partitioning, Caching, Salting and Delta Lake.",
  },
  {
    icon: <Rocket size={40} />,
    title: "Cloud ETL",
    desc: "Implemented Bronze, Silver and Gold Medallion Architecture using Azure Databricks.",
  },
  {
    icon: <ShieldCheck size={40} />,
    title: "Production Support",
    desc: "Resolved failed pipelines, monitored jobs and supported production deployments.",
  },
  {
    icon: <Settings size={40} />,
    title: "Collaboration",
    desc: "Worked closely with Business Analysts, QA teams and stakeholders during UAT.",
  },
];

export default function Responsibilities() {
  return (
    <section className="bg-slate-900 py-24 px-8">
     <section id="responsibilities" className="..."></section>
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-sky-400 text-center mb-5">
          My Responsibilities
        </h2>

        <p className="text-center text-slate-300 mb-16 max-w-3xl mx-auto">
          My day-to-day responsibilities as an Azure Data Engineer in the
          Procter & Gamble Enterprise Reporting Platform.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {responsibilities.map((item) => (

            <div
              key={item.title}
              className="bg-slate-800 rounded-3xl p-8 hover:scale-105 transition duration-300 shadow-xl"
            >
              <div className="text-sky-400 mb-5">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-slate-300 leading-7">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}