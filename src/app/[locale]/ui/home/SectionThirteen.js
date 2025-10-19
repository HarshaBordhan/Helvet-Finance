import Container from "../layout/Container";
import { Star, HalfStar, Comments } from "../icons/Logos";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function SectionThirteen() {
  const translate = useTranslations();

  return (
    <section>
      <div className="py-20 sm:py-16">
        <Container>
          <div className="flex flex-col justify-start items-stretch gap-14 text-center md:gap-10 xs:gap-8">
            <div className="flex flex-col justify-start items-stretch gap-4">
              <div className="md:flex flex-col items-cente justify-start">
                <div className="flex justify-center items-center gap-2 md:flex-col">
                  <span className="w-5 h-5">
                    <Comments />
                  </span>
                  <span className="little_title md:text-center">
                    {translate("HS13.title")}
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-start items-stretch gap-4">
                <h2 className="heading-4 text-center xs:text-[2rem]">
                  {translate("HS13.heading")}
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6 md:grid-cols-1">
              <div className="hs11_leftEl flex flex-col justify-start items-stretch gap-6">
                <div className="flex flex-col justify-start items-start gap-6 p-6 rounded-2xl border border-borderDark md:p-10 xs:px-6 xs:py-4 md:items-center">
                  <div className="flex justify-start items-center gap-4 md:flex-col">
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/64fbe4a623d3c065b3246b4e_Ellipse%207.webp"
                        alt="Ellipse"
                        width={288}
                        height={288}
                        style={{ maxWidth: "100%", height: "auto" }}
                        priority
                      />
                    </div>
                    <div className="flex flex-col justify-start items-start gap-2 md:items-stretch">
                      <span className="text-lg font-medium text-start md:text-center">
                        Sarah M.
                      </span>
                      <div className="flex justify-start items-stretch md:justify-center">
                        <Star />
                        <Star />
                        <Star />
                        <Star />
                        <HalfStar />
                      </div>
                    </div>
                  </div>
                  <p className="hidden text-start md:text-center">
                    I couldn&apox;t have asked for a better experience with
                    [Your Company Name]. Their personal loans helped me finance
                    my dream vacation, and the process was unbelievably easy.
                    Quick approval and friendly customer support made it a
                    breeze. Highly recommended!
                  </p>
                </div>
                <div className="flex flex-col justify-start items-start gap-6 p-6 rounded-2xl border border-borderDark md:p-10 xs:px-6 xs:py-4 md:items-center">
                  <div className="flex justify-start items-center gap-4 md:flex-col">
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src="https://helvet-website-assets.s3.eu-central-2.amazonaws.com/chakma-d.png"
                        alt="Ellipse"
                        width={288}
                        height={288}
                        style={{ maxWidth: "100%", height: "auto" }}
                        priority
                      />
                    </div>
                    <div className="flex flex-col justify-start items-start gap-2 md:items-stretch">
                      <span className="text-lg font-medium text-start md:text-center">
                        John D.
                      </span>
                      <div className="flex justify-start items-stretch md:justify-center">
                        <Star />
                        <Star />
                        <Star />
                        <Star />
                        <HalfStar />
                      </div>
                    </div>
                  </div>
                  <p className="hidden text-start md:text-center">
                    I was in a financial bind when I found [Your Company Name].
                    Their emergency loan saved the day! The application was
                    straightforward, and the funds were in my account in no
                    time. Thank you for being there when I needed it most.
                  </p>
                </div>
              </div>
              <div className="hs11_middleEl flex flex-col justify-start items-stretch gap-6">
                <div className="flex flex-col justify-start items-start gap-6 p-6 rounded-2xl border border-borderDark md:p-10 xs:px-6 xs:py-4 md:items-center">
                  <div className="flex justify-start items-center gap-4 md:flex-col">
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/64fbe4afad4bc0f51d0e8a0d_Ellipse%209.webp"
                        alt="Ellipse"
                        width={288}
                        height={288}
                        style={{ maxWidth: "100%", height: "auto" }}
                        priority
                      />
                    </div>
                    <div className="flex flex-col justify-start items-start gap-2 md:items-stretch">
                      <span className="text-lg font-medium text-start md:text-center">
                        Emily P
                      </span>
                      <div className="flex justify-start items-stretch md:justify-center">
                        <Star />
                        <Star />
                        <Star />
                        <Star />
                        <HalfStar />
                      </div>
                    </div>
                  </div>
                  <p className="hidden text-start md:text-center">
                    I recently used [Your Company Name] for a home improvement
                    loan, and I&apos;m thrilled with the results. The rates were
                    competitive, and the team provided excellent guidance
                    throughout the process. My home looks amazing, thanks to
                    them!
                  </p>
                </div>{" "}
                <div className="flex flex-col justify-start items-start gap-6 p-6 rounded-2xl border border-borderDark md:p-10 xs:px-6 xs:py-4 md:items-center">
                  <div className="flex justify-start items-center gap-4 md:flex-col">
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/64fbe4af2a90afe306521118_Ellipse%2012.webp"
                        alt="Ellipse"
                        width={288}
                        height={288}
                        style={{ maxWidth: "100%", height: "auto" }}
                        priority
                      />
                    </div>
                    <div className="flex flex-col justify-start items-start gap-2 md:items-stretch">
                      <span className="text-lg font-medium text-start md:text-center">
                        David
                      </span>
                      <div className="flex justify-start items-stretch md:justify-center">
                        <Star />
                        <Star />
                        <Star />
                        <Star />
                        <HalfStar />
                      </div>
                    </div>
                  </div>
                  <p className="hidden text-start md:text-center">
                    Dealing with multiple debts was overwhelming until I
                    discovered [Your Company Name]&apos;s debt consolidation
                    loans. Now, I have one manageable monthly payment and peace
                    of mind. It&apos;s made a significant difference in my
                    financial stability.
                  </p>
                </div>
              </div>
              <div className="hs11_rightEl flex flex-col justify-start items-stretch gap-6">
                <div className="flex flex-col justify-start items-start gap-6 p-6 rounded-2xl border border-borderDark md:p-10 xs:px-6 xs:py-4 md:items-center">
                  <div className="flex justify-start items-center gap-4 md:flex-col">
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/64fbe4af3a751695a4275b5e_Ellipse%208.webp"
                        alt="Ellipse"
                        width={288}
                        height={288}
                        style={{ maxWidth: "100%", height: "auto" }}
                        priority
                      />
                    </div>
                    <div className="flex flex-col justify-start items-start gap-2 md:items-stretch">
                      <span className="text-lg font-medium text-start md:text-center">
                        Maria Rodriguez
                      </span>
                      <div className="flex justify-start items-stretch md:justify-center">
                        <Star />
                        <Star />
                        <Star />
                        <Star />
                        <HalfStar />
                      </div>
                    </div>
                  </div>
                  <p className="hidden text-start md:text-center">
                    I can&apos;t thank [Your Company Name] enough for their
                    exceptional service. The personal loan I received helped me
                    achieve my goals without the stress of a high-interest rate.
                    Their team is professional, efficient, and truly cares about
                    their customer&apos;s financial well-being.
                  </p>
                </div>
                <div className="flex flex-col justify-start items-start gap-6 p-6 rounded-2xl border border-borderDark md:p-10 xs:px-6 xs:py-4 md:items-center">
                  <div className="flex justify-start items-center gap-4 md:flex-col">
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src="https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/64fbe4af8f4d3af0f322f901_Ellipse%2010.webp"
                        alt="Ellipse"
                        width={288}
                        height={288}
                        style={{ maxWidth: "100%", height: "auto" }}
                        priority
                      />
                    </div>
                    <div className="flex flex-col justify-start items-start gap-2 md:items-stretch">
                      <span className="text-lg font-medium text-start md:text-center">
                        Sarah Mitchell
                      </span>
                      <div className="flex justify-start items-stretch md:justify-center">
                        <Star />
                        <Star />
                        <Star />
                        <Star />
                        <HalfStar />
                      </div>
                    </div>
                  </div>
                  <p className="hidden text-start md:text-center">
                    I was skeptical about online loans, but [Your Company Name]
                    exceeded my expectations. Their car loan made buying my
                    dream car a reality. The process was simple, and their rates
                    were the most competitive I found. I&apos;m now enjoying my
                    new ride, thanks to them!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
