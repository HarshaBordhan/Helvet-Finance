/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontSize: {
      xxxs: ["0.5rem", "0.75rem"],
      // 8px 12px

      xxs: ["0.625rem", "0.875rem"],
      // 10px 14px

      xs: ["0.75rem", "1rem"],
      // 12px 16px

      sm: ["0.875rem", "1.25rem"],
      // 14px 20px

      base: ["1rem", "1.5rem"],
      // 16px 24px

      lg: ["1.125rem", "1.75rem"],
      // 18px 28px

      xl: ["1.25rem", "1.75rem"],
      // 20px 28px

      xxl: ["1.5rem", "2rem"],
      // 24px 32px

      h5: ["1.75rem", "2.25rem"],
      // 28px 36px

      h4: ["3rem", 1.2],
      // 48px 1.2

      h3: ["3.5rem", 1.2],
      // 56px 1.2

      h2: ["4rem", 1.2],
      // 64px 1.2

      h1: ["4.5rem", 1.2],
      // 72px 1.2
    },

    screens: {
      "2xl": { max: "1920px" },
      // => @media (max-width: 1920px) { ... }

      xl: { max: "1440px" },
      // => @media (max-width: 1440px) { ... }

      lg: { max: "1279px" },
      // => @media (max-width: 1279px) { ... }

      md: { max: "991px" },
      // => @media (max-width: 991px) { ... }

      sm: { max: "767px" },
      // => @media (max-width: 767px) { ... }

      xs: { max: "475px" },
      // => @media (max-width: 475px) { ... }
    },

    extend: {
      backgroundImage: {
        "1st":
          "url('https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/6502095ae8d62994b196cc85_photo-1493666438817-866a91353ca9.jpeg')",
        "2nd":
          "url('https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/6502095a28831e4aae7522b3_xZ4wg2Xj.jpg')",
        "3rd":
          "url('https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/6502095a2940b69deabf950c_photo-1511485977113-f34c92461ad9.jpeg')",
        "4th":
          "url('https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/6502095af89efc75fa8c37df_photo-1503443207922-dff7d543fd0e.jpeg')",
      },
    },

    colors: {
      brand: "var(--color-brand)",
      purple: "var(--color-purple)",
      blue: "var(--color-blue)",
      white: "var(--color-white)",
      dark: "var(--color-dark)",
      red: "var(--color-red)",
      goldenPoppy: "var(--color-goldenPoppy)",
      lightGrey: "var(--color-lightGrey)",
      lightGrey2: "var(--color-lightGrey2)",
      green: "var(--color-green)",
      orange: "var(--color-orange)",
      borderDark: "var(--color-borderDark)",
      borderWhite: "var(--color-borderWhite)",
      surfaceDark: "var(--surface-dark)",
      surfaceLightGrey: "var( --surface-lightGrey)",
      textRed: "var(--text-red)",
    },
  },
  plugins: [],
};
