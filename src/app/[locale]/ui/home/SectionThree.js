"use client";

import Container from "../layout/Container";
import React, { useEffect, useRef } from "react";
import SplitType from "split-type";
import { gsap, ScrollTrigger } from "gsap/all";
import { useTranslations } from "next-intl";

export default function SectionThree() {
  const translate = useTranslations();

  const elementsToSplitRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const splitTypes = elementsToSplitRef.current;

    const text = new SplitType(splitTypes, { types: "words" });

    gsap.from(text.words, {
      scrollTrigger: {
        trigger: splitTypes,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 2,
        markers: false,
      },
      opacity: 0.24,
      stagger: 0.1,
      duration: 0.3,
    });

    return;
  }, []);

  return (
    <section>
      <div>
        <Container>
          <div className="w-full h-[300vh] relative md:h-full sm:h-auto">
            <div className="w-full h-auto flex flex-row justify-center items-start py-32 sticky inset-auto top-0 md:py-0">
              <div>
                <p
                  className="split-lines heading-4 leading-[1.3] h-full text-dark text-center md:text-[2.5rem] xs:text-[2rem]"
                  ref={elementsToSplitRef}
                >
                  {translate("HS3.description.part1")}{" "}
                  <span className="uppercase text-brand">
                    {translate("HS3.description.part2")}
                  </span>{" "}
                  {translate("HS3.description.part3")}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
