export default function ResearchJourney() {
  const journey = [
    {
      year: "2023",
      title: "Biotechnology Foundation",
      description:
        "Built a strong foundation in microbiology, molecular biology, genetics and core biotechnology concepts.",
    },
    {
      year: "2024",
      title: "Bioinformatics Learning",
      description:
        "Started learning bioinformatics databases, protein structure visualization, molecular docking and computational biology.",
    },
    {
      year: "2025",
      title: "Research Projects",
      description:
        "Worked on BioPouch and ProMatDB, combining biotechnology with bioinformatics and web technologies.",
    },
    {
      year: "Future",
      title: "Research & Innovation",
      description:
        "Aspiring to contribute to global biotechnology research through bioinformatics, AI and sustainable innovations.",
    },
  ];

  return (
    <section
      id="journey"
      className="py-28 px-8 lg:px-20 bg-white"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-gray-900">
          My Research Journey
        </h2>

        <p className="text-center text-gray-600 mt-5 max-w-3xl mx-auto text-lg">
          Every milestone represents my growth from a biotechnology
          student to a bioinformatics enthusiast with a passion for
          research and innovation.
        </p>

        <div className="relative mt-20">

          {/* Vertical Line */}
          <div className="absolute left-6 top-0 bottom-0 w-1 bg-green-500 rounded-full"></div>

          <div className="space-y-14">

            {journey.map((item) => (
              <div
                key={item.year}
                className="flex items-start gap-8"
              >
                <div className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center font-bold z-10">
                  ●
                </div>

                <div className="bg-gray-50 rounded-2xl shadow-md border border-gray-200 p-6 flex-1 hover:shadow-xl transition">

                  <span className="text-green-600 font-semibold">
                    {item.year}
                  </span>

                  <h3 className="text-2xl font-bold text-gray-900 mt-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 mt-4 leading-8">
                    {item.description}
                  </p>

                </div>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}