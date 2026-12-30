import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-14 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-8">
          {/* Left side stacked images — both clearly visible with smooth hover fan-out */}
          <div className="grid grid-cols-2 gap-4 w-full lg:w-[34%] items-center">
            <div className="transform -rotate-3 hover:rotate-0 hover:-translate-y-2 transition-all duration-500 animate-float">
              <div className="rounded-xl overflow-hidden shadow-lg border-4 border-white aspect-[3/4]">
                <Image
                  src="/images/homepage/skills_1.png"
                  alt="Professional working at night"
                  width={350}
                  height={460}
                  className="object-cover object-center w-full h-full scale-110"
                />
              </div>
            </div>
            <div className="transform rotate-2 mt-8 hover:rotate-0 hover:-translate-y-2 transition-all duration-500 animate-float-delay-1">
              <div className="rounded-xl overflow-hidden shadow-lg border-4 border-white aspect-[3/4]">
                <Image
                  src="/images/homepage/skills_2.png"
                  alt="Professional in tech environment"
                  width={350}
                  height={460}
                  className="object-cover object-center w-full h-full scale-110"
                />
              </div>
            </div>
          </div>

          {/* Center content */}
          <div className="w-full lg:w-[32%] text-center my-4 lg:my-0 z-20 px-2">
            <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4 leading-tight">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed text-base">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side stacked images — both clearly visible with smooth hover fan-out */}
          <div className="grid grid-cols-2 gap-4 w-full lg:w-[34%] items-center">
            <div className="transform -rotate-2 mt-8 hover:rotate-0 hover:-translate-y-2 transition-all duration-500 animate-float-delay-1">
              <div className="rounded-xl overflow-hidden shadow-lg border-4 border-white aspect-[3/4]">
                <Image
                  src="/images/homepage/skills_3.png"
                  alt="Professional at workstation"
                  width={350}
                  height={460}
                  className="object-cover object-center w-full h-full scale-110"
                />
              </div>
            </div>
            <div className="transform rotate-3 hover:rotate-0 hover:-translate-y-2 transition-all duration-500 animate-float-delay-2">
              <div className="rounded-xl overflow-hidden shadow-lg border-4 border-white aspect-[3/4]">
                <Image
                  src="/images/homepage/skills_4.png"
                  alt="Business professional looking at digital interface"
                  width={350}
                  height={460}
                  className="object-cover object-center w-full h-full scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
