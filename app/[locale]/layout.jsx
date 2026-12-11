import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { LOCALES, SITE_URL, validLocale } from "@/lib/site";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;

  if (!validLocale(locale)) return {};

  const data = getContent(locale);

  return {
    title: data.meta.title,
    description: data.meta.description,
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages: {
        fa: `${SITE_URL}/fa`,
        en: `${SITE_URL}/en`
      }
    }
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;

  if (!validLocale(locale)) notFound();

  return (
    <div
      className="localeRoot"
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
    >
      {children}
    </div>
  );
}
