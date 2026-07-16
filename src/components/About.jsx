export default function About() {
  return (
    <section className="bg-slate-900 py-24 px-8">
      <section id="about" className="..."></section>

      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-sky-400 mb-8">
          About Me
        </h2>

        <p className="text-slate-300 text-lg leading-9 max-w-5xl">
          I'm <span className="text-sky-400 font-semibold">Devadharshini M</span>,
          an Azure Data Engineer with <strong>3.5 years</strong> of experience
          designing scalable cloud-native data engineering solutions.
        </p>

        <p className="text-slate-300 text-lg leading-9 mt-6 max-w-5xl">
          Currently working on the <span className="text-sky-400 font-semibold">
          Procter & Gamble Enterprise Reporting Platform</span>,
          migrating legacy SQL Server and SSIS ETL pipelines into Microsoft Azure
          using Azure Data Factory, Azure Databricks, ADLS Gen2,
          Delta Lake and PySpark.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">

          <div className="rounded-2xl bg-slate-800 p-8 text-center hover:bg-sky-500 transition">
            <h3 className="text-4xl font-bold">3.5+</h3>
            <p className="mt-2">Years Experience</p>
          </div>

          <div className="rounded-2xl bg-slate-800 p-8 text-center hover:bg-sky-500 transition">
            <h3 className="text-4xl font-bold">Azure</h3>
            <p className="mt-2">Cloud Platform</p>
          </div>

          <div className="rounded-2xl bg-slate-800 p-8 text-center hover:bg-sky-500 transition">
            <h3 className="text-4xl font-bold">P&G</h3>
            <p className="mt-2">Enterprise Project</p>
          </div>

          <div className="rounded-2xl bg-slate-800 p-8 text-center hover:bg-sky-500 transition">
            <h3 className="text-4xl font-bold">PySpark</h3>
            <p className="mt-2">ETL Development</p>
          </div>

        </div>

      </div>

    </section>
  );
}