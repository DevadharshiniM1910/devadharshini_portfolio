export default function Experience() {
  return (
    <section className="bg-slate-900 py-24 px-8">
     <section id="experience" className="..."></section>
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-sky-400 mb-12">
          Professional Experience
        </h2>

        <div className="rounded-3xl border border-slate-700 bg-slate-800 p-10 shadow-xl">

          <span className="inline-block rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold">
            3.5+ Years Experience
          </span>

          <h3 className="mt-6 text-4xl font-bold">
            Azure Data Engineer
          </h3>

          <p className="mt-2 text-slate-400 text-lg">
            Procter & Gamble Enterprise Reporting Platform
          </p>

          <div className="mt-8 space-y-5 text-slate-300">

            <p>✔ Migrated legacy SQL Server and SSIS ETL solutions to Azure.</p>

            <p>✔ Built scalable ETL pipelines using Azure Data Factory.</p>

            <p>✔ Developed PySpark notebooks in Azure Databricks.</p>

            <p>✔ Implemented Bronze, Silver and Gold Medallion Architecture.</p>

            <p>✔ Optimized Spark jobs using Broadcast Join, Partitioning, Caching and Delta Lake.</p>

            <p>✔ Worked with SAP, SQL Server, REST APIs and Flat Files.</p>

            <p>✔ Supported Production Deployments, UAT and Code Reviews.</p>

          </div>

        </div>

      </div>

    </section>
  );
}