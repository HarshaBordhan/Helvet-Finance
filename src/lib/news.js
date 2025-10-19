import { unstable_noStore as noStore } from "next/cache";
import { client } from "../../sanity/lib/client";

export async function getAllNews() {
    noStore()
    return await client.fetch(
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
}