import { getLocaleConfig } from "@/lib/i18n";
import type { Dictionary, LocaleCode } from "@/types";

type MenuTickerProps = {
  locale: LocaleCode;
  dictionary: Dictionary;
};

/**
 * Continuous news-style greeting bar for menu pages.
 * Duplicate copy keeps the loop seamless; reduced motion shows the full line statically.
 */
export function MenuTicker({ locale, dictionary }: MenuTickerProps) {
  const copy = dictionary.menuTicker;
  const dir = getLocaleConfig(locale).dir;
  return (
    <div
      className="menu-ticker"
      role="region"
      aria-label={copy.label}
      dir={dir}
    >
      <p className="sr-only">{copy.message}</p>
      <div className="menu-ticker-viewport" aria-hidden="true">
        <div className="menu-ticker-track">
          <TickerPhrase message={copy.message} />
          <TickerPhrase message={copy.message} />
        </div>
      </div>
    </div>
  );
}

function TickerPhrase({ message }: { message: string }) {
  return (
    <span className="menu-ticker-copy">
      {message}
      <span className="menu-ticker-sep" aria-hidden="true">
        {"  ✦  "}
      </span>
    </span>
  );
}
