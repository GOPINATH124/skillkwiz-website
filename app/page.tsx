"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  const [scrollStage, setScrollStage] = useState(0);
  const [isCallCenterVisible, setIsCallCenterVisible] = useState(false);
  const globeRef = useRef<HTMLDivElement>(null);
  const callCenterRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 100) {
        setScrollStage(0);
      } else if (scrollY < 400) {
        setScrollStage(1);
      } else {
        setScrollStage(2);
      }
    };

    const observerOptions: IntersectionObserverInit = {
      threshold: 0.2,
      rootMargin: "-100px",
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.target === callCenterRef.current) {
          setIsCallCenterVisible(entry.isIntersecting);
        }
      });
    };

    const observer = new IntersectionObserver(
      handleIntersection,
      observerOptions
    );

    if (callCenterRef.current) {
      observer.observe(callCenterRef.current);
    }

    window.addEventListener("scroll", handleScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Main container with relative positioning */}
      <div className="relative">
        {/* Video Section at the top */}
        <section
          ref={heroRef}
          className="relative w-full min-h-[460px] h-[68vh] max-h-[620px] text-white overflow-hidden"
          style={{ zIndex: 1 }}
        >
          {/* Background Video */}
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-[#001a3d]/40 z-[1]" />

          <div className="max-w-7xl mx-auto px-6 py-10 relative z-10 h-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
              <div className="pb-10 lg:pb-0">
                <h1 className="text-4xl md:text-5xl font-bold mb-5 drop-shadow leading-tight">
                  Assessments in Secure Centers
                </h1>
                <p className="text-base md:text-lg text-blue-100 mb-7 max-w-lg leading-relaxed">
                  Authenticated skill evaluations conducted in secure,
                  content-aware environments — helping you hire verified talent
                  faster.
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all shadow-lg"
                >
                  Get Started
                </Link>
              </div>

              {/* Globe Image positioned to the right of the text */}
              <div ref={globeRef} className="flex justify-center items-center pb-10 lg:pb-0">
                <Image
                  src="/images/homepage/home_globe.gif"
                  alt="SkillKwiz assessment platform"
                  width={560}
                  height={380}
                  className="w-full max-w-sm lg:max-w-md h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Call Center Image — Cleanly positioned and centered below the hero video */}
        <div
          ref={callCenterRef}
          className="relative w-full bg-white pt-6 pb-2 overflow-hidden"
          style={{ zIndex: 2 }}
        >
          <div className="max-w-5xl mx-auto px-4 flex justify-center">
            <Image
              src="/images/homepage/call-center.png"
              alt="Call center agents with headsets"
              width={1920}
              height={980}
              className="w-full h-auto max-h-[380px] object-contain object-center"
            />
          </div>
        </div>

        {/* SkillKwiz Tag — Centered cleanly above the carousel */}
        <div className="relative mt-6" style={{ zIndex: 3 }}>
          <div className="max-w-7xl mx-auto px-6 mb-5">
            <div className="bg-[#f6c648] text-[#00418d] py-3 px-7 inline-block transform -skew-x-6 shadow-md rounded-sm">
              <div className="transform skew-x-6">
                <h2 className="text-lg md:text-xl font-bold">
                  SkillKwiz – Verified Skills, Simplified Hiring
                </h2>
              </div>
            </div>
          </div>

          {/* Letter Carousel */}
          <div className="mb-10">
            <LetterCarousel />
          </div>
        </div>
      </div>

      {/* Rest of the content */}
      <div className="bg-white relative" style={{ zIndex: 3 }}>
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
