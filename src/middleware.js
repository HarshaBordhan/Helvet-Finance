import createMiddleware from "next-intl/middleware";
import { locales, localePrefix, pathnames } from "./navigation";

export default createMiddleware({
  // A list of all locales that are supported
  // locales: ["fr", "en"],
  locales,
  localePrefix,
  pathnames,

  // Used when no locale matches
  defaultLocale: "fr",
  localeDetection: false,
});

export const config = {
  // Match only internationalized pathnames
  matcher: ["/", "/(en|fr)/:path*"],
};
