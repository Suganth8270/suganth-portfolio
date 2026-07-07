export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28 bg-linear-to-b from-white/90 to-green-50/90"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center">

          <span className="inline-flex px-5 py-2 rounded-full bg-green-100 text-green-700 font-semibold text-sm">
            Contact
          </span>

          <h2 className="mt-6 text-5xl font-black text-gray-900">
            Let's
            <span className="text-green-600"> Connect</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600 max-w-3xl mx-auto">
            Whether it's biotechnology research, bioinformatics,
            software development or collaboration on innovative
            projects, I'd be happy to connect with you.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-10 mt-20">

          {/* Left Side */}

          <div className="rounded-4xl border-2 border-green-200 bg-white p-10 shadow-lg hover:shadow-[0_0_60px_rgba(34,197,94,0.18)] transition-all duration-500">

            <h3 className="text-3xl font-bold text-gray-900 mb-8">
              Contact Information
            </h3>

            <div className="space-y-8">

              <div>
                <p className="text-green-600 font-semibold uppercase tracking-wider">
                  Email
                </p>

                <a
                  href="mailto:g.suganth8270@gmail.com"
                  className="text-xl text-gray-800 hover:text-green-600 transition"
                >
                  g.suganth8270@gmail.com
                </a>
              </div>

              <div>
                <p className="text-green-600 font-semibold uppercase tracking-wider">
                  Phone
                </p>

                <a
                  href="tel:+919489883303"
                  className="text-xl text-gray-800 hover:text-green-600 transition"
                >
                  +91 9489883303
                </a>
              </div>

              <div>
                <p className="text-green-600 font-semibold uppercase tracking-wider">
                  LinkedIn
                </p>

                <a
                  href="https://www.linkedin.com/in/suganthoff3125"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl text-gray-800 hover:text-green-600 transition"
                >
                  linkedin.com/in/suganthoff3125
                </a>
              </div>

              <div>
                <p className="text-green-600 font-semibold uppercase tracking-wider">
                  Location
                </p>

                <p className="text-xl text-gray-800">
                  Erode, Tamil Nadu, India
                </p>
              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="rounded-4xl border-2 border-green-200 bg-white p-10 shadow-lg hover:shadow-[0_0_60px_rgba(34,197,94,0.18)] transition-all duration-500 flex flex-col justify-center">

            <h3 className="text-3xl font-bold text-gray-900">
              Ready to Collaborate?
            </h3>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              I'm always open to discussing research opportunities,
              bioinformatics projects, software development and
              innovative ideas. Feel free to reach out through email
              or connect with me on LinkedIn.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <a
                href="mailto:g.suganth8270@gmail.com"
                className="px-8 py-4 rounded-full bg-green-600 text-white font-semibold hover:bg-green-700 transition-all duration-300 hover:shadow-[0_0_35px_rgba(34,197,94,0.35)]"
              >
                Send Email
              </a>

              <a
                href="https://www.linkedin.com/in/suganthoff3125"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full border-2 border-green-600 text-green-700 font-semibold hover:bg-green-600 hover:text-white transition-all duration-300"
              >
                LinkedIn
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}