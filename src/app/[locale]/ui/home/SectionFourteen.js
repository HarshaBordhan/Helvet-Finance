"use client";

import Link from "next/link";
import { JoinStar } from "../icons/Logos";
import MarqueeCursor from "../cursor/MarqueeCursor";
import { useState, useEffect, useRef } from "react";
import Marquee from "react-fast-marquee";

export default function SectionFourteen({ onElView }) {
  const [marqueeEl, setMarqueeEl] = useState();
  const marqueeWrapper = useRef(null);

  /**
   * Element in View
   */

  useEffect(() => {
    const el = marqueeWrapper.current;
    const slider = document.querySelector(".marquee_slider");

    const handleScroll = () => {
      if (el) {
        const section = el.getBoundingClientRect();
        const scroll = window.scrollY;
        const wHeight = window.innerHeight;
        const TotalScroll = scroll - wHeight * 8;
        const totalTop = section.top + wHeight * 6;

        if (totalTop <= TotalScroll) {
          const sliderScrolled = TotalScroll - totalTop;
          const sliderMoved = ((sliderScrolled * 30) / 100) * 2;

          slider.style.transform = `translateX(-${sliderMoved}px)`;

          // onElView();
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [onElView]);

  /**
   * Marquee Cursor
   */
  const handleMouseOver = () => {
    if (marqueeEl) {
      marqueeEl.style.opacity = 1;
    } else {
      console.error("Element not found");
    }
  };

  const handleMouseOut = () => {
    if (marqueeEl) {
      marqueeEl.style.opacity = 0;
    } else {
      console.error("Element not found");
    }
  };

  return (
    <section className="relative">
      <div
        className="marquee_wrapper relative py-32 sm:py-16"
        ref={marqueeWrapper}
      >
        <div
          className="relative"
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        >
          <Link href="https://app.helvetfinance.ch/" legacyBehavior>
            <a
              target="_blank"
              className="join_story w-full h-full overflow-hidden absolute inset-0 z-[1] text-white opacity-0"
            >
              <span className="flex justify-start items-stretch font-bold text-[10.12rem] sm:text-[4rem]">
                Join our Story
              </span>
            </a>
          </Link>

          <MarqueeCursor setMarqueeEl={setMarqueeEl} />

          <div className="marquee overflow-hidden flex pointer-events-none">
            <div className="hsxiv_view_desktop md:hidden">
              <div className="marquee_slider relative flex shrink-0">
                <Marquee autoFil={false} speed={40}>
                  <div className="flex flex-row-reverse shrink-0">
                    <div className="flex justify-start items-center">
                      <span className="mr-16 font-bold text-[10.12rem] sm:text-[4rem]">
                        Join Our Story
                      </span>
                      <span className="w-10 h-10 mr-16">
                        <JoinStar />
                      </span>
                    </div>

                    <div className="flex justify-start items-center">
                      <span className="mr-16 font-bold text-[10.12rem] sm:text-[4rem]">
                        Join Our Story
                      </span>
                      <span className="w-10 h-10 mr-16">
                        <JoinStar />
                      </span>
                    </div>

                    <div className="flex justify-start items-center">
                      <span className="mr-16 font-bold text-[10.12rem] sm:text-[4rem]">
                        Join Our Story
                      </span>
                      <span className="w-10 h-10 mr-16">
                        <JoinStar />
                      </span>
                    </div>

                    <div className="flex justify-start items-center">
                      <span className="mr-16 font-bold text-[10.12rem] sm:text-[4rem]">
                        Join Our Story
                      </span>
                      <span className="w-10 h-10 mr-16">
                        <JoinStar />
                      </span>
                    </div>

                    <div className="flex justify-start items-center">
                      <span className="mr-16 font-bold text-[10.12rem] sm:text-[4rem]">
                        Join Our Story
                      </span>
                      <span className="w-10 h-10 mr-16">
                        <JoinStar />
                      </span>
                    </div>
                  </div>
                </Marquee>
              </div>
            </div>
            <div className="hsxiv_view_mobile hidden md:flex">
              <Marquee autoFil={true} speed={40}>
                <div className="flex flex-row-reverse shrink-0">
                  <div className="flex justify-start items-center">
                    <span className="mr-16 font-bold text-[10.12rem] sm:text-[4rem]">
                      Join Our Story
                    </span>
                    <span className="w-10 h-10 mr-16">
                      <JoinStar />
                    </span>
                  </div>

                  <div className="flex justify-start items-center">
                    <span className="mr-16 font-bold text-[10.12rem] sm:text-[4rem]">
                      Join Our Story
                    </span>
                    <span className="w-10 h-10 mr-16">
                      <JoinStar />
                    </span>
                  </div>

                  <div className="flex justify-start items-center">
                    <span className="mr-16 font-bold text-[10.12rem] sm:text-[4rem]">
                      Join Our Story
                    </span>
                    <span className="w-10 h-10 mr-16">
                      <JoinStar />
                    </span>
                  </div>
                </div>
              </Marquee>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
