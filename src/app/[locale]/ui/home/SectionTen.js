"use client";

import Container from "../layout/Container";
import { Diamond, Dots, Klevis, Maxime, Silvia } from "../icons/Logos";
import Link from "next/link";
import Image from "next/image";
import Video from "../media/Video";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

export default function SectionTen({ domEl }) {
  const translate = useTranslations();
  /**
   * custom cursor
   */
  const moveOver = () => {
    if (domEl) {
      domEl.style.opacity = 1;
    } else {
      console.error("Element not found");
    }
  };
  const moveOut = () => {
    if (domEl) {
      domEl.style.opacity = 0;
    } else {
      console.error("Element not found");
    }
  };

  /**
   * card one animation
   */
  const mouseWrapper = useRef(null);
  useEffect(() => {
    const mouseEl = mouseWrapper.current;
    const klevis = document.querySelector(".pointer-klevis");
    const maxime = document.querySelector(".pointer-maxime");
    const silvia = document.querySelector(".pointer-silvia");
    const dotIcon = document.querySelector(".dot_icon");
    const youIcon = document.querySelector(".you_icon");

    const handleMouseOver = () => {
      klevis.style.transform = "translate(48%, 16%)";
      maxime.style.transform = "translate(-48%, 24%)";
      silvia.style.transform = "translate(-16%, -48%)";

      dotIcon.style.opacity = "0%";
      dotIcon.style.transform = "scale(0.4)";
      youIcon.style.opacity = "100%";
      youIcon.style.transform = "scale(1)";
    };
    const handleMouseOut = () => {
      klevis.style.transform = "translate(0%, 0%)";
      maxime.style.transform = "translate(0%, 0%)";
      silvia.style.transform = "translate(0%, 0%)";

      dotIcon.style.opacity = "100%";
      dotIcon.style.transform = "scale(1)";
      youIcon.style.opacity = "0%";
      youIcon.style.transform = "scale(0.8)";
    };

    mouseEl.addEventListener("mouseover", handleMouseOver);
    mouseEl.addEventListener("mouseout", handleMouseOut);

    return () => {
      mouseEl.removeEventListener("mouseover", handleMouseOver);
      mouseEl.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  /**
   * show massive
   */
  const massiveRef = useRef(null);
  useEffect(() => {
    const massiveEl = massiveRef.current;
    const massiveGIF = document.querySelector(".massive_gif");

    const massiveMouseOver = () => {
      massiveGIF.style.opacity = "100%";
      // massiveGIF.style.display = "block";
    };

    const massiveMouseOut = () => {
      massiveGIF.style.opacity = "0%";
      // massiveGIF.style.display = "none";
    };

    const massiveMouseMove = (event) => {
      const mouseX = event.clientX;

      const normalized = (mouseX / window.innerWidth) * 2 - 1;
      console.log(mouseX, normalized);

      const clampsize = Math.max(-0.06, Math.min(0.06, normalized));

      massiveGIF.style.left = clampsize * "100" + "%";
    };

    massiveEl.addEventListener("mouseover", massiveMouseOver);
    massiveEl.addEventListener("mouseout", massiveMouseOut);
    massiveEl.addEventListener("mousemove", massiveMouseMove);

    return () => {
      massiveEl.removeEventListener("mouseover", massiveMouseOver);
      massiveEl.removeEventListener("mouseout", massiveMouseOut);
      massiveEl.removeEventListener("mousemove", massiveMouseMove);
    };
  }, []);

  /**
   * emoji animation
   */
  useEffect(() => {
    let id = 0;

    const containerOne = document.getElementById("emoji--wrapper-one");
    const containerTwo = document.getElementById("emoji--wrapper-two");
    const containerThree = document.getElementById("emoji--wrapper-three");
    const containerFour = document.getElementById("emoji--wrapper-four");

    function flyingEmoji(emoji, container) {
      const emojiElement = document.createElement("span");
      const emojiId = `emoji${id}`;
      emojiElement.textContent = emoji;
      emojiElement.classList.add("flying-emoji");
      emojiElement.dataset.id = emojiId;
      container.appendChild(emojiElement);

      setTimeout(() => {
        const emojiToRemove = document.querySelector(
          `.flying-emoji[data-id="${emojiId}"]`
        );
        if (emojiToRemove) {
          emojiToRemove.remove();
        }
        id++; // Move the id increment inside the setTimeout
      }, 2000);
    }

    const addButtonOne = document.getElementById("addEmojiButtonOne");
    const addButtonTwo = document.getElementById("addEmojiButtonTwo");
    const addButtonThree = document.getElementById("addEmojiButtonThree");
    const addButtonFour = document.getElementById("addEmojiButtonFour");

    addButtonOne.addEventListener("click", () =>
      flyingEmoji("👍", containerOne)
    );
    addButtonTwo.addEventListener("click", () =>
      flyingEmoji("🚀", containerTwo)
    );
    addButtonThree.addEventListener("click", () =>
      flyingEmoji("🔥", containerThree)
    );
    addButtonFour.addEventListener("click", () =>
      flyingEmoji("⚡", containerFour)
    );

    return () => {
      addButtonOne.removeEventListener("click", () =>
        flyingEmoji("👍", containerOne)
      );
      addButtonTwo.removeEventListener("click", () =>
        flyingEmoji("🚀", containerTwo)
      );
      addButtonThree.removeEventListener("click", () =>
        flyingEmoji("🔥", containerThree)
      );
      addButtonFour.removeEventListener("click", () =>
        flyingEmoji("⚡", containerFour)
      );
    };
  }, []);

  return (
    <section>
      <div className="pt-32 pb-[180px] relative md:py-16">
        <Container>
          <div className="flex flex-col justify-start items-stretch gap-16">
            <div className="flex flex-col justify-start items-center gap-4 md:items-stretch">
              <div className="md:flex flex-col items-center justify-start">
                <div className="flex justify-start items-center gap-2 md:flex-col">
                  <span className="w-5 h-5">
                    <Diamond />
                  </span>
                  <span className="little_title md:text-center">
                    {translate("HS10.title")}
                  </span>
                </div>
              </div>
              <div>
                <h2 className="heading-4 text-center xs:text-[2rem]">
                  {translate("HS10.subtitle")}
                </h2>
              </div>
            </div>
            <div
              className="grid grid-flow-row grid-cols-3 gap-6 cursor-none md:mx-auto md:w-full md:max-w-[568px] md:grid-cols-1"
              onMouseOver={moveOver}
              onMouseOut={moveOut}
            >
              <div className="grid_card-left" ref={mouseWrapper}>
                <div className="flex flex-col justify-between items-stretch gap-8 h-full px-4 py-10 relative rounded-2xl border border-borderDark overflow-hidden shadow-[135_4px_64px_0px_rgba(0,0,0,0.06)]">
                  <div className="flex flex-col justify-center items-stretch w-full h-full xs:py-6">
                    <div className="flex flex-col justify-center items-center w-full h-full relative md:py-12">
                      <div className="pointer-klevis absolute left-[8%] bottom-[16%] transition-transform duration-[400ms]">
                        <Klevis />
                      </div>
                      <div className="pointer-maxime absolute left-[16%] top-[4%] transition-transform duration-[400ms]">
                        <Maxime />
                      </div>
                      <div className="pointer-silvia absolute top-[12%] right-[10%] transition-transform duration-[400ms]">
                        <Silvia />
                      </div>
                      <div className="flex justify-center items-center w-full h-[88px] relative">
                        <div className="flex flex-col justify-center items-center p-[6px] w-20 h-20 bg-white rounded-full border-[3px] border-[#189dff] overflow-hidden xs:w-[60px] xs:h-[60px]">
                          <div className="w-full h-full rounded-full bg-1st bg-no-repeat bg-cover"></div>
                        </div>
                        <div className="flex flex-col justify-center items-center p-[6px] w-20 h-20 bg-white rounded-full border-[3px] border-[#ef233c] overflow-hidden ml-[-24px] xs:w-[60px] xs:h-[60px]">
                          <div className="w-full h-full rounded-full bg-2nd bg-no-repeat bg-cover"></div>
                        </div>
                        <div className="flex flex-col justify-center items-center p-[6px] w-20 h-20 bg-white rounded-full border-[3px] border-[#a24fff] overflow-hidden ml-[-24px] xs:w-[60px] xs:h-[60px]">
                          <div className="w-full h-full rounded-full bg-3rd bg-no-repeat bg-cover"></div>
                        </div>
                        <div className="ml-[-24px] relative">
                          <div className="dot_icon w-20 h-20 p-[6px] relative z-[1] opacity-100 scale-100 transition-all duration-[600ms] xs:w-[60px] xs:h-[60px]">
                            <div className="flex justify-center items-center w-[72px] h-[72px] bg-lightGrey rounded-full xs:w-12 xs:h-12">
                              <Dots />
                            </div>
                          </div>
                          <div className="you_icon absolute inset-0 z-[1] opacity-0 scale-[0.8] transition-all duration-[600ms]">
                            <Link
                              href=""
                              className="w-20 h-20 p-[6px] absolute inset-0 z-[1] bg-white rounded-full border-[3px] border-[#22c55e] overflow-hidden xs:w-[60px] xs:h-[60px]"
                            >
                              <div className="w-full h-full rounded-full bg-4th bg-no-repeat bg-cover"></div>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center items-center gap-4 h-[40%] xs:px-0 xs:py-8">
                    <h3 className="font-medium text-[1.75rem] leading-[1.2] text-center">
                      {translate("HS10.Cards.card1.title")}
                    </h3>
                    <p className="text-center">
                      {translate("HS10.Cards.card1.description")}
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid_card-middle">
                <div className="flex flex-col justify-between items-stretch gap-8 h-full px-4 py-10 relative rounded-2xl border border-borderDark  shadow-[135_4px_64px_0px_rgba(0,0,0,0.06)]">
                  <div className="flex flex-col justify-center items-center w-full h-full relative">
                    <p className="text-h4 font-bold text-[#2c2c2e] text-center xs:text-[2.5rem] xs:leading-[1]">
                      <span>
                        {translate("HS10.Cards.card2.upperText.part1")}{" "}
                      </span>{" "}
                      <span className="massive relative" ref={massiveRef}>
                        {translate("HS10.Cards.card2.upperText.part2")}
                        <span className="massive_gif mx-auto w-[220px] h-[148px] overflow-hidden absolute inset-x-0 top-auto bottom-[80%] rounded-2xl opacity-0 md:hidden">
                          {/* Background Video */}
                          <Video src="/path/videos/giphy.gif.mp4" />
                        </span>
                      </span>{" "}
                      <span>
                        {translate("HS10.Cards.card2.upperText.part3")}
                      </span>
                    </p>
                  </div>
                  <div className="flex flex-col justify-center items-center gap-4 h-[40%]">
                    <h3 className="font-medium text-[1.75rem] leading-[1.2] text-center">
                      {translate("HS10.Cards.card2.title")}
                    </h3>
                    <p className="text-center">
                      {translate("HS10.Cards.card2.description")}
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid_card-right">
                <div className="flex flex-col justify-between items-stretch gap-8 h-full relative rounded-2xl border border-borderDark overflow-hidden shadow-[135_4px_64px_0px_rgba(0,0,0,0.06)]">
                  <div className="flex flex-col justify-start items-end w-full h-full pl-4 relative xs:w-full">
                    <div className="relative">
                      <Image
                        src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/65546955186f60fc239ba981_iPhone%2014%20Pro.webp"
                        alt="iphone_bottom"
                        width={1360}
                        height={991}
                        style={{ maxWidth: "100%", height: "auto" }}
                        priority
                      />
                      <div className="flex items-center justify-start gap-2 mx-auto p-3 w-[72%] absolute left-[8%] top-auto bottom-[16%] right-0 bg-lightGrey rounded-[80px] border border-[rgba(255,255,255,0.08)] md:w-[64%]">
                        <div
                          className="emoji_btn relative z-[1] hover:scale-[1.1] transition-transform duration-200"
                          id="addEmojiButtonOne"
                          data-char="👍"
                        >
                          <div
                            className="emoji--wrapper flex justify-center items-center w-full h-full absolute inset-0"
                            id="emoji--wrapper-one"
                            data-emoji="👍"
                          ></div>
                          <Image
                            src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/64fd9f35d5d080d410273618_emoji-btn.webp"
                            alt="emoji_btn"
                            className="emoji_img"
                            width={115}
                            height={115}
                            style={{ maxWidth: "100%", height: "auto" }}
                            priority
                          />
                          <span className="flex justify-center items-center w-full h-full absolute inset-0 z-[2]">
                            👍
                          </span>
                        </div>
                        <div
                          className="emoji_btn relative z-[1] hover:scale-[1.1] transition-transform duration-200"
                          id="addEmojiButtonTwo"
                          data-char="🚀"
                        >
                          {" "}
                          <div
                            className="emoji--wrapper flex justify-center items-center w-full h-full absolute inset-0"
                            id="emoji--wrapper-two"
                            data-emoji="🚀"
                          ></div>
                          <Image
                            src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/64fd9f35d5d080d410273618_emoji-btn.webp"
                            alt="emoji_btn"
                            className="emoji_img"
                            width={115}
                            height={115}
                            style={{ maxWidth: "100%", height: "auto" }}
                            priority
                          />
                          <span className="flex justify-center items-center w-full h-full absolute inset-0 z-[2]">
                            🚀
                          </span>
                        </div>
                        <div
                          className="emoji_btn relative z-[1] hover:scale-[1.1] transition-transform duration-200"
                          id="addEmojiButtonThree"
                          data-char="🔥"
                        >
                          {" "}
                          <div
                            className="emoji--wrapper flex justify-center items-center w-full h-full absolute inset-0"
                            id="emoji--wrapper-three"
                            data-emoji="🔥"
                          ></div>
                          <Image
                            src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/64fd9f35d5d080d410273618_emoji-btn.webp"
                            alt="emoji_btn"
                            className="emoji_img"
                            width={115}
                            height={115}
                            style={{ maxWidth: "100%", height: "auto" }}
                            priority
                          />
                          <span className="flex justify-center items-center w-full h-full absolute inset-0 z-[2]">
                            🔥
                          </span>
                        </div>
                        <div
                          className="emoji_btn relative z-[1] hover:scale-[1.1] transition-transform duration-200"
                          id="addEmojiButtonFour"
                          data-char="⚡️"
                        >
                          {" "}
                          <div
                            className="emoji--wrapper flex justify-center items-center w-full h-full absolute inset-0"
                            id="emoji--wrapper-four"
                            data-emoji="⚡️"
                          ></div>
                          <Image
                            src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/64fd9f35d5d080d410273618_emoji-btn.webp"
                            alt="emoji_btn"
                            className="emoji_img"
                            width={115}
                            height={115}
                            style={{ maxWidth: "100%", height: "auto" }}
                            priority
                          />
                          <span className="flex justify-center items-center w-full h-full absolute inset-0 z-[2]">
                            ⚡️
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center items-center gap-4 px-4 pb-10 h-[40%] xs:px-0 xs:py-8">
                    <h3 className="font-medium text-[1.75rem] leading-[1.2] text-center">
                      {translate("HS10.Cards.card3.title")}
                    </h3>
                    <p className="text-center">
                      {translate("HS10.Cards.card3.description")}
                    </p>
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
