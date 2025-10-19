"use client";

import Container from "../layout/Container";
import { Account, Download2 } from "../icons/Logos";
import Image from "next/image";
import { useEffect } from "react";
import Button from "../button/Button";
import { useTranslations } from "next-intl";

export default function SectionEleven() {
  const translate = useTranslations();

  useEffect(() => {
    const screen = document.querySelector(".screen_wrapper");
    const screenTwo = document.querySelector(".screen_two");
    const screenThree = document.querySelector(".screen_three");

    const revealSection = (entries, observer) => {
      const [entry] = entries;

      // console.log(entry);

      if (entry.isIntersecting) {
        screenTwo.classList.add("screen_two-on");
        screenThree.classList.add("screen_three-on");
      }

      if (!entry.isIntersecting) {
        // Set initial styles
        screenTwo.classList.remove("screen_two-on");
        screenThree.classList.remove("screen_three-on");
      }

      // observer.unobserve(entry.target);
    };

    const sectionObserver = new IntersectionObserver(revealSection, {
      root: null,
      threshold: 0.5,
    });

    sectionObserver.observe(screen);

    return () => {
      // Clean up the observer when the component unmounts
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <section>
      <div className="screen_wrapper py-32 mx-6 relative md:py-16 xs:mx-4">
        <Container>
          <div className="flex justify-center items-center">
            <div className="flex justify-center items-center gap-6 w-full h-full md:flex-col-reverse">
              <div className="flex flex-col justify-start items-start gap-8 w-2/5 md:items-stretch md:w-full">
                <div className="flex flex-col justify-start items-stretch gap-4">
                  <div className="md:flex flex-col items-center justify-start">
                    <div className="flex justify-start items-center gap-2 md:flex-col">
                      <span className="w-5 h-5">
                        <Account />
                      </span>
                      <span className="little_title md:text-center">
                        {translate("HS11.title")}
                      </span>
                    </div>
                  </div>
                  <div className="md:flex flex-col items-center justify-start">
                    <h2 className="heading-4 xs:text-[2rem] md:text-center">
                      {translate("HS11.subtitle")}
                    </h2>
                  </div>
                </div>
                <div className="md:flex flex-col items-center justify-start md:text-center">
                  <p>{translate("HS11.description")}</p>
                </div>
                <div className="flex flex-col justify-start items-start md:items-center">
                  <Button>
                    <div className="flex justify-center items-center gap-2">
                      <span className="font-medium">Coming soon..</span>
                      <span className="w-5 h-5">
                        <Download2 />
                      </span>
                    </div>
                  </Button>
                </div>
              </div>
              <div className="flex justify-center items-center w-3/5 h-full md:w-full">
                <div className="flex justify-center items-center w-[264px] relative sm:w-auto">
                  <div className="screen_one w-full relative z-[4] sm:w-[232px] xs:w-[178px]">
                    <Image
                      src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/657607395b5fa099c4844fb4_iPhone%2015%20Pro-2.webp"
                      alt="app_screen"
                      width={2964}
                      height={6068}
                      style={{ maxWidth: "100%", height: "auto" }}
                      priority
                    />
                  </div>
                  <div className="screen_two flex justify-center items-center w-[232px] absolute inset-auto z-[3] transition-transform duration-[400ms] sm:w-[178px] xs:w-[140px] md:translate-x-[-178px] sm:translate-x-[-156px] xs:translate-x-[-64px]">
                    {" "}
                    <Image
                      src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/65760739f909b41b79499454_iPhone%2015%20Pro.webp"
                      alt="app_screen"
                      width={2964}
                      height={6068}
                      style={{ maxWidth: "100%", height: "auto" }}
                      priority
                    />
                  </div>
                  <div className="screen_three flex items-center justify-center w-[232px] absolute inset-auto z-[2] transition-transform duration-[400ms] sm:w-[178px] xs:w-[140px] md:translate-x-[178px] sm:translate-x-[156px] xs:translate-x-[64px]">
                    {" "}
                    <Image
                      src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/6576073928b3d82dddbd21de_iPhone%2015%20Pro-1.webp"
                      alt="app_screen"
                      width={2964}
                      height={6068}
                      style={{ maxWidth: "100%", height: "auto" }}
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
