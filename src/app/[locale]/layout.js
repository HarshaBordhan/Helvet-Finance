// import { GoogleTagManager } from "@next/third-parties/google";
import { NextIntlClientProvider, useMessages } from "next-intl";
import { Inter, Outfit } from "next/font/google";
import Head from "next/head";
import "./globals.css";
import SmoothScroll from "./ui/scroll/SmoothScroll";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const outfit = Outfit({ subsets: ["latin"], display: "swap" });

export const metadata = {
  title: "Helvet Finance",
  description:
    "Helvet Finance est un moyen moderne de faire une demande de financement en ligne, de gérer votre demande et de rester en contact avec votre conseiller. Simple, rapide et efficace.",
};

export default function RootLayout({ children, locale }) {
  const messages = useMessages();

  // const CrispWithNoSSR = dynamic(() =>
  //   import("../[locale]/ui/chatbot/CrispChat")
  // );

  return (
    <html lang={locale}>
     <Head>
        <meta
          name="google-site-verification"
          content="YmtvmPgsTX_Ap5HwP8PtxFyv62y2kD9m1OnrBfWxn3U"
        />
      <link rel="icon" href="/icon.png" type="image/png" />
      </Head>
      {/* <CrispWithNoSSR /> */}
      {/* <GoogleTagManager gtmId="GTM-M7Z4WPVX" /> */}
      <body className={outfit.className}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <SmoothScroll>{children}</SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
