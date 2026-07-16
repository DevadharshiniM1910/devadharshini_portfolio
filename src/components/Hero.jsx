import hero from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="bg-slate-950 min-h-screen flex items-center px-8 pt-24">
        <section id="home" className="..."></section>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        <div>
          <p className="text-sky-400 text-xl mb-4">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold mb-6">
            Devadharshini M
          </h1>

          <h2 className="text-3xl text-sky-400 mb-6">
            Azure Data Engineer
          </h2>

          <p className="text-slate-300 text-lg leading-8">
            Building scalable cloud-native enterprise data platforms using
            Azure Data Factory, Azure Databricks, PySpark, Delta Lake and Spark SQL.
          </p>
        </div>

        <div className="flex justify-center">
          <img
            src={hero}
            alt="Devadharshini"
            className="w-80 rounded-3xl"
          />
        </div>

      </div>
    </section>
  );
}