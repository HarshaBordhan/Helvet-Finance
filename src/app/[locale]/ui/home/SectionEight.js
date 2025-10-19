"use client";

import Container from "../layout/Container";
import Image from "next/image";
import { UpGreenArrow } from "../icons/Logos";
import { useLottie, useLottieInteractivity } from "lottie-react";
import { useEffect, useRef } from "react";

export default function SectionEight() {
  const cardRef = useRef(null);

  useEffect(() => {
    const cardEl = cardRef.current;

    const cardOnOver = () => {
      cardEl.style.transform = "rotateY(-20deg)";
    };

    const cardOnOut = () => {
      cardEl.style.transform = "rotateY(0deg)";
    };

    cardEl.addEventListener("mouseover", cardOnOver);
    cardEl.addEventListener("mouseout", cardOnOut);

    return () => {
      cardEl.removeEventListener("mouseover", cardOnOver);
      cardEl.removeEventListener("mouseout", cardOnOut);
    };
  }, []);

  const style = {
    width: "100%",
    height: "auto",
    display: "block",
    marginRight: "-16px",
    marginBottom: "-8px",
    position: "relative",
  };

  const defaultOptions = {
    path: "https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/6554871934adb6323d9de32b_Grah%20UI%20pro%20finanz.json",
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  const lottieObj = useLottie(defaultOptions, style);

  const Animation = useLottieInteractivity({
    lottieObj,
    mode: "scroll",
    actions: [
      {
        visibility: [0.2, 0.45],
        type: "seek",
        frames: [0, 120],
      },
      {
        visibility: [0.45],
        type: "stop",
        frames: [120],
      },
    ],
  });

  return (
    <section>
      <div className="py-32 md:py-0">
        <Container>
          <div className="flex flex-row justify-center items-center w-full h-full">
            <div className="flex flex-row justify-start items-stretch overflow-hidden bg-white rounded-2xl shadow-[135_8px_64px_0px_rgba(0,0,0,0.08)] md:flex-col-reverse">
              <div className="flex flex-col justify-start items-stretch px-12 py-14 w-full sm:px-10 sm:py-12">
                <div className="flex flex-col justify-start items-stretch gap-6 ">
                  <div className="flex flex-col justify-start items-start md:items-center">
                    <Image
                      src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/6501a3017e3fa667b2fecd9b_Ebene_1.webp"
                      alt="Ebene"
                      className="w-full rounded-2xl bg-white p-6 md:w-1/2 sm:w-full sm:p-4 sm:rounded-lg"
                      width={1645}
                      height={639}
                      style={{
                        maxWidth: "100%",
                        height: "auto",
                        padding: "24px",
                        // width: "100%",
                        backgroundColor: "white",
                        borderRadius: "16px",
                      }}
                      priority
                    />
                  </div>
                  <div className="flex flex-col justify-start items-start md:items-center">
                    <h3 className="font-bold text-[3.5rem] md:text-center md:text-[3rem] xs:text-[2rem]">
                      SNB current interest rates
                    </h3>
                  </div>
                </div>
                <div className="flex flex-col items-start justify-start md:items-center">
                  <p className="md:text-center">
                    The key interest rate is the rate set daily by a Swiss
                    national bank to lend money to commercial banks, but also to
                    remunerate the deposits that these banks make with the Swiss
                    national bank.
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-end items-stretch pl-6 w-full md:pt-6">
                <div
                  className="relative transition-transform duration-500"
                  ref={cardRef}
                >
                  <div className="flex flex-col justify-between items-stretch gap-2 px-6 w-full absolute top-[24px] left-[32px] bottom-auto right-auto z-[1] sm:pl-0">
                    <div className="flex flex-row justify-between items-start overflow-hidden">
                      <div className="flex flex-row justify-start items-center gap-2">
                        <div className="px-2 py-1 bg-brand rounded-[32px]">
                          <span className="font-light text-xs text-white">
                            MAU
                          </span>
                        </div>
                        <span className="text-xs">JAN 2023</span>
                      </div>
                      <div className="flex flex-row justify-start items-stretch gap-4 translate-x-[24px]">
                        <div className="w-32 px-4 py-2 rounded-3xl border border-dark">
                          <span className="font-light text-xs">
                            Daily active users
                          </span>
                        </div>
                        <div className="w-[102px] px-4 py-2 rounded-3xl border border-dark">
                          <span className="font-light text-xs">
                            Last 24 days
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col justify-start items-stretch gap-2">
                      <div className="flex flex-row justify-start items-end gap-4">
                        <div className="font-light text-[4rem] leading-[1]">
                          5.24k
                        </div>
                        <div className="flex flex-row justify-start items-center gap-1">
                          <UpGreenArrow />
                          <span>25%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="overflow-hidden">
                    {/* graph animation */}
                    {Animation}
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
