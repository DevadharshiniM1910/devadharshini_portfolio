export default function Skills() {
  const skills = [
    "Azure Data Factory",
    "Azure Databricks",
    "PySpark",
    "SQL",
    "Python",
    "Delta Lake",
    "ADLS Gen2",
    "Azure Key Vault",
    "Power BI",
    "Git",
  ];

  return (
    <section className="bg-slate-950 py-24 px-8">
     <section id="skills" className="..."></section>
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-sky-400 mb-6">
          Technical Skills
        </h2>

        <p className="text-slate-300 text-lg mb-12">
          Technologies and cloud services I work with in enterprise-scale Azure Data Engineering projects.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

          {skills.map((skill) => (

            <div
              key={skill}
              className="rounded-2xl bg-slate-800 p-6 text-center font-semibold transition duration-300 hover:bg-sky-500 hover:scale-105 hover:text-white shadow-lg"
            >
              {skill}
            </div>

          ))}

        </div>

      </div>

    </section>
  );
}