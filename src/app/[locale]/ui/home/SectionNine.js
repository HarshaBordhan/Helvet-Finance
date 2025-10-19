"use clients";

import Container from "../layout/Container";
import { Clock } from "../icons/Logos";
import Image from "next/image";
import Video from "../media/Video";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

export default function SectionNine() {
  const translate = useTranslations();

  const innerRef = useRef(null);
  /**
   * Hover background change
   */
  useEffect(() => {
    const innerEl = innerRef.current;

    const screenWrapper = document.querySelector(".screen_video-wrapper");
    const littleTitle = document.querySelector(".main_title");
    const btnEl = document.querySelector(".btn-el");

    const innerOnHover = () => {
      screenWrapper.style.backgroundColor = "var(--color-brand)";
      screenWrapper.style.color = "var(--color-white)";
      littleTitle.style.color = "var(--color-white)";
      btnEl.style.backgroundColor = "var(--color-white)";
      btnEl.style.color = "var(--text-dark)";
    };
    const innerOutHover = () => {
      screenWrapper.style.backgroundColor = "transparent";
      screenWrapper.style.color = "var(--text-dark)";
      littleTitle.style.color = "var(--text-dark)";
      btnEl.style.backgroundColor = "var(--surface-dark)";
      btnEl.style.color = "var(--color-white)";
    };

    innerEl.addEventListener("mouseover", innerOnHover);
    innerEl.addEventListener("mouseout", innerOutHover);

    return () => {
      innerEl.removeEventListener("mouseover", innerOnHover);
      innerEl.removeEventListener("mouseout", innerOutHover);
    };
  }, []);

  return (
    <section>
      <div className="py-32 md:py-16 screen_video-wrapper">
        <Container>
          <div className="w-full relative screen_video-inner" ref={innerRef}>
            <div className="flex justify-center items-center w-full h-full md:flex-col-reverse md:gap-10">
              <div className="flex flex-col justify-start items-stretch w-1/2 relative gap-8 md:w-full md:gap-">
                <div className="flex flex-col justify-start items-stretch gap-4">
                  <div className="md:flex flex-col items-center justify-start">
                    <div className="flex justify-start items-center gap-2 md:flex-col">
                      <span className="w-5 h-5">
                        <Clock />
                      </span>
                      <span className="main_title little_title md:text-center">
                        {translate("HS9.title")}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col justify-start items-start">
                    <h2 className="heading-4 md:text-center xs:text-[2rem]">
                      {translate("HS9.subtitle")}
                    </h2>
                  </div>
                </div>
                <div className="flex flex-col items-start justify-start md:items-center">
                  <p className="md:text-center">
                    {translate("HS9.description")}
                  </p>
                </div>
                <div className="flex flex-col justify-start items-start md:items-center">
                  <button className="btn-el flex justify-center item-center gap-2 px-6 py-[10px] rounded-[32px] bg-surfaceDark text-white">
                    <span className="font-medium">{translate("HS9.btn")}</span>
                  </button>
                </div>
              </div>
              <div className="flex justify-center items-center p-[4%] w-1/2 h-full relative md:w-3/5 sm:w-4/5 xs:w-full">
                <div className="effect_wrapper w-4/5 h-auto relative mx-auto">
                  <div className="w-full h-full overflow-hidden absolute inset-0 z-[5]">
                    <div className="w-full h-full overflow-hidden mx-auto relative z-[5] rounded-[88px] sm:rounded-[72px] xs:rounded-[64px]">
                      <div className="flex flex-col justify-center items-center p-[4%] h-full">
                        {/* Background Video */}
                        <Video src="/path/videos/Screen_Recording.mp4" />
                      </div>
                    </div>
                  </div>
                  <div className="w-auto h-full overflow-hidden relative z-[9]">
                    <Image
                      src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/64ff77f5887c105e0b995d05_iPhone%2014%20Pro.webp"
                      alt="mockup_frame"
                      width={5760}
                      height={11703}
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
