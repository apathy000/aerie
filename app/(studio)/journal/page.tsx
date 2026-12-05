import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard, PageIntro, Photo } from "../../../components/studio/Editorial";
import { journalEdition as articles } from "../../../lib/collection";
import { articleHref } from "../../../lib/content";

const description = "Notes on architecture, material, and landscape from AERIE Studio.";
export const metadata: Metadata = { title: "Journal", description, alternates: { canonical: "/journal" } };

export default function JournalPage() {
  const [lead, ...rest] = articles;
  return <div className="interior-page journal-page" data-page-motion>
    <PageIntro label="Journal" description={description}>Notes from <em>the studio.</em></PageIntro>
    <div className="frame journal-list">
      <article className="journal-lead" data-reveal>
        <Link href={articleHref(lead)} className="journal-lead-link">
          <div className="interior-image"><Photo src={lead.image} alt={lead.alt} sizes="(max-width: 680px) calc(100vw - 44px), 49vw" slot="feature" /></div>
          <div className="journal-lead-copy">
            <p className="eyebrow">Lead story · {lead.topic}</p>
            <h2>{lead.title}</h2>
            <p>{lead.summary}</p>
            <span className="text-link">Read the story</span>
          </div>
        </Link>
      </article>
      <section className="journal-more" aria-labelledby="more-stories">
        <h2 id="more-stories">More from the journal</h2>
        <div className="card-grid">{rest.map((article, index) => <ArticleCard key={article.slug} article={article} reveal={index % 3} />)}</div>
      </section>
    </div>
  </div>;
}
