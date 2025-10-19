"use client";

import { useState, useEffect, useRef } from "react";
import Container from "../layout/Container";
import { LockIcon, TermsRate, Announce } from "../icons/Logos";
import Button from "../button/Button";
import { useTranslations } from "next-intl";
import Link from "next/link";

export default function SectionFour() {
  const translate = useTranslations();

  /**
   * Loan Calculator
   */
  const [loanAmount, setLoanAmount] = useState(0);
  const [loanTerm, setLoanTerm] = useState(12);

  useEffect(() => {
    //slider
    const amountSlider = document.getElementById("amountSlider");
    const monthSlider = document.getElementById("monthSlider");

    // input elements
    const LoanAmount = document.getElementById("loan-amount");
    const LoanTerm = document.getElementById("loan-term");
    const Total_Payment = document.querySelector(".total_payments");
    const Total_Interest = document.querySelector(".total_interest");
    const Monthly_Payment = document.querySelector(".monthly_payments");
    const Interest_Ratio = document.querySelector(".interest_ratio");

    function calculateLoan() {
      const amountEl = amountSlider.valueAsNumber && LoanAmount.valueAsNumber;
      const termEl = monthSlider.valueAsNumber && LoanTerm.valueAsNumber;

      // console.log(amountEl, termEl);

      const options = {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      };

      function handleNumbers(value) {
        // Check if the value is NaN or Infinity
        if (isNaN(value) || !isFinite(value)) {
          return 0;
        }

        // Check if the value is negative
        if (value < 0) {
          return 0;
        }

        // If the value is neither NaN, Infinity, nor negative, return the original value
        return value;
      }

      const monthlyRate = 5.9 / (12 * 100);

      // Calculate the numerator part of the formula
      const numerator = monthlyRate * Math.pow(1 + monthlyRate, termEl);

      // Calculate the denominator part of the formula
      const denominator = Math.pow(1 + monthlyRate, termEl) - 1;

      // Calculate the monthly payment using the formula
      const monthlyPayment = handleNumbers(
        amountEl * (numerator / denominator)
      );

      const totalPayment = handleNumbers(monthlyPayment * termEl);

      const totalInterest = handleNumbers(totalPayment - amountEl);

      const interestRatio = handleNumbers((totalInterest / amountEl) * 100);

      // Total_Payment.textContent = totalPayment.toLocaleString("fr-CH", options);
      // Total_Interest.textContent = totalInterest.toLocaleString(
      //   "fr-CH",
      //   options
      // );
      Monthly_Payment.textContent = monthlyPayment.toLocaleString(
        "fr-CH",
        options
      );
      // Interest_Ratio.textContent = interestRatio.toLocaleString(
      //   "fr-CH",
      //   options
      // );
    }

    amountSlider.addEventListener("input", (e) => {
      const value = e.target.value;
      LoanAmount.value = value;
      calculateLoan();
    });
    LoanAmount.addEventListener("input", (e) => {
      const value = Number(e.target.value);
      amountSlider.value = value;
      calculateLoan();
    });
    monthSlider.addEventListener("input", (e) => {
      const value = e.target.value;
      LoanTerm.value = value;
      calculateLoan();
    });
    LoanTerm.addEventListener("input", (e) => {
      const value = Number(e.target.value);
      monthSlider.value = value;
      calculateLoan();
    });

    return () => {
      amountSlider.removeEventListener("input", (e) => {
        const value = e.target.value;
        LoanAmount.value = value;
        calculateLoan();
      });
      LoanAmount.removeEventListener("input", (e) => {
        const value = Number(e.target.value);
        amountSlider.value = value;
        calculateLoan();
      });
      monthSlider.removeEventListener("input", (e) => {
        const value = e.target.value;
        LoanTerm.value = value;
        calculateLoan();
      });
      LoanTerm.removeEventListener("input", (e) => {
        const value = Number(e.target.value);
        monthSlider.value = value;
        calculateLoan();
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * scroll animation
   */
  const calculatorWrapper = useRef(null);

  useEffect(() => {
    const el = calculatorWrapper.current;
    const leftEl = document.querySelector(".hs4_leftEl");
    const rightEl = document.querySelector(".hs4_rightEl");

    const revealSection = (entries, observer) => {
      const [entry] = entries;

      // console.log(entry);

      if (entry.isIntersecting) {
        leftEl.classList.add("fadein");
        rightEl.classList.add("fadein");
      }

      if (!entry.isIntersecting) {
        // Set initial styles
        leftEl.classList.remove("fadein");
        rightEl.classList.remove("fadein");
      }

      // observer.unobserve(entry.target);
    };

    const sectionObserver = new IntersectionObserver(revealSection, {
      root: null,
      threshold: 0.3,
    });

    sectionObserver.observe(el);

    return () => {
      // Clean up the observer when the component unmounts
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <section>
      <div className="py-32 md:py-16">
        <Container>
          <div className="flex flex-row justify-center items-center w-full h-full">
            <div
              className="flex flex-row justify-start items-stretch gap-6 md:flex-col"
              ref={calculatorWrapper}
            >
              <div className="hs4_leftEl flex flex-col justify-center items-stretch p-12 w-full bg-white border border-borderDark rounded-2xl transition-all duration-[600ms] translate-y-[20px] opacity-0 sm:px-6 xs:px-0 xs:py-8">
                <div className="flex flex-col items-stretch justify-start gap-8">
                  <div className="flex flex-col justify-start items-start gap-4 md:items-stretch">
                    <div className="md:flex flex-col items-center justify-start">
                      <div className="flex flex-row justify-start items-center gap-2 md:flex-col">
                        <span className="w-5 h-5">
                          <TermsRate />
                        </span>
                        <span className="little_title md:text-center">
                          {translate("HS4.title")}
                        </span>
                      </div>
                    </div>
                    <div>
                      <h3 className="heading-4 md:text-center xs:text-[2rem]">
                        {translate("HS4.subtitle")}
                      </h3>
                    </div>
                  </div>
                  <div>
                    <p className="leading-[1.4] text-start md:text-center">
                      {translate("HS4.description")}
                    </p>
                  </div>
                </div>
              </div>
              <div className="hs4_rightEl p-12 w-full overflow-hidden bg-white border border-borderDark rounded-2xl transition-all duration-[600ms] translate-y-[20px] opacity-0 sm:px-6 xs:py-8">
                <div className="flex flex-col gap-8">
                  <form className="">
                    <div className="flex flex-col justify-start items-center gap-8">
                      <div className="flex flex-col justify-start items-center gap-4 w-full">
                        <div className="flex flex-col justify-between items-center gap-2 w-full">
                          <span> {translate("HS4.calculator.amount")}</span>
                          <input
                            className="w-full h-full font-bold text-[2rem] text-dark text-center bg-transparent focus:outline-none"
                            id="loan-amount"
                            name="Loan Amount"
                            type="number"
                            placeholder="0,0 CHF"
                            max="400000"
                            min="0"
                            value={loanAmount}
                            onChange={(e) => setLoanAmount(e.target.value)}
                            required
                          />
                        </div>
                        <div className="w-full">
                          <input
                            type="range"
                            max="400000"
                            min="0"
                            className="slider"
                            id="amountSlider"
                            value={loanAmount}
                            onChange={(e) => setLoanAmount(e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="flex flex-col justify-start items-center gap-4 w-full">
                        <div className="flex flex-col justify-between items-center gap-2 w-full">
                          <span> {translate("HS4.calculator.duration")}</span>
                          <input
                            className="w-full h-full font-bold text-[2rem] text-dark text-center bg-transparent focus:outline-none"
                            id="loan-term"
                            name="Loan Term"
                            type="number"
                            placeholder="0 Month"
                            max="84"
                            min="1"
                            value={loanTerm}
                            onChange={(e) => setLoanTerm(e.target.value)}
                            required
                          />
                        </div>
                        <div className="w-full">
                          <input
                            type="range"
                            max="84"
                            min="1"
                            className="slider"
                            id="monthSlider"
                            value={loanTerm}
                            onChange={(e) => setLoanTerm(e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="w-full flex flex-row justify-start items-stretch rounded-lg sm:flex-col sm:items-center">
                        {/* <div className="flex flex-col justify-start items-stretch gap-3 px-6 py-4 w-full sm:mb-[-1px] sm:border-b sm:border-[#292929]">
                        <div className="flex flex-col justify-start items-stretch gap-1 sm:items-center">
                          <span className="font-bold text-sm">Monthly pay</span>
                          <span className="text-xs opacity-40">
                            Insurance Included (6.15%)
                          </span>
                        </div>
                        <div className="font-bold text-xl sm:text-center">
                          <span id="withInsurance">0,00 CHF</span>
                        </div>
                      </div> */}
                        <div className="flex justify-between items-center px-0 py-4 w-full">
                          <div className="flex flex-col justify-start items-stretch gap-1 sm:items-center">
                            <span className="font-bold text-sm">
                              {" "}
                              {translate("HS4.calculator.monthly_pay")}
                            </span>
                            <span className="text-xs opacity-40">
                              {translate("HS4.calculator.insurance")}
                            </span>
                          </div>
                          <div className="font-bold text-xl sm:text-center">
                            <span
                              id="withoutInsurance"
                              className="monthly_payments"
                            >
                              0,00
                            </span>{" "}
                            CHF
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>

                  <div>
                    <Link href="https://app.helvetfinance.ch/" legacyBehavior>
                      <a
                        target="_blank"
                        className="w-full flex flex-col items-stretch"
                      >
                        <Button>{translate("HS4.calculator.btn")} </Button>
                      </a>
                    </Link>
                  </div>

                  <div className="flex flex-row items-center justify-start gap-4">
                    <span className="w-10 h-10">
                      <LockIcon />
                    </span>
                    <span className="text-sm">
                      Vos données nous sont transmises de manière sécurisée et
                      sont hébergées en Suisse.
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
