import Link from "next/link";

export default function WhyChooseSection() {
  return (
    <section className="py-16 bg-[#021b46] text-white relative overflow-hidden">
      {/* Cohesive background texture with subtle globe animation */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-full object-cover opacity-55"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#021b46]/70 via-[#021b46]/50 to-[#021b46]/80" />
        <div className="absolute inset-0 flex justify-center items-center opacity-25">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-full max-w-xl"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-12 text-sm md:text-base text-blue-100">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        {/* Responsive 3-column card layout — all 3 cards completely visible with smooth tilt-to-flat hover animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-14">
          {/* Skill Library Card */}
          <div className="bg-white rounded-2xl p-7 text-black shadow-xl flex flex-col items-center transform md:-rotate-2 hover:rotate-0 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
            <div className="flex justify-center mb-5">
              <div className="w-20 h-20 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden shadow-sm">
                <img
                  src="/images/homepage/books.gif"
                  alt="Skill Library"
                  className="w-16 h-16 object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Skill Library
            </h3>
            <p className="text-gray-700 text-center text-sm leading-relaxed">
              Access our extensive library of skill assessments covering
              technical, professional, and soft skills for comprehensive
              candidate evaluation.
            </p>
          </div>

          {/* Secure Testing Card */}
          <div className="bg-white rounded-2xl p-7 text-black shadow-xl flex flex-col items-center transform md:-translate-y-3 hover:-translate-y-5 hover:shadow-2xl transition-all duration-300 border-t-4 border-[#f6c648]">
            <div className="flex justify-center mb-5">
              <div className="w-20 h-20 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden shadow-sm">
                <img
                  src="/images/homepage/guard.gif"
                  alt="Secure Testing"
                  className="w-16 h-16 object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Secure Testing
            </h3>
            <p className="text-gray-700 text-center text-sm leading-relaxed">
              Our testing is done in secure content-aware environments.
              Candidates are authenticated through multiple identification
              layers including biometric verification such as facial
              recognition, security numbers, which are then periodically
              validated throughout the test.
            </p>
          </div>

          {/* Flexible Pricing Card */}
          <div className="bg-white rounded-2xl p-7 text-black shadow-xl flex flex-col items-center transform md:rotate-2 hover:rotate-0 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
            <div className="flex justify-center mb-5">
              <div className="w-20 h-20 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden shadow-sm">
                <img
                  src="/images/homepage/dollar.gif"
                  alt="Flexible Pricing"
                  className="w-16 h-16 object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Flexible Pricing
            </h3>
            <p className="text-gray-700 text-center text-sm leading-relaxed">
              Our pricing model is designed to scale with your needs. Pay only
              for what you use with our credit-based system. Larger
              organizations can benefit from our Enterprise plan with unlimited
              testing and custom features.
            </p>
          </div>
        </div>

        <div className="text-center relative z-20">
          <h3 className="text-2xl md:text-3xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-7 text-sm md:text-base text-blue-100">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-semibold hover:bg-opacity-90 transition-all shadow-md"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
