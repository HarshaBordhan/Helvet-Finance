import Container from "../layout/Container";
import { LinkArrow } from "../icons/Logos";
import Button from "../button/Button";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function SectionSix() {
  const translate = useTranslations();

  return (
    <section>
      <div className="py-16 xs:py-8">
        <Container>
          <div className="flex flex-col justify-start items-center p-12 xs:px-0">
            <div className="flex flex-col justify-start items-center gap-8">
              <div className="flex flex-col justify-center items-center gap-8">
                <h2 className="heading-4 text-center xs:text-[2rem]">
                  {translate("HS6.title.part1")}
                  <br />
                  {translate("HS6.title.part2")}
                </h2>
                <p className="text-xxl text-center">
                  {translate("HS6.description")}
                </p>
              </div>
              <div className="flex flex-col items-center gap-4">
                <div
                  onClick={() => {
                    $crisp.push(["do", "chat:open"]);
                  }}
                >
                  <Button>
                    <div className="flex flex-row justify-center items-center gap-2">
                      <span> {translate("HS6.btn")}</span>
                      <span className="w-6 h-6">
                        <LinkArrow />
                      </span>
                    </div>
                  </Button>
                </div>

                <div className="flex justify-between items-center gap-2">
                  <span className="text-[#9F9F9F] text-xs font-light">
                    Powered by
                  </span>
                  <span className="w-[86px] h-5">
                    <Image
                      src="/path/images/helvetia 1.png"
                      alt="brand-logo"
                      width={86}
                      height={20}
                      style={{
                        maxWidth: "100%",
                        width: "auto",
                        height: "auto",
                      }}
                      priority
                    />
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
