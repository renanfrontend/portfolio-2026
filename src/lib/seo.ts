import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { brandSignature } from "@/lib/brand";
import { locales, openGraphLocale, type Locale } from "@/i18n/config";

type ShareImage = { url: string; width: number; height: number; alt: string };

type PageMetadataInput = {
  locale: Locale;
  /** Caminho depois do idioma, ex.: "/projetos". Vazio para a home. */
  path: string;
  title: string;
  description: string;
  /** Quando verdadeiro, o título não recebe o sufixo do template. */
  absoluteTitle?: boolean;
  /**
   * Imagem de compartilhamento; sem ela, usa a imagem padrão do idioma.
   * "file": a rota tem o próprio opengraph-image.tsx; a imagem fica fora daqui para o Next usar a do arquivo.
   */
  image?: ShareImage | "file";
  /** "article" para estudos de caso; "profile" para a página Sobre. */
  type?: "website" | "article" | "profile";
  /** Idiomas em que a página existe (alternates e og:locale:alternate). Padrão: todos. */
  availableLocales?: readonly Locale[];
};

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${siteConfig.url}${path}`;
}

/** Imagem padrão gerada em app/[locale]/opengraph-image.tsx. */
export function defaultShareImage(locale: Locale, alt: string): ShareImage {
  return { url: absoluteUrl(`/${locale}/opengraph-image`), width: 1200, height: 630, alt };
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle,
  image,
  type = "website",
  availableLocales = locales,
}: PageMetadataInput): Metadata {
  const languages: Record<string, string> = Object.fromEntries(
    availableLocales.map((item) => [item, absoluteUrl(`/${item}${path}`)]),
  );
  languages["x-default"] = absoluteUrl(`/${availableLocales.includes("pt-BR") ? "pt-BR" : availableLocales[0]}${path}`);
  // Definir openGraph na página substitui o da imagem automática, então a imagem vai explícita.
  const share = image === "file" ? null : image ? { ...image, url: absoluteUrl(image.url) } : defaultShareImage(locale, title);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: absoluteUrl(`/${locale}${path}`),
      languages,
    },
    openGraph: {
      type,
      siteName: brandSignature(locale).full,
      locale: openGraphLocale[locale],
      alternateLocale: availableLocales.filter((item) => item !== locale).map((item) => openGraphLocale[item]),
      url: absoluteUrl(`/${locale}${path}`),
      title,
      description,
      ...(share ? { images: [share] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(share ? { images: [share.url] } : {}),
    },
  };
}

/** Indexação só no ambiente de produção com domínio configurado. */
export function isIndexable(): boolean {
  if (process.env.VERCEL_ENV) return process.env.VERCEL_ENV === "production";
  return Boolean(process.env.NEXT_PUBLIC_SITE_URL);
}
