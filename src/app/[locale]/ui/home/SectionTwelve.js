"use client";

import Container from "../layout/Container";
import { CardIconOne, CardIconTwo, CardIconThree, Medal } from "../icons/Logos";
import Image from "next/image";
import { useEffect } from "react";
import { useTranslations } from "next-intl";

export default function SectionTwelve() {
  const translate = useTranslations();

  useEffect(() => {
    const cardClick = document.querySelector(".hsxii_card-two");
    const modal = document.querySelector(".certificate_modal");
    const overlay = document.querySelector(".overlay");

    const showModal = () => {
      modal.classList.add("show-certificate");
      console.log("clicked");
    };
    const hideModal = () => {
      modal.classList.remove("show-certificate");
    };

    cardClick.addEventListener("click", showModal);
    overlay.addEventListener("click", hideModal);

    return () => {
      cardClick.removeEventListener("click", showModal);
      overlay.removeEventListener("click", hideModal);
    };
  }, []);

  return (
    <section>
      <div className="py-32 md:py-16">
        <Container>
          <div className="flex flex-col justify-start items-stretch gap-14 md:gap-8">
            <div className="flex flex-col justify-start items-center gap-4 mx-auto">
              <div className="md:flex flex-col items-center justify-start">
                <div className="flex flex-row justify-start items-center gap-2 md:flex-col">
                  <span className="w-5 h-5">
                    <Medal />
                  </span>
                  <span className="little_title md:text-center">
                    {translate("HS12.heading")}
                  </span>
                </div>
              </div>
              <div>
                <h2 className="heading-4 md:text-center xs:text-[2rem]">
                  {translate("HS12.subheading")}
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6 content-stretch justify-between md:grid-cols-1">
              <div className="hsxii_card hsxii_card-one flex flex-col justify-start items-center gap-10 px-6 py-10 rounded-2xl border border-borderDark transition-all duration-300">
                <div className="icon_wrapper flex flex-row justify-center items-center w-[128px] h-[128px] rounded-[64px] border border-borderDark">
                  <span className="w-16 h-16">
                    <CardIconOne />
                  </span>
                </div>
                <div className="card_text flex flex-col justify-start items-stretch gap-4">
                  <span className="font-bold text-[1.5rem] text-center">
                    ISO 9001:2015 Certification
                  </span>
                  <span className="text-center">
                    {translate("HS12.Cards.card1.description")}
                  </span>
                </div>
              </div>

              <div className="h-full card_two-wrapper">
                <div className="hsxii_card hsxii_card-two h-full flex flex-col justify-start items-center gap-10 px-6 py-10 rounded-2xl border border-borderDark transition-all duration-300">
                  <div className="icon_wrapper flex flex-row justify-center items-center w-[128px] h-[128px] rounded-[64px] border border-borderDark">
                    <span className="w-16 h-16">
                      <CardIconTwo />
                    </span>
                  </div>
                  <div className="card_text flex flex-col justify-start items-stretch gap-4">
                    <span className="font-bold text-[1.5rem] text-center">
                      {translate("HS12.Cards.card2.title")}
                    </span>
                    <span className="text-center">
                      Nous sommes fière de vous informer que nous détenons
                      l’autorisation fédéral d’exercer le courtage en crédit
                      délivré par la police cantonale du commerce du Vaud.
                    </span>
                  </div>
                </div>

                <div className="certificate_modal flex justify-center items-center w-full h-full fixed inset-0 z-10 backdrop-blur-sm transition-all duration-[400ms] ease-in-out opacity-0 invisible">
                  <div className="flex justify-center items-center w-auto h-auto overflow-hidden relative z-[11] rounded-2xl">
                    <div className="max-w-[518px] max-h-[700px]">
                      <Image
                        src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/65bb1bb4677f0f4790f36dfa_Certificate_blur_address%201.webp"
                        alt="certificate"
                        width={6330}
                        height={8192}
                        style={{
                          maxWidth: "100%",
                          height: "auto",
                        }}
                        priority
                      />
                    </div>
                  </div>
                  <div className="overlay w-full h-full absolute inset-0 z-10"></div>
                </div>
              </div>

              <div className="hsxii_card hsxii_card-three flex flex-col justify-start items-center gap-10 px-6 py-10 rounded-2xl border border-borderDark transition-all duration-300">
                <div className="icon_wrapper flex flex-row justify-center items-center w-[128px] h-[128px] rounded-[64px] border border-borderDark">
                  <span className="w-16 h-16">
                    <CardIconThree />
                  </span>
                </div>
                <div className="card_text flex flex-col justify-start items-stretch gap-4">
                  <span className="font-bold text-[1.5rem] text-center">
                    {translate("HS12.Cards.card3.title")}
                  </span>
                  <span className="text-center">
                    {translate("HS12.Cards.card3.description")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
