import { permanentRedirect } from "next/navigation";
import { getArticle, isSafeKey } from "@/lib/clara";
import { href } from "@/lib/i18n";
import { getLang } from "@/lib/page";

/** Old article addresses looked like /nieuws/artikel/?id=<uuid> */
export default async function Legacy({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ id?: string | string[] }> }) {
  const lang = await getLang(params);
  const { id } = await searchParams;
  if (typeof id === "string" && isSafeKey(id)) {
    const a = await getArticle(id);
    if (a?.slug) permanentRedirect(href(lang, `/nieuws/${a.slug}`));
  }
  permanentRedirect(href(lang, "/nieuws"));
}
