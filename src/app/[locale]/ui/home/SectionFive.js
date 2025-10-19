"use client";

import { useEffect, useRef } from "react";
import Lottie from "lottie-react";
import Container from "../layout/Container";
import Image from "next/image";
import { gsap, ScrollTrigger } from "gsap/all";

export default function SectionFive() {
  /*
  const lottieRef = useRef();
  useEffect(() => {
    const chatSection = document.querySelector(".chat_wrapper");

    const revealSection = function (entries, observer) {
      const [entry] = entries;

      if (!entry.isIntersecting) return;

      observer.unobserve(entry.target);
      lottieRef.current.play();
    };

    const sectionObserver = new IntersectionObserver(revealSection, {
      root: null,
      threshold: 0,
    });

    sectionObserver.observe(chatSection);
  }, []);
*/

  /**
   * chatting animation
   */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const wrapTextWithSpans = (text) => {
      return [...text].map((char) => `<span>${char}</span>`).join("");
    };

    const animateBubble = (bubble) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: bubble,
          start: "top 90%",
          // scrub: true, // backwards the animation
        },
      });

      tl.from(bubble, {
        opacity: 1,
        y: "10%",
      }).from(bubble.querySelectorAll("span"), {
        opacity: 0,
        duration: 0.01,
        stagger: 0.03,
      });
    };

    document.querySelectorAll(".bubble").forEach((bubble) => {
      bubble.innerHTML = wrapTextWithSpans(bubble.textContent);
      animateBubble(bubble);
    });
  }, []);

  return (
    <section>
      <div className="py-32 sm:py-16">
        <Container>
          {/* <div>
            <div className="chat_wrapper flex flex-col justify-start items-center bg-white rounded-2xl shadow-[135_8px_80px_0px_rgba(0,0,0,0.06)]">
              <Lottie
                loop={false}
                // autoplay={true}
                path="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/6508a421cd429d108d6f6171_typewriting.json"
                rendererSettings={{
                  preserveAspectRatio: "xMidYMid slice",
                }}
                lottieRef={lottieRef}
              />
            </div>
          </div> */}
          <div>
            <div className="flex flex-col justify-between items-stretch gap-16 w-[80%] mx-auto md:w-full">
              <div className="flex justify-end">
                <div className="flex gap-4 flex-row-reverse">
                  <div className="self-end w-10 h-10">
                    <Image
                      src="/path/images/Avatar box.png"
                      alt="avatar"
                      width={40}
                      height={40}
                      style={{
                        maxWidth: "100%",
                        height: "auto",
                      }}
                      priority
                    />
                  </div>
                  <div className="max-w-[64%] relative bg-[#666] px-6 py-[14px] rounded-t-2xl rounded-bl-2xl sm:w-full">
                    <p className="bubble text-lg text-white">
                      J&apos;ai oublié de demander. Si je perds mon emploi, si
                      je tombe malade ou si j&apos;ai un accident, que se
                      passe-t-il ?
                    </p>
                    <span className="text-sm text-dark opacity-[0.64] absolute bottom-[-32px] right-0">
                      You
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="flex flex-row gap-4">
                  <div className="self-end w-10 h-10">
                    <Image
                      src="/path/images/Avatar box-1.png"
                      alt="avatar"
                      width={40}
                      height={40}
                      style={{
                        maxWidth: "100%",
                        height: "auto",
                      }}
                      priority
                    />
                  </div>
                  <div className="max-w-[64%] relative bg-brand px-6 py-[14px] rounded-t-2xl rounded-br-2xl sm:w-full">
                    <p className="bubble text-lg text-white">
                      Avez-vous pensé à l&apos;assurance Protection des
                      paiements?
                    </p>
                    <span className="text-sm text-dark opacity-[0.64] absolute bottom-[-32px] left-0">
                      Customer service
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="flex gap-4 flex-row-reverse">
                  <div className="self-end w-10 h-10">
                    <Image
                      src="/path/images/Avatar box.png"
                      alt="avatar"
                      width={40}
                      height={40}
                      style={{
                        maxWidth: "100%",
                        height: "auto",
                      }}
                      priority
                    />
                  </div>
                  <div className="max-w-full relative bg-[#666] px-6 py-[14px] rounded-t-2xl rounded-bl-2xl">
                    <p className="bubble text-lg text-white">
                      Non ! Qu&apos;est-ce que c&apos;est ?
                    </p>
                    <span className="text-sm text-dark opacity-[0.64] absolute bottom-[-32px] right-0">
                      You
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="flex flex-row gap-4">
                  <div className="self-end w-10 h-10">
                    <Image
                      src="/path/images/Avatar box-1.png"
                      alt="avatar"
                      width={40}
                      height={40}
                      style={{
                        maxWidth: "100%",
                        height: "auto",
                      }}
                      priority
                    />
                  </div>
                  <div className="max-w-[64%] relative bg-brand px-6 py-[14px] rounded-t-2xl rounded-br-2xl sm:w-full">
                    <p className="bubble text-lg text-white">
                      L&apos;assurance de protection des paiements garantit la
                      stabilité financière en couvrant les dépenses mensuelles
                      en période d&apos;inactivité professionnelle.
                    </p>
                    <span className="text-sm text-dark opacity-[0.64] absolute bottom-[-32px] left-0">
                      Customer service
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="flex gap-4 flex-row-reverse">
                  <div className="self-end w-10 h-10">
                    <Image
                      src="/path/images/Avatar box.png"
                      alt="avatar"
                      width={40}
                      height={40}
                      style={{
                        maxWidth: "100%",
                        height: "auto",
                      }}
                      priority
                    />
                  </div>
                  <div className="max-w-full relative bg-[#666] px-6 py-[14px] rounded-t-2xl rounded-bl-2xl">
                    <p className="bubble text-lg text-white">
                      Okay, j&apos;en ai besoin !!
                    </p>
                    <span className="text-sm text-dark opacity-[0.64] absolute bottom-[-32px] right-0">
                      You
                    </span>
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
