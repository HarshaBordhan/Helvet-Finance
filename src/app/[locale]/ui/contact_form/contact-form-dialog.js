"use client";

import * as Dialog from "@radix-ui/react-dialog";
import ContactFrom from "./ContactForm";
// import ReactConfetti from "react-confetti";
import { useWindowSize } from "react-use";
import { useState, useRef } from "react";
import { Closebtn } from "../icons/Logos";
import { useTranslations } from "next-intl";

export function ContactFormDialog({ onFormSubmitDone }) {
  const [open, setOpen] = useState(false);
  const [party, setParty] = useState(false);

  const { width, height } = useWindowSize();

  const translate = useTranslations();

  /**
   * underlin
   */
  const contact_line = useRef(null);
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
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          className="relative"
          onMouseOver={() => mouseOver(contact_line)}
          onMouseOut={() => mouseOut(contact_line)}
        >
          <span> {translate("Footer.Company.contact_us")}</span>
          <div
            className="footer_underline w-[0%] h-[1px] absolute bottom-0 inset-auto bg-white"
            ref={contact_line}
          ></div>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="w-full bg-dark opacity-[0.64] fixed inset-0 z-50" />
        <>
          <Dialog.Content className="data-[state=open]:animate-contentShow fixed top-[50%] left-[50%] max-h-[80vh] w-full max-w-[448px] translate-x-[-50%] translate-y-[-50%] rounded-xl bg-white p-8 border border-borderDark text-sm text-dark focus:outline-none z-50">
            <ContactFrom
              onCloseForm={() => setOpen(false)}
              onFormSubmitDone={() => {
                setParty(true);
              }}
            />

            <Dialog.Close asChild>
              <div
                className="flex justify-end items-stretch p-2.5 absolute top-0 right-0"
                aria-label="Close"
              >
                <span
                  className="w-6 h-6
                         cursor-pointer"
                >
                  <Closebtn />
                </span>
              </div>
            </Dialog.Close>
          </Dialog.Content>

          {/* <ReactConfetti
            style={{ pointerEvents: "none" }}
            numberOfPieces={party ? 500 : 0}
            recycle={false}
            onConfettiComplete={(confetti) => {
              setParty(false);
              confetti.reset();
            }}
            width={width}
            height={height}
            className="!fixed !top-0 !left-0 !z-50"
          /> */}
        </>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
