import Image from "next/image";

const projects = [
  {
    title: "BioPouch",
    subtitle: "Sustainable Biotechnology Research",
    image: "/images/biopouch.png",
    description:
      "Designed a biodegradable food packaging concept using groundnut shell-derived cellulose as an eco-friendly alternative to conventional plastic packaging.",
    tech: ["Biotechnology", "Cellulose", "SEM", "FTIR", "XRD"],
  },
  {
    title: "ProMatDB",
    subtitle: "Bioinformatics Platform",
    image: "/images/promatdb.png",
    description:
      "Developed a web platform for protein–biomaterial interaction analysis using molecular docking, protein databases and bioinformatics tools.",
    tech: ["Python", "Django", "PyMOL", "AutoDock", "SQL"],
  },
];

export default function Project() {
  return (
    <section
      id="projects"
      className="py-28 bg-linear-to-b from-white to-green-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="inline-flex px-5 py-2 rounded-full bg-green-100 text-green-700 font-semibold text-sm">
            Featured Portfolio
          </span>

          <h2 className="mt-6 text-5xl font-black text-gray-900">
            Featured Research{" "}
            <span className="text-green-600">& Development</span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-gray-600">
            Academic research and bioinformatics projects focused on sustainable
            biotechnology, computational biology and real-world innovation.
          </p>

        </div>

        <div className="mt-20 space-y-16">

          {projects.map((project, index) => (

            <div
              key={project.title}
              className={`
              grid
              lg:grid-cols-2
              gap-12
              items-center
              rounded-4xl
              border-2
              border-green-200
              bg-white
              p-8
              transition-all
              duration-500
              shadow-lg
              hover:-translate-y-2
              hover:border-green-500
              hover:shadow-[0_0_60px_rgba(34,197,94,0.25)]
              ${
                index % 2 !== 0
                  ? "lg:[&>*:first-child]:order-2"
                  : ""
              }
              `}
            >

              {/* IMAGE */}

              <div className="group relative overflow-hidden rounded-[28px] aspect-16/10 border-2 border-green-200 bg-green-50">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width:768px)100vw,50vw"
                  className="object-cover transition-all duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent"></div>

                <div className="absolute bottom-0 left-0 p-7">

                  <p className="text-white text-sm tracking-[0.25em] uppercase font-semibold drop-shadow-lg">
                    {project.subtitle}
                  </p>

                  <h3 className="text-4xl font-black text-white mt-2 drop-shadow-lg">
                    {project.title}
                  </h3>

                </div>

              </div>

              {/* CONTENT */}

              <div>              <p className="text-green-600 uppercase tracking-[0.2em] font-semibold">
                  {project.subtitle}
                </p>

                <h3 className="mt-4 text-5xl font-black text-gray-900">
                  {project.title}
                </h3>

                <p className="mt-8 text-lg leading-9 text-gray-600">
                  {project.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="
                        px-5
                        py-2
                        rounded-full
                        border
                        border-green-300
                        bg-green-50
                        text-green-700
                        font-semibold
                        transition-all
                        duration-300
                        hover:bg-green-600
                        hover:text-white
                        hover:border-green-600
                        hover:scale-105
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-10 flex gap-4">

                  <button
                    className="
                      group
                      px-7
                      py-4
                      rounded-full
                      bg-green-600
                      text-white
                      font-semibold
                      transition-all
                      duration-300
                      hover:bg-green-700
                      hover:shadow-[0_0_35px_rgba(34,197,94,0.35)]
                    "
                  >
                    Explore Research
                    <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}
              