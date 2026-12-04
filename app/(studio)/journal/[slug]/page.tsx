import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro, Photo } from "../../../../components/studio/Editorial";
import ReadingProgress from "../../../../components/studio/ReadingProgress";
import { articleHref, articles } from "../../../../lib/content";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) notFound();
  return { title: article.title, description: article.summary, alternates: { canonical: articleHref(article) }, openGraph: { type: "article", images: [article.image] } };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) notFound();
  return <article id="journal-article"><ReadingProgress/>
    <PageIntro label={`Journal / ${article.topic}`} description={article.summary}>{article.title}</PageIntro>
    <div className="frame wide-figure"><div><Photo src={article.image} alt={article.alt} sizes="100vw" eager /></div></div>
    <div className="frame article-body prose">
      {"quote" in article&&<blockquote>{String(article.quote)}</blockquote>}
      {article.sections.map(([title, copy]) => <section key={title}><h2>{title}</h2><p>{copy}</p></section>)}
      <Link className="text-link" href="/journal">All journal articles</Link>
    </div>
  </article>;
}
