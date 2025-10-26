import { createSharedPathnamesNavigation } from "next-intl/navigation";

export const locales = ["en", "fr"];
export const localePrefix = "always"; // Default
export const pathnames = {
  "/": "/",
};

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createSharedPathnamesNavigation({ locales, localePrefix, pathnames });
