"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import "@/css/about/AboutAwards.css";

interface AwardItem {
  id: string;
  giantLine1: string;
  giantLine2: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const awards: AwardItem[] = [
  {
    id: "capacity-builder",
    giantLine1: "Best Capacity",
    giantLine2: "Builder Award",
    title: "Winner – ARSM Unit | Union Assurance Annual Awards 2025",
    description:
      "Recognised for outstanding commitment to developing people, strengthening team capabilities, and inspiring consistent professional growth. This award reflects exceptional leadership and dedication to building a high performing, future ready team.",
    image: "/images/about/Awards 1.png",
    alt: "Winner - Best Capacity Builder Award - Pradeep Liyanage",
  },
  {
    id: "platinum-award",
    giantLine1: "Annual Awards 2025",
    giantLine2: "Platinum Award",
    title: "Platinum Winner | Union Assurance Annual Awards 2025",
    description:
      "Honoured with the highest tier Platinum Award in recognition of outstanding business excellence, stellar production benchmarks, and enduring dedication to providing lifelong financial security.",
    image: "/images/about/Awards 2.png",
    alt: "Platinum Award Winner - Annual Awards 2025 - Pradeep Liyanage",
  },
  {
    id: "leader-unit-award",
    giantLine1: "Best Leader Unit",
    giantLine2: "1st Runner-Up",
    title: "1st Runner-Up – Best ARSM Unit | Union Assurance Annual Awards 2025",
    description:
      "Awarded 1st Runner-Up for exemplary unit mentorship and regional sales management, demonstrating strategic leadership, collaborative empowerment, and relentless commitment to professional standards.",
    image: "/images/about/Awards 3.png",
    alt: "1st Runner-Up Best ARSM Unit Award - Pradeep Liyanage",
  },
  {
    id: "slim-national-sales-2026",
    giantLine1: "SLIM Awards 2026",
    giantLine2: "Bronze Award",
    title: "Bronze Award – Sales Supervisors (Life Insurance) | SLIM National Sales Awards 2026",
    description:
      "Honoured with the Bronze Award in the Sales Supervisor Category under Life Insurance at the SLIM National Sales Awards Silver Jubilee 2026, reflecting national recognition for sales excellence, leadership, and outstanding performance.",
    image: "/images/about/National Sales Awards Trophy.png",
    alt: "Bronze Award - SLIM National Sales Awards 2026 - Pradeep Liyanage",
  },
  {
    id: "leader-conference-2026",
    giantLine1: "Leader Conference",
    giantLine2: "2nd Runner-Up",
    title: "2nd Runner-Up – Highest ANBP Producer 1H | Union Assurance Leader Conference 2026",
    description:
      "Recognised as 2nd Runner-Up for Highest ANBP Producer (1H) in the Regional Sales Manager Category at the Union Assurance Leader Conference 2026, representing the Borella Region with exceptional leadership and production results.",
    image: "/images/about/Clear acrylic trophy with base.png",
    alt: "2nd Runner-Up Highest ANBP Producer 1H - Leader Conference 2026 - Pradeep Liyanage",
  },
  {
    id: "best-development-officer-2019",
    giantLine1: "Annual Awards 2019",
    giantLine2: "1st Runner-Up",
    title: "1st Runner-Up – Best Development Officer | Union Assurance Annual Awards 2019",
    description:
      "Awarded 1st Runner-Up for Best Development Officer representing City 3 Branch at the Union Assurance Annual Awards 2019, recognising sustained excellence in business growth, client trust, and agency development.",
    image: "/images/about/Isolated acrylic award trophy.png",
    alt: "1st Runner-Up Best Development Officer - Union Assurance Annual Awards 2019 - Pradeep Liyanage",
  },
];

export default function AboutAwards() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const scrollToAwards = () => {
        if (window.location.hash === "#awards") {
          const el = document.getElementById("awards");
          if (el) {
            const navbarOffset = window.innerWidth < 1024 ? 80 : 40;
            const targetY = el.getBoundingClientRect().top + window.scrollY - navbarOffset;
            window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
          }
        }
      };

      scrollToAwards();
      const t1 = setTimeout(scrollToAwards, 120);
      const t2 = setTimeout(scrollToAwards, 350);

      window.addEventListener("hashchange", scrollToAwards);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        window.removeEventListener("hashchange", scrollToAwards);
      };
    }
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev < awards.length - 1 ? prev + 1 : 0));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : awards.length - 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  return (
    <section className="about-awards-section" id="awards">
      {/* Cinematic Smoke Atmosphere Background */}
      <div className="about-awards-bg-container" aria-hidden="true">
        <Image
          src="/images/about/AboutBackground.jpg"
          alt="Cinematic atmospheric smoke background"
          fill
          quality={95}
          className="about-awards-bg-img"
        />
        <div className="about-awards-bg-overlay" />
      </div>

      <div className="about-awards-container">
        
        {/* Section Header */}
        <div className="about-awards-header">
          {/* Badge */}
          <div className="about-awards-badge">
            <span className="about-awards-badge-line" aria-hidden="true" />
            <span className="about-awards-badge-text">Awards & Achievements</span>
          </div>

          {/* Heading */}
          <h2 className="about-awards-heading">
            Celebrating Excellence Through Awards
          </h2>

          {/* Subheading */}
          <p className="about-awards-subheading">
            Recognising a journey of dedication, leadership, and award-winning professional achievements.
          </p>
        </div>

        {/* Showcase Stage */}
        <div
          className="about-awards-stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          
          {/* Left: Giant Typography Backdrop + 3D Trophy Showcase Stack */}
          <div className="about-awards-visual-stack">
            {awards.map((award, idx) => {
              const isCurrent = idx === activeIndex;
              const isPrev = idx === (activeIndex === 0 ? awards.length - 1 : activeIndex - 1);
              const stateClass = isCurrent
                ? "is-active"
                : isPrev
                ? "is-prev"
                : "is-next";

              return (
                <div
                  key={award.id}
                  className={`about-awards-visual-slide ${stateClass}`}
                  aria-hidden={!isCurrent}
                >
                  {/* Giant Title Backdrop */}
                  <div className="about-awards-giant-text">
                    <span className="about-awards-giant-line1">{award.giantLine1}</span>
                    <span className="about-awards-giant-line2">{award.giantLine2}</span>
                  </div>

                  {/* Foreground Trophy Image */}
                  <div className="about-awards-trophy-wrapper">
                    <Image
                      src={award.image}
                      alt={award.alt}
                      width={500}
                      height={700}
                      quality={95}
                      className="about-awards-trophy-img"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center-Right: Award Narrative Details Stack */}
          <div className="about-awards-details-stack">
            {awards.map((award, idx) => {
              const isCurrent = idx === activeIndex;
              const isPrev = idx === (activeIndex === 0 ? awards.length - 1 : activeIndex - 1);
              const stateClass = isCurrent
                ? "is-active"
                : isPrev
                ? "is-prev"
                : "is-next";

              return (
                <div
                  key={award.id}
                  className={`about-awards-detail-slide ${stateClass}`}
                  aria-hidden={!isCurrent}
                >
                  <h3 className="about-awards-detail-title">{award.title}</h3>
                  <p className="about-awards-detail-desc">{award.description}</p>
                </div>
              );
            })}
          </div>

          {/* Interactive Navigation Controls: Prev, Dots, Next */}
          <div className="about-awards-nav">
            <button
              type="button"
              onClick={handlePrev}
              className="about-awards-nav-btn about-awards-nav-prev"
              aria-label="Previous award showcase"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Pagination Indicator Dots */}
            <div className="about-awards-pagination" role="tablist" aria-label="Award selection">
              {awards.map((award, idx) => (
                <button
                  key={award.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`about-awards-dot ${idx === activeIndex ? "is-active" : ""}`}
                  aria-label={`View ${award.title}`}
                  aria-selected={idx === activeIndex}
                  role="tab"
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="about-awards-nav-btn about-awards-nav-next"
              aria-label="Next award showcase"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
