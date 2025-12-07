import React from "react";
import { ArrowDownToLine, Eye } from "lucide-react";
import { Particles } from "../components/Particles";

const ResumeSection = () => {
  return (
    <section
      id="resume"
      className="mt-20 md:mt-30 py-16 px-6 backdrop-blur-md text-white text-center "
    >
      <Particles
        className='absolute inset-0 -z-50'
        quantity={100}
        ease={80}
        color={"#ffffff"}
        refresh
      />
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">My Resume</h2>
        <p className="text-gray-400 mb-8 text-sm md:text-base">
          Here's a copy of my latest resume. You can view it online or download it for later.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 ">

          <a
            href="/assets/Tanmay_kumar.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition duration-300"
          >
            <Eye size={20} />
            View Resume
          </a>

        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
