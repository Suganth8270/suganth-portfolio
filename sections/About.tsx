export default function About() {
  const interests = [
    { emoji: "🧬", title: "Bioinformatics" },
    { emoji: "🔬", title: "Molecular Docking" },
    { emoji: "🧪", title: "Protein Structure" },
    { emoji: "💻", title: "Computational Biology" },
    { emoji: "🌱", title: "Sustainable Biotechnology" },
    { emoji: "🧫", title: "Protein–Biomaterial Interaction" },
  ];

  return (
    <section
      id="about"
      className="py-28 px-8 lg:px-20 bg-linear-to-b from-white to-green-50"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <h2 className="text-5xl font-bold text-center text-gray-900">
          About Me
        </h2>

        <div className="w-24 h-1 bg-green-600 rounded-full mx-auto mt-5 mb-20"></div>

        <div className="grid lg:grid-cols-5 gap-12 items-center">

          {/* LEFT */}

          <div className="lg:col-span-3">

            <h3 className="text-5xl font-extrabold leading-tight text-gray-900">
              Biotechnology Student &
              <span className="text-green-600">
                {" "}Bioinformatics Enthusiast
              </span>
            </h3>

            <p className="mt-10 text-xl leading-10 text-gray-700">
              I am a Biotechnology student with a strong interest in
              Bioinformatics and Computational Biology. I enjoy applying
              biological knowledge through computational approaches to
              understand complex biological systems and solve research
              challenges.
            </p>

            <p className="mt-8 text-xl leading-10 text-gray-700">
              My academic interests include molecular docking, protein
              structure visualization, biological databases and
              sustainable biotechnology. I continuously explore emerging
              technologies that bridge biology with computer science and
              contribute to future scientific innovation.
            </p>

          </div>

          {/* RIGHT */}

          <div className="lg:col-span-2">

            <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-8">

              <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Research Interests
              </h3>

              <div className="grid grid-cols-2 gap-4">

                {interests.map((item) => (

                  <div
                    key={item.title}
                    className="rounded-2xl border border-green-200 bg-green-50
                    h-36 flex flex-col items-center justify-center
                    hover:bg-green-600 hover:text-white
                    hover:scale-105 transition-all duration-300 cursor-pointer"
                  >

                    <div className="text-4xl mb-3">
                      {item.emoji}
                    </div>

                    <p className="font-semibold text-center text-gray-800 hover:text-white">
                      {item.title}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}