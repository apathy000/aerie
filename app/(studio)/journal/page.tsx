import type { Metadata } from "next";
import { ArticleCard, PageIntro } from "../../../components/studio/Editorial";
import { journalEdition as articles } from "../../../lib/collection";

const description = "Notes on architecture, material, and landscape from AERIE Studio.";
export const metadata: Metadata = { title: "Journal", description, alternates: { canonical: "/journal" } };

export default function JournalPage() {
  return <>
    <PageIntro label="Journal" description={description}>Notes from <em>the studio.</em></PageIntro>
    <section className="frame card-grid journal-list" aria-label="Journal articles"><h2 className="sr-only">Browse articles</h2>{articles.map(article => <ArticleCard key={article.slug} article={article} />)}</section>
  </>;
}
