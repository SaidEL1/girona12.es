import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getDictionary,
  getLocaleConfig,
  isLocaleCode,
  originalMenuPath,
} from "@/lib/i18n";
import type { LocaleCode } from "@/types";

type SiteLockPageProps = PageProps<"/[locale]/acceso-restringido">;

export async function generateMetadata({
  params,
}: SiteLockPageProps): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocaleCode(raw)) return {};
  const dictionary = getDictionary(raw);
  return {
    title: dictionary.siteLockPage.title,
    description: dictionary.siteLockPage.body,
    robots: { index: false, follow: false },
  };
}

export default async function SiteLockPage({ params }: SiteLockPageProps) {
  const { locale: raw } = await params;
  if (!isLocaleCode(raw)) notFound();

  const locale: LocaleCode = raw;
  const dictionary = getDictionary(locale);
  const config = getLocaleConfig(locale);
  const copy = dictionary.siteLockPage;
  const menuHref = originalMenuPath(locale);

  return (
    <section
      className="flex min-h-[70vh] items-center justify-center bg-[var(--color-deep-green)] px-6 py-24 text-[var(--color-ivory)]"
      aria-labelledby="site-lock-heading"
      dir={config.dir}
    >
      <div className="mx-auto max-w-xl text-center">
        <p className="font-[family-name:var(--font-cormorant)] text-sm tracking-[0.2em] text-[var(--color-gold)] uppercase">
          {dictionary.brand.wordmark}
        </p>
        <h1
          id="site-lock-heading"
          className="mt-4 font-[family-name:var(--font-cormorant)] text-3xl leading-tight sm:text-4xl"
        >
          {copy.headline}
        </h1>
        <p className="mt-6 text-base leading-relaxed text-[var(--color-ivory)]/85 sm:text-lg">
          {copy.body}
        </p>
        <p className="mt-10">
          <Link
            href={menuHref}
            className="inline-flex items-center justify-center border border-[var(--color-gold)] bg-[var(--color-gold)] px-6 py-3 text-sm font-medium tracking-wide text-[var(--color-deep-green)] transition hover:bg-transparent hover:text-[var(--color-gold)]"
          >
            {copy.menuCta}
          </Link>
        </p>
      </div>
    </section>
  );
}
