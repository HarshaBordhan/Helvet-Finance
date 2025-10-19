import { format, parseISO } from "date-fns";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { client } from "../../../../../sanity/lib/client";
import Container from "../../ui/layout/Container";
import NavLink from "next/link";
import { LinkedIn, Meta, Twitter } from "../../ui/icons/Logos";
import CopyToClipboard from "../../ui/button/CopyClipboard";
import { BaseLayout } from "../../ui/layout/BaseLayout";
import {
  FacebookShare,
  LinkedShare,
  TwitterShare,
} from "../../ui/button/ShareButton";
import { unstable_noStore as noStore } from "next/cache";

export default async function NewSlugPage({ params }) {
  noStore();

  const postSlug = params.slug;

  const post = await client.fetch(
    `
    *[_type == "post" && slug.current == $postSlug] {
      _id,
      title,
      slug,
      author-> {
        _id,
        name,
      },
      mainImage {
        asset->{url, metadata}
      },
      publishedAt,
      body,
    }
  `,
    {
      cache: "no-store",
      postSlug,
    }
  );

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

  return (
    <BaseLayout>
      <section className="relative">
        <div className="py-[152px]">
          <Container>
            <div className="flex flex-col justify-center items-stretch h-full relative z-[1]">
              <h2 className="w-[80%] heading-3 text-white sm:w-full sm:heading-4">
                {post[0]?.title}
              </h2>
            </div>
          </Container>
        </div>

        <div className="w-full max-h-[548px] overflow-hidden absolute inset-0 sm:h-[548px] sm:max-h-auto">
          <figure className="overflow-hidden w-full h-full">
            <Image
              alt={post[0]?.title}
              src={post[0]?.mainImage?.asset?.url}
              className="h-full w-full object-cover"
              width={1280}
              height={548}
              priority
            />
          </figure>
          <div className="absolute inset-0 bg-dark opacity-[50%]"></div>
        </div>
      </section>

      <section>
        <div className="pt-16 pb-[152px]">
          <Container>
            <div className="flex justify-start items-stretch sm:flex-col sm:gap-12">
              <div className="w-[70%] pr-20 sm:w-full sm:pb-12">
                <span className="text-brand">
                  {format(parseISO(post[0]?.publishedAt), "MMMM d, yyyy")}
                </span>
                <div className="flex py-2">
                  <span className="opacity-40 text-sm">Created by</span>
                  <span className="text-sm font-bold px-4">
                    {post[0]?.author?.name}
                  </span>
                </div>
                <div className="pt-6">
                  <PortableText value={post[0]?.body} />
                </div>
              </div>

              <div className="w-[30%] sm:w-full">
                <div className="flex flex-col justify-start items-stretch gap-12 sticky top-[48px] sm:static">
                  <div className="flex flex-col gap-6">
                    <span className="uppercase text-sm font-medium">
                      Share This
                    </span>
                    <div className="flex justify-start items-center gap-6">
                      <TwitterShare>
                        <span className="w-6 h-6">
                          <Twitter />
                        </span>
                      </TwitterShare>

                      <LinkedShare>
                        <span className="w-6 h-6">
                          <LinkedIn />
                        </span>
                      </LinkedShare>

                      <FacebookShare>
                        <span className="w-6 h-6">
                          <Meta />
                        </span>
                      </FacebookShare>

                      <CopyToClipboard />
                    </div>
                  </div>
                  <div className="flex flex-col gap-6">
                    <span className="font-medium">Suggested articles</span>

                    <div>
                      <div className="flex flex-col gap-6">
                        {posts?.slice(0, 3)?.map((post) => {
                          const formattedDate = format(
                            new Date(post?.publishedAt),
                            "MMMM dd, yyyy"
                          );

                          return (
                            <li key={post?._id} className="list-none">
                              <NavLink href={`/fr/news/${post?.slug?.current}`}>
                                <span className="text-brand text-sm">
                                  {formattedDate}
                                </span>
                                <h4 className="font-bold text-lg">
                                  {post?.title}
                                </h4>
                              </NavLink>
                            </li>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </section>
    </BaseLayout>
  );
}
