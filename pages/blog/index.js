import { BlogList } from "components";
import { getAllPosts } from "pages/api/blog";
import { NextSeo } from "next-seo";
import { ContentWrapper } from "ui";
import { fetchPage, useFields, readVunoraVisitorId, vunoraPagesPage as __vunoraPagesPage, vunoraStaticPageProps as __vunoraStaticPageProps } from "../../lib/vunora";
import { useRouter } from "next/router";

function Blog({ allPosts }) {
  // Vunora: this page stays statically generated. The visitor variant arrives from the browser refetch below, and the getStaticProps you wrote runs inside the one exported at the end of this file.
  const { data: cmsPage } = fetchPage("blog", { locale: useRouter().locale, visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  return (
    <>
      <NextSeo
        title={f.nextseo_title_1 ?? 'Blog - Rishi Mohan'}
        description={f.nextseo_description_1 ?? 'I\'m a designer and front-end engineer by profession. I like to travel, take photos and binge try Cafes and Restaurants.'}
        openGraph={{
          site_name: "Blog - Rishi Mohan",
          title: "Blog - Rishi Mohan",
          description:
            "I'm a designer and front-end engineer by profession. I like to travel, take photos and binge try Cafes and Restaurants.",
        }}
        twitter={{
          handle: "@thelifeofrishi",
          site: "@thelifeofrishi",
          cardType: "summary_large_image",
        }}
      />

      <ContentWrapper width="620px">
        <h2 className="font-medium text-black text-2xl mb-4 mt-4">{f.heading_1 ?? 'Blog'}</h2>
        <BlogList data={allPosts} />
      </ContentWrapper>
    </>
  );
}

async function __vunoraPageGetStaticProps() {
  const allPosts = getAllPosts([
    "title",
    "date",
    "slug",
    "author",
    "image",
    "excerpt",
    "external",
  ]);

  return {
    props: { allPosts },
  };
}

// Vunora: this page's words are read from Vunora before it renders, so the HTML the server sends holds them.
export async function getStaticProps(...args) {
  return __vunoraStaticPageProps(__vunoraPageGetStaticProps(...args), "blog", { args, revalidate: false });
}
export default __vunoraPagesPage(Blog);
