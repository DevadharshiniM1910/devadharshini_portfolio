import {
  Database,
  Server,
  Globe,
  FileText,
  Cloud,
  HardDrive,
  BarChart3,
  ArrowDown,
} from "lucide-react";

const sources = [
  { name: "SAP", icon: Database },
  { name: "SQL Server", icon: Server },
  { name: "REST API", icon: Globe },
  { name: "Flat Files", icon: FileText },
];

const medallion = [
  { name: "Bronze", color: "bg-amber-700" },
  { name: "Silver", color: "bg-gray-500" },
  { name: "Gold", color: "bg-yellow-400 text-black" },
];

export default function Project() {
  return (
    <section
      id="project"
      className="bg-slate-950 py-24 px-8 text-white"
    >
      <section id="project" className="..."></section>
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-sky-400 text-center mb-4">
          Enterprise Project Architecture
        </h2>

        <p className="text-center text-slate-300 max-w-4xl mx-auto mb-16">
          Modernization of the Procter & Gamble Enterprise Reporting Platform
          from legacy SQL Server & SSIS into Microsoft Azure using Azure Data
          Factory, Azure Databricks, ADLS Gen2 and Delta Lake.
        </p>

        {/* Sources */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          {sources.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="bg-slate-800 rounded-2xl p-6 text-center hover:bg-slate-700 transition"
              >
                <Icon size={42} className="mx-auto text-sky-400 mb-4" />
                <h3 className="font-semibold">{item.name}</h3>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center mb-8">
          <ArrowDown className="text-sky-400" size={40} />
        </div>

        {/* ADF */}
        <div className="flex justify-center mb-8">
          <div className="bg-blue-600 rounded-2xl px-10 py-6 text-center shadow-xl">
            <Cloud size={42} className="mx-auto mb-3" />
            <h3 className="text-xl font-bold">Azure Data Factory</h3>
            <p className="text-sm mt-2">
              Pipeline Orchestration & Data Ingestion
            </p>
          </div>
        </div>

        <div className="flex justify-center mb-8">
          <ArrowDown className="text-sky-400" size={40} />
        </div>

        {/* ADLS */}
        <div className="flex justify-center mb-10">
          <div className="bg-cyan-600 rounded-2xl px-10 py-6 text-center shadow-xl">
            <HardDrive size={42} className="mx-auto mb-3" />
            <h3 className="text-xl font-bold">ADLS Gen2</h3>
            <p className="text-sm mt-2">
              Central Data Lake Storage
            </p>
          </div>
        </div>

        <div className="flex justify-center mb-8">
          <ArrowDown className="text-sky-400" size={40} />
        </div>

        {/* Medallion */}
        <div className="grid md:grid-cols-3 gap-8">

          {medallion.map((layer) => (
            <div
              key={layer.name}
              className={`${layer.color} rounded-2xl p-8 text-center shadow-lg`}
            >
              <h3 className="text-3xl font-bold">{layer.name}</h3>

              <p className="mt-4 text-sm">
                {layer.name === "Bronze" &&
                  "Raw data ingested from multiple sources."}

                {layer.name === "Silver" &&
                  "Data cleansing, validation, deduplication and transformations."}

                {layer.name === "Gold" &&
                  "Business-ready datasets for reporting and analytics."}
              </p>
            </div>
          ))}

        </div>

        <div className="flex justify-center mt-10">
          <ArrowDown className="text-sky-400" size={40} />
        </div>

        {/* Power BI */}
        <div className="flex justify-center mt-8">
          <div className="bg-emerald-600 rounded-2xl px-12 py-8 text-center shadow-xl">
            <BarChart3 size={48} className="mx-auto mb-3" />
            <h3 className="text-2xl font-bold">Power BI</h3>
            <p className="mt-2">
              Dashboards • KPIs • Business Reporting
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}