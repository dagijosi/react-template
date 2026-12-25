import { Helmet } from "react-helmet-async";
import { siteConfig } from "@/config/site";

export interface RouteMeta {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
}

export function SEO({
  title,
  description,
  keywords,
  ogImage,
  noIndex,
}: RouteMeta) {
  const fullTitle = title ? `${title} · ${siteConfig.name}` : siteConfig.name;
  const metaDescription = description ?? siteConfig.description;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {keywords && keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(", ")} />
      )}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      {ogImage && <meta property="og:image" content={ogImage} />}
    </Helmet>
  );
}
