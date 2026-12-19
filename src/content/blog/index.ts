import { article as pullbackEma21 } from "./pullback-ema21";
import { article as psicologiaTraders } from "./psicologia-traders";
import { article as positionSizing } from "./position-sizing";

export const articles = [pullbackEma21, psicologiaTraders, positionSizing];

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug) || null;
}

export function getPublishedArticles() {
  return articles.sort(
    (a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
  );
}
