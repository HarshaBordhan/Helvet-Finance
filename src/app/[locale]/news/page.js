import { format } from "date-fns";
import { client } from "../../../../sanity/lib/client";
import Image from "next/image";
import NextLink from "next/link";
import Container from "../ui/layout/Container";
import { BaseLayout } from "../ui/layout/BaseLayout";
import { unstable_noStore as noStore } from "next/cache";

export const dynamic = "force-dynamic";

export default async function Blog() {
  noStore();

  const posts = await client.fetch(
    `*[_type == "post"] {
        _id,
        title,
        slug,
        mainImage {
          asset->{url, metadata}
        },
        author-> {
          _id,
          name,
        },
        publishedAt,
        body,
      }`,
    { cache: "no-store" }
  );

  // console.log(posts);

  return (
    <BaseLayout>
      <section className="bg-white">
        <div className="pt-[96px] pb-[152px]">
          <Container>
            <div className="flex flex-col items-stretch gap-14">
              <div className="flex flex-col items-center gap-6">
                <h2 className="heading-4 text-center">
                Actualités Financières
                  {/* Loan assistance insights */}
                </h2>
                <p className="w-[70%] text-center">
                  Découvrez la sagesse financière grâce à nos articles.
                  Qu&apos;il s&apos;agisse de conseils avisés en matière
                  d&apos;emprunt ou de conseils d&apos;experts, ils vous
                  aideront à atteindre l&apos;équilibre financier. Faites
                  défiler vers le bas pour trouver les connaissances dont vous
                  avez besoin pour prendre des décisions financières plus
                  judicieuses.
                  {/* Unlock financial wisdom with our articles. From savvy
                  borrowing tips to expert guidance, empower your journey to
                  financial well-being. Scroll down to find the knowledge you
                  need for smarter financial decisions. */}
                </p>
              </div>

              <div className="cms">
                <ul className="grid grid-cols-4 gap-6 md:grid-cols-3 sm:grid-cols-2 xs:grid-cols-1">
                  {posts?.map((post) => {
                    const formattedDate = format(
                      new Date(post?.publishedAt),
                      "MMMM dd, yyyy"
                    );

                    return (
                      <li key={post?._id}>
                        <NextLink
                          className="aspect_card flex flex-col justify-start items-stretch w-full h-full overflow-hidden border border-borderDark rounded-md"
                          href={`/fr/news/${post?.slug?.current}`}
                        >
                          <figure className="aspect_wrapper relative overflow-hidden aspect-[3/2]">
                            <Image
                              alt={post?.title}
                              src={post?.mainImage?.asset?.url}
                              className="aspect_img h-full w-full object-cover scale-1 transition-all duration-[800ms]"
                              width={300}
                              height={200}
                              priority
                            />
                          </figure>
                          <div className="p-4 flex flex-col gap-4">
                            <span className="text-sm text-brand">
                              {formattedDate}
                            </span>
                            <h2 className="text-xl font-bold">{post?.title}</h2>
                          </div>
                        </NextLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </Container>
        </div>
      </section>
    </BaseLayout>
  );
}
