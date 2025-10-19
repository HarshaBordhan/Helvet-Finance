"use client";

import NavLink from "next/link";
import {
  Announce,
  InstagramNav,
  LinkedInNav,
  NavLogoNew,
} from "../icons/Logos";
import Button from "../button/Button";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { FacebookNav } from "../icons/Logos";

export default function Navbar() {
  const translate = useTranslations();
  // Google tag
  return (
    <nav>
      <div className="max-w-[1920px] w-full px-6 mx-auto">
        <div className="w-full py-[20px] flex flex-row justify-between items-center">
          <div className="nav_left flex items-center gap-10 sm:justify-between sm:w-full sm:gap-4">
            <NavLink href="/">
              <NavLogoNew />
            </NavLink>

            <NavLink
              href="/fr/team"
              className="px-4 py-2.5 hidden flex-col justify-center items-center"
            >
              Equipe
              {/* Team */}
            </NavLink>

            <NavLink
              className="px-4 py-2.5 flex flex-col justify-center items-center"
              href={{ pathname: "/fr/news" }}
            >
              News
            </NavLink>

            {/* <div className="flex gap-1 text-sm">
              <Link className="px-4 py-2.5" href="/" locale="en">
                🇺🇸 En
              </Link>
              <Link className="px-4 py-2.5" href="/" locale="fr">
                🇫🇷 Fr
              </Link>
            </div> */}
          </div>
          <div className="nav_right text-sm">
            <div className="btn_container flex items-center gap-4 sm:hidden">
              <div className="social_media flex items-center gap-4">
                <NavLink
                  href="https://www.facebook.com/profile.php?id=61557410331088"
                  legacyBehavior
                >
                  <a
                    target="_blank"
                    className="social_icon transition-all duration-100"
                  >
                    <FacebookNav />
                  </a>
                </NavLink>
                <NavLink
                  href="https://www.instagram.com/helvetfinance/"
                  legacyBehavior
                >
                  <a
                    target="_blank"
                    className="social_icon transition-all duration-100"
                  >
                    <InstagramNav />
                  </a>
                </NavLink>
                <NavLink
                  href="https://www.linkedin.com/company/helvet-finance"
                  legacyBehavior
                >
                  <a
                    target="_blank"
                    className="social_icon transition-all duration-100"
                  >
                    <LinkedInNav />
                  </a>
                </NavLink>
              </div>

              <NavLink href="https://app.helvetfinance.ch/" legacyBehavior>
                <a
                  target="_blank"
                  className="btn_wrapper px-6 py-[10px] font-bold border border-surfaceDark rounded-[32px] transition-all duration-100 hover:bg-brand hover:border-brand hover:text-white"
                >
                  {translate("Nav.btn.btn2")}
                </a>
              </NavLink>

              <NavLink href="https://app.helvetfinance.ch/" legacyBehavior>
                <a target="_blank">
                  <Button>{translate("Nav.btn.btn1")}</Button>
                </a>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
