import { BlogList } from "components";
import { getAllPosts } from "pages/api/blog";
import { NextSeo } from "next-seo";
import { ContentWrapper } from "ui";
import { fetchPage, useFields, readVunoraVisitorId, VunoraSections } from "../lib/vunora";
import { useRouter } from "next/router";

export default function Pen({}) {
  // Vunora: this page stays statically generated. The visitor variant arrives from the browser refetch below, so getStaticProps is left as you wrote it.
  const { data: cmsPage } = fetchPage("pen", { locale: useRouter().locale, visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  const sections = {
    content_wrapper: (f) => (
      /* vunora-anchor: fragment[0]/contentwrapper[0] */
      <ContentWrapper width="620px">
        <h2 className="font-medium text-black text-2xl mb-4 mt-4">{f.heading_1 ?? 'Pen'}</h2>
        <p className="mb-4 pb-4">
          {f.para_1 ?? 'Random thoughts, lines and everything that crosses my mind, now on this paper'}
        </p>
        <hr />
        <div className="post-content mt-4">
          <div className="mb-4">
            {f.text_1 ?? 'March 28, 2025 at 12:07 / Sipping on morning coffee'}
          </div>
          <pre>
            <code>
              {f.text_2 ?? 'yaadon ke dhagon ne jakad rakhi hai meri kalai'} <br />
              {f.text_3 ?? 'me kis liye logon se hanth nahi milata'}
            </code>
          </pre>
          <div className="mb-4">
            {f.text_4 ?? 'March 10, 2025 at 23:10 / Watching Hridayam'}
          </div>
          <pre>
            <code>
              {f.text_5 ?? 'pyaar nhi karte na ab'} <br />
              {f.text_6 ?? 'log intezar nhi karte'} <br />
              {f.text_7 ?? 'dil bhi nhi lagate'} <br />
              {f.text_8 ?? 'aur inkar bhi nhi karte'}
            </code>
          </pre>
        </div>
      </ContentWrapper>
    ),
  }
  return (
    <>
      <NextSeo title={f.nextseo_title_1 ?? 'Pen - Rishi Mohan'} />

      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['content_wrapper']} />
    </>
  );
}

export async function getStaticProps() {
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
