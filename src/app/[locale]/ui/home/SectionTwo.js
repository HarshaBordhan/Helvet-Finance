"use client";

import Container from "../layout/Container";
import {
  CRIF,
  CRIF2,
  CircleColor,
  DropDownArrow,
  HandShake,
  Icon,
  LinkArrow,
  LoanStar,
  PORSUITES,
  PORSUITES2,
  UpGreenArrow,
  ZEK,
} from "../icons/Logos";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

export default function SectionTwo() {
  const translate = useTranslations();

  const cardsWrapper = useRef(null);

  const handleCardMovement = (scroll, section, cards) => {
    if (
      section.top <= scroll &&
      section.bottom + window.innerHeight * 2 >= scroll
    ) {
      const distanceScrolled = scroll - section.top;

      cards.forEach((card, index) => {
        const moveCard = distanceScrolled / (index * 10 + 30);
        card.style.transform = `translateY(${
          index % 2 === 0 ? -moveCard : moveCard
        }px)`;
      });
    }
  };

  const handleFadeEffect = (scroll, card, index) => {
    const cardSection = card.getBoundingClientRect();

    if (
      cardSection.top <= scroll &&
      cardSection.bottom + window.innerHeight >= scroll
    ) {
      // Calculate accurate values based on the scroll position
      const fadeCardScrolled = scroll - cardSection.top;

      // Ensure scale value stays between 0.7 and 1
      const scaleCards = Math.max(
        0.7,
        Math.min(1, 0.7 + fadeCardScrolled / 1000)
      );

      // Ensure opacity value stays between 0 and 1
      const fadeCards = Math.max(0, Math.min(1, fadeCardScrolled / 100));

      card.style.transform = `scale(${scaleCards.toFixed(3)})`;
      card.style.opacity = fadeCards.toFixed(3);
    }
  };

  useEffect(() => {
    const el = cardsWrapper.current;

    const handleScroll = () => {
      const section = el.getBoundingClientRect();
      const scroll = window.scrollY;

      // Cards for independent movement
      const cardMovementElements = [
        document.querySelector(".hs2_column-1"),
        document.querySelector(".hs2_column-2"),
        document.querySelector(".hs2_column-3"),
        document.querySelector(".hs2_column-4"),
        document.querySelector(".hs2_column-5"),
        document.querySelector(".hs2_column-6"),
      ];

      handleCardMovement(scroll, section, cardMovementElements);

      // Cards for independent fade effect
      handleFadeEffect(scroll, document.querySelector(".hs2_card-fade-1"), 1);
      handleFadeEffect(scroll, document.querySelector(".hs2_card-fade-2"), 2);
      handleFadeEffect(scroll, document.querySelector(".hs2_card-fade-3"), 3);
      // Repeat for other cards with different indices
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section>
      <div className="w-full pt-[160px] pb-16 overflow-hidden relative z-[2] md:flex flex-col justify-start items-stretch gap-10 md:pt-16 md:mx-auto">
        <Container>
          <div>
            <div className="flex flex-col justify-start items-stretch gap-4 pl-[5rem] md:pl-0">
              <div className="md:flex flex-col justify-start items-center">
                <div className="flex flex-row justify-start items-center gap-2">
                  <span className="w-5 h-5">
                    <HandShake />
                  </span>
                  <span className="little_title">{translate("HS2.title")}</span>
                </div>
              </div>
              <div className="md:flex flex-col justify-start items-center">
                <h2 className="w-[64%] heading-2 md:w-full md:text-h4 md:font-bold md:text-center sm:text-[2.5rem] xs:text-[2rem]">
                  {translate("HS2.subtitle")}
                </h2>
              </div>
            </div>
          </div>
        </Container>
        <div className="cards_outer px-6 w-full" ref={cardsWrapper}>
          <div className="hs2-view_desktop mx-auto w-full max-x-[1204px] md:hidden">
            <div className="hs2_cards mx-[-10rem] grid grid-flow-row grid-cols-6 gap-x-6 md:mx-0 md:gap-4 md:grid-cols-1">
              <div className="hs2_column-1 rounded-lg md:hidden">
                <div>
                  <div className="column_flex">
                    <Image
                      src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/655da7895ebcb0f7d392ece1_Image%20stack.png"
                      alt="card_img"
                      width={1156}
                      height={1428}
                      style={{
                        maxWidth: "100%",
                        height: "auto",
                      }}
                      priority
                    />
                    <div className="hs2_card">
                      <div className="flex flex-col justify-start items-stretch gap-10 px-6 py-4">
                        <div className="flex flex-col items-stretch justify-start gap-4">
                          <div className="w-full flex flex-col justify-start items-stretch gap-1">
                            <div className="flex flex-row justify-start items-center gap-1">
                              <LoanStar />
                              <span className="text-[0.5rem] text-brand uppercase">
                                Poll
                              </span>
                            </div>
                            <span className="text-2xl">I have debts</span>
                          </div>
                          <div className="flex flex-col items-stretch justify-start gap-2">
                            <div className="flex flex-row justify-start items-center px-4 py-3 rounded-lg border border-borderDark">
                              <span className="text-xs font-light">
                                Order to pay
                              </span>
                            </div>
                            <div className="flex flex-row justify-start items-center px-4 py-3 rounded-lg border border-borderDark">
                              <span className="text-xs font-light">
                                Legal proceedings
                              </span>
                            </div>
                            <div className="flex flex-row justify-start items-center px-4 py-3 rounded-lg border border-borderDark">
                              <span className="text-xs font-light">
                                Default deeds
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hs2_column-2 rounded-lg mt-[5rem] md:mt-0">
                <div>
                  <div className="column_flex">
                    <div className="hs2_card hs2_card-fade hs2_card-fade-1 md:hidden">
                      <div className="flex flex-col justify-start items-stretch gap-6 p-6">
                        <div className="flex flex-row justify-between items-center">
                          <div className="w-full flex flex-col justify-start items-stretch gap-1">
                            <div className="flex flex-row justify-start items-center gap-1">
                              <LoanStar />
                              <span className="text-[0.5rem] text-brand uppercase">
                                Open Tickets
                              </span>
                            </div>
                            <span className="text-2xl">Tickets</span>
                          </div>
                          <div className="flex flex-row justify-between items-center gap-1 px-2 py-0.5 overflow-hidden rounded-[14px] border border-[rgba(255,255,255,0.12)]">
                            <span className="font-light text-[0.5rem]">
                              This week
                            </span>
                            <DropDownArrow />
                          </div>
                        </div>
                        <div className="flex flex-row justify-start items-stretch">
                          <div className="flex flex-col justify-start items-center p-2 border-r border-borderDark">
                            <span className="text-2xl">48</span>
                            <span className="text-[0.5rem] font-light text-center">
                              Open request
                            </span>
                          </div>
                          <div className="flex flex-col justify-start items-center p-2 border-r border-borderDark">
                            <span className="text-2xl">24</span>
                            <span className="text-[0.5rem] font-light text-center">
                              Request accepted
                            </span>
                          </div>
                          <div className="flex flex-col justify-start items-center p-2">
                            <span className="text-2xl">88</span>
                            <span className="text-[0.5rem] font-light text-center">
                              Total request
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="hs2_card">
                      <Link href="https://app.helvetfinance.ch/" legacyBehavior>
                        <a target="_blank">
                          <div className="flex flex-col justify-start items-stretch gap-4 p-6">
                            <div>
                              <CRIF2 />
                            </div>
                            <div className="flex flex-row justify-between items-center">
                              <div className="flex flex-col justify-start items-stretch gap-1">
                                <span>Solvabilité</span>
                                <span className="text-[0.625rem] font-light">
                                  {/* Request for CRIF extract */}
                                  {translate("HS2.Cards.card_CRIF.title")}
                                </span>
                              </div>

                              <span className="w-6 h-6">
                                <LinkArrow />
                              </span>
                            </div>
                          </div>
                        </a>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hs2_column-3 rounded-lg mt-[9rem] md:hidden">
                {" "}
                <div>
                  <div className="hs2_card">
                    <div className="w-full px-6 pt-10 pb-[72px] flex flex-col">
                      <div className="flex flex-row justify-start items-center gap-1">
                        <LoanStar />
                        <span className="text-[0.5rem] text-brand uppercase">
                          {/* Year 2023 */}
                          {translate("HS2.Cards.card_100K.title")}
                        </span>
                      </div>
                      <span className="text-[4rem] font-medium">100k</span>
                      <span className="text-xs">
                        {/* Total amount of credit */}
                        {translate("HS2.Cards.card_100K.description")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hs2_column-4 rounded-lg mt-[6rem] md:mt-0">
                {" "}
                <div>
                  <div className="column_flex">
                    <div className="hs2_card">
                      <Link href="https://app.helvetfinance.ch/" legacyBehavior>
                        <a target="_blank">
                          <div className="flex flex-col justify-start items-stretch gap-4 px-4 py-6">
                            <ZEK />{" "}
                            <div className="flex flex-row justify-between items-center">
                              <div className="flex flex-col justify-start items-stretch gap-1">
                                <span>
                                  {translate("HS2.Cards.card_ZEK.title")}
                                </span>
                                <span className="font-light text-[0.625rem]">
                                  {translate("HS2.Cards.card_ZEK.description")}
                                </span>
                              </div>

                              <span className="w-6 h-6">
                                <LinkArrow />
                              </span>
                            </div>
                          </div>
                        </a>
                      </Link>
                    </div>
                    <div className="hs2_card md:hidden">
                      <div className="flex flex-col justify-start items-stretch gap-4 p-6">
                        <div className="flex flex-row justify-start items-stretch gap-4">
                          <div className="flex flex-col justify-start items-stretch gap-2 p-4 w-full bg-lightGrey rounded-[12px] border border-[rgba(255,255,255,0.12)]">
                            <span className="text-2xl text-center">500k</span>
                            <span className="font-light text-[0.5rem] text-center">
                              {translate("HS2.Cards.card_request.title")}
                            </span>
                          </div>
                          <div className="flex flex-col justify-start items-stretch gap-2 p-4 w-full bg-lightGrey rounded-[12px] border border-[rgba(255,255,255,0.12)]">
                            <span className="text-2xl text-center">15</span>
                            <span className="font-light text-[0.5rem] text-center">
                              Total request
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="flex flex-row justify-between items-center gap-1 py-4 px-0 font-light text-xs border-b border-[rgba(255,255,255,0.12)]">
                            <div>18 July 2023</div>
                            <div>10AM</div>
                            <div>20k</div>
                            <div>Zurich</div>
                          </div>
                          <div className="flex flex-row justify-between items-center gap-1 py-4 px-0 font-light text-xs border-b border-[rgba(255,255,255,0.12)]">
                            {" "}
                            <div>18 July 2023</div>
                            <div>10AM</div>
                            <div>20k</div>
                            <div>Zurich</div>
                          </div>
                          <div className="flex flex-row justify-between items-center gap-1 py-4 px-0 font-light text-xs border-b border-[rgba(255,255,255,0.12)]">
                            {" "}
                            <div>18 July 2023</div>
                            <div>10AM</div>
                            <div>20k</div>
                            <div>Zurich</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="hs2_card">
                      <Link href="https://app.helvetfinance.ch/" legacyBehavior>
                        <a target="_blank">
                          <div className="flex flex-col justify-start items-stretch gap-4 px-4 py-6">
                            <PORSUITES />
                            <div className="flex flex-row justify-between items-center">
                              <div className="flex flex-col justify-start items-stretch gap-1">
                                <span>Poursuites</span>
                                <span className="font-light text-[0.625rem]">
                                  {translate("HS2.Cards.card_poursuites.title")}
                                </span>
                              </div>
                              <span className="w-6 h-6">
                                <LinkArrow />
                              </span>
                            </div>
                          </div>
                        </a>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hs2_column-5 rounded-lg mt-[-10rem] md:hidden">
                {" "}
                <div>
                  <div className="column_flex">
                    <div className="hs2_card hs2_card-fade hs2_card-fade-2">
                      <div className="flex flex-col justify-start items-stretch gap-4 p-4">
                        <div className="flex flex-col justify-start items-stretch gap-1">
                          <div className="flex flex-row justify-start items-center gap-1">
                            <LoanStar />
                            <span className="text-[0.5rem] uppercase text-brand">
                              stats
                            </span>
                          </div>
                          <span className="text-2xl">
                            {translate("HS2.Cards.card_traffic.title")}
                          </span>
                        </div>
                        <div className="w-full h-0.5 flex flex-row justify-start items-center gap-1">
                          <div className="w-[60%] h-full bg-[#ff002a] rounded-2xl"></div>
                          <div className="w-[12%] h-full bg-[#2f80ed] rounded-2xl"></div>
                          <div className="w-[12%] h-full bg-purple rounded-2xl"></div>
                          <div className="w-[12%] h-full bg-[#76d3de] rounded-2xl"></div>
                        </div>
                        <div>
                          <div className="grid grid-flow-row grid-cols-4 items-center gap-4 py-2 text-[0.625rem] border-b border-[rgba(255,255,255,0.12)]">
                            <div className="col-start-1 col-end-3 flex flex-row justify-start items-center gap-2">
                              <CircleColor currentColor="var(--color-brand)" />
                              <span>Instagram</span>
                            </div>
                            <span className="col-start-3 col-end-4">
                              12,900
                            </span>
                            <div className="col-start-4 col-end-5 justify-self-end flex fles-row justify-start items-center gap-1">
                              <span className="w-5 h-5">
                                <UpGreenArrow />
                              </span>
                              <span>+26%</span>
                            </div>
                          </div>
                          <div className="grid grid-flow-row grid-cols-4 items-center gap-4 py-2 text-[0.625rem] border-b border-[rgba(255,255,255,0.12)]">
                            <div className="col-start-1 col-end-3 flex flex-row justify-start items-center gap-2">
                              <CircleColor currentColor="var(--color-blue)" />
                              <span>Facebook</span>
                            </div>
                            <span className="col-start-3 col-end-4">
                              12,900
                            </span>
                            <div className="col-start-4 col-end-5 justify-self-end flex fles-row justify-start items-center gap-1">
                              <span className="w-5 h-5">
                                <UpGreenArrow />
                              </span>
                              <span>+26%</span>
                            </div>
                          </div>
                          <div className="grid grid-flow-row grid-cols-4 items-center gap-4 py-2 text-[0.625rem] border-b border-[rgba(255,255,255,0.12)]">
                            <div className="col-start-1 col-end-3 flex flex-row justify-start items-center gap-2">
                              <CircleColor currentColor="var(--color-purple)" />
                              <span>Organic</span>
                            </div>
                            <span className="col-start-3 col-end-4">
                              12,900
                            </span>
                            <div className="col-start-4 col-end-5 justify-self-end flex fles-row justify-start items-center gap-1">
                              <span className="w-5 h-5">
                                <UpGreenArrow />
                              </span>
                              <span>+26%</span>
                            </div>
                          </div>
                          <div className="grid grid-flow-row grid-cols-4 items-center gap-4 py-2 text-[0.625rem] border-b border-[rgba(255,255,255,0.12)]">
                            <div className="col-start-1 col-end-3 flex flex-row justify-start items-center gap-2">
                              <CircleColor currentColor="#76d3de" />
                              <span>TikTok</span>
                            </div>
                            <span className="col-start-3 col-end-4">
                              12,900
                            </span>
                            <div className="col-start-4 col-end-5 justify-self-end flex fles-row justify-start items-center gap-1">
                              <span className="w-5 h-5">
                                <UpGreenArrow />
                              </span>
                              <span>+26%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="hs2_card">
                      <Image
                        src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/655da789dfdfa0f441432250_Our%20Journey.png"
                        alt="card_img"
                        width={1156}
                        height={1520}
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
              <div className="hs2_column-6 rounded-lg md:hidden">
                {" "}
                <div>
                  <div className="column_flex">
                    <div className="hs2_card">
                      <div className="flex flex-col justify-start items-stretch gap-6 px-6 pt-6 pb-16">
                        <div>
                          <div>
                            <div className="flex flex-row justify-start items-center gap-1">
                              <LoanStar />
                              <span className="text-[0.5rem] uppercase text-brand">
                                Ranking
                              </span>
                            </div>
                            <span className="text-2xl">Our mission</span>
                          </div>
                        </div>
                        <span className="text-xs">
                          Changing the world in three key ways
                        </span>
                        <div className="flex flex-col justify-start items-stretch gap-4">
                          <div className="flex flex-row justify-between items-center gap-12 py-4 border-y border-[rgba(255,255,255,0.12)]">
                            <span className="font-light text-2xl">1st</span>
                            <span className="text-xs">
                              Changing the world in three key ways
                            </span>
                          </div>
                          <div className="flex flex-row justify-between items-center gap-12 py-4 border-b border-[rgba(255,255,255,0.12)]">
                            <span className="font-light text-2xl">1st</span>
                            <span className="text-xs">
                              Changing the world in three key ways
                            </span>
                          </div>
                          <div className="flex flex-row justify-between items-center gap-12 py-4 border-b border-[rgba(255,255,255,0.12)]">
                            <span className="font-light text-2xl">1st</span>
                            <span className="text-xs">
                              Changing the world in three key ways
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="hs2_card hs2_card-fade hs2_card-fade-3">
                      <div className="flex flex-col justify-start items-center gap-4 px-6 py-4">
                        <div className="w-10 h-10">
                          <Image
                            src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/655465db9e7e9b3f9cecfab7_Group%20427319245.webp"
                            alt="card_img"
                            width={160}
                            height={160}
                            style={{
                              maxWidth: "100%",
                              height: "auto",
                            }}
                            priority
                          />
                        </div>
                        <div className="flex flex-col justify-start items-center gap-2">
                          <span>Town Hall</span>
                          <span className="text-xs text-[rgba(16,16,16,0.4)] text-center">
                            Welcome to townhall – we have some exciting updates
                            across products, sales, marketing to share with you.
                          </span>
                          <div className="flex flex-row justify-start items-center gap-1 px-2 py-1 rounded-[12px] border border-[rgba(255,255,255,0.12)] bg-gradient-to-r from-[#1f1f1f] to-[#0f0f0f]">
                            <Icon />
                            <span className="text-[0.5rem] leading-[1] text-white opacity-60">
                              Learn more
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="hs2-view_mobile mx-auto w-full max-x-[1204px] hidden md:block">
            <div className="flex flex-col justify-start items-stretch gap-4">
              <div className="hs2_card">
                <Link href="https://app.helvetfinance.ch/" legacyBehavior>
                  <a target="_blank">
                    <div className="flex flex-col justify-start items-stretch gap-4 p-6">
                      <div>
                        <span className="md:h-8">
                          <CRIF />
                        </span>
                      </div>
                      <div className="flex flex-row justify-between items-center">
                        <div className="flex flex-col justify-start items-stretch gap-1">
                          <span>Solvabilité</span>
                          <span className="text-[0.625rem] font-light">
                            {/* Request for CRIF extract */}
                            {translate("HS2.Cards.card_CRIF.title")}
                          </span>
                        </div>

                        <span className="w-6 h-6">
                          <LinkArrow />
                        </span>
                      </div>
                    </div>
                  </a>
                </Link>
              </div>
              <div className="hs2_card">
                <Link href="https://app.helvetfinance.ch/" legacyBehavior>
                  <a target="_blank">
                    <div className="flex flex-col justify-start items-stretch gap-4 px-4 py-6">
                      <span className="md:h-[37px]">
                        <ZEK />{" "}
                      </span>
                      <div className="flex flex-row justify-between items-center">
                        <div className="flex flex-col justify-start items-stretch gap-1">
                          <span>{translate("HS2.Cards.card_ZEK.title")}</span>
                          <span className="font-light text-[0.625rem]">
                            {translate("HS2.Cards.card_ZEK.description")}
                          </span>
                        </div>

                        <span className="w-6 h-6">
                          <LinkArrow />
                        </span>
                      </div>
                    </div>
                  </a>
                </Link>
              </div>
              <div className="hs2_card">
                <Link href="https://app.helvetfinance.ch/" legacyBehavior>
                  <a target="_blank">
                    <div className="flex flex-col justify-start items-stretch gap-4 px-4 py-6">
                      <span className="md:h-9">
                        <PORSUITES2 />
                      </span>
                      <div className="flex flex-row justify-between items-center">
                        <div className="flex flex-col justify-start items-stretch gap-1">
                          <span>Poursuites</span>
                          <span className="font-light text-[0.625rem]">
                            {translate("HS2.Cards.card_poursuites.title")}
                          </span>
                        </div>

                        <span className="w-6 h-6">
                          <LinkArrow />
                        </span>
                      </div>
                    </div>
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
