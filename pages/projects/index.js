import { NextSeo } from "next-seo";
import { WorkList } from "components";
import { getAllProjects } from "pages/api/projects";
import { ContentWrapper } from "ui";
import { fetchPage, useFields, readVunoraVisitorId, vunoraPagesPage as __vunoraPagesPage, vunoraStaticPageProps as __vunoraStaticPageProps } from "../../lib/vunora";
import { useRouter } from "next/router";

function Home({ allProjects }) {
  // Vunora: this page stays statically generated. The visitor variant arrives from the browser refetch below, and the getStaticProps you wrote runs inside the one exported at the end of this file.
  const { data: cmsPage } = fetchPage("projects", { locale: useRouter().locale, visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  return (
    <>
      <NextSeo
        title={f.nextseo_title_1 ?? 'Projects – Rishi Mohan'}
        description={f.nextseo_description_1 ?? 'A list of all my side-projects, mostly written in React.js, React Native, Next.js and TailwindCSS.'}
        openGraph={{
          site_name: "Projects – Rishi Mohan",
          title: "Projects – Rishi Mohan",
          description:
            "A list of all my side-projects, mostly written in React.js, React Native, Next.js and TailwindCSS.",
        }}
        twitter={{
          handle: "@thelifeofrishi",
          site: "@thelifeofrishi",
          cardType: "summary_large_image",
        }}
      />
      <ContentWrapper width={f.contentwrapper_width_1 ?? '620px'}>
        <WorkList allPosts={allProjects} />
      </ContentWrapper>
    </>
  );
}

async function __vunoraPageGetStaticProps() {
  const allProjects = getAllProjects([
    "title",
    "date",
    "slug",
    "author",
    "image",
    "excerpt",
    "content",
    "icon",
    "status",
    "statusText",
  ]);

  return {
    props: {
      allProjects: allProjects
        ?.sort((a, b) => new Date(a.date) - new Date(b.date))
        ?.sort((a, b) => a.status === "Active" && -1),
    },
  };
}

// Vunora: this page's words are read from Vunora before it renders, so the HTML the server sends holds them.
export async function getStaticProps(...args) {
  return __vunoraStaticPageProps(__vunoraPageGetStaticProps(...args), "projects", { args, revalidate: false });
}
export default __vunoraPagesPage(Home);
