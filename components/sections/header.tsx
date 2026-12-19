import { SiteHeader } from "@/components/ui/site-header";
import { NAV_LINKS, SITE } from "@/lib/site-data";

export function Header({
  transparentOnTop = false,
}: {
  transparentOnTop?: boolean;
}) {
  return (
    <SiteHeader
      siteName={SITE.name}
      links={NAV_LINKS}
      transparentOnTop={transparentOnTop}
    />
  );
}
