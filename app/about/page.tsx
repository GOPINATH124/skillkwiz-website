import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-[#00285a]/55 z-[1]" />
        <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="text-center max-w-3xl mx-auto text-sm md:text-base mb-6 text-blue-100">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="flex justify-center">
            <Link
              href="/services"
              className="bg-[#f73e5d] text-white px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all shadow-md"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-white py-6">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          <div className="group bg-white overflow-hidden hover:bg-[#00418d] transition-all duration-500 p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center min-h-[260px]">
            <Image
              src="/images/aboutpage/eye.gif"
              alt="Our Vision"
              width={160}
              height={160}
              className="w-24 h-24 object-contain mb-3"
            />
            <h3 className="text-[#272727] font-bold text-lg group-hover:text-white transition-colors duration-300">
              OUR VISION
            </h3>
            <p className="mt-3 text-sm text-gray-600 group-hover:text-blue-100 text-center leading-relaxed transition-colors duration-300">
              We envision a future where skill assessments empower companies to
              grow confidently by hiring and developing talent based on data,
              not guesswork.
            </p>
          </div>
          <div className="group bg-white overflow-hidden hover:bg-[#00418d] transition-all duration-500 p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center min-h-[260px]">
            <Image
              src="/images/aboutpage/mission.gif"
              alt="Our Mission"
              width={160}
              height={160}
              className="w-24 h-24 object-contain mb-3"
            />
            <h3 className="text-[#272727] font-bold text-lg group-hover:text-white transition-colors duration-300">
              OUR MISSION
            </h3>
            <p className="mt-3 text-sm text-gray-600 group-hover:text-blue-100 text-center leading-relaxed transition-colors duration-300">
              To deliver accurate, secure, and scalable skill evaluations that
              simplify hiring and help organizations identify top talent with
              complete confidence.
            </p>
          </div>

          <div className="group bg-white overflow-hidden hover:bg-[#00418d] transition-all duration-500 p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center min-h-[260px]">
            <Image
              src="/images/aboutpage/purpose.gif"
              alt="Our Purpose"
              width={160}
              height={160}
              className="w-24 h-24 object-contain mb-3"
            />
            <h3 className="text-[#272727] font-bold text-lg group-hover:text-white transition-colors duration-300">
              OUR PURPOSE
            </h3>
            <p className="mt-3 text-sm text-gray-600 group-hover:text-blue-100 text-center leading-relaxed transition-colors duration-300">
              SkillKwiz has a single purpose: creating lasting stakeholder value
              by bridging verified candidate capabilities with real-world
              business needs.
            </p>
          </div>
        </div>
      </section>

      {/* About Section — Reduced gaps */}
      <section className="w-full bg-white py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4">
                Who We Are ?
              </h2>
              <p className="text-[#272727] mb-3 leading-relaxed">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them...
              </p>
              <p className="text-sm text-[#272727] italic mb-2">
                &ldquo;SkillKwiz has a single purpose and that is to create
                stakeholder value...&rdquo;
              </p>
              <p className="text-sm font-medium text-[#00418d]">
                -Venugopal B A
                <br />
                CEO, SkillKwiz
              </p>
            </div>

            <div className="w-full md:w-1/2 flex justify-center gap-3">
              <Image
                src="/images/aboutpage/about_who_we_are-0.png"
                alt="Team collaboration"
                height={200}
                width={150}
                loading="lazy"
                className="rounded-lg w-1/3 max-w-[160px] h-auto object-cover animate-float-delay-2"
              />
              <Image
                src="/images/aboutpage/about_who_we_are-1.png"
                alt="Team collaboration"
                height={200}
                width={150}
                loading="lazy"
                className="rounded-lg w-1/3 max-w-[160px] h-auto object-cover animate-float-delay-1"
              />
              <Image
                src="/images/aboutpage/about_who_we_are-2.png"
                alt="Team collaboration"
                height={200}
                width={150}
                loading="lazy"
                className="rounded-lg w-1/3 max-w-[160px] h-auto object-cover animate-float-delay-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/3 max-w-[300px]">
              <div className="relative rounded-lg overflow-hidden shadow-md">
                <div className="bg-[#f73e5d] p-3">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="CEO Venugopal B A"
                    width={300}
                    height={300}
                    loading="lazy"
                    className="w-full h-auto rounded"
                  />
                </div>
                <div className="bg-[#f73e5d] text-white text-center py-2.5 font-bold text-lg">
                  CEO
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-[#272727] mb-4 leading-relaxed">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-[#272727] leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section — Real video thumbnail & working playback */}
      <section className="w-full bg-white py-8 pb-12">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative rounded-xl overflow-hidden shadow-xl bg-black">
            <video
              className="w-full h-auto max-h-[540px] block"
              controls
              preload="metadata"
              playsInline
            >
              <source
                src="/images/aboutpage/about_video.mp4#t=0.5"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>
    </>
  );
}
