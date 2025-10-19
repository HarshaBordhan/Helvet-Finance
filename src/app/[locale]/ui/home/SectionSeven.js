"use client";

import Container from "../layout/Container";
import {
  PillarDollar2,
  PillarRocket2,
  PillarTrophy2,
  LinkArrow,
} from "../icons/Logos";
import { useEffect, useRef } from "react";
import Button from "../button/Button";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function SectionSeven() {
  const translate = useTranslations();

  const wrapper = useRef(null);

  useEffect(() => {
    const el = wrapper.current;
    const leftEl = document.querySelector(".hs7_leftEl");
    const rightEl = document.querySelector(".hs7_rightEl");

    const revealSection = (entries, observer) => {
      const [entry] = entries;

      // console.log(entry);

      if (entry.isIntersecting) {
        leftEl.classList.add("fadein");
        rightEl.classList.add("fadein");
      }

      if (!entry.isIntersecting) {
        // Set initial styles
        leftEl.classList.remove("fadein");
        rightEl.classList.remove("fadein");
      }

      // observer.unobserve(entry.target);
    };

    const sectionObserver = new IntersectionObserver(revealSection, {
      root: null,
      threshold: 0.3,
    });

    sectionObserver.observe(el);

    return () => {
      // Clean up the observer when the component unmounts
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <section>
      <div className="pb-32 md:py-16">
        <Container>
          <div className="flex flex-row justify-center items-center w-full h-full">
            <div
              className="flex flex-row justify-start items-stretch gap-6 md:flex-col"
              ref={wrapper}
            >
              <div className="hs7_leftEl flex flex-col justify-center items-stretch w-full bg-white border border-borderDark rounded-2xl opacity-0 translate-y-[20px]  transition-all duration-[600ms] shadow-[135_8px_64px_0px_rgba(0,0,0,0.08)]">
                <div className="flex flex-row justify-start items-center gap-6 px-10 py-6">
                  <div className="p-6 rounded-full bg-[rgba(216,48,48,0.06)] sm:p-4">
                    <span className="w-8 h-8">
                      <PillarDollar2 />
                    </span>
                  </div>
                  <span className="font-medium text-xl">
                    {/* Prévoyance Professionnelle Maintenir le niveau de vie */}
                    {translate("HS7.Items.item1")}
                  </span>
                </div>
                <div className="flex flex-row justify-start items-center gap-6 px-10 py-6">
                  <div className="p-6 rounded-full bg-[rgba(216,48,48,0.06)] sm:p-4">
                    <span className="w-8 h-8">
                      <PillarRocket2 />
                    </span>
                  </div>
                  <span className="font-medium text-xl">
                    {/* Prévention Minimum vital */}
                    {translate("HS7.Items.item2")}
                  </span>
                </div>
                <div className="flex flex-row justify-start items-center gap-6 px-10 py-6">
                  <div className="p-6 rounded-full bg-[rgba(216,48,48,0.06)] sm:p-4">
                    <span className="w-8 h-8">
                      <PillarTrophy2 />
                    </span>
                  </div>
                  <span className="font-medium text-xl">
                    {/* Prévoyance Complément Individuel */}
                    {translate("HS7.Items.item3")}
                  </span>
                </div>
              </div>
              <div className="hs7_rightEl flex flex-col justify-start items-stretch gap-8 p-12 w-full relative bg-white border border-borderDark rounded-2xl opacity-0 translate-y-[20px]  transition-all duration-[600ms] shadow-[135_8px_64px _0px_rgba(0,0,0,0.08)] xs:items-center">
                <div className="flex flex-col justify-start items-start">
                  <h3 className="heading-4 xs:text-center xs:text-[2rem]">
                    {translate("HS7.title")}
                  </h3>
                </div>
                <div className="flex flex-col items-start justify-start">
                  <p className="xs:text-center">
                    {translate("HS7.description")}
                  </p>
                </div>
                <div className="flex flex-row items-stretch justify-between gap-4 sm:flex-col sm:items-center">
                  <div
                    onClick={() => {
                      $crisp.push(["do", "chat:open"]);
                    }}
                  >
                    <Button>
                      <div className="flex flex-row justify-center items-center gap-2">
                        <span> {translate("HS7.btn")}</span>
                        <span className="w-6 h-6">
                          <LinkArrow />
                        </span>
                      </div>
                    </Button>
                  </div>

                  <div className="flex justify-between items-center gap-2 sm:justify-start">
                    <span className="text-[#9F9F9F] text-xs font-light">
                      Powered by
                    </span>
                    <span className="w-[86px] h-5">
                      <Image
                        src="/path/images/helvetia 1.png"
                        alt="brand-logo"
                        width={86}
                        height={20}
                        style={{
                          maxWidth: "100%",
                          width: "auto",
                          height: "auto",
                        }}
                        priority
                      />
                    </span>
                  </div>
                </div>
                {/* <div className="absolute top-[0%] right-[0%] left-auto bottom-auto md:top-auto md:bottom-[0%] xs:static">
                // {lottie animation}
                </div> */}
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
