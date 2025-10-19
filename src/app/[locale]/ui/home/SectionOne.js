"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Tabs from "../tabs/Tabs";
import Lottie from "lottie-react";
import { useTranslations } from "next-intl";
// import HeadingAnimation from "../../../../../public/path/lotties/website_header_red_outline.json";

export default function SectionOne({ domEl }) {
  const translate = useTranslations();
  /**
   *  lottie animation
   */
  const lottieRef = useRef();

  useEffect(() => {
    const playAnimation = () => {
      if (lottieRef.current) {
        lottieRef.current.play();
      }
    };

    const timer = setTimeout(playAnimation, 4000);

    return () => clearTimeout(timer);
  }, []);

  /**
   * custom cursor and users icon
   */
  const mouseOverRef = useRef(null);

  useEffect(() => {
    const users = document.querySelectorAll(".user_icon");
    const yIcon = document.querySelector(".near_plus");
    const mouseOver = mouseOverRef.current;

    const moveOver = () => {
      if (domEl) domEl.style.opacity = 1;

      users.forEach((user) => {
        user.style.transform = "translateX(0px)";
      });

      yIcon.style.transform = "scale(1)";
    };

    const moveOut = () => {
      if (domEl) domEl.style.opacity = 0;

      users.forEach((user) => {
        user.style.transform = "translateX(20px)";
      });

      yIcon.style.transform = "scale(0)";
    };

    mouseOver.addEventListener("mouseover", moveOver);
    mouseOver.addEventListener("mouseout", moveOut);

    return () => {
      mouseOver.removeEventListener("mouseover", moveOver);
      mouseOver.removeEventListener("mouseout", moveOut);
    };
  }, [domEl]);

  /**
   * frame rotation
   */
  useEffect(() => {
    const rotateDiv = document.querySelector(".transform_div");

    const rotation = () => {
      const value = window.scrollY * (6 / 100);

      if (value < 60) {
        rotateDiv.style.transform = `rotateX(${-value}deg)`;
        // console.log(value);
      } else {
        rotateDiv.style.transform = `rotateX(${-60}deg)`;
      }
    };

    window.addEventListener("scroll", rotation);
    return () => window.removeEventListener("scroll"), rotation;
  }, []);

  return (
    <section>
      <div className="h-full flex flex-col justify-center items-center py-10">
        <div className="hs1-view_desktop transform_wrapper flex flex-row items-center relative z-[1] opacity-100 sm:hidden">
          <div className="transform_div max-w-[1204px] mx-auto w-full px-6 relative z-[1] rotate-0 sm:hidden">
            <div
              className={`mouse_visible relative z-[1] cursor-none`}
              ref={mouseOverRef}
            >
              <div className="flex flex-row justify-between items-center px-4 h-[7%] absolute left-0 top-0 right-0 bottom-auto z-[10]">
                <div className="mac_indicators flex flex-row justify-start items-center gap-2 h-12">
                  <div className="w-3 h-3 overflow-hidden relative rounded-full border border-[rgba(255,255,255,0.14)]">
                    <div className="icon w-full h-full absolute inset-0 rounded-full bg-[#f36c5f]"></div>
                  </div>
                  <div className="w-3 h-3 overflow-hidden relative rounded-full border border-[rgba(255,255,255,0.14)]">
                    {" "}
                    <div className="icon w-full h-full absolute inset-0 rounded-full bg-[#f8bd4d]"></div>
                  </div>
                  <div className="w-3 h-3 overflow-hidden relative rounded-full border border-[rgba(255,255,255,0.14)]">
                    {" "}
                    <div className="icon w-full h-full absolute inset-0 rounded-full bg-[#53c14f]"></div>
                  </div>
                </div>
                <div className="flex flex-row justify-start items-stretch">
                  <div className="flex flex-row justify-start items-stretch">
                    <div className="user_icon order-1 flex flex-col justify-center items-center w-6 h-6 text-white rounded-xl bg-purple">
                      M
                    </div>
                    <div className="user_icon order-1 flex flex-col justify-center items-center w-6 h-6 text-white rounded-xl bg-blue ml-[-5px]">
                      K
                    </div>
                    <div className="user_icon order-1 flex flex-col justify-center items-center w-6 h-6 text-white rounded-xl bg-red ml-[-5px]">
                      S
                    </div>
                    <div className="user_icon near_plus order-1 flex flex-col justify-center items-center w-6 h-6 text-white rounded-xl bg-[#31b970] ml-[-5px] relative">
                      Y
                    </div>
                    <div className="user_icon-plus order-1 flex flex-col justify-center items-center w-6 h-6 text-white rounded-xl bg-brand relative z-[1] ml-[-5px]">
                      +
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-row justify-stretch items-stretch mx-auto w-full h-full absolute inset-0 z-[2]">
                <div className="left flex flex-row justify-center items-center w-1/2 relative">
                  {/* lottie animation */}
                  <Lottie
                    loop={false}
                    // animationData={HeadingAnimation}
                    // path="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/6563a2d28f99234fc037c7dd_changes_black.json"
                    path="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/65b7ec492ccfcd157bdc634e_Lottie_main.json"
                    rendererSettings={{ preserveAspectRatio: "xMidYMid slice" }}
                    lottieRef={lottieRef}
                  />
                </div>
                <div className="right grow-0 shrink-0 flex flex-col justify-center items-start pr-12 w-1/2 relative">
                  <div className="grow-0 shrink-0 w-full h-auto overflow-hidden relative text-[0.8125rem] rounded-2xl border-none shadow-[0_4px_64px_0px_rgba(0,0,0,0.16)] md:w-4/5">
                    <div className="px-6 py-4 absolute z-[2]">
                      <Image
                        src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/655b6daed13ee4b7f43f68ca_logo.png"
                        alt="tabs_logo"
                        className="w-auto h-[20px]"
                        width={80}
                        height={20}
                        style={{
                          maxWidth: "100%",
                          height: "auto",
                        }}
                        priority
                      />
                    </div>
                    <Tabs />
                  </div>
                </div>
              </div>
              <div className="relative z-[1]">
                <Image
                  src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/65630c80332c7603e8cbf38f_Frame.webp"
                  alt="browse_frame"
                  width={2408}
                  height={1355}
                  style={{
                    maxWidth: "100%",
                    height: "auto",
                  }}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
        <div className="hs1-view_mobile hidden w-full relative z-[1] sm:block">
          <div className="transform_div-mobile mx-auto px-6 w-full max-w-[480px] relative z-[1] rotate-0">
            <div className="relative z-[1]">
              <div className="flex flex-row justify-between items-center px-4 h-[7%] absolute left-0 top-0 right-0 bottom-auto z-[10] sm:justify-end">
                <div className="flex flex-row justify-start items-center gap-2 h-12 sm:hidden">
                  <div className="w-3 h-3 overflow-hidden relative rounded-full border border-[rgba(255, 255, 255, 0.14)]">
                    <div className="w-full h-full absolute inset-0 rounded-full bg-[#f36c5f]"></div>
                  </div>
                  <div className="w-3 h-3 overflow-hidden relative rounded-full border border-[rgba(255, 255, 255, 0.14)]">
                    {" "}
                    <div className="w-full h-full absolute inset-0 rounded-full bg-[#f8bd4d]"></div>
                  </div>
                  <div className="w-3 h-3 overflow-hidden relative rounded-full border border-[rgba(255, 255, 255, 0.14)]">
                    {" "}
                    <div className="w-full h-full absolute inset-0 rounded-full bg-[#53c14f]"></div>
                  </div>
                </div>
                <div className="flex flex-row justify-start items-stretch">
                  <div className="flex flex-row justify-start items-stretch">
                    <div className="order-1 flex flex-col justify-center items-center w-6 h-6 text-white rounded-xl bg-purple">
                      M
                    </div>
                    <div className="order-1 flex flex-col justify-center items-center w-6 h-6 text-white rounded-xl bg-blue ml-[-5px]">
                      K
                    </div>
                    <div className="order-1 flex flex-col justify-center items-center w-6 h-6 text-white rounded-xl bg-red ml-[-5px]">
                      S
                    </div>
                    <div className="order-1 flex flex-col justify-center items-center w-6 h-6 text-white rounded-xl bg-[#31b970] ml-[-5px]">
                      Y
                    </div>
                    <div className="order-1 flex flex-col justify-center items-center w-6 h-6 text-white rounded-xl bg-brand relative ml-[-5px]">
                      +
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-row justify-stretch items-stretch mx-auto w-full h-full absolute inset-0 z-[2] sm:gap-8 sm:relative sm:flex-col-reverse">
                <div className="left flex flex-row justify-center items-center w-1/2 relative sm:w-full">
                  <div className="flex flex-col gap-8">
                    <h2 className="heading-3 md:text-h4 md:text-center xs:text-[2rem]">
                      {translate("HS1.title")}
                    </h2>
                    <p className="md:text-center">
                      {translate("HS1.description")}
                    </p>
                  </div>
                </div>
                <div className="right grow-0 shrink-0 flex flex-col justify-center items-start pr-12 w-1/2 relative sm:pr-0 sm:w-full">
                  <div className="grow-0 shrink-0 w-4/5 h-auto overflow-hidden relative text-[0.8125rem] rounded-2xl border-none shadow-[0_4px_64px_0px_rgba(0,0,0,0.16)] sm:w-full">
                    <div className="px-6 py-4 absolute z-[2]">
                      <Image
                        src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/655b6daed13ee4b7f43f68ca_logo.png"
                        alt="tabs_logo"
                        className="w-[100px]"
                        width={80}
                        height={20}
                        style={{
                          maxWidth: "100%",
                          height: "auto",
                        }}
                        priority
                      />
                    </div>
                    <Tabs />
                  </div>
                </div>
              </div>
              <div className="relative z-[1] sm:hidden">
                <Image
                  src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/65630c80332c7603e8cbf38f_Frame.webp"
                  alt="browse_frame"
                  width={2408}
                  height={1355}
                  style={{
                    maxWidth: "100%",
                    height: "auto",
                  }}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
