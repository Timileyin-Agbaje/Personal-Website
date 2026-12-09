import { ViewTransition } from "react";

type ArticleHeaderProps = {
  slug: string;
  title: string;
  publishedAt: string;
};

export function ArticleHeader({ slug, title, publishedAt }: ArticleHeaderProps) {
  return (
    <header className="article-header">
      <h1 className="article-title">
        {/* Shares its name with the post's title link, so it morphs in from the list. */}
        <ViewTransition name={`post-title-${slug}`}>
          <span className="article-title-text">{title}</span>
        </ViewTransition>
      </h1>
      <p className="article-meta">Timileyin Agbaje · {publishedAt}</p>
    </header>
  );
}
