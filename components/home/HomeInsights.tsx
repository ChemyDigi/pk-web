"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { linkedInPosts, type LinkedInPost } from "@/data/linkedinPosts";
import "@/css/home/HomeInsights.css";

const MAX_TAGS = 3;
const LONG_TEXT_CHARS = 160;
const LONG_TEXT_LINES = 3;

interface HomeInsightsProps {
  posts?: LinkedInPost[];
}

export default function HomeInsights({ posts = linkedInPosts }: HomeInsightsProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Check scroll positions to enable/disable arrow buttons
  const checkScrollState = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      checkScrollState();
      container.addEventListener("scroll", checkScrollState, { passive: true });
      window.addEventListener("resize", checkScrollState);
      return () => {
        container.removeEventListener("scroll", checkScrollState);
        window.removeEventListener("resize", checkScrollState);
      };
    }
  }, [posts]);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const cardWidth = 380;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -cardWidth : cardWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="home-insights-section" id="insights" aria-label="Latest LinkedIn Insights">
      <div className="home-insights-container">
        
        {/* Section Header */}
        <div className="home-insights-header">
          {/* Eyebrow Badge */}
          <div className="home-insights-badge">
            <span className="home-insights-badge-line" aria-hidden="true" />
            <span className="home-insights-badge-text">Latest Insights</span>
          </div>

          {/* Headline and Arrows Row */}
          <div className="home-insights-title-row">
            <h2 className="home-insights-heading">
              Thoughts, achievements, and <br className="hidden sm:inline" />
              industry perspectives
            </h2>

            {/* Carousel Arrows */}
            <div className="home-insights-arrows">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                disabled={!canScrollLeft}
                className={`home-insights-arrow-btn home-insights-arrow-left ${
                  !canScrollLeft ? "home-insights-arrow-disabled" : ""
                }`}
                aria-label="Previous posts"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => handleScroll("right")}
                disabled={!canScrollRight}
                className={`home-insights-arrow-btn home-insights-arrow-right ${
                  !canScrollRight ? "home-insights-arrow-disabled" : ""
                }`}
                aria-label="Next posts"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Slider Track */}
        <div className="home-insights-track" ref={scrollContainerRef}>
          {posts.map((post) => {
            const isLongText =
              post.text.length > LONG_TEXT_CHARS || post.text.split("\n").length > LONG_TEXT_LINES;
            return (
            <article
              key={post.postUrl}
              className={`home-insights-card ${!post.image ? "home-insights-card--text-only" : ""}`}
            >
              {/* Card Body Text */}
              <div className="home-insights-card-body">
                <p className="home-insights-card-text">{post.text}</p>
                {isLongText && (
                  <a
                    href={post.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="home-insights-see-more"
                    aria-label="Read the full post on LinkedIn"
                  >
                    …see more
                  </a>
                )}
                <div className="home-insights-card-tags">
                  {post.tags.slice(0, MAX_TAGS).map((tag) => (
                    <a
                      key={tag}
                      href={post.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="home-insights-tag"
                    >
                      {tag}{" "}
                    </a>
                  ))}
                </div>
              </div>

              {/* Card Image */}
              {post.image && (
              <a
                href={post.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="home-insights-card-media"
                aria-label={`Open LinkedIn post: ${post.alt || post.text.slice(0, 60)}`}
              >
                <Image
                  src={post.image}
                  alt={post.alt}
                  width={600}
                  height={600}
                  className="home-insights-post-img"
                />
                {post.isVideo && (
                  <span className="home-insights-play-badge" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" />
                    </svg>
                  </span>
                )}
              </a>
              )}

            </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
