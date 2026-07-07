import Image from "next/image";
import ImageReveal from "@/components/ImageReveal";
export default function Hero() {
  return (

    <section 
    id="home"
    className="min-h-screen bg-white/90 flex items-center pt-36">
    
      <div className="max-w-7xl mx-auto px-8 lg:px-20 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <div>

          <div className="w-20 h-1 bg-green-600 rounded-full mb-8"></div>

          <p className="uppercase tracking-[6px] text-green-700 font-semibold text-sm">
            Biotechnology • Developer • Creator
          </p>

          <h1 className="mt-6 text-6xl lg:text-7xl font-black leading-tight text-black">
            Where Biology
            <br />
            Meets Innovation.
          </h1>

          <p className="mt-8 text-xl text-gray-600 leading-9 max-w-xl">
            Passionate Biotechnology student dedicated to
            building sustainable research, innovative
            biotechnology products, and intelligent software
            solutions that create a positive impact.
          </p>

          <div className="mt-10 flex gap-5">

  <a
    href="#projects"
    className="bg-green-600 hover:bg-green-700 transition text-white px-8 py-4 rounded-full font-semibold shadow-lg"
  >
    Explore My Work
  </a>

  <a
    href="#resume"
    className="border border-gray-300 hover:border-green-600 hover:text-green-600 px-8 py-4 rounded-full font-semibold transition"
  >
    Download Resume
  </a>

</div>

        </div>

        {/* RIGHT SIDE */}

<div className="flex justify-center">

  <div className="relative">

    <div className="absolute -inset-5 bg-green-400/20 blur-3xl rounded-full"></div>

    <ImageReveal />

  </div>

</div>

      </div>
    </section>
  );
}