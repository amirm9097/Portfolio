import Header from "@/components/Header";
import ScrollStory from "@/components/ScrollStory";
import HomeSections from "@/components/HomeSections";
import HoverAnimations from "@/components/HoverAnimations";
import { getContent } from "@/lib/content";

export default async function HomePage({ params }) {
  const { locale } = await params;
  const data = getContent(locale);

  return (
    <>
      <Header locale={locale} data={data} />

      <main>
        <ScrollStory data={data} />
        <HomeSections locale={locale} data={data} />
      </main>

      <HoverAnimations />
    </>
  );
}
