import Head from "next/head";
import { posts } from "../content.mjs";
import Site, { pageTitle, type Props } from "../Site";
import profile from "../profile.json";
export function getStaticPaths() {
  return {
    paths: [
      "",
      "home",
      "blog",
      "notes",
      "resume",
      "about",
      "archive",
      ...posts().map((p) => "blog/" + p.slug),
    ].map((p) => ({ params: { path: p ? p.split("/") : [] } })),
    fallback: false,
  };
}
export function getStaticProps({ params }: { params: { path?: string[] } }) {
  return { props: { path: params.path?.join("/") || "blog", list: posts() } };
}
export default function Page(props: Props) {
  const current = props.list.find((p) => "blog/" + p.slug === props.path);
  return (
    <>
      <Head>
        <title>{pageTitle(props)}</title>
        <meta
          name="description"
          content={current?.summary || profile.tagline}
        />
        <link rel="icon" href={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/cat.svg"} />
      </Head>
      <Site {...props} />
    </>
  );
}
