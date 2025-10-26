// import { getAllNews } from "../lib/news";

export default async function sitemap() {
  // const allNews = (await getAllNews()).map((news) => ({
  //   url: `https://www.helvetfinance.ch/fr/news/${news?.slug?.current}`,
  //   lastModified: news?.publishedAt,
  // }));

  const routes = [
    "",
    "/fr",
    // "/fr/news",
    "/fr/team",
    "/fr/privary-policy",
    "/fr/terms-conditions",
  ].map((route) => ({
    url: `https://www.helvetfinance.ch${route}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));

  // return [...routes, ...allNews];
  return [...routes];
}
