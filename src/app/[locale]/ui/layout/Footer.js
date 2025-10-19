"use client";

import Container from "./Container";
import Link from "next/link";
import { FooterLogo2, MailBox, Phone } from "../icons/Logos";
import { useRef } from "react";
import Image from "next/image";
import { ContactFormDialog } from "../contact_form/contact-form-dialog";
import { useTranslations } from "next-intl";

export default function Footer() {
  let currentYear = new Date().getFullYear();
  // console.log(currentYear);

  const translate = useTranslations();

  const phone_line = useRef(null);
  const email_line = useRef(null);
  const terms_line = useRef(null);
  const privacy_line = useRef(null);
  const Carriere_line = useRef(null);
  const linens_line = useRef(null);
  const glossaire_line = useRef(null);
  const linkedin_line = useRef(null);
  // const twitter_line = useRef(null);
  const insta_line = useRef(null);

  const mouseOver = (ref) => {
    if (ref.current) {
      ref.current.style.width = "100%";
    }
  };
  const mouseOut = (ref) => {
    if (ref.current) {
      ref.current.style.width = "0%";
    }
  };

  return (
    <>
      <footer className="w-full text-white">
        <div className="w-full h-full bg-surfaceDark px-6 fixed inset-0 z-[0] sm:relative">
          <Container>
            <div className="flex flex-col justify-end items-stretch">
              <div className="flex flex-col justify-center items-stretch pt-[28vh] h-screen sm:pt-[0vh] sm:h-auto">
                <div className="flex flex-col justify-center items-stretch">
                  <div
                    className="py-16 text-xs font-light grid grid-cols-5 gap-x-4 gap-y-6 sm:grid-cols-3 sm:grid-rows-2 
              sm:gap-y-10 xs:grid-cols-1 xs:grid-rows-auto xs:gap-x-0"
                  >
                    <div className="col-start-1 col-end-3 flex flex-col justify-start items-stretch gap-10 sm:row-start-1 sm:row-end-2 xs:col-start-auto xs:col-end-auto xs:row-start-auto xs:row-end-auto">
                      <Link className="footer_logo" href="/">
                        <span className="h-10">
                          <FooterLogo2 />
                        </span>
                      </Link>
                      <div className="flex flex-col justify-start items-start gap-2">
                        {/* <Link
                          className="flex flex-row justify-start items-center gap-2 relative"
                          href="tel:+41 21 721 42 42"
                          onMouseOver={() => mouseOver(phone_line)}
                          onMouseOut={() => mouseOut(phone_line)}
                        >
                          <span className="w-5 h-5">
                            <Phone />
                          </span>
                          <div className="relative">
                            <span>+41 21 721 42 42</span>
                            <div
                              className="footer_underline w-[0%] h-[1px] absolute bottom-0 inset-auto bg-white"
                              ref={phone_line}
                            ></div>
                          </div>
                        </Link> */}
                        <Link
                          className="flex flex-row justify-start items-center gap-2 relative"
                          href="mailto:info@helvetfinance.ch"
                          onMouseOver={() => mouseOver(email_line)}
                          onMouseOut={() => mouseOut(email_line)}
                        >
                          <span className="w-5 h-5">
                            <MailBox />
                          </span>
                          <div className="relative">
                            <span>info@helvetfinance.ch</span>
                            <div
                              className="footer_underline w-[0%] h-[1px] absolute bottom-0 inset-auto bg-white"
                              ref={email_line}
                            ></div>
                          </div>
                        </Link>
                      </div>
                      <div
                      // className="w-[64%]"
                      >
                        {/* Address field section for the footer for now it is commented out */}
                        {/* Chemin de la Lisière 3 <br />
                        1018 Lausanne <br />
                        Switzerland */}
                      </div>
                    </div>
                    <div className=" col-start-3 col-end-4 flex flex-col justify-start items-start gap-10 sm:row-start-1 sm:row-end-2 xs:col-start-auto xs:col-end-auto xs:row-start-auto xs:row-end-auto">
                      <h5 className="font-medium text-sm">Company</h5>
                      <div className="flex flex-col gap-2.5 justify-start items-start">
                        <Link
                          className="relative"
                          href="/fr/terms-conditions"
                          onMouseOver={() => mouseOver(terms_line)}
                          onMouseOut={() => mouseOut(terms_line)}
                        >
                          <span>
                            {translate("Footer.Company.terms_conditions")}
                          </span>
                          <div
                            className="footer_underline w-[0%] h-[1px] absolute bottom-0 inset-auto bg-white"
                            ref={terms_line}
                          ></div>
                        </Link>

                        <Link
                          className="relative"
                          href="/fr/privacy-policy"
                          onMouseOver={() => mouseOver(privacy_line)}
                          onMouseOut={() => mouseOut(privacy_line)}
                        >
                          <span>
                            {translate("Footer.Company.privacy_policy")}
                          </span>
                          <div
                            className="footer_underline w-[0%] h-[1px] absolute bottom-0 inset-auto bg-white"
                            ref={privacy_line}
                          ></div>
                        </Link>

                        <ContactFormDialog />

                        <button
                          className="relative"
                          href=""
                          onMouseOver={() => mouseOver(Carriere_line)}
                          onMouseOut={() => mouseOut(Carriere_line)}
                        >
                          <span>{translate("Footer.Company.carrier")}</span>
                          <div
                            className="footer_underline w-[0%] h-[1px] absolute bottom-0 inset-auto bg-white"
                            ref={Carriere_line}
                          ></div>
                        </button>
                      </div>
                    </div>
                    <div className="col-start-4 col-end-5 flex flex-col justify-start items-start gap-10 sm:sm:row-start-2 sm:row-end-3 sm:col-start-1 sm:col-end-3 xs:col-start-auto xs:col-end-auto xs:row-start-auto xs:row-end-auto">
                      <h5 className="font-medium text-sm">Liens utiles</h5>
                      <div className="flex flex-col gap-2.5 justify-start items-start">
                        <Link
                          className="relative"
                          href="/fr/faq"
                          onMouseOver={() => mouseOver(linens_line)}
                          onMouseOut={() => mouseOut(linens_line)}
                        >
                          <span>F.A.Q</span>
                          <div
                            className="footer_underline w-[0%] h-[1px] absolute bottom-0 inset-auto bg-white"
                            ref={linens_line}
                          ></div>
                        </Link>
                        <Link
                          className="relative"
                          href="/fr/glossaire"
                          onMouseOver={() => mouseOver(glossaire_line)}
                          onMouseOut={() => mouseOut(glossaire_line)}
                        >
                          <span>Glossaire financier</span>
                          <div
                            className="footer_underline w-[0%] h-[1px] absolute bottom-0 inset-auto bg-white"
                            ref={glossaire_line}
                          ></div>
                        </Link>
                      </div>
                    </div>
                    <div className="col-start-5 col-end-6 flex flex-col justify-start items-start gap-10 sm:row-start-2 sm:row-end-3 sm:col-start-3 sm:col-end-4 xs:col-start-auto xs:col-end-auto xs:row-start-auto xs:row-end-auto">
                      <h5 className="font-medium text-sm">
                        {translate("Footer.Follow_us")}
                      </h5>
                      <div className="flex flex-col gap-2.5 justify-start items-start">
                        <Link
                          href="https://www.linkedin.com/company/helvet-finance"
                          legacyBehavior
                        >
                          <a
                            target="_blank"
                            className="relative"
                            onMouseOver={() => mouseOver(linkedin_line)}
                            onMouseOut={() => mouseOut(linkedin_line)}
                          >
                            <span>Linkedin </span>
                            <div
                              className="footer_underline w-[0%] h-[1px] absolute bottom-0 inset-auto bg-white"
                              ref={linkedin_line}
                            ></div>
                          </a>
                        </Link>

                        {/* <button
                          className="relative"
                          onMouseOver={() => mouseOver(twitter_line)}
                          onMouseOut={() => mouseOut(twitter_line)}
                        >
                          <span>Twitter</span>
                          <div
                            className="footer_underline w-[0%] h-[1px] absolute bottom-0 inset-auto bg-white"
                            ref={twitter_line}
                          ></div>
                        </button> */}

                        <Link
                          href="https://www.instagram.com/helvetfinance/"
                          legacyBehavior
                        >
                          <a
                            target="_blank"
                            className="relative"
                            onMouseOver={() => mouseOver(insta_line)}
                            onMouseOut={() => mouseOut(insta_line)}
                          >
                            <span>Instagram</span>
                            <div
                              className="footer_underline w-[0%] h-[1px] absolute bottom-0 inset-auto bg-white"
                              ref={insta_line}
                            ></div>
                          </a>
                        </Link>
                      </div>
                    </div>
                  </div>
                  {/* <div className="flex justify-center items-center gap-4 py-6">
                    <span className="text-xs">Partenaires</span>
                    <span>
                      <Image
                        src="/path/images/Partners (1).png"
                        alt="brand-logo"
                        width={92}
                        height={46}
                        style={{
                          maxWidth: "100%",
                          width: "auto",
                          height: "auto",
                        }}
                        priority
                      />
                    </span>
                  </div> */}
                </div>
                <div className="py-6 border-t border-borderWhite">
                  <div className="flex justify-center items-center">
                    <p className="font-light text-xs text-center">
                      © {currentYear} Helvet Finance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </footer>
    </>
  );
}
