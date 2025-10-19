import Container from "../layout/Container";
import Image from "next/image";
import { HelvetPay } from "../icons/Logos";
import Button from "../button/Button";
import { useTranslations } from "next-intl";

export default function SectionEightAl() {
  const translate = useTranslations();

  return (
    <section>
      <div className="py-32 md:py-16">
        <Container>
          <div className="flex justify-center items-center w-full h-full">
            <div className="flex flex-col justify-start items-stretch gap-10">
              <div className="w-[90%] mx-auto flex flex-col items-center gap-6">
                <div className="flex flex-col justify-start items-center gap-4">
                  <span>
                    <HelvetPay />
                  </span>
                  <h2 className="heading-4 text-center xs:text-[2rem]">
                    Helvet Pay
                  </h2>
                </div>
                <p className="text-center">{translate("HS8Al.description")}</p>

                <Button>
                  <div className="flex flex-row justify-center items-center gap-2 ">
                    <span>Coming soon...</span>
                  </div>
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-6 md:grid-cols-1">
                <div className="gateway_card p-6 flex flex-col gap-4 border border-borderDark rounded-xl">
                  <div>
                    <Image
                      src="/path/images/Gateway1.png"
                      alt="gateway"
                      width={80}
                      height={80}
                      style={{
                        maxWidth: "100%",
                        width: "80px",
                        height: "80px",
                      }}
                      priority
                    />
                  </div>
                  <h5 className="font-semibold text-xl">
                    {translate("HS8Al.Cards.card1.title")}
                  </h5>
                  <p>{translate("HS8Al.Cards.card1.description")}</p>
                </div>
                <div className="gateway_card p-6 flex flex-col gap-4 border border-borderDark rounded-xl">
                  <div>
                    <Image
                      src="/path/images/Gateway2.png"
                      alt="gateway"
                      width={80}
                      height={80}
                      style={{
                        maxWidth: "100%",
                        width: "80px",
                        height: "80px",
                      }}
                      priority
                    />
                  </div>
                  <h5 className="font-semibold text-xl">
                    {translate("HS8Al.Cards.card2.title")}
                  </h5>
                  <p>
                    {translate("HS8Al.Cards.card2.description.line1")}
                    <br />
                    {translate("HS8Al.Cards.card2.description.line2")}
                    <br />
                    {translate("HS8Al.Cards.card2.description.line3")}
                    <br />
                    {translate("HS8Al.Cards.card2.description.line4")}
                  </p>
                </div>
                <div className="gateway_card p-6 flex flex-col gap-4 border border-borderDark rounded-xl">
                  <div>
                    <Image
                      src="/path/images/Gateway3.png"
                      alt="gateway"
                      width={80}
                      height={80}
                      style={{
                        maxWidth: "100%",
                        width: "80px",
                        height: "80px",
                      }}
                      priority
                    />
                  </div>
                  <h5 className="font-semibold text-xl">
                    {translate("HS8Al.Cards.card3.title")}
                  </h5>
                  <p>{translate("HS8Al.Cards.card3.description")}</p>
                </div>
                <div className="gateway_card p-6 flex flex-col gap-4 border border-borderDark rounded-xl">
                  <div>
                    <Image
                      src="/path/images/Gateway4.png"
                      alt="gateway"
                      width={80}
                      height={80}
                      style={{
                        maxWidth: "100%",
                        width: "80px",
                        height: "80px",
                      }}
                      priority
                    />
                  </div>
                  <h5 className="font-semibold text-xl">
                    {translate("HS8Al.Cards.card4.title")}
                  </h5>
                  <p>{translate("HS8Al.Cards.card4.description")}</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
