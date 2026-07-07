export default function Resume() {
  return (
    <section
      id="resume"
      className="py-28 bg-linear-to-b from-green-50/90 to-white/90"
    >
      <div className="max-w-5xl mx-auto px-6">

        <div className="rounded-4xl border-2 border-green-200 bg-white p-12 shadow-xl hover:shadow-[0_0_60px_rgba(34,197,94,0.20)] transition-all duration-500">

          <div className="text-center">

            <span className="inline-flex px-5 py-2 rounded-full bg-green-100 text-green-700 font-semibold text-sm">
              Resume
            </span>

            <h2 className="mt-6 text-5xl font-black text-gray-900">
              My Academic &
              <span className="text-green-600"> Professional Resume</span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-600 max-w-3xl mx-auto">
              Explore my academic background, biotechnology research,
              bioinformatics projects, technical skills and achievements in one
              professional resume.
            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-12">

            <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
              <h3 className="text-xl font-bold text-gray-900">
                Resume Highlights
              </h3>

              <ul className="mt-5 space-y-3 text-gray-700">
                <li>✔ Biotechnology Graduate</li>
                <li>✔ Bioinformatics Research</li>
                <li>✔ Java & SQL</li>
                <li>✔ Python & Django</li>
                <li>✔ Molecular Docking</li>
                <li>✔ Research Projects</li>
              </ul>
            </div>

            <div className="flex flex-col justify-center gap-5">

              <a
                href="/resume/Suganth_G_Resume.pdf"
                target="_blank"
                className="text-center rounded-full bg-green-600 px-8 py-4 text-white font-semibold hover:bg-green-700 transition-all duration-300 hover:shadow-[0_0_35px_rgba(34,197,94,0.35)]"
              >
                View Resume
              </a>

              <a
                href="/resume/Suganth_G_Resume.pdf"
                download
                className="text-center rounded-full border-2 border-green-600 px-8 py-4 text-green-700 font-semibold hover:bg-green-600 hover:text-white transition-all duration-300"
              >
                Download Resume
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}