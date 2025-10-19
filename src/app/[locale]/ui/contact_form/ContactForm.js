"use client";

import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function ContactFrom({ onCloseForm, onFormSubmitDone }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stateMessage, setStateMessage] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const translate = useTranslations();

  const sendEmail = (e) => {
    e.persist();
    e.preventDefault();
    setIsSubmitting(true);
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    emailjs.sendForm(serviceId, templateId, e.target, publicKey).then(
      (result) => {
        setStateMessage("Message sent!");
        setIsSubmitting(false);
        setIsSubmitted(true);
        onFormSubmitDone?.();
      },
      (error) => {
        setStateMessage("Something went wrong, please try again later");
        setIsSubmitting(false);
        setIsSubmitted(false);
      }
    );

    // Clears the form after sending the email
    e.target.reset();
  };

  return (
    <>
      <form className="w-full group" noValidate onSubmit={sendEmail}>
        <div
          className={`${
            isSubmitted ? "hidden" : ""
          } flex flex-col items-stretch gap-4`}
        >
          <div className="w-full flex flex-col gap-2">
            <label>{translate("Contact_Form.label_one.first_name")}</label>
            <input
              className="h-[42px] px-2.5 py-3 border border-borderDark rounded-lg focus:outline-none focus:ring-1 focus:ring-surfaceLightGrey placeholder:text-dark placeholder:opacity-40 invalid:[&:not(:placeholder-shown):not(:focus)]:border-[#A60000] peer"
              placeholder={translate("Contact_Form.label_one.place_first")}
              type="text"
              name="user_first-name"
              required
            />
            <span className="hidden self-end text-xs text-[#A60000] peer-[&:not(:placeholder-shown):not(:focus):invalid]:block">
              {translate("Contact_Form.label_one.warning_first")}
            </span>
          </div>

          <div className="w-full flex flex-col gap-2">
            <label>{translate("Contact_Form.label_two.last_name")}</label>
            <input
              className="h-[42px] px-2.5 py-3 border border-borderDark rounded-lg focus:outline-none focus:ring-1 focus:ring-surfaceLightGrey placeholder:text-dark placeholder:opacity-40 invalid:[&:not(:placeholder-shown):not(:focus)]:border-[#A60000] peer"
              placeholder={translate("Contact_Form.label_two.place_last")}
              type="text"
              name="user_last-name"
              required
            />
            <span className="hidden self-end text-xs text-[#A60000] peer-[&:not(:placeholder-shown):not(:focus):invalid]:block">
              {translate("Contact_Form.label_two.warning_last")}
            </span>
          </div>

          <div className="w-full flex flex-col gap-2">
            <label>{translate("Contact_Form.label_three.email")}</label>
            <input
              className="h-[42px] px-2.5 py-3 border border-borderDark rounded-lg focus:outline-none focus:ring-1 focus:ring-surfaceLightGrey placeholder:text-dark placeholder:opacity-40 invalid:[&:not(:placeholder-shown):not(:focus)]:border-[#A60000] peer"
              placeholder={translate("Contact_Form.label_three.place_email")}
              type="email"
              name="user_email"
              required
            />
            <span className="hidden self-end text-xs text-[#A60000] peer-[&:not(:placeholder-shown):not(:focus):invalid]:block">
              {translate("Contact_Form.label_three.warning_email")}
            </span>
          </div>

          <div className="w-full flex flex-col gap-2">
            <label>{translate("Contact_Form.label_four.phone")}</label>
            <input
              className="h-[42px] px-2.5 py-3 border border-borderDark rounded-lg focus:outline-none focus:ring-1 focus:ring-surfaceLightGrey placeholder:text-dark placeholder:opacity-40 invalid:[&:not(:placeholder-shown):not(:focus)]:border-[#A60000] peer"
              placeholder={translate("Contact_Form.label_four.place_phone")}
              type="tel"
              name="user_phone-num"
              required
            />
            <span className="hidden self-end text-xs text-[#A60000] peer-[&:not(:placeholder-shown):not(:focus):invalid]:block">
              {translate("Contact_Form.label_four.warning_phone")}
            </span>
          </div>

          <div className="w-full flex flex-col gap-2">
            <label>{translate("Contact_Form.label_five.message")}</label>
            <textarea
              className="max-w-full max-h-[128px]  min-h-[42px] px-2.5 py-3 border border-borderDark rounded-lg overflow-auto focus:outline-none focus:ring-1 focus:ring-surfaceLightGrey placeholder:text-dark placeholder:opacity-40 invalid:[&:not(:placeholder-shown):not(:focus)]:border-[#A60000] peer"
              placeholder={translate("Contact_Form.label_five.place_msg")}
              type="text"
              name="message"
              required
            />
            <span className="hidden self-end text-xs text-[#A60000] peer-[&:not(:placeholder-shown):not(:focus):invalid]:block">
              {translate("Contact_Form.label_five.warning_msg")}
            </span>
          </div>

          <input
            className="w-full h-[42px] px-2.5 py-3 bg-surfaceDark text-white rounded-lg hover:bg-brand transition-all duration-100 cursor-pointer group-invalid:pointer-events-none group-invalid:opacity-40"
            type="submit"
            value={translate("Contact_Form.submit_btn")}
            disabled={isSubmitting}
          />
        </div>
        {/* <div>{stateMessage && <p>{stateMessage}</p>}</div> */}
        <div>
          {isSubmitted && (
            <div className="w-full flex flex-col justify-center items-center gap-8">
              <span className="w-[144px] h-[128px]">
                <Image
                  src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/65bd80c6c914d702e03792af_38.webp"
                  alt="success"
                  width={667}
                  height={654}
                  style={{
                    maxWidth: "100%",
                    height: "auto",
                  }}
                  priority
                />
              </span>
              <span className="text-xl font-medium text-center">
                {translate("Contact_Form.success_msg.title")}
              </span>
              <p className="text-sm opacity-[0.64] text-center">
                {translate("Contact_Form.success_msg.description")}
              </p>
              <button
                onClick={onCloseForm}
                className="w-full h-[42px] px-2.5 py-3 bg-surfaceDark text-white rounded-lg hover:bg-brand transition-all duration-100"
              >
                {translate("Contact_Form.success_msg.close_btn")}
              </button>
            </div>
          )}
        </div>
      </form>
    </>
  );
}
