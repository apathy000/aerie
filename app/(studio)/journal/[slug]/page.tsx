import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro, Photo } from "../../../../components/studio/Editorial";
import { articleHref, articles } from "../../../../lib/content";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) notFound();
  return { title: article.title, description: article.summary, alternates: { canonical: articleHref(article) }, openGraph: { type: "article", images: [article.cover.src] } };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) notFound();
  const next = articles[(articles.indexOf(article) + 1) % articles.length];
  return <article id="journal-article" className="interior-page reading-page journal-article" data-page-motion>
    <div className="frame reading-back"><Link className="text-link" href="/journal">← All journal articles</Link></div>
    <PageIntro label={`Journal / ${article.topic}`} description={article.summary}>{article.title}</PageIntro>
    <div className="frame wide-figure" data-reveal><div><Photo {...article.cover} sizes="(max-width: 1100px) 89vw, 1000px" slot="cover" /></div></div>
    <div className="frame article-body prose">
      {article.sections.map(([title, copy], index) => <div key={title}>
        <section><h2>{title}</h2><p>{copy}</p></section>
        {index === 0 && "quote" in article && <blockquote>{String(article.quote)}</blockquote>}
      </div>)}
      <div className="next-article" data-reveal>
        <p className="eyebrow">Next article</p>
        <Link href={articleHref(next)}>{next.title}</Link>
      </div>
    </div>
  </article>;
}
