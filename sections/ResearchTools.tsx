import Image from "next/image";

export default function ResearchTools() {
  const tools = [
    {
      name: "PyMOL",
      image: "/logos/pymol.png",
      description: "Protein Structure Visualization",
    },
    {
      name: "AutoDock",
      image: "/logos/autodock.png",
      description: "Molecular Docking",
    },
    {
      name: "BLAST",
      image: "/logos/blast.png",
      description: "Sequence Alignment",
    },
    {
      name: "UniProt",
      image: "/logos/uniprot.png",
      description: "Protein Database",
    },
    {
      name: "Protein Data Bank",
      image: "/logos/pdb.png",
      description: "3D Protein Structures",
    },
    {
      name: "RasMol",
      image: "/logos/rasmol.png",
      description: "Molecular Visualization",
    },
    {
      name: "EMBOSS",
      image: "/logos/emboss.png",
      description: "Bioinformatics Analysis",
    },
    {
      name: "MGL Tools",
      image: "/logos/mgltools.png",
      description: "Docking Preparation",
    },
  ];

  return (
    <section
      id="tools"
      className="py-28 bg-linear-to-b from-white/90 to-green-50/90"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-gray-900">
          Research Tools
        </h2>

        <p className="text-center text-gray-600 mt-5 max-w-3xl mx-auto text-lg leading-8">
          Throughout my academic journey in Bioinformatics and Computational
          Biology, I have explored several research tools for molecular
          visualization, docking, sequence analysis and biological database
          exploration.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {tools.map((tool) => (

            <div
              key={tool.name}
              className="
              group
              bg-white
              rounded-3xl
              border
              border-green-100
              p-8
              shadow-lg
              transition-all
              duration-500
              hover:-translate-y-3
              hover:border-green-400
              hover:shadow-[0_0_40px_rgba(34,197,94,0.25)]
              "
            >

              <div
                className="
                w-24
                h-24
                mx-auto
                rounded-full
                bg-green-50
                flex
                items-center
                justify-center
                transition-all
                duration-500
                group-hover:bg-green-100
                "
              >

                <Image
                  src={tool.image}
                  alt={tool.name}
                  width={128}
                  height={128}
                  quality={100}
                  sizes="64px"
                  className="
                    w-16
                    h-16
                    object-contain
                    transition-all
                    duration-500
                    group-hover:scale-110
                  "
                />

              </div>

              <h3 className="mt-8 text-2xl font-bold text-center text-gray-900">
                {tool.name}
              </h3>

              <p className="mt-3 text-center text-gray-600 leading-7">
                {tool.description}
              </p>

              <div
                className="
                w-12
                h-1
                rounded-full
                bg-green-500
                mx-auto
                mt-6
                transition-all
                duration-500
                group-hover:w-24
                "
              />

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}